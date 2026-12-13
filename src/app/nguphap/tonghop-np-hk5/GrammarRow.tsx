import { ExternalLink } from "lucide-react";

import TagBadge from "./TagBadge";
import type { Point } from "./types";
import { grammarHref } from "./utils";

type Props = {
  point: Point;
  n: number;
  activeTag: string | null;
  onTagClick: (tag: string) => void;
};

export default function GrammarRow({
  point: p,
  n,
  activeTag,
  onTagClick,
}: Props) {
  return (
    <li className="grid sm:grid-cols-[2fr_3fr]">
      <div className="px-4 py-4">
        <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-xs font-semibold tabular-nums text-stone-400 dark:text-slate-500">
            {n}.
          </span>
          <h2 className="ztai__zh text-2xl font-semibold tracking-wide text-stone-900 dark:text-white sm:text-[26px]">
            {p.name}
          </h2>
        </div>
        {/* <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-sm tabular-nums text-stone-400">{n}.</span>
          <h2 className="font-semibold text-sky-800">{p.name}</h2>
        </div> */}

        <div className="mt-1.5 flex flex-wrap gap-1">
          {p.tags.map((t) => (
            <TagBadge
              key={t}
              tag={t}
              active={t === activeTag}
              onClick={onTagClick}
            />
          ))}
        </div>

        {p.structure && (
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            {p.structure.map((s) => (
              <li
                key={s}
                className="rounded-lg border border-stone-200/80 bg-stone-100/90 p-2.5 font-mono text-sm text-stone-800"
              >
                {s}
              </li>
            ))}
          </ul>
        )}

        {p.note && (
          <p className="mt-2 text-sm leading-relaxed text-stone-500">
            {p.note}
          </p>
        )}
        {/*
        <a
          href={grammarHref(p)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm text-sky-800 underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500"
        >
          Học chi tiết
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
         */}
      </div>

      <div className="space-y-3 px-4 py-4 sm:border-l sm:border-stone-300">
        {p.ex.map(([zh, py, vi]) => (
          <div key={zh}>
            <p className="ztai__zh text-lg leading-snug text-stone-900">{zh}</p>
            <p className="ztai__py text-sm text-stone-500">{py}</p>
            <p className="text-sm text-stone-700">{vi}</p>
          </div>
        ))}
      </div>
    </li>
  );
}
