"use client";

import { useState, type ReactNode } from "react";
import type { Opt } from "./types";
import { LETTERS } from "./utils";

type Props = {
  stem: ReactNode; // phần đề bài (đã bọc trong <section>)
  opts: Opt[];
  ans: number; // chỉ số đáp án đúng
  onResult: (ok: boolean) => void;
  children: ReactNode; // phần đáp án chi tiết, hiện khi bấm "Xem đáp án"
};

// Dùng với key={...} ở nơi gọi để tự reset khi chuyển câu.
export default function ChoiceCard({
  stem,
  opts,
  ans,
  onResult,
  children,
}: Props) {
  const [sel, setSel] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "ok" | "bad">("idle");
  const [show, setShow] = useState(false);

  const pick = (i: number) => {
    setSel(i);
    setStatus("idle");
  };
  const check = () => {
    if (sel === null) return;
    const ok = sel === ans;
    setStatus(ok ? "ok" : "bad");
    onResult(ok);
    if (ok) setShow(true);
  };

  const optClass = (i: number) => {
    if (show && i === ans) return "border-emerald-600 bg-emerald-50";
    if (status === "bad" && i === sel) return "border-red-600 bg-red-50";
    if (i === sel) return "border-sky-800 bg-sky-50";
    return "border-stone-300 bg-white active:bg-stone-100";
  };

  return (
    <>
      {stem}

      <section className="flex flex-col gap-3 rounded-sm border border-stone-300 bg-white px-5 py-3">
        <p className="text-sm text-stone-500">Chọn đáp án</p>
        <div className="flex flex-col gap-2">
          {opts.map(([zh, py], i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              className={`flex items-baseline gap-3 rounded-lg border-2 px-3 py-2 text-left ${optClass(i)}`}
            >
              <span className="w-5 shrink-0 font-semibold text-sky-900">
                {LETTERS[i]}
              </span>
              <span>
                <span className="block text-xl" lang="zh-CN">
                  {zh}
                </span>
                <span className="block text-sm italic text-stone-600">{py}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={check}
            disabled={sel === null}
            className="flex-1 rounded-xl bg-sky-900 py-3 font-semibold text-white active:bg-sky-800 disabled:opacity-40"
          >
            Kiểm tra
          </button>
          <button
            onClick={() => {
              setSel(null);
              setStatus("idle");
            }}
            className="rounded-xl border border-stone-400 px-4 py-3 active:bg-stone-200"
          >
            Chọn lại
          </button>
        </div>
        {status === "ok" && (
          <p className="font-medium text-emerald-800">Chính xác!</p>
        )}
        {status === "bad" && (
          <p className="font-medium text-red-700">
            Chưa đúng, thử chọn lại hoặc xem đáp án.
          </p>
        )}
      </section>

      {!show ? (
        <button
          onClick={() => setShow(true)}
          className="rounded-xl border-2 border-sky-900 py-3 font-semibold text-sky-900 active:bg-sky-50"
        >
          Xem đáp án
        </button>
      ) : (
        children
      )}
    </>
  );
}
