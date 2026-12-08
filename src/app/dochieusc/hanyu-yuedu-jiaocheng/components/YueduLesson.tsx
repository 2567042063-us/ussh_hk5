"use client";

import { useState } from "react";
import { Eye } from "lucide-react";

import ToggleButton from "../../ToggleButton";
import type { YueduPassage } from "../../../../shared/types/yuedu-reading";

interface YueduLessonProps {
  lessonTitleVi: string;
  passages: YueduPassage[];
}

export default function YueduLesson({
  lessonTitleVi,
  passages,
}: YueduLessonProps) {
  const [activeId, setActiveId] = useState<string>(passages[0].id);
  const [showPinyin, setShowPinyin] = useState(false);
  const [showVi, setShowVi] = useState(false);

  const passage = passages.find((item) => item.id === activeId) ?? passages[0];

  return (
    <main className="min-h-screen px-4">
      <div className="mx-auto">
        <nav aria-label="Chọn bài đọc" className="mb-4 flex flex-wrap gap-2">
          {passages.map((item) => {
            const active = item.id === passage.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "true" : undefined}
                onClick={() => setActiveId(item.id)}
                className={
                  "rounded-lg border px-3 py-1.5 text-sm transition-colors " +
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 " +
                  (active
                    ? "border-stone-700 bg-stone-700 text-white"
                    : "border-stone-300 bg-white text-stone-600 hover:bg-stone-50")
                }
              >
                <span className="ztai__zh text-md">{item.kind}</span>
                <span className="ml-2 text-xs opacity-70">{item.titleVi}</span>
              </button>
            );
          })}
        </nav>

        <section>
          <header className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-200 pb-4">
            <h2 className="flex items-center text-2xl text-stone-700 sm:text-3xl">
              <span aria-hidden="true">📖 </span>
              <span className="ztai__zh ml-2 text-3xl">{passage.title}</span>
              <span className="ml-3 font-sans text-sm font-normal text-stone-500">
                {lessonTitleVi} · {passage.kind} · {passage.titleVi}
              </span>
            </h2>
            <div className="flex gap-3">
              <ToggleButton
                pressed={showPinyin}
                onClick={() => setShowPinyin((value) => !value)}
              >
                <span aria-hidden="true">
                  <Eye
                    strokeWidth={2.5}
                    className="inline h-4 w-4 text-gray-500"
                  />{" "}
                </span>
                Pinyin
              </ToggleButton>
              <ToggleButton
                pressed={showVi}
                onClick={() => setShowVi((value) => !value)}
              >
                <span aria-hidden="true">🇻🇳 </span>Tiếng Việt
              </ToggleButton>
            </div>
          </header>

          <div className="space-y-3">
            {passage.paragraphs.map((paragraph, paragraphIndex) => (
              <div key={paragraphIndex} className="space-y-3">
                {paragraph.map((sentence, sentenceIndex) => (
                  <div key={sentenceIndex}>
                    <p
                      lang="zh-CN"
                      className="ztai__zh text-2xl leading-relaxed text-stone-900 sm:text-2xl sm:leading-relaxed"
                    >
                      {sentence.zh}
                    </p>
                    {showPinyin && (
                      <p className="mt-1 text-base leading-snug text-stone-500">
                        {sentence.py}
                      </p>
                    )}
                    {showVi && (
                      <p className="mt-1 text-base leading-snug text-slate-600">
                        {sentence.vi}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
