import LessonLayout from "../../LessonLayout";
import { demauhks5 } from "../../lessons/demauhks5";
import HskReading from "./HskReading";

export default function Page() {
  return (
    <LessonLayout lesson={demauhks5}>
      <HskReading />
    </LessonLayout>
  );
}
