import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Flame,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_QUESTIONS, UNITS } from '../data/units';
import { GRAMMAR_MCQS, ONE_MARKS, SPOT_ERRORS, STUDY_ANTONYMS, STUDY_SYNONYMS, WRITING_TASKS } from '../data/practice';
import { useProgress } from '../store/ProgressContext';
import { Badge, Modal, PageHeader, ProgressBar, StatCard } from '../components/ui';
import { cn, formatDate } from '../lib/utils';

interface CategoryStat {
  key: string;
  label: string;
  prefix: string;
  total: number;
  icon: React.ReactNode;
}

const CATEGORY_STATS: CategoryStat[] = [
  { key: 'unit', label: 'Unit Q&A', prefix: 'u', total: ALL_QUESTIONS.length, icon: <BookOpen size={16} /> },
  { key: 'one', label: 'One-Marks', prefix: 'om-', total: ONE_MARKS.length, icon: <Zap size={16} /> },
  { key: 'syn', label: 'Synonyms', prefix: 'syn-', total: STUDY_SYNONYMS.length, icon: <RefreshCw size={16} /> },
  { key: 'ant', label: 'Antonyms', prefix: 'ant-', total: STUDY_ANTONYMS.length, icon: <RefreshCw size={16} /> },
  { key: 'grammar', label: 'Grammar', prefix: 'gr-', total: GRAMMAR_MCQS.length, icon: <CheckCircle2 size={16} /> },
  { key: 'errors', label: 'Spot the Errors', prefix: 'se-', total: SPOT_ERRORS.length, icon: <Target size={16} /> },
  { key: 'writing', label: 'Writing tasks', prefix: 'w-', total: WRITING_TASKS.length, icon: <Sparkles size={16} /> },
  { key: 'memoriter', label: 'Memoriter poems', prefix: 'memoriter-', total: 4, icon: <TrendingUp size={16} /> },
];

