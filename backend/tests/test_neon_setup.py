import os
import sys
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from fastapi import HTTPException
from fastapi.security import HTTPAuthorizationCredentials

from app import auth, config, db, main, migrations


class FakeUniqueViolation(Exception):
    pass


FakeUniqueViolation.__name__ = "UniqueViolation"


def _make_fake_connection(cursor_mock: MagicMock) -> MagicMock:
    conn = MagicMock()
    conn.__enter__.return_value = conn
    conn.__exit__.return_value = False
    cursor_cm = MagicMock()
    cursor_cm.__enter__.return_value = cursor_mock
    cursor_cm.__exit__.return_value = False
    conn.cursor.return_value = cursor_cm
    return conn


def _make_settings(**overrides):
    defaults = dict(
        port=4000,
        client_origins=("http://localhost:5173",),
        client_origin_regex=None,
        database_url="postgresql://user:pass@ep-cool.neon.tech/neondb?sslmode=require",
        migration_database_url="postgresql://user:pass@ep-cool-direct.neon.tech/neondb?sslmode=require",
        database_provider="neon",
        google_client_id="client-id.apps.googleusercontent.com",
        jwt_secret="test-secret-key-long-enough-for-hs256-signing",
        jwt_expires_days=7,
    )
    defaults.update(overrides)
    return config.Settings(**defaults)


class ConfigTests(unittest.TestCase):
    def test_env_precedence_and_provider_detection(self):
        env = {
            "DATABASE_URL": "  postgresql://u:p@ep-pooler.us-east-2.aws.neon.tech/db?sslmode=require  ",
            "DATABASE_URL_UNPOOLED": "postgresql://u:p@ep-direct.us-east-2.aws.neon.tech/db?sslmode=require",
            "GOOGLE_CLIENT_ID": "  abc.apps.googleusercontent.com \n",
            "JWT_SECRET": "  super-secret  ",
        }
        with patch.dict(os.environ, env, clear=True):
            loaded = config.load_settings()
        self.assertEqual(loaded.database_provider, "neon")
        self.assertEqual(
            loaded.database_url,
            "postgresql://u:p@ep-pooler.us-east-2.aws.neon.tech/db?sslmode=require",
        )
        self.assertEqual(
            loaded.migration_database_url,
            "postgresql://u:p@ep-direct.us-east-2.aws.neon.tech/db?sslmode=require",
        )
        self.assertEqual(loaded.google_client_id, "abc.apps.googleusercontent.com")
        self.assertEqual(loaded.jwt_secret, "super-secret")

    def test_unconfigured_database_and_generic_postgres(self):
        with patch.dict(os.environ, {}, clear=True):
            loaded = config.load_settings()
        self.assertIsNone(loaded.database_url)
        self.assertIsNone(loaded.migration_database_url)
        self.assertEqual(loaded.database_provider, "not-configured")

        with patch.dict(os.environ, {"POSTGRES_URL": "postgresql://u:p@localhost:5432/app"}, clear=True):
            loaded = config.load_settings()
        self.assertEqual(loaded.database_provider, "postgresql")
        self.assertEqual(loaded.migration_database_url, loaded.database_url)


