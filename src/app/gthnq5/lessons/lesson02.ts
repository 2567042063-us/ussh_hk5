import type { LessonConfig } from "./types";

export const lesson02 = {
  id: "lesson02",
  title: "GTHNq5 - Bài 02",
  basePath: "/gthnq5/lesson02",
  header: {
    pinyin: "Dì-èr kè",
    ordinal: "第二课",
    label: "Lesson 2",
    pronunciation: "Yì fēng xìn",
    title: "一封信",
    translation: "A letter",
  },
  menu: [
    { id: "vocab", title: "生词", href: "/gthnq5/lesson02/vocab" },
    { id: "kewen", title: "课文", href: "/gthnq5/lesson02/kewen" },
    {
      id: "translation",
      title: "越中翻译练习",
      href: "/gthnq5/lesson02/translation-quiz",
    },
    {
      id: "word-usage",
      title: "注释+词语用法",
      href: "/gthnq5/lesson02/word-usage",
    },
    { id: "phonetic", title: "语音", href: "/gthnq5/lesson02/phonetic" },
    { id: "phrases", title: "词语", href: "/gthnq5/lesson02/phrases" },
    { id: "exercises", title: "练习", href: "/gthnq5/lesson02/exercises" },
    {
      id: "supplementary",
      title: "补充课文",
      href: "/gthnq5/lesson02/supplementary",
    },
    {
      id: "baitapt4",
      title: "bt (t4)",
      href: "/gthnq5/lesson02/baitapt4",
    },
    {
      id: "phanbiettu",
      title: "Phân biệt từ (t5)",
      href: "/gthnq5/lesson02/phanbiettu",
    },
  ],
} satisfies LessonConfig;
