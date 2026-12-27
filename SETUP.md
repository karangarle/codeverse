# CodeVerse Setup Documentation

Step-by-step instructions to run **CodeVerse** locally or with Docker.

---

## Prerequisites

- **Node.js** v20+ (v18+ supported)
- **npm** v9+
- **MongoDB** running locally on `27017` or a **MongoDB Atlas** connection string

---

## Project Structure

```text
CodeVerse/
├── .github/workflows/ci.yml   # GitHub Actions CI (frontend build + backend check)
├── docker-compose.yml         # MongoDB + Backend + Frontend (Nginx)
├── backend/                   # Express 5 + Node.js API
│   ├── config/                # env validation & MongoDB connection
│   ├── controllers/           # Route handlers
│   ├── middlewares/           # auth, role RBAC, validation, error handler
│   ├── models/                # Mongoose schemas (User, Course, InterviewQuestion, Progress, etc.)
│   ├── repositories/          # Data access layer
│   ├── routes/                # /api/v1/* Express routers
│   ├── services/              # Business logic layer
│   ├── utils/                 # ApiError, ApiResponse, JWT & cookie helpers
│   ├── validations/           # express-validator schemas
│   ├── .env.example
│   ├── Dockerfile
│   ├── app.js
│   └── server.js
└── frontend/                  # React 19 + TypeScript + Vite
    ├── src/
    │   ├── entities/          # Cheatsheets & 14-track Interview Roadmap data
    │   ├── pages/             # Landing, Login, Register, Dashboard + Modules
    │   ├── providers/         # React Query provider
    │   ├── router/            # Nested React Router + ProtectedRoute
    │   └── shared/            # API client, Zustand auth store, hooks, UI components
    ├── .env.example
    ├── Dockerfile
    └── nginx.conf
```

---

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Required variables in `backend/.env`:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/codeverse
JWT_SECRET=replace_with_a_long_random_secret_min_32_chars
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d
CLIENT_URL=http://localhost:5173
```

---

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Variable in `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

The Axios client lives at `frontend/src/shared/api/api.ts` and sends `withCredentials: true` along with Bearer tokens when present.

Production build check:

```bash
npm run build
npm run preview
```

---

## Docker Setup

```bash
docker compose up --build
```

Services:
- MongoDB: `localhost:27017`
- Backend API: `http://localhost:5000/api/v1/health`
- Frontend: `http://localhost:3000`
