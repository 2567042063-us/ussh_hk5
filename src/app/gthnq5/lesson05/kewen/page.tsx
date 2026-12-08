import LessonLayout from "../../LessonLayout";
import { lesson05 } from "../../lessons/lesson05";
import Lesson5Kewen from "./Kewen";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 05 - 课文" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson05}>
      <Lesson5Kewen />
    </LessonLayout>
  );
}
