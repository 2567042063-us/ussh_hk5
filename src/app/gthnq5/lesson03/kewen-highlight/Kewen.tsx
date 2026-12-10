"use client";

import { useEffect, useRef, useState } from "react";

import {
  paragraphs,
  questions,
  tips,
  type Sentence,
} from "../../_data/lesson03/kewen-highlight";

const allIds = [
  ...paragraphs.flatMap((paragraph, paragraphIndex) =>
    paragraph.s.map(
      (_, sentenceIndex) => `p${paragraphIndex}-${sentenceIndex}`,
    ),
  ),
  ...questions.map((_, index) => `q${index}`),
];

const kindStyle = {
  de: "bg-sky-100 border-sky-400",
  bian: "bg-amber-100 border-amber-400",
  a: "bg-rose-100 border-rose-400",
} as const;

const POPUP_W = 288;

/** Từ được tô màu, hover (hoặc chạm) để xem giải thích. */
function Mark({ text, tipKey }: { text: string; tipKey: string }) {
  const tip = tips[tipKey];
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{
    left: number;
    top: number;
    below: boolean;
  } | null>(null);

  useEffect(() => {
    if (!pos) return;
    const hide = () => setPos(null);
    window.addEventListener("scroll", hide, true);
    return () => window.removeEventListener("scroll", hide, true);
  }, [pos]);

  if (!tip) return <>{text}</>;

  const show = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const left = Math.min(
      Math.max(8, r.left + r.width / 2 - POPUP_W / 2),
      window.innerWidth - POPUP_W - 8,
    );
    const below = r.top < 220;
    setPos({ left, top: below ? r.bottom + 6 : r.top - 6, below });
  };

  return (
    <span
      ref={ref}
      onMouseEnter={show}
      onMouseLeave={() => setPos(null)}
      onClick={show}
      className={`rounded-sm border-b-2 px-0.5 ${kindStyle[tip.kind]}`}
    >
      {text}
      {pos && (
        <span
          role="tooltip"
          style={{
            left: pos.left,
            top: pos.top,
            width: POPUP_W,
            transform: pos.below ? undefined : "translateY(-100%)",
          }}
          className="pointer-events-none fixed z-50 block whitespace-pre-line rounded-lg border border-stone-300 bg-white p-3 text-left indent-0 font-sans text-sm font-normal leading-6 text-stone-800 shadow-lg"
        >
          <span className="block font-semibold text-stone-900">
            {tip.title}
          </span>
          {tip.body}
        </span>
      )}
    </span>
  );
}

