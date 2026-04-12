# Nexus Monitor 

A professional real-time machine monitoring dashboard with ML-powered predictions, global simulation state, and a full device management system.

## Stack
- **Frontend**: React (Vite) + Custom Dark Theme
- **Backend**: FastAPI + scikit-learn (RandomForest)

## Quick Start

### Backend
```bash
cd Backend
python -3.12 -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend
```bash
cd Frontend
npm install
npm run dev
```

## Features

### Core
- **Global Simulation**: Runs across all routes via SimulationContext (no re-triggers on navigation)
- **ML Predictions**: RandomForestClassifier with human-readable reason explanations
- **Predictive Warnings**: Trend-based failure forecasting (e.g. "Likely to fail in 2 minutes")
- **System Health Score**: Real-time (Good machines / Total) × 100

### Dashboard Layout
- **TOP**: Large System Health Score card with progress bar
- **MIDDLE**: ML charts + Sensor metrics (accent-colored graphs)
- **RIGHT**: Scrollable real-time alerts panel with glow effects
- **BOTTOM**: AI Recommendations based on ML output and alerts

### Device Management
- **Add Device**: Modal form (name, location, type, group)
- **Edit Device**: Pre-filled edit modal per machine
- **Delete Device**: With confirmation dialog
- **Device Grouping**: Group by type (Motors, Pumps, Compressors, etc.)

### Realtime Monitor
- Per-machine live sensor gauges with color-coded status
- **ML Reason**: Explains why a machine is classified as Bad/Warning
- **Predictive Warning**: Shows if failure is imminent
- **Replay Mode**: Time-slider to scrub through past 60 readings

### Alert System
- Glow effects and icons per alert type (🌡 temperature, 📳 vibration, 🤖 ML)
- Fade/slide-in animation
- Toast notifications for key events

## Color Palette
| Purpose   | Color     |
|-----------|-----------|
| BG        | #0D1117   |
| Surface   | #161B22   |
| Text      | #E6EDF3   |
| Muted     | #8B949E   |
| Good      | #22C55E   |
| Warning   | #FACC15   |
| Bad       | #EF4444   |
| Accent    | #3B82F6   |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /machines | List all machines |
| POST | /machines | Create machine |
| PUT | /machines/{id} | Update machine |
| DELETE | /machines/{id} | Delete machine |
| GET | /realtime/{id} | Live sensor reading + ML prediction |
| GET | /machines/{id}/history | Full sensor history (replay) |
| GET | /alerts | All alerts |
| POST | /alerts/{id}/acknowledge | Acknowledge alert |
| GET | /analytics | Aggregate analytics |
