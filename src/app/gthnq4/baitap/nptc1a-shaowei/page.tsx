import { Metadata } from "next";
import Link from "next/link";
import { UndoDot } from "lucide-react";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import ShaoweiYoudianr from "./ShaoweiYoudianr";
import ShaoweiYoudianrYidianr from "./ShaoweiYoudianrYidianr";

export const metadata: Metadata = {
  title: "稍微 hoặc 有点儿",
  description: "Điền 稍微 hoặc 有点儿 vào chỗ trống",
};

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <div className="flex-1">
        <div className="mx-auto px-4">
          <p className="my-2 text-sm text-slate-500">
            Điền 稍微 hoặc 有点儿 vào chỗ trống
          </p>

          <ShaoweiYoudianr />
          <details>
            <summary className="cursor-pointer py-3 text-sky-700">
              So sánh <span className="ztai__zh text-2xl">稍微</span> 、
              <span className="ztai__zh text-2xl">有点儿</span> 、
              <span className="ztai__zh text-2xl">一点儿</span>
            </summary>
            <ShaoweiYoudianrYidianr />
          </details>
        </div>
      </div>
    </LessonLayout>
  );
}
