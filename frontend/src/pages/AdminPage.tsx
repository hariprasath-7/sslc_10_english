import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Database,
  FileText,
  Layers,
  Lock,
  Shield,
  Sparkles,
  Upload,
} from 'lucide-react';
import { ALL_QUESTIONS, UNITS } from '../data/units';
import { EXAM_PAPERS } from '../data/exam';
import { GRAMMAR_MCQS, ONE_MARKS, SPOT_ERRORS, STUDY_ANTONYMS, STUDY_SYNONYMS, WRITING_TASKS } from '../data/practice';
import { Badge, PageHeader, Tabs } from '../components/ui';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'content', label: 'Content' },
  { id: 'pyq', label: 'PYQ Library' },
  { id: 'blueprint', label: 'Blueprint' },
];

const PYQ_FILES = [
  { year: '2022', file: 'Tamil Nadu Class 10th Public Exam 2022 Question paper- English.pdf', status: 'Source added', note: 'Scanned · 8 pages' },
  { year: '2023', file: 'TN SSLC Board Exam 2023 ENGLISH.pdf', status: 'Source added', note: 'Scanned · 8 pages' },
  { year: '2024', file: 'TN 10th Public exam March 2024-English Original Question Paper And Answer Key 2024 by KSJ Guide.pdf', status: 'Source + answer key', note: 'Scanned · 8 pages' },
  { year: '2025', file: 'TN SSLC Exam 2025 Question paper- ENGLISH.pdf', status: 'Source added', note: 'Scanned · 8 pages' },
];

const PIPELINE = [
  { title: 'Extract', text: 'Textbook PDF text extracted — 224 pages ready for unit-wise tagging.', icon: <FileText size={17} />, done: true },
  { title: 'Curate', text: 'Unit summaries, glossary, question banks and model answers prepared.', icon: <Sparkles size={17} />, done: true },
  { title: 'Digitise PYQs', text: 'Previous-year papers are scanned images; questions will be added after review.', icon: <Upload size={17} />, done: false },
  { title: 'Publish & sync', text: 'Neon PostgreSQL + API + Google OAuth will replace local seed data.', icon: <Database size={17} />, done: false },
];

const QUESTION_TOTAL = ALL_QUESTIONS.length + ONE_MARKS.length + STUDY_SYNONYMS.length + STUDY_ANTONYMS.length + GRAMMAR_MCQS.length + SPOT_ERRORS.length + WRITING_TASKS.length;

