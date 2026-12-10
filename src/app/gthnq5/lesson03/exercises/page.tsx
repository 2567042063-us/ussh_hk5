import LessonLayout from "../../_components/LessonLayout";
import { lesson03 } from "../../_lessons/lesson03";
import Lesson3Quiz from "./Lesson3_Quiz_Bai3-8";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 03 - 练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson03} hideHeader>
      <Lesson3Quiz />
    </LessonLayout>
  );
}
