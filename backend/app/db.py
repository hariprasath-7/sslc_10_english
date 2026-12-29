from app.config import settings


def database_status() -> str:
    if not settings.database_url:
        return "not-configured"

    try:
        import psycopg

        with psycopg.connect(settings.database_url, connect_timeout=3) as connection:
            with connection.cursor() as cursor:
                cursor.execute("select 1")
                cursor.fetchone()
        return "connected"
    except Exception:
        return "unreachable"


def upsert_google_user(
    google_id: str,
    email: str,
    name: str,
    picture: str | None,
) -> dict | None:
    """Persist a Google user when DATABASE_URL is configured.

    Returns the stored user row, or None when no database is configured or the
    database is unavailable (auth still works with a token-only identity).
    """
    if not settings.database_url:
        return None

    try:
        import psycopg
        from psycopg.rows import dict_row

        with psycopg.connect(
            settings.database_url,
            connect_timeout=5,
            row_factory=dict_row,
        ) as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    insert into users (google_id, email, name, avatar_url)
                    values (%s, %s, %s, %s)
                    on conflict (google_id) do update
                    set email = excluded.email,
                        name = excluded.name,
                        avatar_url = excluded.avatar_url,
                        updated_at = now()
                    returning id, email, name, avatar_url, role
                    """,
                    (google_id, email, name, picture),
                )
                return cursor.fetchone()
    except Exception as exc:  # noqa: BLE001 - keep auth available if DB is down
        print(f"[db-error] google user upsert failed: {exc}")
        return None
