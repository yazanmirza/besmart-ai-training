# Backend API with CRUD Operations and n8n Integration

## Project Overview

This project demonstrates a Node.js backend API that provides CRUD operations, data validation, application logging, and integration with an n8n automation workflow.

The backend receives requests, processes user data, validates input, logs system activities, and triggers an n8n workflow through an API endpoint.

---

# Technologies Used

- Node.js
- Express.js
- Axios
- Zod Validation
- Winston Logger
- n8n Automation

---

# Project Features

## 1. CRUD Operations

The API implements complete CRUD functionality:

- Create users
- Read users
- Update users
- Delete users


## 2. Data Validation

Zod library is used to validate incoming user data.

Validation rules:

- Name must contain at least 2 characters.
- Email must be in a valid email format.

Example request:

```json
{
  "name": "Ali",
  "email": "ali@test.com"
}
```

---

## 3. Logging System

Winston Logger is implemented to monitor application activities.

The system logs:

- User creation
- User updates
- User deletion
- n8n workflow execution status

Logs are stored in:

```
logs/app.log
```

---

# API Endpoints

## Health Check Endpoint

### GET

```
http://localhost:3000/
```

Response:

```json
{
  "message": "Backend API is running"
}
```

---

# Users API

## Get All Users

### GET

```
http://localhost:3000/users
```

Returns all available users.

---

## Create User

### POST

```
http://localhost:3000/users
```

Request Body:

```json
{
  "name": "Ali",
  "email": "ali@test.com"
}
```

Example Response:

```json
{
  "message": "User created successfully",
  "user": {
    "id": 2,
    "name": "Ali",
    "email": "ali@test.com"
  }
}
```

---

## Update User

### PUT

```
http://localhost:3000/users/:id
```

Example:

```
http://localhost:3000/users/2
```

Request Body:

```json
{
  "name": "Ali Updated",
  "email": "aliupdated@test.com"
}
```

---

## Delete User

### DELETE

```
http://localhost:3000/users/:id
```

Example:

```
http://localhost:3000/users/2
```

---

# n8n Workflow Integration

The backend can trigger an n8n automation workflow through this endpoint:

### POST

```
http://localhost:3000/trigger-workflow
```

The communication flow:

```
Backend API
      |
      |
      v
n8n Webhook
      |
      |
      v
Workflow Processing
      |
      |
      v
Response Returned to Backend
```

---

## Example n8n Response

```json
{
  "message": "Workflow triggered successfully",
  "n8nResponse": {
    "status": "success",
    "message": "Received from Backend API"
  }
}
```

---

# Installation

Install required dependencies:

```bash
npm install
```

---

# Running the Server

Start the backend server:

```bash
node server.js
```

The server will run on:

```
http://localhost:3000
```

---

# Project Structure

```
backend-api/

│
├── server.js
├── logger.js
├── package.json
├── package-lock.json
│
└── logs/
    └── app.log
```

---

# Testing

The API was tested successfully using REST Client.

Tested operations:

✅ Health check endpoint  
✅ Create user endpoint  
✅ Get users endpoint  
✅ Update user endpoint  
✅ Delete user endpoint  
✅ n8n workflow trigger endpoint  
✅ Logging system  

---
