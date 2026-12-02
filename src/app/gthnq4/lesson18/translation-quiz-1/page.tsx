import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson18 } from "../../lessons/lesson18";
import { dataBai18Dialogue1 } from "../Kewen18Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课",
  items: dataBai18Dialogue1,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson18}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
