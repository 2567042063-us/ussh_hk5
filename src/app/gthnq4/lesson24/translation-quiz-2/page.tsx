import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson24 } from "../../lessons/lesson24";
import { dataBai24Dialogue2 } from "../Kewen24Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课：有困难找警察",
  items: dataBai24Dialogue2,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson24}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