class MigrationTests(unittest.TestCase):
    def test_schema_sql_parses_all_expected_tables_without_rls(self):
        statements = migrations.load_schema_statements()
        joined = "\n".join(statements).lower()
        for table in (
            "users",
            "units",
            "unit_sections",
            "questions",
            "exam_papers",
            "exam_questions",
            "exam_attempts",
            "user_progress",
        ):
            self.assertIn(f"create table if not exists {table}", joined)
        self.assertNotIn("enable row level security", joined)
        self.assertIn("create index if not exists questions_unit_section_idx", joined)
        self.assertIn("create index if not exists exam_attempts_user_idx", joined)

    def test_ensure_schema_uses_migration_url_and_timeout(self):
        cursor = MagicMock()
        conn = _make_fake_connection(cursor)
        fake_settings = _make_settings()
        migrations._schema_ready = False

        with patch.object(migrations, "settings", fake_settings), patch(
            "psycopg.connect", return_value=conn
        ) as mock_connect:
            applied = migrations.ensure_schema()

        self.assertTrue(applied)
        mock_connect.assert_called_once_with(
            fake_settings.migration_database_url,
            connect_timeout=migrations.MIGRATION_CONNECT_TIMEOUT,
            autocommit=True,
            prepare_threshold=None,
        )
        self.assertEqual(cursor.execute.call_count, len(migrations.load_schema_statements()))

    def test_ensure_schema_returns_false_when_unconfigured(self):
        fake_settings = _make_settings(database_url=None, migration_database_url=None)
        migrations._schema_ready = False
        with patch.object(migrations, "settings", fake_settings):
            self.assertFalse(migrations.ensure_schema())


class DatabaseTests(unittest.TestCase):
    def test_database_status_branches(self):
        with patch.object(db, "settings", _make_settings(database_url=None)):
            self.assertEqual(db.database_status(), "not-configured")

        cursor = MagicMock()
        cursor.fetchone.return_value = (1,)
        conn = _make_fake_connection(cursor)
        with patch.object(db, "settings", _make_settings()), patch(
            "psycopg.connect", return_value=conn
        ) as mock_connect:
            self.assertEqual(db.database_status(), "connected")
        self.assertEqual(mock_connect.call_args.kwargs["connect_timeout"], db.DB_CONNECT_TIMEOUT)
        self.assertIsNone(mock_connect.call_args.kwargs["prepare_threshold"])

        with patch.object(db, "settings", _make_settings()), patch(
            "psycopg.connect", side_effect=RuntimeError("timeout")
        ):
            with self.assertLogs(db.logger, level="WARNING") as cm:
                self.assertEqual(db.database_status(), "unreachable")
        self.assertTrue(any("timeout" in msg for msg in cm.output))

    def test_upsert_returns_none_when_db_not_configured(self):
        with patch.object(db, "settings", _make_settings(database_url=None)):
            self.assertIsNone(db.upsert_google_user("g1", "a@example.com", "A", None))

    def test_upsert_inserts_new_user_normalized_email(self):
        cursor = MagicMock()
        inserted = {
            "id": "uuid-1",
            "email": "student@example.com",
            "name": "Student",
            "avatar_url": "https://img",
            "role": "student",
        }
        cursor.fetchone.side_effect = [None, None, inserted]
        conn = _make_fake_connection(cursor)

        with patch.object(db, "settings", _make_settings()), patch.object(
            db, "ensure_schema", return_value=True
        ), patch("psycopg.connect", return_value=conn):
            row = db.upsert_google_user("g-123", " Student@Example.COM ", "Student", "https://img")

        self.assertEqual(row, inserted)
        insert_params = cursor.execute.call_args_list[2].args[1]
        self.assertEqual(insert_params[1], "student@example.com")

    def test_upsert_updates_existing_google_id(self):
        cursor = MagicMock()
        existing = {"id": "uuid-2", "google_id": "g-2", "email": "old@example.com", "name": "Old", "role": "admin"}
        updated = {"id": "uuid-2", "email": "new@example.com", "name": "New", "avatar_url": None, "role": "admin"}
        cursor.fetchone.side_effect = [existing, updated]
        conn = _make_fake_connection(cursor)

        with patch.object(db, "settings", _make_settings()), patch.object(
            db, "ensure_schema", return_value=True
        ), patch("psycopg.connect", return_value=conn):
            row = db.upsert_google_user("g-2", "new@example.com", "New", None)

        self.assertEqual(row, updated)
        self.assertEqual(cursor.execute.call_count, 2)

    def test_upsert_links_preseeded_email_with_null_google_id(self):
        cursor = MagicMock()
        preseeded = {"id": "uuid-3", "google_id": None, "email": "admin@example.com", "role": "admin"}
        linked = {"id": "uuid-3", "email": "admin@example.com", "name": "Admin", "avatar_url": None, "role": "admin"}
        cursor.fetchone.side_effect = [None, preseeded, linked]
        conn = _make_fake_connection(cursor)

        with patch.object(db, "settings", _make_settings()), patch.object(
            db, "ensure_schema", return_value=True
        ), patch("psycopg.connect", return_value=conn):
            row = db.upsert_google_user("g-admin", "admin@example.com", "Admin", None)

        self.assertEqual(row, linked)
        self.assertEqual(row["role"], "admin")

    def test_upsert_raises_email_conflict_for_other_google_id(self):
        cursor = MagicMock()
        existing = {"id": "uuid-4", "google_id": "g-other", "email": "taken@example.com", "role": "student"}
        cursor.fetchone.side_effect = [None, existing]
        conn = _make_fake_connection(cursor)

        with patch.object(db, "settings", _make_settings()), patch.object(
            db, "ensure_schema", return_value=True
        ), patch("psycopg.connect", return_value=conn):
            with self.assertRaises(db.EmailConflictError):
                db.upsert_google_user("g-new", "taken@example.com", "New", None)

    def test_upsert_maps_unique_violation_to_email_conflict(self):
        with patch.object(db, "settings", _make_settings()), patch.object(
            db, "ensure_schema", return_value=True
        ), patch("psycopg.connect", side_effect=FakeUniqueViolation("duplicate key")):
            with self.assertRaises(db.EmailConflictError):
                db.upsert_google_user("g-1", "dup@example.com", "Dup", None)

    def test_upsert_raises_unavailable_on_db_error(self):
        with patch.object(db, "settings", _make_settings()), patch.object(
            db, "ensure_schema", side_effect=RuntimeError("connection refused")
        ):
            with self.assertLogs(db.logger, level="ERROR"):
                with self.assertRaises(db.DatabaseUnavailableError):
                    db.upsert_google_user("g-1", "a@example.com", "A", None)


