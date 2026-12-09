"use client";

import { useState } from "react";

interface ExampleItemProps {
  children: React.ReactNode;
  pinyin: string;
  translation: string;
}
function ExampleItem({ children, pinyin, translation }: ExampleItemProps) {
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

export default function GrammarExplanation() {
  return (
    <div className="px-6">
      <div className="my-5 rounded-sm border border-stone-200 bg-white">
        <p className="border-l-3 mt-4 border-stone-600 px-4 text-lg font-semibold text-stone-700">
          Giải thích Ngữ pháp
        </p>

        <div className="p-4">
          {/* ===== 1. BNXH · 趋向补语 ===== */}
          <section>
            <div className="ztai__zh mb-3 text-xl font-semibold text-gray-900">
              <h2 className="relative inline-block">
                <span className="pl-3 pr-5">
                  <span className="mr-2">1.</span>
                  <span className="text-2xl">
                    Tại sao 准备 lại đứng trước 在圣诞节前 ?
                  </span>
                </span>
                <span className="bg-linear-to-r bg-size-[160%_auto] absolute -bottom-1 left-0 h-0.5 w-full from-sky-400 via-yellow-400 to-sky-400"></span>
              </h2>
            </div>

            <div className="space-y-3">
              <div className="text-stone-900">
                <ExampleItem
                  pinyin="wǒmen bān zhǔnbèi zài Shèngdànjié qián jǔxíng yí ge liánhuān wǎnhuì"
                  translation="Lớp chúng tôi dự định tổ chức một buổi liên hoan tối trước Giáng sinh."
                >
                  <p className="mt-1">
                    <span className="mx-2 text-stone-500">↳</span>
                    <span className="ztai__zh text-2xl">
                      我们班<span className="text-sky-700">准备</span>
                      在圣诞节前举行一个联欢晚会。
                    </span>
                  </p>
                </ExampleItem>

                <p className="mt-5 text-lg leading-relaxed">
                  Vì lúc này
                  <span className="ztai__zh mx-2 font-semibold">准备</span>
                  đóng vai trò là <strong>động từ năng nguyện</strong>.
                </p>

                {/* <!-- Phân tích cấu trúc --> */}
                <p className="ztai__zh text-2xl font-medium leading-relaxed">
                  我们班<span className="bg-yellow-200 px-1">准备</span>
                  <span className="bg-cyan-200 px-1">在圣诞节前</span>
                  <span className="text-sky-800">举行</span>一个联欢晚会。
                </p>

                {/* <!-- Chú thích cấu trúc --> */}
                <div className="flex flex-wrap items-center gap-x-1 gap-y-3 font-mono text-sm">
                  <span>Chủ ngữ</span>
                  <span>+</span>
                  <span className="rounded-sm bg-yellow-200 py-1 font-semibold">
                    động từ năng nguyện
                  </span>
                  <span>+</span>
                  <span className="rounded-sm bg-cyan-200 py-1 font-semibold">
                    trạng ngữ thời gian
                  </span>
                  <span>+</span>
                  <span className="font-semibold text-sky-800">
                    động từ chính
                  </span>
                  <span>+</span>
                  <span>tân ngữ</span>
                </div>
              </div>
            </div>
          </section>

          {/* ===== 5. 越 + Động từ + 越 + Tính từ ===== */}
          {/* <section className="mt-10">
            <div className="ztai__zh mb-3 text-xl font-semibold text-gray-900">
              <h2 className="relative inline-block">
                <span className="pl-3 pr-5">
                  <span className="mr-2">5.</span>
                  <span className="text-2xl">越 + Động từ + 越 + Tính từ</span>
                </span>
                <span className="bg-linear-to-r bg-size-[160%_auto] absolute -bottom-1 left-0 h-0.5 w-full from-sky-400 via-yellow-400 to-sky-400"></span>
              </h2>
            </div>

            <div className="space-y-3">
              <p>
                <span className="ztai__zh text-2xl">越来越多</span>{" "}
                <span className="text-sm italic text-slate-500">
                  (yuè lái yuè duō)
                </span>{" "}
                – ngày càng nhiều
              </p>
              <p>
                <span className="ztai__zh text-2xl">越来越少</span>{" "}
                <span className="text-sm italic text-slate-500">
                  (yuè lái yuè shǎo)
                </span>{" "}
                – ngày càng ít
              </p>
              <p>
                <span className="ztai__zh text-2xl">越盖越多</span>{" "}
                <span className="text-sm italic text-slate-500">
                  (yuè gài yuè duō)
                </span>{" "}
                – càng xây càng nhiều
              </p>

              <p>
                <span className="ztai__zh text-2xl">越建越漂亮</span>{" "}
                <span className="text-sm italic text-slate-500">
                  (yuè jiàn yuè piàoliang)
                </span>{" "}
                – càng xây càng đẹp
              </p>

              <div className="bg-slate-50 p-3 text-sm text-slate-700">
                <p>
                  <strong>So sánh 越盖越多 và 越建越漂亮:</strong>
                </p>
                <p className="mt-1">
                  盖 (gài) và 建 (jiàn) đều có nghĩa là “xây”, nhưng{" "}
                  <strong>
                    không phải lúc nào cũng thay thế cho nhau hoàn toàn
                  </strong>
                  :
                </p>
                <ul className="ml-5 mt-2 list-disc space-y-1">
                  <li>
                    <strong>盖 (gài)</strong>: thường dùng cho{" "}
                    <strong>nhà cửa, công trình dân dụng nhỏ</strong>, mang tính
                    khẩu ngữ. Ví dụ: 盖房子 (xây nhà), 盖楼 (xây nhà lầu). Trong
                    越盖越多, 盖 ám chỉ việc xây nhà/công trình nói chung, nhấn
                    mạnh <strong>số lượng</strong> công trình tăng lên.
                  </li>
                  <li>
                    <strong>建 (jiàn)</strong>: trang trọng hơn, thường dùng cho{" "}
                    <strong>công trình lớn, cơ sở hạ tầng, thành phố</strong>.
                    Ví dụ: 建桥 (xây cầu), 建城市 (xây dựng thành phố). Trong
                    越建越漂亮, 建 ám chỉ việc xây dựng/quy hoạch (thành phố,
                    khu vực), nhấn mạnh <strong>chất lượng/thẩm mỹ</strong>.
                  </li>
                </ul>
                <p className="mt-2">
                  Trong nhiều ngữ cảnh nói về xây nhà, có thể thay 盖 bằng 建 và
                  ngược lại, nhưng sắc thái khác nhau: <em>盖</em> thiên về khẩu
                  ngữ, xây dựng cụ thể; <em>建</em> trang trọng hơn, quy mô hơn.
                </p>
              </div>
            </div>
          </section> */}
        </div>
      </div>
    </div>
  );
}
