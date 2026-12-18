"use client";

import { lazy, Suspense, useMemo, useRef, useState } from "react";
import { ChevronDown, List, Presentation, Search, X } from "lucide-react";
import type { RevealApi } from "reveal.js";

import { idiomsList } from "../data/idioms-data";
import {
  IdiomIllustration,
  MarkedText,
  normalizeSearch,
  parseExamples,
  stripHtml,
  StructuredMeaning,
  type Idiom,
  type ParsedIdiom,
} from "./IdiomParts";

const IdiomSlides = lazy(() => import("./IdiomSlides"));

export default function Idioms({
  imageBaseUrl = "",
}: {
  imageBaseUrl?: string;
}) {
  const [query, setQuery] = useState("");
  const [showPinyin, setShowPinyin] = useState(true);
  const [slideMode, setSlideMode] = useState(false);
  const [showIndex, setShowIndex] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const deckRef = useRef<RevealApi | null>(null);

  const parsedItems: ParsedIdiom[] = useMemo(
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

  const resolveImageUrl = (src?: string) => {
    if (!src) return undefined;
    if (/^https?:\/\//i.test(src)) return src;
    return `${imageBaseUrl}${src}`;
  };

  return (
    <main className="mx-auto w-full min-w-0 max-w-5xl px-4 pb-6 sm:px-6 sm:pb-8">
      {/* Page Title */}
      <header className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-2xl">
          <span className="ztai__zh font-semibold">成语 · </span>
          Thành ngữ
        </h1>
        <p className="font-mono text-xs text-slate-500">
          <span className="tabular-nums">{parsedItems.length}</span> thành ngữ
        </p>
      </header>

      {/* Sticky Search & Quick Controls */}
      <div className="sticky top-0 z-30 -mx-4 mb-3 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveSlide(0);
              }}
              placeholder="Tìm chữ Hán, pinyin hoặc nghĩa..."
              aria-label="Tìm kiếm thành ngữ"
              className="w-full rounded-lg border border-stone-200 bg-white py-2 pl-9 pr-8 text-sm text-stone-900 placeholder:text-stone-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveSlide(0);
                }}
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
              <span>{showPinyin ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}</span>
            </button>

            <button
              type="button"
              aria-pressed={slideMode}
              onClick={() => setSlideMode((v) => !v)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                slideMode
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{slideMode ? "Chế độ chi tiết" : "Chế độ slide"}</span>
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
            className="mt-3 max-h-[55vh] overflow-y-auto rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/95"
          >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#idiom-${item.id}`}
                  onClick={(e) => {
                    setShowIndex(false);
                    if (slideMode) {
                      e.preventDefault();
                      setActiveSlide(idx);
                      deckRef.current?.slide(idx, 0, 0);
                    }
                  }}
                  className="flex items-baseline gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors hover:bg-slate-100 dark:hover:bg-slate-700/70"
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
      ) : slideMode ? (
        /* Reveal.js Slide Mode: mỗi slide hiển thị 1 thành ngữ */
        <Suspense
          fallback={
            <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-sm text-slate-500">
              Đang tải slide...
            </div>
          }
        >
          <IdiomSlides
            items={filteredItems}
            showPinyin={showPinyin}
            imageBaseUrl={imageBaseUrl}
            deckRef={deckRef}
            initialSlide={activeSlide}
            onSlideIndexChange={setActiveSlide}
          />
        </Suspense>
      ) : (
        /* Detailed Editorial Reading Stack */
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const imgSrc = resolveImageUrl(item.image);
            return (
              <article
                key={item.id}
                id={`idiom-${item.id}`}
                className="mb-3 w-full scroll-mt-32 rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50 sm:scroll-mt-24 sm:p-5"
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
                      <span className="ztai__py text-sm text-stone-400 dark:text-stone-300 sm:text-base">
                        {item.pinyin}
                      </span>
                    )}
                  </div>
                </div>

                {/* Ảnh minh hoạ nằm ngay dưới từ */}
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
      {/* <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-500 dark:border-slate-700/80 dark:text-slate-400">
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
      </footer> */}
    </main>
  );
}
