# Joins vs Preload

## Joins vs Preload: An Important Distinction

At first glance, `Joins` and `Preload` may appear to do the same thing because both can retrieve data from related tables.

However, they work differently and serve different purposes.

The fundamental distinction is:

- **Preload** retrieves associated records using additional SQL queries and populates the corresponding Go model fields.
- **Joins** combines tables within a single SQL query, allowing us to filter, sort, or select data across multiple tables.

### Preload: Multiple SQL Queries

Consider the following model:

```go
type Orchestra struct {
    ID          uint32
    Name        string
    ConductorID uint32
    Conductor   User
    Members     []User `gorm:"many2many:orchestra_members;"`
}
```

When executing:

```go
db.Preload("Members").First(&orchestra, id)
```

GORM conceptually executes several SQL queries:

```sql
-- Query 1: Retrieve the orchestra
SELECT * FROM orchestras WHERE id = ?;

-- Query 2: Retrieve the membership relationships
SELECT * FROM orchestra_members
WHERE orchestra_id = ?;

-- Query 3: Retrieve the associated users
SELECT * FROM users
WHERE id IN (?, ?, ...);
```

GORM then assembles the results and populates:

```go
orchestra.Members
```

**Important:** The associated members are loaded into the Go structure, but they do not participate in the main SQL query.

### Joins: A Single SQL Query

Now consider:

```go
db.Joins("JOIN orchestra_members ON orchestra_members.orchestra_id = orchestras.id").
   Joins("JOIN users ON users.id = orchestra_members.user_id").
   Where("users.name LIKE ?", "%Mozart%").
   Find(&orchestras)
```

GORM generates a query conceptually equivalent to:

```sql
SELECT orchestras.*
FROM orchestras
JOIN orchestra_members
    ON orchestra_members.orchestra_id = orchestras.id
JOIN users
    ON users.id = orchestra_members.user_id
WHERE users.name LIKE '%Mozart%';
```

All three tables participate in the same SQL query.

However, because the query selects only `orchestras.*`, the result contains orchestra columns only.

The join allows us to identify orchestras having a member matching the search criteria, but it does not automatically populate:

```go
orchestra.Members
```

**Important:** Joining a table does not automatically mean that GORM will populate the corresponding association field.

### A Practical Example

Consider the following database records.

- **orchestras**

|  ID | Name              |
| --: | ----------------- |
|   1 | Philharmonic      |
|   2 | Chamber Orchestra |

- **orchestra_members**

| OrchestraID | UserID |
| ----------: | -----: |
|           1 |     10 |
|           1 |     11 |
|           2 |     10 |

- **users**

|  ID | Name      |
| --: | --------- |
|  10 | Mozart    |
|  11 | Beethoven |

Let's compare two different objectives.

**Objective A: Retrieve all orchestras together with their members.**

```go
db.Preload("Members").Find(&orchestras)
```

The resulting Go structures contain:

```text
Philharmonic
    Members:
        Mozart
        Beethoven

Chamber Orchestra
    Members:
        Mozart
```

GORM has loaded the associated records and populated the `Members` fields.

**Objective B: Retrieve only orchestras having a member named Mozart.**

```go
db.Joins("JOIN orchestra_members ON ...").
   Joins("JOIN users ON ...").
   Where("users.name = ?", "Mozart").
   Find(&orchestras)
```

The result contains:

```text
Philharmonic
Chamber Orchestra
```

However, the `Members` fields are not automatically populated.

The joins were used to filter the orchestras, not to retrieve their complete membership information.

---

### Can Joins and Preload Be Used Together?

Absolutely!

In fact, using both mechanisms together is often the best solution when we need to filter records using associated tables and then retrieve their complete associations.

Consider the `ListOrchestras` implementation in SkoreFlow:

```go
query := db.Model(&Orchestra{}).
    Preload("Members").
    Where("orchestras.is_demo = ?", isDemo)
```

Then, when filtering by member name:

```go
query = query.
    Joins("JOIN orchestra_members ON orchestra_members.orchestra_id = orchestras.id").
    Joins("JOIN users ON users.id = orchestra_members.user_id").
    Where("users.name LIKE ?", memberTerm).
    Distinct("orchestras.*")
```

Each mechanism has a separate responsibility:

- `Joins`: determines which orchestras match the member-name filter.
- `Preload`: retrieves the members of each selected orchestra and populates the `Members` field.

This separation makes the query easier to understand and maintain.

#### Why is DISTINCT necessary?

A join can produce several rows for the same orchestra.

For example, if two members of the same orchestra match the search criteria, the SQL join may return that orchestra twice.

Using:

```go
Distinct("orchestras.*")
```

ensures that each orchestra appears only once in the main query result.

---

### Practical Decision Guide

| Requirement                                           | Recommended mechanism        |
| ----------------------------------------------------- | ---------------------------- |
| Retrieve an orchestra and its conductor               | `Preload` or Join Preloading |
| Retrieve an orchestra and all its members             | `Preload`                    |
| Filter orchestras by member name                      | `Joins`                      |
| Sort orchestras using associated table columns        | `Joins`                      |
| Filter orchestras and retrieve their complete members | `Joins` + `Preload`          |
| Add or remove a member                                | `Association`                |
| Count associated members                              | `Association`                |

### Final Conceptual Difference

Think of these mechanisms as follows:

**Preload = Load associated data.**

It answers the question:

_When I retrieve this orchestra, which related records should GORM also load into my Go structure?_

**Joins = Build a relational SQL query.**

It answers the question:

_Which tables do I need to combine to filter, sort, or retrieve the data I am looking for?_

**Association = Operate on relationships.**

It answers the question:

_What do I want to do with the relationship between this orchestra and its members?_

The three mechanisms are complementary, not interchangeable.

For SkoreFlow, this distinction is particularly important because an orchestra does not own its musicians. It only maintains relationships with existing users through the `orchestra_members` join table.
