# Today's Task

## Overview

Today's Task is a full-stack Todo List application designed to help users manage their daily tasks through a simple and intuitive interface inspired by the peaceful atmosphere of the Japanese countryside.

This application was developed as a personal portfolio project to gain hands-on experience in full-stack web development, REST API design, database management, version control and cloud deployment.

## Live Demo

[View Today's Task](https://to-do-list-simple-chi.vercel.app)

**Note:** The backend is hosted on Render's free tier. The initial request may take longer to respond after a period of inactivity.

## Screenshot

![Today's Task application screenshot](../screenshots/todo-app.png)

## Features

- Create tasks with a title and an optional description.
- View existing tasks.
- Edit task titles and descriptions.
- Mark tasks as completed or incomplete.
- Delete tasks.
- Persistent data storage using PostgreSQL.
- Server-side input validation.
- Responsive design for desktop and mobile devices.
- Separate development and production database environments.

## Tech Stack

| Category | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Backend | Express.js, TypeScript |
| Runtime and Package Manager | Bun |
| Input Validation | Zod |
| ORM | Prisma |
| Database | PostgreSQL |
| Database Hosting | Neon |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git and GitHub |

## Architecture

The application follows a three-tier architecture, separating the frontend, backend and database.

**Frontend — Next.js**

Handles the user interface, user interactions, application state and HTTP requests to the backend.

**Backend — Express.js**

Provides REST API endpoints, validates incoming requests, handles application logic and communicates with the database through Prisma.

**Database — PostgreSQL**

Stores task information persistently using a cloud-hosted PostgreSQL database provided by Neon.

The frontend communicates with the backend through HTTP requests, while the backend communicates with PostgreSQL through Prisma ORM.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos` | Retrieve all tasks |
| GET | `/todos/:id` | Retrieve a specific task |
| POST | `/todos` | Create a new task |
| PATCH | `/todos/:id` | Update an existing task |
| DELETE | `/todos/:id` | Delete a task |

## Local Setup

### Prerequisites

- Git
- Bun
- A PostgreSQL database or Neon account

### 1. Clone the repository

```bash
git clone https://github.com/vinixcollen/to-do-list-simple.git
cd to-do-list-simple
```

### 2. Set up the backend

```bash
cd backend
bun install
```

Create a `.env` file inside the backend directory and configure the database connection using the environment variables described below.

Generate the Prisma Client and apply the database migrations:

```bash
bunx prisma generate
bunx prisma migrate deploy
```

Start the backend server:

```bash
bun run index.ts
```

The backend will be available at `http://localhost:3001`.

### 3. Set up the frontend

Open a separate terminal from the project root.

```bash
cd frontend
bun install
bun run dev
```

The frontend will be available at `http://localhost:3000`.

## Environment Variables

### Backend

Create a `.env` file inside the `backend` directory.

```env
DATABASE_URL="your_postgresql_connection_string"
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection string |
| `FRONTEND_URL` | Additional allowed frontend origin for CORS |
| `PORT` | Backend server port, defaults to 3001 |

### Frontend

The frontend supports the following environment variable, which can be configured in a `.env.local` file inside the `frontend` directory.

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_BACKEND_URL` | Base URL of the backend API |

The frontend defaults to `http://localhost:3001` when this variable is not provided.

Sensitive environment variables, including database credentials, should never be committed to version control.

## Deployment

The application is deployed using the following cloud services:

- **Vercel:** Frontend hosting.
- **Render:** Backend hosting.
- **Neon:** PostgreSQL database hosting.

Separate Neon database branches are used for development and production to prevent local development activities from affecting production data.

Environment variables are configured independently for each deployment environment.

## Limitations

- The application does not currently support user authentication or individual accounts.
- All visitors share the same production Todo list.
- The backend may experience cold starts due to Render's free-tier hosting.
- The application is intended as a portfolio demonstration and is not designed for storing private or sensitive information.