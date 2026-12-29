import { useMemo, useState } from 'react';
import { ArrowRight, Target, TrendingUp } from 'lucide-react';
import { useProgress } from '../../store/ProgressContext';
import { cn } from '../../lib/utils';

type TargetGoal = 60 | 75 | 90;

interface ScorePart {
  part: string;
  label: string;
  marks: number;
  color: string;
  bg: string;
  focusTip: string;
}

const PARTS: ScorePart[] = [
  { part: 'Part I', label: '14 One-Marks (MCQ)', marks: 14, color: '#8a6a3f', bg: '#efe2d0', focusTip: 'Fastest win via 60s Speed Blitz & Match Pairs.' },
  { part: 'Part II', label: 'Any 10 of 14 (2 Marks)', marks: 20, color: '#4f7a4a', bg: '#e7f0e2', focusTip: 'Lock in Road Map (2m) + Grammar transforms.' },
  { part: 'Part III', label: 'Any 10 of 17 (5 Marks)', marks: 50, color: '#a2752c', bg: '#f6ead2', focusTip: 'Memoriter (5m) + Blueprints + Notice/Ad templates.' },
  { part: 'Part IV', label: 'Both Compulsory (8 Marks)', marks: 16, color: '#b25544', bg: '#f7e4df', focusTip: 'Hints Development & careful unseen reading.' },
];

export function ScoreBoosterChart({
  onJump,
}: {
  onJump: (tab: 'memoriter' | 'grammar' | 'blueprints' | 'games' | 'writing' | 'hard') => void;
}) {
  const { progress, accuracy, practicedCount, hardCount } = useProgress();
  const [goal, setGoal] = useState<TargetGoal>(90);

  const stats = useMemo(() => {
    const memoriterDone = [1, 3, 5, 6].filter((id) =>
      progress.masteredIds.includes(`memoriter-u${id}`),
    ).length;
    const blueprintsDone = progress.masteredIds.filter((id) => id.startsWith('blueprint-')).length;
    const bestExam = progress.examAttempts
      .filter((a) => a.submittedAt)
      .reduce((best, a) => Math.max(best, a.totalScore), 0);

    const part1Est = Math.round(((practicedCount ? accuracy : 35) / 100) * 14);
    const part2Est = Math.round(((Math.min(1, practicedCount / 35) * 0.5 + 0.35) * 20));
    const part3Est = Math.round(((memoriterDone / 4) * 0.35 + Math.min(1, blueprintsDone / 7) * 0.45 + 0.2) * 50);
    const part4Est = Math.round(((Math.min(1, progress.readUnits.length / 7) * 0.5 + 0.35) * 16));
    const rawEst = Math.min(100, part1Est + part2Est + part3Est + part4Est);
    const estimated = bestExam > 0 ? Math.max(bestExam, Math.round((bestExam + rawEst) / 2)) : rawEst;

    return {
      memoriterDone,
      blueprintsDone,
      bestExam,
      estimated,
      partEst: [part1Est, part2Est, part3Est, part4Est],
    };
  }, [progress, accuracy, practicedCount]);

  const gap = Math.max(0, goal - stats.estimated);

  const recommendations = [
    {
      title: 'Lock in Memoriter Poems (5 guaranteed marks)',
      reason: `${stats.memoriterDone}/4 memoriter poems mastered right now.`,
      gain: '+5 easy marks',
      cta: 'Open Memoriter Coach',
      tab: 'memoriter' as const,
    },
    {
      title: 'Master 5-Anchor Paragraph Blueprints',
      reason: `${stats.blueprintsDone}/21 lesson blueprints mastered — huge Part III leverage.`,
      gain: '+15 to +20 marks',
      cta: 'Open Blueprints',
      tab: 'blueprints' as const,
    },
    hardCount > 0
      ? {
          title: `Clear your Hard queue (${hardCount} weak items)`,
          reason: 'Fixing repeated mistakes boosts Part I & II accuracy fastest.',
          gain: '+6 to +10 marks',
          cta: 'Open Hard Queue',
          tab: 'hard' as const,
        }
      : {
          title: 'Use Writing Frame Studio & Road Map',
          reason: 'Format marks (box, heading, signature, directions) are pure bonus marks.',
          gain: '+7 easy marks',
          cta: 'Open Writing Frames',
          tab: 'writing' as const,
        },
  ];

  return (
    <div className="space-y-5">
      <div className="card-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Exam ROI Visualizer · 100 Marks</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">Score-Booster Roadmap</h2>
            <p className="mt-0.5 text-sm text-muted">
              Based on your live progress, see which sections unlock your target fastest.
            </p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-line bg-surface p-1">
            {([60, 75, 90] as TargetGoal[]).map((target) => (
              <button
                key={target}
                type="button"
                onClick={() => setGoal(target)}
                className={cn(
                  'rounded-full px-3.5 py-1 text-xs font-bold transition-colors',
                  goal === target ? 'bg-ink text-surface-2' : 'text-muted hover:text-ink',
                )}
              >
                Target {target}+
              </button>
            ))}
          </div>
        </div>

        {/* Pure SVG 100-Mark Blueprint Stacked Bar */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-ink">SSLC 100-Mark Distribution</span>
            <span className="font-semibold text-accent-strong">
              Estimated readiness: {stats.estimated}/100
              {gap > 0 ? ` · ${gap} marks to ${goal}+` : ' · Target reached!'}
            </span>
          </div>
          <svg viewBox="0 0 800 54" className="w-full" role="img" aria-label="100-mark SSLC blueprint stacked bar">
            {(() => {
              let x = 0;
              return PARTS.map((p) => {
                const width = p.marks * 8;
                const startX = x;
                x += width;
                return (
                  <g key={p.part}>
                    <rect x={startX + 1} y="6" width={width - 2} height="34" rx="8" fill={p.color} />
                    <text
                      x={startX + width / 2}
                      y="27"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#fffaf5"
                    >
                      {p.part} · {p.marks}m
                    </text>
                  </g>
                );
              });
            })()}
          </svg>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((p, idx) => {
            const est = stats.partEst[idx];
            const pct = Math.round((est / p.marks) * 100);
            return (
              <div key={p.part} className="rounded-2xl border border-line bg-surface/75 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: p.color }}>
                    {p.part}
                  </span>
                  <span className="text-xs font-bold text-ink">{est}/{p.marks}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-ink">{p.label}</p>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-line/70">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: p.color }} />
                </div>
                <p className="mt-2 text-[11px] leading-4 text-muted">{p.focusTip}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card-white p-5 sm:p-6">
        <p className="eyebrow mb-3 inline-flex items-center gap-1.5">
          <TrendingUp size={13} /> Top 3 Fastest Mark Gains
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {recommendations.map((rec) => (
            <div key={rec.title} className="flex flex-col rounded-2xl border border-line bg-surface/70 p-4">
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-[11px] font-bold text-success">
                <Target size={11} /> {rec.gain}
              </span>
              <p className="mt-2.5 font-display text-[15px] font-bold leading-snug text-ink">{rec.title}</p>
              <p className="mt-1 flex-1 text-xs leading-5 text-muted">{rec.reason}</p>
              <button
                type="button"
                onClick={() => onJump(rec.tab)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-strong hover:text-ink"
              >
                {rec.cta} <ArrowRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
