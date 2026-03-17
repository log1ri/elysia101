# Elysia with Bun runtime

<img src="https://ap0nia.github.io/eden-query/assets/elysia_v.webp" alt="elysia">

Simple REST API built with Elysia + Bun + SQLite.

<p>
	<img src="https://img.shields.io/badge/Bun-runtime-black?style=for-the-badge&logo=bun" alt="Bun" />
	<img src="https://img.shields.io/badge/Elysia-framework-2dd4bf?style=for-the-badge" alt="Elysia" />
	<img src="https://img.shields.io/badge/SQLite-database-0ea5e9?style=for-the-badge" alt="SQLite" />
	<img src="https://img.shields.io/badge/JWT-auth-f59e0b?style=for-the-badge" alt="JWT" />
</p>

## Features

- CRUD books
- Register / Login user
- JWT auth with `httpOnly` cookie
- Route protection with guard
- Rate limit per IP
- Swagger API docs

## Tech Stack

- Runtime: Bun
- Framework: Elysia
- Database: SQLite (`bun:sqlite`)
- Auth: `@elysiajs/jwt`
- Docs: `@elysiajs/swagger`
- Rate limit: `elysia-rate-limit`


## Setup

### 1) Install dependencies

```bash
bun install
```

### 2) Configure environment variables

Create `.env` file:

```env
JWT_SECRET=super_secret_key
```

If `JWT_SECRET` is missing, app will fallback to `default_secret`.

### 3) Run development server

```bash
bun run dev
```

Server runs at:

- API: `http://localhost:8000`
- Swagger: `http://localhost:8000/swagger`

## NPM Scripts

```bash
bun run dev     # watch mode
bun run build   # build to dist/
bun run start   # run production build
```

## Authentication Flow

1. `POST /register` to create user
2. `POST /login` to verify credential
3. Server sets `auth` cookie (JWT)
4. Protected routes check token before handling request

## API Endpoints

### Public

| Method | Path | Description |
|---|---|---|
| POST | `/register` | Register new user |
| POST | `/login` | Login and set auth cookie |

### Protected

| Method | Path | Description |
|---|---|---|
| GET | `/` | Get all books |
| GET | `/books/:id` | Get one book by id |
| POST | `/books` | Create a book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

## Notes

- Current DB file is `mydb2.sqlite`
- Token cookie lifetime is `7 days`
- Rate limit is currently set to `20 requests / minute`

## License

For learning and internal use.