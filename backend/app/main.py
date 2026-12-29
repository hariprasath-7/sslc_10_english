import logging
from datetime import datetime, timezone

import jwt
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field

from app.auth import create_session_token, decode_session_token
from app.catalog import EXAM_BLUEPRINT, UNITS
from app.config import settings
from app.db import (
    AttemptOwnershipError,
    DatabaseUnavailableError,
    EmailConflictError,
    database_status,
    get_user_progress,
    upsert_exam_attempt,
    upsert_google_user,
    upsert_user_progress,
)

logger = logging.getLogger(__name__)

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

bearer_scheme = HTTPBearer(auto_error=False)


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
        "databaseProvider": settings.database_provider,
        "auth": {
            "googleConfigured": bool(settings.google_client_id),
            "jwtConfigured": bool(settings.jwt_secret),
        },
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
    if not settings.jwt_secret:
        raise HTTPException(status_code=503, detail="Session signing is not configured on the server")

    try:
        from google.auth import exceptions as google_exceptions
        from google.auth.transport import requests as google_requests
        from google.oauth2 import id_token
    except ImportError as exc:
        logger.error("Google auth transport dependencies are missing (%s): %s", type(exc).__name__, exc)
        raise HTTPException(
            status_code=503,
            detail="Google Sign-In is temporarily unavailable. Please try again.",
        ) from exc

    try:
        info = id_token.verify_oauth2_token(
            payload.idToken,
            google_requests.Request(),
            settings.google_client_id,
            clock_skew_in_seconds=10,
        )
    except ValueError as exc:
        logger.warning("Google ID token rejected (%s): %s", type(exc).__name__, exc)
        raise HTTPException(
            status_code=401,
            detail="We couldn't verify your Google sign-in. Please try again.",
        ) from exc
    except google_exceptions.TransportError as exc:
        logger.error("Google cert transport failed (%s): %s", type(exc).__name__, exc)
        raise HTTPException(
            status_code=503,
            detail="Google Sign-In is temporarily unavailable. Please try again.",
        ) from exc
    except Exception as exc:
        logger.error("Unexpected Google token verification error (%s): %s", type(exc).__name__, exc)
        raise HTTPException(
            status_code=503,
            detail="Google Sign-In is temporarily unavailable. Please try again.",
        ) from exc

    if not info.get("email") or info.get("email_verified") is False:
        raise HTTPException(status_code=401, detail="Google account email could not be verified")

    google_id = info.get("sub")
    if not google_id:
        raise HTTPException(status_code=401, detail="Google account could not be verified")

    email = info["email"]
    name = info.get("name") or email.split("@")[0] or "SSLC Student"
    picture = info.get("picture")

    try:
        stored = upsert_google_user(google_id, email, name, picture)
    except EmailConflictError as exc:
        raise HTTPException(status_code=409, detail=str(exc)) from exc
    except DatabaseUnavailableError as exc:
        raise HTTPException(
            status_code=503,
            detail="Database is temporarily unavailable. Please try again.",
        ) from exc

    if stored:
        user = {
            "id": str(stored["id"]),
            "googleId": google_id,
            "email": stored["email"],
            "name": stored["name"],
            "picture": stored.get("avatar_url"),
            "role": stored.get("role", "student"),
            "authProvider": "google",
        }
    else:
        user = {
            "id": f"google:{google_id}",
            "googleId": google_id,
            "email": email,
            "name": name,
            "picture": picture,
            "role": "student",
            "authProvider": "google",
        }

    token = create_session_token(user)
    return {
        "token": token,
        "tokenType": "bearer",
        "expiresIn": settings.jwt_expires_days * 24 * 60 * 60,
        "user": user,
    }


def require_authenticated_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> dict:
    if not settings.jwt_secret:
        raise HTTPException(status_code=503, detail="Session signing is not configured on the server")
    if credentials is None or not credentials.credentials:
        raise HTTPException(
            status_code=401,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        payload = decode_session_token(credentials.credentials)
    except (jwt.PyJWTError, RuntimeError) as exc:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired session",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc

    return {
        "id": str(payload["sub"]),
        "googleId": payload.get("googleId"),
        "email": payload.get("email"),
        "name": payload.get("name") or "SSLC Student",
        "picture": payload.get("picture"),
        "role": payload.get("role", "student"),
        "authProvider": payload.get("provider", "google"),
    }


@app.get("/api/auth/me")
def auth_me(user: dict = Depends(require_authenticated_user)) -> dict:
    return {"user": user}


class LastVisitedPayload(BaseModel):
    label: str
    path: str
    at: str = ""


class PracticeEntryPayload(BaseModel):
    correct: bool
    at: str


class ExamAnswerPayload(BaseModel):
    questionId: str
    response: str = ""
    selfCorrect: bool | None = None


class ExamAttemptPayload(BaseModel):
    id: str = Field(min_length=1, max_length=128)
    examId: str = Field(default="", max_length=128)
    examTitle: str = Field(default="Mock Exam", max_length=200)
    startedAt: str
    submittedAt: str = ""
    autoScore: int = Field(default=0, ge=0, le=500)
    selfScore: int = Field(default=0, ge=0, le=500)
    totalScore: int = Field(default=0, ge=0, le=500)
    maxScore: int = Field(default=100, ge=0, le=500)
    answers: list[ExamAnswerPayload] = Field(default_factory=list)


class ProgressPayload(BaseModel):
    xp: int = Field(default=0, ge=0)
    streak: int = Field(default=0, ge=0)
    lastActiveDate: str | None = None
    practice: dict[str, PracticeEntryPayload] = Field(default_factory=dict)
    bookmarks: list[str] = Field(default_factory=list)
    hardIds: list[str] = Field(default_factory=list)
    masteredIds: list[str] = Field(default_factory=list)
    readUnits: list[int] = Field(default_factory=list)
    lastVisited: LastVisitedPayload | None = None


@app.get("/api/progress")
def read_progress(user: dict = Depends(require_authenticated_user)) -> dict:
    if not settings.database_url:
        raise HTTPException(status_code=503, detail="Database is not configured on the server")
    try:
        progress = get_user_progress(user["id"])
    except DatabaseUnavailableError as exc:
        raise HTTPException(status_code=503, detail="Database is temporarily unavailable.") from exc
    return {"progress": progress}


@app.put("/api/progress")
def save_progress(
    payload: ProgressPayload,
    user: dict = Depends(require_authenticated_user),
) -> dict:
    if not settings.database_url:
        raise HTTPException(status_code=503, detail="Database is not configured on the server")
    try:
        saved = upsert_user_progress(user["id"], payload.model_dump())
    except DatabaseUnavailableError as exc:
        raise HTTPException(status_code=503, detail="Database is temporarily unavailable.") from exc
    return {"progress": saved}


@app.post("/api/exam-attempts")
def save_exam_attempt(
    payload: ExamAttemptPayload,
    user: dict = Depends(require_authenticated_user),
) -> dict:
    if not settings.database_url:
        raise HTTPException(status_code=503, detail="Database is not configured on the server")
    try:
        saved = upsert_exam_attempt(user["id"], payload.model_dump())
    except AttemptOwnershipError as exc:
        raise HTTPException(status_code=403, detail=str(exc)) from exc
    except DatabaseUnavailableError as exc:
        raise HTTPException(status_code=503, detail="Database is temporarily unavailable.") from exc
    return {"attempt": saved}
