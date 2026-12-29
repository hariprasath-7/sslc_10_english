import { useState } from 'react';
import { Check, CheckCircle2, Compass, Copy, FileText, Mail, Megaphone, RotateCcw } from 'lucide-react';
import { cn } from '../../lib/utils';

type FrameKind = 'notice' | 'letter' | 'ad' | 'email' | 'roadmap';

const FRAME_TABS: { id: FrameKind; label: string; marks: string; icon: React.ReactNode }[] = [
  { id: 'notice', label: 'Notice', marks: '5m', icon: <FileText size={14} /> },
  { id: 'letter', label: 'Formal Letter', marks: '5m', icon: <FileText size={14} /> },
  { id: 'ad', label: 'Advertisement', marks: '5m', icon: <Megaphone size={14} /> },
  { id: 'email', label: 'Email', marks: '5m', icon: <Mail size={14} /> },
  { id: 'roadmap', label: 'Road Map', marks: '2m', icon: <Compass size={14} /> },
];

const ROADMAP_CHIPS = [
  'Go straight along Gandhi Road.',
  'Walk past the Bus Stand on your left.',
  'Turn right at the signal junction.',
  'Cross the zebra crossing carefully.',
  'You will see the Public Library opposite the Hospital.',
  'Turn left into Lake Street.',
];

const ROADMAP_ANSWER = [
  'Go straight along Gandhi Road.',
  'Walk past the Bus Stand on your left.',
  'Turn right at the signal junction.',
  'You will see the Public Library opposite the Hospital.',
];

