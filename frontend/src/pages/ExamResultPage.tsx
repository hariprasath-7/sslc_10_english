import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import { EXAM_PAPERS_BY_ID } from '../data/exam';
import { useProgress } from '../store/ProgressContext';
import { Badge, EmptyState, ProgressBar, Tabs } from '../components/ui';
import { cn } from '../lib/utils';

export function ExamResultPage() {
  const { attemptId } = useParams();
  const { progress, setSelfEvaluation } = useProgress();
  const [partFilter, setPartFilter] = useState('all');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const attempt = progress.examAttempts.find((item) => item.id === attemptId);
  const exam = attempt ? EXAM_PAPERS_BY_ID[attempt.examId] : undefined;

  const answerMap = useMemo(() => {
    const map = new Map<string, { response: string; selfCorrect?: boolean }>();
    attempt?.answers.forEach((answer) => map.set(answer.questionId, answer));
    return map;
  }, [attempt]);

  if (!attempt) {
    return (
      <EmptyState
        icon={<ClipboardCheck size={22} />}
        title="Result not found"
        description="This attempt may have been cleared. Start a new mock exam to see your result and answer review."
        action={<Link to="/exam" className="btn-primary">Back to mock exams</Link>}
      />
    );
  }

  if (!attempt.submittedAt) return <Navigate to={`/exam/run/${attempt.examId}`} replace />;
  if (!exam) {
    return (
      <EmptyState
        icon={<ClipboardCheck size={22} />}
        title="Question paper unavailable"
        description="This attempt refers to an exam paper that is no longer available."
        action={<Link to="/exam" className="btn-primary">Back to mock exams</Link>}
      />
    );
  }

  const score = Math.min(attempt.totalScore, attempt.maxScore);
  const pct = attempt.maxScore ? Math.round((score / attempt.maxScore) * 100) : 0;
  const attemptMap = answerMap;
  const descriptiveAttempted = exam.questions.filter((question) => !question.options && (attemptMap.get(question.id)?.response ?? '').trim() !== '').length;
  const selfEvaluatedCount = exam.questions.filter((question) => !question.options && attemptMap.get(question.id)?.selfCorrect !== undefined).length;

  const sectionStats = exam.sections.map((section) => {
    const questions = exam.questions.filter((question) => question.part === section.part);
    const answered = questions.filter((question) => (attemptMap.get(question.id)?.response ?? '').trim() !== '').length;
    let earned = 0;
    questions.forEach((question) => {
      const answer = attemptMap.get(question.id);
      if (!answer) return;
      if (question.options) {
        if (Number(answer.response) === question.answer) earned += question.marks;
      } else if (answer.selfCorrect) {
        earned += question.marks;
      }
    });
    return { section, questions, answered, earned: Math.min(earned, section.maxMarks) };
  });

  const visibleQuestions = exam.questions.filter((question) => partFilter === 'all' || question.part === partFilter);
  const toggleAnswer = (id: string) => setOpenAnswers((prev) => ({ ...prev, [id]: !prev[id] }));

  const verdict =
    pct >= 80
      ? { title: 'Outstanding!', text: 'You are well on track for a top score. Keep revising the small details.', tone: 'success' as const }
      : pct >= 60
        ? { title: 'Good effort!', text: 'A solid performance. Review the missed questions and try again to push higher.', tone: 'accent' as const }
        : pct >= 40
          ? { title: 'Keep going!', text: 'You have the basics. Focus on the model answers and retake the exam.', tone: 'warning' as const }
          : { title: 'Start with the units', text: 'Revise the unit notes and question banks, then come back for another attempt.', tone: 'danger' as const };

  return (
    <div className="space-y-6">
      <Link to="/exam" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink">
        <ArrowLeft size={14} /> Back to mock exams
      </Link>

      <section className="card relative overflow-hidden p-5 sm:p-7">
        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/20 blur-2xl" />
        <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow">Result · {attempt.examTitle}</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">{verdict.title}</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{verdict.text}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="accent">Auto-scored: {attempt.autoScore} marks</Badge>
              <Badge tone={selfEvaluatedCount === descriptiveAttempted && descriptiveAttempted > 0 ? 'success' : 'neutral'}>
                Self-evaluated: {attempt.selfScore} marks
              </Badge>
              <Badge>{selfEvaluatedCount}/{descriptiveAttempted} descriptive answers checked</Badge>
            </div>
          </div>
          <div className="flex items-center gap-5 rounded-2xl border border-line bg-surface-2/85 p-5 backdrop-blur">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full" style={{ background: `conic-gradient(var(--accent-strong) ${pct * 3.6}deg, #eadfcf 0deg)` }}>
              <div className="flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full bg-surface-2">
                <span className="font-display text-2xl font-bold text-ink">{pct}%</span>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Your score</p>
              <p className="mt-1 font-display text-4xl font-bold text-ink">
                {score}<span className="text-lg font-medium text-muted">/{attempt.maxScore}</span>
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted"><Trophy size={13} className="text-accent-strong" /> {pct >= 80 ? 'Top bracket' : pct >= 60 ? 'Strong attempt' : 'Needs revision'}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-strong"><Target size={17} /></span>
            <div>
              <p className="eyebrow">Section-wise breakdown</p>
              <h2 className="font-display text-xl font-bold text-ink">Where the marks came from</h2>
            </div>
          </div>
          <div className="mt-4 space-y-4">
            {sectionStats.map(({ section, answered, earned }) => (
              <div key={section.part}>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink">Part {section.part} <span className="font-normal text-muted">· {answered}/{section.totalQuestions} answered</span></span>
                  <span className="font-semibold text-ink">{earned}/{section.maxMarks}</span>
                </div>
                <ProgressBar value={(earned / section.maxMarks) * 100} tone={earned >= section.maxMarks * 0.8 ? 'success' : 'accent'} />
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning-soft text-warning"><Sparkles size={17} /></span>
            <div>
              <p className="eyebrow">How scoring works</p>
              <h2 className="font-display text-xl font-bold text-ink">Self-evaluate descriptive answers</h2>
            </div>
          </div>
          <p className="mt-3 text-[13px] leading-6 text-muted">
            Part I MCQs are scored automatically. For Parts II, III and IV, read the model answer below each question and award the marks if your answer covers the key points. Your total is capped at 100.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn-primary px-3.5 py-2 text-xs" onClick={() => document.getElementById('answer-review')?.scrollIntoView({ behavior: 'smooth' })}>
              <ClipboardCheck size={14} /> Review answers
            </button>
            <Link to={`/exam/run/${exam.id}`} className="btn-ghost px-3.5 py-2 text-xs">
              <RotateCcw size={14} /> Retake exam
            </Link>
          </div>
        </div>
      </div>

      <section id="answer-review">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Answer review</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">Question-wise solutions</h2>
          </div>
          <Tabs
            tabs={[
              { id: 'all', label: 'All', count: exam.questions.length },
              ...exam.sections.map((section) => ({ id: section.part, label: `Part ${section.part}`, count: section.totalQuestions })),
            ]}
            active={partFilter}
            onChange={setPartFilter}
          />
        </div>

        <div className="space-y-3">
          {visibleQuestions.map((question) => {
            const answer = attemptMap.get(question.id);
            const response = answer?.response ?? '';
            const attempted = response.trim() !== '';
            const isMcq = Array.isArray(question.options);
            const isCorrect = isMcq && attempted && Number(response) === question.answer;
            const open = openAnswers[question.id] ?? isMcq;
            const selfCorrect = answer?.selfCorrect;

            return (
              <article key={question.id} className="card-white overflow-hidden">
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex h-7 min-w-7 items-center justify-center rounded-lg bg-accent-soft px-1.5 text-xs font-bold text-accent-strong">Q{question.number}</span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Part {question.part} · {question.marks} mark{question.marks > 1 ? 's' : ''}</span>
                    </div>
                    {!attempted ? (
                      <Badge>Not attempted</Badge>
                    ) : isMcq ? (
                      isCorrect ? <Badge tone="success"><Check size={11} /> Correct · +{question.marks}</Badge> : <Badge tone="danger"><X size={11} /> Incorrect</Badge>
                    ) : selfCorrect === true ? (
                      <Badge tone="success"><Check size={11} /> Awarded · +{question.marks}</Badge>
                    ) : selfCorrect === false ? (
                      <Badge tone="danger"><X size={11} /> Not awarded</Badge>
                    ) : (
                      <Badge tone="warning">Awaiting self-evaluation</Badge>
                    )}
                  </div>

                  <p className="mt-3 whitespace-pre-wrap font-display text-[15px] font-semibold leading-7 text-ink">{question.prompt}</p>

                  {isMcq ? (
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
                      <span className="text-muted">Your answer:</span>
                      {attempted ? (
                        <span className={cn('font-medium', isCorrect ? 'text-success' : 'text-danger')}>{question.options?.[Number(response)]}</span>
                      ) : (
                        <span className="italic text-muted">—</span>
                      )}
                      {!isCorrect && (
                        <>
                          <span className="text-muted">· Correct answer:</span>
                          <span className="font-semibold text-success">{question.options?.[Number(question.answer)]}</span>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="mt-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Your answer</p>
                      {attempted ? (
                        <p className="mt-1 whitespace-pre-wrap rounded-xl border border-line bg-surface-2 p-3.5 text-[13.5px] leading-6 text-body/90">{response}</p>
                      ) : (
                        <p className="mt-1 text-[13px] italic text-muted">You did not attempt this question.</p>
                      )}
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button className="btn-soft px-3 py-1.5 text-xs" onClick={() => toggleAnswer(question.id)}>
                      {open ? 'Hide solution' : 'Show solution'}
                      <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} />
                    </button>
                    {isMcq && attempted && isCorrect && <span className="inline-flex items-center gap-1 text-xs font-medium text-success"><CheckCircle2 size={14} /> +{question.marks} added automatically</span>}
                  </div>

                  {!isMcq && attempted && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2.5">
                      <span className="text-xs font-semibold text-ink">Self-evaluate:</span>
                      <button
                        className={cn(
                          'btn px-3 py-2 text-xs',
                          selfCorrect === true ? 'border border-success/40 bg-success-soft text-success' : 'btn-ghost',
                        )}
                        onClick={() => setSelfEvaluation(attempt.id, question.id, question.marks, true)}
                      >
                        <Check size={14} /> I got it (+{question.marks})
                      </button>
                      <button
                        className={cn(
                          'btn px-3 py-2 text-xs',
                          selfCorrect === false ? 'border border-danger/40 bg-danger-soft text-danger' : 'btn-ghost',
                        )}
                        onClick={() => setSelfEvaluation(attempt.id, question.id, question.marks, false)}
                      >
                        <X size={14} /> Not quite (0)
                      </button>
                    </div>
                  )}
                </div>

                {open && (
                  <div className="border-t border-line bg-[#fffdf9] p-4 sm:p-5">
                    <p className="eyebrow mb-2">{isMcq ? 'Correct answer' : 'Model answer'}</p>
                    {isMcq ? (
                      <p className="text-sm font-semibold text-success">{question.options?.[Number(question.answer)]}</p>
                    ) : (
                      <p className="prose-answer">{question.answer}</p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
