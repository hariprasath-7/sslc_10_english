# Magizh English — SSLC 2027

A free exam-preparation app for Tamil Nadu State Board Class 10 English (SSLC 2027 batch). The repository is split into two independent packages:

```text
frontend/   standalone React + Vite app
backend/    standalone Python FastAPI API (Supabase/PostgreSQL schema included)
Logo/       source logo assets
PYQ/        previous-year question paper PDFs (scanned)
Study_Material/  TN Class 10 English textbook PDF
```

## Frontend

The frontend can be developed, built and deployed on its own.

### What is included

- **Dashboard** — countdown, overall progress, unit-wise progress, exam blueprint and quick links.
- **7 units** — prose, poem, supplementary reader and grammar for every unit:
  - His First Flight · Life · The Tempest
  - The Night the Ghost Got In · The Grumble Family · Zigzag
  - Empowered Women Navigating the World · I Am Every Woman · The Story of Mulan
  - The Attic · The Ant and the Cricket · The Aged Mother
  - Tech Bloomers · The Secret of the Machines · A Day in 2889 of an American Journalist
  - The Last Lesson · No Men Are Foreign · The Little Hero of Holland
  - The Dying Detective · The House on Elm Street · A Dilemma
- **Unit notes** — author/poet information, summaries, characters, key points, glossary, poetic devices and question banks with model answers.
- **Practice hubs** — one-marks, grammar MCQs, spot the errors, synonyms, antonyms, prose/poem/supplementary Q&A, memoriter poems and writing tasks.
- **Mock exams** — three full 100-mark, 47-question, 3-hour model papers with timer, question palette, auto-saved draft, MCQ auto-scoring, model answers and self-evaluation.
- **Progress** — XP, streak, accuracy, unit coverage, practice breakdown, mock exam history and bookmarks.
- **Auth & admin preview** — demo Google/guest sign-in and an Admin Studio preview (local-only in V1).

### Run

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api` to `http://localhost:4000`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Run TypeScript checks |

## Backend

The backend is an independent **FastAPI** (Python) API that can run with or without a database. PostgreSQL support is wired through `psycopg` and a ready schema is in `backend/db/schema.sql`.

### Run

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload --port 4000
```

The API starts on `http://localhost:4000`. Interactive API docs are at `http://localhost:4000/docs`.

| Endpoint | Purpose |
| --- | --- |
| `GET /api/health` | Service and database status |
| `GET /api/meta` | App metadata and exam blueprint |
| `GET /api/units` | Unit catalogue |
| `GET /api/units/{unit_id}` | One unit |
| `POST /api/auth/google` | Verify a Google ID token (requires `GOOGLE_CLIENT_ID`) |

### Google OAuth setup

The app uses **Google Identity Services** on the frontend and verifies the Google ID token on the FastAPI backend. The backend then issues its own JWT session token.

1. Open Google Cloud Console → **APIs & Services → Credentials → Create credentials → OAuth client ID → Web application**.
2. Add **Authorized JavaScript origins**:
   - `http://localhost:5173`
   - `https://sslc-10-english.vercel.app`
3. No redirect URI is required for this ID-token flow.
4. Set the same client ID in both packages:
   - `backend/.env`: `GOOGLE_CLIENT_ID=...` and `JWT_SECRET=...`
   - `frontend/.env.local`: `VITE_GOOGLE_CLIENT_ID=...`
5. Generate a session secret with:
   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(48))"
   ```
6. For the deployed frontend, production builds default to `https://sslc-10-english-wwhw.vercel.app` as the API base. Set `VITE_API_URL` only to override it. `VITE_GOOGLE_CLIENT_ID` must be set in the Vercel frontend project and the app must be redeployed after changing it.

If `VITE_GOOGLE_CLIENT_ID` is not set, the login page falls back to local demo/guest mode. If `DATABASE_URL` is configured, verified Google users are upserted into the `users` table; otherwise the session uses the Google identity directly.

| Auth endpoint | Purpose |
| --- | --- |
| `POST /api/auth/google` | Verify Google ID token, upsert user, return app JWT |
| `GET /api/auth/me` | Validate `Authorization: Bearer <token>` and return the session user |

