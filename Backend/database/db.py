from datetime import datetime

machines = [
    {"id": 1, "name": "Motor A", "location": "Plant Floor 1", "type": "Induction Motor", "status": "active"},
    {"id": 2, "name": "Motor B", "location": "Plant Floor 2", "type": "Servo Motor", "status": "active"},
    {"id": 3, "name": "Pump C",  "location": "Cooling Unit",  "type": "Centrifugal Pump", "status": "active"},
    {"id": 4, "name": "Compressor D", "location": "HVAC Room", "type": "Screw Compressor", "status": "active"},
]

sensor_history = {1: [], 2: [], 3: [], 4: []}

alerts = []

def add_alert(machine_id, machine_name, alert_type, message, severity):
    alert = {
        "id": len(alerts) + 1,
        "machine_id": machine_id,
        "machine_name": machine_name,
        "type": alert_type,
        "message": message,
        "severity": severity,
        "timestamp": datetime.now().isoformat(),
        "acknowledged": False,
    }
    alerts.append(alert)
    if len(alerts) > 100:
        alerts.pop(0)
    return alert

def add_sensor_reading(machine_id, reading):
    if machine_id in sensor_history:
        sensor_history[machine_id].append(reading)
        if len(sensor_history[machine_id]) > 60:
            sensor_history[machine_id].pop(0)
