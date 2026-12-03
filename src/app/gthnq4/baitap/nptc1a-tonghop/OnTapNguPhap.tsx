"use client";

// Cần cài thư viện pinyin: npm i pinyin-pro
import { useState, type ReactNode } from "react";
import { html } from "pinyin-pro";

import { EXS, type Item } from "./onTapNguPhapData";

const n = (s: string) =>
  s.replace(/[\s，。,.？?！!、；;：:“”"《》（）()_　]/g, "");

type FillItem = Extract<Item, { 0: "f" }>;
type St = { v: string[]; ok?: boolean; show?: boolean };

// Khi chữ đứng một mình (ví dụ ô từ trong bài sắp xếp câu), thư viện không có ngữ cảnh
// nên hay đọc sai (了 → liǎo). Ghi đè pinyin cho các chữ đơn hay gặp ở đây.
const SOLO: Record<string, string> = {
  了: "le",
  着: "zhe",
  的: "de",
  得: "de",
};

// Chữ Hán kèm pinyin (ruby). Chuỗi đầu vào là dữ liệu tĩnh của mình nên an toàn.
function Zh({ t, py }: { t: string; py: boolean }) {
  const rb = SOLO[t] ? `<ruby>${t}<rt>${SOLO[t]}</rt></ruby>` : html(t);
  return (
    <span
      lang="zh-CN"
      className={
        py
          ? "[&_rt]:text-[0.5em] [&_rt]:font-normal [&_rt]:text-sky-700"
          : "[&_rt]:hidden"
      }
      dangerouslySetInnerHTML={{ __html: rb }}
    />
  );
}

const fiClass =
  "rounded-md border bg-stone-50 px-1 text-center text-base focus:outline-none focus:ring-2 focus:ring-sky-400";

export default function OnTapNguPhap() {
  const [ex, setEx] = useState(0);
  const [py, setPy] = useState(false);
  const [st, setSt] = useState<Record<string, St>>({});

  const E = EXS[ex];
  const k = (i: number) => `${ex}:${i}`;
  const get = (i: number): St => st[k(i)] ?? { v: [] };
  const patch = (i: number, p: Partial<St>) =>
    setSt((s) => ({ ...s, [k(i)]: { ...(s[k(i)] ?? { v: [] }), ...p } }));
  const setV = (i: number, j: number, val: string) => {
    const v = [...get(i).v];
    v[j] = val;
    patch(i, { v, ok: undefined });
  };

  const blankOk = (it: FillItem, v: string[], j: number) =>
    it[2][j].split("|").some((a) => n(a) === n(v[j] ?? ""));

  const isOk = (it: Item, v: string[]): boolean => {
    if (it[0] === "s") {
      const words = it[1].split("/");
      const text = v.map((x) => words[+x]).join("");
      return it[2].split("|").some((a) => n(a) === n(text));
    }
    if (it[0] === "t")
      return it[2].split("|").some((a) => n(a) === n(v[0] ?? ""));
    if (it[0] === "f") return it[2].every((_, j) => blankOk(it, v, j));
    return true;
  };

  const full = (it: Item): string => {
    if (it[0] === "s" || it[0] === "t") return it[2].split("|")[0];
    if (it[0] === "f")
      return it[1]
        .split("__")
        .map((p, j) => p + (it[2][j] ? it[2][j].split("|")[0] : ""))
        .join("");
    return "";
  };

  const idxs = E.i
    .map((it, i) => (it[0] === "h" ? -1 : i))
    .filter((i) => i >= 0);
  const checkAll = () =>
    setSt((s) => {
      const nx = { ...s };
      idxs.forEach((i) => {
        const cur = nx[k(i)] ?? { v: [] };
        nx[k(i)] = { ...cur, ok: isOk(E.i[i], cur.v), show: true };
      });
      return nx;
    });
  const revealAll = () =>
    setSt((s) => {
      const nx = { ...s };
      idxs.forEach((i) => {
        nx[k(i)] = { ...(nx[k(i)] ?? { v: [] }), show: true };
      });
      return nx;
    });
  const resetAll = () =>
    setSt((s) => {
      const nx = { ...s };
      idxs.forEach((i) => delete nx[k(i)]);
      return nx;
    });

  const checked = idxs.filter((i) => get(i).ok !== undefined);
  const right = checked.filter((i) => get(i).ok).length;
  const itemNumbers = E.i.reduce<number[]>((numbers, item) => {
    const previous = numbers[numbers.length - 1] ?? 0;
    return [...numbers, item[0] === "h" ? 0 : previous + 1];
  }, []);

  return (
    <div className="flex flex-col font-sans text-stone-900">
      <header className="mx-auto mt-5 flex w-full flex-col gap-3 px-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-lg font-bold">Ôn tập ngữ pháp · 汉语</h1>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600">
            <input
              type="checkbox"
              checked={py}
              onChange={(e) => setPy(e.target.checked)}
              className="accent-sky-700"
            />
            Pinyin
          </label>
        </div>
        <div
          className="flex flex-wrap gap-2 pb-2 pt-3"
          style={{ scrollbarWidth: "none" }}
        >
          {EXS.map((_, i) => (
            <button
              key={i}
              onClick={() => setEx(i)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium ${
                i === ex
                  ? "bg-stone-50 text-sky-900"
                  : "bg-sky-800 text-sky-100"
              }`}
            >
              练习 {i + 1}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto mt-4 flex flex-col gap-3 px-4 pb-8">
        <div>
          <h2 className="text-xl font-bold">
            练习 {ex + 1} · {E.t}
          </h2>
          <p className="mt-1 text-sm text-stone-600">{E.d}</p>
          <p className="mt-1 text-xs text-stone-500">
            Một số câu có nhiều cách đúng — nếu khác đáp án mẫu, hãy đối chiếu
            thêm.
          </p>
        </div>

        {E.i.map((it, i) => {
          if (it[0] === "h") {
            return (
              <h3 key={i} className="pt-2 font-semibold text-stone-500">
                {it[1]}
              </h3>
            );
          }
          const no = itemNumbers[i] + (E.s ?? 0);
          const s = get(i);
          const checkedItem = s.ok !== undefined;
          const border = (good: boolean) =>
            checkedItem
              ? good
                ? "border-emerald-600 bg-emerald-50"
                : "border-red-600 bg-red-50"
              : "border-stone-300";

          let body: ReactNode = null;

          if (it[0] === "s") {
            const words = it[1].split("/");
            const used = new Set(s.v.map(Number));
            body = (
              <>
                <div className="mb-3 flex flex-wrap gap-2">
                  {words.map((w, wi) =>
                    used.has(wi) ? null : (
                      <button
                        key={wi}
                        onClick={() =>
                          patch(i, { v: [...s.v, String(wi)], ok: undefined })
                        }
                        className="rounded-lg bg-sky-100 px-3 py-1 text-lg text-sky-900 active:bg-sky-200"
                      >
                        <Zh t={w} py={py} />
                      </button>
                    ),
                  )}
                </div>
                <div
                  className={`flex min-h-14 flex-wrap gap-2 rounded-lg border-2 border-dashed p-2 ${border(
                    isOk(it, s.v),
                  )}`}
                >
                  {s.v.map((x, vi) => (
                    <button
                      key={vi}
                      onClick={() =>
                        patch(i, {
                          v: s.v.filter((_, q) => q !== vi),
                          ok: undefined,
                        })
                      }
                      className="rounded-lg bg-sky-100 px-3 py-1 text-lg text-sky-900 active:bg-sky-200"
                    >
                      <Zh t={words[+x]} py={py} />
                    </button>
                  ))}
                </div>
              </>
            );
          } else if (it[0] === "t") {
            body = (
              <>
                <div className="text-lg leading-[2.4]">
                  <Zh t={it[1]} py={py} />
                </div>
                <input
                  lang="zh-CN"
                  value={s.v[0] ?? ""}
                  onChange={(e) => setV(i, 0, e.target.value)}
                  placeholder="Viết câu của bạn…"
                  className={`${fiClass} mt-1 w-full rounded-lg border-2 px-3 py-2 text-left text-xl ${border(
                    isOk(it, s.v),
                  )}`}
                />
              </>
            );
          } else {
            const parts = it[1].split("__");
            body = (
              <div className="text-lg leading-[2.6]">
                {parts.map((p, j) => (
                  <span key={j}>
                    <Zh t={p} py={py} />
                    {j < parts.length - 1 &&
                      (it[3] ? (
                        <select
                          value={s.v[j] ?? ""}
                          onChange={(e) => setV(i, j, e.target.value)}
                          className={`${fiClass} mx-1 ${border(blankOk(it, s.v, j))}`}
                        >
                          <option value="">—</option>
                          {it[3].split("/").map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          lang="zh-CN"
                          size={4}
                          value={s.v[j] ?? ""}
                          onChange={(e) => setV(i, j, e.target.value)}
                          className={`${fiClass} mx-1 w-20 ${border(blankOk(it, s.v, j))}`}
                        />
                      ))}
                  </span>
                ))}
              </div>
            );
          }

          return (
            <div
              key={i}
              className="mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50"
            >
              <div className="flex gap-2">
                <b className="pt-1 text-sky-800">{no}.</b>
                <div className="flex-1">
                  {body}
                  {s.show && (
                    <p className="mt-2 text-sm">
                      {checkedItem &&
                        (s.ok ? (
                          <span className="font-semibold text-emerald-700">
                            ✓ Đúng ·{" "}
                          </span>
                        ) : (
                          <span className="font-semibold text-red-600">
                            ✗ Chưa đúng ·{" "}
                          </span>
                        ))}
                      <span className="text-emerald-800">
                        Đáp án:{" "}
                        <span className="text-base">
                          <Zh t={full(it)} py={py} />
                        </span>
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            onClick={checkAll}
            className="rounded-xl bg-sky-900 px-5 py-3 font-semibold text-white active:bg-sky-800"
          >
            Kiểm tra
          </button>
          <button
            onClick={revealAll}
            className="rounded-xl border-2 border-sky-900 px-5 py-3 font-semibold text-sky-900 active:bg-sky-50"
          >
            Xem đáp án
          </button>
          <button
            onClick={resetAll}
            className="rounded-xl border border-stone-400 px-5 py-3 active:bg-stone-200"
          >
            Làm lại
          </button>
          {checked.length > 0 && (
            <span
              className={`ml-1 font-semibold ${
                right === idxs.length ? "text-emerald-700" : "text-red-600"
              }`}
            >
              Đúng {right}/{idxs.length}
            </span>
          )}
        </div>
      </main>
    </div>
  );
}
