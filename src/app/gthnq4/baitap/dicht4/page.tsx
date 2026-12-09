import { Metadata } from "next";
import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import InterrogativeTranslation from "./InterrogativeTranslation";

export const metadata: Metadata = {
  title: "dịch t4",
  description: "dịch thứ 4",
  alternates: {
    canonical: "/gthnq4/baitap/dicht4",
  },
};

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <InterrogativeTranslation />
      <div className="mt-4 flex justify-center">
        <Link
          href="file-dang-lam"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Đối chiếu với file đáp án gốc PDF
        </Link>
      </div>
    </LessonLayout>
  );
}
