import random
import math
import time
from datetime import datetime
from fastapi import APIRouter, HTTPException
from database.db import machines, sensor_history, add_sensor_reading, add_alert, resolve_machine_alerts
from models.predictor import predict
from schemas.response import ok

router = APIRouter()

# Per-machine scenario state
_machine_state = {}

def _get_state(machine_id):
    if machine_id not in _machine_state:
        _machine_state[machine_id] = {
            "scenario": "normal",
            "scenario_tick": 0,
            "tick": 0,
        }
    return _machine_state[machine_id]

def simulate_reading(machine_id: int) -> dict:
    state = _get_state(machine_id)
    state["tick"] += 1
    t = state["tick"]

    # Rotate scenarios every ~30 ticks
    state["scenario_tick"] += 1
    if state["scenario_tick"] > 30:
        state["scenario_tick"] = 0
        state["scenario"] = random.choice(["normal", "normal", "normal", "bearing", "overload", "stall"])

    scenario = state["scenario"]

    if scenario == "normal":
        rpm        = random.uniform(1720, 1780) + math.sin(t * 0.1) * 5
        current    = random.uniform(4, 7)
        temperature = 45 + (current - 4) * 2 + random.uniform(-1, 1)
        vibration  = random.uniform(1, 4)

    elif scenario == "bearing":
        progress   = state["scenario_tick"] / 30
        vibration  = 3 + progress * 9 + random.uniform(0, 1)
        temperature = 50 + progress * 30 + random.uniform(-2, 2)
        rpm        = random.uniform(1710, 1770)
        current    = random.uniform(5, 9)

    elif scenario == "overload":
        current    = random.uniform(10, 16)
        rpm        = 1780 - (current - 10) * 30 + random.uniform(-10, 10)
        temperature = 60 + (current - 10) * 10 + random.uniform(-2, 2)
        vibration  = random.uniform(3, 7)

    elif scenario == "stall":
        rpm        = random.uniform(0, 200)
        current    = random.uniform(13, 16)
        temperature = 65 + random.uniform(-3, 3)
        vibration  = random.uniform(2, 6)

    else:
        rpm, current, temperature, vibration = 1750, 5.5, 50, 2.5

    reading = {
        "machine_id": machine_id,
        "timestamp": datetime.now().isoformat(),
        "rpm": round(rpm, 2),
        "current": round(current, 2),
        "temperature": round(temperature, 2),
        "vibration": round(vibration, 2),
        "scenario": scenario,
    }

    # ML prediction
    prediction = predict({
        "temperature": reading["temperature"],
        "current": reading["current"],
        "rpm": reading["rpm"],
        "vibration": reading["vibration"],
    })
    reading["status"] = prediction["label"]
    reading["confidence"] = prediction["confidence"]
    reading["method"] = prediction["method"]
    reading["reason"] = prediction["reason"]

    # Predictive warning: check if trend is worsening over last 5 readings
    history_list = sensor_history.get(machine_id, [])
    prediction_warning = None
    if len(history_list) >= 5:
        recent = history_list[-5:]
        bad_count = sum(1 for r in recent if r["status"] == "Bad")
        warn_count = sum(1 for r in recent if r["status"] in ("Bad", "Warning"))
        vib_trend = recent[-1]["vibration"] - recent[0]["vibration"]
        temp_trend = recent[-1]["temperature"] - recent[0]["temperature"]
        if bad_count >= 3:
            prediction_warning = "Likely to fail in ~2 minutes — multiple Bad readings detected"
        elif warn_count >= 4 and (vib_trend > 1 or temp_trend > 5):
            prediction_warning = "Failure risk elevated — worsening sensor trend"
        elif vib_trend > 2 and temp_trend > 8:
            prediction_warning = "Sensor degradation detected — monitor closely"
    reading["prediction_warning"] = prediction_warning

    # Store reading
    add_sensor_reading(machine_id, reading)

    # ── Alert creation / resolution ──────────────────────────────────────────
    # Rules:
    #   • add_alert() is a no-op if an identical active+unresolved alert exists
    #   • When all sensors read Good, resolve every open alert for this machine
    machine = next((m for m in machines if m["id"] == machine_id), {"name": f"Machine {machine_id}"})
    problem_detected = False

    if reading["temperature"] > 75:
        add_alert(machine_id, machine["name"], "high_temperature",
                  f"High temperature: {reading['temperature']}°C", "critical")
        problem_detected = True

    if prediction["label"] == "Bad":
        add_alert(machine_id, machine["name"], "ml_bad",
                  f"ML classified as Bad (confidence: {prediction['confidence']})", "critical")
        problem_detected = True

    if reading["vibration"] > 6:
        add_alert(machine_id, machine["name"], "high_vibration",
                  f"High vibration: {reading['vibration']} mm/s", "warning")
        problem_detected = True

    # Machine returned to normal → resolve (not delete) any open alerts
    if not problem_detected and reading["status"] == "Good":
        resolve_machine_alerts(machine_id)
    # ─────────────────────────────────────────────────────────────────────────

    return reading


@router.get("/sensor/{machine_id}")
def get_sensor(machine_id: int):
    machine = next((m for m in machines if m["id"] == machine_id), None)
    if not machine:
        raise HTTPException(status_code=404, detail="Machine not found")
    history = sensor_history.get(machine_id, [])
    return ok({"history": history[-20:], "machine": machine})


@router.get("/machines/{machine_id}/history")
def get_machine_history(machine_id: int):
    machine = next((m for m in machines if m["id"] == machine_id), None)
    if not machine:
        raise HTTPException(status_code=404, detail="Machine not found")
    history = sensor_history.get(machine_id, [])
    return ok({"history": history, "machine": machine, "count": len(history)})


@router.get("/realtime/{machine_id}")
def get_realtime(machine_id: int):
    machine = next((m for m in machines if m["id"] == machine_id), None)
    if not machine:
        raise HTTPException(status_code=404, detail="Machine not found")
    reading = simulate_reading(machine_id)
    return ok(reading)
