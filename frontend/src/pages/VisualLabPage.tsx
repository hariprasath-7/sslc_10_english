import { useState } from 'react';
import { BookMarked, Brain, Cloud, CloudOff, HardDrive, Layers, RefreshCw, Zap } from 'lucide-react';
import { MemoriterCoach } from '../components/visual-lab/MemoriterCoach';
import { ParagraphBlueprints } from '../components/visual-lab/ParagraphBlueprints';
import { QuickRecallGames } from '../components/visual-lab/QuickRecallGames';
import { VisualGrammarLab } from '../components/visual-lab/VisualGrammarLab';
import { useProgress } from '../store/ProgressContext';
import { cn } from '../lib/utils';

type LabTab = 'memoriter' | 'grammar' | 'blueprints' | 'games';

export function VisualLabPage() {
  const [tab, setTab] = useState<LabTab>('memoriter');
  const { syncStatus, hardCount, masteredCount } = useProgress();

  const syncMeta = {
    synced: { icon: <Cloud size={13} />, label: 'Synced to Neon', tone: 'text-success bg-success-soft border-success/25' },
    syncing: { icon: <RefreshCw size={13} className="animate-spin" />, label: 'Syncing…', tone: 'text-accent-strong bg-accent-soft border-accent/30' },
    offline: { icon: <CloudOff size={13} />, label: 'Saved offline', tone: 'text-warning bg-warning-soft border-warning/25' },
    local: { icon: <HardDrive size={13} />, label: 'Saved on device', tone: 'text-muted bg-surface border-line' },
  }[syncStatus];

  const tabs: { id: LabTab; label: string; icon: React.ReactNode }[] = [
    { id: 'memoriter', label: 'Memoriter Coach', icon: <Brain size={16} /> },
    { id: 'grammar', label: 'Visual Grammar Lab', icon: <Layers size={16} /> },
    { id: 'blueprints', label: 'Paragraph Blueprints', icon: <BookMarked size={16} /> },
    { id: 'games', label: 'Speed & Match Games', icon: <Zap size={16} /> },
  ];

  return (
    <div className="space-y-6">
      <section className="card p-5 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Visual Lab · Study fast, score high</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-ink">Interactive Recall & Grammar Studio</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Learn guaranteed-mark poems, visual grammar rules, 5-anchor paragraph blueprints, and rapid-fire recall games — all synced automatically with your progress.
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
                'btn border',
                tab === item.id
                  ? 'border-ink bg-ink text-surface-2'
                  : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
              )}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>
      </section>

      {tab === 'memoriter' && <MemoriterCoach />}
      {tab === 'grammar' && <VisualGrammarLab />}
      {tab === 'blueprints' && <ParagraphBlueprints />}
      {tab === 'games' && <QuickRecallGames />}
    </div>
  );
}
