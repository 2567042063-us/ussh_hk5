"use client";

import { Fragment, JSX, useEffect, useRef, useState } from "react";

import DistinguishWords from "./DistinguishWords";
import { CATEGORIES, WORDS, type Word } from "./familyWordsData";

/* ---------- Tiện ích ---------- */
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

/* ---------- Tab 1: Bảng từ ---------- */
function TableTab({ words }: { words: Word[] }) {
  const [q, setQ] = useState("");
  const kw = fold(q.trim());
  const shown = kw
    ? words.filter(
        (w) =>
          w.zh.includes(q.trim()) ||
          fold(w.py).includes(kw) ||
          fold(w.vi).includes(kw),
      )
    : words;
  const groups = CATEGORIES.map((c) => ({
    c,
    rows: shown.filter((w) => w.cat === c),
  })).filter((g) => g.rows.length);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm chữ Hán, pinyin (không cần dấu) hoặc nghĩa…"
          className="w-full max-w-sm rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-800 focus:border-sky-500 focus:outline-none"
        />
        <p className="text-sm text-stone-500">{shown.length} từ</p>
      </div>
      <div className="overflow-x-auto rounded-md border border-stone-200">
        <table id="shengci23" className="w-full min-w-max text-left text-sm">
          <thead className="bg-stone-100 text-stone-700">
            <tr>
              {["Chữ Hán", "Pinyin", "Nghĩa tiếng Việt", "Nguồn"].map((h) => (
                <th key={h} className="px-3 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map(({ c, rows }) => (
            <tbody key={c}>
              <tr>
                <td
                  colSpan={4}
                  className="bg-sky-50 px-3 py-1.5 text-sm font-semibold text-sky-800"
                >
                  {c}{" "}
                  <span className="font-normal text-sky-700">
                    ({rows.length})
                  </span>
                </td>
              </tr>
              {rows.map((r, i) => (
                <Fragment key={r.zh}>
                  <tr className={i % 2 ? "bg-stone-50" : "bg-white"}>
                    <td className="ztai__zh whitespace-nowrap px-3 py-2 text-2xl text-stone-900">
                      {r.zh}
                    </td>
                    <td className="ztai__py px-3 py-2 text-stone-500">
                      {r.py}
                    </td>
                    <td className="ztai__vi px-3 py-2 text-stone-800">
                      {r.vi}
                    </td>
                    <td className="px-3 py-2 text-xs text-stone-500">
                      {r.ext ? (
                        <span className="rounded bg-stone-200 px-1.5 py-0.5 text-stone-600">
                          mở rộng
                        </span>
                      ) : (
                        r.src
                      )}
                    </td>
                  </tr>
                  {r.example && (
                    <tr className={i % 2 ? "bg-stone-50" : "bg-white"}>
                      <td
                        colSpan={4}
                        className="border-t border-stone-100 px-3 py-2"
                      >
                        <div
                          className="text-sm text-stone-600"
                          dangerouslySetInnerHTML={{ __html: r.example }}
                        />
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      {groups.length === 0 && (
        <p className="py-6 text-center text-sm text-stone-500">
          Không có từ nào khớp.
        </p>
      )}
    </div>
  );
}

/* ---------- Tab 2: Game ôn nghĩa ---------- */
type Game = {
  queue: Word[];
  opts: string[];
  picked: number | null;
  right: number;
  total: number;
  wrong: Word[];
};

const GAME_STORAGE_KEY = "dochieusc-family-words-game-v1";

type SavedGame = {
  version: 1;
  deckKey: string;
  limit: number;
  queue: string[];
  opts: string[];
  picked: number | null;
  right: number;
  total: number;
  wrong: string[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((item: unknown) => typeof item === "string")
  );
}

function restoreWords(value: unknown, deck: Word[]): Word[] | null {
  if (!isStringArray(value)) return null;

  const wordByZh = new Map(deck.map((word) => [word.zh, word]));
  const words = value.map((zh) => wordByZh.get(zh));
  return words.every((word): word is Word => word !== undefined) ? words : null;
}

function restoreGame(
  value: unknown,
  deck: Word[],
  deckKey: string,
  limit: number,
): Game | null {
  if (!isRecord(value)) return null;

  const { version, deckKey: savedDeckKey, limit: savedLimit } = value;
  const { opts, picked, right, total } = value;
  if (
    version !== 1 ||
    savedDeckKey !== deckKey ||
    savedLimit !== limit ||
    !isStringArray(opts) ||
    typeof right !== "number" ||
    !Number.isInteger(right) ||
    right < 0 ||
    typeof total !== "number" ||
    !Number.isInteger(total) ||
    total < right ||
    (picked !== null &&
      (typeof picked !== "number" ||
        !Number.isInteger(picked) ||
        picked < 0 ||
        picked >= opts.length))
  ) {
    return null;
  }

  const queue = restoreWords(value.queue, deck);
  const wrong = restoreWords(value.wrong, deck);
  if (!queue || !wrong) return null;

  const current = queue[0];
  if (
    (current && !opts.includes(current.vi)) ||
    (!current && (picked !== null || opts.length > 0))
  ) {
    return null;
  }

  return {
    queue,
    opts,
    picked,
    right,
    total,
    wrong,
  };
}

function readSavedGame(
  deck: Word[],
  deckKey: string,
  limit: number,
): Game | null {
  let saved: string | null;
  try {
    saved = localStorage.getItem(GAME_STORAGE_KEY);
  } catch (error) {
    console.error("Không thể đọc tiến độ game đã lưu.", error);
    return null;
  }

  if (!saved) return null;

  let value: unknown;
  try {
    value = JSON.parse(saved);
  } catch (error) {
    console.error("Tiến độ game đã lưu không hợp lệ.", error);
    clearSavedGame();
    return null;
  }

  const game = restoreGame(value, deck, deckKey, limit);
  if (!game) clearSavedGame();
  return game;
}

function saveGame(game: Game, deckKey: string, limit: number) {
  const saved: SavedGame = {
    version: 1,
    deckKey,
    limit,
    queue: game.queue.map((word) => word.zh),
    opts: game.opts,
    picked: game.picked,
    right: game.right,
    total: game.total,
    wrong: game.wrong.map((word) => word.zh),
  };

  try {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(saved));
  } catch (error) {
    console.error("Không thể lưu tiến độ game.", error);
  }
}

function clearSavedGame() {
  try {
    localStorage.removeItem(GAME_STORAGE_KEY);
  } catch (error) {
    console.error("Không thể xóa tiến độ game đã lưu.", error);
  }
}

function makeOpts(cur: Word, pool: Word[]): string[] {
  const seen = new Set([cur.vi]);
  const ds: string[] = [];
  for (const w of [...shuffle(pool), ...shuffle(WORDS)]) {
    if (ds.length === 3) break;
    if (!seen.has(w.vi)) {
      seen.add(w.vi);
      ds.push(w.vi);
    }
  }
  return shuffle([cur.vi, ...ds]);
}

function GameTab({ deck, limit }: { deck: Word[]; limit: number }) {
  const [g, setG] = useState<Game | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const deckKey = deck.map((w) => w.zh).join("|");

  const begin = (words: Word[]) =>
    setG({
      queue: words,
      opts: words.length ? makeOpts(words[0], deck) : [],
      picked: null,
      right: 0,
      total: 0,
      wrong: [],
    });

  const reset = () => {
    clearSavedGame();
    begin(shuffle(deck).slice(0, limit === 0 ? deck.length : limit));
  };

  // Khởi tạo sau khi mount (tránh lệch dữ liệu ngẫu nhiên giữa server và client)
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const savedGame = readSavedGame(deck, deckKey, limit);
      if (savedGame) {
        setG(savedGame);
      } else {
        const words = shuffle(deck).slice(0, limit === 0 ? deck.length : limit);
        setG({
          queue: words,
          opts: words.length ? makeOpts(words[0], deck) : [],
          picked: null,
          right: 0,
          total: 0,
          wrong: [],
        });
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [deck, deckKey, limit]);

  useEffect(() => {
    if (g) saveGame(g, deckKey, limit);
  }, [g, deckKey, limit]);

  useEffect(() => {
    if (g?.picked !== null && g?.picked !== undefined) {
      nextButtonRef.current?.focus();
    }
  }, [g?.picked]);

  if (!g) return null;
  if (deck.length === 0)
    return (
      <p className="py-8 text-center text-stone-500">
        Chưa chọn nhóm từ nào để ôn.
      </p>
    );

  const cur = g.queue[0];

  const pick = (j: number) => {
    if (g.picked !== null) return;
    const ok = g.opts[j] === cur.vi;
    setG({
      ...g,
      picked: j,
      total: g.total + 1,
      right: g.right + (ok ? 1 : 0),
      wrong: ok || g.wrong.includes(cur) ? g.wrong : [...g.wrong, cur],
    });
  };

  const next = () => {
    const ok = g.opts[g.picked!] === cur.vi;
    const rest = g.queue.slice(1);
    const queue = ok ? rest : [...rest, cur]; // từ sai sẽ được hỏi lại
    setG({
      ...g,
      queue,
      picked: null,
      opts: queue.length ? makeOpts(queue[0], deck) : [],
    });
  };

  /* Màn hình kết quả */
  if (!cur) {
    const pct = g.total ? Math.round((g.right / g.total) * 100) : 0;
    return (
      <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-6 text-center">
        <p className="text-2xl font-semibold text-sky-800">Hoàn thành!</p>
        <p className="text-stone-700">
          Đúng {g.right}/{g.total} lượt trả lời ({pct}%)
        </p>
        {g.wrong.length > 0 && (
          <div className="rounded-lg bg-stone-50 p-4 text-left">
            <p className="mb-2 text-sm font-medium text-stone-700">
              Từ bạn từng chọn sai ({g.wrong.length})
            </p>
            <ul className="space-y-1">
              {g.wrong.map((w) => (
                <li
                  key={w.zh}
                  className="flex flex-wrap items-baseline gap-x-3"
                >
                  <span className="ztai__zh text-2xl text-stone-900">
                    {w.zh}
                  </span>
                  <span className="ztai__py text-stone-500">{w.py}</span>
                  <span className="ztai__vi text-stone-800">{w.vi}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={reset}
            className="rounded-full bg-sky-700 px-5 py-2 text-sm text-white hover:bg-sky-800"
          >
            Reset
          </button>
          {g.wrong.length > 0 && (
            <button
              onClick={() => begin(shuffle(g.wrong))}
              className="rounded-full border border-sky-300 px-5 py-2 text-sm text-sky-800 hover:bg-sky-50"
            >
              Ôn lại từ sai
            </button>
          )}
        </div>
      </div>
    );
  }

  /* Màn hình câu hỏi */
  return (
    <div className="max-w-130 mx-auto w-full">
      <div className="mb-2 flex items-center justify-between text-stone-500">
        <p>
          Đúng {g.right}/{g.total}
        </p>
        <div className="flex items-center gap-3">
          <p>Còn {g.queue.length} từ</p>
          <button
            onClick={reset}
            className="rounded-full border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:bg-stone-100"
          >
            Reset
          </button>
        </div>
      </div>
      <div className="mb-30 rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
        <p className="ztai__zh text-center text-3xl text-stone-900 md:text-5xl">
          {cur.zh}
        </p>

        <div className="mt-3 grid gap-3 md:mt-5">
          {g.opts.map((o, j) => {
            const done = g.picked !== null;
            const cls = !done
              ? "border-stone-300 hover:border-sky-400 hover:bg-sky-50"
              : o === cur.vi
                ? "border-emerald-400 bg-emerald-50 text-black"
                : g.picked === j
                  ? "border-rose-300 bg-rose-50 text-stone-700"
                  : "border-stone-200 text-stone-400";
            return (
              <button
                key={j}
                disabled={done}
                onClick={() => pick(j)}
                className={`ztai__vi text-md w-full rounded-xl border px-4 py-2 text-center ${cls}`}
              >
                {o}
                {done && o === cur.vi && (
                  <span className="ml-3 text-green-700">✓</span>
                )}
                {done && g.picked === j && o !== cur.vi && (
                  <span className="ml-3 text-red-700">✗</span>
                )}
              </button>
            );
          })}
        </div>
        {g.picked !== null && (
          <div className="mt-4 space-y-3">
            <p className="ztai__py mt-2 text-center text-xl text-sky-800">
              {cur.py}
            </p>
            <p className="text-center text-sm text-stone-500">
              {g.opts[g.picked] !== cur.vi && "Từ này sẽ được hỏi lại. "}
              {cur.ext ? "Từ mở rộng" : `Xuất hiện ở: ${cur.src}`}
            </p>
            <button
              ref={nextButtonRef}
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

/* ---------- Khung chính ---------- */
// Tuỳ chỉnh nhanh:
const INCLUDE_EXT = true; // false = chỉ dùng từ có trong bài (bỏ từ mở rộng)
const GAME_SIZE = 0; // số từ mỗi lượt chơi; 0 = tất cả; 25 là mỗi lượt chơi 25 từ

const DECK = WORDS.filter((w) => INCLUDE_EXT || !w.ext);

export default function FamilyWords() {
  const [tab, setTab] = useState(0);

  const tabs: { label: string; node: JSX.Element }[] = [
    { label: "Game ôn nghĩa", node: <GameTab deck={DECK} limit={GAME_SIZE} /> },
    { label: "Bảng từ", node: <TableTab words={DECK} /> },
    { label: "Phân biệt từ", node: <DistinguishWords /> },
  ];

  return (
    <div>
      <header className="mb-3 border-b border-stone-300 pb-2">
        <p className="text-sm text-stone-500">
          第二单元 + 第三单元 · Đơn nguyên 2 + 3
        </p>
        <h1 className="ztai__zh mt-2 text-3xl text-sky-800">家庭称呼</h1>
        <p className="text-stone-800">
          Jiātíng chēnghu — Từ vựng gia đình &amp; quan hệ
        </p>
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
