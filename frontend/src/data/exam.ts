import type { ExamPaper, ExamQuestion, ExamSection } from '../lib/types';
import { ALL_QUESTIONS, MEMORITER_POEMS, UNITS } from './units';
import { EXAM_BLUEPRINT_NOTE, ONE_MARKS, WRITING_TASKS } from './practice';

interface GrammarShort {
  prompt: string;
  answer: string;
}

const GRAMMAR_SHORT: GrammarShort[] = [
  { prompt: 'Change the voice: Please call him at once.', answer: 'You are requested to call him at once.' },
  { prompt: 'Change the voice: Do not walk on the grass.', answer: 'You are advised not to walk on the grass.' },
  { prompt: 'Change the voice: Have you invited Raman to the party?', answer: 'Has Raman been invited to the party (by you)?' },
  { prompt: 'Change the voice: Nobody should violate the rules.', answer: 'The rules should not be violated.' },
  { prompt: 'Complete using a suitable modal: When I was a child, I ______ climb trees easily. (ability in the past)', answer: 'could' },
  { prompt: 'Complete using a suitable modal: You ______ buy this book; it is worth buying. (advice)', answer: 'should' },
  { prompt: 'Fill in the blank with the correct tense: Keerthi ______ (finish) his work by next week.', answer: 'will have finished' },
  { prompt: 'Fill in the blank with a suitable article: There is ______ lawn behind ______ house.', answer: 'a; the' },
  { prompt: 'Choose the correct preposition: We stayed at home ______ the bad weather. (because of / instead of / according to)', answer: 'because of' },
  { prompt: 'Rewrite as a complex sentence: On seeing the teacher, the children stood up.', answer: 'When the children saw the teacher, they stood up.' },
  { prompt: 'Rewrite as a compound sentence: He is sick but he attends the rehearsal.', answer: 'He is sick, yet he attends the rehearsal. (or) He is sick and yet he attends the rehearsal.' },
  { prompt: 'Identify the non-finite verb and its type: He wants to learn French.', answer: 'to learn — infinitive' },
  { prompt: 'Change into reported speech: He said, "I am tired."', answer: 'He said that he was tired.' },
  { prompt: 'Combine using a correlative conjunction: She is a dancer. She is a singer.', answer: 'She is not only a dancer but also a singer.' },
  { prompt: 'Fill in the blank with the correct form of the verb: The quality of dal ______ (be) not good.', answer: 'is' },
];

interface RoadMapItem {
  prompt: string;
  answer: string;
}

const ROAD_MAPS: RoadMapItem[] = [
  {
    prompt:
      'Study the road map and answer: You are standing at the Bus Stand on Main Road, facing north. Walk 100 metres along Main Road, turn right at the clock tower, and walk 50 metres. The Public Library is on your left, opposite the park. (a) How will you reach the Public Library from the Bus Stand? (b) What is opposite the Public Library?',
    answer:
      '(a) From the Bus Stand, walk 100 metres north along Main Road, turn right at the clock tower, and walk 50 metres. The Public Library is on the left. (b) A park is opposite the Public Library.',
  },
  {
    prompt:
      'Study the road map and answer: You are at the Railway Station on Station Road. Walk straight for 200 metres, turn left at the traffic signal, and walk 100 metres. The City Hospital is on the right, next to the post office. (a) How do you reach the City Hospital from the Railway Station? (b) What is next to the City Hospital?',
    answer:
      '(a) From the Railway Station, walk straight along Station Road for 200 metres, turn left at the traffic signal, and walk 100 metres. The City Hospital is on the right. (b) The post office is next to the City Hospital.',
  },
  {
    prompt:
      'Study the road map and answer: You are at the Market on Bazaar Street. Walk 80 metres east, take the first right turn, and walk 30 metres. The Government School is on your right, beside the water tank. (a) How do you reach the Government School from the Market? (b) Which landmark is beside the school?',
    answer:
      '(a) From the Market, walk 80 metres east along Bazaar Street, take the first right turn, and walk 30 metres. The Government School is on the right. (b) A water tank is beside the school.',
  },
];

interface HintTask {
  prompt: string;
  answer: string;
}

const HINT_TASKS: HintTask[] = [
  {
    prompt:
      'Develop the following hints into a paragraph of about 150 words:\nA thirsty crow — hot day — flying — saw a pot — water low — could not reach — thought of a plan — picked up pebbles — dropped into pot — water rose — drank — flew away happily.\nMoral: Where there is a will, there is a way.',
    answer:
      'It was a very hot day. A thirsty crow was flying in search of water. At last he saw a pot of water under a tree. He flew down and looked into it, but the water was too low for his beak to reach. He tried several times but could not drink. The clever crow did not lose heart. He looked around and saw some pebbles lying nearby. He picked up a pebble and dropped it into the pot. The water rose a little. He repeated this many times. Slowly the water came up to the brim. The crow drank the cool water greedily and flew away happily. Where there is a will, there is a way.',
  },
  {
    prompt:
      'Develop the following hints into a paragraph of about 150 words:\nAn old farmer — four sons — always quarrelled — farmer worried — gave them a bundle of sticks — asked to break it — none could — gave one stick each — broke easily — taught lesson — unity is strength.\nMoral: United we stand, divided we fall.',
    answer:
      'An old farmer lived in a village with his four sons. The sons quarrelled with one another all the time. The farmer was worried about their future. One day he called them and gave them a bundle of sticks. He asked each of them to break the bundle. They tried with all their strength, but not one could break it. Then the farmer untied the bundle and gave one stick to each son. Each broke his stick easily. The farmer told them that if they stayed united like the bundle, nobody could harm them, but if they quarrelled, they would be as weak as single sticks. The sons understood the lesson and lived in peace. United we stand, divided we fall.',
  },
];

