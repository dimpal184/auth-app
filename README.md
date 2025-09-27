# Auth-App

A full-stack MERN (MongoDB, Express, React, Node.js) authentication system that provides secure user registration and login.  
The backend is built with Express and MongoDB for handling API requests and data storage, while the frontend is built with React to provide a responsive and user-friendly interface.

---

## Features

- **User Authentication:** Secure registration and login with hashed passwords.  
- **JWT-Based Security:** Protect routes and authorize users with JSON Web Tokens.  
- **Modular Structure:** Separate backend and frontend folders for clean organization.  
- **Environment Variables:** Keep sensitive data like database credentials and JWT secrets secure.  
- **RESTful API:** Standard API design for easy integration and scalability.  

---

## Project Structure

auth-app/
├─ backend/ # Express API & MongoDB connection
│ ├─ index.js # Main server file
│ ├─ routes/ # API routes
│ ├─ package.json
│ └─ .env # Environment variables
└─ frontend/ # React frontend
├─ src/ # React components & pages
├─ public/
└─ package.json

---

## Installation

1. **Clone the repository:**
```bash
git clone https://github.com/dimpal184/auth-app.git
Backend setup:

cd auth-app/backend
npm install
node index.js

Frontend setup:

cd ../frontend
npm install
npm start

Usage

Backend runs on: http://localhost:8080

Frontend runs on: http://localhost:3000

Use the frontend to register new users or login with existing accounts. All authentication routes are handled by the backend API.

Notes

Make sure to create a .env file in the backend/ folder containing your MongoDB connection string and JWT secret.

node_modules folders are excluded from the repository; run npm install before starting the project.

For production, you can serve the React frontend from the backend using Express static middleware.

Tech Stack:
MongoDB | Express | React | Node.js | JWT | RESTful API
