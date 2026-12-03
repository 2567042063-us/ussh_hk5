import { Metadata } from "next";
import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import BtabcdYouzaicaijiu from "./BtabcdYouzaicaijiu";

export const metadata: Metadata = {
  title: "了 - 着 - 过",
  description: "bài tập phân biệt 了 - 着 - 过",
};

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <div className="flex-1">
        <p className="mx-5 mb-3 text-sm text-slate-500">Bài tập 就 才 再 又</p>
        <BtabcdYouzaicaijiu />
        <div className="mt-4 flex justify-center">
          <Link
            href="https://drive.google.com/file/d/1k4Xf3YuD3vxBxCXUIjwRU4QW9TBbd6s5/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Đối chiếu với file đáp án gốc PDF
          </Link>
        </div>
        <div className="mt-4 flex justify-center">
          <Link
            href="https://tiffanysmandarin.com/index.php/2023/04/01/jiu-chi-zai-practice/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Ôn tập thêm với 就, 才, 再
          </Link>
        </div>
      </div>
    </LessonLayout>
  );
}
