import LessonLayout from "../../LessonLayout";
import { lesson16 } from "../../lessons/lesson16";
import Kewen from "./BaiKhoaChinh1";
import GrammarExplanation from "./GrammarExplanation";

export default function Page() {
  return (
    <LessonLayout lesson={lesson16}>
      <Kewen />
      <GrammarExplanation />
    </LessonLayout>
  );
}
