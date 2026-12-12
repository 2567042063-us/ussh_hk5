import type { LessonConfig } from "./types";

export const lesson07 = {
  id: "lesson07",
  title: "GTHNq5 - Bài 07",
  basePath: "/gthnq5/lesson07",
  header: {
    pinyin: "Dì-qī kè",
    ordinal: "第七课",
    label: "Lesson 7",
    pronunciation: "Chéngyǔ gùshi",
    title: "成语故事",
    translation: "Idiom stories",
  },
  menu: [
    { id: "vocab", title: "生词", href: "/gthnq5/lesson07/vocab" },
    { id: "kewen1", title: "课文（一）", href: "/gthnq5/lesson07/kewen1" },
    { id: "kewen2", title: "课文（二）", href: "/gthnq5/lesson07/kewen2" },
    {
      id: "translation",
      title: "越中翻译练习",
      href: "/gthnq5/lesson07/translation-quiz",
    },
    // {
    //   id: "word-usage",
    //   title: "注释+词语用法",
    //   href: "/gthnq5/lesson07/word-usage",
    // },
    { id: "phonetic", title: "语音", href: "/gthnq5/lesson07/phonetic" },
    { id: "phrases", title: "词语", href: "/gthnq5/lesson07/phrases" },
    { id: "exercises", title: "练习", href: "/gthnq5/lesson07/exercises" },
    {
      id: "supplementary",
      title: "补充课文",
      href: "/gthnq5/lesson07/supplementary",
    },
  ],
} satisfies LessonConfig;
