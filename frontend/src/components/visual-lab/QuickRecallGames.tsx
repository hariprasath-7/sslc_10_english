import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Eye,
  Flame,
  Keyboard,
  Play,
  RotateCcw,
  Shuffle,
  Timer,
  Trophy,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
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
import { isSpeechSupported, speakText, stopSpeech, VOICE_SPEEDS } from '../../lib/tts';
import type { McqItem } from '../../lib/types';
import { useProgress } from '../../store/ProgressContext';
import { cn } from '../../lib/utils';

type GameMode = 'blitz' | 'match' | 'spelling';
type MatchDeck = 'synonyms' | 'antonyms' | 'poets';

const BEST_BLITZ_KEY = 'magizh_best_blitz_v1';

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function loadBestBlitz(): number {
  try {
    return Number(localStorage.getItem(BEST_BLITZ_KEY) || 0) || 0;
  } catch {
    return 0;
  }
}

function saveBestBlitz(score: number) {
  try {
    localStorage.setItem(BEST_BLITZ_KEY, String(score));
  } catch {
    // ignore storage errors
  }
}

function SpeedBlitzGame() {
  const { recordPractice } = useProgress();
  const pool = useMemo<McqItem[]>(
    () => [...ONE_MARKS, ...GRAMMAR_MCQS, ...SPOT_ERRORS, ...getSynonymMcqs(), ...getAntonymMcqs()],
    [],
  );

  const [deck, setDeck] = useState<McqItem[]>([]);
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [best, setBest] = useState(loadBestBlitz);
  const [feedback, setFeedback] = useState<{ chosen: number; ok: boolean } | null>(null);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      setFinished(true);
      setBest((prev) => {
        const next = Math.max(prev, score);
        saveBestBlitz(next);
        return next;
      });
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [running, timeLeft, score]);

  const start = () => {
    setDeck(shuffle(pool));
    setIdx(0);
    setTimeLeft(60);
    setScore(0);
    setStreak(0);
    setCorrect(0);
    setWrong(0);
    setFeedback(null);
    setFinished(false);
    setRunning(true);
  };

  const current = deck[idx % Math.max(1, deck.length)];

  const answer = (choiceIdx: number) => {
    if (!running || !current || feedback) return;
    const ok = choiceIdx === current.answer;
    setFeedback({ chosen: choiceIdx, ok });
    recordPractice(current.id, ok);
    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setCorrect((c) => c + 1);
      setScore((s) => s + 10 + Math.min(nextStreak, 5) * 2);
    } else {
      setStreak(0);
      setWrong((w) => w + 1);
    }
    window.setTimeout(() => {
      setFeedback(null);
      setIdx((i) => i + 1);
    }, ok ? 380 : 750);
  };

  if (!running && !finished) {
    return (
      <div className="card-white p-6 text-center sm:p-10">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent-strong">
          <Zap size={22} />
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold text-ink">60-Second Part I Speed Blitz</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          Rapid-fire drill across Synonyms, Antonyms, One-Marks, Grammar, and Spot the Errors. Wrong answers automatically go to your Hard queue.
        </p>
        {best > 0 && (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1 text-xs font-semibold text-warning">
            <Trophy size={13} /> Personal best: {best} pts
          </p>
        )}
        <div className="mt-6">
          <button type="button" onClick={start} className="btn-primary px-6 py-3">
            <Play size={16} /> Start 60s Blitz
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const total = correct + wrong;
    const acc = total ? Math.round((correct / total) * 100) : 0;
    return (
      <div className="card-white p-6 text-center sm:p-10">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-success-soft text-success">
          <Trophy size={22} />
        </span>
        <p className="eyebrow mt-4">Time up!</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-ink">{score} points</h2>
        <div className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-3">
          <div className="rounded-xl border border-line bg-surface p-3">
            <p className="font-display text-xl font-bold text-success">{correct}</p>
            <p className="text-[11px] text-muted">Correct</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-3">
            <p className="font-display text-xl font-bold text-danger">{wrong}</p>
            <p className="text-[11px] text-muted">Added to Hard</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-3">
            <p className="font-display text-xl font-bold text-ink">{acc}%</p>
            <p className="text-[11px] text-muted">Accuracy</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-muted">Personal best: <strong className="text-ink">{best} pts</strong></p>
        <div className="mt-6">
          <button type="button" onClick={start} className="btn-primary px-6 py-3">
            <RotateCcw size={15} /> Play again
          </button>
        </div>
      </div>
    );
  }

  const pct = Math.max(0, (timeLeft / 60) * 100);

  return (
    <div className="card-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold',
              timeLeft <= 10
                ? 'border-danger/30 bg-danger-soft text-danger'
                : 'border-line bg-surface text-ink',
            )}
          >
            <Timer size={13} /> {timeLeft}s
          </span>
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2.5 py-1 text-xs font-bold text-warning">
              <Flame size={12} /> {streak} streak
            </span>
          )}
        </div>
        <p className="text-sm font-bold text-ink">Score: {score}</p>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line/70">
        <div
          className={cn('h-full rounded-full transition-all duration-1000 linear', timeLeft <= 10 ? 'bg-danger' : 'bg-accent-strong')}
          style={{ width: `${pct}%` }}
        />
      </div>

      {current && (
        <div className="mt-6">
          <p className="eyebrow">Question {idx + 1}</p>
          <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-ink">{current.prompt}</h3>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {current.options.map((opt, optIdx) => {
              const isChosen = feedback?.chosen === optIdx;
              const isCorrect = optIdx === current.answer;
              return (
                <button
                  key={`${current.id}-${optIdx}`}
                  type="button"
                  onClick={() => answer(optIdx)}
                  disabled={Boolean(feedback)}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all',
                    !feedback && 'border-line bg-surface-2 text-ink hover:border-accent hover:bg-accent-soft/50',
                    feedback && isCorrect && 'border-success bg-success-soft text-success',
                    feedback && isChosen && !isCorrect && 'border-danger bg-danger-soft text-danger',
                    feedback && !isChosen && !isCorrect && 'border-line bg-surface opacity-55',
                  )}
                >
                  <span>{opt}</span>
                  {feedback && isCorrect && <CheckCircle2 size={16} className="shrink-0" />}
                  {feedback && isChosen && !isCorrect && <XCircle size={16} className="shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface PairItem {
  id: string;
  left: string;
  right: string;
}

function MatchPairsGame() {
  const { markMastered } = useProgress();
  const [deckKind, setDeckKind] = useState<MatchDeck>('synonyms');
  const [roundSeed, setRoundSeed] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
  const [moves, setMoves] = useState(0);

  const pairs = useMemo<PairItem[]>(() => {
    if (deckKind === 'synonyms') {
      return shuffle(STUDY_SYNONYMS)
        .slice(0, 6)
        .map((w) => ({ id: `syn-${w.word}`, left: w.word, right: w.meaning }));
    }
    if (deckKind === 'antonyms') {
      return shuffle(STUDY_ANTONYMS)
        .slice(0, 6)
        .map((w) => ({ id: `ant-${w.word}`, left: w.word, right: w.meaning }));
    }
    return shuffle(UNITS)
      .slice(0, 6)
      .map((u) => ({ id: `poet-u${u.id}`, left: u.poem.title, right: u.poem.poet }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckKind, roundSeed]);

  const rightItems = useMemo(() => shuffle(pairs), [pairs]);

  const reset = (nextDeck?: MatchDeck) => {
    if (nextDeck) setDeckKind(nextDeck);
    setRoundSeed((s) => s + 1);
    setSelectedLeft(null);
    setMatched([]);
    setWrongPair(null);
    setMoves(0);
  };

  const handleRightTap = (rightId: string) => {
    if (!selectedLeft || matched.includes(rightId)) return;
    setMoves((m) => m + 1);
    if (selectedLeft === rightId) {
      setMatched((prev) => [...prev, rightId]);
      markMastered(rightId);
      setSelectedLeft(null);
      setWrongPair(null);
    } else {
      setWrongPair({ left: selectedLeft, right: rightId });
      window.setTimeout(() => setWrongPair(null), 500);
    }
  };

  const done = matched.length === pairs.length && pairs.length > 0;

  return (
    <div className="card-white p-5 sm:p-6">
      <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Active Recall Matching</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">Match the Pairs</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {([
            ['synonyms', 'Synonyms'],
            ['antonyms', 'Antonyms'],
            ['poets', 'Poem ↔ Poet'],
          ] as [MatchDeck, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => reset(id)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                deckKind === id
                  ? 'border-ink bg-ink text-surface-2'
                  : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-ink',
              )}
            >
              {label}
            </button>
          ))}
          <button type="button" onClick={() => reset()} className="btn-ghost px-3 py-1.5 text-xs">
            <Shuffle size={13} /> New round
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted">
        <span>Matched: <strong className="text-ink">{matched.length}</strong> / {pairs.length}</span>
        <span>Moves: <strong className="text-ink">{moves}</strong></span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="eyebrow">{deckKind === 'poets' ? 'Poem' : 'Word'}</p>
          {pairs.map((item) => {
            const isMatched = matched.includes(item.id);
            const isSelected = selectedLeft === item.id;
            const isWrong = wrongPair?.left === item.id;
            return (
              <button
                key={`L-${item.id}`}
                type="button"
                disabled={isMatched}
                onClick={() => setSelectedLeft(item.id)}
                className={cn(
                  'w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all',
                  isMatched && 'border-success/30 bg-success-soft text-success opacity-75',
                  !isMatched && isWrong && 'border-danger bg-danger-soft text-danger',
                  !isMatched && !isWrong && isSelected && 'border-ink bg-ink text-surface-2',
                  !isMatched && !isWrong && !isSelected && 'border-line bg-surface-2 text-ink hover:border-accent',
                )}
              >
                {item.left}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <p className="eyebrow">{deckKind === 'poets' ? 'Poet' : deckKind === 'antonyms' ? 'Opposite' : 'Meaning'}</p>
          {rightItems.map((item) => {
            const isMatched = matched.includes(item.id);
            const isWrong = wrongPair?.right === item.id;
            return (
              <button
                key={`R-${item.id}`}
                type="button"
                disabled={isMatched || !selectedLeft}
                onClick={() => handleRightTap(item.id)}
                className={cn(
                  'w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all',
                  isMatched && 'border-success/30 bg-success-soft text-success opacity-75',
                  !isMatched && isWrong && 'border-danger bg-danger-soft text-danger',
                  !isMatched && !isWrong && selectedLeft && 'border-line bg-surface-2 text-ink hover:border-accent hover:bg-accent-soft/50',
                  !isMatched && !isWrong && !selectedLeft && 'border-line bg-surface/60 text-muted',
                )}
              >
                {item.right}
              </button>
            );
          })}
        </div>
      </div>

      {done && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success/25 bg-success-soft px-4 py-3 text-sm font-medium text-success">
          <span className="inline-flex items-center gap-2">
            <Trophy size={16} /> Round cleared in {moves} moves! All matched pairs marked mastered.
          </span>
          <button type="button" onClick={() => reset()} className="rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-surface-2">
            Play next round
          </button>
        </div>
      )}
    </div>
  );
}

function SpellingDictationGame() {
  const { recordPractice } = useProgress();
  const speechOk = isSpeechSupported();

  const words = useMemo(
    () =>
      shuffle(
        [...STUDY_SYNONYMS, ...STUDY_ANTONYMS].filter((w) => /^[A-Za-z]+$/.test(w.word)),
      ),
    [],
  );

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [speed, setSpeed] = useState(1.0);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const current = words[index % Math.max(1, words.length)];

  useEffect(() => () => stopSpeech(), []);

  const hearWord = () => {
    if (!current) return;
    speakText(current.word, { lang: 'en-IN', rate: speed });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!current || !input.trim() || result) return;
    const ok = input.trim().toLowerCase() === current.word.toLowerCase();
    setResult(ok ? 'correct' : 'wrong');
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    recordPractice(`spell-${current.word.toLowerCase()}`, ok);
  };

  const nextWord = () => {
    stopSpeech();
    setInput('');
    setResult(null);
    setShowHint(false);
    setIndex((i) => i + 1);
  };

  if (!current) return null;

  return (
    <div className="card-white p-5 sm:p-6">
      <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Listen & Type</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">Spelling Dictation</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {speechOk && (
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
          )}
          <span className="chip">
            Score: <strong className="text-ink">{score.right}</strong>/{score.total}
          </span>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Word {index + 1} · Unit {current.unit}
        </p>
        <p className="mt-2 text-sm text-muted">
          Meaning clue: <strong className="text-ink">{current.meaning}</strong>
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={hearWord}
            disabled={!speechOk}
            className="btn-primary px-5 py-2.5"
          >
            <Volume2 size={16} /> {speechOk ? 'Play word' : 'Audio unavailable'}
          </button>
          <button
            type="button"
            onClick={() => setShowHint(true)}
            className="btn-ghost px-4 py-2.5 text-xs"
          >
            <Eye size={14} /> First letters
          </button>
        </div>

        {showHint && (
          <p className="mt-3 font-mono text-sm font-semibold tracking-widest text-accent-strong">
            {current.word.slice(0, 2)}
            {' _'.repeat(Math.max(1, current.word.length - 2))}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={Boolean(result)}
            placeholder="Type the spelling here…"
            className="input flex-1 text-center font-medium sm:text-left"
            autoComplete="off"
            spellCheck={false}
          />
          {!result ? (
            <button type="submit" className="btn-accent shrink-0 px-5" disabled={!input.trim()}>
              <Keyboard size={15} /> Check
            </button>
          ) : (
            <button type="button" onClick={nextWord} className="btn-primary shrink-0 px-5">
              Next word
            </button>
          )}
        </form>

        {result && (
          <div
            className={cn(
              'mt-4 rounded-xl border px-4 py-3 text-sm font-medium',
              result === 'correct'
                ? 'border-success/25 bg-success-soft text-success'
                : 'border-danger/25 bg-danger-soft text-danger',
            )}
          >
            {result === 'correct' ? (
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} /> Spot on! <strong>{current.word}</strong> (+10 XP)
              </span>
            ) : (
              <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
                <XCircle size={16} /> Correct spelling: <strong className="underline">{current.word}</strong> (added to Hard queue)
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function QuickRecallGames() {
  const [mode, setMode] = useState<GameMode>('blitz');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {([
          ['blitz', '60s Speed Blitz', <Zap key="z" size={14} />],
          ['match', 'Match the Pairs', <Shuffle key="m" size={14} />],
          ['spelling', 'Spelling Dictation', <Keyboard key="s" size={14} />],
        ] as [GameMode, string, React.ReactNode][]).map(([id, label, icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors',
              mode === id
                ? 'border-ink bg-ink text-surface-2 shadow-sm'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      {mode === 'blitz' && <SpeedBlitzGame />}
      {mode === 'match' && <MatchPairsGame />}
      {mode === 'spelling' && <SpellingDictationGame />}
    </div>
  );
}
