import LessonLayout from "../../LessonLayout";
import { lesson18 } from "../../lessons/lesson18";
import Kewen from "./BaiKhoaChinh1";

export default function Page() {
  return (
    <LessonLayout lesson={lesson18}>
      <Kewen />
      {/* <GrammarExplanation /> */}
    </LessonLayout>
  );
}
