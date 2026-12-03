import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson20 } from "../../lessons/lesson20";
import { dataBai20Dialogue2 } from "../Kewen20Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课：我看得懂，但是听不懂",
  items: dataBai20Dialogue2,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson20}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
