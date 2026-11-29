import type { Dialogue, Sentence } from "./Kewen";

// ---- Types đích ----
export interface LessonSentence {
  zh: string;
  pinyin: string;
  vietnamese: string;
  notes?: string;
  speaker?: string;
}

export interface Lesson {
  id: string;
  title?: string;
  items: LessonSentence[];
}

// ---- Helper: chuyển 1 Sentence (nguồn) -> LessonSentence (đích) ----
const toLessonSentence = (s: Sentence, speaker?: string): LessonSentence => ({
  zh: s.zh,
  pinyin: s.py, // đổi tên py -> pinyin
  vietnamese: s.vi, // đổi tên vi -> vietnamese
  ...(speaker ? { speaker } : {}),
});

// ---- Function chính ----
export function dialogueToLesson(
  dialogue: Dialogue,
  id: string,
  title: string,
  options?: {
    /** Gắn tên người nói (tiếng Việt) vào từng câu. Mặc định: true */
    includeSpeaker?: boolean;
    /** Thêm câu intro làm item đầu tiên (không có speaker). Mặc định: false */
    includeIntro?: boolean;
  },
): Lesson {
  const { includeSpeaker = true, includeIntro = false } = options ?? {};

  const items: LessonSentence[] = [];

  // (tuỳ chọn) đưa intro vào đầu
  if (includeIntro) {
    items.push(toLessonSentence(dialogue.intro));
  }

  // duyệt qua từng lượt nói
  for (const t of dialogue.turns) {
    const speakerName = includeSpeaker ? t.speaker.vi : undefined;
    for (const s of t.sentences) {
      items.push(toLessonSentence(s, speakerName));
    }
  }

  return {
    id,
    title: title || dialogue.title.vi, // hoặc dialogue.title.zh nếu bạn muốn
    items,
  };
}
