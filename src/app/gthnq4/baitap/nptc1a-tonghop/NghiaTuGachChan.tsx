"use client";

import { MEAN_QS, MEAN_START } from "./nghiaTuGachChanData";
import AnswerPanel from "./AnswerPanel";
import ChoiceCard from "./ChoiceCard";
import QuizShell from "./QuizShell";
import { useQuiz } from "./useQuiz";

export default function NghiaTuGachChan() {
  const quiz = useQuiz(MEAN_QS.length);
  const [sentence, word, wordPy, opts, ans, pinyin, vi, why, note] =
    MEAN_QS[quiz.idx];

  // split với nhóm bắt: vị trí lẻ là từ nằm trong 【】 → hiển thị gạch chân
  const parts = sentence.split(/【(.+?)】/);
  const plain = sentence.replace(/[【】]/g, "");

  return (
    <QuizShell
      title="词义选择 · Chọn nghĩa của từ gạch chân"
      topic={`Câu ${MEAN_START + quiz.idx}`}
      quiz={quiz}
    >
      <ChoiceCard
        key={`${quiz.pos}-${quiz.idx}`}
        opts={opts}
        ans={ans}
        onResult={quiz.record}
        stem={
          <section className="rounded-sm border border-stone-300 bg-white px-5 py-2">
            <p className="text-sm text-stone-500">
              Chọn nghĩa đúng của từ gạch chân
            </p>
            <p className="text-2xl leading-relaxed" lang="zh-CN">
              {parts.map((p, i) =>
                i % 2 === 0 ? (
                  <span key={i}>{p}</span>
                ) : (
                  <u
                    key={i}
                    className="decoration-sky-800 decoration-2 underline-offset-4"
                  >
                    {p}
                  </u>
                ),
              )}
            </p>
          </section>
        }
      >
        <AnswerPanel
          label="Câu gốc"
          zh={plain}
          pinyin={pinyin}
          vi={vi}
          why={why}
          note={
            note ??
            `${word} (${wordPy}) = ${opts[ans][0]} (${opts[ans][1]})`
          }
        />
      </ChoiceCard>
    </QuizShell>
  );
}
