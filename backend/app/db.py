import logging

from app.config import settings
from app.migrations import ensure_schema

logger = logging.getLogger(__name__)

# Neon serverless Postgres can take several seconds to wake from scale-to-zero.
DB_CONNECT_TIMEOUT = 10


class DatabaseUnavailableError(RuntimeError):
    """Raised when a configured database cannot be reached or fails."""


class EmailConflictError(RuntimeError):
    """Raised when a verified email is already linked to a different Google account."""


def _connect(*, use_dict_row: bool = False):
    import psycopg

    connect_kwargs: dict = {
        "connect_timeout": DB_CONNECT_TIMEOUT,
        # Required for Neon's PgBouncer transaction pooler.
        "prepare_threshold": None,
    }
    if use_dict_row:
        from psycopg.rows import dict_row

        connect_kwargs["row_factory"] = dict_row

    return psycopg.connect(settings.database_url, **connect_kwargs)


def database_status() -> str:
    if not settings.database_url:
        return "not-configured"

    try:
        with _connect() as connection:
            with connection.cursor() as cursor:
                cursor.execute("select 1")
                cursor.fetchone()
        return "connected"
    except Exception as exc:
        logger.warning("Database health check failed (%s): %s", type(exc).__name__, exc)
        return "unreachable"


def upsert_google_user(
    google_id: str,
    email: str,
    name: str,
    picture: str | None,
) -> dict | None:
    """Persist a Google user in Neon Postgres when configured.

    Returns:
      - The stored user row when DATABASE_URL is configured.
      - None only when no database URL is configured (allows DB-less local dev).

    Raises:
      - EmailConflictError when the verified email is already linked to a different google_id.
      - DatabaseUnavailableError when the database is configured but unreachable/failing.
    """
    if not settings.database_url:
        return None

    clean_email = email.strip().lower()

    try:
        ensure_schema()

        with _connect(use_dict_row=True) as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    select id, google_id, email, name, avatar_url, role
                    from users
                    where google_id = %s
                    for update
                    """,
                    (google_id,),
                )
                existing_by_google = cursor.fetchone()
                if existing_by_google:
                    cursor.execute(
                        """
                        update users
                        set email = %s,
                            name = %s,
                            avatar_url = %s,
                            updated_at = now()
                        where id = %s
                        returning id, email, name, avatar_url, role
                        """,
                        (clean_email, name, picture, existing_by_google["id"]),
                    )
                    return cursor.fetchone()

                cursor.execute(
                    """
                    select id, google_id, email, name, avatar_url, role
                    from users
                    where lower(email) = %s
                    for update
                    """,
                    (clean_email,),
                )
                existing_by_email = cursor.fetchone()
                if existing_by_email:
                    if existing_by_email.get("google_id") is None:
                        cursor.execute(
                            """
                            update users
                            set google_id = %s,
                                email = %s,
                                name = %s,
                                avatar_url = %s,
                                updated_at = now()
                            where id = %s
                            returning id, email, name, avatar_url, role
                            """,
                            (google_id, clean_email, name, picture, existing_by_email["id"]),
                        )
                        return cursor.fetchone()
                    raise EmailConflictError(
                        "This email is already linked to a different Google account."
                    )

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
                    (google_id, clean_email, name, picture),
                )
                return cursor.fetchone()
    except EmailConflictError:
        raise
    except Exception as exc:
        if exc.__class__.__name__ == "UniqueViolation":
            logger.warning("Google user upsert email conflict (%s): %s", clean_email, exc)
            raise EmailConflictError(
                "This email is already linked to a different Google account."
            ) from exc
        logger.error("Google user upsert failed (%s): %s", type(exc).__name__, exc)
        raise DatabaseUnavailableError("Database is temporarily unavailable.") from exc
