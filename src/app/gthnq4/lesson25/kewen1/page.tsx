import LessonLayout from "../../LessonLayout";
import { lesson25 } from "../../lessons/lesson25";
import Kewen from "./BaiKhoaChinh1";

export default function Page() {
  return (
    <LessonLayout lesson={lesson25}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
