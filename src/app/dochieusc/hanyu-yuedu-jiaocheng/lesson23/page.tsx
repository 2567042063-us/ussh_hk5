import LessonLayout from "../../LessonLayout";
import { hanyuyuedujiaocheng } from "../../lessons/hanyu-yuedu-jiaocheng";
import YueduLesson from "../components/YueduLesson";
import { LESSON_TITLE_VI, PASSAGES } from "./data";

export default function Page() {
  return (
    <LessonLayout lesson={hanyuyuedujiaocheng}>
      <div className="px-5">
        <YueduLesson lessonTitleVi={LESSON_TITLE_VI} passages={PASSAGES} />
      </div>
    </LessonLayout>
  );
}
