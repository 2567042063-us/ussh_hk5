import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import SentenceOrdering from "./SentenceOrdering";

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <div className="flex-1">
        <SentenceOrdering />
        <div className="mt-4 flex justify-center">
          <Link
            href="/hk5/dapan302_causapxepcau.pdf"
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
