import LessonLayout from "../../LessonLayout";
import { lesson22 } from "../../lessons/lesson22";
import Kewen from "./BaiKhoaChinh1";

export default function Page() {
  return (
    <LessonLayout lesson={lesson22}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
