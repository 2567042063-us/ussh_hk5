"use client";

import { useState } from "react";

// [câu sai, câu đúng, pinyin, nghĩa tiếng Việt, giải thích, ghi chú (tuỳ chọn)]
type Q = [string, string, string, string, string, string?];
type Lesson = { id: string; title: string; topic: string; qs: Q[] };

const LESSONS: Lesson[] = [
  {
    id: "11",
    title: "Bài 11",
    topic: "Câu 是…的 (tr.226)",
    qs: [
      [
        "你是什么时候来了中国?",
        "你是什么时候来的中国?",
        "Nǐ shì shénme shíhou lái de Zhōngguó?",
        "Bạn đến Trung Quốc khi nào vậy?",
        "Câu 是…的 nhấn mạnh thời gian/địa điểm/cách thức của hành động đã xảy ra. Cuối câu dùng 的, không dùng 了. Đổi 了 → 的.",
      ],
    ],
  },
];

// Các đáp án khác cũng được chấp nhận
const ALTS: Record<string, string[]> = {
  "我的自行车被朋友借走了。": ["我的自行车被朋友借了。"],
  "我的汉语越说越流利了。": ["我的汉语越来越流利了。"],
  "你是什么时候来的中国?": ["你是什么时候来中国的?"],
  "我不是坐高铁来的中国。": ["我不是坐高铁来中国的。"],
  "我是在操场看见玛丽的。": ["我是在操场看见的玛丽。"],
  "他是今年九月来中国的。": ["他是今年九月来的中国。"],
  "她是前天下午到的上海。": ["她是前天下午到上海的。"],
  "我是跟朋友一起去的大使馆。": ["我是跟朋友一起去大使馆的。"],
  "我以前没看见过长城。": ["以前我没看见过长城。"],
  "你看得懂看不懂中文小说儿?": [
    "你中文小说儿看得懂看不懂?",
    "中文小说儿你看得懂看不懂?",
  ],
  "我做得完今天的作业。": ["今天的作业我做得完。"],
  "我查不出来这个词。": ["这个词我查不出来。", "我查不出这个词来。"],
  "他想出来了一个好办法。": ["他想出了一个好办法。", "他想出来一个好办法。"],
  "这件事我不想告诉她,但是她已经知道这件事了。": [
    "这件事我不想告诉她,但是她已经知道了。",
  ],
  "哪个题容易,我就做哪个题。": ["哪个题容易,我就做哪个。"],
  "我刚来中国的时候,一点儿汉语也不会说。": [
    "我刚来中国的时候,汉语一点儿也不会说。",
    "我刚来中国的时候,一点儿汉语都不会说。",
  ],
  "她对中国画很感兴趣,但是画得不太好。": [
    "她虽然对中国画很感兴趣,但是画得不太好。",
  ],
  "我虽然觉得汉语很难,但是也觉得很有意思。": [
    "我虽然觉得汉语很难,但是也很有意思。",
    "我虽然觉得汉语很难,但也很有意思。",
  ],
  "因为她的身体不太好,所以她每天锻炼。": [
    "虽然她的身体不太好,但是她每天锻炼。",
  ],
  "只有努力学习才能说好汉语。": ["只要努力学习就能说好汉语。"],
  "要是你想去,就打电话给我。": ["要是你想去,就给我打电话。"],
  "你不是要预习预习生词吗?": ["你不是要把生词预习预习吗?"],
  "我以前连一次中国也没有来过。": ["我以前一次也没有来过中国。"],
};

type Item = { li: number; qi: number };
const build = (scope: number): Item[] =>
  scope === -1
    ? LESSONS.flatMap((l, li) => l.qs.map((_, qi) => ({ li, qi })))
    : LESSONS[scope].qs.map((_, qi) => ({ li: scope, qi }));
