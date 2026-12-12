import KewenLesson from "../../_components/KewenLesson";
import { paragraphs, questions } from "../../_data/lesson03/kewen";

export default function Lesson3Kewen() {
  return (
    <KewenLesson
      lessonId="gthnq5bai3kewen"
      audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/03_kewen.mp3"
      paragraphs={paragraphs}
      questions={questions}
    />
  );
}
