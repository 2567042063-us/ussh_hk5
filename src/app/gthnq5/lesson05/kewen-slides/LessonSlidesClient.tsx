"use client";

import dynamic from "next/dynamic";

const ChineseLessonSlides = dynamic(() => import("./LessonSlides"), {
  ssr: false,
  loading: () => (
    <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
      Đang tải slide...
    </div>
  ),
});

export default function LessonSlidesClient() {
  return <ChineseLessonSlides />;
}
