"use client";

import { useState } from "react";
import Link from "next/link";

import type { Gthnq5Baitap4Key as Key } from "@shared/types/gthnq5";

import { EX1, EX2, KEYWORDS } from "../../_data/lesson01/baitapt4";

/* ------------------------------------------------------------------ */
/*  HÀM PHỤ                                                            */
/* ------------------------------------------------------------------ */

function buildSentence(frags: Record<Key, string>, order: Key[]): string {
  return order
    .map((k, i) => {
      const t = frags[k].replace(/\s+/g, "");
      const last = i === order.length - 1;
      if (last) {
        return /[。！？]$/.test(t) ? t : t.replace(/[，、；]$/, "") + "。";
      }
      return /[，。、；！？]$/.test(t) ? t : t + "，";
    })
    .join("");
}

function Highlight({ text, keys }: { text: string; keys: string[] }) {
  if (!keys.length) return <>{text}</>;
  const re = new RegExp(`(${keys.join("|")})`, "g");
  return (
    <>
      {text.split(re).map((part, i) =>
        keys.includes(part) ? (
          <mark key={i} className="rounded bg-stone-300 px-1 text-stone-900">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-5 w-5 shrink-0 text-stone-400 transition-transform ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  BÀI 1 – BẤM TỪNG CÂU ĐỂ XEM ĐÁP ÁN                                 */
/* ------------------------------------------------------------------ */

function Exercise1() {
  const [open, setOpen] = useState<boolean[]>(EX1.map(() => false));
  const openCount = open.filter(Boolean).length;

  const toggle = (i: number) =>
    setOpen((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <section>
      <div className="mb-4p-4">
        <p className="text-sm font-medium text-stone-700">
          Dùng các từ chỉ định để dịch các câu sau sang tiếng Trung:
        </p>
        <div className="my-3 flex flex-wrap gap-2">
          {KEYWORDS.map((k) => (
            <span
              key={k}
              className="ztai__zh rounded-full bg-stone-200 px-3 py-1 text-2xl text-stone-800"
            >
              {k}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-stone-500">
          Đã mở {openCount}/{EX1.length} câu
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => setOpen(EX1.map(() => true))}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-100"
          >
            Mở tất cả
          </button>
          <button
            onClick={() => setOpen(EX1.map(() => false))}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-100"
          >
            Đóng tất cả
          </button>
        </div>
      </div>

      <ul className="space-y-3">
        {EX1.map((item, i) => (
          <li
            key={i}
            className="overflow-hidden rounded-sm border border-stone-200 bg-white"
          >
            <button
              onClick={() => toggle(i)}
              aria-expanded={open[i]}
              className="flex w-full items-start gap-3 p-4 text-left hover:bg-stone-50"
            >
              <span className="w-7 shrink-0 pt-1 text-right text-sm font-semibold text-stone-400">
                {i + 1}.
              </span>
              <span className="flex-1 leading-relaxed text-stone-800">
                {item.vi}
              </span>
              <Chevron open={open[i]} />
            </button>

            {open[i] && (
              <div className="border-t border-stone-200 bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Đáp án
                </p>
                <p className="ztai__zh mt-1 text-2xl leading-relaxed text-stone-900">
                  <Highlight text={item.zh} keys={item.keys} />
                </p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Giải thích
                </p>
                <ul className="mt-1 space-y-1.5 text-sm leading-relaxed text-stone-700">
                  {item.notes.map((n, k) => (
                    <li key={k} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-stone-400" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  BÀI 2 – SẮP XẾP + XEM ĐÁP ÁN TỪNG CÂU                             */
/* ------------------------------------------------------------------ */

type Ex2State = { picked: Key[]; checked: boolean; revealed: boolean };

const freshState = (): Ex2State[] =>
  EX2.map(() => ({ picked: [], checked: false, revealed: false }));

function Exercise2() {
  const [states, setStates] = useState<Ex2State[]>(freshState);

  const update = (i: number, patch: Partial<Ex2State>) =>
    setStates((prev) =>
      prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)),
    );

  const isCorrect = (i: number) =>
    states[i].picked.length === 3 &&
    states[i].picked.every((k, idx) => k === EX2[i].answer[idx]);

  const score = states.filter((s, i) => s.checked && isCorrect(i)).length;
  const done = states.filter((s) => s.checked).length;

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4">
        <div>
          <p className="text-sm font-medium text-stone-700">
            Sắp xếp các phần thành câu hoàn chỉnh
          </p>
          <p className="mt-0.5 text-xs text-stone-500">
            Bấm lần lượt A, B, C theo thứ tự bạn cho là đúng. Bấm vào ô đã chọn
            để bỏ chọn.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-stone-200 px-3 py-1 text-sm text-stone-800">
            Đúng {score}/{done} câu đã kiểm tra
          </span>
          <button
            onClick={() => setStates(freshState())}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-100"
          >
            Làm lại tất cả
          </button>
        </div>
      </div>

      <ul className="space-y-4">
        {EX2.map((q, i) => {
          const s = states[i];
          const full = s.picked.length === 3;
          const ok = isCorrect(i);
          const remaining = (["A", "B", "C"] as Key[]).filter(
            (k) => !s.picked.includes(k),
          );

          return (
            <li
              key={i}
              className="rounded-2xl border border-stone-200 bg-white p-4"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="w-7 shrink-0 pt-1 text-right text-xl font-semibold text-stone-400">
                  {i + 1}
                </span>
                {s.checked && (
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                      ok
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {ok ? "Chính xác" : "Chưa đúng"}
                  </span>
                )}
              </div>

              {/* Các phần A B C */}
              <ul className="space-y-2">
                {(["A", "B", "C"] as Key[]).map((k) => {
                  const used = s.picked.includes(k);
                  return (
                    <li key={k}>
                      <button
                        disabled={used || s.checked}
                        onClick={() => update(i, { picked: [...s.picked, k] })}
                        className={`ztai__zh flex w-full items-start gap-3 rounded-xl border px-3 py-2 text-left text-2xl leading-relaxed transition ${
                          used
                            ? "border-stone-200 bg-stone-100 text-stone-400"
                            : "border-stone-300 bg-white text-stone-900 hover:border-stone-500 hover:bg-stone-50"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-sm font-bold ${
                            used
                              ? "bg-stone-200 text-stone-400"
                              : "bg-stone-200 text-stone-700"
                          }`}
                        >
                          {k}
                        </span>
                        <span>{q.frags[k]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Thứ tự đã chọn */}
              <div className="mt-4">
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Thứ tự của bạn
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {[0, 1, 2].map((slot) => {
                    const k = s.picked[slot];
                    return k ? (
                      <button
                        key={slot}
                        disabled={s.checked}
                        onClick={() =>
                          update(i, {
                            picked: s.picked.filter((_, idx) => idx !== slot),
                          })
                        }
                        className={`h-10 min-w-10 rounded-lg px-3 text-base font-bold ${
                          s.checked
                            ? k === q.answer[slot]
                              ? "bg-emerald-700 text-white"
                              : "bg-rose-700 text-white"
                            : "bg-stone-800 text-stone-50 hover:bg-stone-700"
                        }`}
                      >
                        {k}
                      </button>
                    ) : (
                      <span
                        key={slot}
                        className="flex h-10 min-w-10 items-center justify-center rounded-lg border-2 border-dashed border-stone-300 text-stone-300"
                      >
                        {slot + 1}
                      </span>
                    );
                  })}
                  {remaining.length === 0 && !s.checked && (
                    <span className="text-xs text-stone-400">
                      Đã chọn đủ, bấm “Kiểm tra”.
                    </span>
                  )}
                </div>
              </div>

              {/* Nút */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  disabled={!full || s.checked}
                  onClick={() => update(i, { checked: true })}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-sm text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Kiểm tra
                </button>
                <button
                  onClick={() =>
                    update(i, { picked: [], checked: false, revealed: false })
                  }
                  className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700 hover:bg-stone-100"
                >
                  Làm lại
                </button>
                <button
                  onClick={() => update(i, { revealed: !s.revealed })}
                  aria-expanded={s.revealed}
                  className="ml-auto flex items-center gap-1 rounded-lg border border-stone-300 bg-stone-100 px-4 py-2 text-sm text-stone-800 hover:bg-stone-200"
                >
                  {s.revealed ? "Ẩn đáp án" : "Xem đáp án"}
                  <Chevron open={s.revealed} />
                </button>
              </div>

              {/* Đáp án */}
              {s.revealed && (
                <div className="mt-4 rounded-sm border border-stone-200 bg-stone-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Đáp án
                  </p>
                  <p className="mt-1 text-lg font-bold tracking-wide text-stone-900">
                    {q.answer.join(" – ")}
                  </p>
                  <p className="mt-2 text-xl leading-relaxed text-stone-900">
                    {buildSentence(q.frags, q.answer)}
                  </p>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Dịch
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700">
                    {q.vi}
                  </p>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Giải thích
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700">
                    {q.tip}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  TRANG CHÍNH                                                        */
/* ------------------------------------------------------------------ */

export default function BaiTapBai1() {
  const [tab, setTab] = useState<1 | 2>(1);

  return (
    <main className="px-4 text-stone-900">
      <nav className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-stone-200 p-1">
        {[
          { id: 1 as const, label: "Bài 1 · Dịch câu" },
          { id: 2 as const, label: "Bài 2 · Sắp xếp" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === t.id
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === 1 ? <Exercise1 /> : <Exercise2 />}

      <Link
        href="https://docs.google.com/document/d/140ystDhxnx6mUoXz-pWyqnNXyk16xc8GvpXQiMRYg3s/edit?usp=sharing "
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 block text-right text-blue-800 hover:underline"
      >
        Đối chiếu với file đáp án gốc
      </Link>
    </main>
  );
}
