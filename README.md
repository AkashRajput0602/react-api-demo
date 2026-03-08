# Backend Developer Intern Assignment

## Backend Setup

cd backend
npm install
node server.js

Server runs on:
http://localhost:5000

Swagger Docs:
http://localhost:5000/api-docs

## Frontend Setup

cd frontend
npm install
npm start

## Features

User registration
User login with JWT
CRUD APIs for tasks
Basic React UI
Swagger API documentation

## API Endpoints

POST /api/v1/auth/register
POST /api/v1/auth/login

POST /api/v1/tasks
GET /api/v1/tasks
PUT /api/v1/tasks/:id
DELETE /api/v1/tasks/:id

## Scalability Ideas

Microservices architecture
Redis caching
Load balancing
Docker deployment