import LessonLayout from "../../LessonLayout";
import { donnguyen05 } from "../../lessons/donnguyen05";
import Dn05Bai02 from "./Lesson2";

export default function Page() {
  return (
    <LessonLayout lesson={donnguyen05}>
      <div className="px-5">
        <Dn05Bai02 />
      </div>
    </LessonLayout>
  );
}