const shuffle = <T,>(a: T[]): T[] => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const norm = (s: string) => s.replace(/[\s,，.。?？!！、;；:：“”"']/g, "");

export default function GaiCuoiBaiTap() {
  const [scope, setScope] = useState(0); // -1 = tất cả
  const [order, setOrder] = useState<Item[]>(() => build(0));
  const [shuffled, setShuffled] = useState(false);
  const [pos, setPos] = useState(0);
  const [text, setText] = useState(LESSONS[0].qs[0][0]);
  const [status, setStatus] = useState<"idle" | "ok" | "bad">("idle");
  const [show, setShow] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});

  const cur = order[pos];
  const q = LESSONS[cur.li].qs[cur.qi];
  const [wrong, right, pinyin, vi, why, note] = q;
  const key = `${cur.li}-${cur.qi}`;
  const total = order.length;

  // Reset khi chuyển câu: điều chỉnh state ngay trong lúc render
  // (thay cho useEffect + setState).
  const [prevKey, setPrevKey] = useState(key);
  if (prevKey !== key) {
    setPrevKey(key);
    setText(wrong);
    setStatus("idle");
    setShow(false);
  }

  const changeScope = (s: number) => {
    setScope(s);
    setOrder(build(s));
    setShuffled(false);
    setPos(0);
  };
  const doShuffle = () => {
    setOrder(shuffle(build(scope)));
    setShuffled(true);
    setPos(0);
  };
  const resetOrder = () => {
    setOrder(build(scope));
    setShuffled(false);
    setPos(0);
  };
  const go = (d: number) => {
    const n = pos + d;
    if (n >= 0 && n < total) setPos(n);
  };
  const check = () => {
    const ok = [right, ...(ALTS[right] || [])].some(
      (a) => norm(a) === norm(text),
    );
    setStatus(ok ? "ok" : "bad");
    setDone((d) => ({ ...d, [key]: ok }));
    if (ok) setShow(true);
  };

  const scoped = order.filter((o) => `${o.li}-${o.qi}` in done);
  const correct = scoped.filter((o) => done[`${o.li}-${o.qi}`]).length;
  const tabs = [
    { t: "Tất cả", v: -1 },
    ...LESSONS.map((l, i) => ({ t: l.title, v: i })),
  ];

  return (
    <div className="flex flex-col font-sans text-stone-900">
      <header className="mx-auto mt-5 flex w-full max-w-xl flex-1 flex-col gap-4 px-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-lg font-bold">改错句 · Sửa câu sai</h1>
          <span className="text-sm tabular-nums">
            Đúng {correct}/{scoped.length}
          </span>
        </div>
        <div
          className="flex flex-wrap gap-2 overflow-x-auto pb-2 pt-3"
          style={{ scrollbarWidth: "none" }}
        >
          {tabs.map((t) => (
            <button
              key={t.v}
              onClick={() => changeScope(t.v)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium ${
                t.v === scope
                  ? "bg-stone-50 text-sky-900"
                  : "bg-sky-800 text-sky-100"
              }`}
            >
              {t.t}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto mt-5 flex w-full max-w-xl flex-1 flex-col gap-4 px-4">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 text-sm text-stone-600">
            <span>
              {LESSONS[cur.li].title} · {LESSONS[cur.li].topic}
            </span>
            <span className="shrink-0 tabular-nums">
              {pos + 1}/{total}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded bg-stone-300">
            <div
              className="h-full bg-sky-800 transition-all"
              style={{ width: `${((pos + 1) / total) * 100}%` }}
            />
          </div>
          <div className="mt-2 flex gap-2">
            <button
              onClick={doShuffle}
              className="rounded-lg border border-stone-400 px-3 py-1.5 text-sm font-medium active:bg-stone-200"
            >
              Xáo trộn câu hỏi
            </button>
            {shuffled && (
              <button
                onClick={resetOrder}
                className="rounded-lg border border-stone-400 px-3 py-1.5 text-sm active:bg-stone-200"
              >
                Về thứ tự gốc
              </button>
            )}
          </div>
        </div>

        <section className="rounded-sm border border-stone-300 bg-white px-5 py-2">
          <p className="text-sm text-stone-500">Câu sai</p>
          <p className="text-2xl leading-relaxed" lang="zh-CN">
            {wrong}
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-sm border border-stone-300 bg-white px-5 py-2">
          <label htmlFor="ans" className="text-sm text-stone-500">
            Câu của bạn (sửa trực tiếp ở đây)
          </label>
          <textarea
            id="ans"
            lang="zh-CN"
            rows={3}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            className={`w-full resize-none rounded-lg border-2 p-3 text-2xl leading-relaxed focus:outline-none ${
              status === "ok"
                ? "border-emerald-600"
                : status === "bad"
                  ? "border-red-600"
                  : "border-stone-300 focus:border-red-800"
            }`}
          />
          <div className="flex gap-2">
            <button
              onClick={check}
              className="flex-1 rounded-xl bg-sky-900 py-3 font-semibold text-white active:bg-sky-800"
            >
              Kiểm tra
            </button>
            <button
              onClick={() => setText(wrong)}
              className="rounded-xl border border-stone-400 px-4 py-3 active:bg-stone-200"
            >
              Làm lại
            </button>
          </div>
          {status === "ok" && (
            <p className="font-medium text-emerald-800">Chính xác!</p>
          )}
          {status === "bad" && (
            <p className="font-medium text-red-700">
              Chưa đúng, thử sửa lại hoặc xem đáp án.
            </p>
          )}
        </section>

        {!show ? (
          <button
            onClick={() => setShow(true)}
            className="rounded-xl border-2 border-sky-900 py-3 font-semibold text-sky-900 active:bg-sky-50"
          >
            Xem đáp án
          </button>
        ) : (
          <section className="border-l-5 flex flex-col gap-4 border border-emerald-600 bg-white p-5">
            <div>
              <p className="text-md mb-2 text-emerald-800">Câu đúng</p>
              <p className="text-2xl font-medium leading-relaxed" lang="zh-CN">
                {right}
              </p>
              <p className="mt-1 text-base italic text-stone-600">{pinyin}</p>
            </div>
            <div>
              <p className="mb-1 text-sm text-stone-500">Nghĩa</p>
              <p>{vi}</p>
            </div>
            <div>
              <p className="mb-1 text-sm text-stone-500">Cách sửa</p>
              <p className="leading-relaxed">{why}</p>
            </div>
            {note && (
              <p className="rounded-lg bg-amber-100 p-3 text-sm leading-relaxed text-amber-900">
                {note}
              </p>
            )}
          </section>
        )}
      </main>

      <footer
        className="sticky bottom-0 bg-white px-4 py-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-xl gap-3 px-4">
          <button
            onClick={() => go(-1)}
            disabled={pos === 0}
            className="flex-1 rounded-xl border border-stone-400 py-3 font-medium active:bg-stone-200 disabled:opacity-40"
          >
            ← Câu trước
          </button>
          <button
            onClick={() => go(1)}
            disabled={pos === total - 1}
            className="flex-1 rounded-xl bg-stone-900 py-3 font-medium text-white active:bg-stone-700 disabled:opacity-40"
          >
            Câu sau →
          </button>
        </div>
      </footer>
    </div>
  );
}
