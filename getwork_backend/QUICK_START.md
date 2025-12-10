# Quick Start Guide

Get your Project Management API up and running in minutes.

## Installation

```bash
npm install
```

## Database Setup

Make sure MongoDB is running:

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

## Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update the values in `.env` if needed, especially:
- `JWT_SECRET` - Change to a random secure string
- `MONGODB_URI` - Your MongoDB connection string

## Start Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will start on `http://localhost:5000`

## Testing the API

### 1. Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

Save the `token` from the response.

### 2. Create a Project

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "My First Project",
    "description": "Building something awesome"
  }'
```

Save the `_id` of the project.

### 3. Create a Task

```bash
curl -X POST http://localhost:5000/api/projects/PROJECT_ID_HERE/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Setup backend",
    "description": "Initialize Node.js backend",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-01-25T00:00:00.000Z"
  }'
```

### 4. Get Tasks with Filters

```bash
curl -X GET "http://localhost:5000/api/projects/PROJECT_ID_HERE/tasks?status=in-progress&priority=high" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Get Dashboard Summary

```bash
curl -X GET http://localhost:5000/api/summary \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Using Postman

Import `postman_collection.json` into Postman:

1. Open Postman
2. Click "Import"
3. Select `postman_collection.json`
4. Set the `token` variable after logging in
5. Test all endpoints

## Common Issues

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running

### JWT Error
```
"message": "Not authorized, no token"
```
**Solution**: Include the token in Authorization header as `Bearer YOUR_TOKEN`

### Validation Error
```
"errors": [{"msg": "Email is required"}]
```
**Solution**: Check request body matches the required fields

## Next Steps

1. Check `API_DOCUMENTATION.md` for complete API reference
2. Import `postman_collection.json` for easy testing
3. Customize the models to fit your needs
4. Add more features as required

## Development Tips

- Use `nodemon` for auto-reload during development
- Check MongoDB Compass to view your data
- Use Postman to save and organize API requests
- Keep your JWT_SECRET secure and never commit it
- Use environment-specific .env files for different stages

