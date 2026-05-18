# Online Movie Ticket Booking Application

A MERN stack application where users can browse movies, choose show timings, select seats, and book tickets online.

## Features

- User registration and login with JWT authentication
- Movie listing and movie detail pages
- Theatre and show timing management
- Seat selection with booked-seat locking
- Booking confirmation and booking history
- Admin APIs for movie, theatre, and show management
- MongoDB models for users, movies, theatres, shows, and bookings

## Tech Stack

- Frontend: React, React Router, Axios, Vite
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: bcrypt password hashing and JWT

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create `server/.env` from `server/.env.example` and update the values.

3. Seed demo data:

```bash
npm run seed
```

4. Start the application:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:5000/api`

## Demo Accounts

After running the seed script:

- Admin: `admin@example.com` / `Admin@123`
- User: `user@example.com` / `User@123`
