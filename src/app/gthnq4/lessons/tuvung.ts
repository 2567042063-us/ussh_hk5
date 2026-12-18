import type { LessonConfig } from "./types";

export const tuvungq4 = {
  id: "tuvung",
  title: "GTHNq4 - Từ vựng",
  basePath: "/gthnq4/tuvung",
  header: {
    pinyin: "",
    ordinal: "",
    label: "",
    pronunciation: "",
    title: "",
    translation: "",
  },
  menu: [
    {
      id: "vocabQ3",
      title: "Từ vựng quyển 3",
      href: "/gthnq4/tuvung/vocabQ3",
    },
    {
      id: "vocabQ4",
      title: "Từ vựng quyển 4",
      href: "/gthnq4/tuvung/vocabQ4",
    },
    {
      id: "vocabShou",
      title: "Từ vựng có bộ 扌",
      href: "/gthnq4/tuvung/vocabShou",
    },
    {
      id: "vocabBodyParts",
      title: "Từ vựng Body Parts",
      href: `/gthnq4/tuvung/vocabBodyParts`,
    },
    {
      id: "chengyu",
      title: "Thành ngữ",
      href: "/gthnq4/tuvung/idioms",
    },
  ],
} satisfies LessonConfig;
