"use client";

import React, { useState } from "react";

interface ExampleItem {
  id: number;
  title: string;
  zh: React.ReactNode;
  pinyin: string;
  meaning: string;
  note?: React.ReactNode;
}

const EXAMPLES: ExampleItem[] = [
  {
    id: 1,
    title: '1. Khoe "chiến lợi phẩm" sau khi đi shopping',
    zh: (
      <>
        看看我今天的<span className="text-red-600">收获</span>
        ，买了好多好看的衣服和化妆品！
      </>
    ),
    pinyin:
      "Kànkan wǒ jīntiān de shōuhuò, mǎi le hǎo duō hǎokàn de yīfu hé huàzhuāngpǐn!",
    meaning:
      "Nhìn xem chiến lợi phẩm hôm nay của tui nè, mua được nhiều quần áo và đồ trang điểm đẹp lắm!",
  },
  {
    id: 2,
    title: "2. Hỏi bạn bè xem có mua được gì không",
    zh: (
      <>
        你今天去逛街有什么<span className="text-red-600">收获</span>
        没？快给我看看！
      </>
    ),
    pinyin: "Nǐ jīntiān qù guàngjiē yǒu shéme shōuhuò méi? Kuài gěi wǒ kànkan!",
    meaning:
      'Hôm nay mày đi dạo phố có "thu hoạch" (mua) được gì không? Mau cho tui xem nào!',
  },
  {
    id: 3,
    title: "3. Nhấn mạnh việc mua được rất nhiều đồ (cụm từ rất hay dùng)",
    zh: (
      <>
        这次去超市真是<span className="text-red-600">收获满满</span>
        ，买了一大堆零食和日用品。
      </>
    ),
    pinyin:
      "Zhè cì qù chāoshì zhēn shì shōuhuò mǎnmǎn, mǎi le yī dà duī língshí hé rìyòngpǐn.",
    meaning:
      'Lần này đi siêu thị đúng là "thu hoạch đầy túi" (được nhiều lắm), mua cả một đống đồ ăn vặt với đồ dùng hàng ngày.',
    note: (
      <>
        💡 <span className="font-semibold">Ghi chú:</span> &ldquo;
        <span className="ztai__zh text-[1.15em] font-medium text-red-600">
          收获满满
        </span>
        &rdquo;{" "}
        <span className="font-medium text-sky-700">(shōuhuò mǎnmǎn)</span> là
        cụm từ cực kỳ phổ biến trong khẩu ngữ, mang nghĩa &ldquo;được nhiều
        lắm&rdquo;, &ldquo;không đi tay không&rdquo;.
      </>
    ),
  },
  {
    id: 4,
    title: "4. Nói về việc săn sale, mua sắm dịp lễ (như 11/11)",
    zh: (
      <>
        这次双十一我的<span className="text-red-600">收获</span>
        可太多了，全是一些打折的好东西，拆快递拆到手软！
      </>
    ),
    pinyin:
      "Zhè cì Shuāngshíyī wǒ de shōuhuò kě tài duō le, quán shì yìxiē dǎzhé de hǎo dōngxi, chāi kuàidì chāi dào shǒu ruǎn!",
    meaning:
      "Đợt 11/11 này chiến lợi phẩm của tui nhiều lắm, toàn đồ tốt đang giảm giá, bóc kiện hàng (giao đồ) đến mềm cả tay!",
  },
  {
    id: 5,
    title:
      '5. Cách nói ngắn gọn, suồng sã hơn nữa (kiểu "tui mua được nhiều đồ lắm")',
    zh: (
      <>
        今天出门真是<span className="text-red-600">大丰收</span>
        ，买了一堆东西回来！
      </>
    ),
    pinyin: "Jīntiān chūmén zhēn shì dà fēngshōu, mǎi le yì duī dōngxi huílai!",
    meaning: 'Hôm nay ra ngoài đúng là "bội thu", mua một đống đồ mang về!',
  },
];

export default function Shouhuo() {
  const [openIds, setOpenIds] = useState<Record<number, boolean>>({});

  const allOpen = EXAMPLES.every((item) => openIds[item.id]);

  const toggleAll = () => {
    const nextState = !allOpen;
    const updated: Record<number, boolean> = {};
    EXAMPLES.forEach((item) => {
      updated[item.id] = nextState;
    });
    setOpenIds(updated);
  };

  const toggleOne = (id: number) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="w-full rounded-sm border border-slate-200 bg-white p-6 text-slate-800 sm:p-8">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            <span className="ztai__zh text-[1.25em] text-red-600">收获</span>{" "}
            <span className="text-lg font-medium text-sky-700 sm:text-xl">
              (shōuhuò)
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          {allOpen ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
        </button>
      </header>

      {/* Giới thiệu */}
      <div className="mt-5 rounded-sm border border-slate-200 bg-slate-50 px-5 py-4 text-base leading-relaxed text-slate-700">
        Trong khẩu ngữ tiếng Trung, &ldquo;
        <span className="ztai__zh text-[1.15em] font-semibold text-red-600">
          收获
        </span>
        &rdquo; <span className="font-medium text-sky-700">(shōuhuò)</span>{" "}
        không chỉ dùng cho &ldquo;thu hoạch&rdquo; nông nghiệp, mà còn rất
        thường được giới trẻ dùng để chỉ{" "}
        <span className="font-semibold text-slate-900">
          &ldquo;chiến lợi phẩm&rdquo;
        </span>
        ,{" "}
        <span className="font-semibold text-slate-900">
          &ldquo;những thứ mua được&rdquo;
        </span>{" "}
        hoặc{" "}
        <span className="font-semibold text-slate-900">
          &ldquo;thành quả&rdquo;
        </span>{" "}
        sau một chuyến đi mua sắm, đi chơi.
      </div>

      {/* Danh sách ví dụ */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Ví dụ:</h3>
          <span className="text-xs text-slate-400 sm:text-sm">
            (Nhấn vào từng câu để xem Pinyin &amp; dịch)
          </span>
        </div>

        <ul className="space-y-4">
          {EXAMPLES.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <li
                key={item.id}
                className="rounded-sm border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
              >
                <div className="text-sm font-medium text-slate-500">
                  {item.title}
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleOne(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleOne(item.id);
                    }
                  }}
                  className={`-mx-2 mt-1.5 cursor-pointer rounded-lg px-2 py-1 transition-colors hover:bg-slate-50 ${
                    isOpen ? "bg-slate-50/90" : ""
                  }`}
                  title="Nhấn để xem Pinyin & nghĩa tiếng Việt"
                >
                  <div className="ztai__zh text-xl leading-relaxed text-slate-900 sm:text-2xl">
                    {item.zh}
                  </div>

                  {isOpen && (
                    <div className="mt-2 space-y-1 border-l-2 border-sky-400 pl-3 text-sm leading-relaxed sm:text-base">
                      <div className="font-medium text-sky-700">
                        {item.pinyin}
                      </div>
                      <div className="text-slate-600">{item.meaning}</div>
                    </div>
                  )}
                </div>

                {item.note && (
                  <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
                    {item.note}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
