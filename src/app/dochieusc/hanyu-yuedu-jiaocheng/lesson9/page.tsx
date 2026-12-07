import LessonLayout from "../../LessonLayout";
import { hanyuyuedujiaocheng } from "../../lessons/hanyu-yuedu-jiaocheng";
import Lesson09 from "./Lesson09";

export default function Page() {
  return (
    <LessonLayout lesson={hanyuyuedujiaocheng}>
      <div className="px-5">
        <Lesson09 />
      </div>
    </LessonLayout>
  );
}
