# Campus Lost & Found Portal

A full-stack campus item recovery portal built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, JWT, and Multer.

## Features
- User registration and login
- Admin login and role-based access
- Lost/found item reports
- Claim requests
- Browse and filter items
- Admin dashboard and user management
- Image upload support

## Project Structure
- frontend/ - React + Vite client
- backend/ - Express + MongoDB API

## Setup

### Backend
1. cd backend
2. npm install
3. Create a .env file (already included with default values)
4. npm run dev
5. npm run seed

### Frontend
1. cd frontend
2. npm install
3. npm run dev

## Default Admin
- Email: admin@campus.edu
- Password: Admin@123

## API Base URL
- http://localhost:5000/api

## Notes
- MongoDB must be running locally or you can update the MONGO_URI in backend/.env.
- Uploaded images are stored in backend/uploads.
