import LessonLayout from "../../_components/LessonLayout";
import { lesson07 } from "../../_lessons/lesson07";

// import Lesson6Quiz from "./Lesson7_Quiz_Bai3-7";

export function generateMetadata() {
  return { title: "GTHN q6 - Bài 07 - 练习" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07} hideHeader>
      {/* <Lesson6Quiz /> */}trống
    </LessonLayout>
  );
}
