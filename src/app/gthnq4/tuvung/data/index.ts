import { gameVocabShou } from "./game-vocabShou";
import { bodyParts } from "./vocabBodyParts";
import { book3 } from "./vocabQ3";
import { book4 } from "./vocabQ4";
import { vocab as shouVocab } from "./vocabShou";
import type { GameWord, Word } from "./vocabTypes";

export type VocabSetId = "vocabQ3" | "vocabQ4" | "vocabShou" | "vocabBodyParts";

export interface VocabSetConfig {
  id: VocabSetId;
  title: string;
  shortTitle: string;
  // subtitle: string;
  words: Word[];
  gameWords?: readonly GameWord[];
  gameTitle?: string;
}

export const VOCAB_SETS: VocabSetConfig[] = [
  {
    id: "vocabQ3",
    title: "Từ vựng GTHN Quyển 3 (tập Thượng)",
    shortTitle: "Quyển 3",
    // subtitle: "",
    words: book3,
  },
  {
    id: "vocabQ4",
    title: "Từ vựng GTHN Quyển 4 (tập Hạ)",
    shortTitle: "Quyển 4",
    // subtitle: "",
    words: book4,
  },
  {
    id: "vocabShou",
    title: "Từ vựng có bộ 扌",
    shortTitle: "Bộ thủ 扌",
    // subtitle: "Từ vựng hành động tay với bộ tài gảy & trò chơi ôn tập",
    words: shouVocab,
    gameWords: gameVocabShou,
    gameTitle: "Game từ vựng có bộ 扌",
  },
  {
    id: "vocabBodyParts",
    title: "Từ vựng về chủ đề cơ thể",
    shortTitle: "Chủ đề cơ thể",
    // subtitle: "Từ vựng HSK 4 về bộ phận cơ thể và sức khỏe",
    words: bodyParts,
  },
];

export function getVocabSet(id: string): VocabSetConfig | undefined {
  return VOCAB_SETS.find((item) => item.id === id);
}
