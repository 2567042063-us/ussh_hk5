import KewenLesson from "../../components/KewenLesson";
import { paragraphs, questions } from "./data";

export default function Lesson5Kewen() {
  return (
    <KewenLesson
      lessonNumber={5}
      paragraphs={paragraphs}
      questions={questions}
    />
  );
}
