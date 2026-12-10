"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

import {
  C,
  NOTES,
  P,
  supplementaryTextTranslation,
  supplementaryTranslation,
  V,
} from "../../_data/lesson03/supplementary";

// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]

function Zh({ s }: { s: string }) {
  return (
    <>
      {s.split(/(\{[^}]+\})/).map((p, i) => {
        const m = p.match(/^\{(\d+)\|(.+)\}$/);
        if (!m) return <span key={i}>{p}</span>;
        return (
          <mark
            key={i}
            className="mx-0.5 rounded bg-yellow-50 px-1 text-sky-700"
          >
            <sup className="mr-0.5 text-[10px] text-gray-500">{m[1]}</sup>
            {m[2]}
          </mark>
        );
      })}
    </>
  );
}

function Sent({
  zh,
  py,
  vi,
  all,
  who,
}: {
  zh: string;
  py: string;
  vi: string;
  all: boolean;
  who?: string;
}) {
  const [o, setO] = useState(false);
  const show = all || o;
  return (
    <div
      onClick={() => setO(!o)}
      className={
        "mb-1 cursor-pointer transition " +
        (show ? "bg-slate-50" : "hover:bg-stone-50")
      }
    >
      <div className="ztai__zh text-xl leading-9 text-gray-900">
        {who && <span className="mr-2 text-sky-700">{who}:</span>}
        <Zh s={zh} />
      </div>
      {show && (
        <div className="mt-1 text-sm">
          <div className="ztai__py text-gray-500">{py}</div>
          <div className="text-slate-900">{vi}</div>
        </div>
      )}
    </div>
  );
}

function Toggle({
  all,
  setAll,
}: {
  all: boolean;
  setAll: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => setAll(!all)}
      className="mb-3 cursor-pointer rounded-full border border-sky-300 px-3 py-1 text-sm text-sky-700 hover:bg-sky-50"
    >
      {all ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
    </button>
  );
}

