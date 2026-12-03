"use client";

import { FILL_QS, FILL_START } from "./dienTuTracNghiemData";
import AnswerPanel from "./AnswerPanel";
import ChoiceCard from "./ChoiceCard";
import QuizShell from "./QuizShell";
import { useQuiz } from "./useQuiz";

export default function DienTuTracNghiem() {
  const quiz = useQuiz(FILL_QS.length);
  const [stem, opts, ans, right, pinyin, vi, why] = FILL_QS[quiz.idx];

  // "____" → ô trống gạch chân
  const parts = stem.split(/_+/);

  return (
    <QuizShell
      title="选词填空 · Chọn đáp án điền vào chỗ trống"
      topic={`Câu ${FILL_START + quiz.idx}`}
      quiz={quiz}
    >
      <ChoiceCard
        key={`${quiz.pos}-${quiz.idx}`}
        opts={opts}
        ans={ans}
        onResult={quiz.record}
        stem={
          <section className="rounded-sm border border-stone-300 bg-white px-5 py-2">
            <p className="text-sm text-stone-500">Điền vào chỗ trống</p>
            <p className="text-2xl leading-relaxed" lang="zh-CN">
              {parts.map((p, i) => (
                <span key={i}>
                  {p}
                  {i < parts.length - 1 && (
                    <span className="mx-1 inline-block w-14 border-b-2 border-stone-500" />
                  )}
                </span>
              ))}
            </p>
          </section>
        }
      >
        <AnswerPanel zh={right} pinyin={pinyin} vi={vi} why={why} />
      </ChoiceCard>
    </QuizShell>
  );
}