/** Hiển thị chữ Hán của câu; nếu có `hl` thì tô màu các từ được đánh dấu {chữ|key}. */
function Zh({ s }: { s: Sentence }) {
  if (!s.hl) return <>{s.zh}</>;
  const parts = s.hl.split(/(\{[^{}|]+\|[^{}]+\})/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\{([^{}|]+)\|([^{}]+)\}$/);
        return m ? (
          <Mark key={i} text={m[1]} tipKey={m[2]} />
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}

function Reveal({ s }: { s: Sentence }) {
  return (
    <div className="border-l-2 border-stone-300 pl-3">
      <p className="text-sm leading-6 text-stone-500">{s.py}</p>
      <p className="text-[15px] leading-6 text-stone-800">{s.vi}</p>
    </div>
  );
}

export default function Lesson3Kewen() {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const allOpen = open.size === allIds.length;
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(allIds));

  const hasTips = Object.keys(tips).length > 0;

  const sentenceBtn = (id: string) =>
    `cursor-pointer rounded-sm text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
      open.has(id) ? "bg-stone-100" : "hover:bg-amber-50"
    }`;

  return (
    <main
      id="gthnq5bai2kewen"
      className="px-3 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-3"
    >
      <div className="z-9 sticky top-0 mb-3 w-full bg-white/95 py-2 backdrop-blur dark:bg-slate-800/95">
        <audio controls preload="none" className="lesson-audio h-10 w-full">
          <source
            src="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/02_kewen.mp3"
            type="audio/mpeg"
          />
          Trình duyệt của bạn không hỗ trợ phát âm thanh.
        </audio>
      </div>
      {/* Section title */}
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
      {hasTips && (
        <p className="mb-3 text-sm text-stone-500">
          Từ được tô màu (地、得、边……): di chuột hoặc chạm vào để xem giải
          thích.
        </p>
      )}

      {/* Text */}
      <article className="space-y-1">
        {paragraphs.map((para, i) => {
          const opened = para.s
            .map((s, j) => ({ s, id: `p${i}-${j}` }))
            .filter((x) => open.has(x.id));
          const isSign = para.kind === "sign";
          const base =
            "text-2xl leading-10 text-stone-900 " +
            (para.kind ? "" : "indent-8");
          return (
            <section key={i} className="ztai__paragraph space-y-2">
              {isSign ? (
                <div className="text-right text-2xl leading-10 text-stone-900">
                  {para.s.map((s, j) => {
                    const id = `p${i}-${j}`;
                    return (
                      <p key={id}>
                        <button
                          type="button"
                          onClick={() => toggle(id)}
                          aria-expanded={open.has(id)}
                          className={`ztai__zh ${sentenceBtn(id)}`}
                        >
                          <Zh s={s} />
                        </button>
                      </p>
                    );
                  })}
                </div>
              ) : (
                <p className={base}>
                  {para.s.map((s, j) => {
                    const id = `p${i}-${j}`;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => toggle(id)}
                        aria-expanded={open.has(id)}
                        className={`ztai__zh block w-full text-left ${sentenceBtn(id)}`}
                      >
                        <Zh s={s} />
                      </button>
                    );
                  })}
                </p>
              )}
              {opened.length > 0 && (
                <div className="space-y-3 pl-2">
                  {opened.map(({ s, id }) => (
                    <Reveal key={id} s={s} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </article>

      {/* Notes */}
      <section className="mt-4 border-t border-gray-100 pt-3 text-sm text-gray-600">
        <div className="mb-1 font-semibold">Ghi chú</div>
        <ul className="mt-3 flex list-disc flex-col gap-3 space-y-1 pl-5">
          <li>
            Phân biệt 地 và 得:{" "}
            <span className="text-indigo-700 dark:text-indigo-300">
              地 đứng TRƯỚC động từ (miêu tả cách làm);
            </span>{" "}
            <span className="ml-2 text-amber-700 dark:text-amber-300">
              得 đứng SAU động từ (miêu tả kết quả, mức độ).
            </span>
          </li>
          <li>
            Tính từ trùng điệp (như AA, AABB, ABAB, ABB): bản thân nó đã mang
            sắc thái nhấn mạnh mức độ hoặc miêu tả trạng thái rõ nét, nên không
            kết hợp với phó từ chỉ mức độ (như{" "}
            <span className="text-rose-700">很</span>,{" "}
            <span className="text-rose-700">非常</span>,{" "}
            <span className="text-rose-700">特别</span>,{" "}
            <span className="text-rose-700">太</span>... hay bổ ngữ{" "}
            <span className="text-rose-700">极了</span>).
            <p> 〔 hay sử dụng trong văn miêu tả 〕 </p>
          </li>
          <li>
            <span className="ztai__zh text-lg">
              那<span className="text-rose-700">满山</span>
              的红叶是秋天最美丽的景色。
            </span>
            <p>
              满山 (mǎn shān) _ Khắp núi, tràn ngập trên núi. Rất hay đi với
              cảnh vật thiên nhiên: 满山红叶 (khắp núi lá đỏ), 满山花开 (khắp
              núi hoa nở), 漫山遍野 (khắp núi khắp đồng).
            </p>
            <p>
              <span className="mr-3 text-stone-400">⋆˙⟡</span> 全山 (quán shān)
              _ toàn bộ ngọn núi. Mang tính khách quan thống kê, ví dụ
              全山森林覆盖率达到80%. (Tỷ lệ che phủ rừng của toàn bộ ngọn núi
              đạt 80%.)
            </p>
            <p>
              <span className="mr-3 text-stone-400">⋆˙⟡</span> 整个山 (zhěng gè
              shān) - ❌ lượng từ đi với 山 座 → 整座山 (zhěng zuò shān - cả
              ngọn núi)
              <p>
                那整座山的红叶, câu văn thiếu đi sự bay bổng, gợi hình của từ
                “满山”.
              </p>
            </p>
          </li>
        </ul>
      </section>
    </main>
  );
}

// . 满山 (mǎn shān) - ✅ Lựa chọn TỐT NHẤT (Nên giữ nguyên)
// Ý nghĩa: Khắp núi, tràn ngập trên núi.
// Sắc thái: Mang tính miêu tả, hình tượng và văn vẻ. Nó gợi lên cảm giác về sự phong phú, tràn đầy sức sống (lá đỏ phủ kín cả ngọn núi).
// Kết hợp: Rất hay đi với cảnh vật thiên nhiên: 满山红叶 (khắp núi lá đỏ), 满山花开 (khắp núi hoa nở), 漫山遍野 (khắp núi khắp đồng).
