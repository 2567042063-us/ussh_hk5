"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import HanziWriter from "hanzi-writer";
import { RotateCcw, Search, X } from "lucide-react";

import type { Word } from "../data/vocabTypes";

type Props = {
  title: string;
  // subtitle?: string;
  words: Word[];
  groupByPos?: boolean;
};

// Thứ tự hiển thị các nhóm; nhóm lạ xếp cuối theo thứ tự tự nhiên.
const GROUP_ORDER = [
  "danh từ",
  "động từ",
  "động từ năng nguyện",
  "tính từ",
  "phó từ",
  "giới từ",
  "đại từ",
  "số từ",
  "lượng từ",
  "trợ từ",
  "liên từ",
  "thán từ",
  "tiền tố",
  "hậu tố",
  "cụm từ",
  "tên riêng",
  // Chủ đề cơ thể
  "Đầu và mặt",
  "Thân người",
  "Tay và chân",
  "Nội tạng",
  "Sức khỏe",
];

const GROUP_LABEL: Record<string, string> = {
  "cụm từ": "Cụm từ & cấu trúc",
};

const groupOf = (w: Word) =>
  w.pos
    .split("/")[0]
    .trim()
    .replace(/ ly hợp$/, "");

const labelOf = (key: string) =>
  GROUP_LABEL[key] ?? key.charAt(0).toUpperCase() + key.slice(1);

const wordKey = (w: Word, idx: number) => `${w.hanzi}-${w.pinyin}-${idx}`;

const lessonText = (l: Word["lesson"]) =>
  l === undefined ? "" : `Bài ${Array.isArray(l) ? l.join(", ") : l}`;

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

function VocabStrokePreview({ text }: { text: string }) {
  const characters = useMemo(
    () => text.split("").filter((char) => /[\u4e00-\u9fa5]/.test(char)),
    [text],
  );
  const writersRef = useRef<(HanziWriter | null)[]>([]);
  const containerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    writersRef.current = [];
    characters.forEach((char, index) => {
      const targetEl = containerRefs.current[index];
      if (!targetEl) return;
      targetEl.innerHTML = "";
      writersRef.current[index] = HanziWriter.create(targetEl, char, {
        width: 96,
        height: 96,
        padding: 6,
        showCharacter: true,
        showOutline: true,
        outlineColor: "#E5E7EB",
        strokeColor: "#0369a1",
        radicalColor: "#ca8a04",
        strokeAnimationSpeed: 1.5,
        delayBetweenStrokes: 120,
        drawingFadeDuration: 400,
      });
    });
  }, [characters]);

  const replayCharacter = (index: number) => {
    const writer = writersRef.current[index];
    if (!writer) return;
    writer.hideCharacter({
      duration: 280,
      onComplete: () => {
        setTimeout(() => writer.animateCharacter(), 80);
      },
    });
  };

  const replayAll = () => {
    characters.forEach((_, index) => replayCharacter(index));
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="inline-flex flex-wrap border-l border-t border-slate-200 bg-white">
        {characters.map((char, index) => (
          <button
            key={`${char}-${index}`}
            type="button"
            onClick={() => replayCharacter(index)}
            title="Bấm vào chữ để xem lại thứ tự nét"
            aria-label={`Xem thứ tự nét chữ ${char}`}
            className="relative h-24 w-24 cursor-pointer select-none border-b border-r border-slate-200 bg-white transition-colors hover:bg-sky-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 96 96"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="0"
                x2="96"
                y2="96"
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              <line
                x1="96"
                y1="0"
                x2="0"
                y2="96"
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              <line
                x1="48"
                y1="0"
                x2="48"
                y2="96"
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="48"
                x2="96"
                y2="48"
                stroke="#E5E7EB"
                strokeWidth="1"
              />
            </svg>
            <div
              ref={(el) => {
                containerRefs.current[index] = el;
              }}
              className="relative z-10 h-full w-full"
            />
          </button>
        ))}
      </div>
      {characters.length > 0 && (
        <button
          type="button"
          onClick={replayAll}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 focus-visible:underline focus-visible:outline-none"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Xem thứ tự nét (bấm từng ô hoặc xem tất cả)</span>
        </button>
      )}
    </div>
  );
}

