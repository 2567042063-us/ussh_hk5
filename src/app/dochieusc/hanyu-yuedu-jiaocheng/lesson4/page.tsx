import LessonLayout from "../../LessonLayout";
import { hanyuyuedujiaocheng } from "../../lessons/hanyu-yuedu-jiaocheng";
import Lesson04 from "./Lesson04";

export default function Page() {
  return (
    <LessonLayout lesson={hanyuyuedujiaocheng}>
      <div className="px-5">
        <Lesson04 />
      </div>
    </LessonLayout>
  );
}
