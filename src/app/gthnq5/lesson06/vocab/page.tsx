import LessonLayout from "../../_components/LessonLayout";
import { lesson06 } from "../../_lessons/lesson06";
import VocabBai2 from "./Vocab";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - 生词" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06}>
      <VocabBai2 />
    </LessonLayout>
  );
}
