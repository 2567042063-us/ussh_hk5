import LessonLayout from "../../_components/LessonLayout";
import { lesson03 } from "../../_lessons/lesson03";
import BaiKhoaPhu from "./BaiKhoaPhu";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 03 - Bài khoá phụ" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson03} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
