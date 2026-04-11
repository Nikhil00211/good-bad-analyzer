# Nodejs Required
# python 3.12.x or 3.11.x
# MachineIQ — Industrial Machine Usage Analyzer

A full-stack industrial machine monitoring system with ML-based classification.

## Architecture

```
Frontend (React/Vite :5173)
    ↓  axios
Backend (FastAPI :8000)
    ↓
ML Model (RandomForestClassifier)
    ↓
In-Memory DB (lists/dicts)
```

## Features

- 🤖 **ML Classification** — RandomForestClassifier classifies each sensor reading as Good / Warning / Bad
- 📡 **Realtime Monitoring** — Live sensor data polled every 1 second with animated charts
- ⚠️ **Smart Alerts** — Auto-generated alerts for high temp, high vibration, ML=Bad
- 📊 **Analytics** — System-wide and per-machine statistics with donut/bar charts
- 🔧 **Component Health** — Visual health status for each machine component
- 🎨 **Industrial Dark UI** — Clean dark theme with color-coded status indicators

## Sensor Simulation

| Variable    | Normal Range     | Anomaly Trigger        |
|-------------|------------------|------------------------|
| Temperature | 40–60°C          | >60 Warning, >80 Bad   |
| Current     | 4–7A             | >7 Warning, >10 Bad    |
| RPM         | 1720–1780        | <1680 Warning, <200 Bad|
| Vibration   | 1–4 mm/s         | >4 Warning, >6 Bad     |

Simulated failure scenarios: **Normal**, **Bearing Failure**, **Overload**, **Stall**

---

## Quick Start

### 1. Backend

```bash
cd project/backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate        # Linux/Mac
# venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn main:app --reload --port 8000
```

Backend runs at: http://localhost:8000  
API docs at: http://localhost:8000/docs

### 2. Frontend

```bash
cd project/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend runs at: http://localhost:5173

---

## API Endpoints

| Method | Endpoint                      | Description                    |
|--------|-------------------------------|--------------------------------|
| GET    | /machines                     | List all machines              |
| GET    | /machine/{id}                 | Get single machine             |
| GET    | /sensor/{machine_id}          | Sensor history                 |
| GET    | /realtime/{machine_id}        | Live reading + ML prediction   |
| GET    | /alerts                       | All alerts                     |
| GET    | /alerts/machine/{id}          | Machine-specific alerts        |
| POST   | /alerts/{id}/acknowledge      | Acknowledge alert              |
| GET    | /analytics                    | System-wide analytics          |
| GET    | /analytics/machine/{id}       | Per-machine analytics          |

---

## Navigation Flow

```
Dashboard → Machine List → Machine Detail → Components
                                         → Sensor Detail
Realtime (select machine → live charts)
Alerts (acknowledge, filter by severity)
Analytics (donut chart, per-machine bar chart)
```

---

## ML Model Details

- **Algorithm**: RandomForestClassifier (100 trees)
- **Features**: temperature, current, rpm, vibration
- **Labels**: Good, Warning, Bad
- **Training Data**: 700 synthetic samples (300 Good, 200 Warning, 200 Bad)
- **Fallback**: Rule-based logic if model unavailable
