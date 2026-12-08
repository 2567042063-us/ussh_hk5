import YueduLesson from "../components/YueduLesson";
import { LESSON_TITLE_VI, PASSAGES } from "./data";

export default function Lesson01() {
  return <YueduLesson lessonTitleVi={LESSON_TITLE_VI} passages={PASSAGES} />;
}
