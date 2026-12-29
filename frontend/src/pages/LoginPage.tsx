import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Loader2,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react';
import { useAuth } from '../store/AuthContext';
import { cn } from '../lib/utils';

const FEATURES = [
  { icon: <BookOpen size={18} />, title: '7 units, fully covered', text: 'Prose, poem, supplementary, grammar and glossary — explained simply.' },
  { icon: <ClipboardList size={18} />, title: 'Real exam practice', text: 'Full 100-mark mock exams with timer, answer key and self-evaluation.' },
  { icon: <Sparkles size={18} />, title: 'Smart revision', text: 'One-marks, synonyms, antonyms, spot-the-errors and memoriter poems.' },
];

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();

export function LoginPage() {
  const { user, signIn, signInGuest, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);
  const googleButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    let cancelled = false;

    const handleCredential = async (response: GoogleCredentialResponse) => {
      if (cancelled) return;
      if (!response.credential) {
        setGoogleError('Google did not return a credential. Please try again.');
        return;
      }
      setGoogleLoading(true);
      setGoogleError(null);
      try {
        await signInWithGoogle(response.credential);
        navigate('/dashboard');
      } catch (error) {
        setGoogleError(error instanceof Error ? error.message : 'Google Sign-In failed. Please try again.');
      } finally {
        if (!cancelled) setGoogleLoading(false);
      }
    };

    const initGoogle = () => {
      if (cancelled) return;
      const googleId = window.google?.accounts?.id;
      if (!googleId) {
        setGoogleError('Google Sign-In could not be loaded. Please refresh and try again.');
        return;
      }
      googleId.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredential,
        auto_select: false,
        cancel_on_tap_outside: true,
      });
      const container = googleButtonRef.current;
      if (container) {
        const width = container.clientWidth ? Math.min(320, container.clientWidth) : 300;
        container.innerHTML = '';
        googleId.renderButton(container, {
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          width,
          logo_alignment: 'left',
        });
        setGoogleReady(true);
      }
    };

    const scriptId = 'google-identity-script';
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
    let script = existing;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const onLoad = () => initGoogle();
    const onError = () => {
      if (!cancelled) setGoogleError('Could not load Google Sign-In. Check your connection and try again.');
    };

    if (window.google?.accounts?.id) {
      initGoogle();
    } else {
      script.addEventListener('load', onLoad);
      script.addEventListener('error', onError);
    }

    return () => {
      cancelled = true;
      script?.removeEventListener('load', onLoad);
      script?.removeEventListener('error', onError);
    };
  }, [navigate, signInWithGoogle]);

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
        <div className="w-full max-w-md">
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
              ? 'Sign in with your Google account to create your learner profile. Your progress is saved on this device.'
              : 'Sign in to save your progress, bookmarks and mock exam results on this device.'}
          </p>

          {GOOGLE_CLIENT_ID ? (
            <div className="card-white mt-7 space-y-4 p-5 sm:p-6">
              <div className="flex items-center gap-2.5 rounded-xl bg-accent-soft/60 px-3.5 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-base font-bold text-[#4285F4] shadow-sm">G</span>
                <div>
                  <p className="text-sm font-semibold text-ink">Google Sign-In</p>
                  <p className="text-xs leading-5 text-muted">Secure sign-in with your Google account</p>
                </div>
              </div>

              <div
                ref={googleButtonRef}
                className={cn('flex min-h-[44px] w-full justify-center overflow-hidden', googleLoading && 'pointer-events-none opacity-60')}
              />

              {!googleReady && !googleError && (
                <p className="flex items-center justify-center gap-2 text-xs text-muted">
                  <Loader2 size={14} className="animate-spin" /> Loading Google Sign-In…
                </p>
              )}
              {googleLoading && (
                <p className="flex items-center justify-center gap-2 text-xs font-medium text-accent-strong">
                  <Loader2 size={14} className="animate-spin" /> Verifying your Google account…
                </p>
              )}
              {googleError && (
                <p role="alert" className="flex items-start gap-2 rounded-xl bg-danger-soft px-3 py-2.5 text-xs leading-5 text-danger">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" /> {googleError}
                </p>
              )}

              <div className="flex items-center gap-3 py-1">
                <span className="h-px flex-1 bg-line" />
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">or</span>
                <span className="h-px flex-1 bg-line" />
              </div>

              <button type="button" className="btn-ghost w-full py-3" onClick={handleGuest}>
                <GraduationCap size={17} />
                Continue as guest
              </button>

              <p className="flex items-start gap-2 rounded-xl bg-accent-soft/60 px-3 py-2.5 text-xs leading-5 text-muted">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-success" />
                We receive only your name, email address and profile picture from Google.
              </p>
            </div>
          ) : (
            <form onSubmit={handleDemoSubmit} className="card-white mt-7 space-y-4 p-5 sm:p-6">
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

              <button type="button" className="btn-ghost w-full py-3" onClick={handleGuest}>
                <GraduationCap size={17} />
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
