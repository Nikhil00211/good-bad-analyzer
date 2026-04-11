from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Home API
@app.get("/")
def home():
    return {"message": "Backend is running 🚀"}

# ✅ Predict API
@app.post("/predict")
def predict(data: dict):
    temp = data["temperature"]
    cpu = data["cpu"]
    hours = data["hours"]

    if temp > 80 and hours > 5:
        return {"status": "Bad", "reason": "High temp & long usage"}
    elif cpu < 60:
        return {"status": "Good", "reason": "Normal usage"}
    else:
        return {"status": "Warning", "reason": "Moderate usage"}

# ✅ New API
@app.get("/machines")
def machines():
    return [
        {"name": "Machine A", "status": "Good"},
        {"name": "Machine B", "status": "Bad"}
    ]