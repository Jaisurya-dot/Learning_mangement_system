# Test Authentication API Endpoints

This file contains sample curl commands to test the authentication endpoints.

## 1. Register a New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

Expected Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "Test User",
    "email": "test@example.com",
    "role": "User",
    ...
  }
}
```

## 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

Expected Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "Test User",
    "email": "test@example.com",
    ...
  }
}
```

## 3. Get Current User Profile (Protected Route)

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with the token received from login or register.

Expected Response:
```json
{
  "success": true,
  "user": {
    "_id": "...",
    "name": "Test User",
    "email": "test@example.com",
    "role": "User",
    ...
  }
}
```

## 4. Test Invalid Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"wrongpassword\"}"
```

Expected Response:
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

## 5. Test Missing Token

```bash
curl -X GET http://localhost:5000/api/auth/me
```

Expected Response:
```json
{
  "success": false,
  "message": "Not authorized, no token provided"
}
```

## 6. Test Logout (Protected Route)

```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with a valid token from login or register.

Expected Response:
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**Note**: For JWT-based authentication, logout is primarily handled on the client-side by removing the token from local storage/cookies. The server endpoint is provided for consistency and can be extended with token blacklisting in the future.
