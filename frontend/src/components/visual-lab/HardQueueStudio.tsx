import { useMemo, useState } from 'react';
import { CheckCircle2, Flag, Volume2, XCircle } from 'lucide-react';
import {
  getAntonymMcqs,
  getSynonymMcqs,
  GRAMMAR_MCQS,
  ONE_MARKS,
  SPOT_ERRORS,
  STUDY_ANTONYMS,
  STUDY_SYNONYMS,
} from '../../data/practice';
import { UNITS } from '../../data/units';
import { isSpeechSupported, speakText } from '../../lib/tts';
import type { McqItem } from '../../lib/types';
import { useProgress } from '../../store/ProgressContext';
import { cn } from '../../lib/utils';

type FilterKind = 'all' | 'mcq' | 'spelling' | 'poems';

interface HardEntry {
  id: string;
  kind: 'mcq' | 'spelling' | 'poems';
  title: string;
  subtitle: string;
  mcq?: McqItem;
  word?: string;
}

export function HardQueueStudio({ onJump }: { onJump: (tab: 'memoriter' | 'blueprints') => void }) {
  const { progress, markMastered, clearItemFlag, recordPractice } = useProgress();
  const [filter, setFilter] = useState<FilterKind>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const speechOk = isSpeechSupported();

  const mcqMap = useMemo(() => {
    const all = [...ONE_MARKS, ...GRAMMAR_MCQS, ...SPOT_ERRORS, ...getSynonymMcqs(), ...getAntonymMcqs()];
    return new Map(all.map((item) => [item.id, item]));
  }, []);

  const wordMap = useMemo(() => {
    const map = new Map<string, { word: string; meaning: string; unit: number }>();
    [...STUDY_SYNONYMS, ...STUDY_ANTONYMS].forEach((w) => {
      map.set(w.word.toLowerCase(), w);
    });
    return map;
  }, []);

  const entries = useMemo<HardEntry[]>(() => {
    const masteredSet = new Set(progress.masteredIds);
    const wrongIds = Object.entries(progress.practice)
      .filter(([, r]) => r && r.correct === false)
      .map(([id]) => id);
    const allIds = Array.from(new Set([...progress.hardIds, ...wrongIds])).filter(
      (id) => !masteredSet.has(id),
    );

    return allIds.map((id) => {
      const mcq = mcqMap.get(id);
      if (mcq) {
        return {
          id,
          kind: 'mcq',
          title: mcq.prompt,
          subtitle: `MCQ${mcq.unit ? ` · Unit ${mcq.unit}` : ''}`,
          mcq,
        };
      }
      if (id.startsWith('spell-')) {
        const key = id.replace('spell-', '').toLowerCase();
        const w = wordMap.get(key);
        return {
          id,
          kind: 'spelling',
          title: w ? w.word : key,
          subtitle: w ? `Spelling · ${w.meaning} (Unit ${w.unit})` : 'Spelling practice word',
          word: w?.word ?? key,
        };
      }
      if (id.startsWith('memoriter-u')) {
        const uNum = Number(id.replace('memoriter-u', ''));
        const u = UNITS.find((unit) => unit.id === uNum);
        return {
          id,
          kind: 'poems',
          title: u ? `Memoriter: ${u.poem.title}` : id,
          subtitle: u ? `Unit ${u.id} · ${u.poem.poet}` : 'Memoriter Poem',
        };
      }
      if (id.startsWith('blueprint-u')) {
        const parts = id.split('-');
        const uNum = Number((parts[1] || '').replace('u', ''));
        const sec = parts[2] || 'prose';
        const u = UNITS.find((unit) => unit.id === uNum);
        const title =
          u && sec === 'prose'
            ? u.prose.title
            : u && sec === 'poem'
              ? u.poem.title
              : u
                ? u.supplementary.title
                : id;
        return {
          id,
          kind: 'poems',
          title: `Blueprint: ${title}`,
          subtitle: `Unit ${uNum} · ${sec}`,
        };
      }
      if (id.startsWith('syn-') || id.startsWith('ant-')) {
        const key = id.slice(4).toLowerCase();
        const w = wordMap.get(key);
        return {
          id,
          kind: 'spelling',
          title: w ? w.word : key,
          subtitle: `${id.startsWith('syn-') ? 'Synonym' : 'Antonym'}${w ? ` · ${w.meaning}` : ''}`,
          word: w?.word ?? key,
        };
      }
      return {
        id,
        kind: 'poems',
        title: id,
        subtitle: 'Flagged for review',
      };
    });
  }, [progress.hardIds, progress.masteredIds, progress.practice, mcqMap, wordMap]);

  const filtered = filter === 'all' ? entries : entries.filter((e) => e.kind === filter);

  if (!entries.length) {
    return (
      <div className="card-white p-8 text-center sm:p-12">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-success-soft text-success">
          <CheckCircle2 size={24} />
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold text-ink">Your Hard queue is clear!</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          Any question you miss in Speed Blitz, Spelling Dictation, or Practice — or manually flag as Hard — automatically shows up here for fast revision.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {([
            ['all', `All (${entries.length})`],
            ['mcq', `MCQs (${entries.filter((e) => e.kind === 'mcq').length})`],
            ['spelling', `Words (${entries.filter((e) => e.kind === 'spelling').length})`],
            ['poems', `Poems & Blueprints (${entries.filter((e) => e.kind === 'poems').length})`],
          ] as [FilterKind, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                filter === id
                  ? 'border-ink bg-ink text-surface-2 shadow-sm'
                  : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => {
          const picked = answers[entry.id];
          const mcqAnswered = entry.mcq && picked !== undefined;
          const mcqCorrect = entry.mcq && picked === entry.mcq.answer;
          return (
            <div key={entry.id} className="card-white p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-warning">
                    <Flag size={12} /> {entry.subtitle}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-ink">{entry.title}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {entry.word && speechOk && (
                    <button
                      type="button"
                      onClick={() => speakText(entry.word!, { lang: 'en-IN' })}
                      className="btn-ghost px-3 py-1.5 text-xs"
                    >
                      <Volume2 size={13} /> Hear
                    </button>
                  )}
                  {entry.id.startsWith('memoriter-') && (
                    <button type="button" onClick={() => onJump('memoriter')} className="btn-ghost px-3 py-1.5 text-xs">
                      Open coach
                    </button>
                  )}
                  {entry.id.startsWith('blueprint-') && (
                    <button type="button" onClick={() => onJump('blueprints')} className="btn-ghost px-3 py-1.5 text-xs">
                      Open blueprint
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => markMastered(entry.id)}
                    className="btn border border-success/30 bg-success-soft px-3 py-1.5 text-xs text-success hover:bg-success-soft/80"
                  >
                    <CheckCircle2 size={13} /> Mastered
                  </button>
                  <button
                    type="button"
                    onClick={() => clearItemFlag(entry.id)}
                    className="text-xs font-medium text-muted hover:text-ink"
                  >
                    Dismiss
                  </button>
                </div>
              </div>

              {entry.mcq && (
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {entry.mcq.options.map((opt, optIdx) => {
                    const isPicked = picked === optIdx;
                    const isRight = optIdx === entry.mcq!.answer;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [entry.id]: optIdx }));
                          recordPractice(entry.id, isRight);
                        }}
                        className={cn(
                          'flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors',
                          !mcqAnswered && 'border-line bg-surface hover:border-accent',
                          mcqAnswered && isRight && 'border-success bg-success-soft text-success',
                          mcqAnswered && isPicked && !isRight && 'border-danger bg-danger-soft text-danger',
                          mcqAnswered && !isPicked && !isRight && 'border-line bg-surface opacity-60',
                        )}
                      >
                        <span>{opt}</span>
                        {mcqAnswered && isRight && <CheckCircle2 size={14} />}
                        {mcqAnswered && isPicked && !isRight && <XCircle size={14} />}
                      </button>
                    );
                  })}
                  {mcqAnswered && (
                    <p className={cn('sm:col-span-2 text-xs', mcqCorrect ? 'text-success' : 'text-danger')}>
                      {mcqCorrect ? 'Cleared! Marked right.' : entry.mcq.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
