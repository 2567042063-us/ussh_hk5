import type { LessonConfig } from "./types";

export const lesson22 = {
  id: "lesson22",
  title: "GTHNq4 - Bài 22",
  basePath: "/gthnq4/lesson22",
  header: {
    pinyin: "Dì-èrshí'èr kè",
    ordinal: "第二十二课",
    label: "Lesson 22",
    pronunciation: "Wǒ xiǎng qǐlai le",
    title: "我想起来了",
    translation: "Mình nhớ ra rồi",
  },
  menu: [
    {
      id: "lesson22kewen1",
      title: "课文（一）",
      href: "/gthnq4/lesson22/kewen1",
    },
    {
      id: "lesson22kewen2",
      title: "课文（二）",
      href: "/gthnq4/lesson22/kewen2",
    },
    {
      id: "lesson22translation1",
      title: "课文（一）越中翻译练习",
      href: "/gthnq4/lesson22/translation-quiz-1",
    },
    {
      id: "lesson22translation2",
      title: "课文（二）越中翻译练习",
      href: "/gthnq4/lesson22/translation-quiz-2",
    },
    {
      id: "lesson22supplementary",
      title: "补充课文",
      href: "/gthnq4/lesson22/supplementary",
    },
  ],
} satisfies LessonConfig;