class AuthEndpointTests(unittest.TestCase):
    def _google_payload(self):
        return {
            "sub": "google-sub-123",
            "email": "student@example.com",
            "email_verified": True,
            "name": "SSLC Student",
            "picture": "https://example.com/p.png",
        }

    def test_google_auth_returns_503_when_db_unavailable(self):
        fake_settings = _make_settings()
        with patch.object(main, "settings", fake_settings), patch.object(
            auth, "settings", fake_settings
        ), patch(
            "google.oauth2.id_token.verify_oauth2_token", return_value=self._google_payload()
        ), patch.object(
            main, "upsert_google_user", side_effect=db.DatabaseUnavailableError("down")
        ):
            with self.assertRaises(HTTPException) as ctx:
                main.google_auth(main.GoogleAuthRequest(idToken="x" * 20))
        self.assertEqual(ctx.exception.status_code, 503)

    def test_google_auth_returns_409_on_email_conflict(self):
        fake_settings = _make_settings()
        with patch.object(main, "settings", fake_settings), patch.object(
            auth, "settings", fake_settings
        ), patch(
            "google.oauth2.id_token.verify_oauth2_token", return_value=self._google_payload()
        ), patch.object(
            main, "upsert_google_user", side_effect=db.EmailConflictError("conflict")
        ):
            with self.assertRaises(HTTPException) as ctx:
                main.google_auth(main.GoogleAuthRequest(idToken="x" * 20))
        self.assertEqual(ctx.exception.status_code, 409)

    def test_google_auth_success_and_stateless_auth_me(self):
        fake_settings = _make_settings()
        stored = {
            "id": "uuid-99",
            "email": "student@example.com",
            "name": "SSLC Student",
            "avatar_url": "https://example.com/p.png",
            "role": "student",
        }
        with patch.object(main, "settings", fake_settings), patch.object(
            auth, "settings", fake_settings
        ), patch(
            "google.oauth2.id_token.verify_oauth2_token", return_value=self._google_payload()
        ), patch.object(main, "upsert_google_user", return_value=stored):
            result = main.google_auth(main.GoogleAuthRequest(idToken="x" * 20))

        self.assertEqual(result["user"]["id"], "uuid-99")
        self.assertEqual(result["tokenType"], "bearer")

        with patch.object(main, "settings", fake_settings), patch.object(
            auth, "settings", fake_settings
        ):
            authed_user = main.require_authenticated_user(
                HTTPAuthorizationCredentials(scheme="Bearer", credentials=result["token"])
            )
            me = main.auth_me(user=authed_user)
        self.assertEqual(me["user"]["id"], "uuid-99")
        self.assertEqual(me["user"]["email"], "student@example.com")

    def test_google_auth_token_only_when_db_not_configured(self):
        fake_settings = _make_settings(database_url=None, migration_database_url=None, database_provider="not-configured")
        with patch.object(main, "settings", fake_settings), patch.object(
            auth, "settings", fake_settings
        ), patch(
            "google.oauth2.id_token.verify_oauth2_token", return_value=self._google_payload()
        ) as mock_verify, patch.object(main, "upsert_google_user", return_value=None):
            result = main.google_auth(main.GoogleAuthRequest(idToken="x" * 20))

        self.assertEqual(result["user"]["id"], "google:google-sub-123")
        self.assertEqual(mock_verify.call_args.kwargs.get("clock_skew_in_seconds"), 10)

    def test_google_auth_returns_401_on_invalid_token(self):
        fake_settings = _make_settings()
        with patch.object(main, "settings", fake_settings), patch(
            "google.oauth2.id_token.verify_oauth2_token", side_effect=ValueError("Wrong recipient")
        ):
            with self.assertLogs(main.logger, level="WARNING"):
                with self.assertRaises(HTTPException) as ctx:
                    main.google_auth(main.GoogleAuthRequest(idToken="x" * 20))
        self.assertEqual(ctx.exception.status_code, 401)

    def test_google_auth_returns_503_on_transport_error(self):
        from google.auth import exceptions as google_exceptions

        fake_settings = _make_settings()
        with patch.object(main, "settings", fake_settings), patch(
            "google.oauth2.id_token.verify_oauth2_token",
            side_effect=google_exceptions.TransportError("certs unreachable"),
        ):
            with self.assertLogs(main.logger, level="ERROR"):
                with self.assertRaises(HTTPException) as ctx:
                    main.google_auth(main.GoogleAuthRequest(idToken="x" * 20))
        self.assertEqual(ctx.exception.status_code, 503)

    def test_google_auth_returns_503_on_missing_requests_import(self):
        fake_settings = _make_settings()
        real_import = __import__

        def fake_import(name, *args, **kwargs):
            if name == "google.auth.transport":
                raise ImportError("No module named 'requests'")
            return real_import(name, *args, **kwargs)

        with patch.object(main, "settings", fake_settings), patch("builtins.__import__", side_effect=fake_import):
            with self.assertLogs(main.logger, level="ERROR"):
                with self.assertRaises(HTTPException) as ctx:
                    main.google_auth(main.GoogleAuthRequest(idToken="x" * 20))
        self.assertEqual(ctx.exception.status_code, 503)

    def test_packaging_declares_google_auth_requests_extra(self):
        req_text = (BACKEND_DIR / "requirements.txt").read_text(encoding="utf-8")
        pyproject_text = (BACKEND_DIR / "pyproject.toml").read_text(encoding="utf-8")
        self.assertIn("google-auth[requests]", req_text)
        self.assertIn("google-auth[requests]", pyproject_text)


