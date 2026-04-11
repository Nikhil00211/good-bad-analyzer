Good vs Bad Usage Analyzer

Project Structure

project

- backend
  
  - main.py
  - routes
    - machines.py
    - sensors.py
    - alerts.py
    - analytics.py
  - models
    - predictor.py
  - database
    - db.py
  - schemas
    - response.py

- frontend
  
  - src
    - components
      
      - Navbar.jsx
      - Sidebar.jsx
      - Card.jsx
      - Chart.jsx
    
    - pages
      
      - Dashboard.jsx
      - MachineList.jsx
      - MachineDetail.jsx
      - Components.jsx
      - SensorDetail.jsx
      - Alerts.jsx
      - Analytics.jsx
      - Realtime.jsx
    
    - services
      
      - api.js
    
    - routes
      
      - AppRoutes.jsx
    
    - App.jsx
    
    - main.jsx

- README.md

---

Flow

Dashboard → Machine List → Machine Detail → Components → Sensor Detail

---

Concept

Frontend → Backend → ML → Database → UI