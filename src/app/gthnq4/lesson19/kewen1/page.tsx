import LessonLayout from "../../LessonLayout";
import { lesson19 } from "../../lessons/lesson19";
import Kewen from "./BaiKhoaChinh1";

export default function Page() {
  return (
    <LessonLayout lesson={lesson19}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
