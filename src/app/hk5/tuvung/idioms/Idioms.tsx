import React from "react";

import ZhText from "@shared/components/ZhText";

/* ============================== DATA =============================== */

import { idiomsList } from "./idioms-list";

/* =====================================================================
   THÀNH NGỮ / QUÁN NGỮ — idiomsList
   Cấu trúc data:
   {
     id: string,
     title: string,        // chữ Hán
     pinyin: string,
     meaning: string,      // nghĩa + cách dùng (nhận HTML có style)
     example?: string,     // ví dụ: các dòng cách nhau \n, block cách nhau \n\n
     image?: string,       // ảnh minh hoạ (tuỳ chọn)
   }
   ---------------------------------------------------------------------
   TÔ ĐỎ: bọc cụm cần tô bằng **...** ngay trong chuỗi data.
   Ví dụ:
     "他没带伞，被**淋得像落汤鸡**似的。\nTā méi dài sǎn, bèi **lín de xiàng luò tāng jī** shì de.\n..."
   ===================================================================== */

/* ============================== TYPES ============================== */

export type Sentence = {
  zh: string;
  py: string;
  vi: string;
  added?: boolean;
};

export type Phrase = { zh: string; py: string; vi: string };

export type UsageGroup = { label: string; items: Phrase[] };

export type Related = {
  label: string;
  pos?: string[];
  zh: string;
  py?: string;
  hanViet?: string;
  vi?: string;
  usage?: UsageGroup[];
  examples: Sentence[];
};

export type ComparePoint = {
  zh: string;
  py?: string;
  desc: string;
  eg?: Phrase[];
  examples?: Sentence[];
};
export type Compare = {
  title: string;
  points: ComparePoint[];
  examples?: Sentence[];
};

export type Entry = {
  id: string | number;
  zh: string;
  py: string;
  pos: string[];
  hanViet?: string;
  vi: string;
  en?: string;
  image?: string;
  usage?: UsageGroup[];
  examples: Sentence[];
  related?: Related[];
  compare?: Compare[];
  notes?: string[];
};

/** Data gốc của idiomsList */
export type Idiom = {
  id: string;
  title: string;
  pinyin: string;
  meaning: string;
  example?: string;
  image?: string;
};

export type Section = {
  title: string;
  subtitle?: string;
  entries: Entry[];
  jumpLinks?: boolean;
};

/* ============================ HELPERS ============================== */

/** Tách chuỗi example (các block cách nhau \n\n) thành mảng Sentence */
function parseExample(raw?: string): Sentence[] {
  if (!raw) return [];
  return raw
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim());
      return {
        zh: lines[0] ?? "",
        py: lines[1] ?? "",
        vi: lines.slice(2).join(" "),
      };
    });
}

/** Map Idiom -> Entry */
function idiomToEntry(it: Idiom): Entry {
  return {
    id: it.id,
    zh: it.title,
    py: it.pinyin,
    pos: ["成语"],
    vi: it.meaning,
    image: it.image,
    examples: parseExample(it.example),
  };
}

const MAIN: Entry[] = idiomsList.map(idiomToEntry);

const SECTIONS: Section[] = [
  {
    title: "成语 Chéngyǔ · Thành ngữ",
    subtitle: `${idiomsList.length} thành ngữ`,
    entries: MAIN,
    jumpLinks: true,
  },
];

/* =========================== COMPONENTS ============================ */

