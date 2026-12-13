"use client";

import { useMemo, useState } from "react";

import { DATA } from "./data";
import GrammarRow from "./GrammarRow";
import SearchBox from "./SearchBox";
import TagFilter from "./TagFilter";
import { norm } from "./utils";

export default function NguPhapKhauNgu() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const { items, allTags, counts } = useMemo(() => {
    const counts: Record<string, number> = {};
    const allTags: string[] = [];
    for (const p of DATA)
      for (const t of p.tags) {
        if (!(t in counts)) allTags.push(t);
        counts[t] = (counts[t] ?? 0) + 1;
      }
    const items = DATA.map((p, i) => ({
      p,
      n: i + 1,
      hay: norm(
        [
          p.name,
          p.note ?? "",
          ...p.tags,
          ...(p.structure ?? []),
          ...p.ex.flat(),
        ].join(" "),
      ),
    }));
    return { items, allTags, counts };
  }, []);

  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    return items.filter(
      ({ p, hay }) =>
        (!tag || p.tags.includes(tag)) && terms.every((t) => hay.includes(t)),
    );
  }, [q, tag, items]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-white/85 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <SearchBox
            value={q}
            onChange={setQ}
            placeholder="Tìm: 越来越, 把, bổ ngữ khả năng, yuelaiyue, không ngờ…"
          />
          <TagFilter
            tags={allTags}
            counts={counts}
            value={tag}
            onChange={setTag}
          />
          <p className="mt-2 text-sm text-stone-500">
            {results.length}/{DATA.length} điểm ngữ pháp · Đề khẩu ngữ SC2 —
            phần đặt câu (GTHN q4 + q5)
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-0">
        <div className="hidden rounded-t-sm border border-stone-300 bg-stone-100 text-sm font-semibold uppercase text-stone-700 sm:grid sm:grid-cols-[2fr_3fr]">
          <div className="px-4 py-2.5">Điểm ngữ pháp</div>
          <div className="border-l border-stone-300 px-4 py-2.5">Ví dụ</div>
        </div>

        {results.length === 0 ? (
          <p className="rounded-sm border border-dashed border-stone-300 bg-white p-8 text-center text-stone-500">
            Không tìm thấy điểm ngữ pháp nào khớp. Thử từ khóa ngắn hơn, gõ
            pinyin không dấu hoặc bỏ lọc bài.
          </p>
        ) : (
          <ul className="divide-y divide-stone-300 overflow-hidden rounded-sm border border-stone-300 bg-white sm:rounded-t-none sm:border-t-0">
            {results.map(({ p, n }) => (
              <GrammarRow
                key={p.slug}
                point={p}
                n={n}
                activeTag={tag}
                onTagClick={(t) => setTag(tag === t ? null : t)}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
