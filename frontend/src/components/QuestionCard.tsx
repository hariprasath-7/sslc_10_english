import { useState } from 'react';
import { Bookmark, Check, ChevronDown, Lightbulb, RotateCcw, X } from 'lucide-react';
import type { FlatQuestion } from '../lib/types';
import { useProgress } from '../store/ProgressContext';
import { cn } from '../lib/utils';

interface QuestionCardProps {
  question: FlatQuestion;
  defaultOpen?: boolean;
  showMeta?: boolean;
}

export function QuestionCard({ question, defaultOpen = false, showMeta = true }: QuestionCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const { progress, recordPractice, toggleBookmark, isBookmarked } = useProgress();
  const result = progress.practice[question.id];
  const bookmarked = isBookmarked(question.id);

  return (
    <article className="card-white overflow-hidden">
      <div className="flex items-start gap-3 p-4 sm:p-5">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent-strong">
          {question.marks}
        </span>
        <div className="min-w-0 flex-1">
          {showMeta && (
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
              Unit {question.unit} · {question.sectionTitle} · {question.marks} marks
            </p>
          )}
          <h3 className="font-display text-[15px] font-semibold leading-snug text-ink sm:text-base">{question.q}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button className="btn-soft px-3 py-1.5 text-xs" onClick={() => setOpen((prev) => !prev)}>
              {open ? 'Hide answer' : 'Show answer'}
              <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} />
            </button>
            <button
              onClick={() => toggleBookmark(question.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                bookmarked ? 'border-[#e3d1b8] bg-accent-soft text-accent-strong' : 'border-line bg-surface-2 text-muted hover:text-ink',
              )}
            >
              <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
              {bookmarked ? 'Saved' : 'Save'}
            </button>
            {result && (
              <span className={cn('inline-flex items-center gap-1 text-xs font-semibold', result.correct ? 'text-success' : 'text-warning')}>
                {result.correct ? <Check size={14} /> : <RotateCcw size={14} />}
                {result.correct ? 'Marked as learnt' : 'Needs practice'}
              </span>
            )}
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-[#fffdf9] p-4 sm:p-5">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-strong">
            <Lightbulb size={13} /> Model answer
          </div>
          <p className="prose-answer">{question.a}</p>
          {question.marks === 5 && (
            <p className="mt-3 rounded-xl bg-accent-soft/60 px-3 py-2 text-xs leading-5 text-muted">
              Tip: For a 5-mark answer, write 100–150 words with a clear opening, 2–3 supporting points and a closing sentence.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
            <button
              className="btn-primary px-3 py-2 text-xs"
              onClick={() => recordPractice(question.id, true)}
            >
              <Check size={14} /> Got it
            </button>
            <button
              className="btn-ghost px-3 py-2 text-xs"
              onClick={() => recordPractice(question.id, false)}
            >
              <X size={14} /> Need more practice
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
