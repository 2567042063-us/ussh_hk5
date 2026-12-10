"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { baNotes, type BaNote } from "../BaNotes";
import { paragraphs, type Sentence } from "../Kewen";

const BA = "把";

const allIds = paragraphs.paragraphs.flatMap((paragraph, paragraphIndex) =>
  paragraph.map((_, sentenceIndex) => `p${paragraphIndex}-${sentenceIndex}`),
);

const hasBa = (zh: string) => zh.includes(BA);

const baCount = paragraphs.paragraphs
  .flat()
  .filter((sentence) => hasBa(sentence.zh)).length;

type BaSelection = { id: string; k: number } | null;

/** Câu tiếng Trung. Khi bật tô, mỗi chữ 把 là một nút riêng để xem giải thích. */
function ZhSentence({
  id,
  zh,
  isOpen,
  showBa,
  selectedK,
  onToggle,
  onPickBa,
}: {
  id: string;
  zh: string;
  isOpen: boolean;
  showBa: boolean;
  selectedK: number | null;
  onToggle: () => void;
  onPickBa: (k: number) => void;
}) {
  const segmentClass =
    "cursor-pointer rounded-sm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500";
  const parts = zh.split(BA);

  if (!showBa || parts.length === 1) {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={segmentClass}
      >
        {zh}
      </button>
    );
  }

  return (
    <>
      {parts.map((part, i) => (
        <span key={`${id}-${i}`}>
          {part && (
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isOpen}
              className={segmentClass}
            >
              {part}
            </button>
          )}
          {i < parts.length - 1 && (
            <button
              type="button"
              onClick={() => onPickBa(i)}
              aria-pressed={selectedK === i}
              title="Bấm để xem vai trò của chữ 把"
              className={`cursor-pointer rounded-sm font-bold text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 ${
                selectedK === i
                  ? "bg-yellow-300 ring-1 ring-yellow-300"
                  : "hover:bg-yellow-300"
              }`}
            >
              {BA}
            </button>
          )}
        </span>
      ))}
    </>
  );
}

