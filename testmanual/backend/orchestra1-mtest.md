# Orchestra Tests

[← back](../../doc.md)

```shell
# Variable setting
API_VERSION="v1"

EMAIL_CONDUCTOR1="conductor1@test.com"
EMAIL_CONDUCTOR2="conductor2@test.com"
EMAIL_ADMIN="admin@admin.com"

EMAIL_FLUTE="flute@test.com"
EMAIL_VOICE="voice@test.com"

```

## Login

To log in and obtain a JWT token for authenticated requests, you can use the following command:

```shell
TOKEN_FLUTE=$(curl -s -X POST http://localhost:8080/api/${API_VERSION}/login \
 -H "Content-Type: application/json" \
 -d "{
    \"email\":\"${EMAIL_FLUTE}\",
    \"password\":\"password123\"
  }" | jq -r '.data.token')

TOKEN_VOICE=$(curl -s -X POST http://localhost:8080/api/${API_VERSION}/login \
 -H "Content-Type: application/json" \
 -d "{
    \"email\":\"${EMAIL_VOICE}\",
    \"password\":\"password123\"
  }" | jq -r '.data.token')


TOKEN_CONDUCTOR1=$(curl -s -X POST http://localhost:8080/api/${API_VERSION}/login \
 -H "Content-Type: application/json" \
 -d "{
    \"email\":\"${EMAIL_CONDUCTOR1}\",
    \"password\":\"password123\"
  }" | jq -r '.data.token')

TOKEN_CONDUCTOR2=$(curl -s -X POST http://localhost:8080/api/${API_VERSION}/login \
 -H "Content-Type: application/json" \
 -d "{
    \"email\":\"${EMAIL_CONDUCTOR2}\",
    \"password\":\"password123\"
  }" | jq -r '.data.token')

TOKEN_ADMIN=$(curl -s -X POST http://localhost:8080/api/${API_VERSION}/login \
 -H "Content-Type: application/json" \
 -d "{
    \"email\":\"${EMAIL_ADMIN}\",
    \"password\":\"skoreflow\"
  }" | jq -r '.data.token')

echo "JWT Token: $TOKEN_ADMIN"

```

## Profile

To access the user's profile information, you can use the following command with the JWT token obtained from the login step

```shell
curl -H "Authorization: Bearer $TOKEN_CONDUCTOR1" http://localhost:8080/api/${API_VERSION}/me | jq
```

## From Conductor perspective - Find orchestras

### List Relative to a conductor

Only the orchestras for conductor will be provided

```bash
# List for Conductor1
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras?page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR1" \
  -H "Accept: application/json" | jq

# List for Conductor2
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras?page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
  -H "Accept: application/json" | jq


# List for Conductor2 with a specific orchestra name
# Both expressions are equivalent

curl -H "Authorization: Bearer $TOKEN_CONDUCTOR2" http://localhost:8080/api/${API_VERSION}/orchestras?name=jazz | jq


curl -sG -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
  "http://localhost:8080/api/${API_VERSION}/orchestras" \
  --data-urlencode "name=jazz" | jq
```

### List Relative to admin

```shell
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras?page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Accept: application/json" | jq

```

### List Relative to demo user

```shell
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/demo/orchestras?page=1&limit=20" \
  -H "Accept: application/json" | jq

```

## From Conductor perspective - Find orchestra with specific user

Conductor wants to know all its orchestras where a specific member is playing

see constants_dev.go file

- IDConductor1 uint32 = 12
- IDConductor2 uint32 = 13
- IDFlute uint32 = 14
- IDViolin uint32 = 15
- IDPiano uint32 = 16
- IDGuitar uint32 = 17
- IDBass uint32 = 18
- IDDrum uint32 = 19
- IDVoice uint32 = 20

Conductor2 will check the if "member_id" belongs to one of its orchestra

```bash
curl -s -G "http://localhost:8080/api/${API_VERSION}/orchestras" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
  --data-urlencode "page=1" \
  --data-urlencode "limit=20" \
  --data-urlencode "member_id=14" | jq
```

Conductor 2 will recover the Orchestra information with orchestra id = 3

```bash
curl -sS -X GET "http://localhost:8080/api/${API_VERSION}/orchestras/3" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
  -H "Accept: application/json" | jq
```

## From User perspective

User wants to know in which orchestra he is playing

```bash
# Flute User
curl -s -G "http://localhost:8080/api/${API_VERSION}/me/orchestras" \
-H "Authorization: Bearer $TOKEN_FLUTE" \
--data-urlencode "page=1" \
--data-urlencode "limit=20"  | jq

# Voice user

curl -s -G "http://localhost:8080/api/${API_VERSION}/me/orchestras" \
-H "Authorization: Bearer $TOKEN_VOICE" \
--data-urlencode "page=1" \
--data-urlencode "limit=20"  | jq

# Demo User
curl -s -G "http://localhost:8080/api/${API_VERSION}/demo/me/orchestras" \
--data-urlencode "page=1" \
--data-urlencode "limit=20"  | jq


curl -s -G "http://localhost:8080/api/${API_VERSION}/demo/me/orchestras?name=super" \
--data-urlencode "page=1" \
--data-urlencode "limit=20"  | jq

```

User wants to know the name of the conductor in which orchestra he is playing

```bash

curl -s -G "http://localhost:8080/api/${API_VERSION}/me/orchestras" \
-H "Authorization: Bearer $TOKEN_FLUTE" \
--data-urlencode "page=1" \
--data-urlencode "limit=20"  | jq

# Will return the conductor for id Orchestra = (4,3,2) 3= Jazz Band Budapest :

curl -sS -X GET "http://localhost:8080/api/${API_VERSION}/orchestras/3/conductor" \
  -H "Authorization: Bearer $TOKEN_FLUTE" \
  -H "Accept: application/json" | jq

curl -sS -X GET "http://localhost:8080/api/${API_VERSION}/orchestras/1/conductor" \
  -H "Authorization: Bearer $TOKEN_FLUTE" \
  -H "Accept: application/json" | jq
```

## Test

```bash
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras?page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_FLUTE" \
  -H "Accept: application/json" | jq
```
