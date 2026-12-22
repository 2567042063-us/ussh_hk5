import LessonLayout from "../../LessonLayout";
import { donnguyen05 } from "../../lessons/donnguyen05";
import Dn05Bai01 from "./Lesson1";

export default function Page() {
  return (
    <LessonLayout lesson={donnguyen05}>
      <div className="px-5">
        <Dn05Bai01 />
      </div>
    </LessonLayout>
  );
}
