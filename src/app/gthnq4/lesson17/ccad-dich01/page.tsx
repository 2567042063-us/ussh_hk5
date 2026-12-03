import { Metadata } from "next";
import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import CCAdDich from "./CCAdDich";
import CCAdDichp3 from "./CCAdDichp3";

export const metadata: Metadata = {
  title: "第十七课翻译练习",
  description: "第十七课翻译练习",
};

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <div className="w-full min-w-0 flex-1">
        <div className="mx-auto w-full px-4 py-10">
          <CCAdDich />
          <CCAdDichp3 />
        </div>
        <div className="mt-4 flex justify-center">
          <Link
            href="https://drive.google.com/file/d/1Fv4EQyK1eCHJaMGD-YiL-QX5YSeUU5L6/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Đối chiếu với file đáp án gốc PDF
          </Link>
        </div>
      </div>
    </LessonLayout>
  );
}
