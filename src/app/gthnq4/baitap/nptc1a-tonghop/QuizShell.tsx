"use client";

import type { ReactNode } from "react";

import type { Quiz } from "./useQuiz";

type Props = {
  title: string;
  topic: string; // ví dụ: "Câu 61"
  quiz: Quiz;
  children: ReactNode;
};

export default function QuizShell({ title, topic, quiz, children }: Props) {
  const { pos, total, shuffled, answered, correct, go, doShuffle, resetOrder } =
    quiz;

  return (
    <div className="flex flex-col font-sans text-stone-900">
      <header className="mx-auto mt-5 flex w-full flex-col gap-4 px-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-lg font-bold">{title}</h1>
          <span className="text-sm tabular-nums">
            Đúng {correct}/{answered}
          </span>
        </div>
      </header>

      <main className="mx-auto mt-5 flex w-full flex-1 flex-col gap-4 px-4 pb-6">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 text-sm text-stone-600">
            <span>{topic}</span>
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

        {children}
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
