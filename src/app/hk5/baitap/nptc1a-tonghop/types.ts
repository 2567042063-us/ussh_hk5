// Lựa chọn: [chữ Hán, pinyin]
export type Opt = [string, string];

// Sửa câu sai: [câu sai, câu đúng, pinyin, nghĩa tiếng Việt, giải thích, ghi chú (tuỳ chọn)]
export type Q = [string, string, string, string, string, string?];
export type Lesson = { id: string; title: string; topic: string; qs: Q[] };

// Chọn vị trí điền từ (câu 51–60)
// stem có đánh dấu vị trí {A}{B}{C}{D}
export type PosQ = [
  stem: string,
  word: string,
  wordPy: string,
  ans: string,
  right: string,
  pinyin: string,
  vi: string,
  why: string,
];

// Chọn đáp án điền vào chỗ trống (câu 61–80); ans = chỉ số 0–3
export type FillQ = [
  stem: string,
  opts: Opt[],
  ans: number,
  right: string,
  pinyin: string,
  vi: string,
  why: string,
];

// Chọn nghĩa của từ gạch chân (câu 81–100); từ gạch chân nằm trong 【】
export type MeanQ = [
  sentence: string,
  word: string,
  wordPy: string,
  opts: Opt[],
  ans: number,
  pinyin: string,
  vi: string,
  why: string,
  note?: string,
];
