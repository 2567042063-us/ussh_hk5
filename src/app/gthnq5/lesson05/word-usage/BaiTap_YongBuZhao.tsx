"use client";

import { useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  DỮ LIỆU                                                            */
/* ------------------------------------------------------------------ */

type YQ = {
  parts: [string, string]; // [trước chỗ trống, sau chỗ trống]
  answers: string[]; // đáp án chấp nhận; phần tử đầu là đáp án chính
  pinyin: string;
  vi: string;
};

const QUESTIONS: YQ[] = [
  {
    parts: ["你", "可以给我吗？"],
    answers: ["用不着的东西", "用不着的"],
    pinyin: "Nǐ yòng bù zháo de dōngxi kěyǐ gěi wǒ ma?",
    vi: "Những thứ bạn không dùng đến có thể đưa cho tôi được không?",
  },
  {
    parts: ["你", "，一切会好的。"],
    answers: ["用不着担心", "用不着着急", "用不着害怕"],
    pinyin: "Nǐ yòng bù zháo dānxīn, yíqiè huì hǎo de.",
    vi: "Bạn không cần phải lo lắng, mọi thứ rồi sẽ ổn thôi.",
  },
  {
    parts: ["需要的东西就到那边买啊，", "。"],
    answers: ["用不着带那么多", "用不着提前准备"],
    pinyin: "Xūyào de dōngxi jiù dào nàbiān mǎi a, yòng bù zháo dài nàme duō.",
    vi: "Đồ cần thiết thì sang bên đó mua nhé, không cần mang theo nhiều thế đâu.",
  },
];

/* ------------------------------------------------------------------ */
/*  HÀM PHỤ                                                            */
/* ------------------------------------------------------------------ */

const normalize = (s: string) =>
  s.replace(/\s+/g, "").replace(/[，。！？,.!?]+$/g, "");

// Tô sáng toàn bộ đáp án
function Mark({ text }: { text: string }) {
  return (
    <mark className="rounded bg-yellow-100 px-0.5 text-stone-900">{text}</mark>
  );
}

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

type YState = {
  value: string;
  checked: boolean;
  correct: boolean;
  revealed: boolean;
};

const fresh = (): YState[] =>
  QUESTIONS.map(() => ({
    value: "",
    checked: false,
    correct: false,
    revealed: false,
  }));

export default function BaiTapYongBuZhao() {
  const [states, setStates] = useState<YState[]>(fresh);

  const update = (i: number, patch: Partial<YState>) =>
    setStates((prev) =>
      prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)),
    );

  const check = (i: number) => {
    const v = normalize(states[i].value);
    if (!v) return;
    update(i, {
      checked: true,
      correct: QUESTIONS[i].answers.includes(v),
    });
  };

  const checkedCount = states.filter((s) => s.checked).length;
  const score = states.filter((s) => s.checked && s.correct).length;

  return (
    <section className="mb-6 text-stone-800">
      <header className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          Bài tập điền từ
        </p>
        <div className="mt-1 flex items-end gap-3">
          <h1 className="ztai__zh text-4xl font-bold text-stone-900">用不着</h1>
          <span className="pb-1 text-stone-500">yòng bù zháo</span>
        </div>
        <p className="mt-2 text-sm text-stone-600">
          = không cần, không phải. Điền vào chỗ trống bằng cụm có 用不着.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs text-stone-500">
          Gõ đáp án vào ô trống rồi bấm “Kiểm tra” (hoặc nhấn Enter).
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
                      s.correct
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {s.correct ? "Chính xác" : "Chưa khớp đáp án mẫu"}
                  </span>
                )}
              </div>

              {/* Câu + ô nhập */}
              <div className="ztai__zh flex flex-wrap items-center gap-1 text-2xl leading-loose text-stone-900">
                <span>{q.parts[0]}</span>
                <input
                  value={s.value}
                  disabled={s.checked}
                  onChange={(e) => update(i, { value: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing)
                      check(i);
                  }}
                  placeholder="…"
                  aria-label={`Đáp án câu ${i + 1}`}
                  className={`ztai__zh h-11 w-44 rounded-lg px-3 text-xl outline-none sm:w-56 ${
                    s.checked
                      ? s.correct
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-rose-50 text-rose-800"
                      : "bg-stone-100 text-stone-900 focus:bg-white"
                  }`}
                />
                <span>{q.parts[1]}</span>
              </div>

              {s.checked && !s.correct && (
                <p className="mt-2 text-xs text-stone-500">
                  Có thể bạn điền cách khác hợp lý. Hãy so với đáp án mẫu bằng
                  nút “Xem đáp án”.
                </p>
              )}

              {/* Nút */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  disabled={!normalize(s.value) || s.checked}
                  onClick={() => check(i)}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-sm text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Kiểm tra
                </button>
                <button
                  onClick={() =>
                    update(i, {
                      value: "",
                      checked: false,
                      correct: false,
                      revealed: false,
                    })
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
                    <Mark text={q.answers[0]} />
                    {q.parts[1]}
                  </p>
                  <p className="mt-1 text-sm text-stone-500">{q.pinyin}</p>

                  {q.answers.length > 1 && (
                    <div className="mt-4 flex items-center gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                        Hoặc
                      </p>
                      <div className="mt-1 flex flex-wrap gap-2">
                        {q.answers.slice(1).map((a) => (
                          <span
                            key={a}
                            className="ztai__zh rounded-sm bg-stone-200 px-3 py-0 text-lg text-stone-800"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                        cũng đúng
                      </p>
                    </div>
                  )}

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Dịch
                  </p>
                  <p className="mt-1 text-sm text-stone-700">{q.vi}</p>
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
