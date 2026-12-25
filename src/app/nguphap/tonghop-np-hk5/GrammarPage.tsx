"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  Highlighter,
  List,
  Menu,
  Search,
  X,
} from "lucide-react";

import type { GrammarExample, GrammarPoint } from "./grammar-types";
import { HighlightedZh, MixedZhText } from "./HighlightedZh";
import { norm, stripHl, tagGroup, tagLabel } from "./utils";

type LessonSelection =
  | { kind: "all" }
  | { kind: "group"; group: string }
  | { kind: "tag"; tag: string };

type SourceFilter = "all" | "word-usage" | "other";

type Props = {
  titleZh: string;
  title: string;
  subtitle: string;
  routeSlug: string;
  data: GrammarPoint[];
  footerLabel: string;
  showSourceFilter?: boolean;
  onOpenMenu?: () => void;
};

function formatStaticTags(tags: string[]): string {
  return tags
    .map((t) => {
      const g = tagGroup(t);
      const l = tagLabel(t);
      return g === l ? g : `${g} · ${l}`;
    })
    .join(" / ");
}

function isWordUsage(ex: GrammarExample): boolean {
  return ex.sourceKind === "word-usage" || ex.sourceKind === "word-usage-extra";
}

export function GrammarPage({
  titleZh,
  title,
  subtitle,
  routeSlug,
  data,
  footerLabel,
  showSourceFilter = false,
  onOpenMenu,
}: Props) {
  const [q, setQ] = useState("");
  const [selection, setSelection] = useState<LessonSelection>({ kind: "all" });
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showIndex, setShowIndex] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showHighlight, setShowHighlight] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [expandedCompactSlugs, setExpandedCompactSlugs] = useState<
    Record<string, boolean>
  >({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [previousRouteSlug, setPreviousRouteSlug] = useState(routeSlug);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Reset filters when switching between GTHNq4 and GTHNq5 pages
  if (previousRouteSlug !== routeSlug) {
    setPreviousRouteSlug(routeSlug);
    setQ("");
    setSelection({ kind: "all" });
    setSourceFilter("all");
    setMenuOpen(false);
    setShowIndex(false);
  }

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

  const { items, groupedMenu, groupCounts, tagCounts, wuTotal, otherTotal } =
    useMemo(() => {
      const tagCounts: Record<string, number> = {};
      const groupCounts: Record<string, number> = {};
      const groupMap = new Map<string, string[]>();
      let wuTotal = 0;
      let otherTotal = 0;

      for (const p of data) {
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
        if (p.ex.some(isWordUsage)) wuTotal++;
        else otherTotal++;
      }

      const groupedMenu = Array.from(groupMap.entries()).map(
        ([group, tags]) => ({
          group,
          count: groupCounts[group] ?? 0,
          tags,
        }),
      );

      const items = data.map((p, i) => ({
        p,
        n: i + 1,
        hay: norm(
          [
            p.name,
            p.note ?? "",
            ...p.tags,
            ...(p.structure ?? []),
            ...p.ex.flatMap((e) => [stripHl(e.zh), e.py, e.vi, e.source]),
          ].join(" "),
        ),
      }));

      return {
        items,
        groupedMenu,
        groupCounts,
        tagCounts,
        wuTotal,
        otherTotal,
      };
    }, [data]);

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
      if (sourceFilter === "word-usage" && !p.ex.some(isWordUsage)) {
        return false;
      }
      if (sourceFilter === "other" && p.ex.some(isWordUsage)) {
        return false;
      }
      return terms.every((term) => hay.includes(term));
    });
  }, [q, selection, sourceFilter, items]);

  const activeSelectionLabel = useMemo(() => {
    if (selection.kind === "all") return `Tất cả bài (${data.length})`;
    if (selection.kind === "group") {
      return `${selection.group} (${groupCounts[selection.group] ?? 0})`;
    }
    const g = tagGroup(selection.tag);
    const l = tagLabel(selection.tag);
    const count = tagCounts[selection.tag] ?? 0;
    return g === l ? `${g} (${count})` : `${g} · ${l} (${count})`;
  }, [selection, data.length, groupCounts, tagCounts]);

  const handleCopy = (key: string, zh: string) => {
    const text = stripHl(zh);
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1200);
  };

  const toggleCompactExpand = (slug: string) => {
    setExpandedCompactSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const resetFilters = () => {
    setQ("");
    setSelection({ kind: "all" });
    setSourceFilter("all");
  };

  return (
    <main className="mx-auto w-full min-w-0 max-w-5xl px-3 py-5 sm:px-6 sm:py-7">
      {/* Page Title */}
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {onOpenMenu && (
              <button
                type="button"
                onClick={onOpenMenu}
                aria-label="Mở menu trang"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            )}
            <h1 className="truncate text-xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-2xl">
              <span className="ztai__zh font-semibold text-sky-800 dark:text-sky-300">
                {titleZh} ·{" "}
              </span>
              {title}
            </h1>
          </div>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            <span className="font-medium tabular-nums text-stone-700 dark:text-slate-200">
              {results.length}/{data.length}
            </span>{" "}
            điểm ngữ pháp · {subtitle}
          </p>
        </div>
        {/* <span className="hidden shrink-0 rounded-md border border-stone-200 bg-stone-100 px-2.5 py-1 font-mono text-[11px] text-stone-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:inline-block">
          /{routeSlug}
        </span> */}
      </header>

      {/* Sticky Search + Controls Bar */}
      <div className="sticky top-0 z-30 -mx-3 mb-5 border-b border-stone-200 bg-[#f8f7f4]/95 px-3 py-3 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 sm:-mx-6 sm:px-6">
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
              placeholder="Tìm chữ Hán, pinyin, nghĩa, nguồn (vd: bk25 q4, zy2)..."
              aria-label="Tìm điểm ngữ pháp"
              className="w-full rounded-md border border-stone-300/90 bg-white py-2 pl-9 pr-8 text-sm text-stone-900 placeholder:text-stone-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Xóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Control Buttons */}
          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
            {/* Lesson Menu */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setShowIndex(false);
                }}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  selection.kind !== "all" || menuOpen
                    ? "border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500/70 dark:bg-sky-950/70 dark:text-sky-200"
                    : "border-stone-300/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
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
                  className="sm:w-88 absolute left-0 z-40 mt-2 max-h-[68vh] w-80 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-md border border-stone-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:left-auto sm:right-0"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSelection({ kind: "all" });
                      setMenuOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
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
                      {data.length}
                    </span>
                  </button>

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
                            className={`flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-1.5 text-left text-xs font-semibold transition-colors ${
                              isGroupActive
                                ? "bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-200"
                                : "text-stone-600 hover:bg-stone-50 dark:text-slate-300 dark:hover:bg-slate-800"
                            }`}
                          >
                            <span>
                              {grp.group}
                              {!singleSelfTag && " · Toàn bộ"}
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
                                        ? "bg-sky-700 font-medium text-white dark:bg-sky-600"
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

            <button
              type="button"
              onClick={() => setShowHighlight((v) => !v)}
              aria-pressed={showHighlight}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                showHighlight
                  ? "border-red-300 bg-red-50 text-red-700 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-300"
                  : "border-stone-300/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <Highlighter className="h-3.5 w-3.5" />
              <span>Tô đỏ NP</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              aria-pressed={showPinyin}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-stone-300/90 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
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
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-stone-300/90 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>{compactMode ? "Chi tiết" : "Thu gọn"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowIndex((v) => !v);
                setMenuOpen(false);
              }}
              aria-expanded={showIndex}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                showIndex
                  ? "border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500/70 dark:bg-sky-950/60 dark:text-sky-200"
                  : "border-stone-300/90 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Mục lục</span>
            </button>
          </div>
        </div>

        {/* Source filter strip for GTHNq5 */}
        {showSourceFilter && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-slate-400">
            <span className="mr-1 font-medium">Nguồn câu:</span>
            {[
              { id: "all" as const, label: `Tất cả (${data.length})` },
              {
                id: "word-usage" as const,
                label: `word-usage (${wuTotal})`,
              },
              {
                id: "other" as const,
                label: `vocab / kewen / quiz (${otherTotal})`,
              },
            ].map((opt) => {
              const active = sourceFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSourceFilter(opt.id)}
                  className={`cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-sky-700 bg-sky-700 text-white dark:border-sky-500 dark:bg-sky-600"
                      : "border-stone-200 bg-white text-stone-600 hover:border-stone-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
            <span className="ml-auto hidden text-[11px] text-stone-400 dark:text-slate-500 sm:inline">
              Bài 4, 6, 7 chưa có file word-usage trong gthnq5
            </span>
          </div>
        )}

        {/* Quick Index Jump Drawer */}
        {showIndex && (
          <div className="mt-2.5 max-h-56 overflow-y-auto rounded-md border border-stone-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap gap-1.5">
              {results.map(({ p, n }) => (
                <a
                  key={p.slug}
                  href={`#np-${p.slug}`}
                  onClick={() => setShowIndex(false)}
                  className="inline-flex items-baseline gap-1 rounded border border-stone-200 bg-stone-50 px-2 py-1 text-xs text-stone-700 transition-colors hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:bg-sky-950/60"
                >
                  <span className="text-[10px] tabular-nums text-stone-400 dark:text-slate-500">
                    {String(n).padStart(2, "0")}
                  </span>
                  <span className="ztai__zh">{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results List */}
      {results.length === 0 ? (
        <div className="rounded-md border border-dashed border-stone-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <p className="text-sm font-medium text-stone-700 dark:text-slate-200">
            Không tìm thấy điểm ngữ pháp phù hợp.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 cursor-pointer rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : compactMode ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {results.map(({ p, n }) => {
            const isExpanded = Boolean(expandedCompactSlugs[p.slug]);
            return (
              <article
                key={p.slug}
                id={`np-${p.slug}`}
                className="mb-3 w-full scroll-mt-36 rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50 dark:border-slate-800 dark:bg-slate-900/70"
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
                      className="shrink-0 cursor-pointer rounded border border-stone-200 px-2 py-1 text-xs font-medium text-stone-600 hover:bg-stone-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {isExpanded ? "Thu gọn" : `${p.ex.length} ví dụ`}
                    </button>
                  )}
                </div>

                {p.structure?.length ? (
                  <div className="mt-2.5 space-y-1 rounded bg-stone-50 px-3 py-2 leading-relaxed text-stone-800 dark:bg-slate-800/80 dark:text-slate-200">
                    {p.structure.map((s, si) => (
                      <div key={si}>
                        <MixedZhText
                          text={s}
                          zhClassName="ztai__zh text-[17px] font-normal text-stone-900 dark:text-white"
                          otherClassName="font-mono text-xs text-stone-600 dark:text-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}

                {p.note && (
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                    <MixedZhText text={p.note} />
                  </p>
                )}

                {isExpanded && p.ex.length > 0 && (
                  <ol className="mt-3 space-y-2 border-t border-stone-100 pt-3 dark:border-slate-800">
                    {p.ex.map((ex, ei) => (
                      <ExampleRow
                        key={ei}
                        ex={ex}
                        showPinyin={showPinyin}
                        showHighlight={showHighlight}
                        compact
                        copied={copiedKey === `${p.slug}-${ei}`}
                        onCopy={() => handleCopy(`${p.slug}-${ei}`, ex.zh)}
                      />
                    ))}
                  </ol>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {results.map(({ p, n }) => (
            <article
              key={p.slug}
              id={`np-${p.slug}`}
              className="mb-3 w-full scroll-mt-36 rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50 dark:border-slate-800 dark:bg-slate-900/70"
            >
              {/* Header */}
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="text-xs font-semibold tabular-nums text-stone-400 dark:text-slate-500">
                    {String(n).padStart(2, "0")}
                  </span>
                  <h2 className="ztai__zh text-xl font-semibold tracking-wide text-stone-900 dark:text-white sm:text-2xl">
                    {p.name}
                  </h2>
                </div>
                <span className="ztai__zh text-xs font-medium text-stone-500 dark:text-slate-400">
                  {formatStaticTags(p.tags)}
                </span>
              </div>

              {/* Structure */}
              {p.structure && p.structure.length > 0 && (
                <div className="mt-3 rounded bg-stone-50 px-3.5 py-2.5 dark:bg-slate-800/75">
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                    Cấu trúc
                  </div>
                  <ul className="space-y-1 leading-relaxed text-stone-800 dark:text-slate-200">
                    {p.structure.map((s, si) => (
                      <li
                        key={si}
                        className="flex items-baseline gap-2 font-mono"
                      >
                        <span
                          aria-hidden="true"
                          className="text-stone-400 dark:text-slate-500"
                        >
                          •
                        </span>
                        <span>
                          <MixedZhText
                            text={s}
                            zhClassName="ztai__zh text-lg font-normal text-stone-900 dark:text-white sm:text-[19px]"
                            otherClassName="font-mono text-xs text-stone-600 dark:text-slate-300"
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Note */}
              {p.note && (
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                  <span className="font-medium text-stone-500 dark:text-slate-400">
                    Lưu ý:{" "}
                  </span>
                  <MixedZhText text={p.note} />
                </p>
              )}

              {/* Examples (simple stacked cards like original, with source tag at the bottom) */}
              {p.ex.length > 0 && (
                <div className="mt-4 border-t border-stone-100 pt-3.5 dark:border-slate-800">
                  <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                    Ví dụ ({p.ex.length})
                  </div>
                  <ol className="space-y-2.5">
                    {p.ex.map((ex, ei) => (
                      <ExampleRow
                        key={ei}
                        ex={ex}
                        showPinyin={showPinyin}
                        showHighlight={showHighlight}
                        copied={copiedKey === `${p.slug}-${ei}`}
                        onCopy={() => handleCopy(`${p.slug}-${ei}`, ex.zh)}
                      />
                    ))}
                  </ol>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-500 dark:border-slate-800 dark:text-slate-400">
        <span>{footerLabel}</span>
        <span className="tabular-nums">
          Đang hiển thị {results.length} / {data.length} điểm
        </span>
      </footer>

      {/* Scroll to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Lên đầu trang"
        className="fixed bottom-4 right-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-md transition hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </main>
  );
}

function ExampleRow({
  ex,
  showPinyin,
  showHighlight,
  compact = false,
  copied,
  onCopy,
}: {
  ex: GrammarExample;
  showPinyin: boolean;
  showHighlight: boolean;
  compact?: boolean;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <li
      className={
        compact
          ? "space-y-0.5 rounded-lg bg-stone-50/70 px-3 py-2 dark:bg-slate-800/45"
          : "space-y-1 rounded-lg bg-stone-50/70 px-3.5 py-2.5 dark:bg-slate-800/45"
      }
    >
      <p
        className={`ztai__zh leading-relaxed text-stone-900 dark:text-slate-100 ${
          compact ? "text-base" : "text-lg sm:text-[19px]"
        }`}
      >
        <HighlightedZh zh={ex.zh} highlight={showHighlight} />
      </p>
      {showPinyin && (
        <p
          className={`ztai__py leading-relaxed text-stone-500 dark:text-slate-400 ${
            compact ? "text-xs" : "text-sm"
          }`}
        >
          {ex.py}
        </p>
      )}
      <p
        className={`leading-relaxed text-stone-700 dark:text-slate-300 ${
          compact ? "text-xs" : "text-sm sm:text-[15px]"
        }`}
      >
        {ex.vi}
      </p>
      <div className="flex items-center gap-2 pt-0.5">
        <span
          className={`inline-block rounded px-1.5 py-0.5 font-mono text-[11px] ${
            ex.source === "bk25 q4"
              ? "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300"
              : ex.sourceKind === "word-usage" ||
                  ex.sourceKind === "word-usage-extra"
                ? "bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                : "bg-stone-200/70 text-stone-600 dark:bg-slate-700/70 dark:text-slate-300"
          }`}
          title="Nguồn câu ví dụ"
        >
          {ex.source}
        </span>
        <button
          type="button"
          onClick={onCopy}
          aria-label="Sao chép câu chữ Hán"
          title="Sao chép câu tiếng Trung"
          className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-stone-400 transition-colors hover:bg-stone-200/60 hover:text-stone-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">
                Đã chép
              </span>
            </>
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </button>
      </div>
    </li>
  );
}
