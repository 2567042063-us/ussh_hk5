import LessonLayout from "../../LessonLayout";
import { lesson20 } from "../../lessons/lesson20";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson20} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
