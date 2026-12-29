import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Flag,
  Headphones,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { STUDY_ANTONYMS, STUDY_SYNONYMS } from '../../data/practice';
import { UNITS } from '../../data/units';
import { isSpeechSupported, speakText, stopSpeech, VOICE_SPEEDS } from '../../lib/tts';
import { useProgress } from '../../store/ProgressContext';
import { cn } from '../../lib/utils';

type AudioDeck = 'synonyms' | 'antonyms' | 'memoriter';

interface AudioCard {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  meta: string;
  speechFirst: string;
  speechSecond: string;
}

export function TravelAudioPlayer() {
  const { isHard, isMastered, markHard, markMastered } = useProgress();
  const speechOk = isSpeechSupported();

  const [deck, setDeck] = useState<AudioDeck>('synonyms');
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loop, setLoop] = useState(true);
  const [pauseMeaning, setPauseMeaning] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [phase, setPhase] = useState<'idle' | 'word' | 'pause' | 'meaning'>('idle');

  const playingRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const cards = useMemo<AudioCard[]>(() => {
    if (deck === 'synonyms') {
      return STUDY_SYNONYMS.map((w) => ({
        id: `syn-${w.word}`,
        label: 'Synonym',
        primary: w.word,
        secondary: w.meaning,
        meta: `Unit ${w.unit}`,
        speechFirst: w.word,
        speechSecond: `means ${w.meaning}`,
      }));
    }
    if (deck === 'antonyms') {
      return STUDY_ANTONYMS.map((w) => ({
        id: `ant-${w.word}`,
        label: 'Antonym',
        primary: w.word,
        secondary: w.meaning,
        meta: `Unit ${w.unit}`,
        speechFirst: w.word,
        speechSecond: `opposite is ${w.meaning}`,
      }));
    }
    const items: AudioCard[] = [];
    UNITS.filter((u) => u.poem.memoriter).forEach((u) => {
      u.poem.stanzas.forEach((stanza, sIdx) => {
        stanza.lines.forEach((line, lIdx) => {
          items.push({
            id: `memoriter-u${u.id}`,
            label: u.poem.title,
            primary: line,
            secondary: `${stanza.label} · ${u.poem.poet}`,
            meta: `Unit ${u.id} · Line ${lIdx + 1} (S${sIdx + 1})`,
            speechFirst: line,
            speechSecond: '',
          });
        });
      });
    });
    return items;
  }, [deck]);

  const safeIndex = cards.length ? index % cards.length : 0;
  const current = cards[safeIndex];

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopPlayback = () => {
    playingRef.current = false;
    clearTimers();
    stopSpeech();
    setIsPlaying(false);
    setPhase('idle');
  };

  useEffect(() => () => stopPlayback(), []);

  useEffect(() => {
    stopPlayback();
    setIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck]);

  const playCardAt = (targetIdx: number) => {
    if (!playingRef.current || !cards.length) return;
    if (targetIdx >= cards.length) {
      if (loop) {
        targetIdx = 0;
      } else {
        stopPlayback();
        return;
      }
    }
    const card = cards[targetIdx];
    setIndex(targetIdx);
    setPhase('word');

    speakText(card.speechFirst, {
      lang: 'en-IN',
      rate: speed,
      onEnd: () => {
        if (!playingRef.current) return;
        const advance = () => {
          if (!playingRef.current) return;
          setPhase('pause');
          timerRef.current = window.setTimeout(() => playCardAt(targetIdx + 1), 650);
        };

        if (card.speechSecond && pauseMeaning) {
          setPhase('pause');
          timerRef.current = window.setTimeout(() => {
            if (!playingRef.current) return;
            setPhase('meaning');
            speakText(card.speechSecond, {
              lang: 'en-IN',
              rate: speed,
              onEnd: advance,
              onError: advance,
            });
          }, 850);
        } else {
          advance();
        }
      },
      onError: () => {
        stopPlayback();
      },
    });
  };

  const togglePlay = () => {
    if (!speechOk || !cards.length) return;
    if (isPlaying) {
      stopPlayback();
    } else {
      playingRef.current = true;
      setIsPlaying(true);
      playCardAt(safeIndex);
    }
  };

  const jump = (delta: number) => {
    if (!cards.length) return;
    const next = (safeIndex + delta + cards.length) % cards.length;
    clearTimers();
    stopSpeech();
    setIndex(next);
    if (playingRef.current) {
      playCardAt(next);
    } else {
      setPhase('idle');
    }
  };

  const mastered = current ? isMastered(current.id) : false;
  const hard = current ? isHard(current.id) : false;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {([
          ['synonyms', `Synonyms (${STUDY_SYNONYMS.length})`],
          ['antonyms', `Antonyms (${STUDY_ANTONYMS.length})`],
          ['memoriter', 'Memoriter Poems (4)'],
        ] as [AudioDeck, string][]).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setDeck(id)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors',
              deck === id
                ? 'border-ink bg-ink text-surface-2 shadow-sm'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="card-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-strong">
            <Headphones size={13} /> Travel Audio Player
          </span>
          <span className="text-xs font-semibold text-muted">
            {safeIndex + 1} / {cards.length}
          </span>
        </div>

        {current && (
          <div className="mt-6 rounded-2xl border border-line bg-surface/80 px-5 py-8 text-center sm:py-10">
            <p className="eyebrow">{current.label} · {current.meta}</p>
            <p className="mx-auto mt-3 max-w-2xl font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
              {current.primary}
            </p>
            <p
              className={cn(
                'mx-auto mt-3 max-w-xl text-base transition-opacity duration-300',
                phase === 'word' && pauseMeaning && deck !== 'memoriter'
                  ? 'opacity-25 blur-[2px]'
                  : 'opacity-100',
                deck === 'memoriter' ? 'text-sm text-muted' : 'font-medium text-accent-strong',
              )}
            >
              {current.secondary}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => (mastered ? markHard(current.id) : markMastered(current.id))}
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
                  onClick={() => markHard(current.id)}
                  className={cn(
                    'btn border text-xs',
                    hard
                      ? 'border-warning/30 bg-warning-soft text-warning'
                      : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-ink',
                  )}
                >
                  <Flag size={14} /> {hard ? 'In Hard queue' : 'Mark hard'}
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-line/70">
          <div
            className="h-full rounded-full bg-accent-strong transition-all duration-300"
            style={{ width: `${cards.length ? ((safeIndex + 1) / cards.length) * 100 : 0}%` }}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => jump(-1)}
            aria-label="Previous"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition hover:border-accent hover:bg-accent-soft/60"
          >
            <SkipBack size={18} />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            disabled={!speechOk}
            className="inline-flex h-14 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-surface-2 shadow-card transition hover:bg-[#433333] disabled:opacity-50"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            {isPlaying ? 'Pause' : 'Play hands-free'}
          </button>

          <button
            type="button"
            onClick={() => jump(1)}
            aria-label="Next"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition hover:border-accent hover:bg-accent-soft/60"
          >
            <SkipForward size={18} />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
              <Volume2 size={13} /> Speed
            </span>
            <div className="inline-flex rounded-full border border-line bg-surface p-0.5">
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
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {deck !== 'memoriter' && (
              <button
                type="button"
                onClick={() => setPauseMeaning((v) => !v)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                  pauseMeaning
                    ? 'border-accent-strong bg-accent-soft text-ink'
                    : 'border-line bg-surface-2 text-muted',
                )}
              >
                Word → pause → meaning
              </button>
            )}
            <button
              type="button"
              onClick={() => setLoop((v) => !v)}
              className={cn(
                'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                loop
                  ? 'border-accent-strong bg-accent-soft text-ink'
                  : 'border-line bg-surface-2 text-muted',
              )}
            >
              <Repeat size={12} /> Loop {loop ? 'on' : 'off'}
            </button>
          </div>
        </div>

        {!speechOk && (
          <p className="mt-4 rounded-xl bg-warning-soft px-3.5 py-2.5 text-xs text-warning">
            Your browser does not support Web Speech audio playback. You can still browse and mark cards manually.
          </p>
        )}
      </div>
    </div>
  );
}
