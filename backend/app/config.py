import os
from dataclasses import dataclass

from dotenv import load_dotenv

load_dotenv()


def _split_origins(raw: str) -> tuple[str, ...]:
    return tuple(origin.strip() for origin in raw.split(",") if origin.strip())


@dataclass(frozen=True)
class Settings:
    port: int = int(os.getenv("PORT", "4000"))
    client_origins: tuple[str, ...] = _split_origins(os.getenv("CLIENT_ORIGIN", "http://localhost:5173"))
    database_url: str | None = os.getenv("DATABASE_URL") or None
    google_client_id: str | None = os.getenv("GOOGLE_CLIENT_ID") or None


settings = Settings()
