import LessonLayout from "../../LessonLayout";
import { hanyuyuedujiaocheng } from "../../lessons/hanyu-yuedu-jiaocheng";
import Lesson11 from "./Lesson11";

export default function Page() {
  return (
    <LessonLayout lesson={hanyuyuedujiaocheng}>
      <div className="px-5">
        <Lesson11 />
      </div>
    </LessonLayout>
  );
}
