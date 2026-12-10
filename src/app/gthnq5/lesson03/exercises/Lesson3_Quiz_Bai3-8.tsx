"use client";

import { useState } from "react";

import {
  EX4,
  EX5,
  EX6,
  EX7,
  EX8A,
  EX8B,
  KEYS,
  TAB3,
  TITLES,
} from "../../_data/lesson03/exercises-quiz";

// ===== Kiểu dữ liệu =====
type Opt = { zh: string; py: string };
type Q = {
  q: string; // "{}" = chỗ trống
  a: string[]; // đáp án từng chỗ trống
  choices?: Opt[];
  alt?: string[][];
  pair?: boolean;
  py: string;
  vi: string;
  note: string;
  warn?: string;
};
type Tab = {
  id: string;
  label: string;
  sub: string;
  options?: Opt[];
  items: Q[];
};
type Fill = {
  q: string;
  word: Opt;
  chk?: string;
  a: string;
  alt?: string[];
  py: string;
  vi: string;
  note: string;
  warn?: string;
};
type Para = {
  sents: { k: string; t: string }[];
  a: string;
  full: string;
  py: string;
  vi: string;
  note: string;
};
type Fix = {
  wrong: string;
  a: string;
  alt?: string[];
  py: string;
  vi: string;
  note: string;
  warn?: string;
};
type Sit = { s: string; py: string; vi: string; hint: string };
type Say = {
  q: string;
  qpy: string;
  qvi: string;
  word?: Opt;
  sample: string;
  py: string;
  vi: string;
  note: string;
};

// ===== Hàm chấm =====
function grade(item: Q, vals: string[]): boolean[] {
  const res = item.a.map((ans, j) =>
    (item.alt?.[j] ?? [ans]).includes(vals[j]),
  );
  if (item.pair) {
    const same = vals[0] === vals[1];
    res[0] = res[0] && same;
    res[1] = res[1] && same;
  }
  return res;
}

// ===== Dữ liệu bài 3 – 8 (第三课 北京的四季) =====

const norm = (s: string) =>
  s.replace(/[（(][^）)]*[）)]/g, "").replace(/[^\p{L}\p{N}]/gu, "");

// ===== Thành phần dùng chung =====
function Explain({
  py,
  vi,
  note,
  warn,
}: {
  py: string;
  vi: string;
  note: string;
  warn?: string;
}) {
  return (
    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[15px] leading-7">
      <p className="text-slate-500">{py}</p>
      <p className="text-slate-700">{vi}</p>
      <p className="rounded-md bg-sky-50 p-3 text-slate-800">
        <span className="font-semibold">Giải thích: </span>
        {note}
      </p>
      {warn && (
        <p className="rounded-md border border-amber-300 bg-amber-50 p-3 text-amber-900">
          <span className="font-semibold">Lưu ý: </span>
          {warn}
        </p>
      )}
    </div>
  );
}

function Verdict({ ok, answer }: { ok: boolean; answer?: string }) {
  return (
    <p
      className={
        ok ? "font-semibold text-emerald-700" : "font-semibold text-rose-700"
      }
    >
      {ok ? "Đúng rồi!" : "Chưa đúng"}
      {!ok && answer && (
        <span className="ml-2 font-normal text-slate-700">
          Đáp án: <span className="font-bold text-sky-700">{answer}</span>
        </span>
      )}
    </p>
  );
}

function CheckBar({
  checked,
  onCheck,
  onReset,
  summary,
}: {
  checked: boolean;
  onCheck: () => void;
  onReset: () => void;
  summary: string;
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4 rounded-lg border border-slate-200 bg-white p-4">
      {!checked ? (
        <button
          onClick={onCheck}
          className="rounded-md bg-sky-600 px-6 py-2 text-sm font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-1"
        >
          Kiểm tra
        </button>
      ) : (
        <button
          onClick={onReset}
          className="rounded-md border border-sky-600 px-6 py-2 text-sm font-medium text-sky-700 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-1"
        >
          Làm lại
        </button>
      )}
      {checked && <span className="font-medium text-slate-700">{summary}</span>}
    </div>
  );
}

function Num({ n }: { n: number }) {
  return (
    <span className="mt-1 w-7 shrink-0 text-right text-sm font-semibold text-slate-400">
      {n}.
    </span>
  );
}

