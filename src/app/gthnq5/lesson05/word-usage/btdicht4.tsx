import React, { useState } from "react";
import Link from "next/link";

import { EXERCISE_DATA } from "../../_data/lesson05/word-usage-btdicht4";

export default function TranslationExercises() {
  // Mặc định mở sẵn đáp án giống mẫu; đổi thành {} nếu muốn mặc định ẩn hết
  const [visibleAnswers, setVisibleAnswers] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      EXERCISE_DATA.forEach((section) => {
        section.items.forEach((item) => {
          initial[item.id] = true;
        });
      });
      return initial;
    },
  );

  const toggleAnswer = (id: string) => {
    setVisibleAnswers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="mx-auto p-4">
      {EXERCISE_DATA.map((section, idx) => (
        <div key={idx} className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-sky-800">
            {idx + 1}. {section.title}
          </h2>

          {section.items.map((item) => {
            const isOpen = !visibleAnswers[item.id];
            return (
              <div
                key={item.id}
                className="mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50"
              >
                <div className="text-stone-800">{item.question}</div>
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => toggleAnswer(item.id)}
                    className="ml-auto mt-2 text-sm text-sky-700 hover:underline"
                  >
                    {isOpen ? "Ẩn đáp án" : "Xem đáp án"}
                  </button>
                </div>
                {isOpen && (
                  <div className="mt-1">
                    <div className="ztai__zh text-2xl text-stone-800">
                      {item.answer}
                    </div>
                    <div className="text-sm text-stone-500">{item.pinyin}</div>
                    <div className="mt-2 rounded-lg bg-sky-50 p-2 text-sm text-sky-800">
                      {item.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}

      <Link
        href="https://drive.google.com/file/d/1ogN02QdObecxaQovpN1_g2s2woqCBJaE/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        Đối chiếu với file đáp án gốc PDF
      </Link>
    </div>
  );
}
