"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  formatCueTime,
  type SubTextItem,
} from "@shared/components/audiosub/audioSubAlign";
import {
  AudioSubPlayer,
  useAudioSubSync,
} from "@shared/components/audiosub/AudioSubPlayer";

type Sentence = { zh: string; py: string; vi: string };

type Dialogue = {
  title: Sentence;
  intro?: Sentence | null;
  turns: {
    speaker: { zh: string; vi: string };
    sentences: Sentence[];
  }[];
};

export default function KewenDialogueReader({
  lessonId,
  dialogue,
  audioSource,
  speakerColumnWidth = "4.5rem",
}: {
  lessonId: string;
  dialogue: Dialogue;
  audioSource: string;
  speakerColumnWidth?: "4.5rem" | "5rem";
}) {
  const { title, intro, turns } = dialogue;
  const hasIntro =
    !!intro && Boolean(intro.zh.trim() || intro.py.trim() || intro.vi.trim());

  const sentenceId = useCallback(
    (turnIndex: number, sentenceIndex: number) =>
      `${lessonId}-t${turnIndex}-${sentenceIndex}`,
    [lessonId],
  );
  const introId = `${lessonId}-intro`;

  const subItems = useMemo<SubTextItem[]>(
    () => [
      ...(hasIntro && intro
        ? [{ id: introId, zh: intro.zh, py: intro.py, vi: intro.vi }]
        : []),
      ...turns.flatMap((turn, turnIndex) =>
        turn.sentences.map((sentence, sentenceIndex) => ({
          id: sentenceId(turnIndex, sentenceIndex),
          zh: sentence.zh,
          py: sentence.py,
          vi: sentence.vi,
        })),
      ),
    ],
    [hasIntro, intro, introId, sentenceId, turns],
  );

  const allIds = useMemo(() => subItems.map(({ id }) => id), [subItems]);

  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const allOpen = allIds.length > 0 && open.size === allIds.length;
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
    rowRefs.current
      .get(sync.activeCue.id)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [sync.subEnabled, sync.autoScrollSub, sync.isPlaying, sync.activeCue]);

  const sentenceButtonClass = (id: string) => {
    const isActiveSub = sync.subEnabled && sync.activeCue?.id === id;
    return `ztai__zh cursor-pointer rounded-sm text-2xl text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 ${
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
        className={`inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 font-mono text-xs transition-colors ${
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

  const speakerColumnClass =
    speakerColumnWidth === "5rem"
      ? "grid-cols-[5rem_1fr]"
      : "grid-cols-[4.5rem_1fr]";

  return (
    <main id={lessonId} className="px-6 pb-5">
      <AudioSubPlayer audioSource={audioSource} sync={sync} />

      <div className="mb-2 flex items-center justify-between">
        <div className="inline-flex items-center gap-3 rounded-lg bg-stone-200 px-3 py-1.5">
          <span className="text-stone-600">一</span>
          <span className="rounded bg-stone-500 px-2 py-0.5 text-white">
            课文 <span className="text-sm">Kèwén</span>{" "}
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

      <p className="mb-6 text-sm text-stone-500">
        Bấm vào từng câu để xem pinyin và nghĩa tiếng Việt.
      </p>

      <h2 className="mb-1 text-center font-serif text-2xl text-stone-900">
        {title.zh}
      </h2>
      <p className="mb-5 text-center text-sm text-stone-500">
        {title.py} — {title.vi}
      </p>

      <article>
        {hasIntro && intro && (
          <section
            ref={(el) => {
              if (el) rowRefs.current.set(introId, el);
              else rowRefs.current.delete(introId);
            }}
            className="mb-4 space-y-2"
          >
            <div className={sync.subEnabled ? "flex items-baseline gap-2" : ""}>
              {renderSeekButton(introId)}
              <button
                type="button"
                onClick={() => toggle(introId)}
                aria-expanded={open.has(introId)}
                className={`${sentenceButtonClass(introId)} text-lg! text-stone-600`}
              >
                {intro.zh}
              </button>
            </div>
            {open.has(introId) && (
              <div className="pl-2">
                <Reveal sentence={intro} />
              </div>
            )}
          </section>
        )}

        <div>
          {turns.map((turn, turnIndex) => {
            const opened = turn.sentences
              .map((sentence, sentenceIndex) => ({
                sentence,
                id: sentenceId(turnIndex, sentenceIndex),
              }))
              .filter(({ id }) => open.has(id));

            return (
              <div
                key={turnIndex}
                className={`grid ${speakerColumnClass} gap-x-3 py-1`}
              >
                <div className="pt-1 text-stone-500">
                  <p className="font-serif text-base leading-6 text-stone-700">
                    {turn.speaker.zh}
                  </p>
                  <p className="text-xs">{turn.speaker.vi}</p>
                </div>

                <div className="space-y-1">
                  {sync.subEnabled ? (
                    <div className="space-y-1.5 font-serif text-xl leading-10 text-stone-900">
                      {turn.sentences.map((sentence, sentenceIndex) => {
                        const id = sentenceId(turnIndex, sentenceIndex);
                        return (
                          <div
                            key={id}
                            ref={(el) => {
                              if (el) rowRefs.current.set(id, el);
                              else rowRefs.current.delete(id);
                            }}
                            className="flex items-baseline gap-2"
                          >
                            {renderSeekButton(id)}
                            <button
                              type="button"
                              onClick={() => toggle(id)}
                              aria-expanded={open.has(id)}
                              className={sentenceButtonClass(id)}
                            >
                              {sentence.zh}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="font-serif text-xl leading-10 text-stone-900">
                      {turn.sentences.map((sentence, sentenceIndex) => {
                        const id = sentenceId(turnIndex, sentenceIndex);
                        return (
                          <span
                            key={id}
                            ref={(el) => {
                              if (el) rowRefs.current.set(id, el);
                              else rowRefs.current.delete(id);
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => toggle(id)}
                              aria-expanded={open.has(id)}
                              className={sentenceButtonClass(id)}
                            >
                              {sentence.zh}
                            </button>
                          </span>
                        );
                      })}
                    </p>
                  )}

                  {opened.length > 0 && (
                    <div className="space-y-3 pl-2">
                      {opened.map(({ sentence, id }) => (
                        <Reveal key={id} sentence={sentence} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </article>
    </main>
  );
}

function Reveal({ sentence }: { sentence: Sentence }) {
  return (
    <div className="border-l-2 border-stone-300 pl-3">
      <p className="text-sm leading-6 text-stone-500">{sentence.py}</p>
      <p className="text-[15px] leading-6 text-stone-800">{sentence.vi}</p>
    </div>
  );
}
