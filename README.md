# Paramarsh

Paramarsh is a medical consultation prototype that helps patients discover doctors, start consultations, keep a private chat history, and use a guided health assistant.

> This application provides general health information only. It is not a substitute for professional diagnosis, treatment, or emergency care.

## Features

- Patient and doctor registration/login
- Doctor directory with search, availability, and specializations
- Doctor–patient consultation chat with cross-tab synchronisation
- Guided health assistant with suggested prompts
- Per-user consultation history stored in the browser
- Profile and doctor availability controls
- Responsive, accessible medical-themed interface

## Technology

| Area | Tools |
| --- | --- |
| Frontend | React 19, Vite, Lucide React, CSS |
| Backend | Node.js, Express |
| Database | MySQL via `mysql2` |
| Authentication | bcrypt password hashing and JWT |
| Live browser updates | `BroadcastChannel` and `localStorage` events |

## Prerequisites

- Node.js 18 or later
- npm
- MySQL 8+ (optional for the demo fallback; required for persistent accounts)

## Run locally

Install and start the backend in one terminal:

```bash
cd backend
npm install
npm run dev
```

Create `backend/.env` when using MySQL:

```env
PORT=5000
JWT_SECRET=replace-with-a-long-random-secret
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=paramarsh_db
```

To enable the AI health assistant, also add your xAI key to `backend/.env`:

```env
XAI_API_KEY=your-rotated-xai-api-key
XAI_MODEL=grok-4.3
```

Keep this file private. The key is read only by the backend and is never sent to the browser.

The backend creates the database tables on startup. Alternatively, run `backend/schema.sql` manually.

Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Useful commands

```bash
# Frontend quality checks
cd frontend
npm run lint
npm run build

# Backend production start
cd backend
npm start
```

## Project layout

```text
PARAMARSH/
├── frontend/                 # React client
│   ├── public/               # Static assets and Paramarsh favicon
│   └── src/components/       # Feature-organised UI components
├── backend/
│   ├── controllers/          # Authentication and doctor-directory logic
│   ├── models/               # MySQL data access
│   ├── routes/               # API routes
│   └── schema.sql            # Database schema
└── README.md
```

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create a patient or doctor account |
| `POST` | `/api/auth/login` | Authenticate an existing account |
| `GET` | `/api/auth/doctors` | List registered doctors |
| `POST` | `/api/assistant/chat` | Send a conversation to the configured xAI assistant |
| `GET` | `/health` | Backend health check |

## Data and demo behaviour

The consultation UI uses browser storage for local chat, history, and cross-tab updates. For durable accounts and doctor records, run MySQL with the backend configuration above. Browser-only accounts created while the API is unavailable remain supported by the client compatibility fallback.

## License

MIT
