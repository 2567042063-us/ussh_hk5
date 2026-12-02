import LessonLayout from "../../LessonLayout";
import { lesson24 } from "../../lessons/lesson24";
import BaiKhoaPhu from "./BaiKhoaPhu";

export default function Page() {
  return (
    <LessonLayout lesson={lesson24} hideHeader>
      <BaiKhoaPhu />
    </LessonLayout>
  );
}
