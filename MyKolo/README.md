# MyKolo — Nomba x DevCareer Hackathon 2026
**Team Silicon Naija**

## Project Structure
```
MyKolo/
├── backend/    → Spring Boot (Java 17, PostgreSQL, Nomba API)
└── frontend/   → React + TanStack Router + Tailwind + shadcn/ui
```

---

## Running Locally

### Backend
```bash
cd backend

# 1. Create PostgreSQL database
createdb mykolo_db

# 2. Update src/main/resources/application.properties with your DB password

# 3. Start the server
mvn spring-boot:run
# Runs on http://localhost:8080
```

### Frontend
```bash
cd frontend

# 1. Install dependencies
bun install   # or npm install

# 2. Start dev server
bun dev       # or npm run dev
# Runs on http://localhost:5173
```

### Webhook (for Nomba to reach your local backend)
```bash
ngrok http 8080
# Send the URL to Nomba: https://YOUR-ID.ngrok-free.app/api/webhooks/nomba
```

---

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login → returns JWT |
| POST | `/api/groups` | Create savings group |
| GET | `/api/groups/my-groups` | List admin's groups |
| POST | `/api/groups/{id}/members` | Add member (auto-creates VA) |
| GET | `/api/groups/{id}/members` | List members + their VA |
| GET | `/api/groups/{id}/transactions` | Payment history |
| POST | `/api/webhooks/nomba` | Nomba posts here on payment |

---

## Deployment
- **Backend** → Render (set env vars from application.properties)
- **Frontend** → Vercel (set `VITE_API_URL` to your Render backend URL)
- **Database** → Neon PostgreSQL
