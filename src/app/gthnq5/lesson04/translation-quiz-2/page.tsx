import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../_components/LessonLayout";
import { translationLesson2 as translationLesson } from "../../_data/lesson04/translation-quiz";
import { lesson04 } from "../../_lessons/lesson04";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 04 - 越中翻译练习（二" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson04}>
      <div className="mt-4">
        <h2 className="mb-1 text-center font-serif text-2xl text-stone-900">
          （二）<span className="ztai__zh">要见彩虹</span>
        </h2>
        <p className="text-center text-sm text-stone-500">
          Yào jiàn cǎihóng — Phải thấy cầu vồng
        </p>
      </div>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
