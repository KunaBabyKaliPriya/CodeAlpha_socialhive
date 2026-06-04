# SocialHive — Enterprise MERN Social Media Platform

A production-ready, full-stack social media platform built with the **MERN stack** (MongoDB, Express, React, Node.js) for the **CodeAlpha Full Stack Development Internship (Task 2)**.

Inspired by LinkedIn, Instagram, Threads, and X.

---

## ✨ Features

### Core (Internship Requirements)
- ✅ User Registration & Login (JWT + Refresh Tokens + bcrypt)
- ✅ User Profiles (avatar, cover, bio, skills, social links)
- ✅ Posts (text + multi-image, hashtags, mentions, visibility)
- ✅ Comments (with nested replies)
- ✅ Likes / Unlikes
- ✅ Follow / Unfollow System

### Advanced
- 🔔 Real-time notifications, likes, comments (Socket.io)
- 💬 1-to-1 Chat (typing indicators, seen status, online presence)
- 🔍 Search (users, posts, hashtags) with debounce
- 🔖 Bookmarks, Reposts, Mentions
- 📊 Admin Panel (users, posts, reports, analytics)
- 🌙 Dark / Light Mode
- 🏷️ Trending hashtags & suggested users
- 🛡️ Helmet, CORS, rate-limit, mongo-sanitize, XSS protection
- 📜 Role-based authorization (user / admin)
- 📷 Cloudinary image uploads
- ♾️ Infinite scroll feed + pagination

---

## 🧱 Tech Stack

| Layer        | Technologies |
|--------------|--------------|
| Frontend     | React 18, Vite, Tailwind CSS, Redux Toolkit, React Router, Axios, React Hook Form, Framer Motion, React Hot Toast, Socket.io-client |
| Backend      | Node.js, Express.js, Mongoose, JWT, bcrypt, Socket.io, Multer, Cloudinary |
| Database     | MongoDB Atlas |
| Deployment   | Vercel (client) + Render (server) |

---

## 📁 Project Structure

```
socialhive/
├── server/                    # Express API + Socket.io
│   ├── src/
│   │   ├── config/            # DB, cloudinary, env
│   │   ├── controllers/       # Route logic
│   │   ├── middleware/        # Auth, error, upload
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # REST endpoints
│   │   ├── validators/        # Joi schemas
│   │   ├── services/          # Business logic
│   │   ├── socket/            # Socket.io handlers
│   │   ├── utils/             # Helpers (jwt, mailer)
│   │   └── constants/
│   ├── app.js
│   └── server.js
├── client/                    # React + Vite SPA
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/slices/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   └── utils/
│   └── vite.config.js
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
Install once on your machine:
- [Node.js v18+](https://nodejs.org/) — `node -v` to verify
- [Git](https://git-scm.com/)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account
- A free [Cloudinary](https://cloudinary.com/users/register/free) account (for image uploads)

### 2. Unzip & Install

```bash
unzip socialhive.zip
cd socialhive

# Install backend deps
cd server
npm install

# Install frontend deps
cd ../client
npm install
```

### 3. Configure Environment Variables

**`server/.env`** (create this file from `.env.example`):
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/socialhive

JWT_ACCESS_SECRET=replace-with-long-random-string
JWT_REFRESH_SECRET=replace-with-another-long-random-string
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

**`client/.env`**:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

### 4. MongoDB Atlas Setup (5 min)
1. Create a free cluster → **Database Access** → add a user (username + password).
2. **Network Access** → Add IP `0.0.0.0/0` (allow from anywhere — dev only).
3. **Connect → Drivers → Node.js** → copy the connection string into `MONGO_URI`.

### 5. Cloudinary Setup (2 min)
1. Sign up → Dashboard.
2. Copy **Cloud Name**, **API Key**, **API Secret** into `server/.env`.

### 6. Run Both Servers

```bash
# Terminal 1 — backend (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — frontend (http://localhost:5173)
cd client
npm run dev
```

Open **http://localhost:5173** in your browser. 🎉

### 7. (Optional) Seed Demo Data
```bash
cd server
npm run seed
```
Creates 5 demo users (password: `Password123!`) and sample posts.

---

## 📡 API Overview

Base URL: `http://localhost:5000/api`

