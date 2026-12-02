import LessonLayout from "../../LessonLayout";
import { lesson20 } from "../../lessons/lesson20";
import Kewen from "./BaiKhoaChinh1";

export default function Page() {
  return (
    <LessonLayout lesson={lesson20}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
