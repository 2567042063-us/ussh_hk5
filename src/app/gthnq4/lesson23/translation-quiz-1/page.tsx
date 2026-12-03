import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import LessonLayout from "../../LessonLayout";
import { lesson23 } from "../../lessons/lesson23";
import { dataBai23Dialogue1 } from "../Kewen23Dich";

const translationLesson: Lesson = {
  id: "gthnq4-lesson25-1",
  title: "第二十五课：寒假你打算去哪儿旅行",
  items: dataBai23Dialogue1,
};

export default function Page() {
  return (
    <LessonLayout lesson={lesson23}>
      <TranslationQuiz lesson={translationLesson} />
    </LessonLayout>
  );
}
