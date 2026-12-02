import LessonLayout from "../../LessonLayout";
import { lesson24 } from "../../lessons/lesson24";
import Kewen from "./BaiKhoaChinh2";

export default function Page() {
  return (
    <LessonLayout lesson={lesson24}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
