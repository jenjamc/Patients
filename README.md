# Patients Management App

A full-stack web application for managing patient records. Users can register, sign in, and browse patients. Admin users get full CRUD access; regular users have read-only access.

## Tech stack

| Layer    | Stack                                      |
| -------- | ------------------------------------------ |
| Frontend | Next.js, React, TypeScript                 |
| Backend  | NestJS, TypeORM, PostgreSQL, JWT auth      |
| Database | PostgreSQL 15                              |
| DevOps   | Docker, Docker Compose                     |

## Project structure

```
.
├── backend/          # NestJS REST API
├── frontend/         # Next.js web app
├── docker-compose.yml
└── .env              # Shared environment variables for Docker Compose
```

## Features

- User registration and login (JWT)
- Role-based access:
  - **Admin** — create, read, update, delete patients
  - **User** — read-only patient list
- Patient list with search, sorting, and pagination
- Swagger API docs at `/api/docs`

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/)
- For local (non-Docker) development:
  - Node.js 22+
  - npm
  - PostgreSQL 15 (or use only the database container from Compose)

---

## Quick start with Docker Compose

### 1. Configure environment

Copy the example env file and adjust values if needed:

```bash
cp .env.example .env
```

Default ports:

| Service  | URL                         |
| -------- | --------------------------- |
| Frontend | http://localhost:3000       |
| Backend  | http://localhost:3001       |
| API docs | http://localhost:3001/api/docs |
| Database | localhost:5434              |

### 2. Build images

```bash
docker compose build
```

Build a specific service:

```bash
docker compose build backend
docker compose build frontend
```

### 3. Start all services

```bash
docker compose up
```

Run in the background:

```bash
docker compose up -d
```

### 4. Open the app

Go to [http://localhost:3000](http://localhost:3000).

1. Click **Create one** to register.
2. Choose **Admin** for full access, or **User** for read-only access.
3. Sign in and manage patients.

### 5. Stop services

```bash
docker compose down
```

Remove containers and the database volume:

```bash
docker compose down -v
```

### Useful Docker commands

```bash
# View logs
docker compose logs -f

# Logs for one service
docker compose logs -f backend

# Rebuild and restart after code changes
docker compose up --build

# Check running containers
docker compose ps
```

---

## Local development (without Docker)

Run each part separately. You still need PostgreSQL running (locally or via `docker compose up db`).

### 1. Start the database (optional)

If you don't have PostgreSQL installed locally:

```bash
docker compose up db
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env   # if present, or use the values below
npm run start:dev
```

Backend `.env` example:

```env
BACKEND_PORT=3001
DB_HOST=localhost
DB_PORT=5434
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=patients_db
JWT_SECRET=jwt-secret
JWT_EXPIRES_IN=7d
```

API: [http://localhost:3001](http://localhost:3001)  
Swagger: [http://localhost:3001/api/docs](http://localhost:3001/api/docs)

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend `.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

App: [http://localhost:3000](http://localhost:3000)

---

## Environment variables

Root `.env` (used by Docker Compose):

| Variable              | Default                  | Description                    |
| --------------------- | ------------------------ | ------------------------------ |
| `DB_USERNAME`         | `postgres`               | PostgreSQL user                |
| `DB_PASSWORD`         | `postgres`               | PostgreSQL password            |
| `DB_NAME`             | `patients_db`            | Database name                  |
| `DB_PORT`             | `5434`                   | Host port for PostgreSQL       |
| `BACKEND_PORT`        | `3001`                   | Host port for the API          |
| `JWT_SECRET`          | `jwt-secret`             | Secret for signing JWT tokens  |
| `JWT_EXPIRES_IN`      | `7d`                     | JWT expiration                 |
| `FRONTEND_PORT`       | `3000`                   | Host port for the web app      |
| `NEXT_PUBLIC_API_URL` | `http://localhost:3001`  | API URL used by the frontend   |

> **Note:** `NEXT_PUBLIC_API_URL` is baked into the frontend at build time. After changing it, rebuild the frontend image: `docker compose build frontend`.

---

## API overview

| Method | Endpoint           | Access        | Description              |
| ------ | ------------------ | ------------- | ------------------------ |
| POST   | `/auth/register`   | Public        | Register a new user      |
| POST   | `/auth/login`      | Public        | Sign in, get JWT         |
| GET    | `/auth/me`         | Authenticated | Current user profile     |
| GET    | `/patients`        | User, Admin   | List patients (paginated)|
| GET    | `/patients/:id`    | User, Admin   | Get one patient          |
| POST   | `/patients`        | Admin         | Create patient           |
| PUT    | `/patients/:id`    | Admin         | Update patient           |
| DELETE | `/patients/:id`    | Admin         | Delete patient           |

Full interactive docs: [http://localhost:3001/api/docs](http://localhost:3001/api/docs)
