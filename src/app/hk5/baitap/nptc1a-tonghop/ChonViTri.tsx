"use client";

import { useState } from "react";
import { POS_QS, POS_START } from "./chonViTriData";
import AnswerPanel from "./AnswerPanel";
import QuizShell from "./QuizShell";
import type { PosQ } from "./types";
import { useQuiz } from "./useQuiz";

function PosCard({
  q,
  onResult,
}: {
  q: PosQ;
  onResult: (ok: boolean) => void;
}) {
  const [stem, word, wordPy, ans, right, pinyin, vi, why] = q;
  const [sel, setSel] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "ok" | "bad">("idle");
  const [show, setShow] = useState(false);

  // split với nhóm bắt: [chữ, "A", chữ, "B", ...] → vị trí lẻ là ký hiệu A–D
  const parts = stem.split(/\{([A-D])\}/);

  const pick = (l: string) => {
    setSel(l);
    setStatus("idle");
  };
  const check = () => {
    if (!sel) return;
    const ok = sel === ans;
    setStatus(ok ? "ok" : "bad");
    onResult(ok);
    if (ok) setShow(true);
  };
  const markClass = (l: string) => {
    if (show && l === ans) return "border-emerald-600 bg-emerald-100 text-emerald-900";
    if (status === "bad" && l === sel) return "border-red-600 bg-red-100 text-red-800";
    if (l === sel) return "border-sky-800 bg-sky-100 text-sky-900";
    return "border-stone-400 bg-stone-50 text-stone-600 active:bg-stone-200";
  };

  return (
    <>
      <section className="rounded-sm border border-stone-300 bg-white px-5 py-3">
        <p className="text-sm text-stone-500">
          Chọn vị trí đúng để điền từ:{" "}
          <span className="text-xl font-semibold text-sky-900" lang="zh-CN">
            {word}
          </span>{" "}
          <span className="italic">({wordPy})</span>
        </p>
        <p className="mt-2 text-2xl leading-[2.6]" lang="zh-CN">
          {parts.map((p, i) =>
            i % 2 === 0 ? (
              <span key={i}>{p}</span>
            ) : (
              <button
                key={i}
                onClick={() => pick(p)}
                aria-label={`Vị trí ${p}`}
                className={`mx-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 align-middle font-sans text-sm font-semibold ${markClass(p)}`}
              >
                {p}
              </button>
            ),
          )}
        </p>
      </section>

      <section className="flex flex-col gap-3 rounded-sm border border-stone-300 bg-white px-5 py-3">
        <p className="text-sm text-stone-500">
          Đã chọn: {sel ? `vị trí ${sel}` : "chưa chọn"}
        </p>
        <div className="flex gap-2">
          <button
            onClick={check}
            disabled={!sel}
            className="flex-1 rounded-xl bg-sky-900 py-3 font-semibold text-white active:bg-sky-800 disabled:opacity-40"
          >
            Kiểm tra
          </button>
          <button
            onClick={() => {
              setSel(null);
              setStatus("idle");
            }}
            className="rounded-xl border border-stone-400 px-4 py-3 active:bg-stone-200"
          >
            Chọn lại
          </button>
        </div>
        {status === "ok" && (
          <p className="font-medium text-emerald-800">Chính xác!</p>
        )}
        {status === "bad" && (
          <p className="font-medium text-red-700">
            Chưa đúng, thử chọn vị trí khác hoặc xem đáp án.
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
        <AnswerPanel
          zh={right}
          pinyin={pinyin}
          vi={vi}
          why={why}
          note={`Đáp án: vị trí ${ans}`}
        />
      )}
    </>
  );
}

export default function ChonViTri() {
  const quiz = useQuiz(POS_QS.length);
  return (
    <QuizShell
      title="选位置 · Chọn vị trí điền từ"
      topic={`Câu ${POS_START + quiz.idx}`}
      quiz={quiz}
    >
      <PosCard
        key={`${quiz.pos}-${quiz.idx}`}
        q={POS_QS[quiz.idx]}
        onResult={quiz.record}
      />
    </QuizShell>
  );
}
