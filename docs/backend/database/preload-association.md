## GORM `Preload` vs. `Association` & Key Takeaways

### 1. `Preload` vs. `Association`

| Aspect              | `Preload`                                                                      | `Association`                                                                                        | Guideline                                                                    |
| :------------------ | :----------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| **Primary purpose** | Loads related records into struct fields when reading (`SELECT` + `IN (...)`). | Mutates or queries join/association links (`Append`, `Delete`, `Replace`, `Clear`, `Count`, `Find`). | Use `Preload` for reads; use `Association` for writes (`Append` / `Delete`). |
| **Query control**   | Supports custom scope functions (`Order`, `Where`, nested `Preload`).          | Simpler API for adding/removing links; less flexible for complex read queries.                       | Prefer `Preload` so all reads follow one consistent pattern.                 |
| **Typical usage**   | `db.Preload("Conductor").Preload("Members").First(&orchestra, id)`             | `db.Model(&orchestra).Association("Members").Append(&user)`                                          | Avoid duplicating read helpers with both `Preload` and `Association`.        |

- **Why `Preload` is preferred for reads:** It loads the full aggregate (such as an `Orchestra` with its `Conductor` and `Members`) in one coordinated call and gives full control over ordering, filtering, and nested preloads.
- **When `Association` is still useful:** Adding (`Append`) or removing (`Delete`) rows in `orchestra_members` without manually constructing join structs or touching unrelated fields.
- **Checking a single member (`HasMember`):** Instead of preloading all members just to check one user, query `orchestra_members` directly for `(orchestra_id, user_id)`.

---

### 2. Core Architecture & GORM Takeaways

- **Two distinct `USERS` <-> `ORCHESTRAS` relationships:**
  - **1..N (`ConductorID`):** One conductor per orchestra (`ON DELETE RESTRICT` / `ON UPDATE CASCADE`); a user can conduct multiple orchestras.
  - **M..N (`orchestra_members`):** A real SQL join table linking multiple users to multiple orchestras, with **no** `members` or `orchestra_members` column on `orchestras` or `users`.
- **Composite primary key & metadata:** `OrchestraMember` uses a composite primary key on `(OrchestraID, UserID)` to prevent duplicate `(orchestra_id, user_id)` pairs while storing metadata such as `CreatedAt`.
- **Bidirectional `SetupJoinTable`:** Configure `SetupJoinTable` after migrations for both `Orchestra.Members` and `User.Orchestras` pointing to `&models.OrchestraMember{}` so `CreatedAt` and join rules work in both directions.
- **Omitting associations on create/update:** Use `.Omit("Conductor", "Members")` on `Create` and `Save` so GORM does not accidentally create or alter associated rows during base record persistence.
- **Service-layer business rules:** Keep domain checks (such as conductor permissions, user existence, or `orchestraID == userID` rules) and multi-step transactions (`s.db.Transaction`) in the service layer rather than relying solely on database constraints.
