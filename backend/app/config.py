import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(ENV_PATH)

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


def _strip_env(key: str) -> str | None:
    value = (os.getenv(key) or "").strip()
    return value or None


def _split_origins(raw: str) -> tuple[str, ...]:
    return tuple(origin.strip() for origin in raw.split(",") if origin.strip())


def _client_origins() -> tuple[str, ...]:
    extra = _split_origins(os.getenv("CLIENT_ORIGIN", ""))
    return tuple(dict.fromkeys([*DEFAULT_CLIENT_ORIGINS, *extra]))


def _first_env(keys: tuple[str, ...]) -> str | None:
    for key in keys:
        value = _strip_env(key)
        if value:
            return value
    return None


def _database_provider(database_url: str | None) -> str:
    if not database_url:
        return "not-configured"
    marker = database_url.lower()
    if "neon.tech" in marker or _strip_env("NEON_PROJECT_ID"):
        return "neon"
    if _strip_env("NEON_DATABASE_URL") or "neon" in (os.getenv("PGHOST") or "").lower():
        return "neon"
    return "postgresql"


@dataclass(frozen=True)
class Settings:
    port: int
    client_origins: tuple[str, ...]
    client_origin_regex: str | None
    database_url: str | None
    migration_database_url: str | None
    database_provider: str
    google_client_id: str | None
    jwt_secret: str | None
    jwt_expires_days: int


def load_settings() -> Settings:
    database_url = _first_env(DATABASE_URL_ENV_KEYS)
    migration_database_url = _first_env(MIGRATION_URL_ENV_KEYS) or database_url
    return Settings(
        port=int(_strip_env("PORT") or "4000"),
        client_origins=_client_origins(),
        client_origin_regex=os.getenv("CLIENT_ORIGIN_REGEX", DEFAULT_CLIENT_ORIGIN_REGEX).strip() or None,
        database_url=database_url,
        migration_database_url=migration_database_url,
        database_provider=_database_provider(database_url),
        google_client_id=_strip_env("GOOGLE_CLIENT_ID"),
        jwt_secret=_strip_env("JWT_SECRET"),
        jwt_expires_days=int(_strip_env("JWT_EXPIRES_DAYS") or "7"),
    )


settings = load_settings()
