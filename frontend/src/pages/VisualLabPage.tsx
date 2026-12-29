import { useState } from 'react';
import { Brain, Cloud, CloudOff, HardDrive, Layers, RefreshCw } from 'lucide-react';
import { MemoriterCoach } from '../components/visual-lab/MemoriterCoach';
import { VisualGrammarLab } from '../components/visual-lab/VisualGrammarLab';
import { useProgress } from '../store/ProgressContext';
import { cn } from '../lib/utils';

type LabTab = 'memoriter' | 'grammar';

export function VisualLabPage() {
  const [tab, setTab] = useState<LabTab>('memoriter');
  const { syncStatus, hardCount, masteredCount } = useProgress();

  const syncMeta = {
    synced: { icon: <Cloud size={13} />, label: 'Synced to Neon', tone: 'text-success bg-success-soft border-success/25' },
    syncing: { icon: <RefreshCw size={13} className="animate-spin" />, label: 'Syncing…', tone: 'text-accent-strong bg-accent-soft border-accent/30' },
    offline: { icon: <CloudOff size={13} />, label: 'Saved offline', tone: 'text-warning bg-warning-soft border-warning/25' },
    local: { icon: <HardDrive size={13} />, label: 'Saved on device', tone: 'text-muted bg-surface border-line' },
  }[syncStatus];

  return (
    <div className="space-y-6">
      <section className="card p-5 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Visual Lab · Study fast, score high</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-ink">Interactive Recall & Grammar Studio</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Learn guaranteed-mark poems with progressive word recall and audio, and lock in SSLC grammar rules with color-coded interactive diagrams.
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
          <button
            type="button"
            onClick={() => setTab('memoriter')}
            className={cn(
              'btn border',
              tab === 'memoriter'
                ? 'border-ink bg-ink text-surface-2'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            <Brain size={16} /> Memoriter Poem Coach
          </button>
          <button
            type="button"
            onClick={() => setTab('grammar')}
            className={cn(
              'btn border',
              tab === 'grammar'
                ? 'border-ink bg-ink text-surface-2'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            <Layers size={16} /> Visual Grammar Lab
          </button>
        </div>
      </section>

      {tab === 'memoriter' ? <MemoriterCoach /> : <VisualGrammarLab />}
    </div>
  );
}
