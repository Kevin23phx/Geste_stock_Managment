# Stock Management API

A robust RESTful API for inventory and stock management, built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Secure registration and login using JWT.
- **Product Management**: Create, read, update, and delete products.
- **Category Management**: Organize products into categories.
- **Stock Tracking**: Record stock movements (entries/exits).
- **Reporting**: Generate reports for stock levels, movements, and low stock alerts.
- **API Documentation**: Interactive API documentation via Swagger UI.
- **Docker Support**: easy deployment with Docker and Docker Compose.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JSON Web Tokens (JWT)
- **Documentation**: Swagger UI
- **Containerization**: Docker

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local or generic)
- [Docker](https://www.docker.com/) (optional, for containerized run)

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd web_Project
```

### 2. Environment Configuration

Create a `.env` file in the root directory and add the following variables:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/stockdb
JWT_SECRET=your_super_secret_key
```

### 3. Install Dependencies

```bash
npm install
```

## Running the Application

### Development Mode

Run the server with `nodemon` for hot-reloading:

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000`.

## Docker Support

You can run the entire stack (API + Database) using Docker Compose.

```bash
docker-compose up --build -d
```

This will spin up:
- **API service** on port `3000`
- **MongoDB service** on port `27017`

## API Documentation

Once the server is running, you can access the full API documentation at:

```
http://localhost:3000/api/docs
```

## API Endpoints Overview

- **Health Check**: `GET /api/health`
- **Auth**:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
- **Categories**: `/api/categories`
- **Products**: `/api/products`
- **Stock Movements**: `/api/stock-movements`
- **Reports**: `/api/reports`

## scripts

- `npm start`: Start the production server.
- `npm run dev`: Start the development server with nodemon.
- `npm test`: Run tests (not yet implemented).

## License

ISC
