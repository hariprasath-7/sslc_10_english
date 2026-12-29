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

# Vercel's Supabase integration injects POSTGRES_URL / SUPABASE_URL; a manual
# DATABASE_URL is also accepted.
DATABASE_URL_ENV_KEYS = (
    "DATABASE_URL",
    "POSTGRES_URL",
    "POSTGRES_URL_NON_POOLING",
    "SUPABASE_DB_URL",
)


def _split_origins(raw: str) -> tuple[str, ...]:
    return tuple(origin.strip() for origin in raw.split(",") if origin.strip())


def _client_origins() -> tuple[str, ...]:
    extra = _split_origins(os.getenv("CLIENT_ORIGIN", ""))
    return tuple(dict.fromkeys([*DEFAULT_CLIENT_ORIGINS, *extra]))


def _database_url() -> str | None:
    for key in DATABASE_URL_ENV_KEYS:
        value = (os.getenv(key) or "").strip()
        if value:
            return value
    return None


def _database_provider() -> str:
    if (os.getenv("SUPABASE_URL") or "").strip() or (os.getenv("NEXT_PUBLIC_SUPABASE_URL") or "").strip():
        return "supabase"
    if (os.getenv("POSTGRES_URL") or "").strip() or (os.getenv("POSTGRES_URL_NON_POOLING") or "").strip():
        return "supabase"
    if _database_url():
        return "postgresql"
    return "not-configured"


@dataclass(frozen=True)
class Settings:
    port: int = int(os.getenv("PORT", "4000"))
    client_origins: tuple[str, ...] = _client_origins()
    client_origin_regex: str | None = os.getenv("CLIENT_ORIGIN_REGEX", DEFAULT_CLIENT_ORIGIN_REGEX).strip() or None
    database_url: str | None = _database_url()
    database_provider: str = _database_provider()
    google_client_id: str | None = os.getenv("GOOGLE_CLIENT_ID") or None
    jwt_secret: str | None = os.getenv("JWT_SECRET") or None
    jwt_expires_days: int = int(os.getenv("JWT_EXPIRES_DAYS", "7"))


settings = Settings()
