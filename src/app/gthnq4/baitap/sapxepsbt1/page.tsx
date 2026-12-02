import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import BaiTapSapXepCauSBT01 from "./BaiTapSapXepCauSBT01";

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <BaiTapSapXepCauSBT01 />
    </LessonLayout>
  );
}
