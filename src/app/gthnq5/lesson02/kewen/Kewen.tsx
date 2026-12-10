import KewenLesson from "../../_components/KewenLesson";
import { paragraphs, questions } from "../../_data/lesson02/kewen";

export default function Lesson2Kewen() {
  return (
    <KewenLesson
      lessonNumber={2}
      paragraphs={paragraphs}
      questions={questions}
    />
  );
}