interface UnseenTask {
  prompt: string;
  answer: string;
}

const UNSEEN_TASKS: UnseenTask[] = [
  {
    prompt:
      'Read the passage and answer the questions:\n\nA small act of kindness can change a person\'s whole day. One rainy morning, a schoolboy named Arun noticed an old woman struggling to cross the road with two heavy bags. The traffic was heavy and the signal was about to change. Arun quickly ran to her, took one bag and walked with her to the other side. The old woman smiled and thanked him. She said she had been standing there for ten minutes, afraid to cross. Arun missed his usual bus, but he reached school on time and felt happy all day. His teacher, hearing the story, told the class that kindness costs nothing but means everything.\n\n(a) What was the old woman struggling to do? (b) How did Arun help her? (c) What did the teacher tell the class? (d) What is the message of the passage?',
    answer:
      '(a) The old woman was struggling to cross the busy road while carrying two heavy bags. (b) Arun ran to her, took one of her bags and walked with her across the road to the other side. (c) The teacher told the class that kindness costs nothing but means everything. (d) The passage shows that small acts of kindness can brighten someone\'s day and make a real difference in the world.',
  },
  {
    prompt:
      'Read the poem and answer the questions:\n\nLittle drops of water,\nLittle grains of sand,\nMake the mighty ocean\nAnd the pleasant land.\n\nLittle deeds of kindness,\nLittle words of love,\nMake our earth an Eden,\nLike the heaven above.\n\n(a) What do little drops of water and little grains of sand make? (b) What do little deeds of kindness and little words of love make our earth? (c) Pick out the rhyming words from the first stanza. (d) What is the central idea of the poem?',
    answer:
      '(a) Little drops of water and little grains of sand make the mighty ocean and the pleasant land. (b) Little deeds of kindness and little words of love make our earth an Eden, like heaven above. (c) The rhyming words are "sand" and "land"; "water" and "lower" are not paired in the first stanza, so the main pair is sand/land. (d) The central idea is that small things, done consistently and with love, can produce great results.',
  },
];

function pick<T>(items: T[], offset: number, count: number): T[] {
  const out: T[] = [];
  for (let i = 0; i < count; i++) {
    out.push(items[(offset + i) % items.length]);
  }
  return out;
}