function BaPanel({
  note,
  k,
  total,
  onClose,
}: {
  note: BaNote | undefined;
  k: number;
  total: number;
  onClose: () => void;
}) {
  return (
    <div className="space-y-3 rounded-md border border-sky-200 bg-sky-50/60 p-4 text-[15px] leading-6 text-stone-800">
      <div className="flex items-start justify-between gap-3">
        <p className="font-semibold text-stone-900">
          Chữ <span className="text-rose-600">{BA}</span>
          {total > 1 && ` thứ ${k + 1} trong câu`}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded bg-white px-2 py-0.5 text-sm text-sky-600 hover:text-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <X strokeWidth={2} />
        </button>
      </div>

      {!note ? (
        <p className="text-stone-500">Chưa có ghi chú cho chữ 把 này.</p>
      ) : (
        <>
          <p className="ztai__zh text-xl text-stone-900">{note.structure}</p>
          <div>
            <p className="font-semibold text-stone-700">Vai trò</p>
            <p>{note.role}</p>
          </div>
          <div>
            <p className="font-semibold text-stone-700">Vì sao dùng 把</p>
            <p>{note.why}</p>
          </div>
          <div>
            <p className="font-semibold text-stone-700">
              Không dùng 把 thì sao?
            </p>
            <div className="mt-1 space-y-2">
              {note.alts.map((alt) => (
                <div key={alt.zh} className="border-l-2 border-stone-300 pl-3">
                  <p className="ztai__zh text-lg text-stone-900">{alt.zh}</p>
                  <p className="text-sm text-stone-500">{alt.py}</p>
                  <p>{alt.vi}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-stone-600">{note.altNote}</p>
          </div>
        </>
      )}
    </div>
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

export default function Page() {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [showBa, setShowBa] = useState(true);
  const [baSel, setBaSel] = useState<BaSelection>(null);
  const allOpen = open.size === allIds.length;

  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const pickBa = (id: string, k: number) =>
    setBaSel((cur) => (cur && cur.id === id && cur.k === k ? null : { id, k }));

  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(allIds));

  const sentenceClass = (id: string, zh: string) => {
    const marked = showBa && hasBa(zh);
    const isOpen = open.has(id);
    const bg = marked
      ? isOpen
        ? "bg-yellow-200"
        : "bg-yellow-100 hover:bg-yellow-100"
      : isOpen
        ? "bg-stone-100"
        : "hover:bg-amber-50";
    return `ztai__zh text-2xl rounded-sm transition-colors ${bg}`;
  };

  return (
    <>
      <main className="px-6 pb-5">
        <div className="z-9 sticky top-0 mb-3 w-full bg-white/95 py-2 backdrop-blur dark:bg-slate-800/95">
          <audio controls preload="none" className="lesson-audio h-10 w-full">
            <source
              src="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/17-kewen1.mp3"
              type="audio/mpeg"
            />
            Trình duyệt của bạn không hỗ trợ phát âm thanh.
          </audio>
        </div>
        <div className="mb-2 flex items-center justify-between">
          <div className="inline-flex items-center gap-3 rounded-lg bg-stone-200 px-3 py-1.5">
            <span className="text-stone-600">一</span>
            <span className="rounded bg-stone-500 px-2 py-0.5 text-white">
              课文 <span className="text-sm">Kèwén</span>{" "}
              <span className="text-sm">Text</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowBa((v) => !v);
                setBaSel(null);
              }}
              aria-pressed={showBa}
              className={`rounded border px-3 py-1 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                showBa
                  ? "border-yellow-400 bg-yellow-100 text-stone-800"
                  : "border-stone-300 text-stone-700 hover:bg-stone-100"
              }`}
            >
              {showBa ? "Tắt tô" : "Tô"} {BA}
            </button>
            <button
              type="button"
              onClick={toggleAll}
              className="rounded border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {allOpen ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
            </button>
          </div>
        </div>
        <p className="mb-6 text-sm text-stone-500">
          Bấm vào từng câu để xem pinyin và nghĩa tiếng Việt.
          {showBa && (
            <>
              {" "}
              Có <b>{baCount}</b> câu dùng chữ{" "}
              <b className="text-rose-600">{BA}</b> (tô vàng). Bấm vào chữ 把
              màu đỏ để xem giải thích.
            </>
          )}
        </p>

        <article className="space-y-6">
          <h2 className="ztai__zh mb-1 text-center font-serif text-3xl text-stone-900">
            {paragraphs.title.zh}
          </h2>
          <p className="mb-5 text-center text-sm text-stone-500">
            {paragraphs.title.py} — {paragraphs.title.vi}
          </p>

          {paragraphs.paragraphs.map((paragraph, paragraphIndex) => {
            const opened = paragraph
              .map((sentence, sentenceIndex) => ({
                sentence,
                id: `p${paragraphIndex}-${sentenceIndex}`,
              }))
              .filter(({ id }) => open.has(id));

            return (
              <section key={paragraphIndex} className="space-y-2">
                <p className="indent-8 font-serif text-xl leading-10 text-stone-900">
                  {paragraph.map((sentence, sentenceIndex) => {
                    const id = `p${paragraphIndex}-${sentenceIndex}`;

                    return (
                      <span key={id} className={sentenceClass(id, sentence.zh)}>
                        <ZhSentence
                          id={id}
                          zh={sentence.zh}
                          isOpen={open.has(id)}
                          showBa={showBa}
                          selectedK={baSel?.id === id ? baSel.k : null}
                          onToggle={() => toggle(id)}
                          onPickBa={(k) => pickBa(id, k)}
                        />
                      </span>
                    );
                  })}
                </p>
                {showBa &&
                  baSel &&
                  baSel.id.startsWith(`p${paragraphIndex}-`) && (
                    <BaPanel
                      note={baNotes[baSel.id]?.[baSel.k]}
                      k={baSel.k}
                      total={baNotes[baSel.id]?.length ?? 1}
                      onClose={() => setBaSel(null)}
                    />
                  )}
                {opened.length > 0 && (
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
      </main>
    </>
  );
}
