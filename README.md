# ASTU Express Server

A beginner Node.js and Express server (CommonJS, in-memory data).

## Run

```bash
npm install
node server.js
```

The server runs at http://localhost:3000.

## Endpoints

| Method | Route | Response |
|--------|-------|----------|
| GET | / | Welcome message |
| GET | /api/bootcamp | Bootcamp info |
| GET | /api/students | All students (200) |
| POST | /api/students | New student (201), or error (400) |

POST body: `{ "name": "Sara" }`
