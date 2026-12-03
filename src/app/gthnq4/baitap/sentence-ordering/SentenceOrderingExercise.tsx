"use client";

import { useCallback, useState } from "react";

import type {
  SentenceOrderingExerciseProps,
  SentenceOrderQuestion,
} from "./types";
import { shuffleArray } from "./utils";

type QuizQuestion = { question: SentenceOrderQuestion; retry: boolean };
type WordChip = { id: number; text: string };

function makePool(
  questions: SentenceOrderQuestion[],
  group: string,
  randomize: boolean,
): QuizQuestion[] {
  const filtered = questions.filter(
    (question) => !group || question.group === group,
  );
  const ordered = randomize ? shuffleArray(filtered) : filtered;
  return ordered.map((question) => ({ question, retry: false }));
}

export default function SentenceOrderingExercise({
  questions,
  title,
  description,
  prompt = "Sắp xếp các từ thành một câu hoàn chỉnh.",
  shuffleWords = false,
  retryWrong = false,
  groupFilterLabel = "Bộ bài:",
}: SentenceOrderingExerciseProps) {
  const [group, setGroup] = useState("");
  const [randomize, setRandomize] = useState(false);
  const [pool, setPool] = useState<QuizQuestion[]>(() =>
    makePool(questions, "", false),
  );
  const [total, setTotal] = useState(questions.length);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [bank, setBank] = useState<WordChip[]>(() =>
    (questions[0]?.words ?? []).map((text, id) => ({ id, text })),
  );
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const current = pool[questionIndex];
  const question = current?.question;
  const groups = Array.from(
    questions.reduce((counts, item) => {
      if (item.group) counts.set(item.group, (counts.get(item.group) ?? 0) + 1);
      return counts;
    }, new Map<string, number>()),
  );

  const setup = useCallback(
    (item: QuizQuestion | undefined) => {
      setSelectedIds([]);
      setChecked(false);
      setCorrect(false);
      setRevealed(false);
      if (!item) {
        setBank([]);
        return;
      }

      const words = item.question.words.map((text, id) => ({ id, text }));
      setBank(shuffleWords ? shuffleArray(words) : words);
    },
    [shuffleWords],
  );

  const start = useCallback(
    (selectedGroup: string, randomOrder: boolean) => {
      const nextPool = makePool(questions, selectedGroup, randomOrder);
      setPool(nextPool);
      setTotal(nextPool.length);
      setQuestionIndex(0);
      setScore(0);
      setup(nextPool[0]);
    },
    [questions, setup],
  );

  const next = () => {
    const nextIndex = questionIndex + 1;
    if (nextIndex >= pool.length) {
      if (retryWrong) {
        setQuestionIndex(nextIndex);
        setup(undefined);
        return;
      }
      setQuestionIndex(0);
      setup(pool[0]);
      return;
    }

    setQuestionIndex(nextIndex);
    setup(pool[nextIndex]);
  };

  const finish = (isCorrect: boolean, wasRevealed = false) => {
    if (!current) return;
    setChecked(true);
    setCorrect(isCorrect);
    setRevealed(wasRevealed);
    if (retryWrong && !current.retry) {
      if (isCorrect) setScore((value) => value + 1);
      else setPool((items) => [...items, { ...current, retry: true }]);
    }
  };

  const answer = selectedIds.map(
    (id) => bank.find((chip) => chip.id === id)?.text ?? "",
  );
  const expectedAnswers =
    question?.acceptedAnswers ?? (question ? [question.answer] : []);
  const matchesAnswer = expectedAnswers.some(
    (expected) =>
      answer.length === expected.length &&
      answer.every((word, index) => word === expected[index]),
  );

  const reveal = () => {
    if (!question || checked) return;
    const remaining = [...bank];
    const answerIds = question.answer.map((word) => {
      const index = remaining.findIndex((chip) => chip.text === word);
      if (index < 0) return -1;
      return remaining.splice(index, 1)[0].id;
    });
    setSelectedIds(answerIds.filter((id) => id >= 0));
    finish(false, true);
  };

  const groupOptions = groups.map(([value, count]) => {
    const groupQuestion = questions.find((item) => item.group === value);
    const label = groupQuestion?.groupLabel ?? `Bộ ${value} (${count} câu)`;
    return { value, label };
  });

  if (questions.length === 0) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-6 text-stone-600">
        Không có câu hỏi nào trong bộ bài này.
      </div>
    );
  }

  if (retryWrong && pool.length > 0 && !question) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-6">
        <section className="rounded-2xl border border-stone-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-800">
          <h1 className="mb-2 text-xl font-semibold text-stone-900 dark:text-slate-100">
            {title}
          </h1>
          <p className="text-sm text-stone-600 dark:text-slate-300">
            Hoàn thành bộ câu hỏi.
          </p>
          <p className="my-4 text-3xl font-semibold text-sky-700 dark:text-sky-300">
            {score}/{total}
          </p>
          <p className="mb-4 text-sm text-stone-600 dark:text-slate-300">
            Câu đúng ngay lần đầu.
          </p>
          <button
            type="button"
            onClick={() => start(group, randomize)}
            className="rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            Làm lại
          </button>
        </section>
      </main>
    );
  }

  if (!question) return null;

  const selectedSet = new Set(selectedIds);
  const badge =
    question.badge ??
    (question.group ? `Bộ ${question.group}` : `Câu ${questionIndex + 1}`);

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-6">
      <header className="mb-4">
        <h1 className="mb-1 text-xl font-semibold text-stone-900 dark:text-slate-100">
          {title}
        </h1>
        <p className="text-sm text-stone-600 dark:text-slate-300">
          {questions.length} câu. {description}
        </p>
      </header>

      <section className="mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          {groups.length > 0 ? (
            <label className="flex items-center gap-2 text-stone-700 dark:text-slate-200">
              <span>{groupFilterLabel}</span>
              <select
                value={group}
                onChange={(event) => {
                  const nextGroup = event.target.value;
                  setGroup(nextGroup);
                  start(nextGroup, randomize);
                }}
                className="max-w-full rounded-lg border border-stone-300 bg-white px-2 py-1 text-stone-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="">Tất cả</option>
                {groupOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <span className="tabular-nums text-stone-500 dark:text-slate-400">
              {questionIndex + 1}/{pool.length}
            </span>
          )}
          <label className="flex cursor-pointer items-center gap-2 text-stone-700 dark:text-slate-200">
            <input
              type="checkbox"
              checked={randomize}
              onChange={(event) => {
                const nextRandomize = event.target.checked;
                setRandomize(nextRandomize);
                start(group, nextRandomize);
              }}
              className="h-4 w-4 accent-sky-700"
            />
            Xáo trộn thứ tự câu
          </label>
        </div>

        <div className="mb-3 flex items-center justify-between gap-2 text-sm text-stone-500 dark:text-slate-400">
          <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-800 dark:bg-sky-950 dark:text-sky-200">
            {badge}
          </span>
          {groups.length > 0 && (
            <span className="tabular-nums">
              {questionIndex + 1}/{pool.length}
            </span>
          )}
        </div>

        <p className="mb-3 text-sm text-stone-600 dark:text-slate-300">
          {prompt}
        </p>

        <div
          aria-label="Câu đã xếp"
          className="mb-4 flex min-h-16 flex-wrap content-start items-center gap-2 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 p-3 dark:border-slate-600 dark:bg-slate-900"
        >
          {selectedIds.map((id, position) => {
            const chip = bank.find((item) => item.id === id);
            return (
              <button
                key={`${id}-${position}`}
                type="button"
                onClick={() => {
                  if (!checked) {
                    setSelectedIds((items) =>
                      items.filter((_, index) => index !== position),
                    );
                  }
                }}
                disabled={checked}
                className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 font-serif text-xl text-stone-900 transition hover:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300 disabled:cursor-default dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              >
                {chip?.text}
              </button>
            );
          })}
        </div>

        <div className="mb-5 flex min-h-11 flex-wrap gap-2">
          {bank.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() =>
                !checked &&
                !selectedSet.has(chip.id) &&
                setSelectedIds((items) => [...items, chip.id])
              }
              disabled={checked || selectedSet.has(chip.id)}
              className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 font-serif text-xl text-stone-900 transition hover:border-sky-400 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-300 disabled:cursor-default disabled:border-stone-200 disabled:bg-stone-50 disabled:text-stone-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:disabled:border-slate-700 dark:disabled:bg-slate-800 dark:disabled:text-slate-600"
            >
              {chip.text}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => !checked && setSelectedIds([])}
            disabled={checked}
            className="rounded-xl border border-stone-300 bg-white py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-300 disabled:cursor-not-allowed disabled:text-stone-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Xóa
          </button>
          <button
            type="button"
            onClick={reveal}
            disabled={checked}
            className="rounded-xl border border-stone-300 bg-white py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-300 disabled:cursor-not-allowed disabled:text-stone-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Xem đáp án
          </button>
          <button
            type="button"
            onClick={() => (checked ? next() : finish(matchesAnswer))}
            disabled={!checked && selectedIds.length === 0}
            className="rounded-xl bg-sky-700 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:cursor-not-allowed disabled:bg-sky-300 dark:disabled:bg-sky-900"
          >
            {checked ? "Câu tiếp" : "Kiểm tra"}
          </button>
        </div>

        {checked && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-4 rounded-xl p-4 ${
              correct
                ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200"
                : "bg-sky-50 text-sky-800 dark:bg-sky-950 dark:text-sky-200"
            }`}
          >
            <p className="mb-2 text-sm">
              {correct
                ? "Chính xác! Đáp án:"
                : revealed
                  ? "Đáp án:"
                  : "Chưa đúng. Đáp án:"}
            </p>
            <p className="font-serif text-2xl leading-snug text-stone-900 dark:text-slate-100">
              {question.sentence}
            </p>
            {question.pinyin && (
              <p className="mt-1 text-sm text-sky-700 dark:text-sky-300">
                {question.pinyin}
              </p>
            )}
            {question.vietnamese && (
              <p className="mt-3 border-t border-sky-100 pt-3 text-sm text-stone-700 dark:border-slate-700 dark:text-slate-200">
                {question.vietnamese}
              </p>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
