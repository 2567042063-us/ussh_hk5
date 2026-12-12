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
        lessonId="gthnq5bai5kewen"
        audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/05_kewen.mp3"
        paragraphs={paragraphs}
        questions={questions}
      />
    </LessonLayout>
  );
}
