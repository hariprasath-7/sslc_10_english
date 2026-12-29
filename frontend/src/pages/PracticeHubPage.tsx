import { useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  FilePenLine,
  FileText,
  Flame,
  GraduationCap,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS, MEMORITER_POEMS, UNITS } from '../data/units';
import { GRAMMAR_MCQS, ONE_MARKS, SPOT_ERRORS, STUDY_ANTONYMS, STUDY_SYNONYMS, WRITING_TASKS, getAntonymMcqs, getSynonymMcqs } from '../data/practice';
import type { McqItem } from '../lib/types';
import { useProgress } from '../store/ProgressContext';
import { QuestionCard } from '../components/QuestionCard';
import { Badge, EmptyState, PageHeader, ProgressBar, Tabs } from '../components/ui';
import { cn, shuffle } from '../lib/utils';

type HubKey =
  | 'synonyms'
  | 'antonyms'
  | 'one-marks'
  | 'grammar'
  | 'spot-errors'
  | 'prose'
  | 'poem'
  | 'supplementary'
  | 'memoriter'
  | 'paragraphs';

const HUB_META: Record<HubKey, { eyebrow: string; title: string; description: string }> = {
  synonyms: { eyebrow: 'Vocabulary', title: 'Synonyms', description: 'Learn the words from your textbook and their closest meanings, then test yourself.' },
  antonyms: { eyebrow: 'Vocabulary', title: 'Antonyms', description: 'Master opposite meanings — a favourite area for one-mark questions.' },
  'one-marks': { eyebrow: 'Practice', title: 'One-Marks', description: 'Rapid MCQs from all seven units — authors, characters, themes and key details.' },
  grammar: { eyebrow: 'Language', title: 'Grammar', description: 'Tenses, voice, modals, reported speech, sentence types and more.' },
  'spot-errors': { eyebrow: 'Language', title: 'Spot the Errors', description: 'Choose the grammatically correct sentence and sharpen your accuracy.' },
  prose: { eyebrow: 'Question bank', title: 'Prose Q&A', description: '2-mark and 5-mark questions from the prose lessons of all seven units, with model answers.' },
  poem: { eyebrow: 'Question bank', title: 'Poem Q&A', description: 'Short and paragraph questions from the poems, with model answers and exam tips.' },
  supplementary: { eyebrow: 'Question bank', title: 'Supplementary Q&A', description: 'Important questions from the supplementary reader, with model answers.' },
  memoriter: { eyebrow: 'Exam essential', title: 'Memoriter Poems', description: 'The four poems prescribed for Quote from Memory (Q45). Read, hide the lines and recite.' },
  paragraphs: { eyebrow: 'Writing skills', title: 'Paragraphs & Writing', description: 'Notice, letters, article, speech, report, advertisement, email and hints development with model answers.' },
};

const VALID_HUBS = Object.keys(HUB_META) as HubKey[];

function shuffleMcq(item: McqItem): McqItem {
  const correct = item.options[item.answer];
  const options = shuffle(item.options);
  return { ...item, options, answer: options.indexOf(correct) };
}

