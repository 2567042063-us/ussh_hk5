import LessonLayout from "../../LessonLayout";
import { lesson05 } from "../../lessons/lesson05";

// import BaiKhoaPhu from "./BaiKhoaPhu";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 05 - Bài khoá phụ" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson05} hideHeader>
      {/* <BaiKhoaPhu /> */}
      trống
    </LessonLayout>
  );
}
