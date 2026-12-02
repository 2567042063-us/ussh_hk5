import type { LessonConfig } from "./types";

export const lesson21 = {
  id: "lesson21",
  title: "GTHNq4 - Bài 21",
  basePath: "/gthnq4/lesson21",
  header: {
    pinyin: "Dì-èrshíyī kè",
    ordinal: "第二十一课",
    label: "Lesson 21",
    pronunciation: "Shān zhème gāo, nǐ pá de shàngqù ma",
    title: "山这么高，你爬得上去吗",
    translation: "Núi cao thế này, bạn leo lên được không",
  },
  menu: [
    {
      id: "lesson21kewen1",
      title: "课文（一）",
      href: "/gthnq4/lesson21/kewen1",
    },
    {
      id: "lesson21kewen2",
      title: "课文（二）",
      href: "/gthnq4/lesson21/kewen2",
    },
    {
      id: "lesson21translation1",
      title: "课文（一）越中翻译练习",
      href: "/gthnq4/lesson21/translation-quiz-1",
    },
    {
      id: "lesson21translation2",
      title: "课文（二）越中翻译练习",
      href: "/gthnq4/lesson21/translation-quiz-2",
    },
    {
      id: "lesson21supplementary",
      title: "补充课文",
      href: "/gthnq4/lesson21/supplementary",
    },
  ],
} satisfies LessonConfig;
