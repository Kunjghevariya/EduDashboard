# Interactive Student Learning Dashboard

Production-style full-stack student learning dashboard built for the Ikaansh Edutech Intern/Junior Frontend Developer assignment.

This project follows the assignment brief in [KUNJ GHEVARIYA assign.pdf](/Users/kunjghevariya/Downloads/KUNJ%20GHEVARIYA%20assign.pdf) and delivers:

- JWT-based authentication
- protected student dashboard flows
- course, lesson, and quiz management
- analytics and leaderboard views
- real-time notifications with Socket.IO
- mobile-first responsive UI
- dark/light theme support
- course search and quiz filtering
- PostgreSQL schema via Prisma and SQL export

## Stack

- Frontend: React 19, Vite, Redux Toolkit, Tailwind CSS v4, Framer Motion, Chart.js
- Backend: Node.js, Express 5, Prisma ORM, PostgreSQL, Socket.IO
- Auth: JWT
- Database: PostgreSQL

## Roles

- `STUDENT`: take quizzes, complete lessons, view analytics
- `TEACHER`: create courses, lessons, and quizzes
- `ADMIN`: create teachers, manage users, oversee platform data

## Assignment Coverage

### Primary goals

- Student registration and login
- JWT-secured routes
- dashboard overview with progress and stats
- course list and course details
- lesson completion tracking
- MCQ quiz flow with timer and instant result view
- quiz attempt persistence
- analytics with charts and trends
- REST API with PostgreSQL schema, validation, and error handling

### Bonus goals

- real-time notifications for quiz publishing via WebSocket
- toast notifications
- mobile-first responsive design
- dark/light mode toggle
- search courses by name or category
- filter quizzes by difficulty and date
- leaderboard

## Project Structure

```text
student-dashboard copy/
├── README.md
├── frontend/
│   ├── .env
│   ├── .env.example
│   ├── .env.production.example
│   ├── package.json
│   ├── vite.config.js
│   └── src/
├── server/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── schema.sql
│   │   └── seed.js
│   └── src/
└── tmp/
```

## Environment Variables

### Frontend

File: [frontend/.env](/Users/kunjghevariya/Desktop/student-dashboard%20copy/frontend/.env)

```env
VITE_API_BASE_URL="http://localhost:5001/api"
VITE_SOCKET_URL="http://localhost:5001"
```

File: [frontend/.env.example](/Users/kunjghevariya/Desktop/student-dashboard%20copy/frontend/.env.example)

```env
VITE_API_BASE_URL="http://localhost:5001/api"
VITE_SOCKET_URL="http://localhost:5001"
```

File: [frontend/.env.production.example](/Users/kunjghevariya/Desktop/student-dashboard%20copy/frontend/.env.production.example)

```env
VITE_API_BASE_URL="https://api.your-domain.com/api"
VITE_SOCKET_URL="https://api.your-domain.com"
```

### Backend

File: [server/.env](/Users/kunjghevariya/Desktop/student-dashboard%20copy/server/.env)

```env
DATABASE_URL="postgresql://kunjghevariya:password@localhost:5432/student_dashboard"
PORT=5001
JWT_SECRET="kunj_secret_key"
CLIENT_URL="http://localhost:5173"
```

File: [server/.env.example](/Users/kunjghevariya/Desktop/student-dashboard%20copy/server/.env.example)

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/student_dashboard"
PORT=5001
JWT_SECRET="replace_this_with_a_secure_secret"
CLIENT_URL="http://localhost:5173"
```

### Production notes

- Change `JWT_SECRET` to a strong private value before deployment.
- Point `CLIENT_URL` to the deployed frontend origin.
- Point `VITE_API_BASE_URL` and `VITE_SOCKET_URL` to the deployed backend origin.
- Keep frontend and backend origins aligned for CORS and Socket.IO.

## Database Schema

Primary schema file:

- [server/prisma/schema.prisma](/Users/kunjghevariya/Desktop/student-dashboard%20copy/server/prisma/schema.prisma)

PostgreSQL SQL export:

- [server/prisma/schema.sql](/Users/kunjghevariya/Desktop/student-dashboard%20copy/server/prisma/schema.sql)

### Core entities

- `User`
- `Course`
- `Lesson`
- `Quiz`
- `Question`
- `QuizAttempt`
- `LessonProgress`

### Relationships summary

- A teacher can own many courses.
- A course contains many lessons and quizzes.
- A quiz contains many questions and attempts.
- A student can complete many lessons through `LessonProgress`.
- A student can attempt many quizzes through `QuizAttempt`.

## Local Setup

### Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 14+

### 1. Install backend dependencies

```bash
cd server
npm install
```

### 2. Configure backend env

Use [server/.env.example](/Users/kunjghevariya/Desktop/student-dashboard%20copy/server/.env.example) as reference and keep [server/.env](/Users/kunjghevariya/Desktop/student-dashboard%20copy/server/.env) updated.

### 3. Generate Prisma client and sync schema

```bash
cd server
npm run prisma:generate
npm run db:push
```

### 4. Seed sample data

```bash
cd server
node prisma/seed.js
```

### 5. Start backend

```bash
cd server
npm run dev
```

Backend runs on:

- `http://localhost:5001`
- health check: `http://localhost:5001/api/health`

