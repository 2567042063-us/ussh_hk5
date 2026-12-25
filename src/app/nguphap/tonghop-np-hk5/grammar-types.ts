export type SourceKind =
  | "word-usage"
  | "word-usage-extra"
  | "vocab"
  | "kewen"
  | "exercises"
  | "custom";

export type GrammarExample = {
  /** Câu tiếng Trung. Dùng {{...}} để đánh dấu từ/cụm chứa điểm ngữ pháp sẽ tô đỏ đậm. */
  zh: string;
  py: string;
  vi: string;
  /** Từ khóa nguồn để biết câu ví dụ lấy ở đâu (vd: "bk25 q4", "L1 · word-usage · zy2"). */
  source: string;
  /** Phân loại nguồn để dễ đối chiếu/lọc (đặc biệt trên trang GTHNq5). */
  sourceKind?: SourceKind;
};

export type GrammarPoint = {
  slug: string;
  name: string;
  /** Ví dụ: "GTHNq4 - 第十一课", "Bổ sung", "GTHNq5 - 第一课" */
  tags: string[];
  structure?: string[];
  note?: string;
  link?: string;
  ex: GrammarExample[];
};
