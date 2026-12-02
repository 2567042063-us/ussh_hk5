import LessonLayout from "../../LessonLayout";
import { lesson23 } from "../../lessons/lesson23";
import Kewen from "./BaiKhoaChinh1";

export default function Page() {
  return (
    <LessonLayout lesson={lesson23}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
