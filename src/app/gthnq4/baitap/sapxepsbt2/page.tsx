import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import BaiTapSapXepCauSBT02 from "./BaiTapSapXepCauSBT02";

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <BaiTapSapXepCauSBT02 />
    </LessonLayout>
  );
}
