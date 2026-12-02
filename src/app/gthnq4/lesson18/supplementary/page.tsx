import LessonLayout from "../../LessonLayout";
import { lesson18 } from "../../lessons/lesson18";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson18} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
