import type { GrammarPoint } from "./grammar-types";

export const GRAMMAR_BASE_URL = ".";

export const grammarHref = (p: Pick<GrammarPoint, "slug" | "link">) =>
  p.link ?? `${GRAMMAR_BASE_URL}/${p.slug}`;

/** Bỏ dấu (pinyin + tiếng Việt) để tìm kiếm không phụ thuộc dấu */
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

const SEP = " - ";

/** "GTHNq4 - 第十一课" -> "GTHNq4" ; "Bổ sung" -> "Bổ sung" */
export const tagGroup = (tag: string) => tag.split(SEP)[0];

/** "GTHNq4 - 第十一课" -> "第十一课" ; "Bổ sung" -> "Bổ sung" */
export const tagLabel = (tag: string) => tag.split(SEP)[1] ?? tag;

/** Loại bỏ dấu đánh dấu {{...}} để tìm kiếm / sao chép câu chữ Hán thuần */
export const stripHl = (zh: string) => zh.replace(/\{\{|\}\}/g, "");

/** Tách chuỗi thành các phần thường / phần tô đỏ đậm từ {{...}} */
export function parseHlSegments(
  zh: string,
): Array<{ text: string; highlight: boolean }> {
  const parts: Array<{ text: string; highlight: boolean }> = [];
  const regex = /\{\{([^}]+)\}\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(zh)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: zh.slice(lastIndex, match.index), highlight: false });
    }
    parts.push({ text: match[1], highlight: true });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < zh.length) {
    parts.push({ text: zh.slice(lastIndex), highlight: false });
  }
  return parts;
}