### 6. Install frontend dependencies

```bash
cd frontend
npm install
```

### 7. Configure frontend env

Use [frontend/.env.example](/Users/kunjghevariya/Desktop/student-dashboard%20copy/frontend/.env.example) as reference and keep [frontend/.env](/Users/kunjghevariya/Desktop/student-dashboard%20copy/frontend/.env) updated.

### 8. Start frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

- `http://localhost:5173`

## Seeded Accounts

Created by [server/prisma/seed.js](/Users/kunjghevariya/Desktop/student-dashboard%20copy/server/prisma/seed.js):

- Admin
  - email: `admin@gmail.com`
  - password: `123456`
- Teacher
  - email: `teacher@gmail.com`
  - password: `123456`
- Student
  - email: `student@gmail.com`
  - password: `123456`

## Scripts

### Frontend

```bash
cd frontend
npm run dev
npm run build
npm run preview
npm run lint
```

### Backend

```bash
cd server
npm run dev
npm start
npm run prisma:generate
npm run prisma:validate
npm run db:push
```

## Frontend Production Build

```bash
cd frontend
npm run build
```

Build output:

- `frontend/dist/`

Preview production build locally:

```bash
cd frontend
npm run preview -- --host 127.0.0.1 --port 4173
```

## Backend Production Run

```bash
cd server
npm start
```

Important:

- `prestart` automatically runs Prisma client generation.
- If the Prisma schema changes, rerun `npm run db:push` before starting the server.

## API Summary

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Courses

- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`

### Lessons

- `POST /api/lessons`
- `GET /api/lessons/course/:courseId`
- `PUT /api/lessons/:id/complete`

### Quizzes

- `GET /api/quizzes`
- `GET /api/quizzes/:id`
- `POST /api/quizzes`
- `POST /api/quizzes/:id/submit`
- `DELETE /api/quizzes/:id`

### Analytics

- `GET /api/analytics`
- `GET /api/analytics/overview`
- `GET /api/analytics/leaderboard`

### Users

- `GET /api/users/profile`
- `GET /api/users`
- `POST /api/users/teachers`
- `POST /api/users/create`
- `PUT /api/users/:id/role`
- `DELETE /api/users/:id`

## Architecture Notes

- The frontend uses Redux Toolkit for API-driven state and role-aware views.
- The backend uses Prisma as the single source of truth for schema design.
- Socket.IO broadcasts live quiz availability notifications to connected students.
- The course progress model uses `LessonProgress` so completion is tracked per student instead of globally.

## Troubleshooting

### Prisma field missing at runtime

If you see errors like unknown Prisma fields, regenerate and sync:

```bash
cd server
npm run prisma:generate
npm run db:push
```

Then restart the backend.

### Port mismatch

Frontend defaults expect backend on port `5001`.

If you run the backend on a different port, update:

- [frontend/.env](/Users/kunjghevariya/Desktop/student-dashboard%20copy/frontend/.env)
- `VITE_API_BASE_URL`
- `VITE_SOCKET_URL`

### CORS or socket issues

Make sure backend `CLIENT_URL` matches the frontend origin exactly.

## Delivery Notes

This repository includes:

- one root universal README
- frontend and backend env references
- Prisma schema
- PostgreSQL SQL schema export
- setup instructions with seeded credentials

That matches the assignment request for a runnable submission with clear setup and database schema delivery.