| Method | Endpoint                    | Description                  | Auth |
|--------|-----------------------------|------------------------------|------|
| POST   | `/auth/register`            | Register new user            | ❌   |
| POST   | `/auth/login`               | Login                        | ❌   |
| POST   | `/auth/refresh`             | Refresh access token         | ❌   |
| POST   | `/auth/logout`              | Logout                       | ✅   |
| GET    | `/users/me`                 | Current profile              | ✅   |
| GET    | `/users/:username`          | Public profile               | ❌   |
| PATCH  | `/users/me`                 | Update profile               | ✅   |
| POST   | `/users/:id/follow`         | Follow / unfollow            | ✅   |
| GET    | `/posts/feed`               | Personalized feed            | ✅   |
| POST   | `/posts`                    | Create post                  | ✅   |
| GET    | `/posts/:id`                | Single post                  | ❌   |
| DELETE | `/posts/:id`                | Delete                       | ✅   |
| POST   | `/posts/:id/like`           | Like / unlike                | ✅   |
| POST   | `/posts/:id/bookmark`       | Bookmark / unbookmark        | ✅   |
| POST   | `/comments/:postId`         | Add comment                  | ✅   |
| GET    | `/comments/:postId`         | List comments                | ❌   |
| GET    | `/notifications`            | Notifications                | ✅   |
| GET    | `/chats`                    | My conversations             | ✅   |
| POST   | `/chats/:userId/messages`   | Send message                 | ✅   |
| GET    | `/search?q=...`             | Search users / posts / tags  | ❌   |
| GET    | `/admin/stats`              | Admin analytics              | 🛡️   |

Full Postman collection: `docs/SocialHive.postman_collection.json` (see `/docs`).

---

## 🛰️ Socket.io Events

| Event              | Payload                          | Direction |
|--------------------|----------------------------------|-----------|
| `user:online`      | `{ userId }`                     | client→server |
| `notification:new` | `{ type, sender, refId }`        | server→client |
| `chat:message`     | `{ chatId, text, image }`        | bi-directional |
| `chat:typing`      | `{ chatId, userId, isTyping }`   | bi-directional |
| `chat:seen`        | `{ chatId, userId }`             | bi-directional |
| `post:liked`       | `{ postId, count }`              | server→client |

---

## 🌍 Deployment

### Backend → Render
1. Push the `server/` folder to a GitHub repo.
2. Render → **New Web Service** → connect repo.
3. Build command: `npm install` · Start command: `npm start`.
4. Add the env vars from `server/.env` in the Render dashboard.
5. Set `CLIENT_URL` to your deployed Vercel URL.

### Frontend → Vercel
1. Push `client/` to GitHub.
2. Vercel → **Import Project**.
3. Framework: **Vite** · Build: `npm run build` · Output: `dist`.
4. Add env vars `VITE_API_URL` and `VITE_SOCKET_URL` pointing at the Render URL.

---

## 🔐 Security Hardening
- Passwords hashed with **bcrypt** (cost 12).
- Short-lived JWT access tokens + httpOnly refresh cookies.
- **helmet**, **express-rate-limit**, **express-mongo-sanitize**, **xss-clean**.
- Joi input validation on every mutating endpoint.
- Role-based middleware (`requireAdmin`).
- CORS locked to `CLIENT_URL`.

---

## 🧪 Demo Accounts (after seeding)
| Role  | Email                   | Password       |
|-------|-------------------------|----------------|
| Admin | admin@socialhive.dev    | Password123!   |
| User  | alice@socialhive.dev    | Password123!   |
| User  | bob@socialhive.dev      | Password123!   |

---

## 📜 Scripts

**server/**
- `npm run dev` — nodemon dev server
- `npm start` — production
- `npm run seed` — populate demo data

**client/**
- `npm run dev` — Vite dev server
- `npm run build` — production build
- `npm run preview` — preview build

---

## 🧑‍💼 Resume / LinkedIn Blurb

> **SocialHive — Full-Stack Social Media Platform (MERN)**
> Built a production-grade social network featuring JWT auth with refresh tokens, real-time chat & notifications via Socket.io, Cloudinary media uploads, follow/like/comment graph, infinite-scroll feed, role-based admin dashboard, and a Tailwind/Framer-Motion UI. Deployed on Vercel + Render with MongoDB Atlas.

---

## 📝 License
MIT — built for the CodeAlpha Internship by your Baby Kali Priya Kuna.
