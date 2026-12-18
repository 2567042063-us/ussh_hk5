"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as PE,
} from "react";
import { Check, Eraser, Eye, RotateCcw } from "lucide-react";

import type { Word } from "../data/vocabTypes";

type Card = {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  example: string;
  lesson?: number | number[];
  pos: string;
  box: number;
  due: string;
  wrong: number;
};

type Session = {
  queue: string[];
  failed: string[];
  total: number;
  firstTry: number;
};

const INTERVALS = [0, 1, 3, 7, 14, 30]; // ngày chờ theo từng bậc nhớ

const subscribeToHydration = () => () => {};
const getClientHydrationSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const addDays = (s: string, n: number) => {
  const [y, m, d] = s.split("-").map(Number);
  return ymd(new Date(y, m - 1, d + n));
};

const diffDays = (a: string, b: string) => {
  const t = (s: string) => {
    const [y, m, d] = s.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((t(b) - t(a)) / 86400000);
};

const dueLabel = (due: string, today: string) => {
  if (!due) return "Chưa có lịch";
  const d = diffDays(today, due);
  return d <= 0 ? "Ôn hôm nay" : d === 1 ? "Ôn ngày mai" : `Ôn sau ${d} ngày`;
};

const shuffle = <T,>(a: T[]) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

const lessonOf = (w: Word) =>
  Array.isArray(w.lesson) ? (w.lesson[0] ?? 0) : (w.lesson ?? 0);

function buildDefaultCards(words: Word[], today: string): Card[] {
  const seen = new Set<string>();
  const unique = words.filter((w) => {
    if (seen.has(w.hanzi)) return false;
    seen.add(w.hanzi);
    return true;
  });

  // Với bộ từ lớn (> 60 từ), chia đều theo 5 ngày theo thứ tự bài học như hanzi-review gốc;
  // bộ từ nhỏ hơn cho phép ôn ngay hôm nay.
  const sorted = [...unique].sort((a, b) => lessonOf(a) - lessonOf(b));
  const splitDays = sorted.length > 60 ? 5 : 1;
  const perDay = Math.ceil(sorted.length / splitDays);

  return sorted.map((w, i) => ({
    id: `set-${w.hanzi}`,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meanings.join("; "),
    example: w.examples[0]?.zh ?? "",
    lesson: w.lesson,
    pos: w.pos,
    box: 0,
    due: addDays(today, Math.floor(i / perDay)),
    wrong: 0,
  }));
}

function WritingPad({
  hanzi,
  showAnswer,
}: {
  hanzi: string;
  showAnswer: boolean;
}) {
  const chars = Array.from(hanzi).slice(0, 6);
  const n = Math.max(chars.length, 1);
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = "#0f172a";
  }, []);

  const pos = (e: PE<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const line = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  return (
    <div
      className="relative mx-auto w-full overflow-hidden rounded-lg border border-slate-300 bg-white"
      style={
        {
          aspectRatio: `${n} / 1`,
          maxWidth:
            n === 1 ? "16rem" : n === 2 ? "24rem" : n === 3 ? "30rem" : "100%",
          containerType: "inline-size",
        } as React.CSSProperties
      }
    >
      <div className="pointer-events-none absolute inset-0 flex">
        {chars.map((ch, i) => (
          <div
            key={i}
            className={`relative flex-1 ${i > 0 ? "border-l border-slate-200" : ""}`}
          >
            <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-200" />
            <span className="absolute inset-y-0 left-1/2 border-l border-dashed border-slate-200" />
            {showAnswer && (
              <span
                lang="zh-CN"
                className="ztai__zh absolute inset-0 flex items-center justify-center leading-none text-sky-600/35"
                style={{ fontSize: `${78 / n}cqw` }}
              >
                {ch}
              </span>
            )}
          </div>
        ))}
      </div>
      <canvas
        ref={ref}
        className="absolute inset-0 h-full w-full cursor-crosshair touch-none select-none [-webkit-touch-callout:none] [-webkit-user-select:none]"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drawing.current = true;
          last.current = pos(e);
          line(last.current, last.current);
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const p = pos(e);
          line(last.current, p);
          last.current = p;
        }}
        onPointerUp={() => (drawing.current = false)}
        onPointerCancel={() => (drawing.current = false)}
      />
    </div>
  );
}

