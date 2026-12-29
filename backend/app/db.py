import json
import logging
from datetime import date, datetime
from uuid import UUID

from app.config import settings
from app.migrations import ensure_schema

logger = logging.getLogger(__name__)

# Neon serverless Postgres can take several seconds to wake from scale-to-zero.
DB_CONNECT_TIMEOUT = 10


class DatabaseUnavailableError(RuntimeError):
    """Raised when a configured database cannot be reached or fails."""


class EmailConflictError(RuntimeError):
    """Raised when a verified email is already linked to a different Google account."""


class AttemptOwnershipError(RuntimeError):
    """Raised when a client_attempt_id belongs to a different user."""


def _is_valid_uuid(value: str) -> bool:
    try:
        UUID(str(value))
        return True
    except (ValueError, TypeError):
        return False


def _iso(value: object) -> str:
    if isinstance(value, (datetime, date)):
        return value.isoformat()
    return str(value) if value is not None else ""


def _serialize_attempt(row: dict) -> dict:
    answers = row.get("answers")
    if isinstance(answers, str):
        answers = json.loads(answers)
    return {
        "id": row.get("client_attempt_id") or str(row["id"]),
        "examId": row.get("exam_slug") or (str(row["exam_id"]) if row.get("exam_id") else ""),
        "examTitle": row.get("exam_title") or "Mock Exam",
        "startedAt": _iso(row.get("started_at")),
        "submittedAt": _iso(row.get("submitted_at")) if row.get("submitted_at") else "",
        "autoScore": int(row.get("auto_score") or 0),
        "selfScore": int(row.get("self_score") or 0),
        "totalScore": int(row.get("total_score") or 0),
        "maxScore": int(row.get("max_score") or 0),
        "answers": answers if isinstance(answers, list) else [],
    }


def _empty_progress() -> dict:
    return {
        "xp": 0,
        "streak": 0,
        "lastActiveDate": None,
        "practice": {},
        "bookmarks": [],
        "hardIds": [],
        "masteredIds": [],
        "readUnits": [],
        "examAttempts": [],
        "lastVisited": None,
        "updatedAt": None,
    }


def _serialize_progress(row: dict | None, attempt_rows: list[dict]) -> dict:
    attempts = [_serialize_attempt(r) for r in attempt_rows]
    if not row:
        base = _empty_progress()
        base["examAttempts"] = attempts
        return base

    practice = row.get("practice")
    if isinstance(practice, str):
        practice = json.loads(practice)
    last_visited = row.get("last_visited")
    if isinstance(last_visited, str):
        last_visited = json.loads(last_visited)

    return {
        "xp": int(row.get("xp") or 0),
        "streak": int(row.get("streak") or 0),
        "lastActiveDate": _iso(row.get("last_active_date")) if row.get("last_active_date") else None,
        "practice": practice if isinstance(practice, dict) else {},
        "bookmarks": list(row.get("bookmarks") or []),
        "hardIds": list(row.get("hard_ids") or []),
        "masteredIds": list(row.get("mastered_ids") or []),
        "readUnits": [int(u) for u in (row.get("read_units") or [])],
        "examAttempts": attempts,
        "lastVisited": last_visited if isinstance(last_visited, dict) else None,
        "updatedAt": _iso(row.get("updated_at")) if row.get("updated_at") else None,
    }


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


