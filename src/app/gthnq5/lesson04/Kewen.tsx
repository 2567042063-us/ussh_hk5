"use client";

import { useState } from "react";

type TitleProps = {
  ordinal: string;
  titleZh: string;
  titlePy: string;
  titleVi: string;
};
type KewenProps = {
  audio: string;
  paragraphs?: Para_gthnq5[]; // Thêm dấu ? cho an toàn
  id?: string;
  title?: TitleProps;
};

function Reveal({ s }: { s: Sentence_gthnq5 }) {
  return (
    <div className="border-l-2 border-stone-300 pl-3">
      <p className="text-sm leading-6 text-stone-500">{s.py}</p>
      <p className="text-[15px] leading-6 text-stone-800">{s.vi}</p>
    </div>
  );
}

export default function Kewen({
  audio,
  paragraphs = [],
  id = "kewen",
  title,
}: KewenProps) {
  const allIds = paragraphs.flatMap((paragraph, paragraphIndex) =>
    paragraph.s.map(
      (_, sentenceIndex) => `${id}-p${paragraphIndex}-${sentenceIndex}`,
    ),
  );

  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const allOpen = open.size === allIds.length;
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(allIds));

  const sentenceBtn = (key: string) =>
    `cursor-pointer rounded-sm text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
      open.has(key) ? "bg-stone-100" : "hover:bg-amber-50"
    }`;

  return (
    <div id={id} className="px-3 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-3">
      {/* Audio */}
      <div className="z-9 sticky top-0 mb-3 w-full bg-white/95 py-2 backdrop-blur dark:bg-slate-800/95">
        <audio controls preload="none" className="lesson-audio h-10 w-full">
          <source src={audio} type="audio/mpeg" />
          Trình duyệt của bạn không hỗ trợ phát âm thanh.
        </audio>
      </div>

      {/* Section title + nút Hiện/Ẩn tất cả */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-3 rounded-lg bg-stone-200 px-3 py-1.5">
          <span className="text-stone-600">一</span>
          <span className="rounded bg-stone-500 px-2 py-0.5 text-white">
            <span className="ztai__zh">课文</span>{" "}
            <span className="text-sm">Kèwén</span>{" "}
            <span className="text-sm">Text</span>
          </span>
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className="rounded border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {allOpen ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
        </button>
      </div>
      {title && (
        <div>
          <h2 className="mb-1 text-center font-serif text-2xl text-stone-900">
            {title.ordinal}
            <span className="ztai__zh">{title.titleZh}</span>
          </h2>
          <p className="mb-2 text-center text-sm text-stone-500">
            {title.titlePy} — {title.titleVi}
          </p>
        </div>
      )}

      {/* Text */}
      <article className="space-y-1">
        {paragraphs.map((para, i) => {
          const opened = para.s
            .map((s, j) => ({ s, key: `${id}-p${i}-${j}` }))
            .filter((x) => open.has(x.key));
          const isSign = para.kind === "sign";
          const base =
            "font-serif text-xl leading-10 text-stone-900 " +
            (para.kind ? "" : "indent-8");
          return (
            <section key={i} className="ztai__paragraph space-y-2">
              {isSign ? (
                <div className="text-right font-serif text-xl leading-10 text-stone-900">
                  {para.s.map((s, j) => {
                    const key = `${id}-p${i}-${j}`;
                    return (
                      <p key={key}>
                        <button
                          type="button"
                          onClick={() => toggle(key)}
                          aria-expanded={open.has(key)}
                          className={`ztai__zh ${sentenceBtn(key)}`}
                        >
                          {s.zh}
                        </button>
                      </p>
                    );
                  })}
                </div>
              ) : (
                <p className={base}>
                  {para.s.map((s, j) => {
                    const key = `${id}-p${i}-${j}`;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggle(key)}
                        aria-expanded={open.has(key)}
                        className={`ztai__zh block w-full text-left ${sentenceBtn(key)}`}
                      >
                        {s.zh}
                      </button>
                    );
                  })}
                </p>
              )}
              {opened.length > 0 && (
                <div className="space-y-3 pl-2">
                  {opened.map(({ s, key }) => (
                    <Reveal key={key} s={s} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </article>
    </div>
  );
}
