# 🚀 Node.js Express Professional Backend

This repository contains a **professional, scalable Node.js backend** built using **Express.js**, **MongoDB (Mongoose)**, and **JWT-based authentication**. The project follows **clean architecture** and **industry-standard folder structure** suitable for real-world production applications.

---

## 📌 How to Run the Project

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Run in Development Mode

```bash
npm run dev
```

> Uses **nodemon** for auto-restart and **dotenv** for environment variables

### 3️⃣ Run in Production Mode

```bash
npm run serve
```

---

## 📦 package.json Scripts

```json
"scripts": {
  "serve": "node src/index.js",
  "dev": "nodemon -r dotenv/config src/index.js"
}
```

| Script          | Description                       |
| --------------- | --------------------------------- |
| `npm run dev`   | Development mode with auto reload |
| `npm run serve` | Production server start           |

---

## 📂 Project Folder Structure

```bash
node-express-professional/
│
├── node_modules/
├── public/                     # Static files
│
├── src/
│   ├── controllers/            # Business logic (controllers)
│   │
│   ├── db/                     # Database connection logic
│   │   └── index.js
│   │
│   ├── middlewares/            # Custom middlewares
│   │
│   ├── models/                 # Mongoose schemas & models
│   │   ├── user.models.js
│   │   └── video.model.js
│   │
│   ├── routes/                 # API routes
│   │
│   ├── utils/                  # Utility helpers
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── asyncHandlers.js
│   │
│   ├── app.js                  # Express app configuration
│   ├── constants.js            # App-wide constants
│   └── index.js                # Application entry point
│
├── .env                        # Environment variables
├── .env.sample                 # Sample environment config
├── package.json
├── package-lock.json
└── readme.md
```

---

## 🔁 Application Execution Flow

```text
npm run dev
   ↓
src/index.js (Entry Point)
   ↓
Database Connection (src/db/index.js)
   ↓
Express App Setup (src/app.js)
   ↓
Routes → Controllers → Models
   ↓
Response via ApiResponse / ApiError
```

---

## 🧩 Core Files Explained

### 🔹 `src/index.js`

- Application entry point
- Connects database
- Starts Express server

---

### 🔹 `src/app.js`

- Express app initialization
- Global middlewares
- Route registration

Includes:

- `cors`
- `express.json`
- `cookie-parser`
- static files

---

### 🔹 `src/db/index.js`

- MongoDB connection using Mongoose
- Handles connection errors

---

### 🔹 Controllers (`src/controllers/`)

- Contains business logic
- Keeps routes clean
- Calls services/models

---

### 🔹 Models (`src/models/`)

- Mongoose schemas
- Database structure definitions

Examples:

- `user.models.js`
- `video.model.js`

---

### 🔹 Routes (`src/routes/`)

- API endpoint definitions
- Maps routes to controllers

---

### 🔹 Middlewares (`src/middlewares/`)

- Authentication middleware
- Authorization
- Error handling

---

### 🔹 Utils (`src/utils/`)

Reusable helpers:

#### `ApiError.js`

- Custom error class
- Standard error handling

#### `ApiResponse.js`

- Unified success response format

#### `asyncHandlers.js`

- Avoids repetitive try/catch blocks

---

## 🔐 Environment Variables (`.env`)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/app_db
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

> ⚠️ Never commit `.env` to version control

---

## 📚 Dependencies Used

### 🔹 Dependencies

| Package                        | Purpose                |
| ------------------------------ | ---------------------- |
| express                        | Backend framework      |
| mongoose                       | MongoDB ODM            |
| cors                           | Cross-origin security  |
| cookie-parser                  | Cookie handling        |
| dotenv                         | Environment variables  |
| jsonwebtoken                   | JWT authentication     |
| bcrypt                         | Password encryption    |
| mongoose-aggregate-paginate-v2 | Aggregation pagination |

---

### 🔹 Dev Dependencies

| Package | Purpose            |
| ------- | ------------------ |
| nodemon | Auto server reload |

---

## 🛡️ Best Practices Followed

- Clean folder separation
- Centralized error handling
- Async handler wrapper
- Environment-based configuration
- Scalable architecture

---

## ✅ Summary

- Run project using `npm run dev`
- MVC-based clean architecture
- Secure authentication-ready backend
- Production-level folder structure

---

### ✨ Ready for scaling, authentication, and deployment

If needed, next steps can include:

- JWT Auth APIs
- Role-based access control
- Global error middleware
- Docker setup
- API documentation (Swagger)