def get_user_progress(user_id: str) -> dict | None:
    """Load persisted progress and mock exam attempts for a signed-in user."""
    if not settings.database_url:
        return None
    if not _is_valid_uuid(user_id):
        return _empty_progress()

    try:
        ensure_schema()

        with _connect(use_dict_row=True) as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    select xp, streak, last_active_date, read_units, bookmarks,
                           hard_ids, mastered_ids, practice, last_visited, updated_at
                    from user_progress
                    where user_id = %s
                    """,
                    (user_id,),
                )
                row = cursor.fetchone()
                cursor.execute(
                    """
                    select id, client_attempt_id, exam_id, exam_slug, exam_title,
                           started_at, submitted_at, auto_score, self_score,
                           total_score, max_score, answers
                    from exam_attempts
                    where user_id = %s
                    order by coalesce(submitted_at, started_at) desc
                    limit 50
                    """,
                    (user_id,),
                )
                attempt_rows = cursor.fetchall() or []
                return _serialize_progress(row, attempt_rows)
    except Exception as exc:
        logger.error("Failed to load user progress (%s): %s", type(exc).__name__, exc)
        raise DatabaseUnavailableError("Database is temporarily unavailable.") from exc


def upsert_user_progress(user_id: str, payload: dict) -> dict | None:
    """Persist user progress state in Neon Postgres."""
    if not settings.database_url:
        return None
    if not _is_valid_uuid(user_id):
        raise DatabaseUnavailableError("User profile is not synced to the database yet.")

    last_active = payload.get("lastActiveDate") or None
    read_units = sorted({int(u) for u in payload.get("readUnits", []) if 1 <= int(u) <= 7})
    bookmarks = list(dict.fromkeys(str(item).strip() for item in payload.get("bookmarks", []) if str(item).strip()))
    hard_ids = list(dict.fromkeys(str(item).strip() for item in payload.get("hardIds", []) if str(item).strip()))
    mastered_ids = list(
        dict.fromkeys(str(item).strip() for item in payload.get("masteredIds", []) if str(item).strip())
    )
    practice = payload.get("practice") if isinstance(payload.get("practice"), dict) else {}
    last_visited = payload.get("lastVisited") if isinstance(payload.get("lastVisited"), dict) else None

    try:
        ensure_schema()

        with _connect(use_dict_row=True) as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    insert into user_progress (
                        user_id, xp, streak, last_active_date, read_units,
                        bookmarks, hard_ids, mastered_ids, practice, last_visited, updated_at
                    )
                    values (%s, %s, %s, %s, %s, %s, %s, %s, %s::jsonb, %s::jsonb, now())
                    on conflict (user_id) do update
                    set xp = excluded.xp,
                        streak = excluded.streak,
                        last_active_date = excluded.last_active_date,
                        read_units = excluded.read_units,
                        bookmarks = excluded.bookmarks,
                        hard_ids = excluded.hard_ids,
                        mastered_ids = excluded.mastered_ids,
                        practice = excluded.practice,
                        last_visited = excluded.last_visited,
                        updated_at = now()
                    returning xp, streak, last_active_date, read_units, bookmarks,
                              hard_ids, mastered_ids, practice, last_visited, updated_at
                    """,
                    (
                        user_id,
                        max(0, int(payload.get("xp") or 0)),
                        max(0, int(payload.get("streak") or 0)),
                        last_active,
                        read_units,
                        bookmarks,
                        hard_ids,
                        mastered_ids,
                        json.dumps(practice),
                        json.dumps(last_visited) if last_visited is not None else None,
                    ),
                )
                row = cursor.fetchone()
                return _serialize_progress(row, [])
    except Exception as exc:
        logger.error("Failed to save user progress (%s): %s", type(exc).__name__, exc)
        raise DatabaseUnavailableError("Database is temporarily unavailable.") from exc


def upsert_exam_attempt(user_id: str, payload: dict) -> dict | None:
    """Persist or update a mock exam attempt for the signed-in user."""
    if not settings.database_url:
        return None
    if not _is_valid_uuid(user_id):
        raise DatabaseUnavailableError("User profile is not synced to the database yet.")

    client_attempt_id = str(payload.get("id") or "").strip()
    if not client_attempt_id:
        raise ValueError("Attempt id is required")

    submitted_at = payload.get("submittedAt") or None
    answers = payload.get("answers") if isinstance(payload.get("answers"), list) else []

    try:
        ensure_schema()

        with _connect(use_dict_row=True) as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    """
                    select user_id from exam_attempts
                    where client_attempt_id = %s
                    """,
                    (client_attempt_id,),
                )
                existing = cursor.fetchone()
                if existing and str(existing["user_id"]) != str(user_id):
                    raise AttemptOwnershipError("Exam attempt belongs to a different user.")

                cursor.execute(
                    """
                    insert into exam_attempts (
                        client_attempt_id, user_id, exam_slug, exam_title,
                        started_at, submitted_at, auto_score, self_score,
                        total_score, max_score, answers
                    )
                    values (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s::jsonb)
                    on conflict (client_attempt_id) where client_attempt_id is not null do update
                    set exam_slug = excluded.exam_slug,
                        exam_title = excluded.exam_title,
                        started_at = excluded.started_at,
                        submitted_at = excluded.submitted_at,
                        auto_score = excluded.auto_score,
                        self_score = excluded.self_score,
                        total_score = excluded.total_score,
                        max_score = excluded.max_score,
                        answers = excluded.answers
                    returning id, client_attempt_id, exam_id, exam_slug, exam_title,
                              started_at, submitted_at, auto_score, self_score,
                              total_score, max_score, answers
                    """,
                    (
                        client_attempt_id,
                        user_id,
                        str(payload.get("examId") or ""),
                        str(payload.get("examTitle") or "Mock Exam"),
                        payload.get("startedAt") or datetime.now().isoformat(),
                        submitted_at,
                        max(0, int(payload.get("autoScore") or 0)),
                        max(0, int(payload.get("selfScore") or 0)),
                        max(0, int(payload.get("totalScore") or 0)),
                        max(0, int(payload.get("maxScore") or 0)),
                        json.dumps(answers),
                    ),
                )
                row = cursor.fetchone()
                return _serialize_attempt(row)
    except AttemptOwnershipError:
        raise
    except Exception as exc:
        logger.error("Failed to save exam attempt (%s): %s", type(exc).__name__, exc)
        raise DatabaseUnavailableError("Database is temporarily unavailable.") from exc
