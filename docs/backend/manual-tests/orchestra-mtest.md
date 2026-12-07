# Orchestra Tests

[← back](../../doc.md)

```shell
# Variable setting
API_VERSION="v1"

EMAIL_CONDUCTOR1="conductor1@test.com"
```

## Login

To log in and obtain a JWT token for authenticated requests, you can use the following command:

```shell
TOKEN_CONDUCTOR1=$(curl -s -X POST http://localhost:8080/api/${API_VERSION}/login \
 -H "Content-Type: application/json" \
 -d "{
    \"email\":\"${EMAIL_CONDUCTOR1}\",
    \"password\":\"password123\"
  }" | jq -r '.data.token')

echo "JWT Token: $TOKEN_CONDUCTOR1"
```

## Profile

To access the user's profile information, you can use the following command with the JWT token obtained from the login step:

```shell
curl -H "Authorization: Bearer $TOKEN_CONDUCTOR1" http://localhost:8080/api/${API_VERSION}/me | jq
```

## Create Orchestra

```shell
NAME="Orchestra of Paris"
NAME="Orchestra of Strasbourg"
NAME="Groupe Christian"

# Because no file, preferable application/json

curl -s -X POST "http://localhost:8080/api/${API_VERSION}/orchestras" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${TOKEN_CONDUCTOR1}" \
   -d "{
    \"name\":\"${NAME}\"
    }" | jq

```

## Add members to an Orchestra

```shell
# Add to ORCHESTRA_ID
ORCHESTRA_ID="1"

# uidAdmin      uint32 = 1
# uidDemo       uint32 = 2
# uidUser1      uint32 = 3
# uidUser2      uint32 = 4
# uidUser3      uint32 = 5
# uidUser6      uint32 = 6
memberId=3

curl -s -X POST "http://localhost:8080/api/${API_VERSION}/orchestras/${ORCHESTRA_ID}/members" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${TOKEN_CONDUCTOR1}" \
  -d "{\"memberId\":${userID}}" | jq

# For debug
curl -i -X POST "http://localhost:8080/api/${API_VERSION}/orchestras/${ORCHESTRA_ID}/members" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${TOKEN_CONDUCTOR1}" \
  -d "{\"memberId\":${userID}}"

```
