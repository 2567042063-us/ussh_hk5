import LessonLayout from "../../LessonLayout";
import { lesson20 } from "../../lessons/lesson20";
import Kewen from "./BaiKhoaChinh2";

export default function Page() {
  return (
    <LessonLayout lesson={lesson20}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
