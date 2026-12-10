"use client";

import { useState } from "react";

interface ExampleItemProps {
  children: React.ReactNode;
  pinyin: string;
  translation: string;
}
export default function ExampleItem({
  children,
  pinyin,
  translation,
}: ExampleItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen((v) => !v)}
      className="cursor-pointer transition"
    >
      <div>{children}</div>
      {open && (
        <div className="mt-1 border-l-4 border-stone-200 pl-4 text-sm text-slate-600">
          <p className="mb-1 text-sm text-stone-500">{pinyin}</p>
          <p>{translation}</p>
        </div>
      )}
    </div>
  );
}
