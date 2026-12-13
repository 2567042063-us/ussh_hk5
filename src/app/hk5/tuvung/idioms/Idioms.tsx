"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronDown, Eye, EyeOff, List, Search, X } from "lucide-react";

import { idiomsList } from "./idioms-data";

/* ============================== TYPES ============================== */

export type Idiom = {
  id: string;
  title: string;
  pinyin: string;
  meaning: string;
  example?: string;
  image?: string;
};

type Sentence = {
  zh: string;
  py: string;
  vi: string;
};

/* ============================ HELPERS ============================== */

function normalizeSearch(text: string): string {
  return text
    .replace(/<[^>]+>/g, " ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseExamples(raw?: string): Sentence[] {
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

/* =========================== SUB-COMPONENTS ============================ */

/** Tô nổi bật cụm bọc bởi **...** trong câu ví dụ */
function MarkedText({ text }: { text: string }) {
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
function InlineMeaningSegments({ raw }: { raw: string }) {
  const parts = raw.split(/(<span\b[^>]*>.*?<\/span>)/gi);
  return (
    <>
      {parts.map((part, idx) => {
        const spanMatch = part.match(/^<span\b[^>]*>(.*?)<\/span>$/i);
        if (spanMatch) {
          return (
            <span
              key={idx}
              className="ztai__zh text-[17px] font-semibold text-stone-900 dark:text-white"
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
function StructuredMeaning({
  meaning,
  title,
}: {
  meaning: string;
  title: string;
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
    <div className="space-y-1.5 text-[15px] leading-relaxed text-stone-700 dark:text-slate-300">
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
              className="mt-1 rounded-lg bg-stone-50 px-3 py-2 text-sm text-stone-600 dark:bg-slate-800/70 dark:text-slate-300"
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
function IdiomIllustration({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <div className="mt-3 w-full max-w-sm overflow-hidden dark:bg-slate-800">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={800}
        sizes="(max-width: 512px) 100vw, 512px"
        onError={() => setFailed(true)}
        className="block h-auto w-full"
      />
    </div>
  );
}

/* =========================== MAIN COMPONENT ============================ */

export default function Idioms({
  imageBaseUrl = "",
}: {
  imageBaseUrl?: string;
}) {
  const [query, setQuery] = useState("");
  const [showPinyin, setShowPinyin] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [showIndex, setShowIndex] = useState(false);
  const [expandedCompactIds, setExpandedCompactIds] = useState<
    Record<string, boolean>
  >({});

  const parsedItems = useMemo(
    () =>
      (idiomsList as Idiom[]).map((item, idx) => {
        const examples = parseExamples(item.example);
        const plainMeaning = stripHtml(item.meaning);
        const searchIndex = normalizeSearch(
          [
            item.title,
            item.pinyin,
            plainMeaning,
            examples.map((e) => `${e.zh} ${e.py} ${e.vi}`).join(" "),
          ].join(" "),
        );
        return {
          ...item,
          order: idx + 1,
          examples,
          searchIndex,
        };
      }),
    [],
  );

  const filteredItems = useMemo(() => {
    const normQuery = normalizeSearch(query);
    if (!normQuery) return parsedItems;
    return parsedItems.filter((item) => item.searchIndex.includes(normQuery));
  }, [parsedItems, query]);

  const toggleCompactExpand = (id: string) => {
    setExpandedCompactIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resolveImageUrl = (src?: string) => {
    if (!src) return undefined;
    if (/^https?:\/\//i.test(src)) return src;
    return `${imageBaseUrl}${src}`;
  };

  return (
    <main className="mx-auto w-full min-w-0 max-w-5xl px-3 py-4 sm:px-5 sm:py-6">
      {/* Page Title */}
      <header className="mb-3">
        <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-2xl">
          <span className="ztai__zh font-semibold">成语 · </span>
          Thành ngữ &amp; Quán ngữ
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
          <span className="tabular-nums">{parsedItems.length}</span> thành ngữ
        </p>
      </header>

      {/* Sticky Search & Quick Controls (luôn bám đầu màn hình khi cuộn) */}
      <div className="sticky top-0 z-30 -mx-3 mb-5 border-b border-stone-200 bg-white/95 px-3 py-3 backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-800/95 sm:-mx-5 sm:px-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm chữ Hán, pinyin hoặc nghĩa..."
              aria-label="Tìm kiếm thành ngữ"
              className="w-full rounded-lg border border-stone-200 bg-white py-2 pl-9 pr-8 text-sm text-stone-900 placeholder:text-stone-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Xoá từ khoá tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {showPinyin ? (
                <Eye className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-stone-400" />
              )}
              <span>{showPinyin ? "Ẩn Pinyin" : "Hiện Pinyin"}</span>
            </button>

            <button
              type="button"
              onClick={() => setCompactMode((v) => !v)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span>{compactMode ? "Chế độ chi tiết" : "Chế độ thu gọn"}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowIndex((v) => !v)}
              aria-expanded={showIndex}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                showIndex
                  ? "border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-500/70 dark:bg-sky-950/60 dark:text-sky-200"
                  : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Mục lục</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  showIndex ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Collapsible Quick Index inside sticky bar */}
        {showIndex && (
          <nav
            aria-label="Mục lục thành ngữ"
            className="mt-3 max-h-[55vh] overflow-y-auto rounded-xl border border-stone-200 bg-stone-50/95 p-3 dark:border-slate-700 dark:bg-slate-800/95"
          >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <a
                  key={item.id}
                  href={`#idiom-${item.id}`}
                  onClick={() => setShowIndex(false)}
                  className="flex items-baseline gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors hover:bg-white dark:hover:bg-slate-700/70"
                >
                  <span className="w-6 shrink-0 text-xs font-medium tabular-nums text-stone-400 dark:text-slate-500">
                    {String(item.order).padStart(2, "0")}
                  </span>
                  <span className="ztai__zh truncate font-medium text-stone-800 dark:text-slate-100">
                    {item.title}
                  </span>
                  {showPinyin && (
                    <span className="truncate text-xs text-stone-400 dark:text-slate-400">
                      {item.pinyin}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>

      {/* Results */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-stone-200 bg-white px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <p className="text-sm text-stone-600 dark:text-slate-300">
            Không tìm thấy thành ngữ nào khớp với “{query}”.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 cursor-pointer rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Xoá tìm kiếm
          </button>
        </div>
      ) : compactMode ? (
        /* Compact Study Grid */
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredItems.map((item) => {
            const isExpanded = Boolean(expandedCompactIds[item.id]);
            return (
              <article
                key={item.id}
                id={`idiom-${item.id}`}
                className="scroll-mt-32 rounded-xl border border-stone-200 bg-white p-4 transition-colors dark:border-slate-700/80 dark:bg-slate-900/60 sm:scroll-mt-24"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-medium tabular-nums text-stone-400 dark:text-slate-500">
                        {String(item.order).padStart(2, "0")}
                      </span>
                      <h2 className="ztai__zh text-xl font-semibold text-stone-900 dark:text-white">
                        {item.title}
                      </h2>
                    </div>
                    {showPinyin && (
                      <p className="mt-0.5 text-xs font-medium text-sky-700 dark:text-sky-300">
                        {item.pinyin}
                      </p>
                    )}
                  </div>

                  {item.examples.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleCompactExpand(item.id)}
                      className="shrink-0 cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-stone-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {isExpanded ? "Thu gọn" : `${item.examples.length} ví dụ`}
                    </button>
                  )}
                </div>

                <div className="mt-2.5 border-t border-stone-100 pt-2.5 dark:border-slate-800">
                  <StructuredMeaning
                    meaning={item.meaning}
                    title={item.title}
                  />
                </div>

                {isExpanded && item.examples.length > 0 && (
                  <div className="mt-3 space-y-2.5 border-t border-stone-100 pt-3 dark:border-slate-800">
                    {item.examples.map((ex, ei) => (
                      <div key={ei} className="space-y-0.5 text-sm">
                        <p className="ztai__zh text-base text-stone-900 dark:text-slate-100">
                          <MarkedText text={ex.zh} />
                        </p>
                        {showPinyin && ex.py && (
                          <p className="text-xs text-stone-500 dark:text-slate-400">
                            <MarkedText text={ex.py} />
                          </p>
                        )}
                        {ex.vi && (
                          <p className="text-sm text-stone-700 dark:text-slate-300">
                            <MarkedText text={ex.vi} />
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        /* Detailed Editorial Reading Stack */
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const imgSrc = resolveImageUrl(item.image);
            return (
              <article
                key={item.id}
                id={`idiom-${item.id}`}
                className="scroll-mt-32 rounded-xl border border-stone-200 bg-white p-4 dark:border-slate-700/80 dark:bg-slate-900/60 sm:scroll-mt-24 sm:p-5"
              >
                {/* Từ & Pinyin */}
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-xs font-semibold tabular-nums text-stone-400 dark:text-slate-500">
                      {String(item.order).padStart(2, "0")}
                    </span>
                    <h2 className="ztai__zh text-2xl font-semibold tracking-wide text-stone-900 dark:text-white sm:text-[26px]">
                      {item.title}
                    </h2>
                    {showPinyin && (
                      <span className="text-sm font-medium text-sky-700 dark:text-sky-300 sm:text-base">
                        {item.pinyin}
                      </span>
                    )}
                  </div>

                  {/* {item.examples.length > 0 && (
                    <span className="text-xs tabular-nums text-stone-400 dark:text-slate-500">
                      {item.examples.length} ví dụ
                    </span>
                  )} */}
                </div>

                {/* Ảnh minh hoạ nằm ngay dưới từ, giữ nguyên tỉ lệ gốc */}
                {imgSrc && <IdiomIllustration src={imgSrc} alt={item.title} />}

                {/* Nghĩa */}
                <div className="mt-3.5">
                  <StructuredMeaning
                    meaning={item.meaning}
                    title={item.title}
                  />
                </div>

                {/* Ví dụ */}
                {item.examples.length > 0 && (
                  <div className="mt-4 border-t border-stone-100 pt-3.5 dark:border-slate-800">
                    <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                      Ví dụ minh hoạ
                    </div>
                    <ol className="space-y-2.5">
                      {item.examples.map((ex, ei) => (
                        <li
                          key={ei}
                          className="space-y-1 rounded-lg bg-stone-50/70 px-3.5 py-2.5 dark:bg-slate-800/50"
                        >
                          <p className="ztai__zh text-lg leading-relaxed text-stone-900 dark:text-slate-100 sm:text-[19px]">
                            <MarkedText text={ex.zh} />
                          </p>
                          {showPinyin && ex.py && (
                            <p className="text-sm leading-relaxed text-stone-500 dark:text-slate-400">
                              <MarkedText text={ex.py} />
                            </p>
                          )}
                          {ex.vi && (
                            <p className="text-sm leading-relaxed text-stone-700 dark:text-slate-300 sm:text-[15px]">
                              <MarkedText text={ex.vi} />
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Footer legend */}
      <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-500 dark:border-slate-700/80 dark:text-slate-400">
        <p>
          Cụm{" "}
          <span className="rounded bg-rose-50 px-1 py-0.5 font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
            tô nổi bật
          </span>{" "}
          là trọng tâm thành ngữ trong câu ví dụ.
        </p>
        <p className="tabular-nums">
          Đang hiển thị {filteredItems.length} / {parsedItems.length} mục
        </p>
      </footer>
    </main>
  );
}
