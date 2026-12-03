export type SentenceOrderQuestion = {
  id: string;
  words: string[];
  answer: string[];
  acceptedAnswers?: string[][];
  sentence: string;
  pinyin?: string;
  vietnamese?: string;
  group?: string;
  groupLabel?: string;
  badge?: string;
};

export type SentenceOrderingExerciseProps = {
  questions: SentenceOrderQuestion[];
  title: string;
  description: string;
  prompt?: string;
  shuffleWords?: boolean;
  retryWrong?: boolean;
  groupFilterLabel?: string;
};
