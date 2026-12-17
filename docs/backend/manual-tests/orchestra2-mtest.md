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

## From Conductor point of view

### List of Member

```bash
# List of members for Conductor1
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras/members?orchestra_id=2&page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR1" \
  -H "Accept: application/json" | jq

# List of members for Conductor2
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras/members?orchestra_id=3&page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
  -H "Accept: application/json" | jq

curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras/members?orchestra_id=4&page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
  -H "Accept: application/json" | jq

```

### Check presence of Member

```bash

# List of members for Conductor2
curl -s -X GET "http://localhost:8080/api/${API_VERSION}/orchestras/members?orchestra_id=4&member_id=19&page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_CONDUCTOR2" \
  -H "Accept: application/json" | jq


```
