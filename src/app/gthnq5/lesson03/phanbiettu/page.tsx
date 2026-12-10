import LessonLayout from "../../_components/LessonLayout";
import { lesson03 } from "../../_lessons/lesson03";
import PhanBietTuVung from "./PhanBietTuVung";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 03 - Phân biệt từ" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson03} hideHeader>
      <PhanBietTuVung />
    </LessonLayout>
  );
}
