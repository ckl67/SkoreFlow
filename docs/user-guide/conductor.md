[← back](./summary.md)

# Conductor

## Rules

SkoreFlow – Orchestra and Sheet Music Sharing

1. Each user owns and manages their own sheet music.
2. A user can create one or more orchestras and becomes their conductor, provided that CanCreateOrchestra has been granted by a Moderator or Admin.
3. A conductor can invite other users to join their orchestras.
4. A musician can belong to multiple orchestras simultaneously.
5. Musicians can view the sheet music shared by the conductor within each orchestra.
6. Musicians cannot modify the conductor’s original sheet music or shared annotations.
7. Each musician can add personal annotations to shared sheet music. These annotations are visible only to that musician.
8. Conductors can add shared annotations visible to all members of their orchestra.
9. Each user retains full ownership and control over their own sheet music, independently of their orchestra memberships.

## Example

### orchestras Table

| ID  | Name          | ConductorID |
| --- | ------------- | ----------- |
| 1   | Symphonic     | 10          |
| 2   | Chamber music | 10          |

### orchestra_members Join Table

```ts
type OrchestraMember struct {
  OrchestraID uint32    `gorm:"primaryKey;not null"`
  UserID      uint32    `gorm:"primaryKey;not null;index"`
  CreatedAt   time.Time `json:"createdAt"`
}
```

| OrchestraID | UserID |
| ----------- | ------ |
| 1           | 11     |
| 1           | 12     |
| 2           | 11     |
| 2           | 13     |

How This Maps to the Models

User 10 conducts two orchestras:
Both Orchestra rows (ID = 1 and ID = 2) have ConductorID = 10
--> a one-to-many / many-to-one foreign key on orchestras

User 11 plays in both orchestras: Two rows in orchestra_members link UserID = 11 to both OrchestraID = 1 and OrchestraID = 2
--> a many-to-many relationship via Members and Orchestras

No duplicated user data: User details live in the users table and are referenced only by UserID (10, 11, 12, 13).
