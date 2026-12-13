"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ExternalLink,
  Eye,
  EyeOff,
  List,
  Search,
  X,
} from "lucide-react";

import { DATA } from "./data";
import type { Point } from "./types";
import { grammarHref, norm, tagGroup, tagLabel } from "./utils";

/* ============================ HELPERS ============================== */

type LessonSelection =
  | { kind: "all" }
  | { kind: "group"; group: string }
  | { kind: "tag"; tag: string };

/** Tô đậm & áp font chữ Hán cho các đoạn tiếng Trung xen lẫn công thức / ghi chú */
function MixedZhText({
  text,
  zhClassName = "ztai__zh font-semibold text-stone-900 dark:text-white",
}: {
  text: string;
  zhClassName?: string;
}) {
  return (
    <>
      {text.split(/([\u3400-\u9fff]+)/g).map((part, idx) =>
        /[\u3400-\u9fff]/.test(part) ? (
          <span key={idx} className={zhClassName}>
            {part}
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

/** Định dạng danh sách tag thành chữ tĩnh dễ đọc (không phải button) */
function formatStaticTags(tags: string[]): string {
  return tags
    .map((t) => {
      const g = tagGroup(t);
      const l = tagLabel(t);
      return g === l ? g : `${g} · ${l}`;
    })
    .join(" / ");
}

/* =========================== MAIN COMPONENT ============================ */

export default function NguPhapKhauNgu() {
  const [q, setQ] = useState("");
  const [selection, setSelection] = useState<LessonSelection>({ kind: "all" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [showIndex, setShowIndex] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [expandedCompactSlugs, setExpandedCompactSlugs] = useState<
    Record<string, boolean>
  >({});

  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const { items, groupedMenu, groupCounts, tagCounts } = useMemo(() => {
    const tagCounts: Record<string, number> = {};
    const groupCounts: Record<string, number> = {};
    const groupMap = new Map<string, string[]>();

    for (const p of DATA) {
      const seenGroups = new Set<string>();
      for (const t of p.tags) {
        if (!(t in tagCounts)) {
          const g = tagGroup(t);
          groupMap.set(g, [...(groupMap.get(g) ?? []), t]);
        }
        tagCounts[t] = (tagCounts[t] ?? 0) + 1;
        seenGroups.add(tagGroup(t));
      }
      for (const g of seenGroups) {
        groupCounts[g] = (groupCounts[g] ?? 0) + 1;
      }
    }

    const groupedMenu = Array.from(groupMap.entries()).map(([group, tags]) => ({
      group,
      count: groupCounts[group] ?? 0,
      tags,
    }));

    const items = DATA.map((p, i) => ({
      p,
      n: i + 1,
      hay: norm(
        [
          p.name,
          p.note ?? "",
          ...p.tags,
          ...(p.structure ?? []),
          ...p.ex.flat(),
        ].join(" "),
      ),
    }));

    return { items, groupedMenu, groupCounts, tagCounts };
  }, []);

  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    return items.filter(({ p, hay }) => {
      if (selection.kind === "tag" && !p.tags.includes(selection.tag)) {
        return false;
      }
      if (
        selection.kind === "group" &&
        !p.tags.some((t) => tagGroup(t) === selection.group)
      ) {
        return false;
      }
      return terms.every((term) => hay.includes(term));
    });
  }, [q, selection, items]);

  const activeSelectionLabel = useMemo(() => {
    if (selection.kind === "all") return `Tất cả bài (${DATA.length})`;
    if (selection.kind === "group") {
      return `${selection.group} (${groupCounts[selection.group] ?? 0})`;
    }
    const g = tagGroup(selection.tag);
    const l = tagLabel(selection.tag);
    const count = tagCounts[selection.tag] ?? 0;
    return g === l ? `${g} (${count})` : `${g} · ${l} (${count})`;
  }, [selection, groupCounts, tagCounts]);

  const toggleCompactExpand = (slug: string) => {
    setExpandedCompactSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <main className="mx-auto w-full min-w-0 max-w-5xl px-3 py-4 sm:px-5 sm:py-6">
      {/* Page Title */}
      <header className="mb-3">
        <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-2xl">
          <span className="ztai__zh font-semibold">语法 · </span>
          Tổng hợp Ngữ pháp HK5
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
          <span className="tabular-nums">
            {results.length}/{DATA.length}
          </span>{" "}
          điểm ngữ pháp · Đề khẩu ngữ SC2 (GTHN q4 + q5 &amp; Bổ sung)
        </p>
      </header>

      {/* Sticky Search + Lesson Menu + Study Controls */}
      <div className="sticky top-0 z-30 -mx-3 mb-5 border-b border-stone-200 bg-white/95 px-3 py-3 backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-800/95 sm:-mx-5 sm:px-5">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-slate-500"
            />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm: 越来越, 把, bổ ngữ khả năng, yuelaiyue..."
              aria-label="Tìm điểm ngữ pháp"
              className="w-full rounded-lg border border-stone-200 bg-white py-2 pl-9 pr-8 text-sm text-stone-900 placeholder:text-stone-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Xoá tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Menu Dropdown & Study Controls */}
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {/* Lesson Filter Menu */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setShowIndex(false);
                }}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selection.kind !== "all" || menuOpen
                    ? "border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-500/70 dark:bg-sky-950/60 dark:text-sky-200"
                    : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span className="ztai__zh">{activeSelectionLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Menu chọn bài học"
                  className="absolute left-0 z-40 mt-2 max-h-[68vh] w-80 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-sm border border-stone-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:w-96"
                >
                  {/* All */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSelection({ kind: "all" });
                      setMenuOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      selection.kind === "all"
                        ? "bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-200"
                        : "text-stone-700 hover:bg-stone-50 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {selection.kind === "all" && (
                        <Check className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      )}
                      <span>Tất cả điểm ngữ pháp</span>
                    </span>
                    <span className="tabular-nums text-stone-400 dark:text-slate-500">
                      {DATA.length}
                    </span>
                  </button>

                  {/* Groups & Lessons */}
                  <div className="mt-2 space-y-2 border-t border-stone-100 pt-2 dark:border-slate-800">
                    {groupedMenu.map((grp) => {
                      const singleSelfTag =
                        grp.tags.length === 1 && grp.tags[0] === grp.group;
                      const isGroupActive =
                        selection.kind === "group" &&
                        selection.group === grp.group;

                      return (
                        <div key={grp.group} className="space-y-1">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setSelection({
                                kind: "group",
                                group: grp.group,
                              });
                              setMenuOpen(false);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs font-semibold transition-colors ${
                              isGroupActive
                                ? "bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-200"
                                : "text-stone-600 hover:bg-stone-50 dark:text-slate-300 dark:hover:bg-slate-800"
                            }`}
                          >
                            <span>
                              {grp.group}
                              {!singleSelfTag && " · Toàn bộ giáo trình"}
                            </span>
                            <span className="font-normal tabular-nums text-stone-400 dark:text-slate-500">
                              {grp.count}
                            </span>
                          </button>

                          {!singleSelfTag && (
                            <div className="grid grid-cols-2 gap-1 pl-2">
                              {grp.tags.map((t) => {
                                const isTagActive =
                                  selection.kind === "tag" &&
                                  selection.tag === t;
                                return (
                                  <button
                                    key={t}
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                      setSelection({ kind: "tag", tag: t });
                                      setMenuOpen(false);
                                    }}
                                    className={`flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                                      isTagActive
                                        ? "bg-sky-600 font-medium text-white dark:bg-sky-500"
                                        : "text-stone-700 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                    }`}
                                  >
                                    <span className="ztai__zh truncate">
                                      {tagLabel(t)}
                                    </span>
                                    <span
                                      className={`ml-1.5 text-[11px] tabular-nums ${
                                        isTagActive
                                          ? "text-sky-100"
                                          : "text-stone-400 dark:text-slate-500"
                                      }`}
                                    >
                                      {tagCounts[t] ?? 0}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {selection.kind !== "all" && (
              <button
                type="button"
                onClick={() => setSelection({ kind: "all" })}
                aria-label="Bỏ lọc bài học"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
                <span>Tất cả</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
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
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span>{compactMode ? "Chế độ chi tiết" : "Chế độ thu gọn"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowIndex((v) => !v);
                setMenuOpen(false);
              }}
              aria-expanded={showIndex}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                showIndex
                  ? "border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-500/70 dark:bg-sky-950/60 dark:text-sky-200"
                  : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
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

        {/* Collapsible Quick Jump Index */}
        {showIndex && (
          <nav
            aria-label="Mục lục điểm ngữ pháp"
            className="mt-3 max-h-[55vh] overflow-y-auto rounded-sm border border-stone-200 bg-stone-50/95 p-3 dark:border-slate-700 dark:bg-slate-900/95"
          >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3">
              {results.map(({ p, n }) => (
                <a
                  key={p.slug}
                  href={`#np-${p.slug}`}
                  onClick={() => setShowIndex(false)}
                  className="flex items-baseline gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors hover:bg-white dark:hover:bg-slate-800"
                >
                  <span className="w-6 shrink-0 text-xs font-medium tabular-nums text-stone-400 dark:text-slate-500">
                    {String(n).padStart(2, "0")}
                  </span>
                  <span className="ztai__zh truncate font-medium text-stone-800 dark:text-slate-100">
                    {p.name}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="rounded-sm border border-stone-200 bg-white px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <p className="text-sm text-stone-600 dark:text-slate-300">
            Không tìm thấy điểm ngữ pháp nào khớp. Thử từ khóa ngắn hơn, gõ
            pinyin không dấu hoặc chọn “Tất cả bài học”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setSelection({ kind: "all" });
            }}
            className="mt-3 cursor-pointer rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : compactMode ? (
        /* Compact Review Grid */
        <div className="grid gap-3 sm:grid-cols-2">
          {results.map(({ p, n }) => {
            const isExpanded = Boolean(expandedCompactSlugs[p.slug]);
            return (
              <article
                key={p.slug}
                id={`np-${p.slug}`}
                className="scroll-mt-32 rounded-sm border border-stone-200 bg-white p-4 dark:border-slate-700/80 dark:bg-slate-900/60 sm:scroll-mt-24"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold tabular-nums text-stone-400 dark:text-slate-500">
                        {String(n).padStart(2, "0")}
                      </span>
                      <h2 className="ztai__zh text-xl font-semibold text-stone-900 dark:text-white">
                        {p.name}
                      </h2>
                    </div>
                    <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                      <span className="ztai__zh">
                        {formatStaticTags(p.tags)}
                      </span>
                    </p>
                  </div>

                  {p.ex.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleCompactExpand(p.slug)}
                      className="shrink-0 cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-stone-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {isExpanded ? "Thu gọn" : `${p.ex.length} ví dụ`}
                    </button>
                  )}
                </div>

                {p.structure?.length ? (
                  <div className="mt-2.5 space-y-1 rounded-lg bg-stone-50 px-3 py-2 text-sm leading-relaxed text-stone-800 dark:bg-slate-800/80 dark:text-slate-200">
                    {p.structure.map((s, si) => (
                      <div key={si}>
                        <MixedZhText text={s} />
                      </div>
                    ))}
                  </div>
                ) : null}

                {p.note && (
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                    <MixedZhText text={p.note} />
                  </p>
                )}

                {isExpanded && p.ex.length > 0 && (
                  <ol className="mt-3 space-y-2 border-t border-stone-100 pt-3 dark:border-slate-800">
                    {p.ex.map(([zh, py, vi], ei) => (
                      <li key={ei} className="space-y-0.5 text-sm">
                        <p className="ztai__zh text-base text-stone-900 dark:text-slate-100">
                          {zh}
                        </p>
                        {showPinyin && (
                          <p className="text-xs text-stone-500 dark:text-slate-400">
                            {py}
                          </p>
                        )}
                        <p className="text-sm text-stone-700 dark:text-slate-300">
                          {vi}
                        </p>
                      </li>
                    ))}
                  </ol>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        /* Detailed Editorial Reading Stack */
        <div className="space-y-4">
          {results.map(({ p, n }) => (
            <GrammarCard key={p.slug} point={p} n={n} showPinyin={showPinyin} />
          ))}
        </div>
      )}

      {/* Footer count */}
      <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-500 dark:border-slate-700/80 dark:text-slate-400">
        <span>Tổng hợp ngữ pháp khẩu ngữ Hán ngữ 4 &amp; 5</span>
        <span className="tabular-nums">
          Đang hiển thị {results.length} / {DATA.length} điểm
        </span>
      </footer>
    </main>
  );
}

/* =========================== CARD SUBCOMPONENT ============================ */

function GrammarCard({
  point: p,
  n,
  showPinyin,
}: {
  point: Point;
  n: number;
  showPinyin: boolean;
}) {
  return (
    <article
      id={`np-${p.slug}`}
      className="scroll-mt-32 rounded-sm border border-stone-200 bg-white p-4 dark:border-slate-700/80 dark:bg-slate-900/60 sm:scroll-mt-24 sm:p-5"
    >
      {/* Header: Số thứ tự + Tên điểm ngữ pháp + Tag bài học dạng chữ tĩnh */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-xs font-semibold tabular-nums text-stone-400 dark:text-slate-500">
            {String(n).padStart(2, "0")}
          </span>
          <h2 className="ztai__zh text-xl font-semibold tracking-wide text-stone-900 dark:text-white sm:text-2xl">
            {p.name}
          </h2>
        </div>
        <div className="flex items-center">
          <span className="ztai__zh text-xs font-medium text-stone-500 dark:text-slate-400">
            {formatStaticTags(p.tags)}
          </span>

          <a
            href={grammarHref(p)}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-1 font-mono text-xs text-sky-800 underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500"
          >
            <span className="hidden sm:inline"> chi tiết </span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Công thức / Cấu trúc */}
      {p.structure && p.structure.length > 0 && (
        <div className="mt-3 rounded-lg bg-stone-50 px-3.5 py-2.5 dark:bg-slate-800/80">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
            Cấu trúc
          </div>
          <ul className="space-y-1 text-[15px] leading-relaxed text-stone-800 dark:text-slate-200">
            {p.structure.map((s, si) => (
              <li key={si} className="flex items-baseline gap-2">
                <span
                  aria-hidden="true"
                  className="text-stone-400 dark:text-slate-500"
                >
                  •
                </span>
                <span>
                  <MixedZhText text={s} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Ghi chú cách dùng */}
      {p.note && (
        <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300 sm:text-[15px]">
          <span className="font-medium text-stone-500 dark:text-slate-400">
            Lưu ý:{" "}
          </span>
          <MixedZhText text={p.note} />
        </p>
      )}

      {/* Ví dụ */}
      {p.ex.length > 0 && (
        <div className="mt-4 border-t border-stone-100 pt-3.5 dark:border-slate-800">
          <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
            Ví dụ ({p.ex.length})
          </div>
          <ol className="space-y-2.5">
            {p.ex.map(([zh, py, vi], ei) => (
              <li
                key={ei}
                className="space-y-1 rounded-lg bg-stone-50/70 px-3.5 py-2.5 dark:bg-slate-800/45"
              >
                <p className="ztai__zh text-lg leading-relaxed text-stone-900 dark:text-slate-100 sm:text-[19px]">
                  {zh}
                </p>
                {showPinyin && (
                  <p className="text-sm leading-relaxed text-stone-500 dark:text-slate-400">
                    {py}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-stone-700 dark:text-slate-300 sm:text-[15px]">
                  {vi}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </article>
  );
}
