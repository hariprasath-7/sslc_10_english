import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  X,
} from 'lucide-react';
import { ApiError } from '../lib/api';
import { useAuth } from '../store/AuthContext';
import { cn } from '../lib/utils';

const FEATURES = [
  { icon: <BookOpen size={18} />, title: '7 units, fully covered', text: 'Prose, poem, supplementary, grammar and glossary — explained simply.' },
  { icon: <ClipboardList size={18} />, title: 'Real exam practice', text: 'Full 100-mark mock exams with timer, answer key and self-evaluation.' },
  { icon: <Sparkles size={18} />, title: 'Smart revision', text: 'One-marks, synonyms, antonyms, spot-the-errors and memoriter poems.' },
];

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();
const GOOGLE_SCRIPT_ID = 'google-identity-script';

interface AuthErrorInfo {
  title: string;
  message: string;
  canRetry: boolean;
}

function mapAuthError(error: unknown): AuthErrorInfo {
  if (error instanceof ApiError) {
    if (error.status === 0) {
      return {
        title: 'Connection issue',
        message: "We couldn't reach the server. Check your internet connection and try again.",
        canRetry: true,
      };
    }
    if (error.status === 409) {
      return {
        title: 'Account already linked',
        message: 'This email address is already linked to a different Google account.',
        canRetry: false,
      };
    }
    if (error.status === 503) {
      return {
        title: 'Sign-in temporarily unavailable',
        message: 'Our sign-in service is having trouble right now. Please try again shortly, or continue as a guest.',
        canRetry: true,
      };
    }
    if (error.status === 401) {
      return {
        title: "Couldn't verify your account",
        message: 'Your Google sign-in could not be verified. Please try signing in again.',
        canRetry: true,
      };
    }
  }
  return {
    title: "Sign-in couldn't be completed",
    message: 'Something went wrong while signing you in. Please try again.',
    canRetry: true,
  };
}

