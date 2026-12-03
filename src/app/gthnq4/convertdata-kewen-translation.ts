export type VocabSentence = { zh: string; pinyin: string; vietnamese: string };

type Sentence = { zh: string; py: string; vi: string };

type Dialogue = {
  title: Sentence;
  intro: Sentence;
  turns: { sentences: Sentence[] }[];
};

const toVocab = ({ zh, py, vi }: Sentence): VocabSentence => ({
  zh,
  pinyin: py,
  vietnamese: vi,
});

export const flattenText = (paragraphs: Sentence[][]): VocabSentence[] =>
  paragraphs.flat().map(toVocab);

export const flattenDialogue = (
  dialogue: Dialogue,
  opts: { includeTitle?: boolean; includeIntro?: boolean } = {},
): VocabSentence[] => {
  const { includeTitle = true, includeIntro = true } = opts;
  const hasIntro =
    dialogue.intro.zh.trim() ||
    dialogue.intro.py.trim() ||
    dialogue.intro.vi.trim();

  return [
    ...(includeTitle ? [toVocab(dialogue.title)] : []),
    ...(includeIntro && hasIntro ? [toVocab(dialogue.intro)] : []),
    ...dialogue.turns.flatMap((turn) => turn.sentences.map(toVocab)),
  ];
};
