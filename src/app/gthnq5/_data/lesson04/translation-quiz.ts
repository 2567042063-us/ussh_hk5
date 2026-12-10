import { bai4_1_lixiang, bai4_2_yaojiancaihong } from "./kewen";

export const translationLesson1: Lesson = {
  id: "gthnq5-lesson04-1",
  items: bai4_1_lixiang
    .flatMap((paragraph) => paragraph.s)
    .map(({ zh, py, vi }) => ({
      zh,
      pinyin: py,
      vietnamese: vi,
    })),
};

export const translationLesson2: Lesson = {
  id: "gthnq5-lesson04-2",
  items: bai4_2_yaojiancaihong
    .flatMap((paragraph) => paragraph.s)
    .map(({ zh, py, vi }) => ({
      zh,
      pinyin: py,
      vietnamese: vi,
    })),
};
