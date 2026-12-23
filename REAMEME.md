# HR Central – Backend

## Overview

HR Central is a Human Resource Management System (HRMS) backend built using Node.js, Express.js, and MongoDB. It provides RESTful API endpoints for managing employees, departments, positions, employee requests, performance reviews, and recruitment.

The backend also handles user authentication, authorization, and background email processing.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework for building RESTful APIs.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JWT (JSON Web Token)** – User authentication.
- **Bcrypt** – Password hashing.
- **BullMQ** – Background job processing.
- **Redis** – Queue management and job processing.
- **Axios** – HTTP requests.
- **Express Rate Limit** – API rate limiting.
- **Morgan** – HTTP request logging.
- **Dotenv** – Environment variable management.

## Features

- User authentication and authorization.
- Password hashing and secure password management.
- Password setup and reset through email links.
- Role-based access control.
- Employee management (CRUD operations).
- Department management (CRUD operations).
- Position management (CRUD operations).
- Employee request management and review.
- Performance review management.
- Job vacancy management.
- Candidate management.
- Interview management.
- Dashboard data endpoints.
- Background email processing using BullMQ and Redis.

## Getting Started

### Prerequisites

Install:

- Node.js
- MongoDB
- Redis

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/HSN-Gallaf/hr-central-backend.git
cd hr-central-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory and configure the required environment variables.

```env
PORT=3000
CLIENT_URL=http://localhost:5173

# Database configuration
# Add the MongoDB connection variable required by config/db.js

# Authentication configuration
# Add the JWT secret required by the authentication code

# Email configuration
# Add the email service credentials

# Redis configuration
# Add the Redis connection settings
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Start the email worker

Open another terminal in the backend directory:

```bash
npm run worker
```

The backend API and email worker should run separately.

## Database Models

The backend uses MongoDB with Mongoose schemas to manage application data.

| Model             | Description                                              |
| ----------------- | -------------------------------------------------------- |
| User              | Stores user account and authentication information.      |
| Employee          | Stores employee personal and employment information.     |
| Department        | Stores company department information.                   |
| Position          | Stores job positions and their department associations.  |
| Request           | Stores employee requests and their review information.   |
| PerformanceReview | Stores employee performance evaluations.                 |
| JobVacancy        | Stores available job vacancies.                          |
| Candidate         | Stores recruitment candidate information.                |
| Interview         | Stores interview information associated with candidates. |

## User Stories

### Authentication

- As a user, I want to log in so that I can access the system.
- As an administrator, I want to create employee accounts so that employees can access the system.
- As a user, I want to set up or reset my password through email.

### Employee Management

- As an administrator, I want to create, view, update, and delete employee records.
- As an administrator, I want to assign employees to departments and positions.

### Department and Position Management

- As an administrator, I want to manage company departments.
- As an administrator, I want to manage positions within departments.

### Employee Requests

- As an employee, I want to submit requests such as annual leave, sick leave, and salary increases.
- As an employee, I want to view and manage my submitted requests.
- As an administrator, I want to review employee requests and update their status.

### Performance Reviews

- As an administrator, I want to create performance reviews for employees.
- As an employee, I want to view my performance reviews.

### Recruitment

- As an administrator, I want to manage job vacancies and candidates.
- As an administrator, I want to manage interviews for candidates.

### Dashboard

- As an administrator, I want to view dashboard information to monitor HR activities.

## Entity Relationships

The database uses MongoDB ObjectId references to establish relationships between documents.

The main relationships include:

- **Department – Employee:** One department can have many employees. Each employee belongs to one department.
- **Department – Position:** One department can have many positions. Each position belongs to one department.
- **Position – Employee:** One position can be assigned to many employees. Each employee has one position.
- **Employee – Request:** An employee can submit multiple requests. Each request belongs to one employee.
- **Employee – PerformanceReview:** An employee can have multiple performance reviews. Each performance review belongs to one employee.
- **Candidate – Interview:** Interviews are associated with candidates.

### Entity Relationship Diagram (ERD)

Add your ERD image here:

![HR Central ERD](./hr-central-erd.png)