export function LoginPage() {
  const { user, signIn, signInGuest, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);
  const [googleError, setGoogleError] = useState<AuthErrorInfo | null>(null);
  const [sdkAttempt, setSdkAttempt] = useState(0);
  const googleButtonRef = useRef<HTMLDivElement>(null);

  const renderGoogleButton = useCallback(() => {
    const googleId = window.google?.accounts?.id;
    const container = googleButtonRef.current;
    if (!googleId || !container) return false;
    const measured = Math.floor(container.getBoundingClientRect().width);
    const width = Math.max(240, Math.min(400, measured || 360));
    container.innerHTML = '';
    googleId.renderButton(container, {
      theme: 'outline',
      size: 'large',
      shape: 'rectangular',
      text: 'continue_with',
      width,
      logo_alignment: 'left',
    });
    return true;
  }, []);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    let cancelled = false;

    const handleCredential = async (response: GoogleCredentialResponse) => {
      if (cancelled) return;
      if (!response.credential) {
        setGoogleError({
          title: "Couldn't verify your account",
          message: 'Google did not return a sign-in credential. Please try again.',
          canRetry: true,
        });
        return;
      }
      setGoogleLoading(true);
      setGoogleError(null);
      try {
        await signInWithGoogle(response.credential);
        navigate('/dashboard');
      } catch (error) {
        if (!cancelled) setGoogleError(mapAuthError(error));
      } finally {
        if (!cancelled) setGoogleLoading(false);
      }
    };

    const initGoogle = () => {
      if (cancelled) return;
      const googleId = window.google?.accounts?.id;
      if (!googleId) {
        setGoogleError({
          title: 'Google Sign-In unavailable',
          message: "The Google sign-in button didn't load. Check your connection or try disabling blockers, then retry.",
          canRetry: true,
        });
        return;
      }
      googleId.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredential,
        auto_select: false,
        cancel_on_tap_outside: true,
      });
      if (renderGoogleButton()) {
        setGoogleReady(true);
        setGoogleError(null);
      }
    };

    let script = document.getElementById(GOOGLE_SCRIPT_ID) as HTMLScriptElement | null;
    if (script && !window.google?.accounts?.id && sdkAttempt > 0) {
      script.remove();
      script = null;
    }
    if (!script) {
      script = document.createElement('script');
      script.id = GOOGLE_SCRIPT_ID;
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const onLoad = () => initGoogle();
    const onError = () => {
      if (!cancelled) {
        setGoogleError({
          title: 'Google Sign-In unavailable',
          message: "Could not load Google Sign-In. Check your connection or try disabling blockers, then retry.",
          canRetry: true,
        });
      }
    };

    if (window.google?.accounts?.id) {
      initGoogle();
    } else {
      script.addEventListener('load', onLoad);
      script.addEventListener('error', onError);
    }

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!cancelled && window.google?.accounts?.id) {
          renderGoogleButton();
        }
      }, 150);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      script?.removeEventListener('load', onLoad);
      script?.removeEventListener('error', onError);
    };
  }, [navigate, renderGoogleButton, sdkAttempt, signInWithGoogle]);

  const handleRetry = () => {
    setGoogleError(null);
    if (window.google?.accounts?.id) {
      renderGoogleButton();
      setGoogleReady(true);
    } else {
      setGoogleReady(false);
      setSdkAttempt((n) => n + 1);
    }
  };

  if (user) return <Navigate to="/dashboard" replace />;

  const handleDemoSubmit = (event: FormEvent) => {
    event.preventDefault();
    signIn(name || 'SSLC Student', email || 'student@magizh.app');
    navigate('/dashboard');
  };

  const handleGuest = () => {
    signInGuest();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="paper-grid relative hidden overflow-hidden bg-ink p-10 text-surface-2 lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-accent-strong/25 blur-3xl" />

        <div className="relative">
          <div className="inline-flex items-center gap-3">
            <img src="/logo.png" alt="Magizh" className="h-12 w-12 rounded-2xl bg-surface-2 object-contain p-1" />
            <div>
              <p className="font-display text-xl font-bold">Magizh English</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">SSLC 2027</p>
            </div>
          </div>

          <div className="mt-16 max-w-xl">
            <p className="eyebrow text-accent">Tamil Nadu State Board · Class 10</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.12] text-surface-2 xl:text-5xl">
              Score higher in English.
              <span className="block text-accent">One unit at a time.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-7 text-surface-2/70">
              Your complete SSLC English companion — textbook lessons, question banks, grammar drills and full mock exams.
              Free for every 2027 batch student.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">{feature.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-surface-2">{feature.title}</p>
                  <p className="text-[13px] leading-6 text-surface-2/60">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-10 grid grid-cols-3 gap-3">
          {[
            { value: '7', label: 'Units' },
            { value: '100', label: 'Mock exam marks' },
            { value: '47', label: 'Exam questions' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="font-display text-2xl font-bold text-surface-2">{stat.value}</p>
              <p className="text-[11px] uppercase tracking-[0.1em] text-surface-2/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[440px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <img src="/logo.png" alt="Magizh" className="h-11 w-11 rounded-xl object-contain" />
            <div>
              <p className="font-display text-lg font-bold text-ink">Magizh English</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-strong">SSLC 2027</p>
            </div>
          </div>

          <p className="eyebrow">Welcome</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink">Start your preparation</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            {GOOGLE_CLIENT_ID
              ? 'Sign in with your Google account to create your learner profile.'
              : 'Sign in to save your progress, bookmarks and mock exam results on this device.'}
          </p>

          {GOOGLE_CLIENT_ID ? (
            <div className="card-white mt-7 p-6 sm:p-7">
              <div className="space-y-3.5">
                <div className="relative min-h-[44px] w-full">
                  <div
                    ref={googleButtonRef}
                    className={cn(
                      'flex min-h-[44px] w-full justify-center overflow-hidden rounded-[4px] [&>div]:w-full',
                      (!googleReady && !googleError) && 'invisible absolute inset-0',
                      googleLoading && 'pointer-events-none opacity-60',
                    )}
                  />
                  {!googleReady && !googleError && (
                    <div className="flex h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-line bg-surface text-xs font-medium text-muted">
                      <Loader2 size={15} className="animate-spin text-accent-strong" />
                      Loading Google Sign-In…
                    </div>
                  )}
                </div>

                {googleLoading && (
                  <div className="flex items-center justify-center gap-2 rounded-lg bg-accent-soft/60 px-3 py-2 text-xs font-medium text-accent-strong">
                    <Loader2 size={14} className="animate-spin" />
                    Verifying your Google account…
                  </div>
                )}

                {googleError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-danger/20 border-l-[3px] border-l-danger bg-danger-soft/75 p-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
                        <AlertCircle size={14} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[13px] font-semibold leading-5 text-ink">{googleError.title}</p>
                          <button
                            type="button"
                            onClick={() => setGoogleError(null)}
                            aria-label="Dismiss error"
                            className="-mr-1 -mt-0.5 rounded-md p-1 text-muted transition-colors hover:bg-danger/10 hover:text-ink"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-body/85">{googleError.message}</p>
                        {googleError.canRetry && (
                          <button
                            type="button"
                            onClick={handleRetry}
                            className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-2 px-2.5 py-1 text-xs font-semibold text-ink transition-colors hover:border-accent hover:bg-accent-soft/50"
                          >
                            <RotateCcw size={12} />
                            Try again
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 py-1">
                  <span className="h-px flex-1 bg-line" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">or</span>
                  <span className="h-px flex-1 bg-line" />
                </div>

                <button
                  type="button"
                  onClick={handleGuest}
                  className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft/45 active:scale-[0.99]"
                >
                  <GraduationCap size={17} className="text-muted" />
                  Continue as guest
                </button>
              </div>

              <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-[11px] leading-5 text-muted">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-success" />
                Only your name, email and avatar are read from Google. Study progress is currently saved on this device.
              </p>
            </div>
          ) : (
            <form onSubmit={handleDemoSubmit} className="card-white mt-7 space-y-4 p-6 sm:p-7">
              <div>
                <label className="label" htmlFor="login-name">Your name</label>
                <input
                  id="login-name"
                  className="input"
                  placeholder="e.g. Priya R"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                />
              </div>
              <div>
                <label className="label" htmlFor="login-email">Email (optional)</label>
                <input
                  id="login-email"
                  className="input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[12px] font-bold text-[#4285F4]">G</span>
                Continue with Google (demo)
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft/45"
                onClick={handleGuest}
              >
                <GraduationCap size={17} className="text-muted" />
                Continue as guest
              </button>

              <p className="flex items-start gap-2 rounded-xl bg-accent-soft/60 px-3 py-2.5 text-xs leading-5 text-muted">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-success" />
                Demo mode: real Google Sign-In is not configured in this build. Your data stays in this browser.
              </p>
            </form>
          )}

          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[11px] text-muted">
            <div className="inline-flex flex-col items-center gap-1"><Target size={15} className="text-accent-strong" /> Exam blueprint</div>
            <div className="inline-flex flex-col items-center gap-1"><Timer size={15} className="text-accent-strong" /> Timed mocks</div>
            <div className="inline-flex flex-col items-center gap-1"><BookOpen size={15} className="text-accent-strong" /> Unit notes</div>
          </div>
        </div>
      </section>
    </div>
  );
}
