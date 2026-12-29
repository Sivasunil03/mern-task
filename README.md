# MERN Task Tracker

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js and Node.js). It allows users to securely manage their personal tasks with authentication, filtering, sorting, pagination and dashboard statistics.

## Features

### Authentication

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Users can access only their own tasks.

### Task Management

- Create, view, update and delete tasks.
- Task title and description.
- Task status:
  - Pending
  - In Progress
  - Completed
- Task priority:
  - Low
  - Medium
  - High
- Due date management.

### Search, Filtering and Sorting

- Search tasks by title.
- Filter tasks by status.
- Filter tasks by priority.
- Sort tasks by due date.
- Server-side pagination.

### Dashboard

- Total task count.
- Pending task count.
- In-progress task count.
- Completed task count.
- Responsive task management interface.

### Additional Features

- Responsive design for desktop and mobile.
- API request validation and centralized error handling.
- MongoDB indexes for frequently queried fields.
- API rate limiting.
- Security headers using Helmet.

## Technology Stack

**Frontend**

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Icons

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Express Validator
- Helmet
- Morgan

## Project Structure

```text
mern-task/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   ├── seedTasks.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Community Server or MongoDB Atlas
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd mern-task
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/task_tracker
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Documentation

Base URL:

`http://localhost:5000/api`

### Authentication Endpoints

| Method | Endpoint       | Description              | Authentication |
| ------ | -------------- | ------------------------ | -------------- |
| POST   | `/auth/signup` | Register a new user      | No             |
| POST   | `/auth/login`  | Login                    | No             |
| GET    | `/auth/me`     | Get current user profile | Yes            |

### Task Endpoints

| Method | Endpoint       | Description         | Authentication |
| ------ | -------------- | ------------------- | -------------- |
| POST   | `/tasks`       | Create a task       | Yes            |
| GET    | `/tasks`       | Get tasks           | Yes            |
| GET    | `/tasks/:id`   | Get a single task   | Yes            |
| PATCH  | `/tasks/:id`   | Update a task       | Yes            |
| DELETE | `/tasks/:id`   | Delete a task       | Yes            |
| GET    | `/tasks/stats` | Get task statistics | Yes            |

### Task Query Parameters

The GET `/tasks` endpoint supports:

| Parameter  | Description          | Example          |
| ---------- | -------------------- | ---------------- |
| `search`   | Search by task title | `search=React`   |
| `status`   | Filter by status     | `status=Pending` |
| `priority` | Filter by priority   | `priority=High`  |
| `sort`     | Sort by due date     | `sort=asc`       |
| `page`     | Page number          | `page=1`         |
| `limit`    | Results per page     | `limit=10`       |

Example:

```text
GET /api/tasks?search=React&status=Pending&priority=High&sort=asc&page=1&limit=10
```

Protected endpoints require the following HTTP header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Database Design

### User Model

| Field     | Type   | Description                |
| --------- | ------ | -------------------------- |
| name      | String | User's name                |
| email     | String | Unique email address       |
| password  | String | Hashed password            |
| createdAt | Date   | Account creation timestamp |
| updatedAt | Date   | Last update timestamp      |

### Task Model

| Field       | Type     | Description             |
| ----------- | -------- | ----------------------- |
| title       | String   | Task title              |
| description | String   | Task description        |
| status      | String   | Task status             |
| priority    | String   | Task priority           |
| dueDate     | Date     | Task deadline           |
| user        | ObjectId | Reference to task owner |
| createdAt   | Date     | Creation timestamp      |
| updatedAt   | Date     | Last update timestamp   |

Each task is associated with its owner through a MongoDB ObjectId reference.

## Security Considerations

- Passwords are hashed using bcryptjs.
- JWT authentication protects private endpoints.
- Task queries are restricted to the authenticated user.
- Express rate limiting helps reduce excessive API requests.
- Helmet adds HTTP security headers.
- Environment variables are used for sensitive configuration.
- Mongoose validation enforces model constraints.

## Testing

The application was manually tested for:

- User registration and login.
- Authentication and protected routes.
- Task creation, retrieval, updating and deletion.
- User-specific task ownership.
- Dashboard statistics.
- Search, filtering and sorting.
- Pagination using a dataset of 120 generated tasks.
- Responsive desktop and mobile layouts.

## Design Decisions

- Separated frontend and backend into independent applications.
- Used React Context API for authentication state management.
- Used Axios interceptors to attach JWT tokens to API requests.
- Used Mongoose schemas to define database structure and validation.
- Used MongoDB aggregation to calculate task statistics.
- Implemented server-side search, filtering, sorting and pagination.
- Added indexes to support common task queries.

## Future Improvements

- Automated unit and integration testing.
- Refresh token and session management.
- Improved task reminders and notifications.
- Deployment to production hosting.
- More advanced task analytics.
