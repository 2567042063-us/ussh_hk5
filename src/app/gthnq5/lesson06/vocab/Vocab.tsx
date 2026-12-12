"use client";

import { useMemo } from "react";

import VocabLesson, { type VocabEntry } from "../../_components/VocabLesson";
import { POS_LABEL, SECTIONS } from "../../_data/lesson06/vocab";

export default function VocabBai6() {
  // File 06_tuvung.mp3 đọc thêm 低 và 高声 ngay sau #22 低声 trước khi qua #23 表情,
  // nên tách 2 từ mở rộng này thành mục riêng để 39 từ khớp 100% với file nghe.
  const syncedSections = useMemo(
    () =>
      SECTIONS.map((sec, idx) => {
        if (idx !== 0) return sec;
        const expanded: VocabEntry[] = [];
        for (const entry of sec.entries) {
          if (entry.id === 22 && entry.related?.length) {
            const { related, ...rest } = entry;
            expanded.push(rest);
            related.forEach((r, ri) => {
              expanded.push({
                id: `22.${ri + 1}`,
                zh: r.zh,
                py: r.py ?? "",
                pos: r.pos ?? [],
                hanViet: r.hanViet,
                vi: r.vi ?? "",
                usage: r.usage,
                examples: r.examples,
              });
            });
          } else {
            expanded.push(entry);
          }
        }
        return { ...sec, entries: expanded };
      }),
    [],
  );

  return (
    <VocabLesson
      lessonId="gthnq5-lesson06-vocab"
      audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/06_tuvung.mp3"
      sections={syncedSections}
      posLabels={POS_LABEL}
    />
  );
}
