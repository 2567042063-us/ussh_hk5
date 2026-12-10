import LessonLayout from "../../_components/LessonLayout";
import { lesson06 } from "../../_lessons/lesson06";
import Shouhuo from "./shouhuo";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 05 - 生词 __ 收获" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06}>
      <Shouhuo />
    </LessonLayout>
  );
}
