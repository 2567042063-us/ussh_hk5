"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";
import { createSupplementaryQuizLesson } from "@shared/data/supplementary-quiz";

import {
  ANS,
  C,
  NOTES,
  P,
  Q8A,
  Q8B,
  V,
} from "../../_data/lesson05/supplementary";

export const QUIZ_LESSON = createSupplementaryQuizLesson(
  "gthnq5-lesson5-supplementary",
  P,
  C,
);

function Zh({ s }) {
  return s.split(/(\{[^}]+\})/).map((p, i) => {
    const m = p.match(/^\{(\d+)\|(.+)\}$/);
    if (!m) return <span key={i}>{p}</span>;
    return (
      <mark
        key={i}
        className="ztai__zh mx-0.5 rounded bg-yellow-50 px-1 text-sky-700"
      >
        <sup className="mr-0.5 text-[10px] text-gray-500">{m[1]}</sup>
        {m[2]}
      </mark>
    );
  });
}

function Sent({ zh, py, vi, all, who }) {
  const [o, setO] = useState(false);
  const show = all || o;
  return (
    <div
      onClick={() => setO(!o)}
      className={
        "cursor-pointer rounded-lg px-3 py-1 transition " +
        (show ? "bg-stone-50" : "hover:bg-gray-100")
      }
    >
      <div className="ztai__zh text-2xl leading-9 text-gray-900">
        {who && <span className="mr-2 text-stone-600">{who}:</span>}
        <Zh s={zh} />
      </div>
      {show && (
        <div className="mt-1 text-sm">
          <div className="text-gray-500">{py}</div>
          <div className="text-gray-900">{vi}</div>
        </div>
      )}
    </div>
  );
}

function Toggle({ all, setAll }) {
  return (
    <button
      onClick={() => setAll(!all)}
      className="mb-3 cursor-pointer rounded-full border border-sky-300 px-3 py-1 text-sm text-sky-700 hover:bg-sky-50"
    >
      {all ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
    </button>
  );
}

export default function Lesson5BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "情景表达", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">第五课 回头再说 · 补充课文</h1>
      <p className="mb-4 text-sm text-stone-500">
        汉语教程 (第3版) 第三册 上 · Bài 8 + Bài 9 + Bài 10 · Bài khoá phụ
      </p>
      <div className="mb-4 flex gap-2 overflow-x-auto border-b border-stone-200 pb-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={
              "shrink-0 rounded-lg px-4 py-1.5 text-sm transition-colors " +
              (tab === i
                ? "bg-stone-800 text-white"
                : "text-stone-600 hover:bg-stone-200")
            }
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 0 && (
        <div>
          <div className="mb-1 flex justify-between">
            <h2 className="text-lg font-bold">9 综合填空 (đã điền đáp án)</h2>
            {/* <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p> */}
            <Toggle all={all} setAll={setAll} />
          </div>
          <div className="mb-3 flex flex-wrap gap-2">
            {ANS.map((a, i) => (
              <span
                key={i}
                className="ztai__zh rounded bg-yellow-50 px-2 py-0.5 text-2xl text-sky-700"
              >
                <sup className="mr-0.5 text-gray-500">{i + 1}</sup>
                {a}
              </span>
            ))}
          </div>

          <div className="ztai__zh mb-3 text-center text-2xl">占座位</div>
          {P.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
          ))}

          <footer className="mt-4 border-t border-gray-100 pt-3 text-sm text-gray-600">
            <div className="mb-1 font-semibold">Ghi chú đáp án khác</div>
            <ul className="list-disc space-y-1 pl-5">
              {NOTES.map((n, i) => (
                <li key={i}>
                  ({n[0]}) <b>{n[1]}</b>
                  {n[2] !== "—" && (
                    <>
                      {" "}
                      hoặc <b>{n[2]}</b>
                    </>
                  )}
                  : {n[3]}
                </li>
              ))}
            </ul>
          </footer>
        </div>
      )}

      {tab === 1 && (
        <div>
          <div className="mb-1 flex justify-between">
            <h2 className="ztai__zh mb-1 text-2xl">8 情景表达</h2>
            <Toggle all={all} setAll={setAll} />
          </div>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào câu để xem pinyin, bản dịch và tình huống / câu gợi ý (sách
            không có đáp án cho bài này).
          </p>
          <div className="mb-1 mt-3 border-l-4 border-stone-400 pl-2 font-semibold text-gray-700">
            1. 下列句子什么情景下说?
          </div>
          {Q8A.map((q, i) => (
            <Sent key={i} zh={q[0]} py={q[1]} vi={q[2]} all={all} />
          ))}
          <div className="mb-1 mt-4 border-l-4 border-stone-400 pl-2 font-semibold text-gray-700">
            2. 下列情景怎么说?
          </div>
          {Q8B.map((q, i) => (
            <Sent key={i} zh={q[0]} py={q[1]} vi={q[2]} all={all} />
          ))}
        </div>
      )}

      {tab === 2 && (
        <div>
          <h2 className="mb-3 text-lg font-bold">
            补充生词 · Supplementary words
          </h2>
          <div className="space-y-4">
            {V.map((v) => (
              <div
                key={v[0]}
                className="overflow-hidden rounded-sm border border-stone-300"
              >
                <div className="flex items-center gap-4 bg-gray-50 px-4 py-3">
                  <span className="w-5 text-sm text-gray-400">{v[0]}</span>
                  <div className="text-center">
                    <div className="text-xs text-gray-500">{v[2]}</div>
                    <div className="ztai__zh text-5xl">{v[1]}</div>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">({v[3]})</span>{" "}
                    <span className="font-bold text-red-700">{v[4]}</span>
                    <div className="text-gray-800">{v[5]}</div>
                  </div>
                </div>
                <div className="space-y-2 px-4 py-3 text-sm">
                  <div>
                    <span className="font-semibold">Cách dùng:</span> {v[6]}
                  </div>
                  <div className="rounded-lg bg-sky-50 p-2">
                    <div className="text-lg">{v[7]}</div>
                    <div className="italic text-gray-500">{v[8]}</div>
                    <div className="text-blue-700">{v[9]}</div>
                  </div>
                  <div>
                    <span className="font-semibold">
                      Đồng nghĩa / gần nghĩa:
                    </span>{" "}
                    {v[10]}
                  </div>
                  <div className="text-gray-600">
                    <span className="font-semibold">Mở rộng:</span> {v[11]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 3 && (
        <div>
          <div className="mb-1 flex justify-between">
            <h2 className="ztai__zh mb-1 text-2xl">
              10 交际会话 · Communication
            </h2>
            {/* <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p> */}
            <Toggle all={all} setAll={setAll} />
          </div>
          {C.map((sec, i) => (
            <div key={i} className="mb-4">
              <div className="mb-1 mt-3 border-l-4 border-stone-400 pl-2 font-semibold text-gray-700">
                {sec[0]}
              </div>
              {sec[1].map((c, j) => (
                <Sent
                  key={j}
                  who={c[0]}
                  zh={c[1]}
                  py={c[2]}
                  vi={c[3]}
                  all={all}
                />
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === 4 && <TranslationQuiz lesson={QUIZ_LESSON} />}
    </div>
  );
}
