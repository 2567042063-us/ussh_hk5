import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson22 } from "../../lessons/lesson22";
import { dataBai22Dialogue2 } from "../Kewen22Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课：我想起来了",
  items: dataBai22Dialogue2,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson22}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
