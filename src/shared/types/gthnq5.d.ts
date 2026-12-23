declare global {
  interface Sentence_gthnq5 {
    zh: string;
    py: string;
    vi: string;
  }

  interface Para_gthnq5 {
    kind?: "greet" | "sign";
    s: Sentence_gthnq5[];
  }
}

export type Gthnq5VocabSentence = {
  zh: string;
  py: string;
  vi: string;
  hl?: string[];
  hlPy?: string[];
  hlVi?: string[];
  added?: boolean;
  tag?: string;
};

export type Gthnq5VocabPhrase = {
  zh: string;
  py: string;
  vi: string;
  tag?: string;
};

export type Gthnq5VocabUsageGroup = {
  label: string;
  items: Gthnq5VocabPhrase[];
  tag?: string;
};

export type Gthnq5VocabRelated = {
  label: string;
  pos?: string[];
  zh: string;
  py?: string;
  hanViet?: string;
  vi?: string;
  usage?: Gthnq5VocabUsageGroup[];
  examples: Gthnq5VocabSentence[];
  tag?: string;
};

export type Gthnq5VocabComparePoint = {
  zh: string;
  py?: string;
  desc: string;
  eg?: Gthnq5VocabPhrase[];
  examples?: Gthnq5VocabSentence[];
  tag?: string;
};

export type Gthnq5VocabCompare = {
  title: string;
  points: Gthnq5VocabComparePoint[];
  examples?: Gthnq5VocabSentence[];
  tag?: string;
};

export type Gthnq5VocabEntry = {
  id: string | number;
  zh: string;
  py: string;
  pos: string[];
  hanViet?: string;
  vi: string;
  en?: string;
  usage?: Gthnq5VocabUsageGroup[];
  examples: Gthnq5VocabSentence[];
  related?: Gthnq5VocabRelated[];
  compare?: Gthnq5VocabCompare[];
  notes?: string[];
};

export type Gthnq5VocabSection = {
  title: string;
  subtitle?: string;
  entries: Gthnq5VocabEntry[];
  jumpLinks?: boolean;
};

export type Gthnq5Lesson03HighlightSentence = {
  zh: string;
  py: string;
  vi: string;
  hl?: string;
};

export type Gthnq5Lesson03HighlightParagraph = {
  kind?: "greet" | "sign";
  s: Gthnq5Lesson03HighlightSentence[];
};

export type Gthnq5Lesson03HighlightTip = {
  kind: "de" | "bian" | "a";
  title: string;
  body: string;
};

export type Gthnq5Baitap4Ex1Item = {
  vi: string;
  zh: string;
  keys: string[];
  notes: string[];
};

export type Gthnq5Baitap4Key = "A" | "B" | "C";

export type Gthnq5Baitap4Ex2Item = {
  frags: Record<Gthnq5Baitap4Key, string>;
  answer: Gthnq5Baitap4Key[];
  vi: string;
  tip: string;
};

export type Gthnq5QuizOption = { zh: string; py: string };

export type Gthnq5QuizQuestion = {
  q: string;
  a: string[];
  choices?: Gthnq5QuizOption[];
  alt?: string[][];
  pair?: boolean;
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

export type Gthnq5QuizTab = {
  id: string;
  label: string;
  sub: string;
  options?: Gthnq5QuizOption[];
  items: Gthnq5QuizQuestion[];
};

export type Gthnq5QuizPositionItem = {
  q: string;
  word: Gthnq5QuizOption;
  a: string[];
  alt?: string[];
  full: string;
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

export type Gthnq5QuizFillItem = {
  q: string;
  word: Gthnq5QuizOption;
  chk?: string;
  a: string;
  alt?: string[];
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

export type Gthnq5QuizParagraph = {
  sents: { k: string; t: string }[];
  a: string;
  full: string;
  py: string;
  vi: string;
  note: string;
};

export type Gthnq5QuizCorrection = {
  wrong: string;
  a: string;
  alt?: string[];
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

export type Gthnq5QuizSituation = {
  s: string;
  py: string;
  vi: string;
  hint: string;
};

export type Gthnq5QuizSayItem = {
  q: string;
  qpy: string;
  qvi: string;
  word: Gthnq5QuizOption;
  sample: string;
  py: string;
  vi: string;
  note: string;
};

export type Gthnq5QuizSayItemWithOptionalWord = Omit<
  Gthnq5QuizSayItem,
  "word"
> & {
  word?: Gthnq5QuizOption;
};

export type Gthnq5ExerciseAnswerItem = {
  q: string;
  a?: string[];
  full?: string;
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

export type Gthnq5ExerciseAnswerBank = {
  label: string;
  words: { zh: string; py: string }[];
};

export type Gthnq5ExerciseAnswerSection = {
  id: string;
  title: string;
  sub: string;
  banks?: Gthnq5ExerciseAnswerBank[];
  intro?: string;
  items: Gthnq5ExerciseAnswerItem[];
};

export type Gthnq5WordUsageEntry = {
  id: string;
  sec: string;
  h: string;
  p: string;
  v: string;
};

export type Gthnq5Lesson05WordUsageEntry = Gthnq5WordUsageEntry & {
  n: string;
};

export type Gthnq5Lesson05QuizOption = { zh: string; py: string };

export type Gthnq5Lesson05QuizQuestion = {
  q: string;
  a: string[];
  choices?: Gthnq5Lesson05QuizOption[];
  alt?: string[][];
  pair?: boolean;
  starts?: string;
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

export type Gthnq5Lesson05QuizTab = {
  id: string;
  label: string;
  sub: string;
  options?: Gthnq5Lesson05QuizOption[];
  items: Gthnq5Lesson05QuizQuestion[];
};

export type Gthnq5Lesson05QuizParagraph = {
  sents: { k: string; t: string }[];
  a: string;
  full: string;
  py: string;
  vi: string;
  note: string;
};

export type Gthnq5Lesson05QuizFix = {
  wrong: string;
  a: string;
  alt?: string[];
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

export type Gthnq5Lesson05ShizaiQuestion = {
  parts: [string, string];
  answer: string;
  vi: string;
  tip: string;
};

export type Gthnq5Lesson05YongBuZhaoQuestion = {
  parts: [string, string];
  answers: string[];
  pinyin: string;
  vi: string;
};

export type Gthnq5Lesson05TranslationExerciseItem = {
  id: string;
  question: string;
  answer: string;
  pinyin: string;
  explanation: string;
};

export type Gthnq5Lesson05TranslationExerciseSection = {
  title: string;
  items: Gthnq5Lesson05TranslationExerciseItem[];
};

export type Gthnq5Lesson05SupplementarySentence = [
  zh: string,
  pinyin: string,
  vietnamese: string,
];

export type Gthnq5Lesson05DialogueLine = [
  speaker: string,
  zh: string,
  pinyin: string,
  vietnamese: string,
];

export type Gthnq5Lesson05DialogueSection = [
  title: string,
  lines: Gthnq5Lesson05DialogueLine[],
];
