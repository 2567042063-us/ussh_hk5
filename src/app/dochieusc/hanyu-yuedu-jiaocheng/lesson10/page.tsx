import LessonLayout from "../../LessonLayout";
import { hanyuyuedujiaocheng } from "../../lessons/hanyu-yuedu-jiaocheng";
import Lesson10 from "./Lesson10";

export default function Page() {
  return (
    <LessonLayout lesson={hanyuyuedujiaocheng}>
      <div className="px-5">
        <Lesson10 />
      </div>
    </LessonLayout>
  );
}
