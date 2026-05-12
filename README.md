# Full Stack User Management Application

## Overview

This is a Full Stack User Management Application developed using:

* Frontend: React.js
* Backend: Node.js + Express.js
* Database: MongoDB
* API Testing: Postman
* Version Control: Git & GitHub

The application allows users to:

* Create new users
* Read all users
* Update existing users
* Delete users
* Perform full CRUD operations using REST APIs

---

# Features

## Frontend Features

* Responsive React UI
* Form validation
* Axios API integration
* Dynamic rendering using React Hooks
* Edit and delete functionality
* User-friendly interface

## Backend Features

* RESTful API development using Express.js
* MongoDB database connection
* CRUD operations
* Error handling
* JSON request/response handling
* Input validation

---

# Technologies Used

## Frontend

* React.js
* Axios
* HTML5
* CSS3
* JavaScript (ES6)

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* Dotenv

---

# Project Structure

```text
project-folder/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   ├── package.json
│
└── README.md
```

---

# Installation and Setup

## Clone Repository

```bash
git clone <your-github-repository-link>
```

---

# Backend Setup

## Step 1: Move to Backend Folder

```bash
cd backend
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Create .env File

Create a `.env` file inside backend folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

## Step 4: Start Backend Server

```bash
npm run dev
```

OR

```bash
npm start
```

Backend runs on:

```text
http://localhost:5000
```

---

# Frontend Setup

## Step 1: Move to Frontend Folder

```bash
cd frontend
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Start Frontend

```bash
npm start
```

OR for Vite:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

OR

```text
http://localhost:5173
```

---

# API Endpoints

## Create User

```http
POST /users
```

## Get All Users

```http
GET /users
```

## Update User

```http
PUT /users/:id
```

## Delete User

```http
DELETE /users/:id
```

---

# Sample JSON Data

```json
{
  "name": "Shiva",
  "email": "shiva@gmail.com"
}
```

---

# React Concepts Used

* Functional Components
* useState Hook
* useEffect Hook
* Event Handling
* Conditional Rendering
* Axios HTTP Requests
* Form Handling

---

# Backend Concepts Used

* Express Server Setup
* Middleware
* REST APIs
* MongoDB Connection
* Mongoose Schema
* Async/Await
* Error Handling
* JSON Responses

---

# Future Improvements

* Authentication & Authorization
* JWT Security
* Search Functionality
* Pagination
* User Profile Images
* Deployment using Render/Vercel

---

# Screenshots

Add your project screenshots here.

Example:

```text
screenshots/homepage.png
screenshots/add-user.png
```

---

# Learning Outcomes

Through this project, I learned:

* Full Stack Application Development
* REST API Integration
* React State Management
* Backend Development using Express.js
* MongoDB Database Operations
* Git and GitHub Workflow
* CRUD Operations

---

# GitHub Commands Used

## Initialize Git

```bash
git init
```

## Add Files

```bash
git add .
```

## Commit Changes

```bash
git commit -m "Initial Commit"
```

## Push to GitHub

```bash
git push origin main
```

---

# Author

Shiva Chityala

---

# License

This project is created for learning and educational purposes.
