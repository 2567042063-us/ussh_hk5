"use client";

import { useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  DỮ LIỆU                                                            */
/* ------------------------------------------------------------------ */

const OPTIONS = ["实在", "的确", "实实在在"];

type SdQ = {
  parts: [string, string]; // [trước chỗ trống, sau chỗ trống]
  answer: string;
  vi: string;
  tip: string;
};

const QUESTIONS: SdQ[] = [
  {
    parts: ["我们", "太累了。"],
    answer: "实在",
    vi: "Chúng tôi thật sự quá mệt rồi.",
    tip: "实在 là phó từ nhấn mạnh mức độ, hay đi với 太 / 很 + tính từ, thể hiện cảm nhận chủ quan (“thật sự là quá …”).",
  },
  {
    parts: ["他", "是个好人。"],
    answer: "的确",
    vi: "Anh ấy quả thật là một người tốt.",
    tip: "的确 dùng để xác nhận một sự thật, thường đi với 是: “đúng là, quả thật là”.",
  },
  {
    parts: ["我们只想在这儿", "地过日子。"],
    answer: "实实在在",
    vi: "Chúng tôi chỉ muốn sống một cuộc sống thực tế, yên ổn ở đây.",
    tip: "实实在在 là dạng lặp của tính từ 实在 (chắc chắn, thiết thực). Thêm 地 để làm trạng ngữ cho động từ: 实实在在地过日子.",
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

type SdState = { pick: string | null; checked: boolean; revealed: boolean };

const fresh = (): SdState[] =>
  QUESTIONS.map(() => ({ pick: null, checked: false, revealed: false }));

export default function BaiTapShiZaiDiQue() {
  const [states, setStates] = useState<SdState[]>(fresh);

  const update = (i: number, patch: Partial<SdState>) =>
    setStates((prev) =>
      prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)),
    );

  const isCorrect = (i: number) => states[i].pick === QUESTIONS[i].answer;
  const checkedCount = states.filter((s) => s.checked).length;
  const score = states.filter((s, i) => s.checked && isCorrect(i)).length;

  return (
    <section className="mb-6 text-stone-800">
      <header className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          Bài tập
        </p>
        <h1 className="ztai__zh mt-1 text-3xl font-bold text-stone-900">
          “实在” 还是 “的确”？
        </h1>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs text-stone-500">
          Chọn từ thích hợp cho chỗ trống, rồi bấm “Kiểm tra”.
        </p>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-stone-200 px-3 py-1 text-sm text-stone-800">
            Đúng {score}/{checkedCount}
          </span>
          <button
            onClick={() => setStates(fresh())}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-100"
          >
            Làm lại tất cả
          </button>
        </div>
      </div>

      <ul className="space-y-4">
        {QUESTIONS.map((q, i) => {
          const s = states[i];
          const ok = isCorrect(i);

          return (
            <li
              key={i}
              className="mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="w-4 shrink-0 pt-0 text-right text-xl font-semibold text-stone-400">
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

              {/* Câu có chỗ trống */}
              <p className="ztai__zh text-2xl leading-loose text-stone-900">
                {q.parts[0]}
                <span
                  className={`ztai__zh mx-1 inline-flex h-10 min-w-24 items-center justify-center rounded-lg align-middle text-xl font-bold ${
                    s.checked
                      ? ok
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-rose-50 text-rose-800"
                      : "bg-stone-100 text-stone-800"
                  }`}
                >
                  {s.pick ?? ""}
                </span>
                {q.parts[1]}
              </p>

              {/* Lựa chọn */}
              <div className="mt-3 flex flex-wrap gap-2">
                {OPTIONS.map((o) => (
                  <button
                    key={o}
                    disabled={s.checked}
                    onClick={() => update(i, { pick: o })}
                    className={`ztai__zh h-10 rounded-sm border px-4 text-xl font-semibold transition ${
                      s.pick === o
                        ? "border-sky-600 bg-sky-100 text-sky-800"
                        : "border-stone-300 bg-white text-stone-800 hover:bg-stone-100"
                    } disabled:cursor-not-allowed`}
                  >
                    {o}
                  </button>
                ))}
              </div>

              {/* Nút */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  disabled={s.pick === null || s.checked}
                  onClick={() => update(i, { checked: true })}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-sm text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Kiểm tra
                </button>
                <button
                  onClick={() =>
                    update(i, { pick: null, checked: false, revealed: false })
                  }
                  className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700 hover:bg-stone-100"
                >
                  Làm lại
                </button>
                <button
                  onClick={() => update(i, { revealed: !s.revealed })}
                  aria-expanded={s.revealed}
                  className="ml-auto text-sm text-sky-700 hover:underline"
                >
                  {s.revealed ? "Ẩn đáp án" : "Xem đáp án"}
                </button>
              </div>

              {/* Đáp án */}
              {s.revealed && (
                <div className="mt-4 rounded-sm bg-stone-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Đáp án
                  </p>
                  <p className="ztai__zh mt-1 text-2xl text-stone-900">
                    {q.parts[0]}
                    <mark className="rounded bg-stone-300 px-1 text-stone-900">
                      {q.answer}
                    </mark>
                    {q.parts[1]}
                  </p>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Dịch
                  </p>
                  <p className="mt-1 text-sm text-stone-700">{q.vi}</p>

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
      <Link
        href="https://drive.google.com/file/d/10PTJ9JRww0lFU2MiAA1InjdIZUM4hTJN/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-sky-700 hover:underline"
      >
        Đối chiếu với file đáp án gốc PDF
      </Link>
    </section>
  );
}