export function WritingFrameStudio() {
  const [kind, setKind] = useState<FrameKind>('notice');
  const [copied, setCopied] = useState(false);

  // Notice fields
  const [notice, setNotice] = useState({
    org: 'GOVT. HIGH SCHOOL, CHENNAI',
    date: '15 January 2027',
    title: 'INTER-SCHOOL QUIZ COMPETITION',
    eventDate: '28 January 2027, 10:00 AM',
    venue: 'School Auditorium',
    body: 'Students of Class 10 interested in participating are requested to give their names to the English Literary Club Secretary on or before 22 January.',
    sign: 'Arun Kumar',
    role: 'Club Secretary',
  });

  // Letter fields
  const [letter, setLetter] = useState({
    from: 'Priya R,\n12, Anna Nagar,\nMadurai – 625020',
    date: '15 January 2027',
    to: 'The Editor,\nThe Hindu,\nMadurai – 625002',
    subject: 'Request to improve street lighting in Anna Nagar',
    body: 'Through the columns of your esteemed daily, I wish to draw the attention of the authorities to the poor street lighting in our locality. Several lamps have remained non-functional for weeks, causing safety concerns after sunset. I kindly request the concerned officials to repair them at the earliest.',
    sign: 'Priya R',
  });

  // Ad fields
  const [ad, setAd] = useState({
    brand: 'MAGIZH SMART WATCH',
    slogan: 'Track Smarter. Live Better.',
    offer: 'FLAT 30% OFF',
    highlights: 'Heart-rate & sleep monitor\n7-day battery backup\nWater resistant (IP68)\n1-year warranty',
    contact: 'Visit: MG Road, Chennai · Call: 98XXX XXXXX',
  });

  // Email fields
  const [email, setEmail] = useState({
    to: 'kavya.sslc@example.com',
    subject: 'Invitation to our Annual Science Expo',
    salutation: 'Dear Kavya,',
    body: 'I hope you are preparing well for the SSLC exams. Our school is hosting the Annual Science Expo this Saturday at 9:30 AM. I would be thrilled if you could join us and visit our robotics stall.',
    sign: 'Warm regards,\nHarini',
  });

  // Road map builder
  const [steps, setSteps] = useState<string[]>([]);
  const [roadmapChecked, setRoadmapChecked] = useState(false);

  const copyPreview = (text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  const formattedNotice = `${notice.org}\nNOTICE\n${notice.date}\n\n${notice.title}\n\n${notice.body}\nDate & Time: ${notice.eventDate}\nVenue: ${notice.venue}\n\n${notice.sign}\n(${notice.role})`;
  const formattedLetter = `From:\n${letter.from}\n\nDate: ${letter.date}\n\nTo:\n${letter.to}\n\nSir/Madam,\n\nSub: ${letter.subject}\n\n${letter.body}\n\nThank you.\n\nYours faithfully,\n${letter.sign}`;
  const formattedEmail = `To: ${email.to}\nSubject: ${email.subject}\n\n${email.salutation}\n\n${email.body}\n\n${email.sign}`;

  const toggleStep = (chip: string) => {
    setRoadmapChecked(false);
    setSteps((prev) => (prev.includes(chip) ? prev.filter((s) => s !== chip) : [...prev, chip]));
  };

  const roadmapCorrect =
    steps.length === ROADMAP_ANSWER.length && steps.every((s, idx) => s === ROADMAP_ANSWER[idx]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {FRAME_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setKind(tab.id);
              setCopied(false);
            }}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
              kind === tab.id
                ? 'border-ink bg-ink text-surface-2 shadow-sm'
                : 'border-line bg-surface-2 text-body hover:border-accent hover:text-ink',
            )}
          >
            {tab.icon} {tab.label}
            <span className={cn('rounded-full px-1.5 py-0.5 text-[10px]', kind === tab.id ? 'bg-white/15 text-accent' : 'bg-accent-soft text-accent-strong')}>
              {tab.marks}
            </span>
          </button>
        ))}
      </div>

      {kind === 'notice' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card-white space-y-3 p-5">
            <p className="eyebrow">Fill the boxes</p>
            <input className="input text-sm" value={notice.org} onChange={(e) => setNotice({ ...notice, org: e.target.value })} placeholder="School / Organization" />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input text-sm" value={notice.date} onChange={(e) => setNotice({ ...notice, date: e.target.value })} placeholder="Date" />
              <input className="input text-sm" value={notice.venue} onChange={(e) => setNotice({ ...notice, venue: e.target.value })} placeholder="Venue" />
            </div>
            <input className="input text-sm" value={notice.title} onChange={(e) => setNotice({ ...notice, title: e.target.value })} placeholder="Heading" />
            <input className="input text-sm" value={notice.eventDate} onChange={(e) => setNotice({ ...notice, eventDate: e.target.value })} placeholder="Event date & time" />
            <textarea className="input min-h-[90px] text-sm" value={notice.body} onChange={(e) => setNotice({ ...notice, body: e.target.value })} placeholder="Body" />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input text-sm" value={notice.sign} onChange={(e) => setNotice({ ...notice, sign: e.target.value })} placeholder="Name" />
              <input className="input text-sm" value={notice.role} onChange={(e) => setNotice({ ...notice, role: e.target.value })} placeholder="Designation" />
            </div>
          </div>

          <div className="card-white flex flex-col p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">Exam-Ready Box Preview</p>
              <button type="button" onClick={() => copyPreview(formattedNotice)} className="btn-ghost px-3 py-1 text-xs">
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="flex-1 rounded-xl border-2 border-ink bg-white p-5 text-sm leading-6 text-ink">
              <p className="text-center text-xs font-bold tracking-wider">{notice.org}</p>
              <p className="mt-1 text-center text-sm font-extrabold tracking-[0.2em] underline">NOTICE</p>
              <p className="mt-2 text-xs text-muted">{notice.date}</p>
              <p className="mt-2 text-center font-display text-base font-bold">{notice.title}</p>
              <p className="mt-3 text-sm leading-6 text-body">{notice.body}</p>
              <p className="mt-3 text-xs"><strong>When:</strong> {notice.eventDate}</p>
              <p className="text-xs"><strong>Venue:</strong> {notice.venue}</p>
              <p className="mt-5 font-semibold">{notice.sign}</p>
              <p className="text-xs text-muted">{notice.role}</p>
            </div>
            <p className="mt-3 text-[11px] text-muted">
              5/5 checklist: <strong>Outer box</strong> · <strong>“NOTICE” heading</strong> · <strong>Date</strong> · <strong>When & Venue</strong> · <strong>Signature</strong>.
            </p>
          </div>
        </div>
      )}

      {kind === 'letter' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card-white space-y-3 p-5">
            <p className="eyebrow">Formal Letter Fields</p>
            <textarea className="input min-h-[72px] text-sm" value={letter.from} onChange={(e) => setLetter({ ...letter, from: e.target.value })} placeholder="From address" />
            <input className="input text-sm" value={letter.date} onChange={(e) => setLetter({ ...letter, date: e.target.value })} placeholder="Date" />
            <textarea className="input min-h-[72px] text-sm" value={letter.to} onChange={(e) => setLetter({ ...letter, to: e.target.value })} placeholder="To address" />
            <input className="input text-sm" value={letter.subject} onChange={(e) => setLetter({ ...letter, subject: e.target.value })} placeholder="Subject line" />
            <textarea className="input min-h-[100px] text-sm" value={letter.body} onChange={(e) => setLetter({ ...letter, body: e.target.value })} placeholder="Body paragraph" />
            <input className="input text-sm" value={letter.sign} onChange={(e) => setLetter({ ...letter, sign: e.target.value })} placeholder="Sender name" />
          </div>

          <div className="card-white flex flex-col p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">Exam Preview</p>
              <button type="button" onClick={() => copyPreview(formattedLetter)} className="btn-ghost px-3 py-1 text-xs">
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="flex-1 whitespace-pre-wrap rounded-xl border border-line bg-white p-5 font-sans text-[13px] leading-6 text-ink">
              {formattedLetter}
            </pre>
            <p className="mt-3 text-[11px] text-muted">
              5/5 checklist: <strong>From / To</strong> · <strong>Date</strong> · <strong>Sub line</strong> · <strong>Salutation</strong> · <strong>Yours faithfully</strong>.
            </p>
          </div>
        </div>
      )}

      {kind === 'ad' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card-white space-y-3 p-5">
            <p className="eyebrow">Advertisement Elements</p>
            <input className="input text-sm" value={ad.brand} onChange={(e) => setAd({ ...ad, brand: e.target.value })} placeholder="Product / Event name" />
            <input className="input text-sm" value={ad.slogan} onChange={(e) => setAd({ ...ad, slogan: e.target.value })} placeholder="Catchy slogan" />
            <input className="input text-sm" value={ad.offer} onChange={(e) => setAd({ ...ad, offer: e.target.value })} placeholder="Discount / Offer badge" />
            <textarea className="input min-h-[100px] text-sm" value={ad.highlights} onChange={(e) => setAd({ ...ad, highlights: e.target.value })} placeholder="One highlight per line" />
            <input className="input text-sm" value={ad.contact} onChange={(e) => setAd({ ...ad, contact: e.target.value })} placeholder="Address & phone" />
          </div>

          <div className="card-white flex flex-col p-5">
            <p className="eyebrow mb-3">Poster Box Preview</p>
            <div className="flex-1 rounded-2xl border-2 border-dashed border-ink bg-white p-6 text-center">
              <span className="inline-block -rotate-2 rounded-full bg-danger px-3.5 py-1 text-xs font-extrabold tracking-wider text-white">
                {ad.offer}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">{ad.brand}</h3>
              <p className="mt-1 text-sm italic text-accent-strong">“{ad.slogan}”</p>
              <div className="mx-auto mt-4 max-w-xs space-y-1.5 rounded-xl bg-accent-soft/60 px-4 py-3 text-left text-xs font-medium text-ink">
                {ad.highlights.split('\n').filter(Boolean).map((line) => (
                  <p key={line}>• {line}</p>
                ))}
              </div>
              <p className="mt-4 border-t border-line pt-3 text-xs font-semibold text-body">{ad.contact}</p>
            </div>
            <p className="mt-3 text-[11px] text-muted">
              5/5 checklist: <strong>Border box</strong> · <strong>Catchy title & slogan</strong> · <strong>Offer starburst</strong> · <strong>Bullet features</strong> · <strong>Contact</strong>.
            </p>
          </div>
        </div>
      )}

      {kind === 'email' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card-white space-y-3 p-5">
            <p className="eyebrow">Email Fields</p>
            <input className="input text-sm" value={email.to} onChange={(e) => setEmail({ ...email, to: e.target.value })} placeholder="Recipient email" />
            <input className="input text-sm" value={email.subject} onChange={(e) => setEmail({ ...email, subject: e.target.value })} placeholder="Subject" />
            <input className="input text-sm" value={email.salutation} onChange={(e) => setEmail({ ...email, salutation: e.target.value })} placeholder="Greeting" />
            <textarea className="input min-h-[100px] text-sm" value={email.body} onChange={(e) => setEmail({ ...email, body: e.target.value })} placeholder="Body" />
            <textarea className="input min-h-[60px] text-sm" value={email.sign} onChange={(e) => setEmail({ ...email, sign: e.target.value })} placeholder="Sign-off" />
          </div>

          <div className="card-white flex flex-col p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">Email Box Preview</p>
              <button type="button" onClick={() => copyPreview(formattedEmail)} className="btn-ghost px-3 py-1 text-xs">
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="flex-1 overflow-hidden rounded-xl border border-ink/80 bg-white text-sm">
              <div className="border-b border-line bg-surface px-4 py-2 text-xs">
                <p><strong>To:</strong> {email.to}</p>
                <p className="mt-0.5"><strong>Subject:</strong> {email.subject}</p>
              </div>
              <div className="whitespace-pre-line p-4 text-[13px] leading-6 text-ink">
                {email.salutation}
                {'\n\n'}
                {email.body}
                {'\n\n'}
                {email.sign}
              </div>
            </div>
          </div>
        </div>
      )}

      {kind === 'roadmap' && (
        <div className="card-white p-5 sm:p-6">
          <p className="eyebrow">Part II · Guaranteed 2 Marks</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">SVG Road Map Directions Trainer</h2>
          <p className="mt-1 text-sm text-muted">
            Goal: Guide a stranger from <strong>YOU ARE HERE</strong> to the <strong>Public Library</strong>. Tap the direction steps in the right order.
          </p>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface p-4">
            <svg viewBox="0 0 680 260" className="w-full min-w-[540px]" role="img" aria-label="Town road map from start to Public Library">
              <rect x="0" y="0" width="680" height="260" rx="16" fill="#fcf4ee" />
              {/* Gandhi Road (horizontal) */}
              <rect x="20" y="128" width="440" height="36" fill="#e7dccb" />
              <line x1="25" y1="146" x2="455" y2="146" stroke="#fffaf5" strokeWidth="2" strokeDasharray="10 8" />
              <text x="205" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fill="#433333">GANDHI ROAD</text>
              {/* Signal Junction vertical road */}
              <rect x="424" y="20" width="36" height="220" fill="#e7dccb" />
              <line x1="442" y1="25" x2="442" y2="235" stroke="#fffaf5" strokeWidth="2" strokeDasharray="10 8" />
              <text x="442" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#302424">SIGNAL</text>
              {/* Start Marker */}
              <circle cx="62" cy="146" r="10" fill="#4f7a4a" />
              <text x="62" y="185" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4f7a4a">YOU ARE HERE</text>
              {/* Bus Stand (north of Gandhi Road = left when walking east) */}
              <rect x="190" y="68" width="120" height="44" rx="8" fill="#efe2d0" stroke="#b79e7e" strokeWidth="1.5" />
              <text x="250" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#8a6a3f">BUS STAND</text>
              {/* Hospital (west side of south road) */}
              <rect x="305" y="188" width="102" height="48" rx="8" fill="#f7e4df" stroke="#b25544" strokeWidth="1.5" />
              <text x="356" y="216" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b25544">HOSPITAL</text>
              {/* Public Library (east side, opposite Hospital) */}
              <rect x="480" y="188" width="136" height="48" rx="8" fill="#e7f0e2" stroke="#4f7a4a" strokeWidth="2" />
              <text x="548" y="210" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f7a4a">PUBLIC</text>
              <text x="548" y="224" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f7a4a">LIBRARY</text>
              {/* Suggested path arrow */}
              <path d="M 74 146 L 442 146 L 442 212 L 474 212" fill="none" stroke="#8a6a3f" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {ROADMAP_CHIPS.map((chip) => {
              const selected = steps.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => toggleStep(chip)}
                  className={cn(
                    'rounded-xl border px-3 py-2 text-xs font-medium transition-colors',
                    selected
                      ? 'border-ink bg-ink text-surface-2'
                      : 'border-line bg-surface-2 text-ink hover:border-accent',
                  )}
                >
                  {selected ? `${steps.indexOf(chip) + 1}. ` : '+ '}
                  {chip}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setRoadmapChecked(true)} disabled={!steps.length} className="btn-primary text-xs">
              <CheckCircle2 size={14} /> Check directions
            </button>
            <button
              type="button"
              onClick={() => {
                setSteps([]);
                setRoadmapChecked(false);
              }}
              className="btn-ghost text-xs"
            >
              <RotateCcw size={13} /> Clear
            </button>
          </div>

          {roadmapChecked && (
            <div
              className={cn(
                'mt-4 rounded-xl border p-4 text-xs leading-6',
                roadmapCorrect
                  ? 'border-success/25 bg-success-soft text-success'
                  : 'border-warning/30 bg-warning-soft text-warning',
              )}
            >
              {roadmapCorrect ? (
                <p className="font-semibold">Perfect! Clear, ordered directions earn a full 2/2 marks.</p>
              ) : (
                <div>
                  <p className="font-semibold">Model answer order:</p>
                  <ol className="mt-1 list-inside list-decimal text-body">
                    {ROADMAP_ANSWER.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
