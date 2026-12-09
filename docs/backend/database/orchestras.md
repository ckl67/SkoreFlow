<!--cspell:words  Chloé Orchestre -->

## Keys

PK : Primary Key
FK : Foreign Key
UK : Unique index Key

## Principle

ORCHESTRAS combines two relationships with USERS:

### One to many relationship

The 1..N relationship

```go
ConductorID uint32 `gorm:"not null;index" json:"-"`
Conductor   User   `gorm:"foreignKey:ConductorID;references:ID;constraint:OnUpdate:CASCADE|OnDelete:RESTRICT;" json:"-"`
```

Only 1 Conductor for an Orchestra.
It is a standard 1..N relationship (ConductorID):
A user (USERS) can conduct one or more orchestras (ORCHESTRAS).

### The many-to-many relationship: members (ORCHESTRA_MEMBERS)

The first reflex would have been to write

```go
MembersID *uint32 `gorm:"uniqueIndex:orchestra_user" json:"membersID"`
Members []User `gorm:"foreignKey:MembersID;references:ID`..."
```

But SQL does not allow this

_Members []User is an array of multiple users. In a relational database| a column does not contain a list of IDs: to link several rows to several other rows| an association table (orchestra_members) is required_

Why this table : `orchestra_members` Because an orchestra has several members| and the same user can play in several orchestras.

Be care: **There will not be a Column in the table "Orchestras" called : `orchestra_members`
It is just a relation**

BUT Gorm will create ‘orchestra_members’ a real SQL table created in database (based on ‘OrchestraMember’).

Each member added to an orchestra does indeed create a row in this `orchestra_members` table (for example| a row with `orchestra_id = 1`| `user_id = 5`| `created_at = ...`).

What does not exist is a `members` or `orchestra_members` column within the `orchestras` or `users` tables.

How to interpret the schema:

- ORCHESTRA_MEMBERS contains two columns: orchestra_id and user_id.
- Each is a foreign key (FK) to its source table| and together they form the primary key (PK| FK): the same (orchestra_id| user_id) pair cannot occur twice.

On the Go side (Orchestra and User):

- In Orchestra: Members []User with gorm:"many2many:orchestra_members;"
- In User: Orchestras []Orchestra with gorm:"many2many:orchestra_members;"
- In server.go: SetupJoinTable(&models.Orchestra{}| "Members"| &models.OrchestraMember{}) so that GORM uses your OrchestraMember struct (in particular its created_at column).

## diag

```mermaid
erDiagram
    USERS {
        uint32 id PK "User unique identifier"
        string user_name UK "User name"
        string email UK "Sanitized email"
    }

    ORCHESTRAS {
        uint32 id PK "Orchestra unique identifier"
        string name "Orchestra name"
        string safe_name UK "Sanitized name"
        uint32 conductor_id FK "Ref USERS.id (conductor)"
    }

    ORCHESTRA_MEMBERS {
        uint32 orchestra_id PK,FK "Ref ORCHESTRAS.id"
        uint32 user_id PK,FK "Ref USERS.id"
    }

    USERS ||--o{ ORCHESTRAS : "conductor_id"
    ORCHESTRAS ||--o{ ORCHESTRA_MEMBERS : "orchestra_id"
    USERS ||--o{ ORCHESTRA_MEMBERS : "user_id"
```

## Example

### Table users

| id  | user_name | email               |
| --- | --------- | ------------------- |
| 1   | alice     | `alice@example.com` |
| 2   | bob       | `bob@example.com`   |
| 3   | chloe     | `chloe@example.com` |
| 4   | michel    | `sara@example.com`  |
| 5   | sarah     | `sarah@example.com` |

### Table Orchestras

| id  | name               | conductor_id |
| --- | ------------------ | ------------ |
| 10  | Orchestre de Paris | 1 (Alice)    |
| 20  | Ensemble Baroque   | 3 (Chloé)    |

### Table orchestra_members

| orchestra_id | user_id | created_at | meaning                       |
| ------------ | ------- | ---------- | ----------------------------- |
| 10           | 2       | **         | Bob member of orchestra 10    |
| 10           | 5       | **         | Sarah member of orchestra 10  |
| 20           | 1       | **         | Alice member of orchestra 20  |
| 20           | 2       | **         | Bob member of orchestra 20    |
| 20           | 4       | **         | Michel member of orchestra 20 |
