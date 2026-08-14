# 🩺 PARAMARSH — An AI-Based Medical Consultation & Health Assistance System

> *"Your Intelligent Health Consultation Assistant"*

**Paramarsh (परामर्श)** is a modern telehealth and AI medical consultation platform connecting patients with certified healthcare specialists while providing an intelligent conversational AI health assistant.

---

## 🌟 Key Features

- 🤖 **Intelligent Health Assistant**: Real-time conversational AI assistant for symptom analysis, medication guidance, nutrition advice, and emergency triage.
- 💬 **Live Doctor-Patient Consultation**: Synchronous, cross-tab real-time consultation messenger connecting verified doctors and patients.
- 👨‍⚕️ **Verified Doctor Directory**: Search doctors by specialization (General Physician, Dentist, Cardiologist, Dermatologist, etc.) with real-time availability status.
- ⭐ **Doctor Ratings & Reviews**: Interactive 5-star rating system with dynamic score calculation.
- 🔒 **Private Consultation History**: Account-isolated AI consultation archive with one-click session restore.
- 🎨 **Modern Medical Glassmorphism**: High-finish user interface with responsive typography, smooth micro-interactions, and role badges (`Doctor` / `Patient`).

---

## 🚀 Tech Stack

- **Frontend**: React (Vite), Vanilla CSS (Custom Design System & Glassmorphism), Lucide Icons
- **Real-Time Communication**: BroadcastChannel & Event Synchronization Engine
- **State Management**: Reactive Local Persistence with Cross-Window Sync
- **Backend / Database**: Node.js / Express API, MySQL

---

## 🛠️ Getting Started

### 1. Clone & Install Dependencies
```bash
# Clone repository
git clone https://github.com/your-username/paramarsh.git
cd paramarsh/frontend

# Install frontend packages
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Visit **`http://localhost:5173`** in your browser.

---

## 📂 Project Structure

```
PARAMARSH/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── assistant/      # AI Health Assistant components
│   │   │   ├── authentication/ # Login, Signup & Auth forms
│   │   │   ├── chats/          # Doctor-Patient live messaging suite
│   │   │   ├── common/         # Navbar, Avatars, Modals
│   │   │   ├── connect/        # Doctor Directory & Specialization filter
│   │   │   ├── history/        # AI Consultation Archive
│   │   │   └── profile/        # User Profile & Doctor Availability
│   │   ├── App.jsx             # Main Application Layout & Router
│   │   ├── index.css           # Global Design Tokens & Glassmorphism
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## 📄 License
This project is licensed under the MIT License.
