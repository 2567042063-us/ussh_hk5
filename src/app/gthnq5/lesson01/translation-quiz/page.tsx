import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// import { translationLesson } from "../../_data/lesson01/translation-quiz";
import LessonLayout from "../../_components/LessonLayout";
import { paragraphs, questions } from "../../_data/lesson01/kewen";
import { createTranslationLesson } from "../../_data/translation-quiz";
import { lesson01 } from "../../_lessons/lesson01";

export const translationLesson = createTranslationLesson(
  "gthnq5-lesson01",
  paragraphs,
  questions,
);

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 01 - 越中翻译练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson01}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
