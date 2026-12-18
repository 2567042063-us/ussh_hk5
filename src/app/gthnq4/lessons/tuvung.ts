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
    // {
    //     id: "vocabQ3",
    //     title: "Từ vựng quyển 3",
    //     href: "/hk5/tuvung/vocabQ3",
    //   },
    //   {
    //     id: "vocabQ4",
    //     title: "Từ vựng quyển 4",
    //     href: "/hk5/tuvung/vocabQ4",
    //   },
    //   {
    //     id: "vocabShou",
    //     title: "Từ vựng có bộ 扌",
    //     href: "/hk5/tuvung/vocabShou",
    //   },
    //   {
    //     id: "gameVocabShou",
    //     title: "Game - bộ 扌",
    //     href: "/hk5/tuvung/game-tuvung/vocabShou",
    //   },
    //   {
    //     id: "gameVerb",
    //     title: "Game - động từ",
    //     href: "/hk5/tuvung/game-tuvung/verb",
    //   },
    //   {
    //     id: bodyPartsVocabularyId,
    //     title: "Chủ đề cơ thể",
    //     href: `/hk5/tuvung/${bodyPartsVocabularyId}`,
    //   },
    {
      id: "chengyu",
      title: "Thành ngữ",
      href: "/gthnq4/tuvung/idioms",
    },
  ],
} satisfies LessonConfig;
