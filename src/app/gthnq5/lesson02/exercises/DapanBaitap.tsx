"use client";

import { useState } from "react";

import { SECTIONS } from "../../_data/lesson02/exercises-answers";

// ===== Kiểu dữ liệu =====
type Item = {
  q: string; // đề bài; "{}" = chỗ trống
  a?: string[]; // đáp án (theo thứ tự chỗ trống / chữ cái)
  full?: string; // câu hoàn chỉnh (khi đề không có "{}")
  py: string; // pinyin câu hoàn chỉnh
  vi: string; // dịch tiếng Việt
  note: string; // giải thích
  warn?: string; // lưu ý riêng về đáp án sách
};
// ===== Giao diện =====
function Question({ item, open }: { item: Item; open: boolean }) {
  const parts = item.q.split("{}");
  return (
    <p className="ztai__zh whitespace-pre-line font-serif text-lg leading-9 text-stone-900">
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 &&
            (open ? (
              <span className="mx-1 border-b-2 border-sky-600 px-1 font-bold text-sky-700">
                {item.a?.[i]}
              </span>
            ) : (
              <span className="mx-1 inline-block w-16 border-b-2 border-stone-400 align-bottom">
                &nbsp;
              </span>
            ))}
        </span>
      ))}
    </p>
  );
}

function Card({
  item,
  no,
  open,
  toggle,
}: {
  item: Item;
  no: number;
  open: boolean;
  toggle: () => void;
}) {
  const hasBlank = item.q.includes("{}");
  return (
    <div className="rounded-lg border border-stone-200 bg-white p-4">
      <div className="flex gap-3">
        <span className="mt-1 w-7 shrink-0 text-right text-sm font-semibold text-stone-400">
          ({no})
        </span>
        <div className="min-w-0 flex-1">
          <Question item={item} open={open} />
          <button
            onClick={toggle}
            className="mt-2 rounded-md border border-stone-300 px-3 py-1 text-sm text-stone-600 hover:bg-stone-50 focus:outline-none"
          >
            {open ? "Ẩn đáp án" : "Xem đáp án"}
          </button>

          {open && (
            <div className="mt-3 space-y-2 border-t border-stone-100 pt-3 text-[15px] leading-7">
              {item.a && !hasBlank && (
                <p className="text-stone-700">
                  Đáp án:{" "}
                  <span className="font-bold text-blue-700">
                    {item.a.join(" ")}
                  </span>
                </p>
              )}
              {!hasBlank && item.full && (
                <p className="font-serif text-lg text-stone-900">{item.full}</p>
              )}
              <p className="text-stone-500">{item.py}</p>
              <p className="text-stone-700">{item.vi}</p>
              <p className="rounded-md bg-sky-50 p-3 text-stone-800">
                <span className="font-semibold">Giải thích: </span>
                {item.note}
              </p>
              {item.warn && (
                <p className="rounded-md border border-amber-300 bg-amber-50 p-3 text-amber-900">
                  <span className="font-semibold">Lưu ý: </span>
                  {item.warn}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Lesson1BaiTap() {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});
  const allKeys = SECTIONS.flatMap((s) =>
    s.items.map((_, i) => `${s.id}-${i}`),
  );
  const allOpen = allKeys.every((k) => openMap[k]);

  const setAll = (v: boolean) => {
    const next: Record<string, boolean> = {};
    allKeys.forEach((k) => (next[k] = v));
    setOpenMap(next);
  };

  return (
    <div className="mx-auto p-4">
      <header>
        <p className="text-sm text-stone-500">
          汉语教程（第3版）第三册 上 · Hán ngữ giáo trình quyển 5
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold">
          第一课 离家的时候
        </h1>
        <p className="mt-1 text-stone-600">
          Bài tập 3 đến 8 (trang 35 đến 37), đáp án theo sách kèm giải thích
        </p>
        <button
          onClick={() => setAll(!allOpen)}
          className="my-2 rounded-full border border-sky-300 px-3 py-1 text-sm text-sky-700 hover:bg-sky-50"
        >
          {allOpen ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
        </button>
      </header>

      <nav className="mb-8 flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full border border-stone-300 bg-white px-3 py-1 text-sm text-stone-700 hover:border-blue-500 hover:text-blue-700"
          >
            {s.title.split(" ")[0]}
            {s.title.includes("·") ? ` ${s.title.split("· ")[1]}` : ""}
          </a>
        ))}
      </nav>

      {SECTIONS.map((s) => (
        <section key={s.id} id={s.id} className="mb-12 scroll-mt-6">
          <h2 className="font-serif text-2xl font-bold">{s.title}</h2>
          <p className="mb-3 text-stone-600">{s.sub}</p>

          {s.intro && (
            <p className="mb-3 rounded-md border border-amber-300 bg-amber-50 p-3 text-amber-900">
              {s.intro}
            </p>
          )}

          {s.banks?.map((b) => (
            <div
              key={b.label}
              className="mb-4 rounded-lg border border-dashed border-stone-400 bg-white p-3"
            >
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {b.words.map((w) => (
                  <span key={w.zh} className="text-center leading-tight">
                    <span className="block text-xs text-stone-500">{w.py}</span>
                    <span className="font-serif text-lg">{w.zh}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="space-y-3">
            {s.items.map((item, i) => {
              const key = `${s.id}-${i}`;
              return (
                <Card
                  key={key}
                  item={item}
                  no={i + 1}
                  open={!!openMap[key]}
                  toggle={() => setOpenMap((m) => ({ ...m, [key]: !m[key] }))}
                />
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
