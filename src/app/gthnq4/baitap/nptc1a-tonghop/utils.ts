import type { Opt } from "./types";

export function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export const norm = (s: string) => s.replace(/[\s,，.。?？!！、;；:：“”"']/g, "");

export const LETTERS = ["A", "B", "C", "D"] as const;

// Viết gọn lựa chọn: opts("颗|kē/嘴|zuǐ/套|tào/张|zhāng")
export const opts = (s: string): Opt[] =>
  s.split("/").map((x) => x.split("|") as Opt);
