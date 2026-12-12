import LessonLayout from "../../_components/LessonLayout";
import { lesson07 } from "../../_lessons/lesson07";
import VocabBai2 from "./Vocab";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - 生词" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
      <VocabBai2 />
    </LessonLayout>
  );
}
