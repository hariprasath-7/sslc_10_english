import { useEffect, useMemo } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Feather,
  GraduationCap,
  Library,
  Lightbulb,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react';
import { ALL_QUESTIONS, UNITS_BY_ID } from '../data/units';
import type { UnitNumber } from '../lib/types';
import { useProgress } from '../store/ProgressContext';
import { Badge, Tabs } from '../components/ui';
import { QuestionCard } from '../components/QuestionCard';
import { cn } from '../lib/utils';

const TAB_IDS = ['overview', 'prose', 'poem', 'supplementary', 'grammar'];

export function UnitDetailPage() {
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const unitId = Number(params.unitId) as UnitNumber;
  const unit = UNITS_BY_ID[unitId];
  const { isUnitRead, markUnitRead, setLastVisited } = useProgress();

  const tabParam = searchParams.get('tab') ?? 'overview';
  const activeTab = TAB_IDS.includes(tabParam) ? tabParam : 'overview';
  const highlightId = searchParams.get('q');

  const unitQuestions = useMemo(() => ALL_QUESTIONS.filter((q) => q.unit === unitId), [unitId]);
  const shortBySection = (section: 'prose' | 'poem' | 'supplementary') =>
    unitQuestions.filter((q) => q.section === section && q.marks === 2);
  const longBySection = (section: 'prose' | 'poem' | 'supplementary') =>
    unitQuestions.filter((q) => q.section === section && q.marks === 5);

  useEffect(() => {
    if (!unit) return;
    setLastVisited(`Unit ${unit.id} · ${unit.theme}`, `/units/${unit.id}${activeTab !== 'overview' ? `?tab=${activeTab}` : ''}`);
  }, [unit, activeTab, setLastVisited]);

  useEffect(() => {
    if (!highlightId) return;
    const timer = window.setTimeout(() => {
      document.getElementById(`question-${highlightId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [highlightId, activeTab]);

  if (!unit) return <Navigate to="/units" replace />;

  const read = isUnitRead(unit.id);
  const setTab = (tab: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const renderQuestions = (section: 'prose' | 'poem' | 'supplementary') => {
    const short = shortBySection(section);
    const long = longBySection(section);
    return (
      <div className="space-y-5">
        <div className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent-strong"><Lightbulb size={16} /></span>
            <div>
              <p className="eyebrow">Question bank</p>
              <h2 className="font-display text-xl font-bold text-ink">Short answer questions · 2 marks</h2>
            </div>
          </div>
          <div className="space-y-3">
            {short.map((question) => (
              <div key={question.id} id={`question-${question.id}`}>
                <QuestionCard question={question} defaultOpen={highlightId === question.id} showMeta={false} />
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent-strong"><GraduationCap size={16} /></span>
            <div>
              <p className="eyebrow">Question bank</p>
              <h2 className="font-display text-xl font-bold text-ink">Paragraph questions · 5 marks</h2>
            </div>
          </div>
          <div className="space-y-3">
            {long.map((question) => (
              <div key={question.id} id={`question-${question.id}`}>
                <QuestionCard question={question} defaultOpen={highlightId === question.id} showMeta={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <nav className="mb-5 flex items-center gap-1.5 text-xs text-muted">
        <Link to="/units" className="hover:text-ink">All Units</Link>
        <ChevronRight size={13} />
        <span className="text-body">Unit {unit.id}</span>
      </nav>

      <section className="card relative mb-6 overflow-hidden p-5 sm:p-7">
        <div className="absolute -right-14 -top-16 h-52 w-52 rounded-full opacity-15 blur-2xl" style={{ backgroundColor: unit.accent }} />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-bold text-white shadow-sm"
              style={{ backgroundColor: unit.accent }}
            >
              {unit.id}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="eyebrow">Unit {unit.id} · {unit.month}</p>
                {unit.poem.memoriter && <Badge tone="accent">Memoriter poem</Badge>}
              </div>
              <h1 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">{unit.theme}</h1>
              <p className="mt-1 text-sm text-muted">{unit.tagline}</p>
            </div>
          </div>
          <button
            onClick={() => markUnitRead(unit.id)}
            className={cn('btn shrink-0', read ? 'border border-[#cfe0c8] bg-success-soft text-success' : 'btn-primary')}
            disabled={read}
          >
            <CheckCircle2 size={16} />
            {read ? 'Marked as read' : 'Mark unit as read'}
          </button>
        </div>
      </section>

      <div className="mb-6">
        <Tabs
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'prose', label: 'Prose', count: shortBySection('prose').length + longBySection('prose').length },
            { id: 'poem', label: 'Poem', count: shortBySection('poem').length + longBySection('poem').length },
            { id: 'supplementary', label: 'Supplementary', count: shortBySection('supplementary').length + longBySection('supplementary').length },
            { id: 'grammar', label: 'Grammar', count: unit.grammar.length },
          ]}
          active={activeTab}
          onChange={setTab}
        />
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { id: 'prose', icon: <BookOpen size={18} />, label: 'Prose', title: unit.prose.title, author: unit.prose.author, theme: unit.prose.theme },
              { id: 'poem', icon: <Feather size={18} />, label: 'Poem', title: unit.poem.title, author: unit.poem.poet, theme: unit.poem.theme },
              { id: 'supplementary', icon: <Library size={18} />, label: 'Supplementary', title: unit.supplementary.title, author: unit.supplementary.author, theme: unit.supplementary.theme },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className="card group p-5 text-left transition hover:-translate-y-0.5 hover:border-accent hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">{item.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{item.label}</span>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold leading-snug text-ink">{item.title}</h2>
                <p className="mt-1 text-xs text-muted">{item.author}</p>
                <p className="mt-3 text-[13px] leading-6 text-body/80">{item.theme}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-strong">
                  Study {item.label.toLowerCase()} <ChevronRight size={13} className="transition group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>

          <div className="card p-5 sm:p-6">
            <p className="eyebrow">In this unit</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface-2 p-4">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink"><Sparkles size={15} className="text-accent-strong" /> What you will learn</p>
                <ul className="space-y-1.5 text-[13px] leading-6 text-body/85">
                  <li>• Central theme and summary of each text</li>
                  <li>• Characters, poetic devices and key points</li>
                  <li>• Important 2-mark and 5-mark questions with model answers</li>
                  <li>• Grammar topics and writing skills from the unit</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-surface-2 p-4">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink"><GraduationCap size={15} className="text-accent-strong" /> Exam relevance</p>
                <ul className="space-y-1.5 text-[13px] leading-6 text-body/85">
                  <li>• Unit {unit.id} prose: 2-mark & 5-mark questions</li>
                  <li>• {unit.poem.memoriter ? 'Memoriter poem — quote from memory can be asked' : 'Poem comprehension, figures of speech and appreciation'}</li>
                  <li>• Supplementary reader: short notes and paragraph answers</li>
                  <li>• Grammar: {unit.grammar.map((topic) => topic.title).join(', ')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'prose' && (
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
            <div className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">Prose</Badge>
                <span className="text-xs text-muted">{unit.prose.theme}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">{unit.prose.title}</h2>
              <p className="mt-1 text-sm font-medium text-accent-strong">{unit.prose.author}</p>
              <div className="mt-5 space-y-4">
                {unit.prose.summary.map((paragraph, index) => (
                  <p key={index} className="text-[14.5px] leading-7 text-body/90">{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="card p-5 sm:p-6">
                <p className="eyebrow">About the author</p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{unit.prose.author}</h3>
                <p className="mt-2 text-[13.5px] leading-6 text-body/85">{unit.prose.authorBio}</p>
              </div>
              <div className="card p-5 sm:p-6">
                <p className="eyebrow">Key points to remember</p>
                <ul className="mt-3 space-y-2">
                  {unit.prose.keyPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[13.5px] leading-6 text-body/85">
                      <CheckCircle2 size={15} className="mt-1 shrink-0 text-success" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="card p-5 sm:p-6">
              <p className="eyebrow flex items-center gap-1.5"><Users size={13} /> Characters</p>
              <div className="mt-3 space-y-3">
                {unit.prose.characters.map((character) => (
                  <div key={character.name} className="rounded-xl border border-line bg-surface-2 p-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <p className="text-sm font-semibold text-ink">{character.name}</p>
                      <span className="text-[11px] font-medium uppercase tracking-wide text-accent-strong">{character.role}</span>
                    </div>
                    <p className="mt-1 text-[13px] leading-6 text-muted">{character.traits}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-5 sm:p-6">
              <p className="eyebrow">Glossary</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {unit.prose.glossary.map((item) => (
                  <div key={item.word} className="rounded-xl bg-accent-soft/50 px-3 py-2">
                    <p className="text-[13px] font-semibold text-ink">{item.word}</p>
                    <p className="text-xs leading-5 text-muted">{item.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {renderQuestions('prose')}
        </div>
      )}

      {activeTab === 'poem' && (
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
            <div className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">Poem</Badge>
                {unit.poem.memoriter && <Badge tone="success">Memoriter</Badge>}
                <span className="text-xs text-muted">{unit.poem.theme}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">{unit.poem.title}</h2>
              <p className="mt-1 text-sm font-medium text-accent-strong">{unit.poem.poet}</p>
              <div className="mt-5 space-y-4">
                {unit.poem.summary.map((paragraph, index) => (
                  <p key={index} className="text-[14.5px] leading-7 text-body/90">{paragraph}</p>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-[#e3d1b8] bg-accent-soft/60 p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-strong">
                  <Quote size={14} /> Poetic devices
                </p>
                <div className="mt-3 space-y-3">
                  {unit.poem.figures.map((figure) => (
                    <div key={figure.line} className="border-l-2 border-accent pl-3">
                      <p className="text-[13.5px] font-medium italic text-ink">“{figure.line}”</p>
                      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wide text-accent-strong">{figure.device}</p>
                      <p className="mt-0.5 text-[13px] leading-6 text-body/85">{figure.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="card p-5 sm:p-6">
                <p className="eyebrow">About the poet</p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{unit.poem.poet}</h3>
                <p className="mt-2 text-[13.5px] leading-6 text-body/85">{unit.poem.poetBio}</p>
              </div>
              <div className="card bg-[#fffdf9] p-5 sm:p-6">
                <p className="eyebrow mb-3">The poem</p>
                <div className="space-y-5">
                  {unit.poem.stanzas.map((stanza) => (
                    <div key={stanza.label}>
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-strong">{stanza.label}</p>
                      <div className="space-y-0.5 font-display text-[15px] leading-7 text-ink">
                        {stanza.lines.map((line, index) => (
                          <p key={index}>{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {renderQuestions('poem')}
        </div>
      )}

      {activeTab === 'supplementary' && (
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
            <div className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">Supplementary Reader</Badge>
                <span className="text-xs text-muted">{unit.supplementary.theme}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">{unit.supplementary.title}</h2>
              <p className="mt-1 text-sm font-medium text-accent-strong">{unit.supplementary.author}</p>
              <div className="mt-5 space-y-4">
                {unit.supplementary.summary.map((paragraph, index) => (
                  <p key={index} className="text-[14.5px] leading-7 text-body/90">{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="space-y-5">
              <div className="card p-5 sm:p-6">
                <p className="eyebrow">About the author</p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{unit.supplementary.author}</h3>
                <p className="mt-2 text-[13.5px] leading-6 text-body/85">{unit.supplementary.authorBio}</p>
              </div>
              <div className="card p-5 sm:p-6">
                <p className="eyebrow flex items-center gap-1.5"><Users size={13} /> Characters</p>
                <div className="mt-3 space-y-3">
                  {unit.supplementary.characters.map((character) => (
                    <div key={character.name} className="rounded-xl border border-line bg-surface-2 p-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <p className="text-sm font-semibold text-ink">{character.name}</p>
                        <span className="text-[11px] font-medium uppercase tracking-wide text-accent-strong">{character.role}</span>
                      </div>
                      <p className="mt-1 text-[13px] leading-6 text-muted">{character.traits}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {renderQuestions('supplementary')}
        </div>
      )}

      {activeTab === 'grammar' && (
        <div className="space-y-4">
          {unit.grammar.map((topic, index) => (
            <div key={topic.title} className="card p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-xs font-bold text-accent-strong">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-xl font-bold text-ink">{topic.title}</h2>
                  <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {topic.concepts.map((concept) => (
                      <li key={concept} className="flex items-start gap-2 text-[13.5px] leading-6 text-body/85">
                        <CheckCircle2 size={14} className="mt-1 shrink-0 text-success" />
                        {concept}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 space-y-2">
                    {topic.examples.map((example) => (
                      <div key={example.sentence} className="rounded-xl border border-line bg-[#fffdf9] px-3.5 py-2.5">
                        <p className="text-[13.5px] font-medium text-ink">{example.sentence}</p>
                        <p className="mt-0.5 text-xs leading-5 text-muted">{example.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <Link to="/practice/grammar" className="btn-primary">
            <GraduationCap size={16} /> Practise grammar MCQs
          </Link>
        </div>
      )}
    </div>
  );
}
