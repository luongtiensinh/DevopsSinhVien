# My App

A full-stack web application with Node.js backend, React frontend, and MySQL database.

## Features

- Backend APIs: GET /users, POST /users, GET /about, GET /health
- Frontend: Display users, add new users
- Database: MySQL with real data storage

## Environment Variables

- PORT: Server port (default 3001)
- DB_HOST: Database host
- DB_USER: Database user
- DB_PASSWORD: Database password
- DB_NAME: Database name
- APP_NAME: Application name

## Setup

1. Clone the repository
2. Run `docker-compose up --build`
3. Access frontend at http://localhost:3001
4. Access backend at http://localhost:3000

## Docker

- Build and run with Docker Compose
- Images available on Docker Hub: [your-dockerhub-username]/myapp-backend, [your-dockerhub-username]/myapp-frontend