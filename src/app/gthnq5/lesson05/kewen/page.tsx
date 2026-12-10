import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { paragraphs, questions } from "../../_data/lesson05/kewen";
import { lesson05 } from "../../_lessons/lesson05";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 05 - 课文" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson05}>
      <KewenLesson
        lessonNumber={5}
        paragraphs={paragraphs}
        questions={questions}
      />
    </LessonLayout>
  );
}
