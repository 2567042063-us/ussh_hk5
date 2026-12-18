"use client";

import React, { useState } from "react";

type TabKey = "shouhuo" | "banshengbushu";

interface ExampleItem {
  id: number;
  title: string;
  zh: React.ReactNode;
  pinyin: string;
  meaning: string;
  note?: React.ReactNode;
}

interface VocabTabData {
  key: TabKey;
  label: string;
  word: string;
  pinyin: string;
  intro: React.ReactNode;
  examples: ExampleItem[];
  extraNote?: React.ReactNode;
}

const SHOUHUO_EXAMPLES: ExampleItem[] = [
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

const BANSHENGBUSHU_EXAMPLES: ExampleItem[] = [
  {
    id: 1,
    title: "1. Đồ ăn sống sượng, chưa chín hẳn (nghĩa gốc)",
    zh: (
      <>
        这锅饭煮得<span className="text-red-600">半生不熟</span>
        的，根本没法吃。
      </>
    ),
    pinyin: "Zhè guō fàn zhǔ de bànshēng-bùshú de, gēnběn méifǎ chī.",
    meaning:
      "Nồi cơm này nấu nửa sống nửa chín (sống sượng), căn bản là không thể ăn được.",
    note: (
      <div className="space-y-1">
        Có thể thay bằng{" "}
        <span className="ztai__zh text-xl text-red-600">没熟透</span>{" "}
        <span className="ztai__py text-sky-700">「 méi shútòu 」</span> – chưa
        chín kỹ.
      </div>
    ),
  },
  {
    id: 2,
    title: "2. Kiến thức mơ hồ, kỹ năng chưa thành thạo, hiểu lơ mơ",
    zh: (
      <>
        他的英语说得<span className="text-red-600">半生不熟</span>
        的，还不能胜任这份工作。
      </>
    ),
    pinyin:
      "Tā de Yīngyǔ shuō de bànshēng-bùshú de, hái bù néng shèngrèn zhè fèn gōngzuò.",
    meaning:
      "Tiếng Anh của anh ấy nói còn lơ mơ (chưa thành thạo), vẫn chưa thể đảm đương nổi công việc này.",
    note: (
      <div className="space-y-1">
        <div>
          ⚠️ <span className="font-medium text-amber-800">Không phù hợp</span>{" "}
          thay bằng
          <span className="ztai__zh text-lg"> 半懂不懂:</span> khi đi với động
          từ <span className="ztai__zh text-lg">说</span> (nói).
          <br />
          Nếu muốn nói &ldquo;nghe tiếng Anh câu hiểu câu không&rdquo; thì mới
          dùng <span className="ztai__zh text-lg">他的英语听得半懂不懂的</span>.
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "3. Đọc/học nhưng nội dung chưa thấm được bao nhiêu",
    zh: (
      <>
        这本书我只看了个<span className="text-red-600">半生不熟</span>。
      </>
    ),
    pinyin: "Zhè běn shū wǒ zhǐ kàn le ge bànshēng-bùshú.",
    meaning:
      "Cuốn sách này tôi mới xem qua loa, chưa thấm (chưa nắm) được bao nhiêu.",
    note: (
      <div className="space-y-1">
        <span className="ztai__zh text-xl text-red-600">半懂不懂</span>{" "}
        <span className="ztai__py text-sky-700">「 bàndǒng bùdǒng 」</span> –
        hiểu lơ mơ <br />
        <span className="ztai__zh text-xl text-red-600">似懂非懂</span>{" "}
        <span className="ztai__py text-sky-700">「 sìdǒng fēidǒng 」</span> –
        như hiểu như không, lơ mơ
        <br />
        <span className="ztai__zh text-xl text-red-600">一知半解</span>{" "}
        <span className="ztai__py text-sky-700">「 yìzhī bànjiě 」</span> – hiểu
        sơ sài, chưa thấu đáo.
      </div>
    ),
  },
  {
    id: 4,
    title: "4. Mối quan hệ quen biết xã giao, không thân cũng không lạ",
    zh: (
      <>
        我和他只是<span className="text-red-600">半生不熟</span>
        的关系，不好意思开口向他借钱。
      </>
    ),
    pinyin:
      "Wǒ hé tā zhǐshì bànshēng-bùshú de guānxi, bù hǎoyìsi kāikǒu xiàng tā jiè qián.",
    meaning:
      "Tôi và anh ấy chỉ quen biết xã giao (không thân không lạ), nên không tiện mở lời mượn tiền.",
    note: (
      <div className="space-y-1">
        <span className="ztai__zh text-xl text-red-600">点头之交</span>{" "}
        <span className="ztai__py text-sky-700">「 diǎntóu zhī jiāo 」</span> –
        người quen xã giao, gặp nhau chỉ gật đầu chào <br />
        <span className="ztai__zh text-xl text-red-600">泛泛之交</span>{" "}
        <span className="ztai__py text-sky-700">「 fànfàn zhī jiāo 」</span> –
        bạn bè xã giao bình thường <br />
        <span className="ztai__zh text-xl text-red-600">不太熟</span>{" "}
        <span className="ztai__py text-sky-700">「 bú tài shú 」</span> – không
        thân lắm.
      </div>
    ),
  },
];

const VOCAB_TABS: Record<TabKey, VocabTabData> = {
  shouhuo: {
    key: "shouhuo",
    label: "收获",
    word: "收获",
    pinyin: "shōuhuò",
    intro: (
      <>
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
      </>
    ),
    examples: SHOUHUO_EXAMPLES,
  },
  banshengbushu: {
    key: "banshengbushu",
    label: "半生不熟",
    word: "半生不熟",
    pinyin: "bànshēng-bùshú",
    intro: (
      <>
        Thành ngữ &ldquo;
        <span className="ztai__zh text-[1.15em] font-semibold text-red-600">
          半生不熟
        </span>
        &rdquo;{" "}
        <span className="font-medium text-sky-700">(bànshēng-bùshú)</span> nghĩa
        gốc chỉ{" "}
        <span className="font-semibold text-slate-900">
          đồ ăn nấu nửa sống nửa chín, còn sượng
        </span>
        . Ngoài ra, nó còn dùng theo nghĩa bóng để chỉ{" "}
        <span className="font-semibold text-slate-900">
          kiến thức/kỹ năng còn lơ mơ, chưa thành thạo
        </span>
        , hoặc{" "}
        <span className="font-semibold text-slate-900">
          mối quan hệ nửa quen nửa lạ (xã giao)
        </span>
        .
      </>
    ),
    examples: BANSHENGBUSHU_EXAMPLES,
    extraNote: (
      <>
        <span className="ztai__zh text-[1.1em] font-medium text-red-600">
          半生不熟
        </span>{" "}
        dùng được cho{" "}
        <span className="font-medium text-slate-900">
          đồ ăn, kỹ năng, sách vở, quan hệ người với người
        </span>
        .
        <br />
        <span className="ztai__zh text-[1.1em] font-medium text-red-600">
          半懂不懂
        </span>{" "}
        <span className="font-medium text-sky-700">(bàndǒng bùdǒng)</span> chỉ
        xoay quanh việc{" "}
        <span className="font-medium text-slate-900">
          nghe / đọc / hiểu nội dung một cách sơ sơ, lơ mơ
        </span>{" "}
        (như câu số 3).
      </>
    ),
  },
};

const TAB_ORDER: TabKey[] = ["shouhuo", "banshengbushu"];

export default function Shouhuo() {
  const [activeTab, setActiveTab] = useState<TabKey>("shouhuo");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const currentData = VOCAB_TABS[activeTab];
  const makeKey = (id: number) => `${activeTab}-${id}`;

  // const allOpen = currentData.examples.every((item) =>
  //   Boolean(openIds[makeKey(item.id)]),
  // );

  // const toggleAll = () => {
  //   const nextState = !allOpen;
  //   setOpenIds((prev) => {
  //     const updated = { ...prev };
  //     currentData.examples.forEach((item) => {
  //       updated[makeKey(item.id)] = nextState;
  //     });
  //     return updated;
  //   });
  // };

  const toggleOne = (id: number) => {
    const key = makeKey(id);
    setOpenIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="w-full rounded-sm px-3 pt-2 text-slate-800">
      {/* Tabs */}
      <div className="mb-5">
        <div
          role="tablist"
          aria-label="Chọn từ vựng"
          className="inline-flex rounded-lg bg-stone-100 p-1 dark:bg-slate-800"
        >
          {TAB_ORDER.map((tabKey) => {
            const tab = VOCAB_TABS[tabKey];
            const isActive = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tabKey)}
                className={`text-md inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 transition-colors ${
                  isActive
                    ? "shadow-xs bg-white text-stone-900 dark:bg-slate-700 dark:text-white"
                    : "text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <span>
                  <span className="ztai__zh text-xl">{tab.label}</span>{" "}
                  <span className="opacity-70">({tab.pinyin})</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Header */}
      {/* <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4"> */}
      {/* <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            <span className="ztai__zh text-[1.25em] text-red-600">
              {currentData.word}
            </span>{" "}
            <span className="text-lg font-medium text-sky-700 sm:text-xl">
              ({currentData.pinyin})
            </span>
          </h2>
        </div> */}

      {/* <button
          type="button"
          onClick={toggleAll}
          className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          {allOpen ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
        </button> */}
      {/* </header> */}

      {/* Giới thiệu */}
      <div className="mt-5 rounded-sm border border-slate-200 bg-slate-50 px-5 py-4 text-base leading-relaxed text-slate-700">
        {currentData.intro}
      </div>

      {currentData.extraNote && (
        <div className="mt-4 rounded-sm border border-amber-200 bg-amber-50/70 px-5 py-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
          {currentData.extraNote}
        </div>
      )}

      {/* Danh sách ví dụ */}
      <div className="mt-6">
        {/* <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Ví dụ:</h3>
          <span className="text-xs text-slate-400 sm:text-sm">
            (Nhấn vào từng câu để xem Pinyin &amp; dịch)
          </span>
        </div> */}

        <ul className="space-y-4">
          {currentData.examples.map((item) => {
            const isOpen = Boolean(openIds[makeKey(item.id)]);
            return (
              <li
                key={item.id}
                className="border-b border-dashed border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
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
