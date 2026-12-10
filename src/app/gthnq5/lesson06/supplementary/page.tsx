import LessonLayout from "../../_components/LessonLayout";
import { lesson06 } from "../../_lessons/lesson06";

// import BaiKhoaPhu from "./BaiKhoaPhu";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - Bài khoá phụ" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06} hideHeader>
      {/* <BaiKhoaPhu /> */} trống
    </LessonLayout>
  );
}
