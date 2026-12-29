import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, ClipboardList, FileCheck2, History, Play, ShieldCheck, Target, Trophy } from 'lucide-react';
import { EXAM_BLUEPRINT_NOTE, EXAM_PAPERS, EXAM_TIPS } from '../data/exam';
import { useProgress } from '../store/ProgressContext';
import { Badge, PageHeader } from '../components/ui';
import { formatDate } from '../lib/utils';

const SECTION_TONES: Record<string, string> = {
  I: 'bg-accent-soft text-accent-strong',
  II: 'bg-success-soft text-success',
  III: 'bg-warning-soft text-warning',
  IV: 'bg-danger-soft text-danger',
};

export function ExamPage() {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const attempts = progress.examAttempts.filter((attempt) => attempt.submittedAt);

  return (
    <div>
      <PageHeader
        eyebrow="Exam practice"
        title="Mock Exams"
        description="Full-length, timed practice papers modelled on the Tamil Nadu SSLC English blueprint. Submit, review the answer key and self-evaluate your descriptive answers."
      />

      <div className="mb-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-strong"><Target size={17} /></span>
            <div>
              <p className="eyebrow">Exam blueprint</p>
              <h2 className="font-display text-xl font-bold text-ink">How the 100-mark paper is built</h2>
            </div>
          </div>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {[
              { p: 'Part I', d: '14 one-mark MCQs', m: 14, tone: 'I' },
              { p: 'Part II', d: 'Answer any 10 of 14 · 2 marks', m: 20, tone: 'II' },
              { p: 'Part III', d: 'Answer any 10 of 17 · 5 marks', m: 50, tone: 'III' },
              { p: 'Part IV', d: 'Hints + unseen comprehension', m: 16, tone: 'IV' },
            ].map((item) => (
              <div key={item.p} className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-3">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${SECTION_TONES[item.tone]}`}>{item.m}</span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.p}</p>
                  <p className="text-xs leading-5 text-muted">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl bg-accent-soft/60 p-3 text-xs leading-5 text-muted">{EXAM_BLUEPRINT_NOTE}</p>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-success-soft text-success"><ShieldCheck size={17} /></span>
            <div>
              <p className="eyebrow">Before you begin</p>
              <h2 className="font-display text-xl font-bold text-ink">Exam-day tips</h2>
            </div>
          </div>
          <ul className="mt-4 space-y-2.5">
            {EXAM_TIPS.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-[13px] leading-6 text-body/85">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Available papers</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">Choose a model exam</h2>
        </div>
        <p className="hidden text-xs text-muted sm:block">3 hours · 100 marks · answer key included</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {EXAM_PAPERS.map((exam, index) => (
          <article key={exam.id} className="card flex flex-col overflow-hidden">
            <div className="relative border-b border-line bg-[#fffdf9] p-5">
              <div className="flex items-center justify-between">
                <Badge tone="accent">Model paper {index + 1}</Badge>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted"><Clock size={12} /> 3 hours</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{exam.title}</h3>
              <p className="mt-1 text-[13px] leading-6 text-muted">{exam.subtitle}</p>
            </div>
            <div className="flex-1 p-5">
              <div className="space-y-2">
                {exam.sections.map((section) => (
                  <div key={section.part} className="flex items-center justify-between text-[13px]">
                    <span className="text-body/85">Part {section.part} · {section.totalQuestions} Qs</span>
                    <span className="font-semibold text-ink">{section.maxMarks} marks</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip"><FileCheck2 size={13} /> 47 questions</span>
                <span className="chip"><ClipboardList size={13} /> Answer key</span>
                <span className="chip"><Trophy size={13} /> Self-evaluation</span>
              </div>
            </div>
            <div className="border-t border-line p-4">
              <button className="btn-primary w-full" onClick={() => navigate(`/exam/run/${exam.id}`)}>
                <Play size={15} /> Start exam <ArrowRight size={15} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <History size={18} className="text-accent-strong" />
          <h2 className="font-display text-xl font-bold text-ink">Recent attempts</h2>
        </div>
        {attempts.length === 0 ? (
          <div className="card p-6 text-center text-sm text-muted">
            No attempts yet. Start your first mock exam above — your score and answer review will appear here.
          </div>
        ) : (
          <div className="space-y-2.5">
            {attempts.map((attempt) => (
              <div key={attempt.id} className="card-white flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-semibold text-ink">{attempt.examTitle}</p>
                  <p className="text-xs text-muted">Submitted on {attempt.submittedAt ? formatDate(attempt.submittedAt) : '—'}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg font-bold text-ink">{Math.min(attempt.totalScore, attempt.maxScore)}<span className="text-xs font-medium text-muted">/{attempt.maxScore}</span></span>
                  <Link to={`/exam/result/${attempt.id}`} className="btn-soft px-3.5 py-2 text-xs">
                    Review <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