export function ProgressPage() {
  const { progress, accuracy, practicedCount, resetProgress } = useProgress();
  const [resetOpen, setResetOpen] = useState(false);

  const practiceIds = Object.keys(progress.practice);
  const correctIds = practiceIds.filter((id) => progress.practice[id]?.correct);

  const categoryData = useMemo(
    () =>
      CATEGORY_STATS.map((category) => {
        const ids = practiceIds.filter((id) => id.startsWith(category.prefix));
        const correct = ids.filter((id) => progress.practice[id]?.correct).length;
        return { ...category, attempted: ids.length, mastered: correct };
      }),
    [practiceIds, progress.practice],
  );

  const recent = useMemo(
    () =>
      practiceIds
        .map((id) => ({ id, ...progress.practice[id] }))
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
        .slice(0, 8)
        .map((item) => {
          const question = ALL_QUESTIONS.find((q) => q.id === item.id);
          let label = question?.q;
          if (!label) {
            if (item.id.startsWith('om-')) label = ONE_MARKS.find((m) => m.id === item.id)?.prompt;
            else if (item.id.startsWith('gr-')) label = GRAMMAR_MCQS.find((m) => m.id === item.id)?.prompt;
            else if (item.id.startsWith('se-')) label = SPOT_ERRORS.find((m) => m.id === item.id)?.prompt;
            else if (item.id.startsWith('syn-')) label = `Synonym practice · ${item.id.split('-').slice(2).join('-') || 'word'}`;
            else if (item.id.startsWith('ant-')) label = `Antonym practice · ${item.id.split('-').slice(2).join('-') || 'word'}`;
            else if (item.id.startsWith('memoriter-')) label = `Memoriter poem · Unit ${item.id.split('-')[1]}`;
            else if (item.id.startsWith('w-')) label = WRITING_TASKS.find((t) => t.id === item.id)?.title ?? 'Writing task';
            else label = 'Practice question';
          }
          return { ...item, label: label ?? 'Practice question' };
        }),
    [practiceIds, progress.practice],
  );

  const attempts = progress.examAttempts.filter((attempt) => attempt.submittedAt);
  const totalQuestionsAvailable = ALL_QUESTIONS.length + ONE_MARKS.length + STUDY_SYNONYMS.length + STUDY_ANTONYMS.length + GRAMMAR_MCQS.length + SPOT_ERRORS.length + WRITING_TASKS.length + 4;

  return (
    <div>
      <PageHeader
        eyebrow="Analytics"
        title="My Progress"
        description="A clear picture of what you have learnt, where you are strong and what needs another revision."
        actions={
          <button className="btn-ghost px-3.5 py-2 text-xs" onClick={() => setResetOpen(true)}>
            <RotateCcw size={14} /> Reset progress
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard icon={<Trophy size={19} />} label="Total XP" value={progress.xp} hint="Earn XP for every practice" />
        <StatCard icon={<BookOpen size={19} />} label="Questions practised" value={practicedCount} hint={`${correctIds.length} marked as learnt`} />
        <StatCard icon={<TrendingUp size={19} />} label="Accuracy" value={`${accuracy}%`} hint="Correct out of attempted" />
        <StatCard icon={<Flame size={19} />} label="Day streak" value={progress.streak} hint={progress.lastActiveDate ? `Last active ${formatDate(progress.lastActiveDate)}` : 'Start today'} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="eyebrow">Syllabus coverage</p>
              <h2 className="mt-1 font-display text-xl font-bold text-ink">Unit-wise progress</h2>
            </div>
            <BarChart3 size={20} className="text-accent-strong" />
          </div>
          <div className="space-y-4">
            {UNITS.map((unit) => {
              const total = ALL_QUESTIONS.filter((q) => q.unit === unit.id).length;
              const mastered = correctIds.filter((id) => id.startsWith(`u${unit.id}-`)).length;
              const read = progress.readUnits.includes(unit.id);
              const value = Math.round((read ? 25 : 0) + (total ? (mastered / total) * 75 : 0));
              return (
                <div key={unit.id}>
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold text-white" style={{ backgroundColor: unit.accent }}>{unit.id}</span>
                      <span className="text-sm font-semibold text-ink">{unit.theme}</span>
                      {read && <Badge tone="success"><CheckCircle2 size={10} /> Read</Badge>}
                    </div>
                    <span className="text-xs text-muted">{mastered}/{total} answers · {value}%</span>
                  </div>
                  <ProgressBar value={value} tone={value >= 75 ? 'success' : 'accent'} />
                </div>
              );
            })}
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-4">
            <p className="eyebrow">Skill breakdown</p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink">Practice by category</h2>
            <p className="mt-1 text-xs text-muted">{correctIds.length} mastered out of {totalQuestionsAvailable} available items</p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {categoryData.map((category) => (
              <div key={category.key} className="rounded-xl border border-line bg-surface-2 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                    <span className="text-accent-strong">{category.icon}</span>
                    {category.label}
                  </span>
                  <span className="text-[11px] font-semibold text-muted">{category.mastered}/{category.total}</span>
                </div>
                <ProgressBar value={category.total ? (category.mastered / category.total) * 100 : 0} className="mt-2.5 h-1.5" tone={category.mastered >= category.total * 0.7 ? 'success' : 'accent'} />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent-strong"><Sparkles size={16} /></span>
            <div>
              <p className="eyebrow">Latest first</p>
              <h2 className="font-display text-xl font-bold text-ink">Recent practice</h2>
            </div>
          </div>
          {recent.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">
              Nothing yet. Open any practice hub and mark a question to see your activity here.
            </p>
          ) : (
            <div className="space-y-2">
              {recent.map((item) => (
                <div key={`${item.id}-${item.at}`} className="flex items-start gap-2.5 rounded-xl border border-line bg-surface-2 px-3.5 py-2.5">
                  <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full', item.correct ? 'bg-success-soft text-success' : 'bg-warning-soft text-warning')}>
                    {item.correct ? <CheckCircle2 size={12} /> : <RotateCcw size={11} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[13px] leading-5 text-body/90">{item.label}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{formatDate(item.at)} · {item.correct ? 'Marked as learnt' : 'Needs practice'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent-strong"><ClipboardList size={16} /></span>
            <div>
              <p className="eyebrow">Mock exam history</p>
              <h2 className="font-display text-xl font-bold text-ink">Your attempts</h2>
            </div>
          </div>
          {attempts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line p-6 text-center">
              <p className="text-sm text-muted">You have not attempted a mock exam yet.</p>
              <Link to="/exam" className="btn-primary mt-4 px-3.5 py-2 text-xs">Take your first mock</Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {attempts.map((attempt) => (
                <Link key={attempt.id} to={`/exam/result/${attempt.id}`} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-2 p-3.5 transition hover:border-accent">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{attempt.examTitle}</p>
                    <p className="text-[11px] text-muted">{formatDate(attempt.submittedAt)}</p>
                  </div>
                  <span className="font-display text-lg font-bold text-ink">{Math.min(attempt.totalScore, attempt.maxScore)}<span className="text-xs font-medium text-muted">/{attempt.maxScore}</span></span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Reset all progress?">
        <p className="text-sm leading-6 text-muted">
          This will clear your XP, streak, practice history, bookmarks, read units and mock exam attempts on this device. This cannot be undone.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button className="btn-ghost" onClick={() => setResetOpen(false)}>Cancel</button>
          <button
            className="btn bg-danger text-white hover:bg-[#9e4737]"
            onClick={() => {
              resetProgress();
              setResetOpen(false);
            }}
          >
            Reset everything
          </button>
        </div>
      </Modal>
    </div>
  );
}
