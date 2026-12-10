import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../_components/LessonLayout";
import { paragraphs, questions } from "../../_data/lesson05/kewen";
import { createTranslationLesson } from "../../_data/translation-quiz";
import { lesson05 } from "../../_lessons/lesson05";

export const translationLesson = createTranslationLesson(
  "gthnq5-lesson05",
  paragraphs.map((paragraph) => paragraph.s),
  questions,
);

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 05 - 越中翻译练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson05}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
