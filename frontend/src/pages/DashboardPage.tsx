import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bookmark,
  Brain,
  CheckCircle2,
  ClipboardList,
  Clock,
  Flame,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useAuth } from '../store/AuthContext';
import { useProgress } from '../store/ProgressContext';
import { ALL_QUESTIONS, UNITS } from '../data/units';
import { EXAM_BLUEPRINT_NOTE } from '../data/practice';
import { Badge, ProgressBar, StatCard } from '../components/ui';
import { daysUntil, percent } from '../lib/utils';

const QUICK_LINKS = [
  { to: '/practice/one-marks', label: 'One-Marks', icon: <Zap size={15} /> },
  { to: '/practice/synonyms', label: 'Synonyms', icon: <RefreshCw size={15} /> },
  { to: '/practice/antonyms', label: 'Antonyms', icon: <RefreshCw size={15} /> },
  { to: '/practice/grammar', label: 'Grammar', icon: <CheckCircle2 size={15} /> },
  { to: '/practice/spot-errors', label: 'Spot the Errors', icon: <Target size={15} /> },
  { to: '/practice/memoriter', label: 'Memoriter', icon: <Brain size={15} /> },
];

const BLUEPRINT_PARTS = [
  { part: 'I', desc: '14 one-mark MCQs', marks: 14, tone: 'bg-accent-soft text-accent-strong' },
  { part: 'II', desc: 'Answer 10 of 14 · 2 marks each', marks: 20, tone: 'bg-success-soft text-success' },
  { part: 'III', desc: 'Answer 10 of 17 · 5 marks each', marks: 50, tone: 'bg-warning-soft text-warning' },
  { part: 'IV', desc: 'Hints + unseen comprehension', marks: 16, tone: 'bg-danger-soft text-danger' },
];

