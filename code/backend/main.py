from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="VoxVault API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class VoiceSample(BaseModel):
    id: int
    user_id: str
    duration: float
    pitch: float
    timbre: float
    cadence: float
    timestamp: str

class AuthResult(BaseModel):
    success: bool
    confidence: float
    user_id: Optional[str] = None
    match_score: float
    liveness_score: float
    anti_spoof_score: float

class Voiceprint(BaseModel):
    user_id: str
    features: dict
    created_at: str
    last_updated: str

@app.get("/")
async def root():
    return {"message": "VoxVault API - Voice Biometric Authentication", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.post("/api/enroll", response_model=Voiceprint)
async def enroll_voice(user_id: str, voice_data: dict):
    return Voiceprint(
        user_id=user_id,
        features={
            "pitch": random.uniform(100, 200),
            "timbre": random.uniform(0.5, 0.9),
            "cadence": random.uniform(0.8, 1.5),
            "spectral_centroid": random.uniform(1000, 4000),
            "mfcc": [random.uniform(-10, 10) for _ in range(13)]
        },
        created_at=datetime.now().isoformat(),
        last_updated=datetime.now().isoformat()
    )

@app.post("/api/authenticate", response_model=AuthResult)
async def authenticate_voice(voice_data: dict):
    success = random.random() > 0.2
    
    return AuthResult(
        success=success,
        confidence=random.uniform(0.85, 0.99) if success else random.uniform(0.3, 0.6),
        user_id="user_123" if success else None,
        match_score=random.uniform(0.8, 0.95) if success else random.uniform(0.2, 0.5),
        liveness_score=random.uniform(0.9, 0.99),
        anti_spoof_score=random.uniform(0.85, 0.98)
    )

@app.get("/api/voiceprints/{user_id}", response_model=Voiceprint)
async def get_voiceprint(user_id: str):
    return Voiceprint(
        user_id=user_id,
        features={
            "pitch": 142.5,
            "timbre": 0.73,
            "cadence": 1.2,
            "spectral_centroid": 2500,
            "mfcc": [random.uniform(-10, 10) for _ in range(13)]
        },
        created_at="2024-01-15T10:00:00",
        last_updated=datetime.now().isoformat()
    )

@app.post("/api/verify-liveness")
async def verify_liveness(audio_data: dict):
    return {
        "is_live": random.random() > 0.1,
        "confidence": random.uniform(0.9, 0.99),
        "indicators": {
            "breathing_pattern": True,
            "natural_variations": True,
            "background_noise": random.uniform(0.1, 0.3)
        }
    }

@app.post("/api/detect-spoofing")
async def detect_spoofing(audio_data: dict):
    return {
        "is_spoofed": random.random() > 0.85,
        "confidence": random.uniform(0.85, 0.98),
        "spoof_type": random.choice(["synthetic", "replay", "none"]),
        "risk_level": random.choice(["low", "medium", "high"])
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
