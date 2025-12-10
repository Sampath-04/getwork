# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

---

## Auth Endpoints

### Register User

**POST** `/auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Login User

**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Get Profile

**GET** `/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

## Project Endpoints

### Create Project

**POST** `/projects`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "New Website",
  "description": "Build a new company website"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "New Website",
  "description": "Build a new company website",
  "user": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Get All Projects

**GET** `/projects`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "New Website",
    "description": "Build a new company website",
    "user": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get Project by ID

**GET** `/projects/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "New Website",
  "description": "Build a new company website",
  "user": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Update Project

**PUT** `/projects/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "Updated Website Project",
  "description": "Updated description"
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Updated Website Project",
  "description": "Updated description",
  "user": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

---

### Delete Project

**DELETE** `/projects/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Project deleted successfully"
}
```

---

## Task Endpoints

### Create Task

**POST** `/projects/:projectId/tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "Design homepage",
  "description": "Create mockups for homepage",
  "status": "todo",
  "priority": "high",
  "dueDate": "2024-01-20T00:00:00.000Z"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Design homepage",
  "description": "Create mockups for homepage",
  "status": "todo",
  "priority": "high",
  "dueDate": "2024-01-20T00:00:00.000Z",
  "project": "507f1f77bcf86cd799439012",
  "user": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Get All Tasks (with Filters)

**GET** `/projects/:projectId/tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional) - Filter by status: `todo`, `in-progress`, `done`
- `priority` (optional) - Filter by priority: `low`, `medium`, `high`
- `search` (optional) - Search in title and description

**Examples:**
```
GET /projects/507f1f77bcf86cd799439012/tasks
GET /projects/507f1f77bcf86cd799439012/tasks?status=done
GET /projects/507f1f77bcf86cd799439012/tasks?status=in-progress&priority=high
GET /projects/507f1f77bcf86cd799439012/tasks?search=design
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Design homepage",
    "description": "Create mockups for homepage",
    "status": "todo",
    "priority": "high",
    "dueDate": "2024-01-20T00:00:00.000Z",
    "project": "507f1f77bcf86cd799439012",
    "user": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Update Task

**PUT** `/projects/:projectId/tasks/:taskId`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "Design homepage",
  "description": "Create mockups for homepage",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2024-01-20T00:00:00.000Z"
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Design homepage",
  "description": "Create mockups for homepage",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2024-01-20T00:00:00.000Z",
  "project": "507f1f77bcf86cd799439012",
  "user": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T12:00:00.000Z"
}
```

---

### Delete Task

**DELETE** `/projects/:projectId/tasks/:taskId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

---

## Dashboard Endpoints

### Get Summary

**GET** `/summary`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "totalTasks": 25,
  "completedTasks": 10,
  "pendingTasks": 15
}
```

---

## Data Models

### User
```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string",
  "password": "string (hashed)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Project
```json
{
  "_id": "ObjectId",
  "title": "string (required)",
  "description": "string",
  "user": "ObjectId (ref: User)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Task
```json
{
  "_id": "ObjectId",
  "title": "string (required)",
  "description": "string",
  "status": "enum: ['todo', 'in-progress', 'done']",
  "priority": "enum: ['low', 'medium', 'high']",
  "dueDate": "Date",
  "project": "ObjectId (ref: Project)",
  "user": "ObjectId (ref: User)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized to access this resource"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error message"
}
```

