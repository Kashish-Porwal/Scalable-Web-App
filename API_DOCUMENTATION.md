# API Documentation

Base URL: `http://localhost:5000/api`

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Authentication Endpoints

### Register User
- **POST** `/auth/register`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response** (201):
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "data": {
      "token": "jwt_token_here",
      "user": {
        "id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
  }
  ```

### Login User
- **POST** `/auth/login`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "token": "jwt_token_here",
      "user": {
        "id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
  }
  ```

### Get Current User
- **GET** `/auth/me`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "id": "user_id",
        "name": "John Doe",
        "email": "john@example.com",
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    }
  }
  ```

## Profile Endpoints

### Get Profile
- **GET** `/profile`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "id": "user_id",
        "name": "John Doe",
        "email": "john@example.com",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    }
  }
  ```

### Update Profile
- **PUT** `/profile`
- **Access**: Private
- **Request Body** (all fields optional):
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Profile updated successfully",
    "data": {
      "user": {
        "id": "user_id",
        "name": "Jane Doe",
        "email": "jane@example.com",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    }
  }
  ```

## Tasks Endpoints

### Get All Tasks
- **GET** `/tasks`
- **Access**: Private
- **Query Parameters** (all optional):
  - `status`: Filter by status (`pending`, `in-progress`, `completed`)
  - `priority`: Filter by priority (`low`, `medium`, `high`)
  - `search`: Search in title and description
- **Example**: `/tasks?status=pending&priority=high&search=meeting`
- **Response** (200):
  ```json
  {
    "success": true,
    "count": 2,
    "data": {
      "tasks": [
        {
          "_id": "task_id",
          "title": "Task Title",
          "description": "Task Description",
          "status": "pending",
          "priority": "high",
          "user": "user_id",
          "createdAt": "2024-01-01T00:00:00.000Z",
          "updatedAt": "2024-01-01T00:00:00.000Z"
        }
      ]
    }
  }
  ```

### Get Single Task
- **GET** `/tasks/:id`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "data": {
      "task": {
        "_id": "task_id",
        "title": "Task Title",
        "description": "Task Description",
        "status": "pending",
        "priority": "high",
        "user": "user_id",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    }
  }
  ```

### Create Task
- **POST** `/tasks`
- **Access**: Private
- **Request Body**:
  ```json
  {
    "title": "Task Title",
    "description": "Task Description",
    "status": "pending",
    "priority": "medium"
  }
  ```
- **Note**: `status` and `priority` are optional (defaults: `pending`, `medium`)
- **Response** (201):
  ```json
  {
    "success": true,
    "message": "Task created successfully",
    "data": {
      "task": {
        "_id": "task_id",
        "title": "Task Title",
        "description": "Task Description",
        "status": "pending",
        "priority": "medium",
        "user": "user_id",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    }
  }
  ```

### Update Task
- **PUT** `/tasks/:id`
- **Access**: Private
- **Request Body** (all fields optional):
  ```json
  {
    "title": "Updated Title",
    "description": "Updated Description",
    "status": "completed",
    "priority": "high"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Task updated successfully",
    "data": {
      "task": {
        "_id": "task_id",
        "title": "Updated Title",
        "description": "Updated Description",
        "status": "completed",
        "priority": "high",
        "user": "user_id",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    }
  }
  ```

### Delete Task
- **DELETE** `/tasks/:id`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Task deleted successfully",
    "data": {}
  }
  ```

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": [
    {
      "msg": "Validation error message",
      "param": "field_name"
    }
  ]
}
```

### Common Status Codes
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing or invalid token)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error

## Health Check

### Health Check
- **GET** `/health`
- **Access**: Public
- **Response** (200):
  ```json
  {
    "status": "OK",
    "message": "Server is running"
  }
  ```

