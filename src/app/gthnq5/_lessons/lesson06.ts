import type { LessonConfig } from "./types";

export const lesson06 = {
  id: "lesson06",
  title: "GTHNq5 - Bài 06",
  basePath: "/gthnq5/lesson06",
  header: {
    pinyin: "Dì-liù kè",
    ordinal: "第六课",
    label: "Lesson 6",
    pronunciation: "Chī pútao",
    title: "吃葡萄",
    translation: "Eating grapes",
  },
  menu: [
    { id: "vocab", title: "生词", href: "/gthnq5/lesson06/vocab" },
    {
      id: "vocabshouhuo",
      title: "生词 _ 收获",
      href: "/gthnq5/lesson06/vocab-shouhuo",
    },

    { id: "kewen", title: "课文", href: "/gthnq5/lesson06/kewen" },
    {
      id: "translation",
      title: "越中翻译练习",
      href: "/gthnq5/lesson06/translation-quiz",
    },
    // {
    //   id: "word-usage",
    //   title: "注释+词语用法",
    //   href: "/gthnq5/lesson06/word-usage",
    // },
    { id: "phonetic", title: "语音", href: "/gthnq5/lesson06/phonetic" },
    { id: "phrases", title: "词语", href: "/gthnq5/lesson06/phrases" },
    { id: "exercises", title: "练习", href: "/gthnq5/lesson06/exercises" },
    {
      id: "supplementary",
      title: "补充课文",
      href: "/gthnq5/lesson06/supplementary",
    },
    {
      id: "btbuliaoxiangmeidao",
      title: "不料 · 想没到 · 竟然 ",
      href: "/gthnq5/lesson06/bt-buliao-xiangmeidao",
    },
  ],
} satisfies LessonConfig;
