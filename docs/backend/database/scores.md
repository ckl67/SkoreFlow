# Database

## Keys

PK : Primary Key
FK : Foreign Key
UK : Unique index Key

## Foreign

```sql
ComposerID uint32   `gorm:".."`
Composer   Composer `gorm:"foreignKey:ComposerID.."`

UserID uint32 `gorm:"...`
User   User   `gorm:"foreignKey:UserID;references:ID..`

```

The field with `foreignKey:ComposerID;references:ID` is a GORM relationship for `Preload("Composer") or Preload("User")` not an additional column in the `scores` table.

Also In relational to SQL: a table column does store only 1 Entry !!

## Rules link

The scores table has a single composer_id (`ComposerID uint32` ), a score has only one composer.
Conversely, several scores may contain the same `composer_id`

## UniqueIndex

Tables Scores shares the uniqueIndex: idx_score_user:

- SafeName (safe_name)
- ComposerID (composer_id)
- UploaderID (uploader_id)

The database does not allow two rows of scores to have the same safe_name, composer_id and user_id.

If at least one of these three changes (for example, a different user_id, composer_id or safe_name), the insertion is permitted.

As idx_score_user is a composite unique index (which combines the three columns), applying UK to just one column on its own would be misleading — it is better to specify this in the comment or caption.

```mermaid

erDiagram
    USERS {
        uint32 id PK "User unique identifier"
        string user_name UK "User's name "
        string email UK "Sanitized email"
    }

    COMPOSERS {
        uint32 id PK "Composer unique identifier"
        string name "Full name (e.g. J.S. Bach)"
        string safe_name UK "Sanitized name"
    }

    SCORES {
        uint32 id PK "Unique partition identifier"
        string name "Full name (e.g. Sonate No. 14)"
        string safe_name "Sanitized name (part of idx_score_user)"
        uint32 composer_id FK "Ref COMPOSERS.id (part of idx_score_user)"
        uint32 user_id FK "Ref USERS.id (part of idx_score_user)"
    }

    COMPOSERS ||--o{ SCORES : "composer_id"
    USERS ||--o{ SCORES : "user_id"

```
