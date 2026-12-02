import LessonLayout from "../../LessonLayout";
import { lesson23 } from "../../lessons/lesson23";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson23} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
