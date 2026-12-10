import LessonLayout from "../../_components/LessonLayout";
import { lesson01 } from "../../_lessons/lesson01";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 01 - 注释" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson01}>
      <p className="py-6 text-slate-500">Đang làm tiếp...</p>
    </LessonLayout>
  );
}
