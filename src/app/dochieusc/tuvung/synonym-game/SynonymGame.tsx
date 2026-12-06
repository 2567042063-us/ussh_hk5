"use client";

import { JSX, useState, useSyncExternalStore } from "react";

import {
  ALL_GROUPS,
  LIST_ADD,
  LIST_USER,
  type Group,
  type Term,
} from "./synonymsData";

// Tuỳ chỉnh nhanh: số nhóm từ mỗi lượt chơi (0 = tất cả)
const GAME_SIZE: number = 0; // 20;

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

// Bỏ dấu để tìm kiếm pinyin / tiếng Việt không cần gõ dấu
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .toLowerCase();

/* ---------- Một dòng từ: chữ Hán, pinyin, Hán Việt, nghĩa ---------- */
function TermLine({ t }: { t: Term }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3">
      <span className="ztai__zh text-xl text-stone-900">{t.zh}</span>
      <span className="ztai__py text-sky-800">{t.py}</span>
      <span className="text-sm text-stone-500">{t.hv}</span>
      <span className="ztai__vi text-stone-800">{t.vi}</span>
    </div>
  );
}

/* ---------- Tab 1: Game ---------- */
type Q = { g: Group; q: Term; a: Term; opts: Term[] };
type State = {
  queue: Group[];
  cur: Q | null;
  picked: number | null;
  hint: boolean;
  right: number;
  total: number;
  wrong: Group[];
};

const createState = (groups: Group[]): State => ({
  queue: groups,
  cur: groups.length ? makeQ(groups[0]) : null,
  picked: null,
  hint: false,
  right: 0,
  total: 0,
  wrong: [],
});

const pickGroups = () =>
  shuffle(ALL_GROUPS).slice(0, GAME_SIZE === 0 ? ALL_GROUPS.length : GAME_SIZE);

function makeQ(g: Group): Q {
  const q = g.terms[Math.floor(Math.random() * g.terms.length)];
  const a = shuffle(g.terms.filter((t) => t.zh !== q.zh))[0];
  // Loại mọi từ thuộc bất kỳ nhóm nào chứa q, để không có đáp án đúng thứ hai
  const bad = new Set(
    ALL_GROUPS.filter((x) => x.terms.some((t) => t.zh === q.zh)).flatMap((x) =>
      x.terms.map((t) => t.zh),
    ),
  );
  const ds: Term[] = [];
  for (const o of shuffle(ALL_GROUPS.flatMap((x) => x.terms))) {
    if (ds.length === 3) break;
    if (!bad.has(o.zh)) {
      bad.add(o.zh);
      ds.push(o);
    }
  }
  return { g, q, a, opts: shuffle([a, ...ds]) };
}

const subscribe = () => () => {};

function GameTab() {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return isClient ? <Game /> : null;
}