export function AdminPage() {
  const [tab, setTab] = useState('overview');

  return (
    <div>
      <PageHeader
        eyebrow="Magizh Studio"
        title="Admin"
        description="Content overview and publishing pipeline for the SSLC 2027 English app. In this local V1 build, the library is seeded from the textbook and modeled on the SSLC blueprint."
        actions={<Badge tone="warning"><Lock size={11} /> Local admin preview</Badge>}
      />

      <div className="mb-6">
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Units', value: UNITS.length, icon: <Layers size={18} /> },
              { label: 'Q&A bank', value: ALL_QUESTIONS.length, icon: <FileText size={18} /> },
              { label: 'Practice items', value: QUESTION_TOTAL - ALL_QUESTIONS.length, icon: <Sparkles size={18} /> },
              { label: 'Mock papers', value: EXAM_PAPERS.length, icon: <ClipboardList size={18} /> },
            ].map((item) => (
              <div key={item.label} className="card-white p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">{item.icon}</span>
                <p className="mt-3 font-display text-2xl font-bold text-ink">{item.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-strong"><Shield size={17} /></span>
              <div>
                <p className="eyebrow">Publishing pipeline</p>
                <h2 className="font-display text-xl font-bold text-ink">From PDF to practice app</h2>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-4">
              {PIPELINE.map((step, index) => (
                <div key={step.title} className="relative rounded-2xl border border-line bg-surface-2 p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">{step.icon}</span>
                    {step.done ? <Badge tone="success"><CheckCircle2 size={10} /> Done</Badge> : <Badge tone="warning">Next</Badge>}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-ink">{index + 1}. {step.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning-soft text-warning"><BarChart3 size={17} /></span>
              <div>
                <p className="eyebrow">Planned next phase</p>
                <h2 className="font-display text-xl font-bold text-ink">Server-backed admin CMS</h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              The next build phase will connect a Neon PostgreSQL database and a FastAPI (Python) API on Vercel. The admin studio will then support Google-authenticated editors, a review queue, PDF import jobs, versioned publishing and per-question reporting. Until then, all content here is curated seed data and every attempt is stored locally in the browser.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>Google OAuth · planned</Badge>
              <Badge>Neon PostgreSQL · planned</Badge>
              <Badge>PDF import jobs · planned</Badge>
              <Badge>Review queue · planned</Badge>
            </div>
          </div>
        </div>
      )}

      {tab === 'content' && (
        <div className="card overflow-hidden">
          <div className="border-b border-line p-5 sm:p-6">
            <p className="eyebrow">Published content</p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink">7 units · live in the app</h2>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-surface text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                <tr>
                  <th className="px-5 py-3">Unit</th>
                  <th className="px-4 py-3">Prose</th>
                  <th className="px-4 py-3">Poem</th>
                  <th className="px-4 py-3">Supplementary</th>
                  <th className="px-4 py-3">Q&amp;A</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {UNITS.map((unit) => (
                  <tr key={unit.id} className="border-t border-line">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold text-white" style={{ backgroundColor: unit.accent }}>{unit.id}</span>
                        <span className="font-medium text-ink">{unit.theme}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-body/80">{unit.prose.title}</td>
                    <td className="px-4 py-3.5 text-body/80">{unit.poem.title}</td>
                    <td className="px-4 py-3.5 text-body/80">{unit.supplementary.title}</td>
                    <td className="px-4 py-3.5 font-semibold text-ink">{ALL_QUESTIONS.filter((q) => q.unit === unit.id).length}</td>
                    <td className="px-5 py-3.5"><Badge tone="success">Published</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'pyq' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#eed9ae] bg-warning-soft/70 p-4 text-[13px] leading-6 text-body/85">
            <p className="font-semibold text-ink">Source PDFs are in the repository.</p>
            <p className="mt-1 text-muted">Four previous-year English papers (2022, 2023, 2024 with answer key, and 2025) are added under <code className="rounded bg-white/60 px-1.5 py-0.5 text-xs">PYQ/</code>. They are scanned images, so questions need to be transcribed and reviewed before appearing in practice sets.</p>
          </div>
          <div className="card overflow-hidden">
            <div className="border-b border-line p-5 sm:p-6">
              <p className="eyebrow">PYQ Library</p>
              <h2 className="mt-1 font-display text-xl font-bold text-ink">Previous year question papers</h2>
            </div>
            <div className="divide-y divide-line">
              {PYQ_FILES.map((paper) => (
                <div key={paper.year} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft font-display text-sm font-bold text-accent-strong">{paper.year}</span>
                    <div>
                      <p className="text-sm font-semibold text-ink">SSLC English · {paper.year}</p>
                      <p className="mt-0.5 max-w-xl text-xs leading-5 text-muted">{paper.file}</p>
                      <p className="mt-1 text-[11px] text-muted">{paper.note}</p>
                    </div>
                  </div>
                  <Badge tone="warning">{paper.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'blueprint' && (
        <div className="space-y-5">
          <div className="card p-5 sm:p-6">
            <p className="eyebrow">Assessment design</p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink">SSLC English blueprint (2025–26 pattern)</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
              The model papers use the 47-question, 100-mark structure below. The pattern is kept data-driven so it can be updated when the official SSLC 2027 blueprint is released.
            </p>
            <div className="mt-5 space-y-3">
              {[
                { part: 'Part I', qs: 'Q1 – Q14', desc: 'Objective type — vocabulary, grammar and text-based MCQs', pick: 'All 14 compulsory', marks: '14 × 1 = 14' },
                { part: 'Part II', qs: 'Q15 – Q28', desc: 'Short answers — prose (3/4), poetry (3/4), grammar (3/5), road map (1/1 compulsory)', pick: 'Any 10 of 14', marks: '10 × 2 = 20' },
                { part: 'Part III', qs: 'Q29 – Q45', desc: 'Paragraphs and writing — prose (2/4), poetry (2/4), supplementary (1/2), writing (4/6), quote from memory (1/1 compulsory)', pick: 'Any 10 of 17', marks: '10 × 5 = 50' },
                { part: 'Part IV', qs: 'Q46 – Q47', desc: 'Hints development (either/or) and unseen prose/poem comprehension (either/or)', pick: 'Both compulsory', marks: '2 × 8 = 16' },
              ].map((row) => (
                <div key={row.part} className="grid gap-2 rounded-2xl border border-line bg-surface-2 p-4 md:grid-cols-[90px_100px_1fr_150px_130px] md:items-center">
                  <p className="font-display text-sm font-bold text-ink">{row.part}</p>
                  <p className="text-xs text-muted">{row.qs}</p>
                  <p className="text-[13px] leading-5 text-body/85">{row.desc}</p>
                  <p className="text-xs text-muted">{row.pick}</p>
                  <p className="text-xs font-semibold text-ink md:text-right">{row.marks}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="eyebrow">Mock coverage</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">{EXAM_PAPERS.length} full model papers · {EXAM_PAPERS.reduce((sum, paper) => sum + paper.questions.length, 0)} questions</p>
              <p className="mt-1 text-xs text-muted">Each paper includes 14 MCQs, 14 short answers, 17 five-mark questions and 2 eight-mark questions.</p>
            </div>
            <Link to="/exam" className="btn-primary shrink-0">View mock exams <ArrowRight size={15} /></Link>
          </div>
        </div>
      )}
    </div>
  );
}
