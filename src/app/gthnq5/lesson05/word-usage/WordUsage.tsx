"use client";

import { JSX, useMemo, useState } from "react";

import type { Gthnq5Lesson05WordUsageEntry as E } from "@shared/types/gthnq5";

import { FIX, MC, P, S, SEC } from "../../_data/lesson05/word-usage";
import BaiTapShiZaiDiQue from "./BaiTap_ShiZai_DiQue";
import BaiTapYongBuZhao from "./BaiTap_YongBuZhao";
import BtDichT4 from "./btdicht4";

export { P } from "../../_data/lesson05/word-usage";

const M: Record<string, E> = Object.fromEntries(S.map((s) => [s.id, s]));
const clean = (h: string) => h.replace(/[{}*&#~]/g, "");
const plain = (h: string) => clean(h).replace(/\//g, "");
const keyOf = (h: string) => h.match(/\{(.+?)\}/)?.[1] ?? "";
const norm = (s: string) => s.replace(/[\s，。,.？?！!“”":：、；;—\-]/g, "");
const shuffle = <T,>(a: T[]) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const blank = (h: string) =>
  h.replace(/[*&#~/]/g, "").replace(/\{.+?\}/g, "＿＿＿＿");

const Hl = ({ h }: { h: string }) => (
  <>
    {h
      .replace(/[*&#~/]/g, "")
      .split(/(\{.+?\})/)
      .map((t, i) =>
        t[0] === "{" ? (
          <span
            key={i}
            className="rounded bg-sky-100 px-0.5 font-semibold text-sky-700"
          >
            {t.slice(1, -1)}
          </span>
        ) : (
          t
        ),
      )}
  </>
);

const Info = ({ s }: { s: E }) => (
  <div className="mt-2 space-y-0.5 text-sm">
    <div className="text-stone-500">{s.p}</div>
    <div className="text-stone-700">{s.v}</div>
  </div>
);

const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
    {children}
  </div>
);
const Btn = ({
  onClick,
  children,
  kind = "main",
}: {
  onClick: () => void;
  children: React.ReactNode;
  kind?: "main" | "ghost";
}) => (
  <button
    onClick={onClick}
    className={
      "rounded-lg px-3 py-1.5 text-sm font-medium transition " +
      (kind === "main"
        ? "bg-stone-800 text-white hover:bg-stone-700"
        : "border border-stone-300 text-stone-600 hover:bg-stone-100")
    }
  >
    {children}
  </button>
);
const Verdict = ({
  ok,
  children,
}: {
  ok: boolean;
  children: React.ReactNode;
}) => (
  <div
    className={
      "mt-3 rounded-lg border p-3 text-sm " +
      (ok
        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
        : "border-rose-200 bg-rose-50 text-rose-800")
    }
  >
    {children}
  </div>
);

// ===== 1. TRẮC NGHIỆM (có đáp án ngay trên từng câu) =====
function MCTab() {
  const [seed, setSeed] = useState(0);
  const qs = useMemo(
    () =>
      MC.map((it) => {
        if (it.length === 4) {
          const [stem, k, d, ex] = it;
          return {
            stem,
            k,
            ex,
            s: null as E | null,
            opts: shuffle([k, ...d.split("|")]),
          };
        }
        const s = M[it[0]];
        const k = keyOf(s.h);
        return {
          stem: blank(s.h),
          k,
          ex: "",
          s: s as E | null,
          opts: shuffle([k, ...it[1].split("|")]),
        };
      }),
    [seed],
  );
  const [ans, setAns] = useState<Record<number, string>>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const done = (i: number) => shown[i] || ans[i] !== undefined;
  const answered = Object.keys(ans).length;
  const score = qs.filter((q, i) => ans[i] === q.k).length;
  return (
    <>
      <div className="mb-3 text-sm text-stone-600">
        Đúng {score}/{answered} câu đã làm · tổng {qs.length} câu
      </div>
      {qs.map((q, i) => (
        <Card key={i + "-" + seed}>
          <div className="text-lg text-stone-800">
            {i + 1}. {q.stem}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {q.opts.map((o) => {
              let cls = "border-stone-300 text-stone-700 hover:bg-stone-100";
              if (done(i)) {
                if (o === q.k)
                  cls = "border-emerald-400 bg-emerald-50 text-emerald-800";
                else if (ans[i] === o)
                  cls = "border-rose-400 bg-rose-50 text-rose-800";
                else cls = "border-stone-200 text-stone-400";
              }
              return (
                <button
                  key={o}
                  disabled={done(i)}
                  onClick={() => setAns({ ...ans, [i]: o })}
                  className={"rounded-lg border px-4 py-1.5 text-base " + cls}
                >
                  {o}
                </button>
              );
            })}
          </div>
          {!done(i) && (
            <div className="text-right">
              <button
                onClick={() => setShown({ ...shown, [i]: true })}
                className="mt-2 text-sm text-sky-700 hover:underline"
              >
                Xem đáp án
              </button>
            </div>
          )}
          {done(i) && (
            <div className="mt-3 text-lg text-stone-800">
              {ans[i] !== undefined && (
                <div
                  className={
                    "mb-1 text-sm " +
                    (ans[i] === q.k ? "text-emerald-700" : "text-rose-700")
                  }
                >
                  {ans[i] === q.k ? "Đúng!" : `Chưa đúng. Đáp án: ${q.k}`}
                </div>
              )}
              {q.s ? (
                <>
                  <Hl h={q.s.h} />
                  <Info s={q.s} />
                </>
              ) : (
                <div className="text-base text-stone-700">{q.ex}</div>
              )}
            </div>
          )}
        </Card>
      ))}
      <Btn
        kind="ghost"
        onClick={() => {
          setAns({});
          setShown({});
          setSeed(seed + 1);
        }}
      >
        Làm lại
      </Btn>
    </>
  );
}

// ===== 2. SẮP XẾP CÂU =====
function Ord({ s, n }: { s: E; n: number }) {
  const ch = useMemo(() => clean(s.h).split("/"), [s]);
  const init = () => shuffle(ch.map((_, i) => i));
  const [pool, setPool] = useState<number[]>(init);
  const [ans, setAns] = useState<number[]>([]);
  const [chk, setChk] = useState(false);
  const ok = ans.map((i) => ch[i]).join("") === ch.join("");
  const chip = "rounded-lg border px-3 py-1 text-base ";
  return (
    <Card>
      <div className="text-sm text-stone-500">
        {n}. {s.v}
      </div>
      <div className="mt-3 flex min-h-[2.75rem] flex-wrap gap-2 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-2">
        {ans.map((i) => (
          <button
            key={i}
            onClick={() => {
              setAns(ans.filter((x) => x !== i));
              setPool([...pool, i]);
              setChk(false);
            }}
            className={chip + "border-sky-300 bg-sky-50 text-sky-800"}
          >
            {ch[i]}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {pool.map((i) => (
          <button
            key={i}
            onClick={() => {
              setPool(pool.filter((x) => x !== i));
              setAns([...ans, i]);
              setChk(false);
            }}
            className={
              chip +
              "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            }
          >
            {ch[i]}
          </button>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <Btn onClick={() => setChk(true)}>Kiểm tra</Btn>
        <Btn
          kind="ghost"
          onClick={() => {
            setPool(init());
            setAns([]);
            setChk(false);
          }}
        >
          Làm lại
        </Btn>
      </div>
      {chk && (
        <Verdict ok={ok}>
          {ok ? "Đúng!" : "Chưa đúng. Đáp án:"}
          <div className="mt-1 text-lg text-stone-800">
            <Hl h={s.h} />
          </div>
          <div className="text-stone-500">{s.p}</div>
        </Verdict>
      )}
    </Card>
  );
}
const OrdTab = () => (
  <>
    {S.filter((s) => !"*~".includes(s.h[0])).map((s, i) => (
      <Ord key={s.id} s={s} n={i + 1} />
    ))}
  </>
);

// ===== 3. SỬA CÂU SAI =====
function Fix({
  item,
  n,
}: {
  item: [string, string, string, string?];
  n: number;
}) {
  const [w, why, id, alt] = item;
  const s = M[id];
  const rights = alt ? alt.split("|") : [plain(s.h)];
  const [val, setVal] = useState(w);
  const [r, setR] = useState<"" | "ok" | "no" | "show">("");
  return (
    <Card>
      <div className="text-sm text-stone-500">{n}. Sửa câu sai</div>
      <input
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          setR("");
        }}
        className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-lg text-stone-800 focus:border-sky-400 focus:outline-none"
      />
      <div className="mt-3 flex gap-2">
        <Btn
          onClick={() =>
            setR(rights.some((x) => norm(x) === norm(val)) ? "ok" : "no")
          }
        >
          Kiểm tra
        </Btn>
        <Btn
          kind="ghost"
          onClick={() => {
            setVal(w);
            setR("");
          }}
        >
          Làm lại
        </Btn>
        <Btn kind="ghost" onClick={() => setR("show")}>
          Xem đáp án
        </Btn>
      </div>
      {r && (
        <Verdict ok={r === "ok"}>
          {r === "ok" ? "Đúng!" : r === "no" ? "Chưa đúng. Đáp án:" : "Đáp án:"}
          <div className="mt-1 text-lg text-stone-800">
            {alt ? rights.join("  /  ") : <Hl h={s.h} />}
          </div>
          <div className="text-stone-500">{s.p}</div>
          <div className="mt-1 text-stone-700">{why}</div>
        </Verdict>
      )}
    </Card>
  );
}
const FixTab = () => (
  <>
    {FIX.map((f, i) => (
      <Fix key={i} item={f} n={i + 1} />
    ))}
  </>
);

// ===== 4. ĐẶT TỪ ĐÚNG VỊ TRÍ =====
function Place({ s, n }: { s: E; n: number }) {
  const raw = s.h.slice(1).split("/");
  const ix = raw.findIndex((x) => x.includes("{"));
  const rest = raw
    .filter((_, j) => j !== ix)
    .map((x) => x.replace(/[{}]/g, ""));
  const [pick, setPick] = useState<number | null>(null);
  return (
    <Card>
      <div className="text-sm text-stone-500">
        {n}. Đặt{" "}
        <span className="rounded bg-sky-100 px-1 font-semibold text-sky-700">
          {keyOf(s.h)}
        </span>{" "}
        vào vị trí thích hợp — {s.v}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-y-2 text-lg text-stone-800">
        {Array.from({ length: rest.length + 1 }, (_, i) => (
          <span key={i} className="flex items-center">
            <button
              disabled={pick !== null}
              onClick={() => setPick(i)}
              className={
                "mx-1 h-7 w-7 rounded-full border text-sm " +
                (pick === null
                  ? "border-stone-300 text-stone-500 hover:bg-sky-50"
                  : i === ix
                    ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                    : pick === i
                      ? "border-rose-400 bg-rose-50 text-rose-800"
                      : "border-stone-200 text-stone-300")
              }
            >
              {"ABCDEFGHI"[i]}
            </button>
            {rest[i]}
          </span>
        ))}
      </div>
      {pick !== null && (
        <Verdict ok={pick === ix}>
          {pick === ix ? "Đúng!" : `Chưa đúng. Đáp án: ${"ABCDEFGHI"[ix]}`}
          <div className="mt-1 text-lg text-stone-800">
            <Hl h={s.h} />
          </div>
          <div className="text-stone-500">{s.p}</div>
          <Btn kind="ghost" onClick={() => setPick(null)}>
            Làm lại
          </Btn>
        </Verdict>
      )}
    </Card>
  );
}
const PlaceTab = () => (
  <>
    {S.filter((s) => s.h[0] === "#").map((s, i) => (
      <Place key={s.id} s={s} n={i + 1} />
    ))}
  </>
);

// ===== 5. DỊCH (placeholder — thay bằng code cũ, dùng dữ liệu P ở đầu file) =====
function TrTab() {
  const flat = P.flat();
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <>
      {flat.map(([h, p, v, n], i) => (
        <Card key={i}>
          <div className="text-stone-800">
            {i + 1}. {v}
          </div>
          <div className="text-right">
            <button
              onClick={() => setOpen({ ...open, [i]: !open[i] })}
              className="mt-2 text-sm text-sky-700 hover:underline"
            >
              {open[i] ? "Ẩn đáp án" : "Xem đáp án"}
            </button>
          </div>
          {open[i] && (
            <div className="mt-1">
              <div className="text-lg text-stone-800">
                {h.replace(/\{1\|(.+?)\}/g, "$1")}
              </div>
              <div className="text-sm text-stone-500">{p}</div>
              {n && (
                <div className="mt-2 rounded-lg bg-sky-50 p-2 text-sm text-sky-800">
                  {n}
                </div>
              )}
            </div>
          )}
        </Card>
      ))}
    </>
  );
}

// ===== 6. DANH SÁCH CÂU =====
function ListTab() {
  return (
    <>
      {SEC.map((sc, index) => (
        <div key={sc.k} className="mb-6">
          <h2 className="text-sky-800">
            <span className="mr-2 text-xl font-semibold text-gray-400">
              {index + 1}.
            </span>
            <span className="ztai__zh text-3xl">{sc.t}</span>
          </h2>
          <p className="mb-2 text-sm text-stone-600">{sc.e}</p>
          {S.filter((s) => s.sec === sc.k).map((s) => {
            const bad = s.h[0] === "*";
            return (
              <details
                key={s.id}
                className="group mb-1.5 rounded-sm border border-stone-200 bg-white px-3 py-2"
              >
                <summary className="ztai__zh cursor-pointer list-none text-2xl text-stone-800">
                  {bad && (
                    <span className="mr-1 font-semibold text-rose-600">
                      ✗ *
                    </span>
                  )}
                  <Hl h={s.h} />
                </summary>
                <Info s={s} />
                {s.n && (
                  <div className="mt-2 rounded-lg bg-sky-50 p-2 text-sm text-sky-800">
                    {s.n}
                  </div>
                )}
              </details>
            );
          })}
        </div>
      ))}
    </>
  );
}

// ===== 7-8-9. bt cô ChT =====
const BtDichTab = () => <BtDichT4 />;
const BtShiZaiDiQueTab = () => <BaiTapShiZaiDiQue />;
const BtYongBuZhaoTab = () => <BaiTapYongBuZhao />;

// ===== APP =====
const TABS: [string, () => JSX.Element][] = [
  ["注释 · 词语用法", ListTab],
  ["Trắc nghiệm", MCTab],
  ["Sắp xếp câu", OrdTab],
  ["Sửa câu sai", FixTab],
  ["Đặt từ", PlaceTab],
  ["Dịch", TrTab],
  ["BT dịch (t4)", BtDichTab],
  ["BT điền từ: “实在” 还是 “的确 (t4)", BtShiZaiDiQueTab],
  ["BT điền từ: 用不着 (t4)", BtYongBuZhaoTab],
];

export default function App() {
  const [t, setT] = useState(0);
  const Cur = TABS[t][1];
  return (
    <div className="min-h-screen text-stone-800">
      <div className="mx-auto">
        <h1 className="text-xl font-semibold">
          汉语教程 第三册上 · 第五课 注释 & 词语用法
        </h1>
        <p className="mb-4 text-sm text-stone-500">
          Luyện tập từ các câu ví dụ ở phần 注释 và 词语用法
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {TABS.map(([name], i) => (
            <button
              key={name}
              onClick={() => setT(i)}
              className={
                "rounded-lg px-3 py-1.5 text-sm font-medium " +
                (t === i
                  ? "bg-stone-800 text-white"
                  : "bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-100")
              }
            >
              {name}
            </button>
          ))}
        </div>
        <Cur key={t} />
      </div>
    </div>
  );
}
