# Project Management API

A complete REST API backend for managing projects and tasks with user authentication.

## Features

- User authentication with JWT
- Project CRUD operations
- Task management with filtering
- Dashboard summary
- Input validation
- Error handling

## Tech Stack

- Node.js
- Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd getwork_backend
```

2. Install dependencies

```bash
npm install
```

3. Create `.env` file

```bash
cp .env.example .env
```

4. Update `.env` with your configuration

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/project_management
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Start the server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Projects

- `POST /api/projects` - Create project
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks

- `POST /api/projects/:projectId/tasks` - Create task
- `GET /api/projects/:projectId/tasks` - Get all tasks (with filters)
- `PUT /api/projects/:projectId/tasks/:taskId` - Update task
- `DELETE /api/projects/:projectId/tasks/:taskId` - Delete task

### Dashboard

- `GET /api/summary` - Get task summary

## Task Filtering

Query parameters for `GET /api/projects/:projectId/tasks`:

- `status` - Filter by status (todo, in-progress, done)
- `priority` - Filter by priority (low, medium, high)
- `search` - Search in title and description

Example:
```
GET /api/projects/123/tasks?status=done&priority=high&search=api
```

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_token>
```

## Project Structure

```
getwork_backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── dashboardController.js
│   ├── projectController.js
│   └── taskController.js
├── middleware/
│   ├── auth.js
│   ├── errorHandler.js
│   └── validate.js
├── models/
│   ├── Project.js
│   ├── Task.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── dashboardRoutes.js
│   ├── projectRoutes.js
│   └── taskRoutes.js
├── utils/
│   └── generateToken.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Error Handling

All errors are returned in the following format:

```json
{
  "message": "Error description",
  "stack": "Stack trace (only in development)"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

