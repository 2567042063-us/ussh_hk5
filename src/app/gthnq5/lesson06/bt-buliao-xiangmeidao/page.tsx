import LessonLayout from "../../_components/LessonLayout";
import { lesson06 } from "../../_lessons/lesson06";
import BuliaoJingran from "./BuliaoJingran";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - 课文" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06} hideHeader>
      <BuliaoJingran />
    </LessonLayout>
  );
}
