import LessonLayout from "../../_components/LessonLayout";
import { lesson07 } from "../../_lessons/lesson07";
import BaiKhoaPhu from "./BaiKhoaPhu";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - Bài khoá phụ" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