function QuizView({ pool, hubKey }: { pool: McqItem[]; hubKey: string }) {
  const { recordPractice, progress } = useProgress();
  const [cycle, setCycle] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    const limit = Math.min(10, pool.length);
    return shuffle(pool).slice(0, limit).map(shuffleMcq);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, cycle]);

  const current = questions[index];
  const total = questions.length;
  const hubPractice = Object.keys(progress.practice).filter((id) => progress.practice[id]?.correct).length;

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div className="space-y-5">
        <div className="card relative overflow-hidden p-6 text-center sm:p-8">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent-soft blur-2xl" />
          <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-soft text-accent-strong">
            <Trophy size={28} />
          </span>
          <p className="eyebrow relative mt-5">Quiz complete</p>
          <h2 className="relative mt-1 font-display text-3xl font-bold text-ink">
            {score} / {total}
          </h2>
          <p className="relative mt-1 text-sm text-muted">
            {pct >= 80 ? 'Excellent! You are exam-ready on this topic.' : pct >= 50 ? 'Good work — revise the missed ones and try again.' : 'Keep going — review the explanations and attempt again.'}
          </p>
          <div className="relative mx-auto mt-5 max-w-sm">
            <ProgressBar value={pct} tone={pct >= 80 ? 'success' : 'accent'} />
            <p className="mt-2 text-xs text-muted">{pct}% accuracy this round</p>
          </div>
          <div className="relative mt-6 flex flex-wrap justify-center gap-2.5">
            <button
              className="btn-primary"
              onClick={() => {
                setCycle((c) => c + 1);
                setIndex(0);
                setSelected(null);
                setScore(0);
                setWrongIds([]);
                setFinished(false);
              }}
            >
              <RotateCcw size={15} /> Try another set
            </button>
          </div>
          {wrongIds.length > 0 && (
            <div className="relative mt-7 text-left">
              <p className="eyebrow mb-3">Review the ones you missed</p>
              <div className="space-y-2">
                {questions
                  .filter((q) => wrongIds.includes(q.id))
                  .map((q) => (
                    <div key={q.id} className="rounded-xl border border-line bg-surface-2 p-3.5">
                      <p className="text-sm font-medium text-ink">{q.prompt}</p>
                      <p className="mt-1.5 text-xs text-success">
                        Correct answer: {q.options[q.answer]}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted">{q.explanation}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
        <div className="card p-4 text-center text-xs text-muted">
          {hubPractice} question(s) marked correct across all practice modes so far.
        </div>
      </div>
    );
  }

  if (!current) {
    return <EmptyState icon={<BookOpen size={22} />} title="No questions yet" description="Questions for this hub will appear here soon." />;
  }

  return (
    <div className="card p-5 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">Question {index + 1} of {total}</p>
        <span className="chip"><Flame size={13} className="text-accent-strong" /> Score {score}</span>
      </div>
      <ProgressBar value={((index + (selected !== null ? 1 : 0)) / total) * 100} className="mt-3" />

      <h2 className="mt-6 font-display text-xl font-semibold leading-relaxed text-ink sm:text-[22px]">{current.prompt}</h2>

      <div className="mt-5 space-y-2.5">
        {current.options.map((option, optionIndex) => {
          const isCorrect = optionIndex === current.answer;
          const isSelected = selected === optionIndex;
          const revealed = selected !== null;
          return (
            <button
              key={`${current.id}-${option}`}
              disabled={revealed}
              onClick={() => {
                setSelected(optionIndex);
                const correct = optionIndex === current.answer;
                if (correct) setScore((s) => s + 1);
                else setWrongIds((prev) => [...prev, current.id]);
                recordPractice(current.id, correct);
              }}
              className={cn(
                'flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[14.5px] font-medium transition',
                !revealed && 'border-line bg-surface-2 text-body hover:border-accent hover:bg-accent-soft/50',
                revealed && isCorrect && 'border-success/50 bg-success-soft text-success',
                revealed && isSelected && !isCorrect && 'border-danger/40 bg-danger-soft text-danger',
                revealed && !isSelected && !isCorrect && 'border-line bg-surface-2 text-muted opacity-70',
              )}
            >
              <span
                className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold',
                  revealed && isCorrect ? 'bg-success text-white' : revealed && isSelected ? 'bg-danger text-white' : 'bg-accent-soft text-accent-strong',
                )}
              >
                {revealed && isCorrect ? <Check size={14} /> : revealed && isSelected ? <X size={14} /> : String.fromCharCode(65 + optionIndex)}
              </span>
              <span className="flex-1">{option}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-5 rounded-2xl border border-line bg-[#fffdf9] p-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-strong">
            <Lightbulb size={14} /> Explanation
          </p>
          <p className="mt-1.5 text-sm leading-6 text-body/90">{current.explanation}</p>
          <button
            className="btn-primary mt-4"
            onClick={() => {
              if (index + 1 >= total) {
                setFinished(true);
              } else {
                setIndex((i) => i + 1);
                setSelected(null);
              }
            }}
          >
            {index + 1 >= total ? 'See results' : 'Next question'} <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

function WordListView({ words }: { words: typeof STUDY_SYNONYMS }) {
  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="eyebrow">Study list</p>
          <h2 className="mt-1 font-display text-xl font-bold text-ink">{words.length} word pairs</h2>
        </div>
        <p className="text-xs text-muted">Read through, then switch to the quiz.</p>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        {words.map((item) => (
          <div key={`${item.word}-${item.unit}`} className="rounded-xl border border-line bg-surface-2 px-3.5 py-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-ink">{item.word}</p>
              <Badge>U{item.unit}</Badge>
            </div>
            <p className="mt-1 text-[13px] leading-5 text-muted">{item.meaning}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function WritingView() {
  const { recordPractice, progress } = useProgress();
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState<string | null>(null);
  const categories = ['All', ...Array.from(new Set(WRITING_TASKS.map((task) => task.category)))];
  const tasks = category === 'All' ? WRITING_TASKS : WRITING_TASKS.filter((task) => task.category === category);
  const correct = (id: string) => progress.practice[id]?.correct;

  return (
    <div className="space-y-4">
      <div className="scroll-thin flex gap-1.5 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
              category === cat ? 'bg-ink text-surface-2' : 'border border-line bg-surface-2 text-muted hover:text-ink',
            )}
          >
            {cat}
          </button>
        ))}
      </div>
      {tasks.map((task) => {
        const isOpen = openId === task.id;
        return (
          <article key={task.id} className="card-white overflow-hidden">
            <div className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">{task.category}</Badge>
                {task.unit && <Badge>Unit {task.unit}</Badge>}
                {correct(task.id) && <Badge tone="success"><Check size={11} /> Learnt</Badge>}
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-ink">{task.title}</h2>
              <p className="mt-2 whitespace-pre-wrap text-[14px] leading-7 text-body/90">{task.prompt}</p>
              <button className="btn-soft mt-4 px-3.5 py-2 text-xs" onClick={() => setOpenId(isOpen ? null : task.id)}>
                {isOpen ? 'Hide model answer' : 'Show format & model answer'}
                <ChevronDown size={14} className={cn('transition-transform', isOpen && 'rotate-180')} />
              </button>
            </div>
            {isOpen && (
              <div className="border-t border-line bg-[#fffdf9] p-5">
                <p className="eyebrow mb-2">Format</p>
                <pre className="whitespace-pre-wrap rounded-xl bg-accent-soft/50 p-3.5 font-sans text-[13px] leading-6 text-body/90">{task.format}</pre>
                <p className="eyebrow mb-2 mt-4">Model answer</p>
                <p className="prose-answer rounded-xl border border-line bg-surface-2 p-4">{task.modelAnswer}</p>
                <div className="mt-4">
                  <p className="eyebrow mb-2">Tips</p>
                  <ul className="space-y-1.5">
                    {task.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-[13px] leading-6 text-body/85">
                        <CheckCircle2 size={14} className="mt-1 shrink-0 text-success" /> {tip}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 flex gap-2 border-t border-line pt-4">
                  <button className="btn-primary px-3 py-2 text-xs" onClick={() => recordPractice(task.id, true)}>
                    <Check size={14} /> Got it
                  </button>
                  <button className="btn-ghost px-3 py-2 text-xs" onClick={() => recordPractice(task.id, false)}>
                    <X size={14} /> Need more practice
                  </button>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function MemoriterView() {
  const { recordPractice, progress } = useProgress();
  const [hidden, setHidden] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#e3d1b8] bg-accent-soft/70 p-4 text-sm leading-6 text-body/90">
        <p className="flex items-center gap-2 font-semibold text-ink"><Brain size={16} className="text-accent-strong" /> Quote from Memory (Q45) is compulsory.</p>
        <p className="mt-1 text-[13px] text-muted">Learn all four poems. In the exam you will be asked to quote a given stanza from memory. Hide the lines, write them out, then check.</p>
      </div>

      {MEMORITER_POEMS.map((unit) => {
        const poem = unit.poem;
        const isHidden = hidden[unit.id];
        const status = progress.practice[`memoriter-u${unit.id}`];
        return (
          <article key={unit.id} className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ backgroundColor: unit.accent }}>{unit.id}</span>
                <div>
                  <p className="eyebrow">Unit {unit.id} · Memoriter</p>
                  <h2 className="mt-0.5 font-display text-xl font-bold text-ink">{poem.title}</h2>
                  <p className="text-xs text-muted">{poem.poet}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {status && <Badge tone={status.correct ? 'success' : 'warning'}>{status.correct ? 'Recalled' : 'Practising'}</Badge>}
                <button className="btn-ghost px-3 py-2 text-xs" onClick={() => setHidden((prev) => ({ ...prev, [unit.id]: !prev[unit.id] }))}>
                  {isHidden ? 'Show lines' : 'Hide lines'} <ChevronDown size={14} className={cn('transition-transform', !isHidden && 'rotate-180')} />
                </button>
              </div>
            </div>
            <div className="border-t border-line bg-[#fffdf9] p-5">
              {isHidden ? (
                <div className="rounded-xl border border-dashed border-accent/60 bg-accent-soft/30 px-4 py-8 text-center">
                  <p className="font-display text-base font-semibold text-ink">Write the stanzas from memory in your notebook.</p>
                  <p className="mt-1 text-xs text-muted">{poem.stanzas.length} stanza(s) · {poem.stanzas.reduce((sum, stanza) => sum + stanza.lines.length, 0)} lines</p>
                </div>
              ) : (
                <div className="space-y-5">
                  {poem.stanzas.map((stanza) => (
                    <div key={stanza.label}>
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-strong">{stanza.label}</p>
                      <div className="space-y-0.5 font-display text-[15px] leading-7 text-ink">
                        {stanza.lines.map((line, index) => <p key={index}>{line}</p>)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                <button className="btn-primary px-3 py-2 text-xs" onClick={() => recordPractice(`memoriter-u${unit.id}`, true)}>
                  <Check size={14} /> I can recall it
                </button>
                <button className="btn-ghost px-3 py-2 text-xs" onClick={() => recordPractice(`memoriter-u${unit.id}`, false)}>
                  <RotateCcw size={14} /> Needs more practice
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function QaHubView({ section }: { section: 'prose' | 'poem' | 'supplementary' }) {
  const { progress } = useProgress();
  const [unitFilter, setUnitFilter] = useState<'all' | number>('all');
  const [mode, setMode] = useState<'all' | 'todo' | 'done'>('all');

  const pool = ALL_QUESTIONS.filter((question) => question.section === section);
  const filtered = pool.filter((question) => {
    if (unitFilter !== 'all' && question.unit !== unitFilter) return false;
    const result = progress.practice[question.id];
    if (mode === 'done') return result?.correct === true;
    if (mode === 'todo') return result?.correct !== true;
    return true;
  });
  const mastered = pool.filter((question) => progress.practice[question.id]?.correct).length;

  return (
    <div className="space-y-5">
      <div className="card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
        <div>
          <p className="eyebrow">Your progress</p>
          <p className="mt-1 font-display text-lg font-bold text-ink">{mastered} of {pool.length} answers marked as learnt</p>
        </div>
        <div className="w-full max-w-xs">
          <ProgressBar value={pool.length ? (mastered / pool.length) * 100 : 0} />
        </div>
      </div>

      <div className="scroll-thin flex gap-1.5 overflow-x-auto pb-1">
        <button
          onClick={() => setUnitFilter('all')}
          className={cn('shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition', unitFilter === 'all' ? 'bg-ink text-surface-2' : 'border border-line bg-surface-2 text-muted hover:text-ink')}
        >
          All units
        </button>
        {UNITS.map((unit) => (
          <button
            key={unit.id}
            onClick={() => setUnitFilter(unit.id)}
            className={cn('shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition', unitFilter === unit.id ? 'bg-ink text-surface-2' : 'border border-line bg-surface-2 text-muted hover:text-ink')}
          >
            Unit {unit.id}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tabs
          tabs={[
            { id: 'all', label: 'All', count: pool.filter((q) => unitFilter === 'all' || q.unit === unitFilter).length },
            { id: 'todo', label: 'To learn' },
            { id: 'done', label: 'Learnt' },
          ]}
          active={mode}
          onChange={(value) => setMode(value as 'all' | 'todo' | 'done')}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FileText size={22} />}
          title="Nothing here yet"
          description={mode === 'done' ? 'Mark answers as “Got it” while studying and they will appear here.' : 'Every question in this filter is already marked as learnt. Well done!'}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((question) => (
            <div key={question.id} id={`question-${question.id}`}>
              <QuestionCard question={question} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const HUB_ICONS: Record<HubKey, React.ReactNode> = {
  synonyms: <RefreshCw size={18} />,
  antonyms: <RefreshCw size={18} />,
  'one-marks': <Sparkles size={18} />,
  grammar: <GraduationCap size={18} />,
  'spot-errors': <FilePenLine size={18} />,
  prose: <BookOpen size={18} />,
  poem: <Sparkles size={18} />,
  supplementary: <BookOpen size={18} />,
  memoriter: <Brain size={18} />,
  paragraphs: <FilePenLine size={18} />,
};

export function PracticeHubPage() {
  const { hub } = useParams();
  const hubKey = hub as HubKey;
  const [mode, setMode] = useState<'quiz' | 'list'>('quiz');

  const synonymPool = useMemo(() => getSynonymMcqs(), []);
  const antonymPool = useMemo(() => getAntonymMcqs(), []);

  if (!VALID_HUBS.includes(hubKey)) return <Navigate to="/dashboard" replace />;

  const meta = HUB_META[hubKey];

  const quizPool = (): McqItem[] => {
    switch (hubKey) {
      case 'synonyms':
        return synonymPool;
      case 'antonyms':
        return antonymPool;
      case 'one-marks':
        return ONE_MARKS;
      case 'grammar':
        return GRAMMAR_MCQS;
      case 'spot-errors':
        return SPOT_ERRORS;
      default:
        return [];
    }
  };

  const isQuizHub = ['synonyms', 'antonyms', 'one-marks', 'grammar', 'spot-errors'].includes(hubKey);
  const isQaHub = ['prose', 'poem', 'supplementary'].includes(hubKey);

  return (
    <div>
      <PageHeader
        eyebrow={meta.eyebrow}
        title={meta.title}
        description={meta.description}
        actions={
          isQuizHub ? (
            <div className="flex rounded-full border border-line bg-surface-2 p-1">
              <button
                onClick={() => setMode('quiz')}
                className={cn('rounded-full px-3.5 py-1.5 text-xs font-semibold transition', mode === 'quiz' ? 'bg-ink text-surface-2' : 'text-muted hover:text-ink')}
              >
                Quick quiz
              </button>
              {(hubKey === 'synonyms' || hubKey === 'antonyms') && (
                <button
                  onClick={() => setMode('list')}
                  className={cn('rounded-full px-3.5 py-1.5 text-xs font-semibold transition', mode === 'list' ? 'bg-ink text-surface-2' : 'text-muted hover:text-ink')}
                >
                  Study list
                </button>
              )}
            </div>
          ) : undefined
        }
      />

      <div className="mb-5 flex items-center gap-2 text-xs text-muted">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">{HUB_ICONS[hubKey]}</span>
        {isQuizHub
          ? '10 questions per round · instant explanation · score at the end'
          : hubKey === 'memoriter'
            ? 'Learn, hide and recall'
            : hubKey === 'paragraphs'
              ? 'Format, model answer and tips for every writing task'
              : 'Filter by unit, reveal model answers and mark your progress'}
      </div>

      {isQuizHub && hubKey === 'synonyms' && mode === 'list' && <WordListView words={STUDY_SYNONYMS} />}
      {isQuizHub && hubKey === 'antonyms' && mode === 'list' && <WordListView words={STUDY_ANTONYMS} />}
      {isQuizHub && !(mode === 'list' && (hubKey === 'synonyms' || hubKey === 'antonyms')) && <QuizView pool={quizPool()} hubKey={hubKey} />}

      {isQaHub && <QaHubView section={hubKey as 'prose' | 'poem' | 'supplementary'} />}
      {hubKey === 'memoriter' && <MemoriterView />}
      {hubKey === 'paragraphs' && <WritingView />}
    </div>
  );
}