export default function BaiKhoaPhuShangLiang() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "商量 Discussing", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh text-2xl text-gray-800">
        第三课 · 补充课文 · 综合填空
      </h1>
      <p className="mb-4 text-sm text-gray-500">
        汉语教程 (第3版) 第三册 上 · Bài khoá phụ
      </p>
      <div className="mb-4 flex flex-wrap gap-2 border-b border-stone-100">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={
              "rounded-t-lg px-4 py-1.5 text-sm font-medium " +
              (tab === i
                ? "bg-sky-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200")
            }
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 0 && (
        <div>
          <h2 className="ztai__zh mb-2 text-2xl">综合填空</h2>
          <Toggle all={all} setAll={setAll} />
          {P.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed p-6 text-center text-sm text-gray-400">
              Chưa có đoạn văn (cần trang chứa bài 综合填空). Khi có, điền vào
              mảng <code>P</code> là xong.
            </div>
          ) : (
            <div>
              {P.map((para, i) => (
                <div key={i} className="mb-3">
                  {para.map((s, j) => (
                    <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
                  ))}
                </div>
              ))}
            </div>
          )}
          <footer className="mt-4 border-t border-gray-100 pt-3 text-sm text-gray-600">
            <div className="mb-1 font-semibold">Ghi chú đáp án khác</div>
            <ul className="mb-3 flex list-disc flex-col gap-3 space-y-1 pl-5">
              <li>
                <p className="ztai__zh text-lg">
                  雨中的经历使我常<span className="text-rose-700">想起</span>
                  这两个不知姓名的年轻人
                </p>
                <p>❌ 想起 ko thay bằng 想起来 được</p>
                <p className="ml-4">
                  ↳{" "}
                  <span className="mr-2 rounded-sm bg-yellow-100 px-1">
                    想起 + O{" "}
                  </span>
                  <span>Bắt buộc phải có tân ngữ ngay sau.</span>
                </p>
                <p className="ml-4">
                  ↳ 想起来 Có thể không có tân ngữ (thường phía sau ko thêm O)
                </p>
                <p className="ml-6 mt-3">
                  <span className="mr-3 text-stone-400">⋆⭒˚.⋆</span>
                  想起 : nhớ đến
                  {/* → Cấu trúc
                  <code className="mx-2 bg-yellow-100 px-2">
                    想起 + Tân ngữ
                  </code> */}
                  <span className="ml-14 block">
                    我<span className="text-amber-700">想起</span>
                    <span className="text-green-700">他</span>了！ Tôi nhớ đến
                    anh ấy.
                  </span>
                  <span className="ml-14 block">
                    ❌ 我<span className="text-amber-700">想起</span>了。 →
                    saisaisai vì thiếu tân ngữ
                  </span>
                </p>
                <p className="ml-6">
                  <span className="mr-3 text-stone-400">⋆⭒˚.⋆</span>
                  想起来 : đã nhớ ra 〔 Nhớ ra sau khi quên 〕 .
                  <span className="ml-14 block">
                    我<span className="text-amber-700">想起来</span>了！ Tôi nhớ
                    ra rồi!
                  </span>
                  <span className="ml-14 block">
                    我把他的名字<span className="text-amber-700">想起来</span>
                    了。 Tôi nhớ ra tên anh ấy rồi.
                  </span>
                </p>
                <p className="ml-6">
                  <span className="mr-3 text-stone-400">⋆⭒˚.⋆</span>
                  想出来 : nghĩ ra, nảy ra ý tưởng, tìm ra cách giải quyết.
                </p>
              </li>
            </ul>
            {NOTES.length === 0 ? (
              <div className="text-gray-400">
                Sẽ bổ sung sau khi có đoạn văn 综合填空.
              </div>
            ) : (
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
            )}
          </footer>
        </div>
      )}

      {tab === 1 && (
        <div>
          <h2 className="mb-3 text-lg font-bold">
            补充生词 · Supplementary words
          </h2>
          <div className="space-y-4">
            {V.map((v) => (
              <div
                key={v[0]}
                className="overflow-hidden rounded-xl border border-stone-200"
              >
                <div className="flex items-center gap-4 bg-gray-50 px-4 py-3">
                  <span className="w-5 text-sm text-gray-400">{v[0]}</span>
                  <div className="text-center">
                    <div className="text-xs text-gray-500">{v[2]}</div>
                    <div className="ztai__zh text-5xl">{v[1]}</div>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">({v[3]})</span>{" "}
                    <span className="font-bold text-stone-700">{v[4]}</span>
                    <div className="text-gray-800">{v[5]}</div>
                  </div>
                </div>
                <div className="space-y-2 px-4 py-3 text-sm">
                  <div>
                    <span className="font-semibold">Cách dùng:</span> {v[6]}
                  </div>
                  <div className="rounded-lg bg-sky-50 p-2">
                    <div className="ztai__zh text-2xl">{v[7]}</div>
                    <div className="ztai__py text-gray-500">{v[8]}</div>
                    <div className="text-slate-900">{v[9]}</div>
                  </div>
                  <div>
                    <span className="font-semibold">
                      Từ đồng nghĩa / gần nghĩa:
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

      {tab === 2 && (
        <>
          <div>
            <h2 className="mb-1 text-lg font-bold">
              交际会话 · 商量 Discussing sth. with sb.
            </h2>
            <p className="mb-2 text-xs text-gray-500">
              Trao đổi, bàn bạc, thương lượng · Bấm vào từng câu để xem pinyin +
              tiếng Việt.
            </p>
            <Toggle all={all} setAll={setAll} />
            {C.map((c, i) => (
              <Sent
                key={i}
                who={c[0]}
                zh={c[1]}
                py={c[2]}
                vi={c[3]}
                all={all}
              />
            ))}
          </div>
          <div className="mt-5 rounded-lg bg-white p-0 shadow dark:bg-slate-700">
            <p className="pt-6 text-lg font-bold uppercase">
              <span className="border-l-4 border-stone-600 px-4 text-stone-600">
                luyện tập dịch
              </span>
            </p>
            <TranslationQuiz lesson={supplementaryTranslation} />
          </div>
        </>
      )}

      {tab === 3 && <TranslationQuiz lesson={supplementaryTextTranslation} />}
    </div>
  );
}
