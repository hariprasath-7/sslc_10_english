import { lazy, Suspense, useState } from 'react';
import {
  BookMarked,
  Brain,
  Cloud,
  CloudOff,
  FilePenLine,
  FileText,
  Flag,
  HardDrive,
  Headphones,
  Layers,
  Loader2,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useProgress } from '../store/ProgressContext';
import { cn } from '../lib/utils';

const CramSheetView = lazy(() =>
  import('../components/visual-lab/CramSheetView').then((m) => ({ default: m.CramSheetView })),
);
const HardQueueStudio = lazy(() =>
  import('../components/visual-lab/HardQueueStudio').then((m) => ({ default: m.HardQueueStudio })),
);
const MemoriterCoach = lazy(() =>
  import('../components/visual-lab/MemoriterCoach').then((m) => ({ default: m.MemoriterCoach })),
);
const ParagraphBlueprints = lazy(() =>
  import('../components/visual-lab/ParagraphBlueprints').then((m) => ({ default: m.ParagraphBlueprints })),
);
const PoemAppreciationLab = lazy(() =>
  import('../components/visual-lab/PoemAppreciationLab').then((m) => ({ default: m.PoemAppreciationLab })),
);
const QuickRecallGames = lazy(() =>
  import('../components/visual-lab/QuickRecallGames').then((m) => ({ default: m.QuickRecallGames })),
);
const ScoreBoosterChart = lazy(() =>
  import('../components/visual-lab/ScoreBoosterChart').then((m) => ({ default: m.ScoreBoosterChart })),
);
const TravelAudioPlayer = lazy(() =>
  import('../components/visual-lab/TravelAudioPlayer').then((m) => ({ default: m.TravelAudioPlayer })),
);
const VisualGrammarLab = lazy(() =>
  import('../components/visual-lab/VisualGrammarLab').then((m) => ({ default: m.VisualGrammarLab })),
);
const WritingFrameStudio = lazy(() =>
  import('../components/visual-lab/WritingFrameStudio').then((m) => ({ default: m.WritingFrameStudio })),
);

type LabTab =
  | 'memoriter'
  | 'poemlab'
  | 'grammar'
  | 'blueprints'
  | 'games'
  | 'audio'
  | 'writing'
  | 'hard'
  | 'roi'
  | 'cram';

function TabLoading() {
  return (
    <div className="card-white flex items-center justify-center gap-2 py-14 text-xs font-medium text-muted">
      <Loader2 size={15} className="animate-spin text-accent-strong" /> Loading studio…
    </div>
  );
}

export function VisualLabPage() {
  const [tab, setTab] = useState<LabTab>('memoriter');
  const { syncStatus, hardCount, masteredCount } = useProgress();

  const syncMeta = {
    synced: { icon: <Cloud size={13} />, label: 'Synced to Neon', tone: 'text-success bg-success-soft border-success/25' },
    syncing: { icon: <RefreshCw size={13} className="animate-spin" />, label: 'Syncing…', tone: 'text-accent-strong bg-accent-soft border-accent/30' },
    offline: { icon: <CloudOff size={13} />, label: 'Saved offline', tone: 'text-warning bg-warning-soft border-warning/25' },
    local: { icon: <HardDrive size={13} />, label: 'Saved on device', tone: 'text-muted bg-surface border-line' },
  }[syncStatus];

  const tabs: { id: LabTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'memoriter', label: 'Memoriter Coach', icon: <Brain size={15} /> },
    { id: 'poemlab', label: 'Poem Lab', icon: <Sparkles size={15} /> },
    { id: 'grammar', label: 'Grammar Lab', icon: <Layers size={15} /> },
    { id: 'blueprints', label: 'Blueprints', icon: <BookMarked size={15} /> },
    { id: 'games', label: 'Speed & Match', icon: <Zap size={15} /> },
    { id: 'audio', label: 'Travel Audio', icon: <Headphones size={15} /> },
    { id: 'writing', label: 'Writing & Map', icon: <FilePenLine size={15} /> },
    { id: 'hard', label: 'Hard Queue', icon: <Flag size={15} />, badge: hardCount || undefined },
    { id: 'roi', label: 'Score Booster', icon: <TrendingUp size={15} /> },
    { id: 'cram', label: 'Cram Sheet', icon: <FileText size={15} /> },
  ];

  return (
    <div className="space-y-6">
      <section className="no-print card p-5 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Visual Lab · Study fast, score high</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-ink">Interactive Recall & Grammar Studio</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Learn guaranteed-mark poems, rhyme & poetic devices, visual grammar, 5-anchor blueprints, hands-free audio, writing frames, and a printable exam-eve cram sheet.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold', syncMeta.tone)}>
              {syncMeta.icon} {syncMeta.label}
            </span>
            <span className="chip">Mastered: <strong className="text-ink">{masteredCount}</strong></span>
            <span className="chip">Hard queue: <strong className="text-danger">{hardCount}</strong></span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors',
                tab === item.id
                  ? 'border-ink bg-ink text-surface-2 shadow-sm'
                  : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
              )}
            >
              {item.icon} {item.label}
              {item.badge !== undefined && (
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                    tab === item.id ? 'bg-danger text-white' : 'bg-danger-soft text-danger',
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      <Suspense fallback={<TabLoading />}>
        {tab === 'memoriter' && <MemoriterCoach />}
        {tab === 'poemlab' && <PoemAppreciationLab />}
        {tab === 'grammar' && <VisualGrammarLab />}
        {tab === 'blueprints' && <ParagraphBlueprints />}
        {tab === 'games' && <QuickRecallGames />}
        {tab === 'audio' && <TravelAudioPlayer />}
        {tab === 'writing' && <WritingFrameStudio />}
        {tab === 'hard' && <HardQueueStudio onJump={(next) => setTab(next)} />}
        {tab === 'roi' && <ScoreBoosterChart onJump={(next) => setTab(next)} />}
        {tab === 'cram' && <CramSheetView />}
      </Suspense>
    </div>
  );
}
