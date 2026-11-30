import LessonLayout from "../../LessonLayout";
import { lesson02 } from "../../lessons/lesson02";
import PhanBietTuVung from "./PhanBietTuVung";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 02 - Phân biệt từ" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson02} hideHeader>
      <PhanBietTuVung />
    </LessonLayout>
  );
}
