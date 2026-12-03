// app/bai-tap-ba/page.tsx
import { Metadata } from "next";
import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import BaiTapBa from "./BaiTapCauChuBa";

export const metadata: Metadata = {
  title: "把",
  description: "câu chữ 把",
  alternates: {
    canonical: "/gthnq4/baitap/cauchuba",
  },
};

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <BaiTapBa />
      <div className="mt-4 flex justify-center">
        <Link
          href="https://docs.google.com/document/d/1B8rxzY-USIi7MN1e3Z9xhRzFUYettqW5wMRmPO8aC2k/edit?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Câu chữ 把
        </Link>
      </div>
    </LessonLayout>
  );
}
