
# Cartix

Cartix is a modern enterprise-grade e-commerce web application built with React, Tailwind CSS, Node.js, Express, MongoDB and TypeScript.

## Run Locally

### Backend

1. Navigate to backend:
```bash
cd backend
npm install
cp .env.example .env
```
2. Update `.env` with your MongoDB connection.
3. Seed database and start the backend:
```bash
npm run seed
npm run dev
```

### Frontend

1. Navigate to frontend:
```bash
cd frontend
npm install
npm run dev
```

## Features

- JWT authentication with refresh tokens
- Role-based authorization (admin/customer)
- Product search, filters, sorting, pagination
- Cart, wishlist, checkout, order history
- Admin dashboard with analytics and management
- Dark/Light mode, responsive design, glassmorphism
- REST APIs with validation, security, rate limiting, helmet and CORS