/** Render text có marker **...** thành đỏ đậm */
function Marked({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span>
      {parts.map((p, i) => {
        const m = p.match(/^\*\*(.+)\*\*$/);
        if (m) {
          return (
            <span key={i} className="font-semibold text-red-600">
              {m[1]}
            </span>
          );
        }
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </span>
  );
}

function SentenceBlock({ s }: { s: Sentence }) {
  return (
    <div className="border-t border-slate-200 py-2 first:border-t-0 first:pt-0 last:pb-0">
      <div className="ztai__zh text-2xl leading-snug">
        <Marked text={s.zh} />
      </div>
      <div className="text-sm text-slate-500">
        <Marked text={s.py} />
      </div>
      <div className="ztai__vi text-base text-slate-800">
        <Marked text={s.vi} />
        {s.added && (
          <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 align-middle text-[10px] uppercase tracking-wide text-slate-400">
            + thêm
          </span>
        )}
      </div>
    </div>
  );
}

function Sentences({ list }: { list: Sentence[] }) {
  return (
    <div>
      {list.map((s, i) => (
        <SentenceBlock key={i} s={s} />
      ))}
    </div>
  );
}

function Usage({ groups }: { groups?: UsageGroup[] }) {
  if (!groups?.length) return null;
  return (
    <div className="mb-3 space-y-2">
      {groups.map((g, gi) => (
        <div key={gi}>
          <span className="mb-1 inline-block rounded bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-800">
            {g.label}
          </span>
          <ul className="grid gap-x-6 gap-y-0.5 sm:grid-cols-2">
            {g.items.map((it, ii) => (
              <li key={ii} className="leading-snug">
                <span className="ztai__zh text-xl">{it.zh}</span>{" "}
                {it.py && (
                  <span className="text-sm text-slate-500">{it.py}</span>
                )}{" "}
                <span className="text-sm text-slate-700">— {it.vi}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function CompareRow({ c }: { c: Compare }) {
  return (
    <tr>
      <td
        colSpan={2}
        className="border border-slate-300 bg-amber-50 px-3 py-3 align-top"
      >
        <div className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-800">
          So sánh · {c.title}
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          {c.points.map((p, i) => (
            <div
              key={i}
              className="rounded border border-amber-200 bg-white px-3 py-2"
            >
              <div>
                <span className="text-lg font-semibold">{p.zh}</span>{" "}
                {p.py && <span className="text-sm text-slate-500">{p.py}</span>}
              </div>
              <div className="text-sm leading-snug text-slate-800">
                {p.desc}
              </div>
              {p.eg?.map((e, ei) => (
                <div key={ei} className="mt-1 text-sm leading-snug">
                  <span className="font-semibold">{e.zh}</span>{" "}
                  <span className="text-slate-500">{e.py}</span>{" "}
                  <span className="text-slate-700">— {e.vi}</span>
                </div>
              ))}
              {p.examples?.length ? (
                <div className="mt-2 border-t border-amber-200 pt-2">
                  <Sentences list={p.examples} />
                </div>
              ) : null}
            </div>
          ))}
        </div>
        {c.examples?.length ? (
          <div className="mt-3 rounded border border-amber-200 bg-white px-3 py-2">
            <Sentences list={c.examples} />
          </div>
        ) : null}
      </td>
    </tr>
  );
}

/** Ảnh minh hoạ: width cố định, height auto */
function IdiomImage({ id, src }: { id: string; src?: string }) {
  const url =
    src || `https://picsum.photos/seed/${encodeURIComponent(id)}/640/360`;
  return (
    <div className="mt-2 w-64 max-w-full overflow-hidden rounded border border-slate-200">
      <img
        src={url}
        alt=""
        loading="lazy"
        className="block h-auto w-64 max-w-full"
      />
    </div>
  );
}

/** Nghĩa + cách dùng: nhận HTML có style */
function MeaningHtml({ html }: { html: string }) {
  return (
    <div
      className="prose prose-sm max-w-none text-lg text-sky-900"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function EntryBody({ e }: { e: Entry }) {
  const related = e.related ?? [];
  const compare = e.compare ?? [];
  const extraRows = related.length + compare.length + (e.notes?.length ? 1 : 0);
  const cell = "border border-slate-300 px-3 py-2 align-top";

  return (
    <tbody className="border-t-4 border-slate-300 first:border-t-0">
      {/* Hàng chính: cột trái = từ, cột phải = giải thích + ví dụ */}
      <tr>
        <td rowSpan={1 + extraRows} className={`${cell} w-40 text-center`}>
          <div id={`vocab-${e.id}`} className="scroll-mt-42 lg:scroll-mt-36">
            <ruby className="ztai__zh text-2xl leading-tight">
              {e.zh}
              <rt className="text-sm font-normal text-slate-600">
                <ZhText text={e.py} />
              </rt>
            </ruby>
          </div>
        </td>
        <td className={cell}>
          {e.image && <IdiomImage id={String(e.id)} src={e.image} />}

          <div className="mt-2">
            <MeaningHtml html={e.vi} />
            {e.en && <div className="text-sm text-slate-500">{e.en}</div>}
            <Usage groups={e.usage} />
          </div>

          <div className="mt-3">
            <Sentences list={e.examples} />
          </div>
        </td>
      </tr>

      {/* Hàng phụ: từ liên quan */}
      {related.map((r, i) => (
        <tr key={`r${i}`}>
          <td className={`${cell} text-xl`}>{r.label}</td>
          <td className={cell}>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="ztai__zh text-xl">{r.zh} </span>
              {r.hanViet && (
                <span className="text-sm uppercase">[{r.hanViet}]</span>
              )}
            </div>
            {r.py && <div className="text-sm text-slate-500">{r.py}</div>}
            {r.vi && <div className="text-sm text-slate-700">{r.vi}</div>}
            <Usage groups={r.usage} />
            <Sentences list={r.examples} />
          </td>
        </tr>
      ))}

      {/* Phân biệt */}
      {compare.map((c, i) => (
        <CompareRow key={`c${i}`} c={c} />
      ))}

      {/* Ghi chú */}
      {e.notes?.length ? (
        <tr>
          <td
            colSpan={2}
            className="border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700"
          >
            {e.notes.map((n, i) => (
              <div key={i}>📌 {n}</div>
            ))}
          </td>
        </tr>
      ) : null}
    </tbody>
  );
}

function VocabTable({ entries }: { entries: Entry[] }) {
  return (
    <div className="w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain">
      <table className="w-full table-fixed border-collapse text-slate-900">
        <colgroup>
          <col className="w-40" />
          <col />
        </colgroup>
        {entries.map((e) => (
          <EntryBody key={String(e.id)} e={e} />
        ))}
      </table>
    </div>
  );
}

/* =============================== PAGE =============================== */

export default function VocabIdioms() {
  return (
    <main className="mx-auto w-full min-w-0 max-w-7xl px-3 pb-5 sm:px-4 sm:pb-8">
      {SECTIONS.map((sec) => (
        <section key={sec.title} className="mb-12 min-w-0">
          <div className="my-3 flex items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-lg bg-stone-200 px-3 py-1.5">
              <span className="rounded bg-stone-500 px-2 py-0.5 text-white">
                <span className="ztai__zh">{sec.title} </span> ·{" "}
                <span className="text-sm">Idioms</span>
              </span>
              <span className="ztai__zh text-stone-600">
                {sec.subtitle && (
                  <p className="text-sm text-slate-500">
                    <ZhText text={sec.subtitle} />
                  </p>
                )}
              </span>
            </div>
          </div>

          {sec.jumpLinks && (
            <nav
              className="sticky top-0 z-20 flex max-h-32 flex-wrap gap-2 overflow-y-auto border-y border-slate-200 bg-white/95 py-2 backdrop-blur dark:border-slate-700 dark:bg-slate-800/95 lg:max-h-none lg:overflow-visible"
              aria-label={`Danh sách ${sec.entries.length} thành ngữ`}
            >
              {sec.entries.map((entry) => (
                <a
                  key={String(entry.id)}
                  href={`#vocab-${entry.id}`}
                  className="rounded-sm bg-stone-100 px-3 py-1 text-xl text-gray-700 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <ZhText text={entry.zh} />
                </a>
              ))}
            </nav>
          )}
          <VocabTable entries={sec.entries} />
          <div>
            <p className="mt-2 text-sm text-slate-600">
              <span className="font-semibold text-red-600">Chữ đỏ</span> = cụm
              cần chú ý (đánh dấu bằng <code>**...**</code> trong data).
            </p>
          </div>
        </section>
      ))}
    </main>
  );
}
