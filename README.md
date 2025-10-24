# Shree Ramraj Memorial Public School - School Management System

This repository contains a full-stack School Management System for SRMPS.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB (Atlas)
- Auth: JWT + bcrypt
- Payment: Razorpay (test mode)
- Deployment: Vercel (frontend) + Render (backend)

## Quick Start

### Backend
```bash
cd backend
cp .env.example .env # fill values
npm install
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env # set VITE_API_BASE_URL and VITE_RAZORPAY_KEY_ID
npm install
npm run dev
```

## Environment Variables
Backend `.env`:
- PORT=4000
- NODE_ENV=development
- CLIENT_ORIGIN=http://localhost:5173
- MONGODB_URI=your_mongodb_atlas_uri
- MONGODB_DB=srmps
- JWT_SECRET=strong_random
- RAZORPAY_KEY_ID=test_key
- RAZORPAY_KEY_SECRET=test_secret

Frontend `.env`:
- VITE_API_BASE_URL=http://localhost:4000/api
- VITE_RAZORPAY_KEY_ID=rzp_test_xxx

## Features
- Student registration and admin CRUD
- Fee submission via Razorpay with PDF receipt
- Result upload by admin, view by students, PDF download
- Secure admin authentication with JWT

## Deploy
When ready, deploy frontend to Vercel and backend to Render.
