import LessonLayout from "../../_components/LessonLayout";
import { lesson05 } from "../../_lessons/lesson05";
import LessonSlidesClient from "./LessonSlidesClient";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - 生词" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson05}>
      <LessonSlidesClient />
    </LessonLayout>
  );
}
