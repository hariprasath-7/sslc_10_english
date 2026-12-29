import { useState } from 'react';
import { ArrowLeftRight, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

type GrammarTab = 'voice' | 'speech' | 'tenses' | 'pos' | 'errors';

const GRAMMAR_TABS: { id: GrammarTab; label: string }[] = [
  { id: 'voice', label: 'Active ↔ Passive' },
  { id: 'speech', label: 'Direct ↔ Indirect' },
  { id: 'tenses', label: 'Tense Timeline' },
  { id: 'pos', label: 'Parts of Speech' },
  { id: 'errors', label: 'Error Patterns' },
];

const VOICE_EXAMPLES = [
  {
    tense: 'Simple Present',
    rule: 'am / is / are + V3',
    active: { s: 'The teacher', v: 'checks', o: 'the notebooks' },
    passive: { s: 'The notebooks', v: 'are checked', by: 'by the teacher' },
  },
  {
    tense: 'Simple Past',
    rule: 'was / were + V3',
    active: { s: 'The seagull', v: 'caught', o: 'a fish' },
    passive: { s: 'A fish', v: 'was caught', by: 'by the seagull' },
  },
  {
    tense: 'Present Continuous',
    rule: 'am / is / are + being + V3',
    active: { s: 'Students', v: 'are reading', o: 'the poem' },
    passive: { s: 'The poem', v: 'is being read', by: 'by students' },
  },
  {
    tense: 'Present Perfect',
    rule: 'has / have + been + V3',
    active: { s: 'She', v: 'has completed', o: 'the project' },
    passive: { s: 'The project', v: 'has been completed', by: 'by her' },
  },
  {
    tense: 'Modal Verb',
    rule: 'can / will / must + be + V3',
    active: { s: 'We', v: 'must obey', o: 'the rules' },
    passive: { s: 'The rules', v: 'must be obeyed', by: 'by us' },
  },
];

const SPEECH_SHIFTS = [
  { group: 'Tense Backshift', rows: [
    ['am / is / are', 'was / were'],
    ['V1 / writes', 'V2 / wrote'],
    ['wrote / V2', 'had written / had + V3'],
    ['will / can / may', 'would / could / might'],
  ]},
  { group: 'Time & Place Words', rows: [
    ['now', 'then'],
    ['today', 'that day'],
    ['yesterday', 'the previous day'],
    ['tomorrow', 'the next day'],
    ['here / this', 'there / that'],
  ]},
];

const SPEECH_EXAMPLES = [
  {
    kind: 'Statement',
    connector: 'that',
    direct: 'Ravi said, "I am revising my notes today."',
    indirect: 'Ravi said that he was revising his notes that day.',
    shifts: ['"I" → he', 'am revising → was revising', 'today → that day'],
  },
  {
    kind: 'Yes/No Question',
    connector: 'if / whether',
    direct: 'She asked, "Will you join the study group?"',
    indirect: 'She asked whether I would join the study group.',
    shifts: ['asked → asked whether', 'will → would', 'question → statement order'],
  },
  {
    kind: 'Command / Request',
    connector: 'to + V1',
    direct: 'The teacher said, "Write neatly in the exam."',
    indirect: 'The teacher advised us to write neatly in the exam.',
    shifts: ['said → advised', 'quotes removed → to write'],
  },
];

interface TenseNode {
  id: string;
  label: string;
  zone: 'past' | 'present' | 'future';
  x: number;
  formula: string;
  clue: string;
  example: string;
}

const TENSE_NODES: TenseNode[] = [
  { id: 'past-simple', label: 'Simple Past', zone: 'past', x: 105, formula: 'S + V2', clue: 'yesterday, ago, last week, in 2024', example: 'He watched the sea yesterday.' },
  { id: 'past-cont', label: 'Past Cont.', zone: 'past', x: 205, formula: 'was / were + V-ing', clue: 'while, when, at 6 pm yesterday', example: 'She was reading when I called.' },
  { id: 'past-perf', label: 'Past Perfect', zone: 'past', x: 305, formula: 'had + V3', clue: 'before, after, by the time', example: 'The train had left before we reached.' },
  { id: 'pres-simple', label: 'Simple Present', zone: 'present', x: 430, formula: 'S + V1(s/es)', clue: 'always, daily, usually, facts', example: 'The sun rises in the east.' },
  { id: 'pres-cont', label: 'Present Cont.', zone: 'present', x: 530, formula: 'am/is/are + V-ing', clue: 'now, at present, look!, listen!', example: 'They are writing a mock test now.' },
  { id: 'pres-perf', label: 'Present Perfect', zone: 'present', x: 630, formula: 'has/have + V3', clue: 'already, just, yet, since, for', example: 'I have finished Unit 1.' },
  { id: 'fut-simple', label: 'Simple Future', zone: 'future', x: 765, formula: 'will / shall + V1', clue: 'tomorrow, next month, soon', example: 'We will score well in SSLC.' },
  { id: 'fut-cont', label: 'Future Cont.', zone: 'future', x: 865, formula: 'will be + V-ing', clue: 'at this time tomorrow', example: 'I will be revising at 8 pm.' },
];

type PosKey = 'noun' | 'pronoun' | 'verb' | 'adj' | 'adv' | 'prep' | 'conj';

const POS_META: Record<PosKey, { label: string; role: string; color: string }> = {
  noun: { label: 'Noun', role: 'Naming word (person, place, thing)', color: 'bg-accent-soft text-accent-strong border-accent/40' },
  pronoun: { label: 'Pronoun', role: 'Replaces a noun (he, she, it, they)', color: 'bg-[#e6edf5] text-[#35567a] border-[#35567a]/25' },
  verb: { label: 'Verb', role: 'Action or state of being', color: 'bg-success-soft text-success border-success/30' },
  adj: { label: 'Adjective', role: 'Describes a noun', color: 'bg-warning-soft text-warning border-warning/30' },
  adv: { label: 'Adverb', role: 'Modifies verb/adjective (often -ly)', color: 'bg-[#efe8f5] text-[#64427e] border-[#64427e]/25' },
  prep: { label: 'Preposition', role: 'Shows position/time link', color: 'bg-danger-soft text-danger border-danger/25' },
  conj: { label: 'Conjunction', role: 'Joins words or clauses', color: 'bg-ink/10 text-ink border-ink/20' },
};

const POS_SENTENCE: { word: string; pos: PosKey }[] = [
  { word: 'The brave', pos: 'adj' },
  { word: 'seagull', pos: 'noun' },
  { word: 'swiftly', pos: 'adv' },
  { word: 'dived', pos: 'verb' },
  { word: 'into', pos: 'prep' },
  { word: 'the sea', pos: 'noun' },
  { word: 'and', pos: 'conj' },
  { word: 'it', pos: 'pronoun' },
  { word: 'caught', pos: 'verb' },
  { word: 'a fish.', pos: 'noun' },
];

const ERROR_PATTERNS = [
  {
    topic: 'Subject–Verb',
    wrong: 'Each of the boys have a textbook.',
    right: 'Each of the boys has a textbook.',
    rule: 'Each / Everyone / Either / Neither always takes a singular verb.',
  },
  {
    topic: 'Articles',
    wrong: 'He is an university student.',
    right: 'He is a university student.',
    rule: 'Choose "a/an" by sound, not spelling ("yu-ni-versity" starts with consonant sound).',
  },
  {
    topic: 'Prepositions',
    wrong: 'She is senior than me.',
    right: 'She is senior to me.',
    rule: 'Use "to" (not "than") after senior, junior, superior, inferior, prefer.',
  },
  {
    topic: 'Correlatives',
    wrong: 'Though he is poor, but he is honest.',
    right: 'Though he is poor, he is honest.',
    rule: 'Never pair "though / although" with "but" in the same sentence.',
  },
  {
    topic: 'Plural Trap',
    wrong: 'The furnitures are expensive.',
    right: 'The furniture is expensive.',
    rule: 'Furniture, luggage, information, news, scenery stay singular (uncountable).',
  },
  {
    topic: 'Degrees',
    wrong: 'Ravi is more taller than Arun.',
    right: 'Ravi is taller than Arun.',
    rule: 'Never use double comparatives ("more + -er") or double superlatives ("most + -est").',
  },
];

export function VisualGrammarLab() {
  const [tab, setTab] = useState<GrammarTab>('voice');
  const [voiceIdx, setVoiceIdx] = useState(0);
  const [isPassive, setIsPassive] = useState(false);
  const [tenseId, setTenseId] = useState('pres-simple');
  const [activePos, setActivePos] = useState<PosKey | null>(null);

  const voice = VOICE_EXAMPLES[voiceIdx];
  const selectedTense = TENSE_NODES.find((n) => n.id === tenseId) ?? TENSE_NODES[3];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {GRAMMAR_TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors',
              tab === item.id
                ? 'border-ink bg-ink text-surface-2 shadow-sm'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'voice' && (
        <div className="card-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">Visual Transformer · Part II (2 marks)</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">Active ↔ Passive Voice</h2>
              <p className="mt-0.5 text-sm text-muted">Tap the swap button to watch Subject, Verb, and Object switch places.</p>
            </div>
            <button
              type="button"
              onClick={() => setIsPassive((v) => !v)}
              className="btn-primary self-start sm:self-auto"
            >
              <ArrowLeftRight size={15} />
              Show {isPassive ? 'Active' : 'Passive'}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {VOICE_EXAMPLES.map((item, idx) => (
              <button
                key={item.tense}
                type="button"
                onClick={() => {
                  setVoiceIdx(idx);
                  setIsPassive(false);
                }}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  voiceIdx === idx
                    ? 'border-accent-strong bg-accent-soft text-ink'
                    : 'border-line bg-surface text-muted hover:border-accent hover:text-ink',
                )}
              >
                {item.tense}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-surface/75 p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-surface-2">
                {isPassive ? 'Passive Voice' : 'Active Voice'}
              </span>
              <span className="text-xs font-semibold text-accent-strong">Formula: {voice.rule}</span>
            </div>

            {!isPassive ? (
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-accent/40 bg-accent-soft/80 p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-strong">Subject (Doer)</p>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">{voice.active.s}</p>
                </div>
                <div className="rounded-xl border border-success/30 bg-success-soft p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-success">Verb</p>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">{voice.active.v}</p>
                </div>
                <div className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-danger">Object (Receiver)</p>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">{voice.active.o}</p>
                </div>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-danger">New Subject (was Object)</p>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">{voice.passive.s}</p>
                </div>
                <div className="rounded-xl border border-success/30 bg-success-soft p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-success">be + V3</p>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">{voice.passive.v}</p>
                </div>
                <div className="rounded-xl border border-accent/40 bg-accent-soft/80 p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-strong">Agent (by + Doer)</p>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">{voice.passive.by}</p>
                </div>
              </div>
            )}

            <p className="mt-4 text-center text-xs text-muted">
              Rule to remember: <strong className="text-ink">Object moves first → verb becomes (be + V3) → add “by + doer”.</strong>
            </p>
          </div>
        </div>
      )}

      {tab === 'speech' && (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            {SPEECH_SHIFTS.map((block) => (
              <div key={block.group} className="card-white p-5">
                <p className="eyebrow mb-3">{block.group}</p>
                <div className="space-y-2">
                  {block.rows.map(([from, to]) => (
                    <div key={from} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs">
                      <span className="font-semibold text-danger">{from}</span>
                      <ArrowRight size={13} className="shrink-0 text-muted" />
                      <span className="font-semibold text-success">{to}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card-white p-5 sm:p-6">
            <p className="eyebrow mb-3">Worked Transformations</p>
            <div className="space-y-3">
              {SPEECH_EXAMPLES.map((ex) => (
                <div key={ex.kind} className="rounded-2xl border border-line bg-surface/70 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-bold text-accent-strong">{ex.kind}</span>
                    <span className="text-[11px] text-muted">Connector: <strong className="text-ink">{ex.connector}</strong></span>
                  </div>
                  <p className="mt-2.5 text-sm text-muted"><strong className="text-ink">Direct:</strong> {ex.direct}</p>
                  <p className="mt-1 text-sm text-ink"><strong>Indirect:</strong> {ex.indirect}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {ex.shifts.map((s) => (
                      <span key={s} className="rounded-md bg-success-soft px-2 py-0.5 text-[11px] font-medium text-success">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'tenses' && (
        <div className="card-white p-5 sm:p-6">
          <p className="eyebrow">Interactive SVG Timeline</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">Tense Signals at a Glance</h2>
          <p className="mt-0.5 text-sm text-muted">Tap any point on the timeline to see its formula and SSLC exam clue words.</p>

          <div className="mt-5 overflow-x-auto pb-2">
            <svg viewBox="0 0 960 155" className="w-full min-w-[680px]" role="img" aria-label="English tense timeline">
              <rect x="20" y="16" width="335" height="24" rx="12" fill="#f7e4df" />
              <rect x="370" y="16" width="315" height="24" rx="12" fill="#e7f0e2" />
              <rect x="700" y="16" width="240" height="24" rx="12" fill="#efe2d0" />
              <text x="187" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b25544">PAST</text>
              <text x="527" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f7a4a">PRESENT</text>
              <text x="820" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#8a6a3f">FUTURE</text>

              <line x1="35" y1="84" x2="925" y2="84" stroke="#e7dccb" strokeWidth="5" strokeLinecap="round" />
              <line x1="362" y1="54" x2="362" y2="112" stroke="#302424" strokeDasharray="4 4" strokeWidth="1.5" />
              <line x1="692" y1="54" x2="692" y2="112" stroke="#302424" strokeDasharray="4 4" strokeWidth="1.5" />

              {TENSE_NODES.map((node) => {
                const active = node.id === selectedTense.id;
                const fill =
                  node.zone === 'past' ? '#b25544' : node.zone === 'present' ? '#4f7a4a' : '#8a6a3f';
                return (
                  <g
                    key={node.id}
                    onClick={() => setTenseId(node.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle cx={node.x} cy="84" r={active ? 16 : 10} fill={fill} opacity={active ? 0.2 : 0.12} />
                    <circle cx={node.x} cy="84" r={active ? 10 : 7} fill={fill} stroke="#fffaf5" strokeWidth="2.5" />
                    <text
                      x={node.x}
                      y="124"
                      textAnchor="middle"
                      fontSize={active ? '12' : '11'}
                      fontWeight={active ? '700' : '500'}
                      fill={active ? '#302424' : '#8a7c6f'}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 grid gap-3 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-3">
            <div>
              <p className="eyebrow">Formula</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">{selectedTense.formula}</p>
            </div>
            <div>
              <p className="eyebrow">Exam Signal Words</p>
              <p className="mt-1 text-sm font-medium text-accent-strong">{selectedTense.clue}</p>
            </div>
            <div>
              <p className="eyebrow">Example</p>
              <p className="mt-1 text-sm text-ink">{selectedTense.example}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'pos' && (
        <div className="card-white p-5 sm:p-6">
          <p className="eyebrow">Color-Coded Cheat Sheet</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">Parts of Speech</h2>
          <p className="mt-0.5 text-sm text-muted">Tap any part of speech below to highlight it in the sentence.</p>

          <div className="mt-5 rounded-2xl border border-line bg-surface p-5">
            <div className="flex flex-wrap gap-2">
              {POS_SENTENCE.map((item, idx) => {
                const highlighted = !activePos || activePos === item.pos;
                return (
                  <button
                    key={`${item.word}-${idx}`}
                    type="button"
                    onClick={() => setActivePos((curr) => (curr === item.pos ? null : item.pos))}
                    className={cn(
                      'rounded-xl border px-3 py-2 text-left transition-all',
                      POS_META[item.pos].color,
                      !highlighted && 'opacity-30',
                      activePos === item.pos && 'ring-2 ring-ink/30',
                    )}
                  >
                    <span className="block font-display text-base font-bold">{item.word}</span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] opacity-80">
                      {POS_META[item.pos].label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(POS_META) as PosKey[]).map((key) => {
              const meta = POS_META[key];
              const isSelected = activePos === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePos((curr) => (curr === key ? null : key))}
                  className={cn(
                    'rounded-xl border p-3 text-left transition-all',
                    isSelected ? `${meta.color} ring-1 ring-ink/20` : 'border-line bg-surface-2 hover:border-accent',
                  )}
                >
                  <p className="text-xs font-bold text-ink">{meta.label}</p>
                  <p className="mt-0.5 text-[11px] leading-4 text-muted">{meta.role}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'errors' && (
        <div className="grid gap-4 md:grid-cols-2">
          {ERROR_PATTERNS.map((item) => (
            <div key={item.topic} className="card-white p-5">
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-accent-strong">
                {item.topic}
              </span>
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-danger-soft/75 px-3 py-2 text-xs leading-5 text-danger">
                <XCircle size={14} className="mt-0.5 shrink-0" />
                <span className="line-through decoration-danger/60">{item.wrong}</span>
              </p>
              <p className="mt-2 flex items-start gap-2 rounded-xl bg-success-soft px-3 py-2 text-xs font-medium leading-5 text-success">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                <span>{item.right}</span>
              </p>
              <p className="mt-2.5 text-xs leading-5 text-muted">
                <strong className="text-ink">Rule:</strong> {item.rule}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
