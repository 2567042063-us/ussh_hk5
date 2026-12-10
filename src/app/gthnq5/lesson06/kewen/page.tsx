import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { paragraphs, questions } from "../../_data/lesson06/kewen";
import { lesson06 } from "../../_lessons/lesson06";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - 课文" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06}>
      <KewenLesson
        lessonNumber={6}
        paragraphs={paragraphs}
        questions={questions}
      />
    </LessonLayout>
  );
}