class ProgressEndpointTests(unittest.TestCase):
    def _auth_user(self, uid="11111111-1111-1111-1111-111111111111"):
        return {
            "id": uid,
            "googleId": "g-1",
            "email": "student@example.com",
            "name": "Student",
            "role": "student",
            "authProvider": "google",
        }

    def test_require_auth_rejects_missing_token(self):
        fake_settings = _make_settings()
        with patch.object(main, "settings", fake_settings):
            with self.assertRaises(HTTPException) as ctx:
                main.require_authenticated_user(None)
        self.assertEqual(ctx.exception.status_code, 401)

    def test_read_and_save_progress_endpoints(self):
        fake_settings = _make_settings()
        sample = {
            "xp": 120,
            "streak": 4,
            "lastActiveDate": "2026-12-30",
            "practice": {"u1-q1": {"correct": True, "at": "2026-12-30T00:00:00Z"}},
            "bookmarks": ["u1-q1"],
            "hardIds": ["memoriter-u1"],
            "masteredIds": ["memoriter-u3"],
            "readUnits": [1, 3],
            "examAttempts": [],
            "lastVisited": None,
            "updatedAt": "2026-12-30T00:00:00Z",
        }
        with patch.object(main, "settings", fake_settings), patch.object(
            main, "get_user_progress", return_value=sample
        ):
            res = main.read_progress(user=self._auth_user())
        self.assertEqual(res["progress"]["xp"], 120)
        self.assertEqual(res["progress"]["hardIds"], ["memoriter-u1"])

        payload = main.ProgressPayload(
            xp=120,
            streak=4,
            lastActiveDate="2026-12-30",
            hardIds=["memoriter-u1"],
            masteredIds=["memoriter-u3"],
            readUnits=[1, 3],
        )
        with patch.object(main, "settings", fake_settings), patch.object(
            main, "upsert_user_progress", return_value=sample
        ) as mock_save:
            res = main.save_progress(payload, user=self._auth_user())
        self.assertEqual(res["progress"]["masteredIds"], ["memoriter-u3"])
        mock_save.assert_called_once()

    def test_progress_returns_503_when_db_unconfigured_or_down(self):
        with patch.object(main, "settings", _make_settings(database_url=None)):
            with self.assertRaises(HTTPException) as ctx:
                main.read_progress(user=self._auth_user())
        self.assertEqual(ctx.exception.status_code, 503)

        with patch.object(main, "settings", _make_settings()), patch.object(
            main, "get_user_progress", side_effect=db.DatabaseUnavailableError("down")
        ):
            with self.assertRaises(HTTPException) as ctx:
                main.read_progress(user=self._auth_user())
        self.assertEqual(ctx.exception.status_code, 503)

    def test_save_exam_attempt_ownership_and_success(self):
        fake_settings = _make_settings()
        payload = main.ExamAttemptPayload(
            id="attempt-123",
            examId="model-1",
            examTitle="Model Paper 1",
            startedAt="2026-12-30T00:00:00Z",
            submittedAt="2026-12-30T01:00:00Z",
            autoScore=12,
            selfScore=30,
            totalScore=42,
            maxScore=100,
        )
        with patch.object(main, "settings", fake_settings), patch.object(
            main, "upsert_exam_attempt", side_effect=db.AttemptOwnershipError("forbidden")
        ):
            with self.assertRaises(HTTPException) as ctx:
                main.save_exam_attempt(payload, user=self._auth_user())
        self.assertEqual(ctx.exception.status_code, 403)

        with patch.object(main, "settings", fake_settings), patch.object(
            main, "upsert_exam_attempt", return_value=payload.model_dump()
        ):
            res = main.save_exam_attempt(payload, user=self._auth_user())
        self.assertEqual(res["attempt"]["id"], "attempt-123")

    def test_schema_sql_includes_progress_and_attempt_columns(self):
        joined = "\n".join(migrations.load_schema_statements()).lower()
        for snippet in (
            "hard_ids",
            "mastered_ids",
            "last_visited",
            "client_attempt_id",
            "exam_slug",
            "exam_title",
            "exam_attempts_client_id_idx",
        ):
            self.assertIn(snippet, joined)


if __name__ == "__main__":
    unittest.main()
