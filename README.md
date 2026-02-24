# ⚖️ LexDash — Legal Case Management Dashboard

A full-stack **Attorney Case Management Dashboard** that helps law firms efficiently manage cases, documents, tasks, and deadlines in one unified platform.

🔗 **Live Demo:** [https://sumit-rathod-medicodio-project.vercel.app](https://sumit-rathod-medicodio-project.vercel.app)

---

## 📸 Features

- **Dashboard** — Real-time overview of active cases, open tasks, pending documents, and urgent deadlines
- **Cases** — Create, view, update, and delete legal cases with status tracking
- **Documents** — Manage case-related documents with upload and categorization
- **Tasks** — Track in-progress and completed tasks assigned to cases
- **Deadlines** — Monitor upcoming and urgent deadlines with priority indicators
- **Charts** — Visual case status distribution using Recharts

---

## 🛠️ Tech Stack

### Frontend
| Tech | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| React Router v7 | Client-side routing |
| Axios | HTTP client |
| Recharts | Data visualization |

### Backend
| Tech | Purpose |
|------|---------|
| Node.js + Express | REST API server |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB ODM |
| CORS | Cross-origin request handling |
| dotenv | Environment variable management |

---

## 🚀 Deployment

| Service | Platform | URL |
|---------|----------|-----|
| Frontend | Vercel | [sumit-rathod-medicodio-project.vercel.app](https://sumit-rathod-medicodio-project.vercel.app) |
| Backend | Render | [sumit-rathod-medicodio-project.onrender.com](https://sumit-rathod-medicodio-project.onrender.com) |
| Database | MongoDB Atlas | Cloud-hosted |

---

## 📁 Project Structure

```
legal-dashboard/
├── backend/                  # Express REST API
│   ├── models/               # Mongoose schemas (Case, Document, Task, Deadline)
│   ├── routes/               # API route handlers
│   ├── db.js                 # MongoDB connection
│   ├── server.js             # Entry point
│   ├── seed.js               # Database seeder
│   └── .env.example          # Environment variable template
│
└── frontend/                 # React + Vite app
    ├── src/
│   │   ├── api/              # Axios API calls
│   │   ├── components/       # Page components (Dashboard, Cases, etc.)
│   │   ├── App.jsx           # Router & layout
│   │   └── main.jsx          # Entry point
│   ├── vercel.json           # SPA routing config
│   └── .env.example          # Environment variable template
```

---

## ⚙️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/cases` | List / Create cases |
| PUT/DELETE | `/api/cases/:id` | Update / Delete a case |
| GET/POST | `/api/documents` | List / Create documents |
| PUT/DELETE | `/api/documents/:id` | Update / Delete a document |
| GET/POST | `/api/tasks` | List / Create tasks |
| PUT/DELETE | `/api/tasks/:id` | Update / Delete a task |
| GET/POST | `/api/deadlines` | List / Create deadlines |
| PUT/DELETE | `/api/deadlines/:id` | Update / Delete a deadline |
| GET | `/api/health` | Server health check |

---

## 🔧 Run Locally

### Prerequisites
- Node.js >= 18
- MongoDB Atlas account (or local MongoDB)

### Backend
```bash
cd backend
npm install
cp .env.example .env      # Add your MONGO_URI
npm run dev               # Starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env      # Add VITE_API_URL=http://localhost:5000/api
npm run dev               # Starts on http://localhost:5173
```

### Seed the Database
```bash
cd backend
npm run seed
```

---

## 🔐 Environment Variables

### Backend (`backend/.env`)
```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
FRONTEND_URL=https://your-app.vercel.app
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=https://your-render-backend.onrender.com/api
```

---

## 👤 Author

**Sumit Rathod** — 01FE23BCS167
