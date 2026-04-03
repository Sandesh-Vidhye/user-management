# User Management System
A full-stack web application to manage users with basic CRUD operations.
Built as part of an internship pre-screening assignment.

## Tech Stack
- Frontend: React + TypeScript (Vite)
- Backend: Node.js + Express
- Database: MySQL
- API: RESTful APIs


## Setup

git clone

cd user-management

### Backend
cd backend  
npm install  
node index.js  

Server runs on:
http://localhost:5000

### Frontend
cd frontend  
npm install  
npm run dev  

App runs on:
http://localhost:5173

### Database
Create database `users_db`  
Run SQL:

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  age INT
);


👨‍💻 Author
Sandesh Vidhye
