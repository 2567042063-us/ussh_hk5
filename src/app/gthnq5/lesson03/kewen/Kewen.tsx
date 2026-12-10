import KewenLesson from "../../_components/KewenLesson";
import { paragraphs, questions } from "../../_data/lesson03/kewen";

export default function Lesson3Kewen() {
  return (
    <KewenLesson
      lessonNumber={3}
      paragraphs={paragraphs}
      questions={questions}
    />
  );
}
