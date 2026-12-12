"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  formatCueTime,
  type SubTextItem,
} from "@shared/components/audiosub/audioSubAlign";
import {
  AudioSubPlayer,
  useAudioSubSync,
} from "@shared/components/audiosub/AudioSubPlayer";

export interface KewenLessonTitle {
  ordinal: string;
  titleZh: string;
  titlePy: string;
  titleVi: string;
}

export interface KewenLessonProps {
  lessonId: string;
  audioSource: string;
  paragraphs?: (Sentence_gthnq5[] | Para_gthnq5)[];
  questions?: Sentence_gthnq5[];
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
  lessonId,
  audioSource,
  paragraphs = [],
  questions = [],
  title,
  children,
}: KewenLessonProps) {
  const paragraphId = useCallback(
    (paragraphIndex: number, sentenceIndex: number) =>
      `${lessonId}-p${paragraphIndex}-${sentenceIndex}`,
    [lessonId],
  );
  const questionId = useCallback(
    (index: number) => `${lessonId}-q${index}`,
    [lessonId],
  );

  const subItems = useMemo<SubTextItem[]>(
    () =>
      paragraphs.flatMap((paragraph, paragraphIndex) =>
        getSentences(paragraph).map((sentence, sentenceIndex) => ({
          id: paragraphId(paragraphIndex, sentenceIndex),
          zh: sentence.zh,
          py: sentence.py,
          vi: sentence.vi,
        })),
      ),
    [paragraphs, paragraphId],
  );

  const allIds = useMemo(
    () => [
      ...subItems.map((item) => item.id),
      ...questions.map((_, index) => questionId(index)),
    ],
    [subItems, questions, questionId],
  );

  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const allOpen = open.size === allIds.length && allIds.length > 0;
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(allIds));

  const sync = useAudioSubSync({ audioSource, items: subItems });
  const rowRefs = useRef<Map<string, HTMLElement>>(new Map());

  useEffect(() => {
    if (
      !sync.subEnabled ||
      !sync.autoScrollSub ||
      !sync.isPlaying ||
      !sync.activeCue
    ) {
      return;
    }
    const el = rowRefs.current.get(sync.activeCue.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [sync.subEnabled, sync.autoScrollSub, sync.isPlaying, sync.activeCue]);

  const sentenceButtonClass = (id: string) => {
    const isActiveSub = sync.subEnabled && sync.activeCue?.id === id;
    return `cursor-pointer rounded-sm text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
      isActiveSub
        ? "bg-amber-100/80 ring-1 ring-amber-300"
        : open.has(id)
          ? "bg-stone-100"
          : "hover:bg-amber-50"
    }`;
  };

  const renderSeekButton = (id: string) => {
    if (!sync.subEnabled) return null;
    const cue = sync.cueById.get(id);
    if (!cue) return null;
    const isActive = sync.activeCue?.id === id;
    return (
      <button
        type="button"
        onClick={() => sync.seekToCue(cue)}
        title={`Phát câu từ ${formatCueTime(cue.start)}`}
        className={`mr-1.5 inline-flex items-center gap-1 rounded px-1.5 py-0.5 align-middle font-mono text-xs transition-colors ${
          isActive
            ? "bg-amber-200 text-stone-900"
            : "bg-stone-100 text-stone-500 hover:bg-stone-200 hover:text-stone-800"
        }`}
      >
        <span>▶</span>
        <span>{formatCueTime(cue.start)}</span>
      </button>
    );
  };

  return (
    <main id={lessonId} className="px-3 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-3">
      <AudioSubPlayer audioSource={audioSource} sync={sync} />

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
            "text-2xl leading-10 text-stone-900 " + (kind ? "" : "indent-8");

          return (
            <section key={paragraphIndex} className="ztai__paragraph space-y-2">
              {isSign ? (
                <div className="text-right text-2xl leading-10 text-stone-900">
                  {sentences.map((sentence, sentenceIndex) => {
                    const id = paragraphId(paragraphIndex, sentenceIndex);
                    return (
                      <p
                        key={id}
                        ref={(el) => {
                          if (el) rowRefs.current.set(id, el);
                          else rowRefs.current.delete(id);
                        }}
                      >
                        {renderSeekButton(id)}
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
                    <div
                      key={id}
                      ref={(el) => {
                        if (el) rowRefs.current.set(id, el);
                        else rowRefs.current.delete(id);
                      }}
                      className="space-y-2"
                    >
                      <div className="flex items-baseline gap-1">
                        {renderSeekButton(id)}
                        <button
                          type="button"
                          onClick={() => toggle(id)}
                          aria-expanded={open.has(id)}
                          className={`ztai__zh block w-full text-left text-2xl leading-10 text-stone-900 ${sentenceButtonClass(id)}`}
                        >
                          {sentence.zh}
                        </button>
                      </div>
                      {open.has(id) && (
                        <div className="pl-2">
                          <Reveal sentence={sentence} />
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className={base}>
                  {sentences.map((sentence, sentenceIndex) => {
                    const id = paragraphId(paragraphIndex, sentenceIndex);
                    return (
                      <div
                        key={id}
                        ref={(el) => {
                          if (el) rowRefs.current.set(id, el);
                          else rowRefs.current.delete(id);
                        }}
                        className="flex items-baseline gap-1"
                      >
                        {renderSeekButton(id)}
                        <button
                          type="button"
                          onClick={() => toggle(id)}
                          aria-expanded={open.has(id)}
                          className={`ztai__zh block w-full text-left ${sentenceButtonClass(id)}`}
                        >
                          {sentence.zh}
                        </button>
                      </div>
                    );
                  })}
                </div>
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
