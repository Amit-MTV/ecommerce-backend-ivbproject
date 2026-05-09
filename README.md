# E-Commerce Admin Backend

## Project Description
This is a backend E-Commerce Admin System built using Node.js, Express.js, and MongoDB.

Features:
- User Authentication
- Product CRUD Operations
- REST APIs
- MongoDB Integration
- Postman Testing

---

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Postman

---

## API Endpoints

### Auth Routes

| Method | Endpoint |
|--------|-----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

### Product Routes

| Method | Endpoint |
|--------|-----------|
| GET | /api/products |
| POST | /api/products |
| PUT | /api/products/:id |
| DELETE | /api/products/:id |

---

## Installation

Install dependencies:

```bash
npm install
```

Run server:

```bash
npm run dev
```

---

## Environment Variables

Create a `.env` file:

```env
JWT_SECRET=123456
PORT=5000
```

---

## MongoDB Connection

```bash
mongodb://127.0.0.1:27017/ecommerceDB
```

---

## Author

Amit