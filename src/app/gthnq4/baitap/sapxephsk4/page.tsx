import { Metadata } from "next";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import SentenceOrdering from "./SentenceOrdering";

export const metadata: Metadata = {
  title: "sap xep cau",
  description: "sap xep cau",
};

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <div className="flex-1">
        <div className="mx-auto px-4 py-10">
          <SentenceOrdering />
        </div>
      </div>
    </LessonLayout>
  );
}
