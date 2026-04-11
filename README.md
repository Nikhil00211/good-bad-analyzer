🚀 Good vs Bad Usage Analyzer (Full Stack Project)

📂 Project Structure

project/
├── backend/
│   ├── main.py                # API entry point
│   ├── routes/                # API endpoints
│   │   ├── machines.py
│   │   ├── sensors.py
│   │   ├── alerts.py
│   │   └── analytics.py
│   ├── models/                # ML logic
│   │   └── predictor.py
│   ├── database/
│   │   └── db.py
│   └── schemas/
│       └── response.py
│
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Card.jsx
│   │   │   └── Chart.jsx
│   │   ├── pages/             # Application Pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MachineList.jsx
│   │   │   ├── MachineDetail.jsx
│   │   │   ├── Components.jsx
│   │   │   ├── SensorDetail.jsx
│   │   │   ├── Alerts.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── Realtime.jsx
│   │   ├── services/          # API Calls
│   │   │   └── api.js
│   │   ├── routes/            # Navigation Routing
│   │   │   └── AppRoutes.jsx
│   │   ├── App.jsx            # Main Layout (Shell)
│   │   └── main.jsx           # Entry point
│
└── README.md

---

🔗 How Frontend Connects to Backend

- Frontend calls APIs from "services/api.js"
- Backend (FastAPI) processes and returns JSON

Example Flow

Dashboard → /machines → Backend → Database → Response → UI Update

---

⚙️ Backend Overview

- FastAPI-based API system
- Handles:
  - Machine data
  - Sensor data
  - Alerts
  - Analytics
  - ML prediction

---

🖥️ Frontend Overview

- React-based UI
- Uses:
  - Components
  - Routing
  - API services

---

🔄 Navigation Flow

Dashboard
  ↓
Machine List
  ↓
Machine Detail
  ↓
Components
  ↓
Sensor Detail

---

⚡ Features

- Real-time monitoring
- Deep machine drill-down
- AI-based classification
- Alerts + analytics

---

🏆 Final Concept

«Frontend → Backend → ML → Data → UI»