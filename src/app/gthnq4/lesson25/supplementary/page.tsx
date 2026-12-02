import LessonLayout from "../../LessonLayout";
import { lesson25 } from "../../lessons/lesson25";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson25} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
