import LessonLayout from "../../LessonLayout";
import { donnguyen04 } from "../../lessons/donnguyen04";
import Dn04Bai03 from "./Lesson3";

export default function Page() {
  return (
    <LessonLayout lesson={donnguyen04}>
      <div className="px-5">
        <Dn04Bai03 />
      </div>
    </LessonLayout>
  );
}
