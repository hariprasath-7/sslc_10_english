import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, GraduationCap, Globe2, LogOut, Mail, Pencil, Save, ShieldCheck, Sparkles, Target, User } from 'lucide-react';
import { useAuth } from '../store/AuthContext';
import { useProgress } from '../store/ProgressContext';
import { Badge, PageHeader } from '../components/ui';
import { formatDate, initials } from '../lib/utils';

export function ProfilePage() {
  const { user, updateName, signOut } = useAuth();
  const { progress } = useProgress();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name ?? '');
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    updateName(name);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div>
      <PageHeader eyebrow="Account" title="Profile" description="Manage your learner profile and see your SSLC 2027 preparation details." />

      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <section className="card overflow-hidden">
          <div className="relative h-28 bg-ink">
            <div className="absolute inset-0 opacity-30 paper-grid" />
            <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-accent/30 blur-2xl" />
          </div>
          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
            <div className="-mt-10 flex items-end gap-4">
              <span
                className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-surface-2 font-display text-2xl font-bold text-white shadow-card"
                style={{ backgroundColor: user.avatarColor }}
              >
                {initials(user.name)}
              </span>
              <div className="pb-1">
                <h2 className="font-display text-xl font-bold text-ink">{user.name}</h2>
                <p className="text-xs text-muted">{user.email}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="accent"><GraduationCap size={12} /> SSLC 2027 batch</Badge>
              {user.authProvider === 'google' ? (
                <Badge tone="success"><ShieldCheck size={12} /> Google account</Badge>
              ) : user.isGuest ? (
                <Badge>Guest mode</Badge>
              ) : (
                <Badge tone="warning">Local demo account</Badge>
              )}
              <Badge>Joined {formatDate(user.createdAt)}</Badge>
            </div>

            <form onSubmit={handleSave} className="mt-6">
              <label className="label" htmlFor="profile-name">Display name</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input id="profile-name" className="input flex-1" value={name} onChange={(event) => setName(event.target.value)} maxLength={50} />
                <button type="submit" className="btn-primary shrink-0 px-4 py-3">
                  {saved ? <Check size={16} /> : <Save size={16} />} {saved ? 'Saved' : 'Save name'}
                </button>
              </div>
              <p className="mt-2 text-xs text-muted">This name appears on your dashboard and results.</p>
            </form>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-surface-2 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Questions mastered</p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">
                  {Object.values(progress.practice).filter((item) => item.correct).length}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">XP earned</p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">{progress.xp}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="space-y-5">
          <section className="card p-5 sm:p-6">
            <p className="eyebrow">Exam target</p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink">SSLC 2027 · English</h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-xl bg-accent-soft/60 p-3.5">
                <Target size={17} className="mt-0.5 shrink-0 text-accent-strong" />
                <div>
                  <p className="text-sm font-semibold text-ink">Target: 100 marks · 47 questions</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted">Part I 14 MCQs, Part II 2-mark short answers, Part III 5-mark paragraphs and writing, Part IV hints and unseen comprehension.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-3.5">
                <Globe2 size={17} className="mt-0.5 shrink-0 text-accent-strong" />
                <div>
                  <p className="text-sm font-semibold text-ink">English with Tamil support</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted">Explanations are in English, with Tamil glossary help planned for difficult words.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-3.5">
                <Sparkles size={17} className="mt-0.5 shrink-0 text-accent-strong" />
                <div>
                  <p className="text-sm font-semibold text-ink">Free for the 2027 batch</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted">All units, question banks and mock exams are free to use — no subscription needed.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="card p-5 sm:p-6">
            <p className="eyebrow">Account</p>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-body/85"><User size={15} className="text-accent-strong" /> {user.name}</div>
              <div className="flex items-center gap-2.5 text-body/85"><Mail size={15} className="text-accent-strong" /> {user.email}</div>
              <div className="flex items-center gap-2.5 text-body/85">
                <Pencil size={15} className="text-accent-strong" />
                {user.authProvider === 'google' ? 'Signed in with Google · progress saved on this device' : 'Data stored locally in this browser'}
              </div>
            </div>
            <button
              className="btn-ghost mt-5 w-full border-danger/30 text-danger hover:border-danger/50 hover:bg-danger-soft"
              onClick={() => {
                signOut();
                navigate('/login');
              }}
            >
              <LogOut size={16} /> Sign out
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
