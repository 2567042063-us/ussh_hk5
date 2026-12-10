import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../_components/LessonLayout";
import { translationLesson } from "../../_data/lesson03/translation-quiz";
import { lesson03 } from "../../_lessons/lesson03";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 03 - 越中翻译练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson03}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
