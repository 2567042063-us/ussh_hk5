export type Ex = [zh: string, py: string, vi: string];

export type Point = {
  /** dùng để ghép link học chi tiết: `${GRAMMAR_BASE_URL}/${slug}` */
  slug: string;
  name: string;
  /** ví dụ: "GTHNq4 - 第十一课" (có thể gắn nhiều tag) */
  tags: string[];
  structure?: string[];
  note?: string;
  /** ghi đè link mặc định khi đã có bài học chi tiết thật */
  link?: string;
  ex: Ex[];
};
