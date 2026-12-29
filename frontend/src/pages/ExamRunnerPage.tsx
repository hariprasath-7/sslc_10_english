import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Grid3X3,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { EXAM_PAPERS_BY_ID } from '../data/exam';
import { useProgress } from '../store/ProgressContext';
import { Modal } from '../components/ui';
import { cn, formatTime } from '../lib/utils';

interface Draft {
  attemptId: string;
  startedAt: number;
  answers: Record<string, string>;
  current: number;
  marked: string[];
}

export function ExamRunnerPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const exam = examId ? EXAM_PAPERS_BY_ID[examId] : undefined;
  const { createAttempt, submitAttempt } = useProgress();

  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [remaining, setRemaining] = useState<number>((exam?.durationMinutes ?? 180) * 60);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [current, setCurrent] = useState(0);
  const [marked, setMarked] = useState<string[]>([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const submittedRef = useRef(false);
  const answersRef = useRef<Record<string, string>>({});
  const draftKey = exam ? `magizh_exam_draft_${exam.id}` : '';

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    if (!exam) return;
    let draft: Draft | null = null;
    try {
      draft = JSON.parse(localStorage.getItem(draftKey) ?? 'null') as Draft | null;
    } catch {
      draft = null;
    }
    const now = Date.now();
    const durationMs = exam.durationMinutes * 60 * 1000;
    if (draft && now - draft.startedAt < durationMs) {
      setAttemptId(draft.attemptId);
      setStartedAt(draft.startedAt);
      setAnswers(draft.answers ?? {});
      setCurrent(Math.min(draft.current ?? 0, exam.questions.length - 1));
      setMarked(draft.marked ?? []);
    } else {
      const attempt = createAttempt(exam.id, exam.title);
      const started = Date.now();
      setAttemptId(attempt.id);
      setStartedAt(started);
      const fresh: Draft = { attemptId: attempt.id, startedAt: started, answers: {}, current: 0, marked: [] };
      localStorage.setItem(draftKey, JSON.stringify(fresh));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exam?.id]);

  useEffect(() => {
    if (!attemptId || !exam) return;
    const timer = window.setTimeout(() => {
      const draft: Draft = { attemptId, startedAt, answers, current, marked };
      localStorage.setItem(draftKey, JSON.stringify(draft));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [answers, current, marked, attemptId, startedAt, draftKey, exam]);

  const handleSubmit = useCallback(
    (auto = false) => {
      if (!attemptId || !exam || submittedRef.current) return;
      submittedRef.current = true;
      const finalAnswers = answersRef.current;
      const answerList = exam.questions
        .filter((question) => (finalAnswers[question.id] ?? '').trim() !== '')
        .map((question) => ({
          questionId: question.id,
          response: (finalAnswers[question.id] ?? '').trim(),
        }));

      let autoScore = 0;
      exam.sections.forEach((section) => {
        if (section.part !== 'I') return;
        const questions = exam.questions.filter((question) => question.part === 'I');
        let sectionScore = 0;
        questions.forEach((question) => {
          if (typeof question.answer === 'number' && finalAnswers[question.id] !== undefined && Number(finalAnswers[question.id]) === question.answer) {
            sectionScore += question.marks;
          }
        });
        if (section.choiceCount) sectionScore = Math.min(sectionScore, section.maxMarks);
        autoScore += sectionScore;
      });

      submitAttempt(attemptId, answerList, autoScore, exam.totalMarks);
      localStorage.removeItem(draftKey);
      setConfirmOpen(false);
      navigate(`/exam/result/${attemptId}`, { replace: true });
      if (auto) {
        // no-op: navigation handles the transition
      }
    },
    [attemptId, exam, draftKey, navigate, submitAttempt],
  );

  useEffect(() => {
    if (!attemptId || !exam) return;
    const durationSeconds = exam.durationMinutes * 60;
    const tick = () => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const left = Math.max(0, durationSeconds - elapsed);
      setRemaining(left);
      if (left <= 0) handleSubmit(true);
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [attemptId, exam, startedAt, handleSubmit]);

  const groups = useMemo(() => {
    if (!exam) return [];
    return exam.sections.map((section) => ({
      section,
      questions: exam.questions.filter((question) => question.part === section.part),
    }));
  }, [exam]);

  if (!exam) return <Navigate to="/exam" replace />;
  if (!attemptId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <p className="text-sm text-muted">Preparing your exam paper…</p>
      </div>
    );
  }

  const question = exam.questions[current];
  const total = exam.questions.length;
  const answeredCount = exam.questions.filter((item) => (answers[item.id] ?? '').trim() !== '').length;
  const unansweredCount = total - answeredCount;
  const isMarked = marked.includes(question.id);
  const isCompulsory = question.source?.toLowerCase().includes('compulsory');
  const section = exam.sections.find((item) => item.part === question.part);
  const questionIndexInPart = exam.questions.filter((item) => item.part === question.part).findIndex((item) => item.id === question.id) + 1;

  const goTo = (index: number) => {
    setCurrent(Math.max(0, Math.min(total - 1, index)));
    setPaletteOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMark = () => {
    setMarked((prev) => (prev.includes(question.id) ? prev.filter((id) => id !== question.id) : [...prev, question.id]));
  };

  const palette = (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Question palette</p>
        <p className="mt-1 text-xs leading-5 text-muted">Click a number to jump. Answered questions are filled; marked ones are flagged.</p>
      </div>

      {groups.map(({ section: sec, questions }) => {
        const partAnswered = questions.filter((item) => (answers[item.id] ?? '').trim() !== '').length;
        const overLimit = sec.choiceCount !== null && partAnswered > sec.choiceCount;
        return (
          <div key={sec.part}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">Part {sec.part}</p>
              <span className={cn('text-[11px] font-medium', overLimit ? 'text-danger' : 'text-muted')}>
                {partAnswered}/{questions.length}
                {sec.choiceCount !== null ? ` · need ${sec.choiceCount}` : ''}
              </span>
            </div>
            {overLimit && (
              <p className="mb-2 flex items-start gap-1.5 text-[11px] leading-4 text-danger">
                <AlertTriangle size={12} className="mt-0.5 shrink-0" /> You answered {partAnswered}, more than the required {sec.choiceCount}.
              </p>
            )}
            <div className="grid grid-cols-7 gap-1.5 lg:grid-cols-6">
              {questions.map((item) => {
                const index = exam.questions.findIndex((q) => q.id === item.id);
                const answered = (answers[item.id] ?? '').trim() !== '';
                const flagged = marked.includes(item.id);
                const active = item.id === question.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => goTo(index)}
                    aria-label={`Question ${item.number}`}
                    className={cn(
                      'relative flex h-8 w-8 items-center justify-center rounded-lg border text-[11px] font-bold transition',
                      active && 'ring-2 ring-ink ring-offset-1',
                      answered ? 'border-ink bg-ink text-surface-2' : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-ink',
                      flagged && 'border-warning bg-warning-soft text-warning',
                      flagged && answered && 'bg-[#c59a4d] text-white',
                    )}
                  >
                    {item.number}
                    {flagged && <Flag size={8} className="absolute -right-0.5 -top-0.5 fill-current" />}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="flex flex-wrap gap-3 border-t border-line pt-4 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-ink" /> Answered</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded border border-line bg-surface-2" /> Not answered</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-warning-soft ring-1 ring-warning" /> Marked</span>
      </div>

      <button className="btn-primary w-full" onClick={() => setConfirmOpen(true)}>
        <Send size={15} /> Submit exam
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-surface-2/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img src="/logo.png" alt="Magizh" className="h-8 w-8 rounded-lg object-contain" />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-ink">{exam.title}</p>
              <p className="truncate text-[11px] text-muted">SSLC 2027 · English · {exam.totalMarks} marks</p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold tabular-nums',
                remaining < 600
                  ? 'border-danger/30 bg-danger-soft text-danger'
                  : remaining < 1800
                    ? 'border-warning/30 bg-warning-soft text-warning'
                    : 'border-line bg-surface text-ink',
              )}
            >
              <Clock size={14} /> {formatTime(remaining)}
            </span>
            <button className="btn-soft hidden px-3.5 py-2 text-xs sm:inline-flex lg:hidden" onClick={() => setPaletteOpen(true)}>
              <Grid3X3 size={14} /> Palette
            </button>
            <button className="btn-primary px-3.5 py-2 text-xs" onClick={() => setConfirmOpen(true)}>
              <Send size={14} /> <span className="hidden sm:inline">Submit</span>
            </button>
            <button
              className="rounded-full border border-line bg-surface-2 p-2 text-muted transition hover:text-ink"
              onClick={() => navigate('/exam')}
              title="Leave exam"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1fr)_320px]">
        <main className="min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-bold text-surface-2">Part {question.part}</span>
                <span className="text-xs font-medium text-muted">{section?.title.replace(/^Part [IV]+ — /, '')} · Q{question.number} ({questionIndexInPart}/{section?.totalQuestions})</span>
                {isCompulsory && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2.5 py-1 text-[11px] font-bold text-warning">
                    <ShieldCheck size={12} /> Compulsory
                  </span>
                )}
              </div>
              <span className="rounded-full border border-line bg-surface-2 px-3 py-1 text-[11px] font-bold text-ink">{question.marks} mark{question.marks > 1 ? 's' : ''}</span>
            </div>

            <div className="card-white p-5 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-strong">Question {question.number}</p>
              <h2 className="mt-2 whitespace-pre-wrap font-display text-lg font-semibold leading-8 text-ink sm:text-xl">{question.prompt}</h2>

              {question.options ? (
                <div className="mt-5 space-y-2.5">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[question.id] === String(optionIndex);
                    return (
                      <button
                        key={`${question.id}-opt-${optionIndex}`}
                        onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: String(optionIndex) }))}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[14.5px] font-medium transition',
                          selected ? 'border-ink bg-accent-soft/70 text-ink' : 'border-line bg-surface-2 text-body hover:border-accent hover:bg-accent-soft/40',
                        )}
                      >
                        <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold', selected ? 'bg-ink text-surface-2' : 'bg-accent-soft text-accent-strong')}>
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        <span className="flex-1">{option}</span>
                        {selected && <CheckCircle2 size={17} className="shrink-0 text-accent-strong" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5">
                  <label htmlFor={`answer-${question.id}`} className="label">
                    Your answer
                  </label>
                  <textarea
                    id={`answer-${question.id}`}
                    className="input min-h-[180px] resize-y leading-7"
                    rows={question.marks >= 8 ? 10 : question.marks === 5 ? 7 : 4}
                    placeholder={
                      question.marks >= 8
                        ? 'Write your answer here…'
                        : question.marks === 5
                          ? 'Write about 100–150 words…'
                          : 'Write 2–3 sentences…'
                    }
                    value={answers[question.id] ?? ''}
                    onChange={(event) => setAnswers((prev) => ({ ...prev, [question.id]: event.target.value }))}
                  />
                  <p className="mt-2 text-[11px] text-muted">Your answer is saved automatically on this device. It will not be auto-graded; you can self-evaluate after submitting.</p>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <button className="btn-ghost px-3.5 py-2 text-xs" onClick={() => goTo(current - 1)} disabled={current === 0}>
                <ArrowLeft size={14} /> Previous
              </button>
              <button
                className={cn(
                  'btn px-3.5 py-2 text-xs',
                  isMarked ? 'border border-warning/40 bg-warning-soft text-warning' : 'btn-ghost',
                )}
                onClick={toggleMark}
              >
                <Flag size={14} /> {isMarked ? 'Marked for review' : 'Mark for review'}
              </button>
              {current + 1 >= total ? (
                <button className="btn-primary px-3.5 py-2 text-xs" onClick={() => setConfirmOpen(true)}>
                  Finish & submit <Send size={14} />
                </button>
              ) : (
                <button className="btn-primary px-3.5 py-2 text-xs" onClick={() => goTo(current + 1)}>
                  Next <ArrowRight size={14} />
                </button>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-muted lg:hidden">
              <span>{answeredCount} answered</span>
              <button className="inline-flex items-center gap-1.5 font-semibold text-accent-strong" onClick={() => setPaletteOpen(true)}>
                <Grid3X3 size={14} /> Open palette
              </button>
            </div>
          </div>
        </main>

        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] overflow-y-auto border-l border-line bg-surface/80 p-5 scroll-thin lg:block">{palette}</aside>
      </div>

      {paletteOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setPaletteOpen(false)} />
          <aside className="absolute inset-y-0 right-0 w-[340px] max-w-[92vw] overflow-y-auto border-l border-line bg-surface p-5 shadow-lift scroll-thin">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-display text-lg font-bold text-ink">Question palette</p>
              <button className="rounded-full p-2 text-muted hover:bg-accent-soft hover:text-ink" onClick={() => setPaletteOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {palette}
          </aside>
        </div>
      )}

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Submit exam?">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-accent-soft/60 p-3 text-center">
              <p className="font-display text-xl font-bold text-ink">{answeredCount}</p>
              <p className="text-[11px] text-muted">Answered</p>
            </div>
            <div className="rounded-xl bg-warning-soft/70 p-3 text-center">
              <p className="font-display text-xl font-bold text-warning">{unansweredCount}</p>
              <p className="text-[11px] text-muted">Unanswered</p>
            </div>
            <div className="rounded-xl bg-surface p-3 text-center">
              <p className="font-display text-xl font-bold text-ink tabular-nums">{formatTime(remaining)}</p>
              <p className="text-[11px] text-muted">Time left</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-muted">
            Once submitted you cannot change your answers. Part I MCQs are scored automatically; for Parts II–IV you will self-evaluate using the model answers.
          </p>
          {unansweredCount > 0 && (
            <p className="flex items-start gap-2 rounded-xl bg-warning-soft/70 px-3 py-2.5 text-xs leading-5 text-warning">
              <AlertTriangle size={14} className="mt-0.5 shrink-0" /> You still have {unansweredCount} unanswered question(s).
            </p>
          )}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button className="btn-ghost" onClick={() => setConfirmOpen(false)}>Keep writing</button>
            <button className="btn-primary" onClick={() => handleSubmit(false)}>
              <Send size={15} /> Submit & see result
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
