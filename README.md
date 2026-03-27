# React-Node Auth & Teacher Management App

This project consists of a full-stack application with a Node.js (Express + Sequelize) backend and a React (Vite + Tailwind CSS) frontend.

## Features
- JWT Token-based Authentication (Login/Register).
- Unified single POST API for inserting related Records into both `auth_user` and `teachers` tables.
- Data tables for listing all Auth Users and Teachers on separate pages.

## Technologies Used
- **Backend:** Node.js, Express, MySQL, Sequelize ORM, JSONWebToken, Bcrypt.
- **Frontend:** React, Vite, Tailwind CSS, Axios, React-Router-DOM, Lucide-React.

## Prerequisites
- Node.js (v16+)
- MySQL Server (XAMPP/WAMP/MAMP or standard MySQL service)

## Setup & Execution Steps

### 1. Database Setup
1. The database `study_auth_db` is auto-created by the Node.js backend on startup, but if you'd like to manually import it, you can use the SQL export file located in the `database/database.sql` folder.
2. The `.env` file in the backend folder contains standard default credentials. Update them if your MySQL credentials differ.

### 2. Backend Setup
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Start the backend server (runs on `http://localhost:5000`):
   ```bash
   npm start
   ```
   *(Wait until you see "Database synced" and "Server running on port 5000")*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Access the application in your browser at `http://localhost:5173`.

## Usage
1. Provide valid email and password in the **Register** form.
2. **Login** to receive a JWT and access the Dashboard.
3. Access "Users" or "Teachers" tables to see the data.
4. Click "Insert Record" to execute the single POST API that populates the 1-to-1 relationship across `auth_user` and `teachers`.
