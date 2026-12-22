import LessonLayout from "../../LessonLayout";
import { donnguyen05 } from "../../lessons/donnguyen05";
import Dn05Bai03 from "./Lesson3";

export default function Page() {
  return (
    <LessonLayout lesson={donnguyen05}>
      <div className="px-5">
        <Dn05Bai03 />
      </div>
    </LessonLayout>
  );
}
