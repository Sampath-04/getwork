# Project Folder Structure

```
getwork_backend/
│
├── config/
│   └── db.js                    # MongoDB connection config
│
├── controllers/
│   ├── authController.js        # Auth logic (register, login, profile)
│   ├── dashboardController.js   # Dashboard summary logic
│   ├── projectController.js     # Project CRUD logic
│   └── taskController.js        # Task CRUD + filtering logic
│
├── middleware/
│   ├── auth.js                  # JWT authentication middleware
│   ├── errorHandler.js          # Global error handler
│   └── validate.js              # Input validation rules
│
├── models/
│   ├── User.js                  # User schema (with bcrypt)
│   ├── Project.js               # Project schema
│   └── Task.js                  # Task schema
│
├── routes/
│   ├── authRoutes.js            # /api/auth routes
│   ├── dashboardRoutes.js       # /api/summary route
│   ├── projectRoutes.js         # /api/projects routes
│   └── taskRoutes.js            # /api/projects/:id/tasks routes
│
├── utils/
│   └── generateToken.js         # JWT token generator
│
├── .env                         # Environment variables
├── .env.example                 # Example env file
├── .gitignore                   # Git ignore rules
├── API_DOCUMENTATION.md         # Complete API docs
├── FOLDER_STRUCTURE.md          # This file
├── package.json                 # Dependencies
├── postman_collection.json      # Postman collection
├── README.md                    # Setup instructions
└── server.js                    # Main entry point
```

## Key Design Patterns

### 1. MVC Architecture
- **Models**: Database schemas with Mongoose
- **Controllers**: Business logic
- **Routes**: API endpoint definitions

### 2. Middleware Chain
```
Request → CORS → Body Parser → Route → Validation → Auth → Controller → Error Handler → Response
```

### 3. Protected Routes
All routes except `/auth/register` and `/auth/login` require JWT authentication.

### 4. Error Handling
Global error handler catches all errors and formats responses consistently.

### 5. Input Validation
express-validator middleware validates all inputs before reaching controllers.

## Data Flow Example

### Creating a Task:
```
POST /api/projects/:projectId/tasks
    ↓
taskRoutes.js (route definition)
    ↓
validate.js (taskValidation)
    ↓
auth.js (protect middleware)
    ↓
taskController.js (createTask)
    ↓
Task.js model (save to DB)
    ↓
Response with created task
```

## Security Features

1. **Password Hashing**: bcrypt pre-save hook in User model
2. **JWT Tokens**: Issued on login, verified on protected routes
3. **Input Validation**: All inputs validated before processing
4. **Authorization**: Users can only access their own resources
5. **Environment Variables**: Secrets stored in .env file

## API Organization

- `/api/auth/*` - Authentication endpoints
- `/api/projects/*` - Project management
- `/api/projects/:id/tasks/*` - Task management (nested under projects)
- `/api/summary` - Dashboard data

