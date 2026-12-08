"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export interface KewenLessonTitle {
  ordinal: string;
  titleZh: string;
  titlePy: string;
  titleVi: string;
}

export interface KewenLessonProps {
  lessonNumber?: number;
  audio?: string;
  paragraphs?: (Sentence_gthnq5[] | Para_gthnq5)[];
  questions?: Sentence_gthnq5[];
  id?: string;
  title?: KewenLessonTitle;
  children?: ReactNode;
}

function getSentences(
  paragraph: Sentence_gthnq5[] | Para_gthnq5,
): Sentence_gthnq5[] {
  return Array.isArray(paragraph) ? paragraph : paragraph.s;
}

function Reveal({ sentence }: { sentence: Sentence_gthnq5 }) {
  return (
    <div className="border-l-2 border-stone-300 pl-3">
      <p className="text-sm leading-6 text-stone-500">{sentence.py}</p>
      <p className="text-base leading-6 text-stone-800">{sentence.vi}</p>
    </div>
  );
}

export default function KewenLesson({
  lessonNumber,
  audio,
  paragraphs = [],
  questions = [],
  id,
  title,
  children,
}: KewenLessonProps) {
  const lessonId = id ?? (lessonNumber ? `gthnq5bai${lessonNumber}kewen` : "kewen");
  const audioSource =
    audio ??
    (lessonNumber !== undefined
      ? `https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/${String(lessonNumber).padStart(2, "0")}_kewen.mp3`
      : undefined);

  if (!audioSource) {
    throw new Error("KewenLesson requires an audio URL or lesson number.");
  }

  const paragraphId = (paragraphIndex: number, sentenceIndex: number) =>
    `${lessonId}-p${paragraphIndex}-${sentenceIndex}`;
  const questionId = (index: number) => `${lessonId}-q${index}`;
  const allIds = [
    ...paragraphs.flatMap((paragraph, paragraphIndex) =>
      getSentences(paragraph).map(
        (_, sentenceIndex) => paragraphId(paragraphIndex, sentenceIndex),
      ),
    ),
    ...questions.map((_, index) => questionId(index)),
  ];
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const allOpen = open.size === allIds.length;
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(allIds));
  const sentenceButtonClass = (id: string) =>
    `cursor-pointer rounded-sm text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
      open.has(id) ? "bg-stone-100" : "hover:bg-amber-50"
    }`;

  return (
    <main
      id={lessonId}
      className="px-3 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-3"
    >
      <div className="z-9 sticky top-0 mb-3 w-full bg-white/95 py-2 backdrop-blur dark:bg-slate-800/95">
        <audio controls preload="none" className="lesson-audio h-10 w-full">
          <source src={audioSource} type="audio/mpeg" />
          Trình duyệt của bạn không hỗ trợ phát âm thanh.
        </audio>
      </div>

      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-3 rounded-lg bg-stone-200 px-3 py-1.5">
          <span className="ztai__zh text-stone-600">一</span>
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

      <article className="space-y-1">
        {paragraphs.map((paragraph, paragraphIndex) => {
          const sentences = getSentences(paragraph);
          const kind = Array.isArray(paragraph) ? undefined : paragraph.kind;
          const isSign = kind === "sign";
          const isSimpleParagraph = Array.isArray(paragraph);
          const opened = sentences
            .map((sentence, sentenceIndex) => ({
              sentence,
              id: paragraphId(paragraphIndex, sentenceIndex),
            }))
            .filter(({ id }) => open.has(id));
          const base =
            "font-serif text-xl leading-10 text-stone-900 " +
            (kind ? "" : "indent-8");

          return (
            <section
              key={paragraphIndex}
              className="ztai__paragraph space-y-2"
            >
              {isSign ? (
                <div className="text-right font-serif text-xl leading-10 text-stone-900">
                  {sentences.map((sentence, sentenceIndex) => {
                    const id = paragraphId(paragraphIndex, sentenceIndex);
                    return (
                      <p key={id}>
                        <button
                          type="button"
                          onClick={() => toggle(id)}
                          aria-expanded={open.has(id)}
                          className={`ztai__zh ${sentenceButtonClass(id)}`}
                        >
                          {sentence.zh}
                        </button>
                      </p>
                    );
                  })}
                </div>
              ) : isSimpleParagraph ? (
                sentences.map((sentence, sentenceIndex) => {
                  const id = paragraphId(paragraphIndex, sentenceIndex);
                  return (
                    <div key={id} className="space-y-2">
                      <button
                        type="button"
                        onClick={() => toggle(id)}
                        aria-expanded={open.has(id)}
                        className={`ztai__zh block w-full text-left font-serif text-xl leading-10 text-stone-900 ${sentenceButtonClass(id)}`}
                      >
                        {sentence.zh}
                      </button>
                      {open.has(id) && (
                        <div className="pl-2">
                          <Reveal sentence={sentence} />
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <p className={base}>
                  {sentences.map((sentence, sentenceIndex) => {
                    const id = paragraphId(paragraphIndex, sentenceIndex);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => toggle(id)}
                        aria-expanded={open.has(id)}
                        className={`ztai__zh block w-full text-left ${sentenceButtonClass(id)}`}
                      >
                        {sentence.zh}
                      </button>
                    );
                  })}
                </p>
              )}
              {!isSimpleParagraph && opened.length > 0 && (
                <div className="space-y-3 pl-2">
                  {opened.map(({ sentence, id }) => (
                    <Reveal key={id} sentence={sentence} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </article>

      {questions.length > 0 && (
        <section className="mt-10 border-t border-stone-300 pt-6">
          <h2 className="mb-4 text-stone-800">
            <span className="ztai__zh">回答课文问题</span>{" "}
            <span className="text-sm">
              Answer the questions according to the text
            </span>
          </h2>
          <ol className="space-y-4">
            {questions.map((question, index) => {
              const id = questionId(index);
              return (
                <li key={id} className="space-y-2 pl-4">
                  <div className="flex gap-2">
                    <span className="ztai__zh font-serif text-lg text-stone-900">
                      （{index + 1}）
                    </span>
                    <button
                      type="button"
                      onClick={() => toggle(id)}
                      aria-expanded={open.has(id)}
                      className={`ztai__zh font-serif text-lg leading-8 text-stone-900 ${sentenceButtonClass(id)}`}
                    >
                      {question.zh}
                    </button>
                  </div>
                  {open.has(id) && (
                    <div className="pl-12">
                      <Reveal sentence={question} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {children}
    </main>
  );
}
