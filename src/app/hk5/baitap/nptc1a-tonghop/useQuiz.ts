"use client";

import { useState } from "react";
import { shuffle } from "./utils";

export function useQuiz(total: number) {
  const base = () => Array.from({ length: total }, (_, i) => i);
  const [order, setOrder] = useState<number[]>(base);
  const [pos, setPos] = useState(0);
  const [shuffled, setShuffled] = useState(false);
  const [done, setDone] = useState<Record<number, boolean>>({});

  const idx = order[pos]; // chỉ số câu hiện tại trong mảng dữ liệu

  return {
    idx,
    pos,
    total,
    shuffled,
    go: (d: number) => {
      const n = pos + d;
      if (n >= 0 && n < total) setPos(n);
    },
    doShuffle: () => {
      setOrder(shuffle(base()));
      setShuffled(true);
      setPos(0);
    },
    resetOrder: () => {
      setOrder(base());
      setShuffled(false);
      setPos(0);
    },
    record: (ok: boolean) => setDone((d) => ({ ...d, [idx]: ok })),
    answered: Object.keys(done).length,
    correct: Object.values(done).filter(Boolean).length,
  };
}

export type Quiz = ReturnType<typeof useQuiz>;
