import LessonLayout from "../../LessonLayout";
import { tuvung } from "../../lessons/tuvung";
import SynonymGame from "./SynonymGame";

export default function Page() {
  return (
    <LessonLayout lesson={tuvung}>
      <div className="px-5">
        <SynonymGame />
      </div>
    </LessonLayout>
  );
}
