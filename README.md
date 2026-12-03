# Node + MySQL Auth API

Express API with register, login (JWT) and a protected profile route. Runs locally and on Vercel.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your MySQL details and a long random `JWT_SECRET`.
3. Create the table: run `database.sql` in your database.
4. Start: `npm run dev` (auto-reload) or `npm start` → http://localhost:5000

On Vercel, add the same variables under Project → Settings → Environment Variables.

## Endpoints

| Method | URL | Auth | Body |
|---|---|---|---|
| GET | `/` | – | – (health check) |
| POST | `/api/auth/register` | – | `{ "name", "email", "password" }` |
| POST | `/api/auth/login` | – | `{ "email", "password" }` → returns `token` |
| GET | `/api/user/profile` | `Authorization: Bearer <token>` | – |

### Example

```json
POST /api/auth/register
{ "name": "Akash", "email": "akash@email.com", "password": "secret123" }
```

Responses: `201` registered · `400` missing/invalid fields · `409` email already registered · `401` wrong login or bad token.
