```text
You are a Senior Full Stack Software Engineer and Software Architect.

Build a complete, production-ready Task Management Application using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The project must follow clean architecture, best practices, SOLID principles where appropriate, reusable components, proper error handling, and clean, well-documented code.

=========================================================
TECH STACK
=========================================================

Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- express-validator
- dotenv
- cors
- cookie-parser (optional)
- helmet
- morgan

Frontend
- React
- React Router DOM
- Axios
- Context API
- useReducer (DO NOT use useState for global application state)
- CSS Modules or Tailwind CSS
- Responsive Design

=========================================================
PROJECT STRUCTURE
=========================================================

backend/

├── src/
│   ├── config/
│   │      db.js
│   │      env.js
│   │
│   ├── controllers/
│   │      auth.controller.js
│   │      task.controller.js
│   │
│   ├── middleware/
│   │      auth.middleware.js
│   │      error.middleware.js
│   │      validate.middleware.js
│   │
│   ├── models/
│   │      User.js
│   │      Task.js
│   │
│   ├── routes/
│   │      auth.routes.js
│   │      task.routes.js
│   │
│   ├── validators/
│   │      auth.validator.js
│   │      task.validator.js
│   │
│   ├── services/
│   │      auth.service.js
│   │      task.service.js
│   │
│   ├── utils/
│   │      generateToken.js
│   │      ApiError.js
│   │
│   ├── app.js
│   └── server.js
│
├── package.json
└── .env


frontend/

src/

├── assets/
├── components/
│      Navbar/
│      TaskCard/
│      TaskForm/
│      SearchBar/
│      Filters/
│      Loader/
│      EmptyState/
│      ErrorMessage/
│      Modal/
│      Button/
│      Input/
│
├── pages/
│      Login.jsx
│      Register.jsx
│      Dashboard.jsx
│      NotFound.jsx
│
├── context/
│      AuthContext.jsx
│      TaskContext.jsx
│
├── reducers/
│      authReducer.js
│      taskReducer.js
│
├── actions/
│      authActions.js
│      taskActions.js
│
├── services/
│      axios.js
│      authService.js
│      taskService.js
│
├── hooks/
│      useAuth.js
│      useTasks.js
│
├── routes/
│      PrivateRoute.jsx
│
├── styles/
├── App.jsx
├── main.jsx
└── index.css

=========================================================
DATABASE MODELS
=========================================================

==================
User Model
==================

Fields

_id
name
email
password

Requirements

- name required
- email required
- email unique
- email lowercase
- password required
- password hashed using bcrypt
- timestamps enabled

Schema

{
    name:String,
    email:String,
    password:String
}

=========================================================

Task Model

Fields

_id
title
description
status
priority
dueDate
user
createdAt
updatedAt

Requirements

title
- required
- trim

description
- required

status

enum

To Do
In Progress
Done

default

To Do

priority

enum

Low
Medium
High

default

Medium

dueDate

required

user

ObjectId

ref User

timestamps enabled

=========================================================
AUTHENTICATION
=========================================================

Use JWT Authentication.

Passwords must be hashed using bcrypt.

JWT stored in Authorization header.

Authorization: Bearer <token>

Protected endpoints require authentication middleware.

Only authenticated users can access protected routes.

=========================================================
AUTH ENDPOINTS
=========================================================

POST /api/auth/register

Body

{
"name":"",
"email":"",
"password":""
}

Response

201 Created

---------------------------------------------------------

POST /api/auth/login

Body

{
"email":"",
"password":""
}

Response

{
"user":{},
"token":""
}

---------------------------------------------------------

GET /api/auth/profile

Protected

Returns logged-in user.

=========================================================
TASK ENDPOINTS
=========================================================

GET /api/tasks

Protected

Returns only tasks that belong to authenticated user.

Supports:

search

status filter

priority filter

sorting

pagination

Example

GET /api/tasks?page=1&limit=10

GET /api/tasks?search=meeting

GET /api/tasks?status=Done

GET /api/tasks?priority=High

GET /api/tasks?status=Done&priority=High

GET /api/tasks?search=project&status=In Progress&priority=High

GET /api/tasks?sort=dueDate

GET /api/tasks?sort=-createdAt

---------------------------------------------------------

GET /api/tasks/:id

Protected

Return one task.

Only owner can access.

---------------------------------------------------------

POST /api/tasks

Protected

Body

{
"title":"",
"description":"",
"status":"",
"priority":"",
"dueDate":""
}

Creates new task.

Automatically assigns logged-in user.

---------------------------------------------------------

PUT /api/tasks/:id

Protected

Update task.

Only owner can update.

---------------------------------------------------------

DELETE /api/tasks/:id

Protected

Delete task.

Only owner can delete.

=========================================================
BUSINESS RULES
=========================================================

Every authenticated user can only:

Create their own tasks

Read their own tasks

Update their own tasks

Delete their own tasks

Never expose another user's tasks.

=========================================================
SEARCH
=========================================================

Search by title using MongoDB regex.

Example

GET /api/tasks?search=React

=========================================================
FILTERING
=========================================================

Filter by

Status

Priority

Filters should work together.

=========================================================
SORTING
=========================================================

Support

createdAt

updatedAt

dueDate

priority

Ascending

Descending

=========================================================
PAGINATION
=========================================================

Query Parameters

page

limit

Return

tasks

currentPage

totalPages

totalTasks

=========================================================
VALIDATION
=========================================================

Use express-validator.

User Validation

- Name required
- Email valid
- Password minimum 6 characters

Task Validation

- Title required
- Description required
- Status enum
- Priority enum
- Due date required

=========================================================
ERROR HANDLING
=========================================================

Implement centralized error middleware.

Return

400 Bad Request

401 Unauthorized

403 Forbidden

404 Not Found

500 Internal Server Error

Always return JSON.

=========================================================
FRONTEND FEATURES
=========================================================

Authentication

- Register
- Login
- Logout

Dashboard

- Welcome user
- Task statistics
- Search tasks
- Filter tasks
- Sort tasks
- Pagination
- Responsive layout

Task Management

- Create task
- Edit task
- Delete task
- View task

=========================================================
STATE MANAGEMENT
=========================================================

Use

Context API

+

useReducer

Never use useState for global application state.

Reducers

authReducer

taskReducer

=========================================================
Reducer Actions
=========================================================

LOGIN_REQUEST

LOGIN_SUCCESS

LOGIN_FAIL

REGISTER_REQUEST

REGISTER_SUCCESS

REGISTER_FAIL

LOGOUT

GET_TASKS_REQUEST

GET_TASKS_SUCCESS

GET_TASKS_FAIL

CREATE_TASK

UPDATE_TASK

DELETE_TASK

SET_SEARCH

SET_FILTER

SET_SORT

CLEAR_ERROR

SET_LOADING

=========================================================
AXIOS
=========================================================

Create one Axios instance.

Automatically attach JWT token.

Handle

401

403

500

globally.

=========================================================
UI COMPONENTS
=========================================================

Navbar

Sidebar (optional)

Task Card

Task Form

Modal

Search Bar

Filter Panel

Pagination

Loader

Error Message

Empty State

Confirmation Dialog

Toast Notifications

=========================================================
RESPONSIVE DESIGN
=========================================================

Desktop

Tablet

Mobile

=========================================================
USER EXPERIENCE
=========================================================

Loading spinner

Skeleton loading

Empty task illustration

Validation messages

Toast notifications

Delete confirmation

Optimistic updates where appropriate

=========================================================
SECURITY
=========================================================

Hash passwords

Protect all private routes

Validate inputs

Sanitize requests

Use environment variables

Never expose passwords

=========================================================
BONUS FEATURES
=========================================================

Dark Mode

Remember Login

Task Statistics

Tasks Due Today

Overdue Tasks

Completed Percentage

Priority Color Badges

Status Color Badges

=========================================================
CODE QUALITY
=========================================================

- Use ES6 modules.
- Use async/await only.
- Follow MVC architecture.
- Separate controllers, services, models, routes, and middleware.
- Write reusable React components.
- Use clean, modular, maintainable code.
- Add comments where necessary.
- Avoid duplicated code.
- Follow RESTful API conventions.
- Handle every possible edge case.
- Produce complete, production-ready code with no placeholders or TODOs.
- Generate the project step by step, explaining each file before writing its code.
```
