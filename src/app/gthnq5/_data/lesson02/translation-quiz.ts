import { paragraphs, questions } from "./kewen";

export const translationLesson: Lesson = {
  id: "gthnq5-lesson02",
  items: [...paragraphs.flatMap((paragraph) => paragraph.s), ...questions].map(
    ({ zh, py, vi }) => ({
      zh,
      pinyin: py,
      vietnamese: vi,
    }),
  ),
};