export default function VocabGrid({
  title,
  // subtitle,
  words,
  groupByPos = true,
}: Props) {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const [selected, setSelected] = useState<Word | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openFrame = useRef<number | null>(null);

  const openDialog = useCallback((word: Word) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (openFrame.current !== null) cancelAnimationFrame(openFrame.current);
    setSelected(word);
    setDialogOpen(false);
    openFrame.current = requestAnimationFrame(() => {
      setDialogOpen(true);
      openFrame.current = null;
    });
  }, []);

  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setSelected(null);
      closeTimer.current = null;
    }, 220);
  }, []);

  const index = useMemo(
    () =>
      words.map((w, idx) => ({
        word: w,
        idx,
        group: groupOf(w),
        haystack: normalize([w.hanzi, w.pinyin, ...w.meanings].join(" ")),
      })),
    [words],
  );

  const groups = useMemo(() => {
    const counts = new Map<string, number>();
    index.forEach((i) => counts.set(i.group, (counts.get(i.group) ?? 0) + 1));
    const rank = (k: string) => {
      const r = GROUP_ORDER.indexOf(k);
      return r === -1 ? GROUP_ORDER.length : r;
    };
    return [...counts.entries()]
      .sort((a, b) => rank(a[0]) - rank(b[0]) || a[0].localeCompare(b[0]))
      .map(([key, count]) => ({ key, count }));
  }, [index]);

  const showGroups = groupByPos && groups.length > 1;

  const sections = useMemo(() => {
    const q = normalize(query.trim());
    const filtered = index.filter(
      (i) =>
        (activeGroup === "all" || i.group === activeGroup) &&
        (!q || i.haystack.includes(q)),
    );
    if (!showGroups) {
      return filtered.length ? [{ key: "", items: filtered }] : [];
    }
    return groups
      .map((g) => ({
        key: g.key,
        items: filtered.filter((i) => i.group === g.key),
      }))
      .filter((s) => s.items.length > 0);
  }, [index, groups, query, activeGroup, showGroups]);

  const total = sections.reduce((n, s) => n + s.items.length, 0);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected, closeDialog]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (openFrame.current !== null) cancelAnimationFrame(openFrame.current);
    },
    [],
  );

  return (
    <div className="w-full">
      {/* Header ngữ cảnh bộ từ */}
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          {/* <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          {subtitle && ( */}
          <h2 className="mt-0.5 text-sm text-slate-500">{title}</h2>
          {/* )} */}
        </div>
        <div className="font-mono-num flex items-center gap-2 text-xs text-slate-500">
          <span>{words.length} từ</span>
          {showGroups && (
            <>
              <span aria-hidden="true">·</span>
              <span>{groups.length} nhóm</span>
            </>
          )}
        </div>
      </div>

      {/* Ô tìm kiếm */}
      <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors focus-within:border-sky-500 focus-within:ring-4 focus-within:ring-sky-500/10">
        <Search className="h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Tìm chữ Hán, pinyin hoặc nghĩa trong ${words.length} từ…`}
          aria-label="Tìm từ"
          className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
      </label>

      {/* Lọc theo nhóm / loại từ */}
      {showGroups && (
        <div
          className="mt-4 flex flex-wrap gap-1.5"
          role="group"
          aria-label="Lọc theo nhóm từ"
        >
          {[
            { key: "all", label: "Tất cả", count: words.length },
            ...groups.map((g) => ({
              key: g.key,
              label: labelOf(g.key),
              count: g.count,
            })),
          ].map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setActiveGroup(c.key)}
              aria-pressed={activeGroup === c.key}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                activeGroup === c.key
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
              }`}
            >
              {c.label}{" "}
              <span
                className={`font-mono-num text-xs ${
                  activeGroup === c.key ? "text-sky-100" : "text-slate-400"
                }`}
              >
                {c.count}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Lưới ô chữ thống nhất */}
      {total > 0 ? (
        sections.map((s) => (
          <section key={s.key || "all"} className="mt-7">
            {showGroups && (
              <div className="mb-3 flex items-baseline gap-2 border-b border-slate-200/80 pb-1.5">
                <h3 className="text-base font-semibold text-slate-800">
                  {labelOf(s.key)}
                </h3>
                <span className="font-mono-num text-xs text-slate-400">
                  {s.items.length}
                </span>
              </div>
            )}
            <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
              {s.items.map(({ word: w, idx }) => (
                <li key={wordKey(w, idx)}>
                  <button
                    type="button"
                    onClick={() => openDialog(w)}
                    className="group flex aspect-square w-full cursor-pointer flex-col items-center justify-center rounded-sm border border-slate-200 bg-white px-1.5 text-slate-800 transition-all duration-150 hover:border-sky-200 hover:text-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 active:scale-[0.98]"
                  >
                    <span
                      lang="zh-CN"
                      className={`ztai__zh text-center font-medium leading-tight ${
                        w.hanzi.length > 4
                          ? "text-sm"
                          : w.hanzi.length > 2
                            ? "text-lg"
                            : "text-[26px] sm:text-[28px]"
                      }`}
                    >
                      {w.hanzi}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <p className="mt-12 text-center text-sm text-slate-500">
          Không có từ nào khớp “{query}”. Thử gõ pinyin không dấu hoặc nghĩa
          tiếng Việt.
        </p>
      )}

      {/* Box chi tiết (giữ nguyên hành vi & tính năng như vocabQ3) */}
      {selected && (
        <>
          <div
            className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-200 ease-out ${
              dialogOpen ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            onClick={closeDialog}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.hanzi} ${selected.pinyin}`}
            className={`fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[88dvh] w-full max-w-2xl overflow-y-auto transition-all duration-200 ease-out ${
              dialogOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            <div className="relative rounded-t-xl border-x border-t border-slate-200 bg-white p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl">
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-slate-200" />

              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <VocabStrokePreview text={selected.hanzi} />
                  <p className="mt-2 text-xl font-normal text-slate-600">
                    ［ {selected.pinyin} ］
                  </p>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={closeDialog}
                  aria-label="Đóng"
                  className="cursor-pointer rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                <span className="font-medium text-sky-700">{selected.pos}</span>
                {selected.lesson !== undefined && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono-num">
                      {lessonText(selected.lesson)}
                    </span>
                  </>
                )}
              </div>

              <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Nghĩa
              </h3>
              <ul className="mt-1.5 list-inside list-disc space-y-1 text-base text-slate-800">
                {selected.meanings.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>

              {selected.usage && (
                <>
                  <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Cách dùng
                  </h3>
                  <p className="mt-1.5 rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm leading-relaxed text-slate-800">
                    {selected.usage}
                  </p>
                </>
              )}

              {selected.examples.length > 0 && (
                <>
                  <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Ví dụ
                  </h3>
                  <ul className="mt-2 space-y-2.5">
                    {selected.examples.map((ex) => (
                      <li
                        key={ex.zh}
                        className="rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p
                            lang="zh-CN"
                            className="ztai__zh text-lg leading-[1.55] text-slate-900"
                          >
                            {ex.zh}
                          </p>
                          {ex.added && (
                            <span className="shrink-0 text-xs font-medium text-slate-400">
                              thêm
                            </span>
                          )}
                        </div>
                        <p className="ztai__py mt-0.5 text-sm leading-[1.45] text-slate-600">
                          {ex.py}
                        </p>
                        <p className="mt-0.5 text-sm text-slate-700">{ex.vi}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
