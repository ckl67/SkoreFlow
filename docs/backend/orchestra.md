<!--
Principle of :erDiagram
  type nom [PK|FK|UK] ["comment"]
 PK : Primary Key
 FK : Foreign Key
-->

# diag

```mermaid
erDiagram

COMPOSERS {
  uint32 id PK
  string name "Name of composer"
}

SCORES {
  uint32 id PK
  string Scorename "Name of composer"
    uint32 composer_id FK
    string title
}

USERS {
    uint32 id PK
    string name
}

ORCHESTRAS {
    uint32 id PK
    string name
    uint32 conductor_id FK
}

ORCHESTRA_MEMBERS {
    uint32 orchestra_id PK,FK
    uint32 user_id PK,FK
    timestamp created_at
}

    COMPOSERS ||--o{ SCORES : "1..N (lien direct)"
    USERS ||--o{ ORCHESTRAS : "1..N (ConductorID)"
    ORCHESTRAS ||--o{ ORCHESTRA_MEMBERS : "1..N"
    USERS ||--o{ ORCHESTRA_MEMBERS : "1..N"
```
