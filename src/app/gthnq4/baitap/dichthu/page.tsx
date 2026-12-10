import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import DichThu from "./DichThu";

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <DichThu />
    </LessonLayout>
  );
}
