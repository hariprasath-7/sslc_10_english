-- Magizh English — initial PostgreSQL schema (Supabase / Vercel Postgres compatible)
-- Apply automatically on first DB use, or run from backend/: python -m app.migrations

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  google_id text unique,
  email text not null unique,
  name text not null,
  avatar_url text,
  role text not null default 'student' check (role in ('student', 'editor', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists units (
  id integer primary key check (id between 1 and 7),
  theme text not null,
  tagline text,
  month text,
  is_published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists unit_sections (
  id uuid primary key default gen_random_uuid(),
  unit_id integer not null references units(id) on delete cascade,
  kind text not null check (kind in ('prose', 'poem', 'supplementary', 'grammar')),
  title text not null,
  author text,
  theme text,
  content jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (unit_id, kind, title)
);

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  unit_id integer references units(id) on delete set null,
  section text not null check (section in ('prose', 'poem', 'supplementary', 'grammar', 'vocabulary', 'writing', 'general')),
  kind text not null check (kind in ('mcq', 'short', 'paragraph', 'writing', 'memoriter')),
  marks integer not null check (marks > 0),
  prompt text not null,
  options jsonb,
  answer jsonb not null,
  explanation text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists questions_unit_section_idx on questions (unit_id, section);

create table if not exists exam_papers (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  duration_minutes integer not null default 180,
  total_marks integer not null default 100,
  blueprint jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists exam_questions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references exam_papers(id) on delete cascade,
  question_id uuid references questions(id) on delete set null,
  part text not null check (part in ('I', 'II', 'III', 'IV')),
  number integer not null,
  marks integer not null,
  prompt text,
  options jsonb,
  answer jsonb,
  source text,
  unique (exam_id, number)
);

create table if not exists exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  exam_id uuid not null references exam_papers(id) on delete cascade,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  auto_score integer not null default 0,
  self_score integer not null default 0,
  total_score integer not null default 0,
  max_score integer not null default 100,
  answers jsonb not null default '[]'::jsonb
);

create index if not exists exam_attempts_user_idx on exam_attempts (user_id, submitted_at desc);

create table if not exists user_progress (
  user_id uuid primary key references users(id) on delete cascade,
  xp integer not null default 0,
  streak integer not null default 0,
  last_active_date date,
  read_units integer[] not null default '{}',
  bookmarks text[] not null default '{}',
  practice jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Backend accesses PostgreSQL directly as the table owner; enabling RLS keeps
-- Supabase's public REST API from exposing these tables with the anon key.
alter table users enable row level security;
alter table units enable row level security;
alter table unit_sections enable row level security;
alter table questions enable row level security;
alter table exam_papers enable row level security;
alter table exam_questions enable row level security;
alter table exam_attempts enable row level security;
alter table user_progress enable row level security;
