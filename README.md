# USX-teht: Assignment 6, Part A: Security Basics

**Branch:** https://github.com/TwIzZyRichhh/USX-Teht/tree/security

## 1. Password hashing with bcrypt

- **Registration (`POST /api/users`):** the password must be at least 8 characters. It is hashed with `bcrypt.genSalt(10)` and `bcrypt.hash()` (package `bcryptjs`) and only the hash is stored in the database.
- **Login (`POST /api/auth/login`):** the user is fetched by username only (`selectUserByUsername`) and the password is checked with `bcrypt.compare()`. The hash is removed before the token is created and before the response is sent.
- Unknown user and wrong password return the same `401` message, so attackers cannot find out which usernames exist.
- `npm run hash-passwords` converts old plain text passwords in the database to hashes.

## 2. Other security practices

| Practice | What I did | Why |
|---|---|---|
| Security headers (`helmet`) | `app.use(helmet())` in `index.js` | Sets CSP, HSTS, `X-Content-Type-Options` etc. Protects against XSS, clickjacking and MIME sniffing. |
| Restrictive CORS (`cors`) | Only the origin in `ALLOWED_ORIGIN` is allowed | The front-end runs on another origin, but other websites should not be able to use the API from a browser. |
| Rate limiting (`express-rate-limit`) | 300 requests / 15 min for `/api`, 10 / 15 min for `/api/auth/login` | Slows down brute-force password guessing and abuse. |
| Authentication on routes | `authenticateToken` added to user routes (except registration) and to `PUT`/`DELETE` of media | These routes use `req.user` for owner checks, so the token must be verified first. |
| Error handling | 500 errors return a generic message, details only in the server log | Database messages reveal internal details that help attackers. |


Secrets (`JWT_SECRET`, DB credentials) are in `.env`, which is in `.gitignore`. All SQL queries use parameterized `?` placeholders.

## 3. Bonus: forgotten password reset

1. The user sends their email to `POST /api/auth/forgot-password`. The response is always the same ("if the address exists, a link was sent"), so registered emails cannot be discovered.
2. The server creates a random single-use token (`crypto.randomBytes(32)`), stores only its hash and an expiry time (e.g. 30 min) in the database, and emails a link containing the token.
3. The user opens the link and submits a new password and the token to `POST /api/auth/reset-password`.
4. The server checks that the token exists, has not expired and is unused, hashes the new password with bcrypt, saves it and marks the token as used.
5. Both endpoints are rate limited.