import LessonLayout from "../../_components/LessonLayout";
import { lesson06 } from "../../_lessons/lesson06";
import Lesson6Quiz from "./Lesson6_Quiz_Bai3-7";

export function generateMetadata() {
  return { title: "GTHN q6 - Bài 06 - 练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06} hideHeader>
      <Lesson6Quiz />
    </LessonLayout>
  );
}
