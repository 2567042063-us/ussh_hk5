import LessonLayout from "../../LessonLayout";
import { lesson21 } from "../../lessons/lesson21";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson21} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
