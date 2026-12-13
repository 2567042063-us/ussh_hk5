import type { Point } from "./types";

// TODO: đổi sang domain/bài học thật khi sẵn sàng
export const GRAMMAR_BASE_URL = ".";

export const grammarHref = (p: Point) =>
  p.link ?? `${GRAMMAR_BASE_URL}/${p.slug}`;

// Bỏ dấu (pinyin + tiếng Việt) để tìm kiếm không phụ thuộc dấu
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