### CORS

The backend allows these origins by default:

- `http://localhost:5173` and `http://127.0.0.1:5173` (Vite dev)
- `http://localhost:4173` (Vite preview)
- `https://sslc-10-english.vercel.app` (production frontend)
- Preview URLs matching `https://sslc-10-english*-hariprasath-7s-projects.vercel.app`

Add extra comma-separated origins with `CLIENT_ORIGIN`, or override the preview-origin pattern with `CLIENT_ORIGIN_REGEX`.

### Database — Supabase via Vercel

The backend is ready for the **Supabase integration in Vercel**:

1. Open the backend Vercel project (`sslc-10-english-wwhw`) → **Storage / Integrations → Supabase** → connect or create a Supabase project.
2. Vercel injects environment variables automatically; the backend reads the connection string in this order: `DATABASE_URL` → `POSTGRES_URL` → `POSTGRES_URL_NON_POOLING` → `SUPABASE_DB_URL` (so the pooled `POSTGRES_URL` from the integration works with no code changes).
3. Redeploy the backend after the integration is connected.
4. The schema is created automatically on first database use (`users`, content tables, `exam_attempts`, `user_progress`, indexes and RLS). To apply it manually:
   ```bash
   # local backend/.env: DATABASE_URL=<Supabase pooled connection string>
   python -m app.migrations
   ```
5. Check `GET /api/health` — it should report `"database": "connected"` and `"databaseProvider": "supabase"`.

Row Level Security is enabled on all tables so Supabase's public REST API does not expose them with an anon key. The FastAPI backend accesses PostgreSQL directly through the connection string. If no database is configured, auth still works with JWT-only identities and content remains local.

## Deploying on Vercel

Deploy the two packages as two separate Vercel projects from this repository:

| Setting | Frontend project | Backend project |
| --- | --- | --- |
| Root Directory | `frontend` | `backend` |
| Framework Preset | Vite | FastAPI (auto-detected) |
| Build Command | `npm run build` | leave default (Vercel installs `requirements.txt`) |
| Output Directory | `dist` | leave default |

- **Frontend** includes `frontend/vercel.json` so client-side routes fall back to `index.html`.
- **Backend** is deployed through Vercel's FastAPI preset: Vercel loads the `app` instance from `backend/app/main.py`, installs `requirements.txt`, and uses the Python version in `backend/.python-version`. No `vercel.json`, `api/` function, or build command is needed. If an existing Vercel project shows 500 errors, make sure its Root Directory is `backend` and its Framework Preset is **FastAPI**, then redeploy.
- Set these Backend environment variables in Vercel:
  - `POSTGRES_URL` — injected automatically by the Vercel Supabase integration (optional `DATABASE_URL` override)
  - `GOOGLE_CLIENT_ID` — Google OAuth client ID
  - `JWT_SECRET` — random secret for app session tokens
  - `CLIENT_ORIGIN` — optional extra allowed frontend origins
- Set these Frontend environment variables in Vercel:
  - `VITE_GOOGLE_CLIENT_ID` — same Google OAuth client ID
  - `VITE_API_URL` — optional; production defaults to `https://sslc-10-english-wwhw.vercel.app`
- `PORT` is only used for local development and does not need to be set on Vercel.

## Content and exam blueprint

- Content is curated from the TN SCERT Class 10 English textbook (`Study_Material/10th_English_Text.pdf`).
- Mock papers follow the 2025–26 SSLC English pattern: Part I 14 × 1, Part II any 10 of 14 × 2, Part III any 10 of 17 × 5, Part IV 2 × 8. The blueprint is data-driven in `frontend/src/data/exam.ts` so it can be updated when the official 2027 blueprint is published.
- Previous-year papers are in `PYQ/` (2022, 2023, 2024 with answer key, 2025). They are scanned PDFs and still need transcription/review before being added as practice sets.

## Next phase

- Persist progress, bookmarks and exam attempts to Supabase for signed-in users
- Connect the frontend content pages to database-backed API data
- Server-backed admin CMS with review queue and PDF import jobs
- Digitised PYQ practice sets and official 2027 blueprint
- Tamil explanations / glossary support
