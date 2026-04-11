from fastapi import APIRouter
from database.db import alerts
from schemas.response import ok

router = APIRouter()

@router.get("/alerts")
def get_alerts():
    return ok(list(reversed(alerts[-50:])), f"{len(alerts)} total alerts")

@router.get("/alerts/machine/{machine_id}")
def get_machine_alerts(machine_id: int):
    filtered = [a for a in alerts if a["machine_id"] == machine_id]
    return ok(list(reversed(filtered[-20:])))

@router.post("/alerts/{alert_id}/acknowledge")
def acknowledge_alert(alert_id: int):
    for alert in alerts:
        if alert["id"] == alert_id:
            alert["acknowledged"] = True
            return ok(alert, "Alert acknowledged")
    return ok(None, "Alert not found")
