import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Feather, Library, Sparkles } from 'lucide-react';
import { ALL_QUESTIONS, UNITS } from '../data/units';
import { useProgress } from '../store/ProgressContext';
import { ProgressBar } from '../components/ui';

export function UnitsPage() {
  const { progress } = useProgress();
  const correctIds = Object.keys(progress.practice).filter((id) => progress.practice[id]?.correct);

  return (
    <div>
      <div className="mb-7 sm:mb-9">
        <p className="eyebrow mb-2">Class 10 · English</p>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">All Units</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-[15px]">
          Seven thematic units from the Tamil Nadu State Board textbook — each with prose, poem, supplementary reader, glossary, question bank and grammar.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {UNITS.map((unit) => {
          const total = ALL_QUESTIONS.filter((q) => q.unit === unit.id).length;
          const mastered = correctIds.filter((id) => id.startsWith(`u${unit.id}-`)).length;
          const read = progress.readUnits.includes(unit.id);
          const value = Math.round((read ? 25 : 0) + (total ? (mastered / total) * 75 : 0));

          return (
            <Link
              key={unit.id}
              to={`/units/${unit.id}`}
              className="card group relative flex flex-col overflow-hidden p-5 transition duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lift sm:p-6"
            >
              <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full opacity-15 transition group-hover:scale-125" style={{ backgroundColor: unit.accent }} />
              <div className="flex items-start justify-between">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl font-display text-lg font-bold text-white shadow-sm"
                  style={{ backgroundColor: unit.accent }}
                >
                  {unit.id}
                </span>
                <span className="chip">{unit.month}</span>
              </div>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">Unit {unit.id}</p>
              <h2 className="mt-1 font-display text-xl font-bold leading-tight text-ink">{unit.theme}</h2>
              <p className="mt-1 text-[13px] text-muted">{unit.tagline}</p>

              <div className="mt-4 space-y-2 border-t border-line pt-4 text-[13px]">
                <div className="flex items-start gap-2">
                  <BookOpen size={14} className="mt-0.5 shrink-0 text-accent-strong" />
                  <span className="text-body"><span className="font-medium text-ink">{unit.prose.title}</span> · {unit.prose.author}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Feather size={14} className="mt-0.5 shrink-0 text-accent-strong" />
                  <span className="text-body"><span className="font-medium text-ink">{unit.poem.title}</span> · {unit.poem.poet}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Library size={14} className="mt-0.5 shrink-0 text-accent-strong" />
                  <span className="text-body"><span className="font-medium text-ink">{unit.supplementary.title}</span></span>
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-muted">
                    {read ? <CheckCircle2 size={13} className="text-success" /> : <Sparkles size={13} />}
                    {read ? 'Unit marked as read' : `${mastered}/${total} answers learnt`}
                  </span>
                  <span className="font-semibold text-ink">{value}%</span>
                </div>
                <ProgressBar value={value} />
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong">
                  Open unit <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}

        <div className="card flex flex-col items-center justify-center bg-ink p-6 text-center text-surface-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 p-3 text-accent"><Sparkles size={22} /></span>
          <h3 className="mt-4 font-display text-xl font-semibold">Test what you know</h3>
          <p className="mt-2 text-sm leading-6 text-surface-2/65">Try a full 100-mark mock exam built on the SSLC blueprint.</p>
          <Link to="/exam" className="btn-accent mt-5">Go to mock exams</Link>
        </div>
      </div>
    </div>
  );
}
