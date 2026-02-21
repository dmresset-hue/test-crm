# Real Estate CRM (Production-Ready Architecture)

## 1) Project File Structure

```txt
test-crm/
├── backend/
│   ├── migrations/
│   │   └── 001_init_schema.sql
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── env.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── callLogController.js
│   │   │   ├── followUpController.js
│   │   │   └── leadController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validate.js
│   │   ├── models/
│   │   │   ├── leadModel.js
│   │   │   └── userModel.js
│   │   ├── routes/
│   │   │   ├── activityRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   └── leadRoutes.js
│   │   ├── services/
│   │   │   └── tokenService.js
│   │   ├── utils/
│   │   │   └── http.js
│   │   └── validators/
│   │       ├── activityValidators.js
│   │       ├── authValidators.js
│   │       └── leadValidators.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/client.js
│   │   ├── context/AuthContext.jsx
│   │   ├── layouts/AppLayout.jsx
│   │   ├── pages/
│   │   │   ├── CallLogsPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── FollowUpsPage.jsx
│   │   │   ├── LeadsPage.jsx
│   │   │   └── LoginPage.jsx
│   │   ├── router/AppRouter.jsx
│   │   ├── styles/global.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 2) PostgreSQL Schema

Use migration: `backend/migrations/001_init_schema.sql`

### Core tables
- `users` with role enum (`ADMIN`, `SALES`, `TELECALLER`) and strong password hash storage.
- `leads` with source enum (`FACEBOOK`, `WHATSAPP`, `CALL`) and lifecycle status enum.
- `call_logs` for every inbound/outbound activity and outcome tracking.
- `follow_ups` for scheduler workflow with due date, priority, and status.

### Production DB design included
- UUID primary keys via `gen_random_uuid()`.
- Enums to enforce domain integrity.
- Indexed query paths for assignments, source analytics, call history, pending follow-up queues.
- `updated_at` auto-maintained through triggers.

## 3) API Endpoints List

### Health
- `GET /health`

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### Leads
- `GET /api/v1/leads`
- `POST /api/v1/leads`

### Activities
- `POST /api/v1/activities/call-logs`
- `POST /api/v1/activities/follow-ups`
- `GET /api/v1/activities/follow-ups/pending`

### Security model
- JWT bearer auth (`Authorization: Bearer <token>`)
- RBAC enforced at route level (`ADMIN`, `SALES`, `TELECALLER`)
- Input validation via Joi
- Rate limiting + Helmet + CORS policy

## 4) Sample Backend Code for Auth + Lead Create

- Auth controller logic: `backend/src/controllers/authController.js`
- Lead create controller logic: `backend/src/controllers/leadController.js`
- Auth middleware + RBAC: `backend/src/middleware/auth.js`
- Lead validation schema: `backend/src/validators/leadValidators.js`

## 5) Frontend Pages + UI Skeleton

Implemented React pages:
- Login: `/login`
- Dashboard: `/dashboard`
- Leads: `/leads`
- Call Logs: `/call-logs`
- Follow Ups: `/follow-ups`

Frontend includes:
- Auth context with login/logout and token persistence.
- Protected layout with top navigation and role display.
- API client with JWT header injection.
- Leads page form hooked to backend lead create API.

## Run locally

```bash
# backend
cd backend
cp .env.example .env
npm install
npm run start

# frontend
cd ../frontend
npm install
npm run dev
```
