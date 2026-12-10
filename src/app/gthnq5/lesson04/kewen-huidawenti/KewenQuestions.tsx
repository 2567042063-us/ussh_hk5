"use client";

import { useState } from "react";

import { bai4Questions } from "../../_data/lesson04/kewen";

function Reveal({ s }: { s: Sentence_gthnq5 }) {
  return (
    <div className="border-l-2 border-stone-300 pl-3">
      <p className="text-sm leading-6 text-stone-500">{s.py}</p>
      <p className="text-[15px] leading-6 text-stone-800">{s.vi}</p>
    </div>
  );
}

export default function Lesson2Kewen() {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const sentenceBtn = (id: string) =>
    `cursor-pointer rounded-sm text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
      open.has(id) ? "bg-stone-100" : "hover:bg-amber-50"
    }`;

  return (
    <main
      id="gthnq5bai2kewen"
      className="px-3 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-3"
    >
      {/* Questions */}
      <section>
        <h2 className="mb-4 text-stone-800">
          <span className="ztai__zh font-semibold">回答课文问题</span>{" "}
          <span className="text-sm">
            Answer the questions according to the text
          </span>
        </h2>
        <ol className="space-y-4">
          {bai4Questions.map((q, i) => {
            const id = `q${i}`;
            return (
              <li key={id} className="space-y-2 pl-4">
                <div className="flex gap-2">
                  <span className="ztai__zh font-serif text-lg text-stone-900">
                    （{i + 1}）
                  </span>
                  <button
                    type="button"
                    onClick={() => toggle(id)}
                    aria-expanded={open.has(id)}
                    className={`ztai__zh font-serif text-lg leading-8 text-stone-900 ${sentenceBtn(id)}`}
                  >
                    {q.zh}
                  </button>
                </div>
                {open.has(id) && (
                  <div className="pl-12">
                    <Reveal s={q} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
