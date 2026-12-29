import os
from dataclasses import dataclass

from dotenv import load_dotenv

load_dotenv()

DEFAULT_CLIENT_ORIGINS = (
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "https://sslc-10-english.vercel.app",
)

# Preview deployments for this frontend project.
DEFAULT_CLIENT_ORIGIN_REGEX = r"^https://sslc-10-english(?:-[a-z0-9-]+)?-hariprasath-7s-projects\.vercel\.app$"


def _split_origins(raw: str) -> tuple[str, ...]:
    return tuple(origin.strip() for origin in raw.split(",") if origin.strip())


def _client_origins() -> tuple[str, ...]:
    extra = _split_origins(os.getenv("CLIENT_ORIGIN", ""))
    return tuple(dict.fromkeys([*DEFAULT_CLIENT_ORIGINS, *extra]))


@dataclass(frozen=True)
class Settings:
    port: int = int(os.getenv("PORT", "4000"))
    client_origins: tuple[str, ...] = _client_origins()
    client_origin_regex: str | None = os.getenv("CLIENT_ORIGIN_REGEX", DEFAULT_CLIENT_ORIGIN_REGEX).strip() or None
    database_url: str | None = os.getenv("DATABASE_URL") or None
    google_client_id: str | None = os.getenv("GOOGLE_CLIENT_ID") or None
    jwt_secret: str | None = os.getenv("JWT_SECRET") or None
    jwt_expires_days: int = int(os.getenv("JWT_EXPIRES_DAYS", "7"))


settings = Settings()
