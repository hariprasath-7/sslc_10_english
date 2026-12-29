import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Flag, Users } from 'lucide-react';
import { UNITS } from '../../data/units';
import type { SectionKind } from '../../lib/types';
import { useProgress } from '../../store/ProgressContext';
import { cn } from '../../lib/utils';

const SECTION_META: { id: SectionKind; label: string; marks: string }[] = [
  { id: 'prose', label: 'Prose', marks: '5 marks · Part III' },
  { id: 'poem', label: 'Poem', marks: '5 marks · Part III' },
  { id: 'supplementary', label: 'Supplementary', marks: '5 marks · Part III' },
];

const ARC_LABELS = ['Opening', 'Build-up', 'Turning Point', 'Key Moment', 'Message / Moral'];

function extractKeywords(text: string): string[] {
  const stop = new Set([
    'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'when', 'where', 'they',
    'them', 'their', 'about', 'would', 'could', 'should', 'after', 'before', 'because',
    'while', 'which', 'there', 'here', 'been', 'being', 'have', 'were', 'very', 'more',
    'than', 'only', 'also', 'over', 'then', 'upon', 'through', 'even', 'just', 'like',
  ]);
  const words = text
    .split(/[^A-Za-z'’-]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 5 && !stop.has(w.toLowerCase()));
  return Array.from(new Set(words)).slice(0, 3);
}

export function ParagraphBlueprints() {
  const { isHard, isMastered, markHard, markMastered } = useProgress();
  const [unitId, setUnitId] = useState<number>(1);
  const [section, setSection] = useState<SectionKind>('prose');
  const [recallMode, setRecallMode] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState<Record<number, boolean>>({});
  const [showModel, setShowModel] = useState(false);

  const unit = UNITS.find((u) => u.id === unitId) ?? UNITS[0];
  const progressId = `blueprint-u${unit.id}-${section}`;
  const mastered = isMastered(progressId);
  const hard = isHard(progressId);

  const content = useMemo(() => {
    if (section === 'prose') {
      const anchors = (unit.prose.keyPoints.length >= 3 ? unit.prose.keyPoints : unit.prose.summary).slice(0, 5);
      return {
        title: unit.prose.title,
        creator: unit.prose.author,
        theme: unit.prose.theme,
        anchors,
        characters: unit.prose.characters,
        modelQuestion: unit.prose.paragraphQuestions[0] ?? null,
      };
    }
    if (section === 'poem') {
      const anchors = [...unit.poem.summary, ...unit.poem.figures.map((f) => `${f.device}: "${f.line}"`)].slice(0, 5);
      return {
        title: unit.poem.title,
        creator: unit.poem.poet,
        theme: unit.poem.theme,
        anchors,
        characters: [],
        modelQuestion: unit.poem.paragraphQuestions[0] ?? null,
      };
    }
    return {
      title: unit.supplementary.title,
      creator: unit.supplementary.author,
      theme: unit.supplementary.theme,
      anchors: unit.supplementary.summary.slice(0, 5),
      characters: unit.supplementary.characters,
      modelQuestion: unit.supplementary.paragraphQuestions[0] ?? null,
    };
  }, [unit, section]);

  const handleSelectUnit = (id: number) => {
    setUnitId(id);
    setRevealedSteps({});
    setShowModel(false);
  };

  const handleSelectSection = (next: SectionKind) => {
    setSection(next);
    setRevealedSteps({});
    setShowModel(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {UNITS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectUnit(item.id)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
              item.id === unit.id
                ? 'border-ink bg-ink text-surface-2 shadow-sm'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            Unit {item.id}
          </button>
        ))}
      </div>

      <div className="card-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {SECTION_META.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectSection(tab.id)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors',
                    section === tab.id
                      ? 'border-accent-strong bg-accent-soft text-ink'
                      : 'border-line bg-surface text-muted hover:border-accent hover:text-ink',
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">{content.title}</h2>
            <p className="mt-0.5 text-sm text-muted">
              {content.creator} · <span className="text-accent-strong">{content.theme}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setRecallMode((v) => !v);
                setRevealedSteps({});
              }}
              className={cn(
                'btn border text-xs',
                recallMode
                  ? 'border-accent-strong bg-accent-soft text-ink'
                  : 'border-line bg-surface-2 text-ink hover:border-accent',
              )}
            >
              {recallMode ? <Eye size={14} /> : <EyeOff size={14} />}
              {recallMode ? 'Show all anchors' : 'Memory test mode'}
            </button>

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
              <CheckCircle2 size={14} />
              {mastered ? 'Mastered' : 'Mark mastered'}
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
                <Flag size={14} />
                {hard ? 'In Hard queue' : 'Mark hard'}
              </button>
            )}
          </div>
        </div>

        {/* Pure SVG Visual Story Arc */}
        <div className="mt-5 overflow-x-auto pb-1">
          <svg
            viewBox="0 0 820 86"
            className="w-full min-w-[540px]"
            role="img"
            aria-label="5-step paragraph blueprint flow"
          >
            <path
              d="M 65 50 Q 230 12, 410 42 T 755 34"
              fill="none"
              stroke="#e7dccb"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {content.anchors.map((_, idx) => {
              const count = Math.max(1, content.anchors.length - 1);
              const x = 65 + (idx / count) * 690;
              const y = idx === 2 ? 32 : idx === 1 || idx === 3 ? 38 : 48;
              return (
                <g key={idx}>
                  <circle cx={x} cy={y} r="14" fill="#302424" />
                  <text x={x} y={y + 4.5} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fffaf5">
                    {idx + 1}
                  </text>
                  <text x={x} y={y + 30} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#8a7c6f">
                    {ARC_LABELS[idx] ?? `Point ${idx + 1}`}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* 5 Visual Anchor Cards */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {content.anchors.map((point, idx) => {
            const hidden = recallMode && !revealedSteps[idx];
            const keywords = extractKeywords(point);
            return (
              <div
                key={`${unit.id}-${section}-${idx}`}
                className="flex flex-col rounded-2xl border border-line bg-surface/75 p-4 transition-colors hover:border-accent"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-surface-2">
                    {idx + 1}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    {ARC_LABELS[idx] ?? `Anchor ${idx + 1}`}
                  </span>
                </div>

                {hidden ? (
                  <button
                    type="button"
                    onClick={() => setRevealedSteps((prev) => ({ ...prev, [idx]: true }))}
                    className="mt-3 flex-1 rounded-xl border border-dashed border-accent-strong/50 bg-accent-soft/60 px-3 py-5 text-center text-xs font-semibold text-accent-strong transition-colors hover:border-ink hover:bg-accent-soft"
                  >
                    Recall this point first, then tap to reveal
                  </button>
                ) : (
                  <>
                    <p className="mt-3 flex-1 text-sm leading-6 text-ink">{point}</p>
                    {keywords.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {keywords.map((kw) => (
                          <span
                            key={kw}
                            className="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent-strong"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Character Map Pills */}
        {content.characters.length > 0 && (
          <div className="mt-5 rounded-2xl border border-line bg-surface/55 p-4">
            <p className="eyebrow mb-3 inline-flex items-center gap-1.5">
              <Users size={13} /> Character Map
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {content.characters.map((ch) => (
                <div key={ch.name} className="rounded-xl border border-line bg-surface-2 px-3.5 py-3">
                  <p className="font-display text-sm font-bold text-ink">{ch.name}</p>
                  <p className="text-[11px] font-semibold text-accent-strong">{ch.role}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{ch.traits}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expandable Model Paragraph */}
        {content.modelQuestion && (
          <div className="mt-5 rounded-2xl border border-line bg-surface-2 p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow">Exam Model Paragraph · 5 marks</p>
                <p className="mt-1 text-sm font-semibold text-ink">{content.modelQuestion.q}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowModel((v) => !v)}
                className="btn-ghost shrink-0 text-xs"
              >
                {showModel ? <EyeOff size={14} /> : <Eye size={14} />}
                {showModel ? 'Hide model answer' : 'Compare with model answer'}
              </button>
            </div>
            {showModel && (
              <p className="mt-3 whitespace-pre-line border-t border-line pt-3 text-sm leading-7 text-body">
                {content.modelQuestion.a}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
