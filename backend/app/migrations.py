from pathlib import Path
from threading import Lock

from app.config import settings

SCHEMA_PATH = Path(__file__).resolve().parent.parent / "db" / "schema.sql"

_schema_lock = Lock()
_schema_ready = False


def load_schema_statements() -> list[str]:
    sql = SCHEMA_PATH.read_text(encoding="utf-8")
    cleaned_lines = [line for line in sql.splitlines() if not line.strip().startswith("--")]
    raw_statements = "\n".join(cleaned_lines).split(";")
    return [" ".join(statement.split()) for statement in raw_statements if statement.strip()]


def ensure_schema() -> bool:
    """Create tables/indexes on first database use (idempotent)."""
    global _schema_ready

    if not settings.migration_database_url:
        return False
    if _schema_ready:
        return True

    with _schema_lock:
        if _schema_ready:
            return True

        import psycopg

        with psycopg.connect(
            settings.migration_database_url,
            connect_timeout=8,
            autocommit=True,
            prepare_threshold=None,
        ) as connection:
            with connection.cursor() as cursor:
                for statement in load_schema_statements():
                    cursor.execute(statement)

        _schema_ready = True
        return True


if __name__ == "__main__":
    if ensure_schema():
        print(f"Neon/PostgreSQL schema applied via {settings.database_provider}.")
    else:
        print("DATABASE_URL / DATABASE_URL_UNPOOLED is not configured; nothing to apply.")
