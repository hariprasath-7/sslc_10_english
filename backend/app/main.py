from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.catalog import EXAM_BLUEPRINT, UNITS
from app.config import settings
from app.db import database_status

app = FastAPI(
    title="Magizh English API",
    description="API for the Magizh SSLC 2027 English exam-preparation app",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.client_origins),
    allow_origin_regex=settings.client_origin_regex,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/")
def root() -> dict:
    return {
        "service": "magizh-sslc-english-api",
        "version": "0.1.0",
        "docs": ["/api/health", "/api/meta", "/api/units", "/docs"],
    }


@app.get("/api/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": "magizh-sslc-english-api",
        "database": database_status(),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/api/meta")
def meta() -> dict:
    return {
        "app": "Magizh English",
        "batch": "SSLC 2027",
        "standard": 10,
        "subject": "English",
        "board": "Tamil Nadu State Board",
        "units": len(UNITS),
        "examBlueprint": EXAM_BLUEPRINT,
        "totalMarks": 100,
    }


@app.get("/api/units")
def list_units() -> dict:
    return {"units": UNITS}


@app.get("/api/units/{unit_id}")
def get_unit(unit_id: int) -> dict:
    unit = next((item for item in UNITS if item["id"] == unit_id), None)
    if unit is None:
        raise HTTPException(status_code=404, detail="Unit not found")
    return {"unit": unit}


class GoogleAuthRequest(BaseModel):
    idToken: str = Field(min_length=10)


@app.post("/api/auth/google")
def google_auth(payload: GoogleAuthRequest) -> dict:
    if not settings.google_client_id:
        raise HTTPException(status_code=503, detail="Google OAuth is not configured on the server")

    try:
        from google.auth.transport import requests as google_requests
        from google.oauth2 import id_token

        info = id_token.verify_oauth2_token(
            payload.idToken,
            google_requests.Request(),
            settings.google_client_id,
        )
    except Exception as exc:
        raise HTTPException(status_code=401, detail="Google account could not be verified") from exc

    if not info.get("email"):
        raise HTTPException(status_code=401, detail="Google account could not be verified")

    return {
        "user": {
            "googleId": info.get("sub"),
            "email": info["email"],
            "name": info.get("name") or "SSLC Student",
            "picture": info.get("picture"),
        }
    }
