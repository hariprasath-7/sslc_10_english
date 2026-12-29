import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Bookmark,
  Brain,
  CheckSquare,
  ChevronRight,
  ClipboardList,
  FilePenLine,
  FileText,
  Flame,
  GraduationCap,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../store/AuthContext';
import { useProgress } from '../store/ProgressContext';
import { ALL_QUESTIONS, UNITS } from '../data/units';
import { cn, initials } from '../lib/utils';
import { Modal } from './ui';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Learn',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={17} /> },
      { to: '/visual-lab', label: 'Visual Lab', icon: <Sparkles size={17} /> },
      { to: '/units', label: 'All Units', icon: <BookOpen size={17} /> },
      { to: '/practice/prose', label: 'Prose Q&A', icon: <FileText size={17} /> },
      { to: '/practice/poem', label: 'Poem Q&A', icon: <Sparkles size={17} /> },
      { to: '/practice/supplementary', label: 'Supplementary', icon: <Library size={17} /> },
      { to: '/practice/grammar', label: 'Grammar', icon: <CheckSquare size={17} /> },
      { to: '/practice/one-marks', label: 'One-Marks', icon: <GraduationCap size={17} /> },
    ],
  },
  {
    label: 'Practice',
    items: [
      { to: '/practice/synonyms', label: 'Synonyms', icon: <RefreshCw size={17} /> },
      { to: '/practice/antonyms', label: 'Antonyms', icon: <RefreshCw size={17} /> },
      { to: '/practice/spot-errors', label: 'Spot the Errors', icon: <FilePenLine size={17} /> },
      { to: '/practice/paragraphs', label: 'Paragraphs & Writing', icon: <FilePenLine size={17} /> },
      { to: '/practice/memoriter', label: 'Memoriter Poems', icon: <Brain size={17} /> },
    ],
  },
  {
    label: 'Exam',
    items: [
      { to: '/exam', label: 'Mock Exams', icon: <ClipboardList size={17} /> },
      { to: '/progress', label: 'My Progress', icon: <BarChart3 size={17} /> },
      { to: '/bookmarks', label: 'Bookmarks', icon: <Bookmark size={17} /> },
    ],
  },
  {
    label: 'More',
    items: [
      { to: '/admin', label: 'Admin Studio', icon: <Shield size={17} /> },
      { to: '/profile', label: 'Profile', icon: <User size={17} /> },
    ],
  },
];

const SEARCH_HUBS = [
  { label: 'Visual Lab', path: '/visual-lab' },
  { label: 'Synonyms', path: '/practice/synonyms' },
  { label: 'Antonyms', path: '/practice/antonyms' },
  { label: 'One-Marks', path: '/practice/one-marks' },
  { label: 'Grammar', path: '/practice/grammar' },
  { label: 'Spot the Errors', path: '/practice/spot-errors' },
  { label: 'Prose Q&A', path: '/practice/prose' },
  { label: 'Poem Q&A', path: '/practice/poem' },
  { label: 'Supplementary Q&A', path: '/practice/supplementary' },
  { label: 'Memoriter Poems', path: '/practice/memoriter' },
  { label: 'Paragraphs & Writing', path: '/practice/paragraphs' },
  { label: 'Mock Exams', path: '/exam' },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col">
      <Link to="/dashboard" className="flex items-center gap-3 px-5 py-5" onClick={onNavigate}>
        <img src="/logo.png" alt="Magizh logo" className="h-10 w-10 rounded-xl object-contain" />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-ink">Magizh English</p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-strong">SSLC 2027</p>
        </div>
      </Link>

      <nav className="scroll-thin flex-1 overflow-y-auto px-3 pb-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted/80">{group.label}</p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-colors',
                      isActive ? 'bg-ink text-surface-2 shadow-sm' : 'text-body hover:bg-accent-soft/70 hover:text-ink',
                    )
                  }
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        <div className="flex items-center gap-2.5 rounded-xl bg-accent-soft/60 px-3 py-2.5">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: user?.avatarColor ?? '#B08D57' }}
          >
            {initials(user?.name ?? 'S')}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-ink">{user?.name}</p>
            <p className="truncate text-[11px] text-muted">
              {user?.authProvider === 'google' ? 'Google account' : user?.isGuest ? 'Guest mode' : 'SSLC 2027 batch'}
            </p>
          </div>
          <button
            onClick={() => {
              signOut();
              navigate('/login');
            }}
            className="rounded-lg p-1.5 text-muted transition hover:bg-white/70 hover:text-danger"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

function GlobalSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        units: UNITS.slice(0, 4),
        questions: [] as typeof ALL_QUESTIONS,
        hubs: SEARCH_HUBS.slice(0, 5),
      };
    }
    const units = UNITS.filter((unit) =>
      [unit.theme, unit.tagline, unit.prose.title, unit.prose.author, unit.poem.title, unit.poem.poet, unit.supplementary.title, unit.supplementary.author]
        .join(' ')
        .toLowerCase()
        .includes(q),
    ).slice(0, 5);
    const questions = ALL_QUESTIONS.filter((item) => `${item.q} ${item.sectionTitle} ${item.unitTheme}`.toLowerCase().includes(q)).slice(0, 8);
    const hubs = SEARCH_HUBS.filter((hub) => hub.label.toLowerCase().includes(q)).slice(0, 4);
    return { units, questions, hubs };
  }, [query]);

  const go = (path: string) => {
    setQuery('');
    onClose();
    navigate(path);
  };

  return (
    <Modal open={open} onClose={onClose} title="Search Magizh English" wide>
      <div className="relative">
        <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search units, authors, questions, practice hubs…"
          className="input pl-10"
        />
      </div>
      <div className="mt-5 max-h-[55vh] space-y-5 overflow-y-auto pr-1 scroll-thin">
        {results.units.length > 0 && (
          <div>
            <p className="eyebrow mb-2">Units</p>
            <div className="space-y-1.5">
              {results.units.map((unit) => (
                <button
                  key={unit.id}
                  onClick={() => go(`/units/${unit.id}`)}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2 text-left transition hover:border-line hover:bg-surface"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-xs font-bold text-accent-strong">{unit.id}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink">{unit.prose.title}</span>
                    <span className="block truncate text-xs text-muted">Unit {unit.id} · {unit.theme}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
        {results.hubs.length > 0 && (
          <div>
            <p className="eyebrow mb-2">Practice hubs</p>
            <div className="flex flex-wrap gap-2">
              {results.hubs.map((hub) => (
                <button key={hub.path} onClick={() => go(hub.path)} className="chip hover:border-accent hover:bg-accent-soft">
                  {hub.label}
                </button>
              ))}
            </div>
          </div>
        )}
        {results.questions.length > 0 && (
          <div>
            <p className="eyebrow mb-2">Questions</p>
            <div className="space-y-1.5">
              {results.questions.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(`/units/${item.unit}?tab=${item.section}&q=${item.id}`)}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2 text-left transition hover:border-line hover:bg-surface"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-[11px] font-bold text-accent-strong">{item.marks}m</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{item.q}</span>
                    <span className="block truncate text-xs text-muted">Unit {item.unit} · {item.sectionTitle}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
        {query.trim() && !results.units.length && !results.questions.length && !results.hubs.length && (
          <p className="py-8 text-center text-sm text-muted">No results for “{query}”. Try a unit title, author or keyword.</p>
        )}
      </div>
    </Modal>
  );
}

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { progress } = useProgress();

  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-line bg-surface/95 backdrop-blur lg:block">
        <SidebarContent />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[280px] max-w-[86vw] border-r border-line bg-surface shadow-lift">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-full p-2 text-muted hover:bg-accent-soft hover:text-ink"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
            <SidebarContent onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-line bg-surface-2 p-2 text-ink lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-10 flex-1 items-center gap-2.5 rounded-full border border-line bg-surface-2/80 px-4 text-left text-sm text-muted transition hover:border-accent hover:bg-surface-2 sm:max-w-md"
            >
              <Search size={16} />
              <span className="flex-1 truncate">Search units, questions…</span>
              <kbd className="hidden rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-muted sm:inline">Ctrl K</kbd>
            </button>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <Link
                to="/progress"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e9d8bf] bg-warning-soft/70 px-3 py-1.5 text-xs font-semibold text-warning"
                title="Current study streak"
              >
                <Flame size={14} />
                {progress.streak} day{progress.streak === 1 ? '' : 's'}
              </Link>
              <Link to="/profile" className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent-strong ring-1 ring-line transition hover:ring-accent">
                <User size={16} />
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>

        <footer className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-2 px-4 pb-8 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>Magizh English · Free SSLC 2027 exam preparation</p>
          <p className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success" /> Progress saved on this device
          </p>
        </footer>
      </div>

      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
