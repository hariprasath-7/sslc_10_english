import { Printer } from 'lucide-react';
import { UNITS } from '../../data/units';

const GRAMMAR_CHEATS = [
  ['Active → Passive', 'Object → Subject + (be + V3) + by + doer'],
  ['Modal Passive', 'can / will / must / should + be + V3'],
  ['Direct → Indirect', 'I→he/she · V1→V2 · V2→had+V3 · will→would · today→that day · tomorrow→the next day'],
  ['Conditional I / II / III', 'If + V1 → will+V1 · If + were/V2 → would+V1 · If + had+V3 → would have+V3'],
  ['Question Tags', 'Positive → negative tag · Let us → shall we? · I am → aren’t I?'],
  ['Error Traps', 'Each/Neither/News/Furniture = singular · senior/junior/prefer + to · no "though…but"'],
];

const WRITING_CHECKLISTS = [
  ['Notice (5m)', 'Outer box · School name · NOTICE heading · Date · Event/Time/Venue · Signature'],
  ['Formal Letter (5m)', 'From · Date · To · Sir/Madam · Sub · Body · Thank you · Yours faithfully'],
  ['Advertisement (5m)', 'Border box · Brand title · Slogan · Offer badge · 3–4 bullets · Contact'],
  ['Email (5m)', 'To · Subject · Greeting · Crisp body · Sign-off inside neat box'],
  ['Road Map (2m)', 'Go straight · Walk past · Turn left/right · Opposite / next to landmark'],
];

export function CramSheetView() {
  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface-2 px-5 py-4">
        <div>
          <p className="eyebrow">One-Page Revision Sheet</p>
          <p className="mt-0.5 text-sm text-muted">
            Print this page or choose <strong>Save as PDF</strong> for a clean exam-eve quick revision sheet.
          </p>
        </div>
        <button type="button" onClick={() => window.print()} className="btn-primary">
          <Printer size={15} /> Print / Save PDF
        </button>
      </div>

      <article className="cram-sheet card-white space-y-5 p-5 sm:p-7 print:border-0 print:p-0 print:shadow-none">
        <header className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-ink pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Magizh English — SSLC Exam-Eve Cram Sheet</h2>
            <p className="text-xs text-muted">Tamil Nadu State Board · Class 10 · 100 Marks (Part I 14 · Part II 20 · Part III 50 · Part IV 16)</p>
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-[11px] font-bold text-accent-strong">
            7 Units · 4 Memoriter Poems
          </span>
        </header>

        <section>
          <h3 className="eyebrow mb-2">1. All 7 Units — Titles, Authors, Poets & Themes</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[11.5px] leading-5">
              <thead>
                <tr className="border-b border-line bg-surface text-[10px] uppercase tracking-[0.1em] text-muted">
                  <th className="px-2 py-1.5">Unit</th>
                  <th className="px-2 py-1.5">Prose & Author</th>
                  <th className="px-2 py-1.5">Poem & Poet</th>
                  <th className="px-2 py-1.5">Supplementary</th>
                </tr>
              </thead>
              <tbody>
                {UNITS.map((u) => (
                  <tr key={u.id} className="border-b border-line/70">
                    <td className="px-2 py-1.5 font-bold text-ink">U{u.id}</td>
                    <td className="px-2 py-1.5">
                      <span className="font-semibold text-ink">{u.prose.title}</span>
                      <span className="block text-[10.5px] text-muted">{u.prose.author}</span>
                    </td>
                    <td className="px-2 py-1.5">
                      <span className="font-semibold text-ink">{u.poem.title}</span>
                      {u.poem.memoriter && <span className="ml-1 font-bold text-accent-strong">★</span>}
                      <span className="block text-[10.5px] text-muted">{u.poem.poet}</span>
                    </td>
                    <td className="px-2 py-1.5">
                      <span className="font-semibold text-ink">{u.supplementary.title}</span>
                      <span className="block text-[10.5px] text-muted">{u.supplementary.author}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-1 text-[10px] text-muted">★ = Memoriter poem (5 guaranteed marks in Part III)</p>
        </section>

        <section>
          <h3 className="eyebrow mb-2">2. Memoriter Poem Opening & Closing Cues</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {UNITS.filter((u) => u.poem.memoriter).map((u) => {
              const allLines = u.poem.stanzas.flatMap((s) => s.lines);
              return (
                <div key={u.id} className="rounded-xl border border-line bg-surface/60 px-3 py-2 text-[11px]">
                  <p className="font-bold text-ink">U{u.id}: {u.poem.title} <span className="font-normal text-muted">({u.poem.poet})</span></p>
                  <p className="mt-0.5 text-body"><strong>Start:</strong> “{allLines[0]}”</p>
                  <p className="text-body"><strong>End:</strong> “{allLines[allLines.length - 1]}”</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="eyebrow mb-2">3. Grammar Formula Table</h3>
            <div className="space-y-1.5">
              {GRAMMAR_CHEATS.map(([topic, formula]) => (
                <div key={topic} className="rounded-lg border border-line bg-surface/50 px-3 py-1.5 text-[11px]">
                  <strong className="text-ink">{topic}:</strong> <span className="text-body">{formula}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-2">4. Writing Format Checklists</h3>
            <div className="space-y-1.5">
              {WRITING_CHECKLISTS.map(([topic, items]) => (
                <div key={topic} className="rounded-lg border border-line bg-surface/50 px-3 py-1.5 text-[11px]">
                  <strong className="text-ink">{topic}:</strong> <span className="text-body">{items}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
