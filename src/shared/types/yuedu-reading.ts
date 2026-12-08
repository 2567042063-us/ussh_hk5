export interface YueduSentence {
  zh: string;
  py: string;
  vi: string;
}

export interface YueduPassage {
  id: string;
  kind: string;
  title: string;
  titleVi: string;
  paragraphs: YueduSentence[][];
}
