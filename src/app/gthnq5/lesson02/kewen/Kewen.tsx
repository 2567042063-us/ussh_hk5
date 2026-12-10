import KewenLesson from "../../_components/KewenLesson";
import { paragraphs, questions } from "./data";

export default function Lesson2Kewen() {
  return (
    <KewenLesson
      lessonNumber={2}
      paragraphs={paragraphs}
      questions={questions}
    />
  );
}
