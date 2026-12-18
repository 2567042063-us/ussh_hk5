export interface Example {
  zh: string;
  py: string;
  vi: string;
  added?: boolean;
}

export interface Word {
  hanzi: string;
  pinyin: string;
  pos: string;
  meanings: string[];
  lesson?: number | number[];
  usage?: string;
  examples: Example[];
}

export type GameWord = readonly [
  string,
  string,
  string,
  string,
  string,
  string,
];

export const N = "danh từ";
export const V = "động từ";
export const A = "tính từ";
export const D = "phó từ";
export const P = "giới từ";
export const R = "đại từ";
export const Q = "lượng từ";
export const NU = "số từ";
export const T = "trợ từ";
export const C = "liên từ";
export const I = "thán từ";
export const M = "động từ năng nguyện";
export const X = "cụm từ";
export const PN = "tên riêng";
export const PRE = "tiền tố";
export const SUF = "hậu tố";

export const e = (zh: string, py: string, vi: string): Example => ({
  zh,
  py,
  vi,
});

export const w = (
  hanzi: string,
  pinyin: string,
  pos: string,
  meaning: string,
  lesson?: number | number[],
  ex?: Example | Example[],
  usage?: string,
): Word => ({
  hanzi,
  pinyin,
  pos,
  meanings: meaning.split(" | "),
  lesson,
  usage,
  examples: Array.isArray(ex) ? ex : ex ? [ex] : [],
});
