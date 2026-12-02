import type { LessonConfig } from "./types";

export const lesson24 = {
  id: "lesson24",
  title: "GTHNq4 - Bài 24",
  basePath: "/gthnq4/lesson24",
  header: {
    pinyin: "Dì-èrshísì kè",
    ordinal: "第二十四课",
    label: "Lesson 24",
    pronunciation: "Yǒu kùnnan zhǎo jǐngchá",
    title: "有困难找警察",
    translation: "Gặp khó khăn hãy tìm cảnh sát",
  },
  menu: [
    {
      id: "lesson24kewen1",
      title: "课文（一）",
      href: "/gthnq4/lesson24/kewen1",
    },
    {
      id: "lesson24kewen2",
      title: "课文（二）",
      href: "/gthnq4/lesson24/kewen2",
    },
    {
      id: "lesson24translation1",
      title: "课文（一）越中翻译练习",
      href: "/gthnq4/lesson24/translation-quiz-1",
    },
    {
      id: "lesson24translation2",
      title: "课文（二）越中翻译练习",
      href: "/gthnq4/lesson24/translation-quiz-2",
    },
    {
      id: "lesson24supplementary",
      title: "补充课文",
      href: "/gthnq4/lesson24/supplementary",
    },
  ],
} satisfies LessonConfig;
