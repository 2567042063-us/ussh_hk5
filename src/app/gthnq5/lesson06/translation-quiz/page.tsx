import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../_components/LessonLayout";
import { paragraphs, questions } from "../../_data/lesson06/kewen";
import { createTranslationLesson } from "../../_data/translation-quiz";
import { lesson06 } from "../../_lessons/lesson06";

export const translationLesson = createTranslationLesson(
  "gthnq5-lesson06",
  paragraphs.map((paragraph) => paragraph.s),
  questions,
);

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - 越中翻译练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
