import LessonLayout from "../../_components/LessonLayout";
import { lesson03 } from "../../_lessons/lesson03";
import Lesson3Kewen from "./Kewen";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 03 - 课文" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson03}>
      <Lesson3Kewen />
    </LessonLayout>
  );
}
