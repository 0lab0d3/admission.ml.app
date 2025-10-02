from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import joblib
import numpy as np

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("model.pkl")

@app.post("/predict")
async def predict(
    jamb_score: float = Form(...),
    math: int = Form(...),
    english: int = Form(...),
    physics: int = Form(...),
    chemistry: int = Form(...),
    recommendation: UploadFile = File(...)
):
    X = np.array([[jamb_score, math, english, physics, chemistry]])
    prob = model.predict_proba(X)[0][1]
    decision = "Admitted" if prob >= 0.5 else "Not Admitted"
    return {"decision": decision, "confidence": round(float(prob), 3)}