export function DashboardPage() {
  const { user } = useAuth();
  const { progress, accuracy, practicedCount } = useProgress();

  const examDate = '2027-03-23T00:00:00';
  const countdown = daysUntil(examDate);
  const hallTicket = user?.name?.split(' ')[0] ?? 'Student';

  const correctIds = Object.keys(progress.practice).filter((id) => progress.practice[id]?.correct);
  const strongestUnit = (() => {
    let best = { unit: 1, count: -1 };
    UNITS.forEach((unit) => {
      const count = correctIds.filter((id) => id.startsWith(`u${unit.id}-`)).length;
      if (count > best.count) best = { unit: unit.id, count };
    });
    return best;
  })();

  const lastVisited = progress.lastVisited ?? { label: 'Start Unit 1 — His First Flight', path: '/units/1', at: '' };
  const submittedAttempts = progress.examAttempts.filter((attempt) => attempt.submittedAt);
  const latestAttempt = submittedAttempts[0];
  const bestExam = submittedAttempts.reduce((best, attempt) => Math.max(best, attempt.totalScore), 0);

  const completion = UNITS.reduce((sum, unit) => {
    const total = ALL_QUESTIONS.filter((q) => q.unit === unit.id).length;
    const mastered = correctIds.filter((id) => id.startsWith(`u${unit.id}-`)).length;
    const read = progress.readUnits.includes(unit.id) ? 1 : 0;
    return sum + Math.round(((read * 0.25 + (total ? mastered / total : 0) * 0.75) * 100 + 0.0001));
  }, 0) / UNITS.length;

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="animate-fade-up card relative overflow-hidden p-5 sm:p-7">
        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/20 blur-2xl" />
        <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-accent-soft/70 blur-2xl" />
        <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Welcome back, {hallTicket}</p>
            <h1 className="mt-2 max-w-xl font-display text-[28px] font-bold leading-tight text-ink sm:text-[34px]">
              Your SSLC English preparation, <span className="text-accent-strong">sorted.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-[15px]">
              Learn each unit, drill the question banks and test yourself with full mock exams. Every session counts — pick up where you left off.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link to={lastVisited.path} className="btn-primary">
                <BookOpen size={16} />
                {progress.lastVisited ? 'Continue learning' : 'Start Unit 1'}
                <ArrowRight size={16} />
              </Link>
              <Link to="/exam" className="btn-ghost">
                <ClipboardList size={16} /> Take a mock exam
              </Link>
            </div>
            {progress.lastVisited && (
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                <Clock size={13} /> Last visited: {progress.lastVisited.label}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-line bg-surface-2/80 p-4 backdrop-blur sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">SSLC 2027 countdown</p>
              <Badge tone="accent">Target</Badge>
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-ink">
              {countdown} <span className="text-base font-medium text-muted">days to go</span>
            </p>
            <p className="mt-1 text-xs text-muted">Exam period: March 2027 (dates as per official timetable)</p>
            <div className="mt-4">
              <div className="mb-1.5 flex justify-between text-xs text-muted">
                <span>Overall syllabus progress</span>
                <span className="font-semibold text-ink">{Math.round(completion)}%</span>
              </div>
              <ProgressBar value={completion} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard icon={<BookOpen size={19} />} label="Questions practised" value={practicedCount} hint={`${correctIds.length} marked as learnt`} />
        <StatCard icon={<TrendingUp size={19} />} label="Accuracy" value={`${accuracy}%`} hint={practicedCount ? 'Across all practice modes' : 'Start practising to see this'} />
        <StatCard icon={<Flame size={19} />} label="Day streak" value={progress.streak} hint={progress.streak ? 'Keep the momentum going' : 'Practise today to begin'} />
        <StatCard icon={<ClipboardList size={19} />} label="Best mock score" value={bestExam ? `${bestExam}/100` : '—'} hint={submittedAttempts.length ? `${submittedAttempts.length} attempt(s)` : 'No attempts yet'} />
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
        <section className="space-y-5">
          <div className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Continue where you left off</p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">
                  {lastVisited.label}
                </h2>
              </div>
              <Link to={lastVisited.path} className="btn-soft shrink-0 px-3.5 py-2 text-xs">
                Resume <ArrowRight size={14} />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_LINKS.map((link) => (
                <Link key={link.to} to={link.to} className="chip transition hover:border-accent hover:bg-accent-soft">
                  {link.icon}
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="eyebrow">Your 7 units</p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">Unit-wise progress</h2>
              </div>
              <Link to="/units" className="text-xs font-semibold text-accent-strong hover:underline">
                View all units
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {UNITS.map((unit) => {
                const total = ALL_QUESTIONS.filter((q) => q.unit === unit.id).length;
                const mastered = correctIds.filter((id) => id.startsWith(`u${unit.id}-`)).length;
                const read = progress.readUnits.includes(unit.id);
                const value = Math.round((read ? 25 : 0) + (total ? (mastered / total) * 75 : 0));
                return (
                  <Link
                    key={unit.id}
                    to={`/units/${unit.id}`}
                    className="group rounded-2xl border border-line bg-surface-2 p-4 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-card"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
                        style={{ backgroundColor: unit.accent }}
                      >
                        {unit.id}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-semibold text-ink">{unit.theme}</p>
                          {read && <CheckCircle2 size={15} className="shrink-0 text-success" />}
                        </div>
                        <p className="truncate text-xs text-muted">{unit.prose.title}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <ProgressBar value={value} className="h-1.5 flex-1" />
                      <span className="w-9 text-right text-[11px] font-semibold text-muted">{value}%</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="eyebrow">Exam pattern</p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">Know the paper</h2>
              </div>
              <Target size={20} className="text-accent-strong" />
            </div>
            <div className="space-y-2.5">
              {BLUEPRINT_PARTS.map((part) => (
                <div key={part.part} className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-3 py-2.5">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${part.tone}`}>{part.part}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-ink">Part {part.part}</p>
                    <p className="truncate text-[11px] text-muted">{part.desc}</p>
                  </div>
                  <span className="font-display text-sm font-bold text-ink">{part.marks}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-xl bg-accent-soft/60 px-3 py-2.5 text-[11px] leading-5 text-muted">{EXAM_BLUEPRINT_NOTE}</p>
          </div>

          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">Smart start</p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">Today&apos;s focus</h2>
              </div>
              <Sparkles size={20} className="text-accent-strong" />
            </div>
            <div className="mt-4 space-y-3">
              <Link to={`/units/${strongestUnit.unit}?tab=prose`} className="flex items-center gap-3 rounded-xl bg-accent-soft/60 p-3 transition hover:bg-accent-soft">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-accent-strong"><BookOpen size={17} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">
                    {strongestUnit.count > 0 ? `Revise Unit ${strongestUnit.unit}` : 'Begin Unit 1'}
                  </p>
                  <p className="text-xs text-muted">
                    {strongestUnit.count > 0 ? `${strongestUnit.count} answer(s) already learnt` : 'His First Flight · Life · The Tempest'}
                  </p>
                </div>
                <ArrowRight size={15} className="text-muted" />
              </Link>
              <Link to="/practice/one-marks" className="flex items-center gap-3 rounded-xl border border-line p-3 transition hover:border-accent hover:bg-surface">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent-strong"><Zap size={17} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">Quick 10: One-Marks</p>
                  <p className="text-xs text-muted">Warm up with 10 rapid MCQs</p>
                </div>
                <ArrowRight size={15} className="text-muted" />
              </Link>
              <Link to="/exam" className="flex items-center gap-3 rounded-xl border border-line p-3 transition hover:border-accent hover:bg-surface">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent-strong"><ClipboardList size={17} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{latestAttempt ? `Last mock: ${latestAttempt.totalScore}/100` : 'Try a full mock exam'}</p>
                  <p className="text-xs text-muted">{latestAttempt ? latestAttempt.examTitle : '100 marks · 3 hours · answer key included'}</p>
                </div>
                <ArrowRight size={15} className="text-muted" />
              </Link>
            </div>
          </div>

          <div className="card overflow-hidden bg-ink p-5 text-surface-2 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Remember</p>
                <p className="mt-2 font-display text-lg font-semibold leading-snug">
                  “The journey will be joy.”
                </p>
                <p className="mt-1 text-xs text-surface-2/60">— Henry Van Dyke, Life (Unit 1)</p>
              </div>
              <BarChart3 size={22} className="text-accent" />
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-surface-2/70">
              <Bookmark size={14} /> {progress.bookmarks.length} bookmarked answer(s)
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
