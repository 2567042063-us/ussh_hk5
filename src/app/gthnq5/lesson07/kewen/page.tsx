import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { paragraphs, questions } from "../../_data/lesson07/kewen";
import { lesson07 } from "../../_lessons/lesson07";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - 课文" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
      <KewenLesson
        lessonId="gthnq5bai6kewen"
        audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/07_kewen1.mp3"
        paragraphs={paragraphs}
        questions={questions}
      />
    </LessonLayout>
  );
}
