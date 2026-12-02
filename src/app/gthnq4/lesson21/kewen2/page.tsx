import LessonLayout from "../../LessonLayout";
import { lesson21 } from "../../lessons/lesson21";
import Kewen from "./BaiKhoaChinh2";

export default function Page() {
  return (
    <LessonLayout lesson={lesson21}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
