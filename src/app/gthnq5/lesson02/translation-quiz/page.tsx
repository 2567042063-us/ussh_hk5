import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../_components/LessonLayout";
import { translationLesson } from "../../_data/lesson02/translation-quiz";
import { lesson02 } from "../../_lessons/lesson02";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 02 - 越中翻译练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson02}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
