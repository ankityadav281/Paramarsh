# 🩺 Paramarsh — Smart Medical Consultation Platform

[![React](https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2.0-646C9F?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.2.1-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8+-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Paramarsh** is a full-stack digital healthcare and medical consultation web application designed to connect patients with verified medical specialists, provide interactive AI-guided clinical assistance, and deliver seamless real-time consultation experiences.

> [!WARNING]
> **Medical Disclaimer**: Paramarsh provides educational health information and prototype consultation workflows. It is **not** a substitute for professional medical diagnosis, treatment, or emergency care. In case of medical emergencies, please contact your local emergency services immediately.

---

## 🌟 Core Features

- 🤖 **Interactive AI Health Assistant**: 
  - Integrated with xAI (Grok) for contextual medical inquiries and suggested prompt recommendations.
  - Built-in intelligent clinical knowledge fallback system when external AI APIs are offline or unconfigured.
- 👨‍⚕️ **Doctor Discovery & Directory**: 
  - Filter verified doctors by specialization, experience, consultation fee, and real-time availability status.
  - Seamless appointment scheduling and one-click chat initiation.
- 💬 **Live Doctor–Patient Consultations**: 
  - Real-time two-way messaging with cross-tab synchronisation (`BroadcastChannel` & window storage event listeners).
  - Status indicators (available, busy, offline) and patient request management.
- 🔐 **Secure Role-Based Authentication**: 
  - Dedicated sign-up and sign-in workflows for **Patients** and **Doctors**.
  - Secure password hashing with `bcryptjs` and session management via JSON Web Tokens (`jsonwebtoken`).
  - Resilient backend failover: in-memory store keeps onboarding working even if the database is temporarily unreachable.
- 📋 **Personal Consultation History**: 
  - Dedicated consultation session history and symptom query logs saved per user.
- 🎨 **Modern Medical-Grade UI**: 
  - Responsive, accessible design built with React 19, Lucide React icons, and clean CSS styling.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 19, React Router 7, Vite, Lucide React | Modern SPA client, fluid navigation, medical UI components |
| **Backend** | Node.js, Express 5 | RESTful API server, authentication & AI proxy services |
| **Database** | MySQL 8+ via `mysql2` | Persistent storage for users, credentials, and doctor profiles |
| **Authentication** | bcryptjs & JWT | Secure password hashing and stateless token-based auth |
| **AI Integration** | xAI API (Grok models) + Built-in Rule Engine | Clinical query processing and triage guidance |
| **Live Sync** | `BroadcastChannel` & `StorageEvent` APIs | Cross-tab multi-user chat synchronisation |

---

## 📁 Project Directory Structure

```text
PARAMARSH/
├── backend/
│   ├── config/
│   │   └── db.js                 # MySQL connection pool & automatic table initialization
│   ├── controllers/
│   │   ├── assistantController.js# AI assistant endpoint with local rule fallback
│   │   └── authController.js     # User registration, login, and doctor listing logic
│   ├── middleware/               # Express authentication & validation middlewares
│   ├── models/
│   │   └── userModel.js          # MySQL SQL queries for users and doctor profiles
│   ├── routes/
│   │   ├── assistantRoutes.js    # Routes for AI chat assistant (/api/assistant)
│   │   └── authRoutes.js         # Routes for auth & doctor list (/api/auth)
│   ├── index.js                  # Express application entry point
│   ├── schema.sql                # MySQL relational database schema
│   ├── .env.example              # Template for backend environment variables
│   └── package.json
│
├── frontend/
│   ├── public/                   # Static icons and assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── about/            # About & platform details page
│   │   │   ├── assistant/        # AI Health Assistant interactive chat UI
│   │   │   ├── authentication/   # Login & Register modal / forms
│   │   │   ├── chats/            # Real-time doctor-patient consultation room
│   │   │   ├── common/           # NavigationBar, Footers, and UI elements
│   │   │   ├── connect/          # Doctor directory, filters, and booking cards
│   │   │   ├── history/          # Past consultation logs & chat transcripts
│   │   │   ├── home/             # Landing page with hero banner & features
│   │   │   └── profile/          # User profile settings & doctor availability controls
│   │   ├── App.jsx               # Client routes and session management
│   │   ├── index.css             # Design tokens, medical theme variables, responsive CSS
│   │   └── main.jsx              # React DOM initialization
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **MySQL Server** (v8.0+, optional for local fallback; recommended for persistent storage)

---

### 2. Backend Setup

1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   npm install
   ```

2. Create your `.env` configuration file:
   ```bash
   cp .env.example .env
   ```

3. Update the `.env` file with your configuration:
   ```env
   PORT=5000
   JWT_SECRET=your_super_secret_random_jwt_key

   # MySQL Database Configuration
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=paramarsh_db

   # AI Assistant Configuration (Optional)
   XAI_API_KEY=your_xai_api_key
   XAI_MODEL=grok-4.3
   ```

4. Start the backend development server:
   ```bash
   npm run dev
   ```
   > The server will start on `http://localhost:5000` and automatically create the required database tables if MySQL is running.

---

### 3. Frontend Setup

1. Open a second terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   npm install
   ```

2. Start the Vite development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to:
   ```text
   http://localhost:5173
   ```

---

## ⚙️ Environment Variables Reference

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | No | `5000` | Port on which the Express server listens. |
| `JWT_SECRET` | Recommended | `paramarsh_super_secret_jwt_key_2026` | Secret key used for signing JWT access tokens. |
| `DB_HOST` | Yes (for DB) | `localhost` | MySQL database host address. |
| `DB_PORT` | No | `3306` | MySQL database port. |
| `DB_USER` | Yes (for DB) | `root` | MySQL database username. |
| `DB_PASSWORD`| Yes (for DB) | `""` | MySQL database password. |
| `DB_NAME` | Yes (for DB) | `paramarsh_db` | MySQL database name. |
| `XAI_API_KEY`| No | `""` | xAI API key for Grok chat completions (falls back to local knowledge if omitted). |
| `XAI_MODEL` | No | `grok-4.3` | xAI model version to use for completions. |

---

## 📡 API Endpoints

### Authentication & Doctors (`/api/auth`)

| Method | Endpoint | Description | Request Body Example |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new patient or doctor account | `{"name":"Dr. Sharma","email":"sharma@paramarsh.com","password":"secret","role":"doctor","specialization":"Cardiologist","licenseNumber":"MED12345"}` |
| `POST` | `/api/auth/login` | Authenticate an existing user | `{"email":"sharma@paramarsh.com","password":"secret"}` |
| `GET` | `/api/auth/doctors` | Retrieve a list of all registered doctors | _None_ |

### AI Health Assistant (`/api/assistant`)

| Method | Endpoint | Description | Request Body Example |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/assistant/chat` | Send queries to the AI / Local health guidance engine | `{"messages":[{"sender":"user","text":"What should I do for a mild fever?"}]}` |

### System Health (`/health`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Server status and database health check |

---

## 🗺️ Application Routes

| Path | Access | Page Description |
| :--- | :--- | :--- |
| `/` | Public | Landing page with platform overview and quick actions |
| `/about` | Public | About the Paramarsh mission, medical standards, and privacy |
| `/login` | Public | User login modal / view |
| `/signup` | Public | Patient & Doctor registration view |
| `/assistant` | Protected | Interactive AI Health Assistant with triage recommendations |
| `/connect` | Protected | Find doctors, filter specializations, and initiate consultations |
| `/chats` | Protected | Real-time multi-tab doctor–patient consultation chat |
| `/history` | Protected | View past consultations, symptom summaries, and timestamps |
| `/profile` | Protected | User details, credentials, and doctor status management |

---

## 🧪 Quality Scripts & Production Build

```bash
# Run linting on frontend
cd frontend
npm run lint

# Generate production build for frontend
npm run build

# Start backend in production mode
cd backend
npm start
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
