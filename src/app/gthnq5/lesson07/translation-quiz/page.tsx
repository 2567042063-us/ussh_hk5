import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../_components/LessonLayout";
import { paragraphs, questions } from "../../_data/lesson07/kewen";
import { createTranslationLesson } from "../../_data/translation-quiz";
import { lesson07 } from "../../_lessons/lesson07";

export const translationLesson = createTranslationLesson(
  "gthnq5-lesson07",
  paragraphs.map((paragraph) => paragraph.s),
  questions,
);

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - 越中翻译练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
