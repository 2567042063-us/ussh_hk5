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
          <p className="italic text-slate-500">{pinyin}</p>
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
            <h2 className="flex items-center text-xl font-semibold">
              <span className="mr-2 text-gray-500">1.</span>
              <span className="text-2xl text-stone-600">BNXH · 趋向补语</span>
            </h2>

            <div className="space-y-3">
              <div>
                <p>
                  <span className="text-stone-500">⭑.ᐟ</span>
                  <span className="ztai__zh ml-2 text-2xl text-sky-700">
                    开过来
                  </span>{" "}
                  <span className="text-sm italic text-slate-500">
                    kāi guòlai
                  </span>{" "}
                  <span className="text-sm text-slate-500">BNXH kép</span> –
                  chạy tới
                </p>
                <ExampleItem
                  pinyin="Zhèbiān zhènghǎo kāi guòlai yí liàng kōngchē."
                  translation="Đằng này vừa hay có một chiếc xe trống chạy tới."
                >
                  <p className="mt-1">
                    <span className="mx-2 text-stone-500">↳</span>
                    <span className="ztai__zh text-2xl">
                      这边正好<span className="text-sky-700">开过来</span>
                      一辆空车
                    </span>
                  </p>
                </ExampleItem>
              </div>
              <div>
                <p className="text-stone-700">
                  <span className="text-stone-500">⭑.ᐟ</span>
                  <span className="ztai__zh ml-2 text-2xl text-sky-700">
                    搬走
                  </span>{" "}
                  <span className="text-sm italic text-slate-500">bān zǒu</span>{" "}
                  <span className="text-sm text-slate-500">BNXH đơn</span> –
                  chuyển đi
                </p>

                <ExampleItem
                  pinyin="Zuìjìn yě bān zǒu le wǔ liù jiā, míngnián wǒmen jiā yě yào bān zǒu le."
                  translation="Gần đây cũng có 5, 6 nhà chuyển đi rồi, sang năm nhà mình cũng phải chuyển đi rồi."
                >
                  <p className="mt-1">
                    <span className="mx-2 text-stone-500">↳</span>
                    <span className="ztai__zh text-2xl">
                      最近也<span className="text-sky-700">搬走了</span>
                      五六家，明年我们家也要搬走了
                    </span>
                  </p>
                </ExampleItem>
              </div>
              <div>
                <p className="text-stone-700">
                  <span className="text-stone-500">⭑.ᐟ</span>
                  <span className="ztai__zh ml-2 text-2xl text-sky-700">
                    搬进……去
                  </span>{" "}
                  <span className="text-sm italic text-slate-500">
                    bān jìn……qù
                  </span>{" "}
                  <span className="text-sm text-slate-500">BNXH kép</span> –
                  chuyển vào đó
                </p>

                <ExampleItem
                  pinyin="Hěnduō rén dōu bān jìn lóufáng lǐ qù zhù le."
                  translation="Rất nhiều người đều chuyển vào ở chung cư rồi. "
                >
                  <p className="mt-1">
                    <span className="mx-2 text-stone-500">↳</span>
                    <span className="ztai__zh text-2xl">
                      很多人都<span className="text-sky-700">搬进</span>
                      楼房里<span className="text-sky-700">去</span>住了
                    </span>
                  </p>
                </ExampleItem>

                <ExampleItem
                  pinyin="Xīwàng kuài diǎnr bān jìn xiàndàihuà de lóufáng lǐ qù zhù."
                  translation="Hy vọng mau chóng chuyển vào chung cư hiện đại sống."
                >
                  <p>
                    <span className="mx-2 text-stone-500">↳</span>
                    <span className="ztai__zh text-2xl">
                      希望快点儿<span className="text-sky-700">搬进</span>
                      现代化的楼房里<span className="text-sky-700">去</span>住
                    </span>
                  </p>
                </ExampleItem>
              </div>
            </div>
          </section>

          {/* ===== 2. BNKQ · 结果补语 ===== */}
          <section className="mt-5">
            <h2 className="flex items-center text-xl font-semibold">
              <span className="mr-2 text-gray-500">2.</span>
              <span className="text-2xl text-stone-600">BNKQ · 结果补语</span>
            </h2>

            <div>
              <p>
                <span className="ztai__zh text-2xl">看见</span>{" "}
                <span className="text-sm italic text-slate-500">(kànjiàn)</span>{" "}
                và <span className="ztai__zh text-2xl">看到</span>{" "}
                <span className="text-sm italic text-slate-500">(kàndào)</span>{" "}
                – nhìn thấy
              </p>
              <p className="mt-2 bg-stone-100/90 p-1 font-mono text-sm text-stone-800">
                Động từ 看 (nhìn) + Bổ ngữ kết quả 见 / 到 (thấy).
              </p>
              <p className="mt-1">
                <strong>看见 vs 看到:</strong> Nhìn chung có thể thay thế cho
                nhau trong nhiều ngữ cảnh. Trong khẩu ngữ, hai từ thường dùng
                lẫn nhau.
                <br />
                <em>看见</em> nhấn mạnh kết quả{" "}
                <strong>nhìn thấy bằng mắt</strong> (kết quả của giác quan).{" "}
                <br />
                <em>看到</em> nhấn mạnh{" "}
                <strong>đã nhìn và nhận ra / tiếp nhận được</strong>, đôi khi
                mang nghĩa trừu tượng hơn (ví dụ: 看到希望 – nhìn thấy hy vọng).
              </p>
            </div>
          </section>

          {/* ===== 3. Trợ từ động thái 着 ===== */}
          <section className="mt-5">
            <h2 className="flex items-center text-xl font-semibold">
              <span className="mr-2 text-gray-500">3.</span>
              <span className="text-2xl text-stone-600">
                Trợ từ động thái 着
              </span>
            </h2>
            <div>
              <p>
                <span className="ztai__zh text-2xl">种着</span> /{" "}
                <span className="ztai__zh text-2xl">结着</span>{" "}
                <span className="text-sm italic text-slate-500">
                  (zhòngzhe / jiēzhe)
                </span>
              </p>
              <p className="mt-1">
                <code>động từ + 着</code> để biểu thị{" "}
                <strong>trạng thái đang tiếp diễn / tồn tại</strong> của một
                hành động hoặc sự vật, thường dùng để <strong>miêu tả</strong>{" "}
                một tình huống đang diễn ra.
              </p>
              <p className="mt-1 bg-slate-50 p-3 text-sm text-slate-700">
                <em>种着</em> (zhòngzhe): đang trồng. <br />
                <em>结着</em> (jiēzhe): đang kết trái.
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Khác với <strong>正在</strong> (đang): 正在 nhấn mạnh hành động
                đang xảy ra tại thời điểm nói; 着 nhấn mạnh{" "}
                <strong>trạng thái kéo dài</strong>
              </p>
            </div>
          </section>

          {/* ===== 4. 越 + Động từ + 越 + Tính từ ===== */}
          <section className="mt-5">
            <h2 className="flex items-center text-xl font-semibold">
              <span className="mr-2 text-gray-500">4.</span>
              <span className="text-2xl text-stone-600">
                越 + Động từ + 越 + Tính từ
              </span>
            </h2>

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
          </section>
        </div>
      </div>
    </div>
  );
}