function Game() {
  const [s, setS] = useState<State>(() => createState(pickGroups()));

  const begin = (groups: Group[]) => setS(createState(groups));
  const fresh = () => begin(pickGroups());

  const cur = s.cur;

  /* Màn hình kết quả */
  if (!cur) {
    const pct = s.total ? Math.round((s.right / s.total) * 100) : 0;
    return (
      <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-6 text-center">
        <p className="text-2xl font-semibold text-sky-800">Hoàn thành!</p>
        <p className="text-stone-700">
          Đúng {s.right}/{s.total} lượt trả lời ({pct}%)
        </p>
        {s.wrong.length > 0 && (
          <div className="space-y-3 rounded-lg bg-stone-50 p-4 text-left">
            <p className="text-sm font-medium text-stone-700">
              Nhóm từ bạn từng chọn sai ({s.wrong.length})
            </p>
            {s.wrong.map((g, i) => (
              <div
                key={i}
                className="space-y-1 border-t border-stone-200 pt-2 first:border-t-0 first:pt-0"
              >
                {g.terms.map((t) => (
                  <TermLine key={t.zh} t={t} />
                ))}
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={fresh}
            className="rounded-full bg-sky-700 px-5 py-2 text-sm text-white hover:bg-sky-800"
          >
            Chơi lại
          </button>
          {s.wrong.length > 0 && (
            <button
              onClick={() => begin(shuffle(s.wrong))}
              className="rounded-full border border-sky-300 px-5 py-2 text-sm text-sky-800 hover:bg-sky-50"
            >
              Ôn lại nhóm sai
            </button>
          )}
        </div>
      </div>
    );
  }

  const pick = (j: number) => {
    if (s.picked !== null) return;
    const ok = cur.opts[j].zh === cur.a.zh;
    setS({
      ...s,
      picked: j,
      total: s.total + 1,
      right: s.right + (ok ? 1 : 0),
      wrong: ok || s.wrong.includes(cur.g) ? s.wrong : [...s.wrong, cur.g],
    });
  };

  const next = () => {
    const ok = cur.opts[s.picked!].zh === cur.a.zh;
    const rest = s.queue.slice(1);
    const queue = ok ? rest : [...rest, cur.g]; // nhóm sai sẽ được hỏi lại
    setS({
      ...s,
      queue,
      cur: queue.length ? makeQ(queue[0]) : null,
      picked: null,
      hint: false,
    });
  };

  const done = s.picked !== null;

  /* Màn hình câu hỏi */
  return (
    <div className="max-w-130 mx-auto w-full">
      <div className="mb-2 flex items-center justify-between text-stone-500">
        <p>
          Đúng {s.right}/{s.total}
        </p>
        <p>Còn {s.queue.length} nhóm</p>
      </div>
      <div className="mb-30 rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
        <p className="text-center text-sm text-stone-500">
          Chọn từ đồng nghĩa / gần nghĩa với
        </p>
        <p className="ztai__zh mt-2 text-center text-6xl font-bold text-stone-900">
          {cur.q.zh}
        </p>
        {done && (
          <>
            <p className="ztai__py mt-2 text-center text-xl text-stone-500">
              {cur.q.py}
            </p>
            <div className="mt-2 text-center">
              {s.hint || done ? (
                <p className="text-sm text-stone-600">
                  <span className="uppercase">{cur.q.hv}</span> ·{" "}
                  <span className="ztai__vi">{cur.q.vi}</span>
                </p>
              ) : (
                <button
                  onClick={() => setS({ ...s, hint: true })}
                  className="text-sm text-sky-700 underline"
                >
                  Gợi ý nghĩa
                </button>
              )}
            </div>
          </>
        )}

        <div className="mt-5 grid gap-3">
          {cur.opts.map((o, j) => {
            const isRight = o.zh === cur.a.zh;
            const cls = !done
              ? "border-stone-200 hover:border-sky-200 hover:bg-sky-50"
              : isRight
                ? "border-emerald-400 bg-emerald-50 text-black"
                : s.picked === j
                  ? "border-rose-300 bg-rose-50 text-stone-700"
                  : "border-stone-200 text-stone-500";
            return (
              <button
                key={o.zh}
                disabled={done}
                onClick={() => pick(j)}
                className={`w-full rounded-sm border px-4 py-2 text-center ${cls}`}
              >
                <span className="ztai__zh text-3xl">
                  {o.zh}
                  {/* {done && isRight && "  ✓"} */}
                  {/* {done && s.picked === j && !isRight && "  ✗"} */}
                </span>
                <span className="ztai__py block text-sm text-stone-500">
                  {done && o.py}
                </span>
                {done && (
                  <span className="mt-0.5 block text-sm text-stone-600">
                    <span className="uppercase">{o.hv}</span> ·{" "}
                    <span className="ztai__vi">{o.vi}</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {done && (
          <div className="mt-4 space-y-3">
            <div className="space-y-1 rounded-lg border-l-4 border-sky-400 bg-sky-50 p-3">
              <p className="text-xs font-medium text-sky-800">
                Cả nhóm đồng nghĩa / gần nghĩa
              </p>
              {cur.g.terms.map((t) => (
                <TermLine key={t.zh} t={t} />
              ))}
              {cur.g.note && (
                <p className="pt-1 text-sm text-stone-700">{cur.g.note}</p>
              )}
            </div>
            {cur.opts[s.picked!].zh !== cur.a.zh && (
              <p className="text-center text-sm text-stone-500">
                Nhóm này sẽ được hỏi lại.
              </p>
            )}
            <button
              onClick={next}
              className="w-full rounded-xl bg-sky-700 px-4 py-3 text-white hover:bg-sky-800"
            >
              Tiếp theo →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Tab 2: Danh sách ---------- */
function Section({
  title,
  groups,
  start,
}: {
  title: string;
  groups: Group[];
  start: number;
}) {
  if (!groups.length) return null;
  return (
    <>
      <tbody>
        <tr>
          <td
            colSpan={5}
            className="bg-sky-50 px-3 py-1.5 text-sm font-semibold text-sky-800"
          >
            {title}{" "}
            <span className="font-normal text-sky-700">
              ({groups.length} nhóm)
            </span>
          </td>
        </tr>
      </tbody>
      {groups.map((g, gi) => (
        <tbody key={gi} className="border-t border-stone-200">
          {g.terms.map((t, ti) => (
            <tr key={t.zh} className={gi % 2 ? "bg-stone-50" : "bg-white"}>
              {ti === 0 && (
                <td
                  rowSpan={g.terms.length + (g.note ? 1 : 0)}
                  className="px-3 py-2 align-top text-sm text-stone-400"
                >
                  {start + gi + 1}
                </td>
              )}
              <td className="ztai__zh whitespace-nowrap px-3 py-2 text-xl text-stone-900">
                {t.zh}
                {/* {t.mine && (
                  <span className="ml-2 rounded bg-stone-200 px-1.5 py-0.5 align-middle text-xs text-stone-600">
                    mình thêm
                  </span>
                )} */}
              </td>
              <td className="ztai__py px-3 py-2 text-sky-800">{t.py}</td>
              <td className="px-3 py-2 text-sm uppercase text-stone-500">
                {t.hv}
              </td>
              <td className="ztai__vi px-3 py-2 text-stone-800">{t.vi}</td>
            </tr>
          ))}
          {g.note && (
            <tr className={gi % 2 ? "bg-stone-50" : "bg-white"}>
              <td colSpan={4} className="px-3 pb-2 text-sm text-stone-600">
                {g.note}
              </td>
            </tr>
          )}
        </tbody>
      ))}
    </>
  );
}

function ListTab() {
  const [q, setQ] = useState("");
  const kw = fold(q.trim());
  const match = (g: Group) =>
    !kw ||
    g.terms.some(
      (t) =>
        t.zh.includes(q.trim()) ||
        fold(t.py).includes(kw) ||
        fold(t.hv).includes(kw) ||
        fold(t.vi).includes(kw),
    );
  const user = LIST_USER.filter(match);
  const add = LIST_ADD.filter(match);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm chữ Hán, pinyin, Hán Việt hoặc nghĩa (không cần dấu)…"
          className="w-full max-w-sm rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-800 focus:border-sky-500 focus:outline-none"
        />
        <p className="text-sm text-stone-500">
          {user.length + add.length} nhóm
        </p>
      </div>
      <div className="overflow-x-auto rounded-lg border border-stone-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-100 text-stone-700">
            <tr>
              {["#", "Chữ Hán", "Pinyin", "Hán Việt", "Nghĩa tiếng Việt"].map(
                (h) => (
                  <th key={h} className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <Section title="Danh sách của bạn" groups={user} start={0} />
          <Section
            title="Bổ sung từ Đơn nguyên 2 + 3"
            groups={add}
            start={user.length}
          />
        </table>
      </div>
      {user.length + add.length === 0 && (
        <p className="py-6 text-center text-sm text-stone-500">
          Không có từ nào khớp.
        </p>
      )}
    </div>
  );
}

/* ---------- Khung chính ---------- */
export default function SynonymGame() {
  const [tab, setTab] = useState(0);
  const tabs: { label: string; node: JSX.Element }[] = [
    { label: "Game đồng nghĩa", node: <GameTab /> },
    { label: "Danh sách từ đồng nghĩa", node: <ListTab /> },
  ];
  return (
    <div>
      <header className="mb-3 border-b border-stone-300 pb-2">
        <p className="text-sm text-stone-500">
          第二单元 + 第三单元 · Đơn nguyên 2 + 3
        </p>
        <h1 className="ztai__zh mt-2 text-3xl text-sky-800">近义词</h1>
        <p className="text-stone-800">Jìnyìcí — Từ đồng nghĩa / gần nghĩa</p>
      </header>
      <nav className="mb-4 flex flex-wrap items-center gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            onClick={() => setTab(i)}
            className={`rounded-full px-4 py-1.5 text-sm ${tab === i ? "bg-sky-700 text-white" : "bg-stone-200 text-stone-700 hover:bg-sky-100"}`}
          >
            {t.label}
          </button>
        ))}
      </nav>
      {/* Mỗi tab giữ trạng thái riêng, chỉ ẩn khi không được chọn */}
      {tabs.map((t, i) => (
        <div key={t.label} className={tab === i ? "" : "hidden"}>
          {t.node}
        </div>
      ))}
    </div>
  );
}
