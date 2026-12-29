export interface VoiceSpeedOption {
  id: 'slow' | 'normal' | 'fast';
  label: string;
  rate: number;
}

export const VOICE_SPEEDS: VoiceSpeedOption[] = [
  { id: 'slow', label: '0.78×', rate: 0.78 },
  { id: 'normal', label: '1×', rate: 1.0 },
  { id: 'fast', label: '1.15×', rate: 1.15 },
];

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

function pickVoice(lang: 'en-IN' | 'ta-IN'): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const target = lang.toLowerCase();
  const exact = voices.find((v) => v.lang.toLowerCase() === target);
  if (exact) return exact;

  const prefix = target.split('-')[0];
  const byPrefix = voices.find((v) => v.lang.toLowerCase().startsWith(`${prefix}-`));
  if (byPrefix) return byPrefix;

  if (lang === 'en-IN') {
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
      null
    );
  }
  return null;
}

export function stopSpeech(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore speech cancel errors
  }
}

export interface SpeakOptions {
  lang?: 'en-IN' | 'ta-IN';
  rate?: number;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakText(text: string, options: SpeakOptions = {}): boolean {
  if (!isSpeechSupported() || !text.trim()) {
    options.onError?.();
    return false;
  }

  stopSpeech();

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const lang = options.lang ?? 'en-IN';
    utterance.lang = lang;
    utterance.rate = options.rate ?? 1.0;
    const voice = pickVoice(lang);
    if (voice) utterance.voice = voice;

    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.();

    window.speechSynthesis.speak(utterance);
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    return true;
  } catch {
    options.onError?.();
    return false;
  }
}
