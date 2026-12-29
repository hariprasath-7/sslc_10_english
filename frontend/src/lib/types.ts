export type UnitNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type SectionKind = 'prose' | 'poem' | 'supplementary';

export interface GlossaryItem {
  word: string;
  meaning: string;
}

export interface QAItem {
  q: string;
  a: string;
}

export interface CharacterItem {
  name: string;
  role: string;
  traits: string;
}

export interface ProseData {
  title: string;
  author: string;
  authorBio: string;
  theme: string;
  summary: string[];
  characters: CharacterItem[];
  keyPoints: string[];
  glossary: GlossaryItem[];
  shortQuestions: QAItem[];
  paragraphQuestions: QAItem[];
}

export interface PoemData {
  title: string;
  poet: string;
  poetBio: string;
  theme: string;
  summary: string[];
  stanzas: { label: string; lines: string[] }[];
  figures: { line: string; device: string; explanation: string }[];
  memoriter: boolean;
  shortQuestions: QAItem[];
  paragraphQuestions: QAItem[];
}

export interface SupplementaryData {
  title: string;
  author: string;
  authorBio: string;
  theme: string;
  summary: string[];
  characters: CharacterItem[];
  shortQuestions: QAItem[];
  paragraphQuestions: QAItem[];
}

export interface GrammarTopic {
  title: string;
  concepts: string[];
  examples: { sentence: string; note: string }[];
}

export interface UnitData {
  id: UnitNumber;
  theme: string;
  tagline: string;
  month: string;
  accent: string;
  prose: ProseData;
  poem: PoemData;
  supplementary: SupplementaryData;
  grammar: GrammarTopic[];
}

export interface FlatQuestion {
  id: string;
  unit: UnitNumber;
  section: SectionKind;
  marks: 2 | 5;
  q: string;
  a: string;
  sectionTitle: string;
  unitTheme: string;
}

export interface McqItem {
  id: string;
  unit?: UnitNumber;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface StudyWord {
  word: string;
  meaning: string;
  unit: UnitNumber;
}

export interface WritingTask {
  id: string;
  unit?: UnitNumber;
  title: string;
  category: string;
  prompt: string;
  format: string;
  modelAnswer: string;
  tips: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  createdAt: string;
  isGuest?: boolean;
  googleId?: string;
  picture?: string | null;
  role?: string;
  authProvider?: 'google' | 'demo' | 'guest';
  token?: string;
}

export interface PracticeResult {
  correct: boolean;
  at: string;
}

export interface ExamAnswer {
  questionId: string;
  response: string;
  selfCorrect?: boolean;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  startedAt: string;
  submittedAt: string;
  autoScore: number;
  selfScore: number;
  totalScore: number;
  maxScore: number;
  answers: ExamAnswer[];
}

export interface ProgressState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  practice: Record<string, PracticeResult>;
  bookmarks: string[];
  hardIds: string[];
  masteredIds: string[];
  readUnits: number[];
  examAttempts: ExamAttempt[];
  lastVisited?: { label: string; path: string; at: string };
  name?: string;
}

export type ExamPart = 'I' | 'II' | 'III' | 'IV';

export interface ExamSection {
  part: ExamPart;
  title: string;
  instructions: string;
  marksPerQuestion: number;
  choiceCount: number | null;
  totalQuestions: number;
  maxMarks: number;
}

export interface ExamQuestion {
  id: string;
  part: ExamPart;
  number: number;
  prompt: string;
  options?: string[];
  answer: string | number;
  marks: number;
  source?: string;
}

export interface ExamPaper {
  id: string;
  title: string;
  subtitle: string;
  yearLabel: string;
  durationMinutes: number;
  totalMarks: number;
  sections: ExamSection[];
  questions: ExamQuestion[];
}
