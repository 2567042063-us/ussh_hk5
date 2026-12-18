import React from "react";

export type Idiom = {
  id: string;
  title: string;
  pinyin: string;
  meaning: string;
  example?: string;
  image?: string;
};

export type Sentence = {
  zh: string;
  py: string;
  vi: string;
};

export type ParsedIdiom = Idiom & {
  order: number;
  examples: Sentence[];
  searchIndex: string;
};

export function normalizeSearch(text: string): string {
  return text
    .replace(/<[^>]+>/g, " ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

export function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseExamples(raw?: string): Sentence[] {
  if (!raw?.trim()) return [];
  return raw
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim());
      return {
        zh: lines[0] ?? "",
        py: lines[1] ?? "",
        vi: lines.slice(2).join(" "),
      };
    });
}

/** Tô nổi bật cụm bọc bởi **...** trong câu ví dụ */
export function MarkedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        const match = part.match(/^\*\*(.+)\*\*$/);
        if (match) {
          return (
            <mark
              key={idx}
              className="rounded bg-rose-50 px-1 py-0.5 font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
            >
              {match[1]}
            </mark>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

/** Render nội dung inline có chứa <span class="ztai__zh ...">...</span> an toàn bằng JSX */
export function InlineMeaningSegments({ raw }: { raw: string }) {
  const parts = raw.split(/(<span\b[^>]*>.*?<\/span>)/gi);
  return (
    <>
      {parts.map((part, idx) => {
        const spanMatch = part.match(/^<span\b[^>]*>(.*?)<\/span>$/i);
        if (spanMatch) {
          return (
            <span
              key={idx}
              className="ztai__zh text-[1.08em] font-semibold text-stone-900 dark:text-white"
            >
              {spanMatch[1]}
            </span>
          );
        }
        const cleaned = part.replace(/<[^>]+>/g, "");
        return <React.Fragment key={idx}>{cleaned}</React.Fragment>;
      })}
    </>
  );
}

/** Tách meaning (có <br />) thành từng dòng có phân cấp dễ đọc */
export function StructuredMeaning({
  meaning,
  title,
  large = false,
}: {
  meaning: string;
  title: string;
  large?: boolean;
}) {
  const rawLines = meaning
    .split(/<br\s*\/?>/gi)
    .map((line) => line.trim())
    .filter(Boolean);

  const normalizedTitle = title.replace(/[\s，,。．.]/g, "");

  const cleanedLines = rawLines
    .map((line, index) => {
      const plain = stripHtml(line).replace(/[\s，,。．.]/g, "");
      if (index === 0 && rawLines.length > 1 && plain === normalizedTitle) {
        return "";
      }
      const prefixDotMatch = line.match(/^([^．]+)\s*．\s*(.+)$/);
      if (
        prefixDotMatch &&
        prefixDotMatch[1].replace(/[\s，,。．.]/g, "") === normalizedTitle
      ) {
        return prefixDotMatch[2].trim();
      }
      return line;
    })
    .filter(Boolean);

  return (
    <div
      className={`space-y-2 leading-relaxed text-stone-700 dark:text-slate-300 ${
        large ? "text-[22px]" : "text-[15px]"
      }`}
    >
      {cleanedLines.map((line, idx) => {
        if (/^Nghĩa đen\s*:/i.test(line)) {
          const rest = line.replace(/^Nghĩa đen\s*:/i, "").trim();
          return (
            <p key={idx} className="text-stone-600 dark:text-slate-400">
              <span className="font-medium text-stone-500 dark:text-slate-400">
                Nghĩa đen:{" "}
              </span>
              <InlineMeaningSegments raw={rest} />
            </p>
          );
        }

        if (/^(↳|Nghĩa\s*:)/i.test(line)) {
          const rest = line.replace(/^(↳|Nghĩa\s*:)\s*/i, "").trim();
          return (
            <p
              key={idx}
              className="font-medium text-stone-900 dark:text-slate-100"
            >
              <span className="mr-1.5 text-sky-600 dark:text-sky-400">
                Ý nghĩa:
              </span>
              <InlineMeaningSegments raw={rest} />
            </p>
          );
        }

        if (line.startsWith("~")) {
          const rest = line.slice(1).trim();
          return (
            <p
              key={idx}
              className={`mt-1 rounded-lg bg-stone-50 px-3 py-2 text-stone-600 dark:bg-slate-800/70 dark:text-slate-300 ${
                large ? "text-[18px]" : "text-sm"
              }`}
            >
              <span className="font-medium text-stone-800 dark:text-slate-200">
                Liên quan:{" "}
              </span>
              <InlineMeaningSegments raw={rest} />
            </p>
          );
        }

        return (
          <p
            key={idx}
            className={
              idx === 0 && cleanedLines.length > 1
                ? "font-medium text-stone-900 dark:text-slate-100"
                : "text-stone-700 dark:text-slate-300"
            }
          >
            <InlineMeaningSegments raw={line} />
          </p>
        );
      })}
    </div>
  );
}

/** Ảnh minh hoạ giữ nguyên tỉ lệ tự nhiên (không bị ép/cắt trục Y) */
export function IdiomIllustration({
  src,
  alt,
  className = "mt-3 w-full max-w-xs",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = React.useState(false);
  if (failed) return null;
  return (
    <div className={`overflow-hidden dark:bg-slate-800 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="block h-auto w-full"
      />
    </div>
  );
}
