import LessonLayout from "../../LessonLayout";
import { lesson25 } from "../../lessons/lesson25";
import Kewen from "./BaiKhoaChinh2";

export default function Page() {
  return (
    <LessonLayout lesson={lesson25}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
