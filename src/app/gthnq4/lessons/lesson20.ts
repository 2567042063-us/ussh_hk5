import type { LessonConfig } from "./types";

export const lesson20 = {
  id: "lesson20",
  title: "GTHNq4 - Bài 20",
  basePath: "/gthnq4/lesson20",
  header: {
    pinyin: "Dì-èrshí kè",
    ordinal: "第二十课",
    label: "Lesson 20",
    pronunciation: "Wǒ kàn de dǒng, dànshì tīng bu dǒng",
    title: "我看得懂，但是听不懂",
    translation: "Mình xem hiểu được, nhưng nghe không hiểu",
  },
  menu: [
    {
      id: "lesson20kewen1",
      title: "课文（一）",
      href: "/gthnq4/lesson20/kewen1",
    },
    {
      id: "lesson20kewen2",
      title: "课文（二）",
      href: "/gthnq4/lesson20/kewen2",
    },
    {
      id: "lesson20translation1",
      title: "课文（一）越中翻译练习",
      href: "/gthnq4/lesson20/translation-quiz-1",
    },
    {
      id: "lesson20translation2",
      title: "课文（二）越中翻译练习",
      href: "/gthnq4/lesson20/translation-quiz-2",
    },
    {
      id: "lesson20supplementary",
      title: "补充课文",
      href: "/gthnq4/lesson20/supplementary",
    },
  ],
} satisfies LessonConfig;
