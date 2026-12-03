import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson25 } from "../../lessons/lesson25";
import { dataBai25Dialogue1 } from "../Kewen25Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课：吉利的数字",
  items: dataBai25Dialogue1,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson25}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
