import LessonLayout from "../../LessonLayout";
import { donnguyen04 } from "../../lessons/donnguyen04";
import Dn04Bai01 from "./Lesson1";

export default function Page() {
  return (
    <LessonLayout lesson={donnguyen04}>
      <div className="px-5">
        <Dn04Bai01 />
      </div>
    </LessonLayout>
  );
}
