## Gin

Gin is an HTTP framework for Go, built on top of `net/http`.

- Routes: `r.GET()`, `r.POST()`, `r.PUT()`, `r.DELETE()`
- Middleware:

[Gin Official document](https://gin-gonic.com/en/)

- Typical architecture:
  `Client → Gin → Services → GORM → Database`

## Gin Request Binding & Struct Tags

### 1. `Bind` vs. `ShouldBind` (Error Handling)

- **`Bind*` (`Bind`, `BindJSON`, etc.):** Automatically aborts the request with `400 Bad Request` (`c.AbortWithError`) when binding or validation fails. Less control over custom error codes and JSON response shapes.
- **`ShouldBind*` (`ShouldBind`, `ShouldBindJSON`, etc.):** Returns the `error` to your handler so you can log it and format your own response (`responses.FAIL(...)`).

> **Rule of thumb:** Prefer `ShouldBind*` methods in handlers so error formatting and status codes stay consistent across the API.

---

### 2. Format Selection Overview

| Method            | Input Source                                                                                                              | Struct Tags Used                           | Typical Use Case                                                          |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------- | :------------------------------------------------------------------------ |
| `ShouldBindJSON`  | Forces JSON body parsing                                                                                                  | `json:"..."` (falls back to Go field name) | Standard JSON REST endpoints (`POST` / `PUT` / `PATCH`)                   |
| `ShouldBindQuery` | URL query string (`?page=1&limit=50`)                                                                                     | `form:"..."`                               | Filtering or pagination parameters on `GET` endpoints                     |
| `ShouldBindUri`   | Path parameters (`/orchestras/:id`)                                                                                       | `uri:"..."`                                | Typed path variables bound directly to a struct                           |
| `ShouldBind`      | Infers format from `Content-Type` header (`application/json`, `application/x-www-form-urlencoded`, `multipart/form-data`) | `json:"..."`, `form:"..."`                 | Form submissions (with or without file uploads) or multi-format endpoints |

---

### 3. Concrete Examples by Request Type

#### A. JSON Payload (`ShouldBindJSON`)

Used for standard REST API endpoints sending a JSON body.

**Struct:**

```go
type AddMemberRequest struct {
  UserID uint32 `json:"user_id" binding:"required"`
}
```

Handler

```go
var req forms.AddMemberRequest
if err := c.ShouldBindJSON(&req); err != nil {
  responses.FAIL(c, http.StatusBadRequest, apperrors.ErrInvalidRequest)
  return
}
```

curl

```Bash
curl -X POST "http://localhost:8080/api/v1/orchestras/1/members" \
  -H "Content-Type: application/json" \
  -d '{"user_id": 3}'
```

### B. URL Query Parameters (ShouldBindQuery)

Used on GET endpoints for pagination, sorting, and optional filters.

Struct:

```go
type GetComposersPageRequest struct {
  Page       int     `form:"page"`
  Limit      int     `form:"limit"`
  Name       *string `form:"name"`
  IsVerified *bool   `form:"isVerified"`
}
```

Handler:

```go
var query forms.GetComposersPageRequest
if err := c.ShouldBindQuery(&query); err != nil {
  responses.FAIL(c, http.StatusBadRequest, apperrors.ErrInvalidRequest)
  return
}
```

Request (curl):

```bash
curl -X GET "http://localhost:8080/api/v1/composers?page=1&limit=50&isVerified=true"
```

### C. URL Path Parameters (ShouldBindUri)

Used to bind and validate dynamic segments in the route path (e.g., /orchestras/:id/members/:user_id).

Struct:

```go
type OrchestraMemberURI struct {
  OrchestraID uint32 `uri:"id" binding:"required"`
  UserID      uint32 `uri:"user_id" binding:"required"`
}
```

Handler:

```go
var uri forms.OrchestraMemberURI
if err := c.ShouldBindUri(&uri); err != nil {
  responses.FAIL(c, http.StatusBadRequest, apperrors.ErrInvalidRequest)
  return
}
```

Request (curl):

```bash
curl -X DELETE "http://localhost:8080/api/v1/orchestras/1/members/3"

```

### D. Standard Form Without File (ShouldBind + application/x-www-form-urlencoded)

Used for traditional HTML form submissions without file uploads.

Struct:

```go
type LoginFormRequest struct {
  Email    string `form:"email" binding:"required,email"`
  Password string `form:"password" binding:"required"`
}
```

Handler:

```go
var form forms.LoginFormRequest
if err := c.ShouldBind(&form); err != nil {
  responses.FAIL(c, http.StatusBadRequest, apperrors.ErrInvalidRequest)
  return
}
```

Request (curl):

```bash
curl -X POST "http://localhost:8080/api/v1/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "email=user@example.com&password=secret"
```

### E. Multipart Form With File Upload (ShouldBind + multipart/form-data)

Used when uploading binary files (such as PDF scores) alongside metadata fields. Gin automatically binds *multipart.FileHeader (or []*multipart.FileHeader for multiple files) using the form:"..." tag.

Struct:

```go
type UploadScoreRequest struct {
  Title      string                `form:"title" binding:"required"`
  ComposerID uint32                `form:"composer_id" binding:"required"`
  File       *multipart.FileHeader `form:"file" binding:"required"`
}
```

Handler:

```go
var form forms.UploadScoreRequest
if err := c.ShouldBind(&form); err != nil {
  responses.FAIL(c, http.StatusBadRequest, apperrors.ErrInvalidRequest)
  return
}

// Access file metadata or open the stream:
// form.File.Filename, form.File.Size
// src, err := form.File.Open()

```

Request (curl):

```bash
curl -X POST "http://localhost:8080/api/v1/scores" \
  -H "Content-Type: multipart/form-data" \
  -F "title=Symphony No. 5" \
  -F "composer_id=12" \
  -F "file=@/path/to/score.pdf"
```

## Practical Pitfalls to Watch For

ShouldBind on GET requests with Content-Type: application/json: While ShouldBind defaults to query binding on GET when no Content-Type is sent, sending Content-Type: application/json forces Gin to parse an empty JSON body, failing with EOF. Always use ShouldBindQuery on GET routes.

Using form:"..." without json:"..." on a JSON endpoint: ShouldBindJSON looks for json:"..." (or the Go field name), not form:"...", leaving numeric fields at 0.

binding:"required" on numeric types: For uint32 or int, required rejects missing fields and zero values (0).

Consuming c.Request.Body twice: Calling c.GetRawData() drains the body stream; if you still need ShouldBindJSON, restore c.Request.Body with io.NopCloser(bytes.NewBuffer(rawBody)).
