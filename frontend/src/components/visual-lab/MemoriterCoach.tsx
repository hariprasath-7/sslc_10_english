import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { UNITS } from '../../data/units';
import { isSpeechSupported, speakText, stopSpeech, VOICE_SPEEDS } from '../../lib/tts';
import { useProgress } from '../../store/ProgressContext';
import { cn } from '../../lib/utils';

type RecallLevel = 'read' | 'keywords' | 'initials' | 'blank';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'of', 'to', 'in', 'on', 'at', 'for', 'by',
  'with', 'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'it', 'its', 'we',
  'us', 'our', 'you', 'your', 'they', 'their', 'he', 'him', 'his', 'she', 'her',
  'i', 'me', 'my', 'that', 'this', 'those', 'these', 'not', 'no', 'so', 'if', 'all',
  'can', 'will', 'may', 'do', 'does', 'did', 'has', 'have', 'had', 'who', 'what',
  'when', 'where', 'how', 'than', 'more', 'only',
]);

const LEVELS: { id: RecallLevel; label: string; hint: string }[] = [
  { id: 'read', label: '1. Read', hint: 'See the full poem & listen along' },
  { id: 'keywords', label: '2. Hide key words', hint: 'Tap any hidden word to peek' },
  { id: 'initials', label: '3. First letters', hint: 'Recall using first-letter clues' },
  { id: 'blank', label: '4. Exam recall', hint: 'Full memory check for 5/5 marks' },
];

function splitWord(token: string) {
  const match = token.match(/^([^A-Za-z0-9'’-]*)(.*?)([^A-Za-z0-9'’-]*)$/);
  if (!match) return { lead: '', core: token, trail: '' };
  return { lead: match[1], core: match[2], trail: match[3] };
}

function shouldHideWord(token: string, tokenIndex: number, totalTokens: number, level: RecallLevel): boolean {
  if (level === 'read') return false;
  const { core } = splitWord(token);
  const clean = core.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return false;
  if (level === 'blank') return true;
  if (tokenIndex === totalTokens - 1) return true; // rhyming end word
  if (level === 'keywords') return !STOP_WORDS.has(clean) && clean.length >= 5;
  // initials level hides all non-stop words length >= 3
  return !STOP_WORDS.has(clean) && clean.length >= 3;
}

