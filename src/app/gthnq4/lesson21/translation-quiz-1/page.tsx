import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson21 } from "../../lessons/lesson21";
import { dataBai21Dialogue1 } from "../Kewen21Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课",
  items: dataBai21Dialogue1,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson21}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
