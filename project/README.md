# React + Node.js Starter

## Project Structure
```
project/
├── backend/        → Express Node.js server (port 5000)
└── frontend/       → React + Vite app (port 5173)
```

## How to Run

### 1. Start Backend
```bash
cd backend
npm install
npm run dev
```

### 2. Start Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```

### 3. Open browser
Visit: http://localhost:5173

## API Endpoints
- GET /api/message  → returns status message
- GET /api/users    → returns list of users
