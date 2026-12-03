# Media Sharing REST API

This API lets users register, log in and manage their media items.
All requests and responses use JSON (`Content-Type: application/json`).

**Base URL (development):** `http://localhost:3000`

## Authentication

The API uses **JSON Web Tokens (JWT)**.

1. Register with `POST /api/users`.
2. Log in with `POST /api/auth/login`. The response contains a `token`.
3. Send the token in the `Authorization` header of every protected request:

```
Authorization: Bearer <token>
```

Tokens are valid for 24 hours. Passwords are stored as bcrypt hashes and are never returned by the API.

## Errors

| Status | Meaning |
|---|---|
| 400 | Bad request: missing or invalid fields |
| 401 | Missing token, or wrong username/password |
| 403 | Invalid/expired token, or you are not allowed to do this |
| 404 | Resource not found |
| 409 | Conflict: username or email already in use |
| 429 | Too many requests (rate limit) |
| 500 | Internal server error |

Most errors are returned as `{"message": "..."}`. Errors from the central error handler (unknown route, rate limit) use `{"error": {"message": "...", "status": 404}}`.

## Rate limits

- General: 300 requests per 15 minutes per IP address for `/api`.
- Login: 10 requests per 15 minutes per IP address for `/api/auth/login`.

Rate limit status is sent in the `RateLimit` response headers.