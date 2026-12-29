from .config import settings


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
