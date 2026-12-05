import LessonLayout from "../../LessonLayout";
import { tuvung } from "../../lessons/tuvung";
import FamilyWords from "./FamilyWords";

export default function Page() {
  return (
    <LessonLayout lesson={tuvung}>
      <div className="px-5">
        <FamilyWords />
      </div>
    </LessonLayout>
  );
}