function buildPaper(variant: number): ExamPaper {
  const questions: ExamQuestion[] = [];
  const offset = (variant - 1) * 3;

  const mcqs = pick(ONE_MARKS, offset * 2, 14);
  mcqs.forEach((mcq, index) => {
    questions.push({
      id: `v${variant}-q${index + 1}`,
      part: 'I',
      number: index + 1,
      prompt: mcq.prompt,
      options: mcq.options,
      answer: mcq.answer,
      marks: 1,
      source: mcq.unit ? `Unit ${mcq.unit}` : undefined,
    });
  });

  const proseShort = ALL_QUESTIONS.filter((q) => q.section === 'prose' && q.marks === 2);
  const poemShort = ALL_QUESTIONS.filter((q) => q.section === 'poem' && q.marks === 2);
  const prosePara = ALL_QUESTIONS.filter((q) => q.section === 'prose' && q.marks === 5);
  const poemPara = ALL_QUESTIONS.filter((q) => q.section === 'poem' && q.marks === 5);
  const suppPara = ALL_QUESTIONS.filter((q) => q.section === 'supplementary' && q.marks === 5);

  let number = 15;
  const partII: { prompt: string; answer: string; source?: string }[] = [];
  pick(proseShort, offset, 4).forEach((q) => partII.push({ prompt: q.q, answer: q.a, source: `Prose · Unit ${q.unit} · ${q.sectionTitle}` }));
  pick(poemShort, offset + 1, 4).forEach((q) => partII.push({ prompt: q.q, answer: q.a, source: `Poem · Unit ${q.unit} · ${q.sectionTitle}` }));
  pick(GRAMMAR_SHORT, offset, 5).forEach((g) => partII.push({ prompt: g.prompt, answer: g.answer, source: 'Grammar' }));
  const roadMap = ROAD_MAPS[(variant - 1) % ROAD_MAPS.length];
  partII.push({ prompt: roadMap.prompt, answer: roadMap.answer, source: 'Road Map (compulsory)' });

  partII.forEach((item) => {
    questions.push({
      id: `v${variant}-q${number}`,
      part: 'II',
      number,
      prompt: item.prompt,
      answer: item.answer,
      marks: 2,
      source: item.source,
    });
    number++;
  });

  number = 29;
  const partIII: { prompt: string; answer: string; source?: string }[] = [];
  pick(prosePara, offset, 4).forEach((q) => partIII.push({ prompt: q.q, answer: q.a, source: `Prose · Unit ${q.unit} · ${q.sectionTitle}` }));
  pick(poemPara, offset + 1, 4).forEach((q) => partIII.push({ prompt: q.q, answer: q.a, source: `Poem · Unit ${q.unit} · ${q.sectionTitle}` }));
  pick(suppPara, offset + 1, 2).forEach((q) => partIII.push({ prompt: q.q, answer: q.a, source: `Supplementary · Unit ${q.unit} · ${q.sectionTitle}` }));
  const writing = pick(WRITING_TASKS, offset, 6);
  writing.forEach((task) => partIII.push({ prompt: task.prompt, answer: task.modelAnswer, source: `Writing · ${task.category}` }));

  const poem = MEMORITER_POEMS[variant % MEMORITER_POEMS.length];
  const stanza = poem.poem.stanzas[0];
  partIII.push({
    prompt: `Quote from memory: the first stanza of the poem "${poem.poem.title}" by ${poem.poem.poet}.`,
    answer: stanza.lines.join('\n'),
    source: `Poem · Unit ${poem.id} · Quote from memory (compulsory)`,
  });

  partIII.forEach((item) => {
    questions.push({
      id: `v${variant}-q${number}`,
      part: 'III',
      number,
      prompt: item.prompt,
      answer: item.answer,
      marks: 5,
      source: item.source,
    });
    number++;
  });

  number = 46;
  const hint = HINT_TASKS[(variant - 1) % HINT_TASKS.length];
  const unseen = UNSEEN_TASKS[(variant - 1) % UNSEEN_TASKS.length];
  questions.push({
    id: `v${variant}-q${number}`,
    part: 'IV',
    number,
    prompt: hint.prompt,
    answer: hint.answer,
    marks: 8,
    source: 'Hints Development (compulsory)',
  });
  number++;
  questions.push({
    id: `v${variant}-q${number}`,
    part: 'IV',
    number,
    prompt: unseen.prompt,
    answer: unseen.answer,
    marks: 8,
    source: 'Unseen Comprehension (compulsory)',
  });

  const sections: ExamSection[] = [
    {
      part: 'I',
      title: 'Part I — Objective Type',
      instructions: 'Answer all FOURTEEN questions. Each question carries 1 mark.',
      marksPerQuestion: 1,
      choiceCount: null,
      totalQuestions: 14,
      maxMarks: 14,
    },
    {
      part: 'II',
      title: 'Part II — Short Answer',
      instructions: 'Answer any TEN questions. Q28 (Road Map) is compulsory. Each question carries 2 marks.',
      marksPerQuestion: 2,
      choiceCount: 10,
      totalQuestions: 14,
      maxMarks: 20,
    },
    {
      part: 'III',
      title: 'Part III — Paragraph and Writing',
      instructions: 'Answer any TEN questions. Q45 (Quote from Memory) is compulsory. Each question carries 5 marks.',
      marksPerQuestion: 5,
      choiceCount: 10,
      totalQuestions: 17,
      maxMarks: 50,
    },
    {
      part: 'IV',
      title: 'Part IV — Hints Development and Comprehension',
      instructions: 'Answer BOTH questions. Each question carries 8 marks.',
      marksPerQuestion: 8,
      choiceCount: null,
      totalQuestions: 2,
      maxMarks: 16,
    },
  ];

  return {
    id: `mock-${variant}`,
    title: `SSLC 2027 Model Exam ${variant}`,
    subtitle: 'Full-length practice paper based on the 2025–26 Tamil Nadu SSLC English pattern',
    yearLabel: '100 marks · 3 hours',
    durationMinutes: 180,
    totalMarks: 100,
    sections,
    questions,
  };
}

export const EXAM_PAPERS: ExamPaper[] = [buildPaper(1), buildPaper(2), buildPaper(3)];
export const EXAM_PAPERS_BY_ID = Object.fromEntries(EXAM_PAPERS.map((exam) => [exam.id, exam])) as Record<string, ExamPaper>;

export { EXAM_BLUEPRINT_NOTE };

export const EXAM_TIPS = [
  'Read the whole paper in the first 5 minutes and mark the questions you will answer.',
  'In Part II and Part III, answer only the required number of questions; extra answers are not evaluated.',
  'Quote from Memory (Q45) and Road Map (Q28) are compulsory — learn the memoriter poems thoroughly.',
  'For 5-mark answers, write about 100–150 words with a clear opening, 2–3 points and a closing line.',
  'Spend the last 10 minutes revising spellings, punctuation and question numbers.',
];
