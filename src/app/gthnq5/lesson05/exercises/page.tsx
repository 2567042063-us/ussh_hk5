import LessonLayout from "../../_components/LessonLayout";
import { lesson05 } from "../../_lessons/lesson05";
import Lesson5Quiz from "./Lesson5_Quiz_Bai3-7";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 05 - 练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson05} hideHeader>
      <Lesson5Quiz />
    </LessonLayout>
  );
}
