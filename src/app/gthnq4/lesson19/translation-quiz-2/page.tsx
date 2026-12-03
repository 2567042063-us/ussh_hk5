import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson19 } from "../../lessons/lesson19";
import { dataBai19Dialogue2 } from "../Kewen19Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课：我的腿被自行车撞伤了",
  items: dataBai19Dialogue2,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson19}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
