"use client";

import { useState } from "react";

import { ALTS, LESSONS } from "./suaCauSaiData";
import { norm, shuffle } from "./utils";

type Item = { li: number; qi: number };
const build = (scope: number): Item[] =>
  scope === -1
    ? LESSONS.flatMap((l, li) => l.qs.map((_, qi) => ({ li, qi })))
    : LESSONS[scope].qs.map((_, qi) => ({ li: scope, qi }));

export default function SuaCauSai() {
  const [scope, setScope] = useState(0); // -1 = tất cả
  const [order, setOrder] = useState<Item[]>(() => build(0));
  const [shuffled, setShuffled] = useState(false);
  const [pos, setPos] = useState(0);
  const [text, setText] = useState(LESSONS[0].qs[0][0]);
  const [status, setStatus] = useState<"idle" | "ok" | "bad">("idle");
  const [show, setShow] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});

  const cur = order[pos];
  const q = LESSONS[cur.li].qs[cur.qi];
  const [wrong, right, pinyin, vi, why, note] = q;
  const key = `${cur.li}-${cur.qi}`;
  const total = order.length;

  // Reset khi chuyển câu: điều chỉnh state ngay trong lúc render
  // (thay cho useEffect + setState).
  const [prevKey, setPrevKey] = useState(key);
  if (prevKey !== key) {
    setPrevKey(key);
    setText(wrong);
    setStatus("idle");
    setShow(false);
  }

  const changeScope = (s: number) => {
    setScope(s);
    setOrder(build(s));
    setShuffled(false);
    setPos(0);
  };
  const doShuffle = () => {
    setOrder(shuffle(build(scope)));
    setShuffled(true);
    setPos(0);
  };
  const resetOrder = () => {
    setOrder(build(scope));
    setShuffled(false);
    setPos(0);
  };
  const go = (d: number) => {
    const n = pos + d;
    if (n >= 0 && n < total) setPos(n);
  };
  const check = () => {
    const ok = [right, ...(ALTS[right] || [])].some(
      (a) => norm(a) === norm(text),
    );
    setStatus(ok ? "ok" : "bad");
    setDone((d) => ({ ...d, [key]: ok }));
    if (ok) setShow(true);
  };

  const scoped = order.filter((o) => `${o.li}-${o.qi}` in done);
  const correct = scoped.filter((o) => done[`${o.li}-${o.qi}`]).length;
  const tabs = [
    { t: "Tất cả", v: -1 },
    ...LESSONS.map((l, i) => ({ t: l.title, v: i })),
  ];

  return (
    <div className="flex flex-col font-sans text-stone-900">
      <header className="mx-auto mt-5 flex w-full flex-1 flex-col gap-4 px-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-lg font-bold">改错句 · Sửa câu sai</h1>
          <span className="text-sm tabular-nums">
            Đúng {correct}/{scoped.length}
          </span>
        </div>
        <div
          className="flex flex-wrap gap-2 overflow-x-auto pb-2 pt-3"
          style={{ scrollbarWidth: "none" }}
        >
          {tabs.map((t) => (
            <button
              key={t.v}
              onClick={() => changeScope(t.v)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium ${
                t.v === scope
                  ? "bg-stone-50 text-sky-900"
                  : "bg-sky-800 text-sky-100"
              }`}
            >
              {t.t}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto mt-5 flex w-full flex-1 flex-col gap-4 px-4">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 text-sm text-stone-600">
            <span>
              {LESSONS[cur.li].title} · {LESSONS[cur.li].topic}
            </span>
            <span className="shrink-0 tabular-nums">
              {pos + 1}/{total}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded bg-stone-300">
            <div
              className="h-full bg-sky-800 transition-all"
              style={{ width: `${((pos + 1) / total) * 100}%` }}
            />
          </div>
          <div className="mt-2 flex gap-2">
            <button
              onClick={doShuffle}
              className="rounded-lg border border-stone-400 px-3 py-1.5 text-sm font-medium active:bg-stone-200"
            >
              Xáo trộn câu hỏi
            </button>
            {shuffled && (
              <button
                onClick={resetOrder}
                className="rounded-lg border border-stone-400 px-3 py-1.5 text-sm active:bg-stone-200"
              >
                Về thứ tự gốc
              </button>
            )}
          </div>
        </div>

        <section className="rounded-sm border border-stone-300 bg-white px-5 py-2">
          <p className="text-sm text-stone-500">Câu sai</p>
          <p className="text-2xl leading-relaxed" lang="zh-CN">
            {wrong}
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-sm border border-stone-300 bg-white px-5 py-2">
          <label htmlFor="ans" className="text-sm text-stone-500">
            Câu của bạn (sửa trực tiếp ở đây)
          </label>
          <textarea
            id="ans"
            lang="zh-CN"
            rows={3}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            className={`w-full resize-none rounded-lg border-2 p-3 text-2xl leading-relaxed focus:outline-none ${
              status === "ok"
                ? "border-emerald-600"
                : status === "bad"
                  ? "border-red-600"
                  : "border-stone-300 focus:border-red-800"
            }`}
          />
          <div className="flex gap-2">
            <button
              onClick={check}
              className="flex-1 rounded-xl bg-sky-900 py-3 font-semibold text-white active:bg-sky-800"
            >
              Kiểm tra
            </button>
            <button
              onClick={() => setText(wrong)}
              className="rounded-xl border border-stone-400 px-4 py-3 active:bg-stone-200"
            >
              Làm lại
            </button>
          </div>
          {status === "ok" && (
            <p className="font-medium text-emerald-800">Chính xác!</p>
          )}
          {status === "bad" && (
            <p className="font-medium text-red-700">
              Chưa đúng, thử sửa lại hoặc xem đáp án.
            </p>
          )}
        </section>

        {!show ? (
          <button
            onClick={() => setShow(true)}
            className="rounded-xl border-2 border-sky-900 py-3 font-semibold text-sky-900 active:bg-sky-50"
          >
            Xem đáp án
          </button>
        ) : (
          <section className="border-l-5 flex flex-col gap-4 border border-emerald-600 bg-white p-5">
            <div>
              <p className="text-md mb-2 text-emerald-800">Câu đúng</p>
              <p className="text-2xl font-medium leading-relaxed" lang="zh-CN">
                {right}
              </p>
              <p className="mt-1 text-base italic text-stone-600">{pinyin}</p>
            </div>
            <div>
              <p className="mb-1 text-sm text-stone-500">Nghĩa</p>
              <p>{vi}</p>
            </div>
            <div>
              <p className="mb-1 text-sm text-stone-500">Cách sửa</p>
              <p className="leading-relaxed">{why}</p>
            </div>
            {note && (
              <p className="rounded-lg bg-amber-100 p-3 text-sm leading-relaxed text-amber-900">
                {note}
              </p>
            )}
          </section>
        )}
      </main>

      <footer
        className="sticky bottom-0 bg-white px-4 py-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex gap-3 px-4">
          <button
            onClick={() => go(-1)}
            disabled={pos === 0}
            className="flex-1 rounded-xl border border-stone-400 py-3 font-medium active:bg-stone-200 disabled:opacity-40"
          >
            ← Câu trước
          </button>
          <button
            onClick={() => go(1)}
            disabled={pos === total - 1}
            className="flex-1 rounded-xl bg-stone-900 py-3 font-medium text-white active:bg-stone-700 disabled:opacity-40"
          >
            Câu sau →
          </button>
        </div>
      </footer>
    </div>
  );
}