// ===== Bài 3 (A, B, C) =====
function FillTab({ tab }: { tab: Tab }) {
  const [vals, setVals] = useState<Record<number, string[]>>({});
  const [checked, setChecked] = useState(false);
  const results = tab.items.map((it, i) => grade(it, vals[i] ?? []));
  const score = results.filter((r) => r.every(Boolean)).length;

  return (
    <div>
      {tab.options && (
        <div className="mb-4 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-3">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {tab.options.map((w) => (
              <span key={w.zh} className="text-center leading-tight">
                <span className="block text-xs text-slate-500">{w.py}</span>
                <span className="font-serif text-lg">{w.zh}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {tab.items.map((item, i) => {
          const parts = item.q.split("{}");
          const res = results[i];
          return (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="whitespace-pre-line font-serif text-lg leading-10 text-slate-900">
                    {parts.map((p, j) => (
                      <span key={j}>
                        {p}
                        {j < parts.length - 1 && (
                          <select
                            value={vals[i]?.[j] ?? ""}
                            disabled={checked}
                            onChange={(e) => {
                              const cur = [...(vals[i] ?? [])];
                              cur[j] = e.target.value;
                              setVals({ ...vals, [i]: cur });
                            }}
                            className={
                              "mx-1 min-w-[4.5rem] cursor-pointer appearance-none rounded px-2 py-0.5 text-center text-base focus:outline-none focus:ring-2 focus:ring-sky-300 " +
                              (!checked
                                ? "bg-sky-50 text-slate-900 hover:bg-sky-100"
                                : res[j]
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-rose-100 text-rose-800")
                            }
                          >
                            <option value="">…</option>
                            {(item.choices ?? tab.options ?? []).map((op) => (
                              <option key={op.zh} value={op.zh}>
                                {op.zh}
                              </option>
                            ))}
                          </select>
                        )}
                      </span>
                    ))}
                  </p>
                  {checked && (
                    <div className="mt-3">
                      <Verdict
                        ok={res.every(Boolean)}
                        answer={item.a.join(" · ")}
                      />
                      <Explain
                        py={item.py}
                        vi={item.vi}
                        note={item.note}
                        warn={item.warn}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CheckBar
        checked={checked}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setChecked(false);
          setVals({});
        }}
        summary={`Đúng ${score}/${tab.items.length} câu`}
      />
    </div>
  );
}

// ===== Bài 5 =====
type Stat = "exact" | "word" | "none";

function FillInTab({ EX5 }: { EX5: Fill[] }) {
  const [txt, setTxt] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const statOf = (it: Fill, v: string): Stat => {
    const n = norm(v);
    if ([it.a, ...(it.alt ?? [])].some((x) => norm(x) === n)) return "exact";
    if (n.includes(norm(it.chk ?? it.word.zh))) return "word";
    return "none";
  };
  const stats = EX5.map((it, i) => statOf(it, txt[i] ?? ""));
  const exact = stats.filter((s) => s === "exact").length;
  const word = stats.filter((s) => s === "word").length;

  return (
    <div>
      <div className="space-y-3">
        {EX5.map((it, i) => {
          const parts = it.q.split("{}");
          const st = stats[i];
          return (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-sm text-slate-500">
                    Từ cần dùng:{" "}
                    <span className="rounded bg-sky-50 px-2 py-0.5 font-serif text-base text-sky-800">
                      {it.word.zh}
                    </span>{" "}
                    {it.word.py}
                  </p>
                  <p className="whitespace-pre-line font-serif text-lg leading-10 text-slate-900">
                    {parts[0]}
                    <input
                      value={txt[i] ?? ""}
                      readOnly={checked}
                      onChange={(e) => setTxt({ ...txt, [i]: e.target.value })}
                      placeholder="gõ câu trả lời"
                      className={
                        "mx-1 w-60 max-w-full border-0 border-b-2 bg-transparent px-1 text-center font-serif text-lg focus:outline-none " +
                        (!checked
                          ? "border-slate-300 focus:border-sky-500"
                          : st === "exact"
                            ? "border-emerald-500 text-emerald-800"
                            : st === "word"
                              ? "border-amber-400 text-amber-800"
                              : "border-rose-400 text-rose-800")
                      }
                    />
                    {parts[1]}
                  </p>
                  {checked && (
                    <div className="mt-3">
                      {st === "exact" && (
                        <p className="font-semibold text-emerald-700">
                          Khớp đáp án sách.
                        </p>
                      )}
                      {st === "word" && (
                        <p className="font-semibold text-amber-700">
                          Bạn đã dùng đúng từ nhưng câu khác đáp án sách.{" "}
                          <span className="font-normal text-slate-700">
                            Câu của bạn có thể vẫn đúng, hãy so với đáp án bên
                            dưới.
                          </span>
                        </p>
                      )}
                      {st === "none" && (
                        <p className="font-semibold text-rose-700">
                          Chưa đúng.{" "}
                          <span className="font-normal text-slate-700">
                            Câu cần có từ{" "}
                            <span className="font-serif">{it.word.zh}</span>.
                          </span>
                        </p>
                      )}
                      <p className="mt-1 text-slate-700">
                        Đáp án sách:{" "}
                        <span className="whitespace-pre-line font-serif text-lg text-slate-900">
                          {parts[0]}
                          <span className="font-bold text-sky-700">{it.a}</span>
                          {parts[1]}
                        </span>
                      </p>
                      <Explain
                        py={it.py}
                        vi={it.vi}
                        note={it.note}
                        warn={it.warn}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CheckBar
        checked={checked}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setChecked(false);
          setTxt({});
        }}
        summary={`Khớp đáp án ${exact}/${EX5.length} câu${word > 0 ? ` · ${word} câu dùng đúng từ nhưng khác đáp án` : ""}`}
      />
    </div>
  );
}

// ===== Bài 6 =====
function ParaTab({ EX6 }: { EX6: Para[] }) {
  const [ord, setOrd] = useState<Record<number, string[]>>({});
  const [checked, setChecked] = useState(false);
  const score = EX6.filter((it, i) => (ord[i] ?? []).join("") === it.a).length;

  return (
    <div>
      <div className="space-y-3">
        {EX6.map((it, i) => {
          const cur = ord[i] ?? [];
          const ok = cur.join("") === it.a;
          return (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-sm text-slate-500">
                    Bấm các câu theo thứ tự đúng (đã chọn {cur.length}/
                    {it.sents.length}).
                    {!checked && cur.length > 0 && (
                      <button
                        onClick={() => setOrd({ ...ord, [i]: [] })}
                        className="ml-2 text-sky-700 underline hover:text-sky-900"
                      >
                        Chọn lại
                      </button>
                    )}
                  </p>
                  <div className="space-y-2">
                    {it.sents.map((s) => {
                      const idx = cur.indexOf(s.k);
                      const want = it.a.indexOf(s.k);
                      const cls = !checked
                        ? idx >= 0
                          ? "bg-sky-100"
                          : "bg-slate-50 hover:bg-sky-50"
                        : idx === want
                          ? "bg-emerald-100"
                          : "bg-rose-100";
                      return (
                        <button
                          key={s.k}
                          disabled={checked}
                          onClick={() =>
                            setOrd({
                              ...ord,
                              [i]:
                                idx >= 0
                                  ? cur.filter((x) => x !== s.k)
                                  : [...cur, s.k],
                            })
                          }
                          className={
                            "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left font-serif text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300 " +
                            cls
                          }
                        >
                          <span className="w-5 shrink-0 font-sans text-sm text-slate-400">
                            {s.k}.
                          </span>
                          <span className="flex-1">{s.t}</span>
                          <span
                            className={
                              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-sans text-xs " +
                              (idx >= 0
                                ? "bg-sky-600 text-white"
                                : "bg-slate-200 text-transparent")
                            }
                          >
                            {idx >= 0 ? idx + 1 : "·"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {checked && (
                    <div className="mt-3">
                      <Verdict ok={ok} answer={it.a.split("").join(" → ")} />
                      <p className="mt-1 font-serif text-lg leading-8 text-slate-900">
                        {it.full}
                      </p>
                      <Explain py={it.py} vi={it.vi} note={it.note} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CheckBar
        checked={checked}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setChecked(false);
          setOrd({});
        }}
        summary={`Đúng ${score}/${EX6.length} đoạn`}
      />
    </div>
  );
}

// ===== Bài 7 (từng câu một) =====
function FixTab({ EX7 }: { EX7: Fix[] }) {
  const n = EX7.length;
  const [order, setOrder] = useState<number[]>(EX7.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [texts, setTexts] = useState<Record<number, string>>({});
  const [status, setStatus] = useState<Record<number, "right" | "wrong">>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});

  const cur = order[pos];
  const it = EX7[cur];
  const text = texts[cur] ?? it.wrong;
  const right = Object.values(status).filter((s) => s === "right").length;
  const attempted = Object.keys(status).length;
  const showExplain = status[cur] === "right" || shown[cur];

  const check = () => {
    const ok = [it.a, ...(it.alt ?? [])].some((x) => norm(x) === norm(text));
    setStatus({ ...status, [cur]: ok ? "right" : "wrong" });
  };
  const reset = () => {
    const t = { ...texts };
    const s = { ...status };
    const h = { ...shown };
    delete t[cur];
    delete s[cur];
    delete h[cur];
    setTexts(t);
    setStatus(s);
    setShown(h);
  };
  const shuffle = () => {
    const a = [...order];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setOrder(a);
    setPos(0);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-slate-700">
          Đúng <span className="font-bold text-sky-700">{right}</span>/
          {attempted}
        </p>
        <button
          onClick={shuffle}
          className="rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          Xáo trộn câu hỏi
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {order.map((q, k) => {
          const st = status[q];
          return (
            <button
              key={q}
              onClick={() => setPos(k)}
              className={
                "h-8 w-8 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 " +
                (k === pos
                  ? "bg-sky-600 text-white"
                  : st === "right"
                    ? "bg-emerald-100 text-emerald-800"
                    : st === "wrong"
                      ? "bg-rose-100 text-rose-800"
                      : "bg-white text-slate-500 hover:bg-sky-50")
              }
            >
              {q + 1}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="mb-3 text-sm text-slate-500">
          Câu {pos + 1}/{n}
        </p>

        <p className="mb-1 text-sm font-medium text-slate-600">Câu sai</p>
        <p className="mb-4 rounded-md bg-rose-50 px-3 py-2 font-serif text-lg text-rose-900">
          {it.wrong}
        </p>

        <p className="mb-1 text-sm font-medium text-slate-600">
          Câu của bạn (sửa trực tiếp ở đây)
        </p>
        <input
          value={text}
          onChange={(e) => {
            setTexts({ ...texts, [cur]: e.target.value });
            if (status[cur]) {
              const s = { ...status };
              delete s[cur];
              setStatus(s);
            }
          }}
          className="w-full rounded-md bg-sky-50 px-3 py-2 font-serif text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={check}
            className="rounded-md bg-sky-600 px-5 py-1.5 text-sm font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-1"
          >
            Kiểm tra
          </button>
          <button
            onClick={reset}
            className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            Làm lại
          </button>
          <button
            onClick={() => setShown({ ...shown, [cur]: true })}
            className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            Xem đáp án
          </button>
        </div>

        {status[cur] === "right" && (
          <p className="mt-3 font-semibold text-emerald-700">Chính xác!</p>
        )}
        {status[cur] === "wrong" && (
          <p className="mt-3 font-semibold text-rose-700">
            {norm(text) === norm(it.wrong)
              ? "Câu của bạn chưa được sửa."
              : "Chưa đúng."}{" "}
            <span className="font-normal text-slate-700">
              Thử lại hoặc bấm “Xem đáp án”.
            </span>
          </p>
        )}

        {showExplain && (
          <div className="mt-3">
            <p className="text-slate-700">
              Đáp án sách:{" "}
              <span className="font-serif text-lg font-bold text-sky-700">
                {it.a}
              </span>
            </p>
            <Explain py={it.py} vi={it.vi} note={it.note} warn={it.warn} />
          </div>
        )}
      </div>

      <div className="mt-3 flex justify-between">
        <button
          onClick={() => setPos(Math.max(0, pos - 1))}
          disabled={pos === 0}
          className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-40"
        >
          ← Câu trước
        </button>
        <button
          onClick={() => setPos(Math.min(n - 1, pos + 1))}
          disabled={pos === n - 1}
          className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-40"
        >
          Câu sau →
        </button>
      </div>
    </div>
  );
}

// ===== Bài 8 (bài mở, bấm để xem đáp án mẫu) =====
function OpenTab({ EX8A, EX8B }: { EX8A: Sit[]; EX8B: Say[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const keys = [...EX8A.map((_, i) => `a${i}`), ...EX8B.map((_, i) => `b${i}`)];
  const allOpen = keys.every((k) => open[k]);
  const toggle = (k: string) => setOpen({ ...open, [k]: !open[k] });
  const setAll = (v: boolean) =>
    setOpen(Object.fromEntries(keys.map((k) => [k, v])));

  return (
    <div>
      <p className="mb-4 text-sm text-slate-600">
        Bài mở, không có đáp án cố định. Bấm vào từng câu để xem pinyin, bản
        dịch, đáp án mẫu và giải thích.
      </p>
      <button
        onClick={() => setAll(!allOpen)}
        className="mb-5 rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400"
      >
        {allOpen ? "Ẩn tất cả" : "Hiện tất cả"}
      </button>

      <h3 className="mb-1 font-serif text-lg font-bold">
        1. 下列句子什么情景下说？
      </h3>
      <p className="mb-3 text-sm text-slate-600">
        Câu sau được nói trong tình huống nào?
      </p>
      <div className="space-y-3">
        {EX8A.map((it, i) => {
          const k = `a${i}`;
          return (
            <div
              key={k}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <button
                    onClick={() => toggle(k)}
                    className="w-full rounded text-left font-serif text-lg text-slate-900 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  >
                    {it.s}
                  </button>
                  {open[k] && (
                    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[15px] leading-7">
                      <p className="text-slate-500">{it.py}</p>
                      <p className="text-slate-700">{it.vi}</p>
                      <p className="rounded-md bg-sky-50 p-3 text-slate-800">
                        <span className="font-semibold">
                          Đáp án mẫu (tình huống):{" "}
                        </span>
                        {it.hint}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <h3 className="mb-1 mt-8 font-serif text-lg font-bold">
        2. 下列情景怎么说？
      </h3>
      <p className="mb-3 text-sm text-slate-600">
        Trong tình huống sau, bạn nói thế nào? Dùng từ trong ngoặc.
      </p>
      <div className="space-y-3">
        {EX8B.map((it, i) => {
          const k = `b${i}`;
          return (
            <div
              key={k}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <button
                    onClick={() => toggle(k)}
                    className="w-full rounded text-left font-serif text-lg text-slate-900 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  >
                    {it.q}
                    {it.word && (
                      <span className="ml-2 rounded bg-sky-50 px-2 py-0.5 text-base text-sky-800">
                        （{it.word.zh}）
                      </span>
                    )}
                  </button>
                  {open[k] && (
                    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[15px] leading-7">
                      <p className="text-slate-500">
                        {it.qpy}{" "}
                        {it.word && (
                          <span className="text-slate-400">({it.word.py})</span>
                        )}
                      </p>
                      <p className="text-slate-700">{it.qvi}</p>
                      <div className="rounded-md bg-sky-50 p-3">
                        <p className="text-slate-800">
                          <span className="font-semibold">Đáp án mẫu: </span>
                          <span className="font-serif text-lg font-bold text-sky-800">
                            {it.sample}
                          </span>
                        </p>
                        <p className="text-slate-500">{it.py}</p>
                        <p className="text-slate-700">{it.vi}</p>
                      </div>
                      <p className="rounded-md bg-slate-50 p-3 text-slate-800">
                        <span className="font-semibold">Giải thích: </span>
                        {it.note}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ===== Trang chính =====

export default function Lesson3Quiz() {
  const [tab, setTab] = useState("3");

  const render = (k: string) => {
    if (k === "3") return <FillTab tab={TAB3} />;
    if (k === "4") return <FillInTab EX5={EX4} />;
    if (k === "5") return <FillInTab EX5={EX5} />;
    if (k === "6") return <ParaTab EX6={EX6} />;
    if (k === "7") return <FixTab EX7={EX7} />;
    return <OpenTab EX8A={EX8A} EX8B={EX8B} />;
  };

  return (
    <div className="min-h-screen px-4 text-slate-900">
      {/* <header className="mb-2">
        <p className="text-sm text-slate-500">
          汉语教程（第3版）第三册 上 · 第三课 北京的四季
        </p>
        <h1 className="mt-1 font-serif text-2xl font-bold">
          Bài tập 3 – 8 · Quiz
        </h1>
      </header>

      <div className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-200">
        {KEYS.map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={
              "-mb-px shrink-0 rounded-t-md border-b-2 px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 " +
              (k === tab
                ? "border-sky-600 bg-sky-50 text-sky-700"
                : "border-transparent text-slate-500 hover:text-slate-800")
            }
          >
            Bài {k}
          </button>
        ))}
      </div> */}
      <p className="mb-2 text-sm text-slate-500">
        汉语教程（第3版）第三册 上 · 第三课 北京的四季
      </p>

      <div className="mb-4 flex flex-wrap gap-2 bg-stone-50 py-3">
        {KEYS.map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={
              "rounded-lg px-3 py-1.5 text-sm font-medium transition " +
              (k === tab
                ? "bg-stone-800 text-white hover:bg-stone-700"
                : "border border-stone-300 text-stone-600 hover:bg-stone-100")
            }
          >
            Bài {k}
          </button>
        ))}
      </div>

      <h2 className="font-serif text-xl font-bold">{TITLES[tab].t}</h2>
      <p className="mb-4 text-slate-600">{TITLES[tab].s}</p>

      {KEYS.map((k) => (
        <div key={k} className={k === tab ? "" : "hidden"}>
          {render(k)}
        </div>
      ))}
    </div>
  );
}
