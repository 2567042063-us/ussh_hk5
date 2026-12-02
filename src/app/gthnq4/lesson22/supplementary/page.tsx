import LessonLayout from "../../LessonLayout";
import { lesson22 } from "../../lessons/lesson22";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson22} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
