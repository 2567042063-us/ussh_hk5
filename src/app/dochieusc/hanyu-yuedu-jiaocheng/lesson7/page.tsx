import LessonLayout from "../../LessonLayout";
import { hanyuyuedujiaocheng } from "../../lessons/hanyu-yuedu-jiaocheng";
import Lesson07 from "./Lesson07";

export default function Page() {
  return (
    <LessonLayout lesson={hanyuyuedujiaocheng}>
      <div className="px-5">
        <Lesson07 />
      </div>
    </LessonLayout>
  );
}