export function MemoriterCoach() {
  const memoriterUnits = useMemo(() => UNITS.filter((unit) => unit.poem.memoriter), []);
  const { isHard, isMastered, markHard, markMastered } = useProgress();

  const [selectedUnitId, setSelectedUnitId] = useState<number>(memoriterUnits[0]?.id ?? 1);
  const [level, setLevel] = useState<RecallLevel>('keywords');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [speed, setSpeed] = useState(1.0);
  const [playingLineKey, setPlayingLineKey] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const playAllRef = useRef(false);

  const unit = memoriterUnits.find((item) => item.id === selectedUnitId) ?? memoriterUnits[0];
  const progressId = `memoriter-u${unit.id}`;
  const speechOk = isSpeechSupported();

  const flatLines = useMemo(() => {
    const lines: { key: string; stanzaLabel: string; text: string }[] = [];
    unit.poem.stanzas.forEach((stanza, sIdx) => {
      stanza.lines.forEach((text, lIdx) => {
        lines.push({ key: `${sIdx}-${lIdx}`, stanzaLabel: stanza.label, text });
      });
    });
    return lines;
  }, [unit]);

  useEffect(() => {
    setRevealed({});
    playAllRef.current = false;
    setIsPlayingAll(false);
    setPlayingLineKey(null);
    stopSpeech();
  }, [selectedUnitId]);

  useEffect(() => {
    setRevealed({});
  }, [level]);

  useEffect(() => () => {
    playAllRef.current = false;
    stopSpeech();
  }, []);

  const toggleWord = (wordKey: string) => {
    setRevealed((prev) => ({ ...prev, [wordKey]: !prev[wordKey] }));
  };

  const revealStanza = (sIdx: number, lineCount: number) => {
    setRevealed((prev) => {
      const next = { ...prev };
      unit.poem.stanzas[sIdx].lines.forEach((line, lIdx) => {
        const tokens = line.split(/\s+/);
        tokens.forEach((_, tIdx) => {
          next[`${sIdx}-${lIdx}-${tIdx}`] = true;
        });
      });
      return next;
    });
    void lineCount;
  };

  const handleStop = () => {
    playAllRef.current = false;
    setIsPlayingAll(false);
    setPlayingLineKey(null);
    stopSpeech();
  };

  const speakLine = (key: string, text: string) => {
    playAllRef.current = false;
    setIsPlayingAll(false);
    setPlayingLineKey(key);
    speakText(text, {
      lang: 'en-IN',
      rate: speed,
      onEnd: () => setPlayingLineKey((curr) => (curr === key ? null : curr)),
      onError: () => setPlayingLineKey(null),
    });
  };

  const playAllFrom = (index: number) => {
    if (!playAllRef.current || index >= flatLines.length) {
      playAllRef.current = false;
      setIsPlayingAll(false);
      setPlayingLineKey(null);
      return;
    }
    const current = flatLines[index];
    setPlayingLineKey(current.key);
    speakText(current.text, {
      lang: 'en-IN',
      rate: speed,
      onEnd: () => playAllFrom(index + 1),
      onError: () => handleStop(),
    });
  };

  const togglePlayAll = () => {
    if (isPlayingAll) {
      handleStop();
      return;
    }
    playAllRef.current = true;
    setIsPlayingAll(true);
    playAllFrom(0);
  };

  const hiddenCount = useMemo(() => {
    let total = 0;
    let shown = 0;
    unit.poem.stanzas.forEach((stanza, sIdx) => {
      stanza.lines.forEach((line, lIdx) => {
        const tokens = line.split(/\s+/);
        tokens.forEach((token, tIdx) => {
          if (shouldHideWord(token, tIdx, tokens.length, level)) {
            total += 1;
            if (revealed[`${sIdx}-${lIdx}-${tIdx}`]) shown += 1;
          }
        });
      });
    });
    return { total, shown };
  }, [unit, level, revealed]);

  const mastered = isMastered(progressId);
  const hard = isHard(progressId);

  return (
    <div className="space-y-5">
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {memoriterUnits.map((item) => {
          const itemId = `memoriter-u${item.id}`;
          const active = item.id === unit.id;
          const itemMastered = isMastered(itemId);
          const itemHard = isHard(itemId);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedUnitId(item.id)}
              className={cn(
                'rounded-2xl border p-4 text-left transition-all',
                active
                  ? 'border-ink bg-ink text-surface-2 shadow-sm'
                  : 'border-line bg-surface-2 text-ink hover:border-accent hover:bg-surface',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={cn('text-[10px] font-bold uppercase tracking-[0.16em]', active ? 'text-accent' : 'text-muted')}>
                  Unit {item.id} · 5 marks
                </span>
                {itemMastered && <CheckCircle2 size={14} className={active ? 'text-success-soft' : 'text-success'} />}
                {!itemMastered && itemHard && <Flag size={14} className={active ? 'text-warning-soft' : 'text-warning'} />}
              </div>
              <p className="mt-1.5 font-display text-[15px] font-bold leading-snug">{item.poem.title}</p>
              <p className={cn('mt-0.5 text-xs', active ? 'text-surface-2/70' : 'text-muted')}>{item.poem.poet}</p>
            </button>
          );
        })}
      </div>

      <div className="card-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow">Guaranteed 5 marks · Unit {unit.id}</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">{unit.poem.title}</h2>
            <p className="mt-0.5 text-sm text-muted">by {unit.poem.poet}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {speechOk && (
              <>
                <div className="inline-flex items-center rounded-full border border-line bg-surface p-0.5">
                  {VOICE_SPEEDS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSpeed(opt.rate)}
                      className={cn(
                        'rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors',
                        speed === opt.rate ? 'bg-ink text-surface-2' : 'text-muted hover:text-ink',
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={togglePlayAll}
                  className={cn('btn', isPlayingAll ? 'bg-danger text-white hover:bg-danger/90' : 'btn-primary')}
                >
                  {isPlayingAll ? <Square size={14} /> : <Play size={14} />}
                  {isPlayingAll ? 'Stop audio' : 'Listen all'}
                </button>
              </>
            )}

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

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLevel(opt.id)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  level === opt.id
                    ? 'border-accent-strong bg-accent-soft text-ink'
                    : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-ink',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {level !== 'read' && (
            <div className="flex items-center gap-2 text-xs text-muted">
              <span>
                Revealed <strong className="text-ink">{hiddenCount.shown}</strong> / {hiddenCount.total}
              </span>
              <button
                type="button"
                onClick={() => setRevealed({})}
                className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink hover:border-accent"
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>
          )}
        </div>

        <p className="mt-2 text-xs text-muted">
          {LEVELS.find((l) => l.id === level)?.hint}
          {!speechOk && ' · Audio read-along is unavailable in this browser.'}
        </p>

        <div className="mt-5 space-y-5">
          {unit.poem.stanzas.map((stanza, sIdx) => (
            <div key={stanza.label} className="rounded-2xl border border-line bg-surface/65 p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow">{stanza.label}</p>
                {level !== 'read' && (
                  <button
                    type="button"
                    onClick={() => revealStanza(sIdx, stanza.lines.length)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-strong hover:underline"
                  >
                    <Eye size={13} /> Reveal stanza
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {stanza.lines.map((line, lIdx) => {
                  const lineKey = `${sIdx}-${lIdx}`;
                  const tokens = line.split(/\s+/);
                  const lineActive = playingLineKey === lineKey;
                  return (
                    <div
                      key={lineKey}
                      className={cn(
                        'flex items-start gap-2.5 rounded-xl px-2.5 py-2 transition-colors',
                        lineActive && 'bg-accent-soft/80 ring-1 ring-accent',
                      )}
                    >
                      {speechOk && (
                        <button
                          type="button"
                          onClick={() => (lineActive ? handleStop() : speakLine(lineKey, line))}
                          aria-label={lineActive ? 'Stop line audio' : `Listen to line ${lIdx + 1}`}
                          className={cn(
                            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                            lineActive
                              ? 'border-ink bg-ink text-surface-2'
                              : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-ink',
                          )}
                        >
                          {lineActive ? <Square size={10} /> : <Volume2 size={12} />}
                        </button>
                      )}
                      <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1.5 font-display text-[15px] leading-7 text-ink sm:text-base">
                        {tokens.map((token, tIdx) => {
                          const wordKey = `${sIdx}-${lIdx}-${tIdx}`;
                          const hidden = shouldHideWord(token, tIdx, tokens.length, level);
                          const isShown = !hidden || Boolean(revealed[wordKey]);
                          const { lead, core, trail } = splitWord(token);

                          if (!hidden) {
                            return <span key={wordKey}>{token}</span>;
                          }

                          if (isShown) {
                            return (
                              <button
                                key={wordKey}
                                type="button"
                                onClick={() => toggleWord(wordKey)}
                                className="rounded-md bg-success-soft px-1.5 py-0.5 font-semibold text-success transition-colors hover:bg-success-soft/70"
                                title="Tap to hide again"
                              >
                                {token}
                              </button>
                            );
                          }

                          const hintText =
                            level === 'initials'
                              ? `${core[0]}${'·'.repeat(Math.max(2, Math.min(6, core.length - 1)))}`
                              : '\u00A0'.repeat(Math.max(4, Math.min(10, core.length)));

                          return (
                            <button
                              key={wordKey}
                              type="button"
                              onClick={() => toggleWord(wordKey)}
                              className="inline-flex items-center rounded-md border border-dashed border-accent-strong/50 bg-accent-soft/80 px-1.5 py-0.5 font-mono text-[13px] font-semibold text-accent-strong transition-colors hover:border-ink hover:bg-accent-soft"
                              title="Tap to reveal word"
                            >
                              {lead}
                              <span>{hintText}</span>
                              {trail}
                            </button>
                          );
                        })}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {level !== 'read' && hiddenCount.shown === hiddenCount.total && hiddenCount.total > 0 && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-success/25 bg-success-soft px-4 py-3 text-xs font-medium text-success">
            <span className="inline-flex items-center gap-2">
              <EyeOff size={14} /> All words checked! Ready to jump to the next recall level or mark this poem mastered.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
