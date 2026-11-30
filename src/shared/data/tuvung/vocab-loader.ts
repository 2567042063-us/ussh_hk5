export const bodyPartsVocabularyId = "chude-co-the";

const vocabLoaders = new Map<string, () => Promise<VocabularySet>>([
  [
    "vocabQ3",
    async () => {
      const { book3 } = await import("./vocabQ3");
      return {
        id: "vocabQ3",
        title: "Từ vựng quyển 3",
        words: book3,
      };
    },
  ],
  [
    "vocabQ4",
    async () => {
      const { book4 } = await import("./vocabQ4");
      return {
        id: "vocabQ4",
        title: "Từ vựng quyển 4",
        words: book4,
      };
    },
  ],
  [
    "vocabShou",
    async () => {
      const { vocab } = await import("./vocabShou");
      return {
        id: "vocabShou",
        title: "Từ vựng có bộ 扌",
        words: vocab,
      };
    },
  ],
]);

export const vocabMenu: IMenuGrbt = [
  {
    id: "tu-dien",
    title: "Từ điển Trung - Việt",
    href: "/hk5/tuvung/tu-dien",
  },
  {
    id: "hanzi-review",
    title: "Hanzi Review",
    href: "/hk5/tuvung/hanzi-review",
  },
  {
    id: "vocabQ3",
    title: "Từ vựng quyển 3",
    href: "/hk5/tuvung/vocabQ3",
  },
  {
    id: "vocabQ4",
    title: "Từ vựng quyển 4",
    href: "/hk5/tuvung/vocabQ4",
  },
  {
    id: "vocabShou",
    title: "Từ vựng có bộ 扌",
    href: "/hk5/tuvung/vocabShou",
  },
  {
    id: "gameVocabShou",
    title: "Game - bộ 扌",
    href: "/hk5/tuvung/game-tuvung/vocabShou",
  },
  {
    id: "gameVerb",
    title: "Game - động từ",
    href: "/hk5/tuvung/game-tuvung/verb",
  },
  {
    id: bodyPartsVocabularyId,
    title: "Chủ đề cơ thể",
    href: `/hk5/tuvung/${bodyPartsVocabularyId}`,
  },
  {
    id: "chengyu",
    title: "Thành ngữ",
    href: "/hk5/tuvung/idioms",
  },
];

export async function getVocabById(
  id: string,
): Promise<VocabularySet | undefined> {
  const loadVocab = vocabLoaders.get(id);
  return loadVocab?.();
}

interface VocabularySet {
  id: string;
  title: string;
  words: Word[];
}
