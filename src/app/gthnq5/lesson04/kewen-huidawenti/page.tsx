import LessonLayout from "../../LessonLayout";
import { lesson04 } from "../../lessons/lesson04";
import KewenQuestions from "./KewenQuestions";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 04 - 课文 - 回答课文问题" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson04}>
      <KewenQuestions />
    </LessonLayout>
  );
}
