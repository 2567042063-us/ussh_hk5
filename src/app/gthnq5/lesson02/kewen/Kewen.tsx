import KewenLesson from "../../_components/KewenLesson";
import { paragraphs, questions } from "../../_data/lesson02/kewen";

export default function Lesson2Kewen() {
  return (
    <KewenLesson
      lessonId="gthnq5bai2kewen"
      audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/02_kewen.mp3"
      paragraphs={paragraphs}
      questions={questions}
    />
  );
}
