Good vs Bad Usage Analyzer (Full Stack Project)

Project Structure

project/
│
├── backend/
│   │
│   ├── main.py                # API entry point
│   │
│   ├── routes/                # API endpoints
│   │   ├── machines.py
│   │   ├── sensors.py
│   │   ├── alerts.py
│   │   ├── analytics.py
│   │
│   ├── models/                # ML logic
│   │   └── predictor.py
│   │
│   ├── database/
│   │   └── db.py
│   │
│   └── schemas/
│       └── response.py
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── components/        # Reusable UI
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Chart.jsx
│   │   │
│   │   ├── pages/             # Application Pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MachineList.jsx
│   │   │   ├── MachineDetail.jsx
│   │   │   ├── Components.jsx
│   │   │   ├── SensorDetail.jsx
│   │   │   ├── Alerts.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Realtime.jsx
│   │   │
│   │   ├── services/          # API Calls
│   │   │   └── api.js
│   │   │
│   │   ├── routes/            # Navigation Routing
│   │   │   └── AppRoutes.jsx
│   │   │
│   │   ├── App.jsx            # Main Layout (Shell)
│   │   └── main.jsx           # Entry point
│
└── README.md

---

🔗 How Frontend Connects to Backend

- Frontend makes API calls using "services/api.js"
- Backend serves data using FastAPI

Example Flow:

Dashboard → /machines → Backend API → Database → Response → UI Update

---

⚙️ Backend Overview

- Built using FastAPI
- Handles:
  - Machine Data
  - Sensor Data
  - Alerts
  - Analytics
  - ML Predictions

---

🖥️ Frontend Overview

- Built using React
- Uses:
  - Reusable components
  - Routing system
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

⚡ Key Features

- Real-time monitoring
- Machine drill-down system
- AI-based usage classification
- Alerts and analytics dashboard

