from fastapi import APIRouter, HTTPException
from database.db import machines
from schemas.response import ok, err

router = APIRouter()

@router.get("/machines")
def get_machines():
    return ok(machines, f"{len(machines)} machines found")

@router.get("/machine/{machine_id}")
def get_machine(machine_id: int):
    machine = next((m for m in machines if m["id"] == machine_id), None)
    if not machine:
        raise HTTPException(status_code=404, detail="Machine not found")
    return ok(machine)
