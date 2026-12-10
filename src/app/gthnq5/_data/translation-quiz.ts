export function createTranslationLesson(
  id: string,
  paragraphs: Sentence_gthnq5[][],
  questions: Sentence_gthnq5[],
): Lesson {
  return {
    id,
    items: [...paragraphs.flat(), ...questions].map(({ zh, py, vi }) => ({
      zh,
      pinyin: py,
      vietnamese: vi,
    })),
  };
}
