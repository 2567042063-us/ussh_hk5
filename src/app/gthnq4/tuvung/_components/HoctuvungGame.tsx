"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from "lucide-react";

import type { GameWord } from "../data/vocabTypes";

type Mode = "mix" | "zh" | "vi" | "fill";
type QuestionMode = Exclude<Mode, "mix">;

interface Question {
  mode: QuestionMode;
  options: string[];
  answer: string;
}

interface SelectedAnswer {
  answer: string;
  correct: boolean;
}

const modes: { id: Mode; label: string }[] = [
  { id: "mix", label: "Trộn" },
  { id: "zh", label: "汉 → Việt" },
  { id: "vi", label: "Việt → 汉" },
  { id: "fill", label: "Điền từ" },
];

function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const otherIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[otherIndex]] = [
      shuffled[otherIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

function createQuestion(
  mode: Mode,
  wordIndex: number,
  words: readonly GameWord[],
): Question {
  const questionMode: QuestionMode =
    mode === "mix"
      ? (["zh", "vi", "fill"] as const)[Math.floor(Math.random() * 3)]
      : mode;
  const word = words[wordIndex];
  const answer = questionMode === "zh" ? word[2] : word[0];
  const optionIndex = questionMode === "zh" ? 2 : 0;
  const distractors = shuffle(words.filter((_, index) => index !== wordIndex))
    .slice(0, 3)
    .map((entry) => entry[optionIndex]);
  return {
    mode: questionMode,
    answer,
    options: shuffle([...distractors, answer]),
  };
}

export default function HoctuvungGame({
  words,
  title = "Game từ vựng có bộ 扌",
}: {
  words: readonly GameWord[];
  title?: string;
}) {
  const [mode, setMode] = useState<Mode>("mix");
  const [queue, setQueue] = useState<number[]>(() =>
    words.map((_, index) => index),
  );
  const [question, setQuestion] = useState<Question>(() =>
    createQuestion("mix", 0, words),
  );
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<SelectedAnswer | null>(
    null,
  );

  function resetGame(nextMode: Mode) {
    const nextQueue = shuffle(words.map((_, index) => index));
    setMode(nextMode);
    setQueue(nextQueue);
    setQuestion(createQuestion(nextMode, nextQueue[0], words));
    setScore(0);
    setTotal(0);
    setSelectedAnswer(null);
  }

  const wordIndex = queue[0];
  const word = wordIndex === undefined ? undefined : words[wordIndex];
  const remaining = Math.max(
    0,
    queue.length - 1 + (selectedAnswer && !selectedAnswer.correct ? 1 : 0),
  );

  function chooseAnswer(answer: string) {
    if (!word || selectedAnswer) return;
    const correct = answer === question.answer;
    setSelectedAnswer({ answer, correct });
    setTotal((current) => current + 1);
    if (correct) setScore((current) => current + 1);
  }

  function goToNextQuestion() {
    if (!word || !selectedAnswer) return;
    const nextQueue = selectedAnswer.correct
      ? queue.slice(1)
      : [...queue.slice(1), wordIndex];
    setQueue(nextQueue);
    setSelectedAnswer(null);
    if (nextQueue.length > 0) {
      setQuestion(createQuestion(mode, nextQueue[0], words));
    }
  }

  return (
    <div className="w-full">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Luyện phản xạ nghĩa Việt, chữ Hán và điền từ vào câu ví dụ
          </p>
        </div>
        <div
          aria-live="polite"
          className="flex items-center gap-2 font-mono text-xs text-slate-500"
        >
          <span>
            Đúng {score}/{total}
          </span>
          <span aria-hidden="true">·</span>
          <span>Còn {remaining} từ</span>
        </div>
      </div>

      <div className="mx-auto max-w-xl">
        {/* Thanh chọn chế độ chơi */}
        <div
          aria-label="Chọn chế độ chơi"
          className="mb-4 flex flex-wrap gap-1.5"
        >
          {modes.map((item) => (
            <button
              aria-pressed={mode === item.id}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                mode === item.id
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50"
              }`}
              key={item.id}
              onClick={() => resetGame(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
          {!word ? (
            <div className="py-4">
              <p className="text-xl font-semibold text-slate-900">
                Hoàn thành vòng chơi
              </p>
              <p className="mt-1.5 font-mono text-sm text-slate-600">
                Điểm: {score}/{total} câu
              </p>
              <button
                className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-700"
                onClick={() => resetGame(mode)}
                type="button"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Chơi lại</span>
              </button>
            </div>
          ) : (
            <>
              {question.mode === "zh" ? (
                <div className="my-2">
                  <div
                    lang="zh-CN"
                    className="ztai__zh text-5xl font-medium text-slate-900"
                  >
                    {word[0]}
                  </div>
                  <div className="mt-1.5 text-base text-slate-500">
                    {word[1]}
                  </div>
                </div>
              ) : question.mode === "vi" ? (
                <div className="my-3 text-xl font-medium leading-snug text-slate-900">
                  {word[2]}
                </div>
              ) : (
                <div
                  lang="zh-CN"
                  className="ztai__zh my-3 text-xl leading-relaxed text-slate-900"
                >
                  {word[3].split(word[0]).join("＿＿")}
                </div>
              )}

              <div className="mt-6 grid gap-2.5 text-left">
                {question.options.map((option) => {
                  const isAnswer = option === question.answer;
                  const isSelected = selectedAnswer?.answer === option;

                  let optionClass =
                    "border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/50";
                  if (selectedAnswer) {
                    if (isAnswer) {
                      optionClass =
                        "border-emerald-600 bg-emerald-50 text-emerald-900";
                    } else if (isSelected) {
                      optionClass = "border-rose-600 bg-rose-50 text-rose-900";
                    } else {
                      optionClass =
                        "border-slate-200 bg-slate-50 text-slate-400";
                    }
                  }

                  return (
                    <button
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 text-base font-medium transition-colors disabled:cursor-default ${optionClass}`}
                      disabled={selectedAnswer !== null}
                      key={option}
                      onClick={() => chooseAnswer(option)}
                      type="button"
                    >
                      <span
                        className={
                          question.mode === "zh" ? "" : "ztai__zh text-lg"
                        }
                      >
                        {option}
                      </span>
                      {selectedAnswer && isAnswer && (
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-emerald-600"
                          aria-label="Đáp án đúng"
                        />
                      )}
                      {selectedAnswer && !isAnswer && isSelected && (
                        <XCircle
                          className="h-5 w-5 shrink-0 text-rose-600"
                          aria-label="Đáp án sai"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer && (
                <div className="mt-5 border-t border-slate-100 pt-4 text-left text-sm leading-relaxed">
                  <div className="flex items-baseline gap-2">
                    <span
                      lang="zh-CN"
                      className="ztai__zh text-2xl font-semibold text-slate-900"
                    >
                      {word[0]}
                    </span>
                    <span className="text-slate-500">{word[1]}</span>
                  </div>
                  <p className="mt-1 font-medium text-slate-800">{word[2]}</p>
                  <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50/60 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Ví dụ
                    </p>
                    <p
                      lang="zh-CN"
                      className="ztai__zh mt-1 text-base text-slate-900"
                    >
                      {word[3]}
                    </p>
                    <p className="mt-0.5 text-slate-500">{word[4]}</p>
                    <p className="mt-0.5 text-slate-700">{word[5]}</p>
                  </div>
                  <button
                    className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700"
                    onClick={goToNextQuestion}
                    type="button"
                  >
                    <span>Từ tiếp theo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
