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

# Vercel's Neon integration injects DATABASE_URL / DATABASE_URL_UNPOOLED.
# Generic Postgres fallbacks are accepted too.
DATABASE_URL_ENV_KEYS = (
    "DATABASE_URL",
    "POSTGRES_URL",
    "NEON_DATABASE_URL",
    "DATABASE_URL_UNPOOLED",
    "POSTGRES_URL_NON_POOLING",
)

MIGRATION_URL_ENV_KEYS = (
    "DATABASE_URL_UNPOOLED",
    "POSTGRES_URL_NON_POOLING",
    "DATABASE_URL",
    "POSTGRES_URL",
    "NEON_DATABASE_URL",
)


def _split_origins(raw: str) -> tuple[str, ...]:
    return tuple(origin.strip() for origin in raw.split(",") if origin.strip())


def _client_origins() -> tuple[str, ...]:
    extra = _split_origins(os.getenv("CLIENT_ORIGIN", ""))
    return tuple(dict.fromkeys([*DEFAULT_CLIENT_ORIGINS, *extra]))


def _first_env(keys: tuple[str, ...]) -> str | None:
    for key in keys:
        value = (os.getenv(key) or "").strip()
        if value:
            return value
    return None


def _database_provider(database_url: str | None) -> str:
    if not database_url:
        return "not-configured"
    marker = database_url.lower()
    if "neon.tech" in marker or (os.getenv("NEON_PROJECT_ID") or "").strip():
        return "neon"
    if (os.getenv("NEON_DATABASE_URL") or "").strip() or "neon" in (os.getenv("PGHOST") or "").lower():
        return "neon"
    return "postgresql"


@dataclass(frozen=True)
class Settings:
    port: int = int(os.getenv("PORT", "4000"))
    client_origins: tuple[str, ...] = _client_origins()
    client_origin_regex: str | None = os.getenv("CLIENT_ORIGIN_REGEX", DEFAULT_CLIENT_ORIGIN_REGEX).strip() or None
    database_url: str | None = _first_env(DATABASE_URL_ENV_KEYS)
    migration_database_url: str | None = _first_env(MIGRATION_URL_ENV_KEYS) or _first_env(DATABASE_URL_ENV_KEYS)
    database_provider: str = _database_provider(_first_env(DATABASE_URL_ENV_KEYS))
    google_client_id: str | None = os.getenv("GOOGLE_CLIENT_ID") or None
    jwt_secret: str | None = os.getenv("JWT_SECRET") or None
    jwt_expires_days: int = int(os.getenv("JWT_EXPIRES_DAYS", "7"))


settings = Settings()
