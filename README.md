# USX-teht: Assignment 6, Part B: API Documentation

**Branch:** https://github.com/TwIzZyRichhh/USX-Teht/tree/docs

## Implementation

I documented the REST API with **[apidoc](https://apidocjs.com/)**. The documentation is generated from annotation comments in the source code and served by the Express app itself.

1. **Installed** the tool as a dev dependency: `npm i -D apidoc`
2. **Configuration:** `apidoc.json` (title, version, base URL, order of the groups) and `docs-header.md`, which is shown as the *Introduction* page (base URL, JWT authentication, error codes, rate limits).
3. **Annotations:** every endpoint has an `@api` comment block above its route in `src/routes/auth-router.js`, `user-router.js` and `media-router.js`. Each block describes the permission, headers, parameters, request body, a sample request, a success response and error responses. Blocks that repeat (token authentication, 401/403/429/500 errors) are defined once in `src/docs/definitions.js` and reused with `@apiUse`.
4. **Generating:** the npm script `"apidoc": "apidoc -i src/ -o docs/"` creates the `docs/` folder: `npm run apidoc`
5. **Serving:** `app.use('/docs', ..., express.static('docs'))` in `src/views/index.js`. The documentation is at **http://localhost:3000/docs/**
6. `docs/` is in `.gitignore` because it is generated. Run `npm run apidoc` after cloning.

### Documented endpoints

| Group | Endpoints |
|---|---|
| Authentication | `POST /api/auth/login`, `GET /api/auth/me` |
| User | `GET /api/users`, `POST /api/users`, `GET /api/users/:id`, `PUT /api/users/:id`, `DELETE /api/users/:id` |
| Media | `GET /api/media`, `GET /api/media/:id`, `PUT /api/media/:id`, `DELETE /api/media/:id` |

### Problems I found and fixed

- **Helmet's Content-Security-Policy blocked the documentation page.** The apidoc page compiles templates in the browser, which needs `'unsafe-eval'`, so with the default policy the page was blank. I relaxed the policy **only for the `/docs` route**; the API keeps the strict default policy.
- **Owner check for media.** The documentation says that only the owner of a media item can update or delete it, but the model functions did not check the owner. I added `AND user_id = ?` to the update query and an ownership check to the delete transaction. Other users now get `404 Media item not found or you are not the owner`.

## Screenshots

![Docs front page](screenshots/docs-intro.png)
![Login endpoint docs](screenshots/docs-login.png)
![Login request and response](screenshots/login-request.png)
![Protected request with token](screenshots/users-request.png)
![Error response](screenshots/error-response.png)