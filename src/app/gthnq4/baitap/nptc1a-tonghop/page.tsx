import { Metadata } from "next";
import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import BaiTapTabs from "./BaiTapTabs";

export const metadata: Metadata = {
  title: "nptc1a tổng hợp",
  description: "nptc1a tổng hợp",
};

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <div className="mx-auto px-4 pb-10">
        <BaiTapTabs />

        <Link
          href="https://drive.google.com/file/d/1XOy04sVlmXe8stn_cog089_7hs0ECi0q/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sky-700 hover:underline"
        >
          Đối chiếu với file đáp án gốc PDF
        </Link>
      </div>
    </LessonLayout>
  );
}
