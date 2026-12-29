import { useMemo, useState } from 'react';
import { CheckCircle2, Flag, Sparkles, XCircle } from 'lucide-react';
import { UNITS } from '../../data/units';
import { useProgress } from '../../store/ProgressContext';
import { cn } from '../../lib/utils';

type PoemMode = 'rhyme' | 'alliteration' | 'figures';

const RHYME_COLORS = [
  'bg-accent-soft text-accent-strong border-accent/40',
  'bg-success-soft text-success border-success/30',
  'bg-[#e6edf5] text-[#35567a] border-[#35567a]/25',
  'bg-danger-soft text-danger border-danger/25',
  'bg-[#efe8f5] text-[#64427e] border-[#64427e]/25',
  'bg-warning-soft text-warning border-warning/30',
];

function endWordOf(line: string): string {
  const words = line.trim().split(/\s+/);
  const last = words[words.length - 1] ?? '';
  return last.replace(/[^A-Za-z'’-]/g, '');
}

function rhymeKey(word: string): string {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (clean.length <= 2) return clean;
  // Approximate English end-rhyme suffix
  const vowels = clean.match(/[aeiouy][^aeiouy]*$/);
  if (vowels && vowels[0].length >= 2) return vowels[0];
  return clean.slice(-3);
}

function computeStanzaScheme(lines: string[]) {
  const keys = new Map<string, string>();
  const letters = 'ABCDEFGH';
  let nextIdx = 0;

  return lines.map((line) => {
    const word = endWordOf(line);
    const rk = rhymeKey(word);
    let label = keys.get(rk);
    if (!label) {
      label = letters[nextIdx % letters.length];
      keys.set(rk, label);
      nextIdx += 1;
    }
    const colorIdx = Math.max(0, letters.indexOf(label)) % RHYME_COLORS.length;
    return { line, endWord: word, label, color: RHYME_COLORS[colorIdx] };
  });
}

function findAlliterationIndices(line: string): Set<number> {
  const tokens = line.split(/\s+/);
  const byLetter = new Map<string, number[]>();
  tokens.forEach((tok, idx) => {
    const clean = tok.toLowerCase().replace(/[^a-z]/g, '');
    if (clean.length < 2) return;
    const ch = clean[0];
    byLetter.set(ch, [...(byLetter.get(ch) ?? []), idx]);
  });
  const result = new Set<number>();
  byLetter.forEach((indices) => {
    if (indices.length >= 2) {
      indices.forEach((i) => result.add(i));
    }
  });
  return result;
}

export function PoemAppreciationLab() {
  const { recordPractice, markHard, markMastered, isHard, isMastered } = useProgress();
  const [unitId, setUnitId] = useState<number>(1);
  const [mode, setMode] = useState<PoemMode>('rhyme');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const unit = UNITS.find((u) => u.id === unitId) ?? UNITS[0];
  const progressId = `poem-app-u${unit.id}`;
  const mastered = isMastered(progressId);
  const hard = isHard(progressId);

  const allDeviceNames = useMemo(() => {
    const names = new Set<string>();
    UNITS.forEach((u) => u.poem.figures.forEach((f) => names.add(f.device)));
    return Array.from(names);
  }, []);

  const figureChoices = useMemo(() => {
    return unit.poem.figures.map((fig, idx) => {
      const distractors = allDeviceNames
        .filter((d) => d.toLowerCase() !== fig.device.toLowerCase())
        .sort((a, b) => ((a.length + idx * 7) % 11) - ((b.length + idx * 3) % 11))
        .slice(0, 3);
      const opts = [fig.device, ...distractors].sort((a, b) => a.localeCompare(b));
      return { id: `fig-u${unit.id}-${idx}`, ...fig, options: opts };
    });
  }, [unit, allDeviceNames]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {UNITS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setUnitId(item.id);
              setQuizAnswers({});
            }}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
              item.id === unit.id
                ? 'border-ink bg-ink text-surface-2 shadow-sm'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            U{item.id} · {item.poem.title}
          </button>
        ))}
      </div>

      <div className="card-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow">Part II Appreciation · Unit {unit.id}</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">{unit.poem.title}</h2>
            <p className="mt-0.5 text-sm text-muted">
              by {unit.poem.poet}
              {unit.poem.memoriter && (
                <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-accent-strong">
                  Memoriter
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {([
              ['rhyme', 'Rhyme Scheme'],
              ['alliteration', 'Alliteration'],
              ['figures', 'Figures of Speech Quiz'],
            ] as [PoemMode, string][]).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  mode === id
                    ? 'border-accent-strong bg-accent-soft text-ink'
                    : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => (mastered ? markHard(progressId) : markMastered(progressId))}
              className={cn(
                'btn border text-xs',
                mastered
                  ? 'border-success/30 bg-success-soft text-success'
                  : 'border-line bg-surface-2 text-ink hover:border-accent',
              )}
            >
              <CheckCircle2 size={14} /> {mastered ? 'Mastered' : 'Mark mastered'}
            </button>
            {!mastered && (
              <button
                type="button"
                onClick={() => markHard(progressId)}
                className={cn(
                  'btn border text-xs',
                  hard
                    ? 'border-warning/30 bg-warning-soft text-warning'
                    : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-ink',
                )}
              >
                <Flag size={14} /> {hard ? 'Hard' : 'Flag hard'}
              </button>
            )}
          </div>
        </div>

        {mode === 'rhyme' && (
          <div className="mt-5 space-y-4">
            <p className="text-xs text-muted">
              Same color + letter = rhyming end words (approximate visual aid — double-check pronunciation for irregular spellings like <em>love/move</em>).
            </p>
            {unit.poem.stanzas.map((stanza) => {
              const mapped = computeStanzaScheme(stanza.lines);
              const pattern = mapped.map((m) => m.label).join(' ');
              return (
                <div key={stanza.label} className="rounded-2xl border border-line bg-surface/70 p-4 sm:p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="eyebrow">{stanza.label}</p>
                    <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-widest text-surface-2">
                      {pattern}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {mapped.map((row, idx) => (
                      <div key={idx} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2 px-3.5 py-2">
                        <p className="text-sm text-ink">{row.line}</p>
                        <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold', row.color)}>
                          {row.endWord} · {row.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {mode === 'alliteration' && (
          <div className="mt-5 space-y-4">
            <p className="text-xs text-muted">
              Highlighted words share the same starting letter within a line (spot repeated consonant sounds for instant 2-mark alliteration questions).
            </p>
            {unit.poem.stanzas.map((stanza) => (
              <div key={stanza.label} className="rounded-2xl border border-line bg-surface/70 p-4 sm:p-5">
                <p className="eyebrow mb-3">{stanza.label}</p>
                <div className="space-y-2.5">
                  {stanza.lines.map((line, lIdx) => {
                    const tokens = line.split(/\s+/);
                    const hits = findAlliterationIndices(line);
                    return (
                      <p key={lIdx} className="flex flex-wrap gap-x-1.5 gap-y-1 rounded-xl bg-surface-2 px-3.5 py-2.5 text-sm leading-7 text-ink">
                        {tokens.map((tok, tIdx) => {
                          const isHit = hits.has(tIdx);
                          return (
                            <span
                              key={tIdx}
                              className={cn(
                                isHit && 'rounded-md bg-accent-soft px-1.5 font-bold text-accent-strong underline decoration-accent-strong/50',
                              )}
                            >
                              {tok}
                            </span>
                          );
                        })}
                      </p>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {mode === 'figures' && (
          <div className="mt-5 space-y-4">
            {figureChoices.map((item) => {
              const picked = quizAnswers[item.id];
              const isCorrect = picked === item.device;
              return (
                <div key={item.id} className="rounded-2xl border border-line bg-surface/70 p-4 sm:p-5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-strong">
                    <Sparkles size={12} /> Identify the poetic device
                  </p>
                  <p className="mt-2 font-display text-base font-bold text-ink">“{item.line}”</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {item.options.map((opt) => {
                      const active = picked === opt;
                      const right = opt === item.device;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setQuizAnswers((prev) => ({ ...prev, [item.id]: opt }));
                            recordPractice(item.id, right);
                          }}
                          className={cn(
                            'flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors',
                            !picked && 'border-line bg-surface-2 text-ink hover:border-accent',
                            picked && right && 'border-success bg-success-soft text-success',
                            picked && active && !right && 'border-danger bg-danger-soft text-danger',
                            picked && !active && !right && 'border-line bg-surface opacity-55',
                          )}
                        >
                          <span>{opt}</span>
                          {picked && right && <CheckCircle2 size={14} />}
                          {picked && active && !right && <XCircle size={14} />}
                        </button>
                      );
                    })}
                  </div>
                  {picked && (
                    <p className={cn('mt-3 text-xs leading-5', isCorrect ? 'text-success' : 'text-body')}>
                      <strong className="text-ink">{item.device}:</strong> {item.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
