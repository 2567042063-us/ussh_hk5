"use client";

import type { CSSProperties, RefObject } from "react";
import { Deck, Slide } from "@revealjs/react";
import type { RevealApi } from "reveal.js";

import "reveal.js/reveal.css";

import {
  IdiomIllustration,
  MarkedText,
  StructuredMeaning,
  type ParsedIdiom,
} from "./IdiomParts";

export default function IdiomSlides({
  items,
  showPinyin,
  imageBaseUrl = "",
  deckRef,
  initialSlide = 0,
  onSlideIndexChange,
}: {
  items: ParsedIdiom[];
  showPinyin: boolean;
  imageBaseUrl?: string;
  deckRef?: RefObject<RevealApi | null>;
  initialSlide?: number;
  onSlideIndexChange?: (index: number) => void;
}) {
  const resolveImageUrl = (src?: string) => {
    if (!src) return undefined;
    if (/^https?:\/\//i.test(src)) return src;
    return `${imageBaseUrl}${src}`;
  };

  // Re-mount Deck khi danh sách lọc thay đổi để Reveal.js sync đúng số slide
  const deckKey = `${items.length}-${items[0]?.id ?? "empty"}-${items[items.length - 1]?.id ?? ""}`;

  return (
    <div className="space-y-2.5">
      <div className="mb-3 w-full shadow-lg shadow-slate-50">
        <div
          className="aspect-video w-full overflow-hidden"
          style={
            {
              "--r-link-color": "#0284c7",
              "--r-main-color": "#0f172a",
            } as CSSProperties
          }
        >
          <Deck
            key={deckKey}
            deckRef={deckRef}
            onReady={(deck) => {
              if (initialSlide > 0 && initialSlide < items.length) {
                deck.slide(initialSlide, 0, 0);
              }
            }}
            onSlideChange={(event) => {
              const ev = event as unknown as { indexh?: number };
              if (typeof ev.indexh === "number") {
                onSlideIndexChange?.(ev.indexh);
              }
            }}
            config={{
              embedded: true,
              keyboardCondition: "focused",
              width: 1280,
              height: 720,
              margin: 0.03,
              hash: false,
              controls: true,
              progress: true,
              slideNumber: "c/t",
              transition: "slide",
              center: true,
            }}
          >
            {items.map((item) => {
              const imgSrc = resolveImageUrl(item.image);
              const hasExamples = item.examples.length > 0;
              return (
                <Slide key={item.id} backgroundColor="#ffffff">
                  <div className="mx-auto flex h-[670px] w-[1200px] flex-col bg-white text-left text-slate-800">
                    {/* Tiêu đề thành ngữ */}
                    <header className="mb-5 shrink-0 border-b border-slate-200 pb-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-4">
                        <div className="flex flex-wrap items-baseline gap-4">
                          <h2 className="ztai__zh text-[54px] leading-tight tracking-wide text-sky-700">
                            {item.title}
                          </h2>
                        </div>
                        {showPinyin && (
                          <p className="ztai__py text-[24px] text-stone-400">
                            {item.pinyin}
                          </p>
                        )}
                      </div>
                    </header>

                    {/* Nội dung chính: nghĩa + ảnh minh họa + ví dụ */}
                    <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
                      <div
                        className={`flex min-h-0 flex-col gap-4 ${hasExamples ? "col-span-5" : "col-span-12"}`}
                      >
                        <div className="shrink-0">
                          <StructuredMeaning
                            meaning={item.meaning}
                            title={item.title}
                            large
                          />
                        </div>

                        {imgSrc && (
                          <IdiomIllustration
                            src={imgSrc}
                            alt={item.title}
                            className={`mt-0 min-h-0 w-full flex-1 bg-white p-2 [&_img]:h-full [&_img]:w-full [&_img]:object-contain ${
                              hasExamples
                                ? "[&_img]:object-top"
                                : "[&_img]:object-center"
                            }`}
                          />
                        )}
                      </div>

                      {hasExamples && (
                        <div className="col-span-7 flex min-h-0 flex-col gap-3 overflow-y-auto pr-2">
                          <div className="text-[15px] font-semibold uppercase tracking-wider text-slate-400">
                            Ví dụ minh hoạ
                          </div>
                          <ol className="space-y-3">
                            {item.examples.slice(0, 3).map((ex, ei) => (
                              <li
                                key={ei}
                                className="space-y-1.5 rounded-sm border border-slate-100 bg-slate-50/50 px-5 py-3.5"
                              >
                                <p className="ztai__zh text-[28px] leading-snug text-slate-900">
                                  <MarkedText text={ex.zh} />
                                </p>
                                {showPinyin && ex.py && (
                                  <p className="text-[18px] leading-snug text-slate-500">
                                    <MarkedText text={ex.py} />
                                  </p>
                                )}
                                {ex.vi && (
                                  <p className="text-[19px] leading-snug text-slate-700">
                                    <MarkedText text={ex.vi} />
                                  </p>
                                )}
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                </Slide>
              );
            })}
          </Deck>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400">
        Bấm mũi tên trên khung hoặc dùng phím ← / → (sau khi click vào slide) để
        chuyển slide. Phím tắt <strong>F</strong> để hiện Fullscreen.
      </p>
    </div>
  );
}