export default function HanziReview({
  setId,
  setTitle,
  words,
  showScopeFilter = setId !== "vocabBodyParts",
}: {
  setId: string;
  setTitle: string;
  words: Word[];
  showScopeFilter?: boolean;
}) {
  const loaded = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot,
  );
  const storageKey = `gthnq4:hanzi-review:${setId}:v1`;
  const [today, setToday] = useState(() => ymd(new Date()));

  const [cards, setCards] = useState<Card[]>(() => {
    const base = buildDefaultCards(words, ymd(new Date()));
    if (typeof window === "undefined") return base;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      if (!Array.isArray(saved.cards)) return base;
      const savedById = new Map<string, Card>(
        saved.cards.map((c: Card) => [c.id, c]),
      );
      return base.map((c) => {
        const prev = savedById.get(c.id);
        return prev
          ? {
              ...c,
              box: prev.box ?? 0,
              due: prev.due ?? c.due,
              wrong: prev.wrong ?? 0,
            }
          : c;
      });
    } catch {
      return base;
    }
  });

  const [usePad, setUsePad] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const d = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return typeof d.usePad === "boolean" ? d.usePad : true;
    } catch {
      return true;
    }
  });

  const [scopeFilter, setScopeFilter] = useState<string>("all");
  const [session, setSession] = useState<Session | null>(null);
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const f = () => setToday(ymd(new Date()));
    window.addEventListener("focus", f);
    return () => window.removeEventListener("focus", f);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      const compact = cards.map(({ id, box, due, wrong }) => ({
        id,
        box,
        due,
        wrong,
      }));
      localStorage.setItem(
        storageKey,
        JSON.stringify({ cards: compact, usePad }),
      );
    } catch {
      // ignore quota errors
    }
  }, [cards, usePad, storageKey, loaded]);

  // Danh sách bài (nếu có) hoặc nhóm để lọc nhanh khi ôn
  const filterOptions = useMemo(() => {
    if (!showScopeFilter) return [];

    const lessons = Array.from(
      new Set(
        words.flatMap((w) =>
          w.lesson === undefined
            ? []
            : Array.isArray(w.lesson)
              ? w.lesson
              : [w.lesson],
        ),
      ),
    ).sort((a, b) => a - b);

    if (lessons.length > 1) {
      return lessons.map((l) => ({
        value: `lesson:${l}`,
        label: `Bài ${l}`,
      }));
    }

    const groups = Array.from(
      new Set(words.map((w) => w.pos.split("/")[0].trim())),
    );
    if (groups.length > 1) {
      return groups.map((g) => ({
        value: `pos:${g}`,
        label: g.charAt(0).toUpperCase() + g.slice(1),
      }));
    }
    return [];
  }, [words, showScopeFilter]);

  const scopedCards = useMemo(() => {
    if (scopeFilter === "all") return cards;
    if (scopeFilter.startsWith("lesson:")) {
      const target = Number(scopeFilter.replace("lesson:", ""));
      return cards.filter((c) =>
        Array.isArray(c.lesson)
          ? c.lesson.includes(target)
          : c.lesson === target,
      );
    }
    if (scopeFilter.startsWith("pos:")) {
      const target = scopeFilter.replace("pos:", "");
      return cards.filter((c) => c.pos.split("/")[0].trim() === target);
    }
    return cards;
  }, [cards, scopeFilter]);

  const due = useMemo(
    () => scopedCards.filter((c) => c.due <= today),
    [scopedCards, today],
  );

  const current = session
    ? cards.find((c) => c.id === session.queue[0])
    : undefined;
  const finished = !!session && (session.queue.length === 0 || !current);
  const remaining = session ? new Set(session.queue).size : 0;
  const blanked =
    current && current.example.includes(current.hanzi)
      ? current.example.split(current.hanzi).join("＿＿")
      : "";
  const nextDue = scopedCards.length
    ? [...scopedCards].map((c) => c.due).sort()[0]
    : "";

  const start = (all: boolean) => {
    const pool = all ? scopedCards : due;
    if (pool.length === 0) return;
    const ids = shuffle(pool.map((c) => c.id));
    setPractice(all);
    setSession({ queue: ids, failed: [], total: ids.length, firstTry: 0 });
    setRevealed(false);
    setRound((r) => r + 1);
  };

  const answer = (ok: boolean) => {
    if (!session || !current) return;
    const id = current.id;
    const retry = session.failed.includes(id);

    if (!practice) {
      setCards((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          if (!ok) return { ...c, box: 0, due: today, wrong: c.wrong + 1 };
          if (retry) return { ...c, box: 1, due: addDays(today, 1) };
          const box = Math.min(c.box + 1, INTERVALS.length - 1);
          return { ...c, box, due: addDays(today, INTERVALS[box]) };
        }),
      );
    }

    const rest = session.queue.slice(1);
    if (ok) {
      setSession({
        ...session,
        queue: rest,
        firstTry: session.firstTry + (retry ? 0 : 1),
      });
    } else {
      rest.splice(Math.min(3, rest.length), 0, id);
      setSession({
        ...session,
        queue: rest,
        failed: retry ? session.failed : [...session.failed, id],
      });
    }
    setRevealed(false);
    setRound((r) => r + 1);
  };

  const resetProgress = () => {
    const base = buildDefaultCards(words, today);
    setCards(base);
    setSession(null);
    setRevealed(false);
  };

  if (!loaded) return null;

  return (
    <div className="w-full">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Ôn viết chữ Hán — {setTitle}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Nhìn nghĩa &amp; pinyin để nhớ lại và luyện viết đúng chữ Hán
          </p>
        </div>
        <div className="font-mono-num flex items-center gap-2 text-xs text-slate-500">
          <span>{scopedCards.length} chữ trong bộ</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-sky-700">
            {due.length} cần ôn hôm nay
          </span>
        </div>
      </div>

      {/* Màn hình chờ trước khi bắt đầu ôn */}
      {!session && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          {filterOptions.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              <label
                htmlFor={`scope-${setId}`}
                className="text-sm font-medium text-slate-600"
              >
                Phạm vi ôn:
              </label>
              <select
                id={`scope-${setId}`}
                value={scopeFilter}
                onChange={(e) => setScopeFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
              >
                <option value="all">Toàn bộ ({cards.length} chữ)</option>
                {filterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {due.length > 0 ? (
            <div className="text-center">
              <p className="font-mono-num text-5xl font-semibold text-slate-900">
                {due.length}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                chữ đến hạn ôn hôm nay
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => start(false)}
                  className="cursor-pointer rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  Bắt đầu ôn hôm nay ({due.length})
                </button>
                <button
                  type="button"
                  onClick={() => start(true)}
                  className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  Ôn toàn bộ ({scopedCards.length})
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-lg font-medium text-slate-900">
                Hôm nay đã hoàn thành lượt ôn.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {dueLabel(nextDue, today)} cho chữ tiếp theo.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => start(true)}
                  className="cursor-pointer rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-700"
                >
                  Ôn thêm tất cả ({scopedCards.length} chữ, không đổi lịch)
                </button>
                <button
                  type="button"
                  onClick={resetProgress}
                  className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                >
                  Đặt lại lịch bộ này
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Phiên ôn tập đang chạy */}
      {session && !finished && current && (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <span className="font-mono-num font-medium text-slate-900">
                Còn {remaining} / {session.total} chữ
              </span>
              {practice && (
                <span className="text-xs text-slate-400">· Luyện tự do</span>
              )}
            </div>
            <div className="flex items-center gap-4">
              <label className="flex cursor-pointer select-none items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={usePad}
                  onChange={(e) => setUsePad(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <span>Viết trên màn hình</span>
              </label>
              <button
                type="button"
                onClick={() => setSession(null)}
                className="cursor-pointer text-xs font-medium text-slate-500 hover:text-slate-800"
              >
                Thoát
              </button>
            </div>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-sky-600 transition-all duration-200"
              style={{
                width: `${((session.total - remaining) / Math.max(session.total, 1)) * 100}%`,
              }}
            />
          </div>

          <div className="mt-6 text-center">
            <p className="text-2xl font-semibold text-slate-900">
              {current.meaning || current.pinyin}
            </p>
            {current.meaning && current.pinyin && (
              <p className="mt-1 text-base text-slate-500">{current.pinyin}</p>
            )}
            {blanked && (
              <p
                lang="zh-CN"
                className="ztai__zh mt-3 text-base text-slate-600"
              >
                {blanked}
              </p>
            )}
          </div>

          <div className="mt-6">
            {usePad ? (
              <WritingPad
                key={round}
                hanzi={current.hanzi}
                showAnswer={revealed}
              />
            ) : (
              !revealed && (
                <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50/50 p-6 text-center text-sm text-slate-500">
                  Viết chữ này ra giấy, rồi bấm “Hiện đáp án” để tự kiểm tra.
                </p>
              )
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => setRound((r) => r + 1)}
              disabled={!usePad}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-default disabled:opacity-40"
            >
              <Eraser className="h-4 w-4" aria-hidden="true" />
              <span>Xoá nét</span>
            </button>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              disabled={revealed}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-default disabled:opacity-40"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Hiện đáp án</span>
            </button>
            <button
              type="button"
              onClick={() => answer(false)}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-100"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Chưa nhớ</span>
            </button>
            <button
              type="button"
              onClick={() => answer(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Đã nhớ</span>
            </button>
          </div>

          {revealed && (
            <div className="mt-6 border-t border-slate-100 pt-5 text-center">
              <p lang="zh-CN" className="ztai__zh text-5xl text-slate-900">
                {current.hanzi}
              </p>
              {current.example && (
                <p
                  lang="zh-CN"
                  className="ztai__zh mt-2.5 text-base text-slate-600"
                >
                  {current.example}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tổng kết phiên ôn */}
      {session && finished && (
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 text-center sm:p-8">
          <p className="text-lg font-semibold text-slate-900">
            Hoàn thành phiên ôn:{" "}
            <span className="font-mono-num text-sky-700">
              {session.firstTry}/{session.total}
            </span>{" "}
            chữ đúng ngay lần đầu.
          </p>
          {session.failed.length > 0 && (
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-600">
                Các chữ cần luyện viết lại thêm:
              </p>
              <div
                lang="zh-CN"
                className="ztai__zh mt-3 flex flex-wrap justify-center gap-4 text-4xl text-slate-900"
              >
                {session.failed.map((id) => (
                  <span key={id}>{cards.find((c) => c.id === id)?.hanzi}</span>
                ))}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setSession(null)}
            className="mt-6 cursor-pointer rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            Quay lại
          </button>
        </div>
      )}
    </div>
  );
}
