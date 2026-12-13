"use client";

import { tagGroup, tagLabel } from "./utils";

type Props = {
  tags: string[]; // danh sách tag duy nhất, theo thứ tự xuất hiện
  counts: Record<string, number>;
  value: string | null;
  onChange: (tag: string | null) => void;
};

export default function TagFilter({ tags, counts, value, onChange }: Props) {
  const groups = new Map<string, string[]>();
  for (const t of tags) {
    const g = tagGroup(t);
    groups.set(g, [...(groups.get(g) ?? []), t]);
  }

  return (
    <div className="mt-3 space-y-1.5" role="group" aria-label="Lọc theo bài">
      {[...groups].map(([group, list]) => (
        <div key={group} className="flex flex-wrap items-center gap-1.5">
          <span className="w-16 shrink-0 text-xs font-semibold text-stone-500">
            {group}
          </span>
          {list.map((t) => {
            const active = value === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? null : t)}
                className={`rounded-full border px-2.5 py-0.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 ${
                  active
                    ? "border-sky-800 bg-sky-800 text-white"
                    : "border-stone-300 bg-white text-stone-700 hover:border-stone-500"
                }`}
              >
                {tagLabel(t)}
                <span className={active ? "text-sky-200" : "text-stone-400"}>
                  {" "}
                  {counts[t] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
