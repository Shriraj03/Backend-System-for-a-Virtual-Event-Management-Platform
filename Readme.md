# Backend System for a Virtual Event Management Platform

## Overview
This is a backend system for managing virtual events. It allows users to register, log in, create, update, delete events, and manage participant registrations. The backend uses **Node.js**, **Express**, and **MongoDB**. Authentication is secured with **bcrypt** (password hashing) and **JWT** (token-based authentication).  

---

## Features

### User Authentication
- User registration (`POST /users/register`)
- User login (`POST /users/login`)
- Password hashing using bcrypt
- JWT-based authentication for secure sessions

### Event Management (Admin only)
- Create an event (`POST /events`)
- Read all events (`GET /events`)
- Read event by ID (`GET /events/:id`)
- Update event (`PUT /events/:id`)
- Delete event (`DELETE /events/:id`)
- View participants (`GET /events/:id/participants`)

### Participant Management
- Register for an event (`POST /registration/events/:id/register`)
- Cancel registration (`DELETE /registration/events/:id/register`)
- View my events (`GET /registration/myevents`)

### Email Notification
- Users receive email confirmation upon successful registration using **nodemailer**.

---

## Technologies Used
- **Node.js** - Backend runtime
- **Express.js** - RESTful API framework
- **MongoDB** - Database for storing users and events
- **Mongoose** - ODM for MongoDB
- **bcrypt** - Password hashing
- **jsonwebtoken (JWT)** - Token-based authentication
- **nodemailer** - Sending registration emails
- **dotenv** - Environment variable management

---

## Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/Shriraj03/Backend-System-for-a-Virtual-Event-Management-Platform.git
cd Backend-System-for-a-Virtual-Event-Management-Platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env` file** in the project root
```env
PORT=3000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret-key>
SALT_ROUNDS=10
EMAIL_USER=<your-email@gmail.com>
EMAIL_PASS=<your-email-app-password>
```

4. **Start the server**
```bash
npm run start
```

5. **Test API**
- Open Postman or any API client.
- Base URL: `http://localhost:3000`
- Use endpoints mentioned above.

---

## Example API Requests

### Register User
```http
POST /users/register
Content-Type: application/json

{
  "name": "Shriraj Lakeshri",
  "email": "lakeshri1230@gmail.com",
  "password": "password123",
  "role": "admin"
}
```

### Login
```http
POST /users/login
Content-Type: application/json

{
  "email": "lakeshri1230@gmail.com",
  "password": "password123"
}
```

### Create Event (Admin Only)
```http
POST /events
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "date": "2025-09-20",
  "time": "18:00",
  "description": "Online Coding Workshop"
}
```

---

## Notes
- Admin role is required to create, update, or delete events.
- Ensure you generate a Gmail **App Password** for sending emails via nodemailer.
- JWT token should be included in `Authorization` header as `Bearer <token>`.

---

## License
This project is open-source and available under the MIT License.

