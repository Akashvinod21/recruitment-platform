# 🚀 Recruitment Platform Prototype

A full-stack recruitment platform built with **Node.js/Express + MongoDB** (backend) and **React + Vite** (frontend).  
It provides secure **user registration**, login with **JWT authentication**, **refresh token flow**, and a **user profile** page.

---

## 📁 Project Structure

root/
├─ backend/ # Node.js + Express + MongoDB API
│ ├─ Controllers/ # Authentication logic
│ ├─ Middleware/ # JWT auth middleware
│ ├─ models/ # Mongoose models
│ ├─ utils/ # Token utilities
│ ├─ .env.example # Sample environment variables
│ └─ ... # Routes & server setup
├─ recruitment-frontend/ # React + Vite frontend
│ ├─ src/
│ │ ├─ pages/ # Login, Register, Profile pages
│ │ ├─ components/ # UI components
│ │ └─ ...
│ └─ ...
└─ README.md # Project documentation


---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT  
- **Frontend:** React, Vite, Axios, React Router  
- **Authentication:** Access Tokens + Refresh Tokens (JWT)

---

## ⚙️ Backend Setup

1. Navigate to backend:

```bash
cd backend
```

Install dependencies:
```bash
npm install
```
Create a .env file inside backend/ with:

```bash
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
```

Run the server:
```bash
npm start
```

Server will run at: http://localhost:5000

💻 Frontend Setup

Navigate to frontend:
```bash
cd recruitment-frontend
```

Install dependencies:
```bash
npm install
```

Run development server:
```bash
npm run dev
```

Frontend will run at: http://localhost:5173

🔑 Features

User Registration & Login – Secure password hashing (bcrypt)

JWT Authentication – Short-lived Access Tokens + Refresh Tokens

Profile Page – Fetch and display user details

Logout – Revokes refresh token

Error Handling & Notifications – Pop-up alerts for success/failure

| Method | Endpoint              | Description                  |
| ------ | --------------------- | ---------------------------- |
| POST   | `/auth/register`      | Register a new user          |
| POST   | `/auth/login`         | Login & receive tokens       |
| POST   | `/auth/refresh-token` | Get a new access token       |
| POST   | `/auth/logout`        | Invalidate refresh token     |
| GET    | `/api/profile`        | Get user profile (protected) |

🔐 Authentication Flow

User logs in → Backend issues:

Access Token (expires in ~15 min)

Refresh Token (stored in DB & client)

Client sends Access Token in Authorization: Bearer <token> header for protected routes.

If Access Token expires → Client sends Refresh Token to /auth/refresh-token to get a new one.

.gitignore (root)

```bash
node_modules/
backend/.env
recruitment-frontend/node_modules/
dist/
.vscode/
.idea/
.DS_Store
```


📜 License
This project is licensed under the MIT License.

---

You can now **create a file called `README.md` in the root folder** and paste all of this text directly. It will show properly formatted on GitHub with headings, code blocks, and tables.