import LessonLayout from "../../LessonLayout";
import { lesson19 } from "../../lessons/lesson19";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson19} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
