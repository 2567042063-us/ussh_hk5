import LessonLayout from "../../_components/LessonLayout";
import { lesson07 } from "../../_lessons/lesson07.ts";
import Shouhuo from "./shouhuo";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 05 - 生词 __ 收获" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
      <Shouhuo />
    </LessonLayout>
  );
}
