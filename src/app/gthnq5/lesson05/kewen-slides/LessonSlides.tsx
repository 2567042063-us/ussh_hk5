"use client";

import React, { useState } from "react";
import { Deck, Slide } from "@revealjs/react";

import "reveal.js/reveal.css";

interface SlideFrameProps {
  title?: React.ReactNode;
  titlePinyin?: string;
  titleMeaning?: string;
  children: React.ReactNode;
}

/**
 * Khung slide nền trắng tối giản, sạch sẽ, dễ đọc.
 */
function SlideFrame({
  title,
  titlePinyin,
  titleMeaning,
  children,
}: SlideFrameProps) {
  const [showTitleInfo, setShowTitleInfo] = useState(false);
  const canToggleTitle = Boolean(titlePinyin || titleMeaning);

  return (
    <div className="h-167.5 w-300 mx-auto flex flex-col bg-white px-14 py-10 text-left text-slate-800">
      {title && (
        <header className="mb-5 shrink-0">
          <div
            role={canToggleTitle ? "button" : undefined}
            tabIndex={canToggleTitle ? 0 : undefined}
            onClick={() => canToggleTitle && setShowTitleInfo((prev) => !prev)}
            onKeyDown={(e) => {
              if (canToggleTitle && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                setShowTitleInfo((prev) => !prev);
              }
            }}
            className={
              canToggleTitle
                ? "cursor-pointer rounded-lg py-1 transition-colors hover:bg-slate-50"
                : ""
            }
            title={
              canToggleTitle
                ? "Nhấn để xem Pinyin & nghĩa của từ khóa"
                : undefined
            }
          >
            <h1 className="text-center text-[50px] font-medium tracking-wide text-slate-900">
              {typeof title === "string" ? (
                <span className="ztai__zh text-[1.25em]">{title}</span>
              ) : (
                title
              )}
            </h1>
            {showTitleInfo && canToggleTitle && (
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 text-[20px] font-normal">
                {titlePinyin && (
                  <span className="font-medium text-sky-700">
                    {titlePinyin}
                  </span>
                )}
                {titleMeaning && (
                  <span className="text-slate-600">— {titleMeaning}</span>
                )}
              </div>
            )}
          </div>
          <div className="mt-3 h-[1.5px] w-full bg-slate-200" />
        </header>
      )}
      <div className="flex flex-1 flex-col justify-start overflow-y-auto pr-2">
        {children}
      </div>
    </div>
  );
}

function BulletItem({
  children,
  chinese = false,
}: {
  children: React.ReactNode;
  chinese?: boolean;
}) {
  return (
    <li className="flex items-start gap-4 text-[32px]">
      <span className="mt-3.5 h-3 w-3 shrink-0 rounded-full bg-slate-400" />
      <div className={`flex-1 ${chinese ? "ztai__zh text-[1.25em]" : ""}`}>
        {children}
      </div>
    </li>
  );
}

/**
 * Bọc câu / cụm từ tiếng Trung để click vào sẽ hiện Pinyin & Tiếng Việt.
 */
function ClickableZh({
  children,
  pinyin,
  meaning,
  className = "",
  compact = false,
}: {
  children: React.ReactNode;
  pinyin: string;
  meaning?: string;
  className?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setOpen((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((prev) => !prev);
        }
      }}
      className={`-mx-2 cursor-pointer rounded-lg px-2 py-0.5 transition-colors hover:bg-slate-50 ${
        open ? "bg-slate-50/90" : ""
      } ${className}`}
      title="Nhấn để xem Pinyin & nghĩa tiếng Việt"
    >
      <div>{children}</div>
      {open && (
        <div
          className={`mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-l-2 border-sky-400 pl-3 font-sans ${
            compact ? "text-[18px] leading-snug" : "text-[20px] leading-snug"
          }`}
        >
          <span className="font-medium text-sky-700">{pinyin}</span>
          {meaning && <span className="text-slate-600">— {meaning}</span>}
        </div>
      )}
    </div>
  );
}

/**
 * Hình minh họa SVG chú nhím cho slide 左顾右盼
 */
function HedgehogIllustration() {
  return (
    <div className="relative flex select-none flex-col items-center justify-center">
      <div className="mb-1 flex w-64 justify-between px-2 text-[28px] font-bold text-slate-600">
        <span className="ztai__zh -rotate-12 text-[1.25em]">左盼</span>
        <span className="ztai__zh rotate-12 text-[1.25em]">右盼</span>
      </div>
      <svg
        viewBox="0 0 260 220"
        className="h-60 w-64"
        aria-label="左顾右盼 illustration"
      >
        <path
          d="M65 85 L52 60 L78 65 L75 38 L100 52 L112 24 L132 45 L155 24 L165 50 L192 38 L186 64 L212 62 L195 86 L216 104 L196 118 L206 142 L182 150 L62 155 L46 135 L64 115 Z"
          fill="#8ad07c"
          stroke="#475569"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M52 108 C42 108, 36 122, 48 134 C58 144, 72 146, 82 145 L72 204 L178 204 C182 184, 186 164, 182 145 C186 125, 182 95, 165 82 C145 68, 108 68, 86 85 C74 94, 65 108, 52 108 Z"
          fill="#e3f16b"
          stroke="#475569"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M180 148 C198 152, 200 176, 178 178"
          fill="#e3f16b"
          stroke="#475569"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="43" cy="112" r="5" fill="#9b7c6e" />
        <ellipse
          cx="145"
          cy="122"
          rx="10"
          ry="6"
          fill="#c78a78"
          opacity="0.65"
        />
        <circle cx="88" cy="106" r="4" fill="#334155" />
        <circle cx="155" cy="108" r="4" fill="#334155" />
        <path
          d="M112 145 C102 125, 98 96, 110 86 C122 76, 130 94, 124 118 C120 132, 122 144, 122 144"
          fill="#e3f16b"
          stroke="#475569"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M36 124 Q105 144 174 128"
          fill="none"
          stroke="#64748b"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M32 135 Q98 156 168 142"
          fill="none"
          stroke="#64748b"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

interface ReorderQuestion {
  id: number;
  prompt: string;
  answer: string;
  pinyin: string;
  translation: string;
  explanation: string;
}

const REORDER_QUESTIONS: ReorderQuestion[] = [
  {
    id: 1,
    prompt:
      "1. 然后 / 坐 / 个 / 先 / 他 / 跟 / 老师 / 打 / 招呼 / 了 / 才 / 下 / 各位 / 。 / ，",
    answer: "他先跟各位老师打了个招呼，然后才坐下。",
    pinyin: "Tā xiān gēn gèwèi lǎoshī dǎle ge zhāohu, ránhòu cái zuòxià.",
    translation: "Anh ấy chào các thầy cô giáo trước rồi mới ngồi xuống.",
    explanation:
      "Cấu trúc nối tiếp «先……，然后才……» (làm việc A trước, sau đó mới làm việc B). Động từ ly hợp «打招呼» tách ra chèn «了个» vào giữa thành «打了个招呼».",
  },
  {
    id: 2,
    prompt: "2. 几乎 / 了 / 的 / 会议 / 那天 / 我 / 迟到 / 。",
    answer: "那天的会议我几乎迟到了。",
    pinyin: "Nà tiān de huìyì wǒ jīhū chídàole.",
    translation: "Cuộc họp hôm đó tôi suýt nữa thì đến muộn.",
    explanation:
      "«那天的会议» làm đề ngữ đứng đầu câu. Phó từ «几乎» (suýt nữa) bổ nghĩa trực tiếp cho động từ «迟到了» — lưu ý không thêm «的» trước động từ (tránh viết nhầm «几乎的迟到»).",
  },
  {
    id: 3,
    prompt:
      "3. 小 / 进入 / 工作 / 他 / 一 / 家 / 了 / 两年 / 才 / 这家 / 外企 / 在 / 先 / 公司 / 之后 / ， / 。",
    answer: "他先在一家小公司工作了两年之后，才进入这家外企。",
    pinyin:
      "Tā xiān zài yì jiā xiǎo gōngsī gōngzuòle liǎng nián zhīhòu, cái jìnrù zhè jiā wàiqǐ.",
    translation:
      "Anh ấy làm việc tại một công ty nhỏ hai năm trước, sau đó mới vào doanh nghiệp nước ngoài này.",
    explanation:
      "Cấu trúc «先 + [nơi chốn: 在一家小公司] + 工作了 + [thời lượng: 两年] + 之后，才……». Trạng ngữ nơi chốn đứng trước động từ, bổ ngữ thời lượng «两年» đứng sau «工作了».",
  },
  {
    id: 4,
    prompt:
      "4. 因此 / 问题 / 的 / 遇到 / 他总 / 不懂 / 主动 / 老师 / 请教 / 进步 / 能 / 向 / 很快 / 得 / 。 / ， / ，",
    answer: "遇到不懂的问题，他总主动向老师请教，因此能进步得很快。",
    pinyin:
      "Yùdào bù dǒng de wèntí, tā zǒng zhǔdòng xiàng lǎoshī qǐngjiào, yīncǐ néng jìnbù de hěn kuài.",
    translation:
      "Gặp vấn đề chưa hiểu, anh ấy luôn chủ động thỉnh giáo thầy cô, vì thế có thể tiến bộ rất nhanh.",
    explanation:
      "Cụm «主动向老师请教» dùng cấu trúc «向 + ai + 请教» (xin chỉ giáo từ ai), chú ý giữ đủ «主动» và «向». Vế cuối dùng liên từ «因此» (vì vậy) + bổ ngữ trình độ «进步得很快».",
  },
];

export default function ChineseLessonSlides() {
  const [showFillBlankAnswer, setShowFillBlankAnswer] = useState(false);
  const [openReorderIds, setOpenReorderIds] = useState<Record<number, boolean>>(
    {},
  );

  const allReorderOpen = REORDER_QUESTIONS.every((q) => openReorderIds[q.id]);

  const toggleAllReorder = () => {
    const nextState = !allReorderOpen;
    const updated: Record<number, boolean> = {};
    REORDER_QUESTIONS.forEach((q) => {
      updated[q.id] = nextState;
    });
    setOpenReorderIds(updated);
  };

  const toggleOneReorder = (id: number) => {
    setOpenReorderIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const fillBlankAnswers = ["犹豫", "熟悉", "推辞", "平淡", "同时", "没准儿"];

  const renderBlank = (index: number, numberLabel: string) => {
    if (showFillBlankAnswer) {
      return (
        <span className="mx-0 inline-block border-b-2 border-red-600 px-2 font-semibold text-red-600">
          {fillBlankAnswers[index]}
        </span>
      );
    }
    return (
      <span className="mx-2 inline-block min-w-20 border-b-2 border-slate-700 text-center">
        {numberLabel}
      </span>
    );
  };

  return (
    <div
      className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-white"
      style={
        {
          "--r-link-color": "#334155",
          "--r-main-color": "#1e293b",
        } as React.CSSProperties
      }
    >
      <Deck
        config={{
          embedded: true,
          keyboardCondition: "focused",
          width: 1280,
          height: 720,
          margin: 0.03,
          hash: false,
          controls: true,
          progress: true,
          slideNumber: "c/t",
          transition: "slide",
          center: true,
        }}
      >
        {/* SLIDE 1: 路 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="路" titlePinyin="lù" titleMeaning="con đường">
            <ul className="mt-4 space-y-7">
              <BulletItem chinese>
                <ClickableZh
                  pinyin="tiáo / dào"
                  meaning="Lượng từ dùng cho con đường (一条路 / 一道……)"
                >
                  条 / 道
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh pinyin="zǒulù" meaning="Đi bộ">
                  走路
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  pinyin="lùchéng yáoyuǎn / qiánfāng de lù / màncháng de lù"
                  meaning="Chặng đường xa xôi / con đường phía trước / con đường dài đằng đẵng"
                >
                  路程遥远 / 前方的路 / 漫长的路
                </ClickableZh>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 2: 熟悉 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="熟悉"
            titlePinyin="shúxī"
            titleMeaning="quen thuộc, nắm rõ"
          >
            <ul className="mt-4 space-y-7">
              <BulletItem chinese>
                <ClickableZh
                  pinyin="shúxī de miànkǒng / shúxī de rén (shúrén) / shúxī de dìfang"
                  meaning="Gương mặt quen thuộc / người quen / nơi quen thuộc"
                >
                  熟悉的面孔 / 熟悉的人（熟人）/ 熟悉的地方
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  pinyin="shúxī ≠ mòshēng"
                  meaning="Quen thuộc ≠ Xa lạ"
                >
                  熟悉 ≠ 陌生
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  pinyin="Shúxī de dìfang shǎole nàxiē shúxī de miànkǒng yě biànde mòshēng."
                  meaning="Nơi quen thuộc vắng bóng những gương mặt quen thuộc ấy cũng trở nên xa lạ."
                >
                  熟悉的地方少了那些熟悉的面孔也变得陌生。
                </ClickableZh>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 3: 左顾右盼 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="左顾右盼"
            titlePinyin="zuǒgù-yòupàn"
            titleMeaning="nhìn ngang ngó dọc; nhìn trước ngó sau (do dự)"
          >
            <div className="mt-2 grid grid-cols-12 items-center gap-6">
              <div className="col-span-4 flex justify-center">
                <HedgehogIllustration />
              </div>
              <div className="col-span-8">
                <ul className="space-y-5">
                  <BulletItem chinese>
                    <ClickableZh
                      compact
                      pinyin="Zhèngbù zǒu shí yào xiàng qián kàn, bù néng zuǒgù-yòupàn de."
                      meaning="Khi đi đều bước phải nhìn thẳng về phía trước, không được nhìn ngang ngó dọc."
                    >
                      正步走时要向前看，不能左顾右盼的。
                    </ClickableZh>
                  </BulletItem>
                  <BulletItem chinese>
                    <ClickableZh
                      compact
                      pinyin="Tā zài dàjiē shàng zuǒgù-yòupàn, hǎoxiàng zài děng rén."
                      meaning="Anh ấy nhìn ngang ngó dọc trên phố lớn, hình như đang đợi ai đó."
                    >
                      他在大街上左顾右盼，好像在等人。
                    </ClickableZh>
                  </BulletItem>
                  <BulletItem chinese>
                    <ClickableZh
                      compact
                      pinyin="Zài zhè jiàn shì de chǔlǐ shàng, tā shǐzhōng shì zuǒgù-yòupàn, yóuyù zàisān, xiàbuliǎo juéxīn."
                      meaning="Trong cách xử lý việc này, anh ấy trước sau vẫn nhìn trước ngó sau, do dự mãi, không hạ quyết tâm nổi."
                    >
                      在这件事的处理上，他始终是左顾右盼，犹豫再三，下不了决心。
                    </ClickableZh>
                  </BulletItem>
                </ul>
              </div>
            </div>
          </SlideFrame>
        </Slide>

        {/* SLIDE 4: 主动 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="主动"
            titlePinyin="zhǔdòng"
            titleMeaning="chủ động"
          >
            <ul className="mt-3 space-y-6">
              <BulletItem chinese>
                <ClickableZh
                  pinyin="Tā zhǔdòng xiàng qián gēn wǒ dǎ zhāohu."
                  meaning="Anh ấy chủ động bước tới chào hỏi tôi."
                >
                  他主动向前跟我打招呼。
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  pinyin="Tā zhǔdòng bǎ zuòwèi ràng gěi yí ge huáibào yīng'ér de fùnǚ."
                  meaning="Cô ấy chủ động nhường chỗ ngồi cho một người phụ nữ đang bế em bé."
                >
                  她主动把座位让给一个怀抱婴儿的妇女。
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  pinyin="Zhèng yīnwèi nàlǐ tiáojiàn jiānkǔ, wǒ cái zhǔdòng yāoqiú qù."
                  meaning="Chính vì điều kiện ở đó gian khổ, tôi mới chủ động xin đi."
                >
                  正因为那里条件艰苦，我才主动要求去。
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  pinyin="zhǔdòng ≠ bèidòng"
                  meaning="Chủ động ≠ Bị động"
                >
                  主动 ≠ 被动
                </ClickableZh>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 5: 打招呼 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="打招呼"
            titlePinyin="dǎ zhāohu"
            titleMeaning="chào hỏi; đánh tiếng báo trước; nhờ vả"
          >
            <ul className="space-y-4">
              <BulletItem>
                <div>Chào hỏi:</div>
                <ClickableZh
                  compact
                  pinyin="Tā xiàng wǒ diǎnle diǎn tóu, dǎle ge zhāohu. / Tā wēixiàozhe gēn wǒ dǎ zhāohu."
                  meaning="Anh ấy gật đầu chào tôi một tiếng. / Cô ấy mỉm cười chào hỏi tôi."
                >
                  <div className="ztai__zh mt-1 text-[1.25em]">
                    他向我点了点头，
                    <span className="text-red-600">打了个招呼</span>。 /
                    她微笑着
                    <span className="text-red-600">跟我打招呼</span>。
                  </div>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <div>đánh tiếng (trước khi thực hiện việc gì đó):</div>
                <ClickableZh
                  compact
                  pinyin="Nǐ yào zǒu zěnme bù tíqián gēn wǒ dǎ ge zhāohu? / Xià cì lái zhīqián jìde dǎ shēng zhāohu."
                  meaning="Bạn sắp đi sao không báo trước với tôi một tiếng? / Lần sau trước khi tới nhớ đánh tiếng một câu nhé."
                >
                  <div className="ztai__zh mt-1 text-[1.25em]">
                    你要走怎么不提前
                    <span className="text-red-600">跟我打个招呼</span>？ /
                    下次来之前记得
                    <span className="text-red-600">打声招呼</span>。
                  </div>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <div>chạy chọt (khẩu ngữ):</div>
                <ClickableZh
                  compact
                  pinyin="Bù néng shénme shì dōu kào dǎ zhāohu, zǒu guānxi."
                  meaning="Không thể việc gì cũng dựa vào nhờ vả (chạy chọt), đi cửa sau."
                >
                  <div className="ztai__zh mt-1 text-[1.25em]">
                    不能什么事都靠
                    <span className="text-red-600">打招呼</span>、走关系。
                  </div>
                </ClickableZh>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 6: 理 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="理"
            titlePinyin="lǐ"
            titleMeaning="quản lý, chỉnh lý; để ý, quan tâm"
          >
            <ul className="mt-1 space-y-5">
              <BulletItem>
                <ClickableZh
                  compact
                  pinyin="chǔlǐ / lǐcái"
                  meaning="Xử lý / quản lý tài chính"
                >
                  quản lý; sắp xếp công việc:{" "}
                  <span className="ztai__zh ml-2 text-[1.25em]">
                    处理 / 理财
                  </span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <ClickableZh
                  compact
                  pinyin="lǐfà / lǐ yi lǐ yīguì"
                  meaning="Cắt tóc / sắp xếp lại tủ quần áo"
                >
                  chỉnh lý; sửa sang:{" "}
                  <span className="ztai__zh ml-2 text-[1.25em]">
                    理发 / 理一理衣柜
                  </span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <div>quan tâm; để ý (thường dùng trong câu phủ định)</div>
                <div className="mt-2 space-y-2">
                  <ClickableZh
                    compact
                    pinyin="Wǒ jiàole hǎojǐ biàn, tā dōu bù lǐ wǒ."
                    meaning="Tôi gọi mấy lần rồi mà anh ấy chẳng thèm để ý tới tôi."
                  >
                    <p className="ztai__zh text-[1.25em]">
                      我叫了好几遍，他都不理我。
                    </p>
                  </ClickableZh>
                  <ClickableZh
                    compact
                    pinyin="Měi cì tídào nà jiàn shì, tā zǒng shì zhìzhībùlǐ."
                    meaning="Mỗi lần nhắc đến chuyện đó, anh ấy lúc nào cũng làm ngơ."
                  >
                    <p className="ztai__zh text-[1.25em]">
                      每次提到那件事，他总是置之不理。
                    </p>
                  </ClickableZh>
                </div>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 7: 打交道 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="打交道"
            titlePinyin="dǎ jiāodào"
            titleMeaning="giao tiếp, giao thiệp, tiếp xúc"
          >
            <ul className="mt-2 space-y-6">
              <BulletItem>
                giao tiếp; giao thiệp; liên hệ; quan hệ; tiếp xúc。
              </BulletItem>
            </ul>
            <div className="mt-5 space-y-5 pl-7 text-[31px] leading-normal">
              <ClickableZh
                pinyin="Wǒ méi gēn tā dǎguo jiāodào."
                meaning="Tôi chưa từng tiếp xúc với anh ấy."
              >
                <p>
                  <span className="ztai__zh text-[1.25em]">
                    我没跟他<span className="text-red-600">打过交道</span>。
                  </span>{" "}
                  tôi chưa từng tiếp xúc với anh ấy.
                </p>
              </ClickableZh>
              <ClickableZh
                pinyin="Tā chéngnián-lěiyuè hé shēngkou dǎ jiāodào, yǎng shēngkou de jīngyàn hěn fēngfù."
                meaning="Ông ấy quanh năm suốt tháng tiếp xúc với gia súc, nên kinh nghiệm nuôi gia súc rất phong phú."
              >
                <p>
                  <span className="ztai__zh text-[1.25em]">
                    他成年累月和牲口
                    <span className="text-red-600">打交道</span>
                    ，养牲口的经验很丰富。
                  </span>{" "}
                  ông ấy quanh năm suốt tháng làm bạn với gia súc, nên kinh
                  nghiệm nuôi gia súc rất phong phú.
                </p>
              </ClickableZh>
            </div>
          </SlideFrame>
        </Slide>

        {/* SLIDE 8: 没准儿 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="没准儿"
            titlePinyin="méizhǔnr"
            titleMeaning="chưa chắc, có lẽ, không chắc chắn"
          >
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-300">
              <table className="w-full border-collapse text-left text-[32px]">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-100 text-slate-900">
                    <th className="w-1/2 border-r border-slate-300 px-6 py-4 font-semibold">
                      <ClickableZh
                        compact
                        pinyin="méizhǔnr"
                        meaning="Có lẽ, chưa chắc (khẩu ngữ)"
                      >
                        <span className="ztai__zh text-[1.25em]">没准儿</span>
                      </ClickableZh>
                    </th>
                    <th className="w-1/2 px-6 py-4 font-semibold">
                      <ClickableZh
                        compact
                        pinyin="bù yídìng"
                        meaning="Không nhất định, chưa chắc"
                      >
                        <span className="ztai__zh text-[1.25em]">不一定</span>
                      </ClickableZh>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200 bg-white">
                    <td className="border-r border-slate-200 px-6 py-4">
                      Động từ, tính từ
                    </td>
                    <td className="px-6 py-4">Phó từ</td>
                  </tr>
                  <tr className="border-b border-slate-200 bg-slate-50/70">
                    <td className="border-r border-slate-200 px-6 py-4">
                      <ClickableZh
                        compact
                        pinyin="Zhè shì méizhǔnr néng chéng."
                        meaning="Chuyện này có khi lại thành công đấy."
                      >
                        <span className="ztai__zh text-[1.25em]">
                          这事没准儿能成。
                        </span>
                      </ClickableZh>
                    </td>
                    <td className="px-6 py-4">
                      <ClickableZh
                        compact
                        pinyin="Tā jīntiān bù yídìng néng lái."
                        meaning="Hôm nay anh ấy chưa chắc đã đến được."
                      >
                        <span className="ztai__zh text-[1.25em]">
                          他今天不一定能来。
                        </span>
                      </ClickableZh>
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border-r border-slate-200 px-6 py-4">
                      <ClickableZh
                        compact
                        pinyin="Tā shuōhuà zǒng shì méizhǔnr."
                        meaning="Anh ấy nói năng lúc nào cũng không chắc chắn."
                      >
                        <span className="ztai__zh text-[1.25em]">
                          他说话总是没准儿。
                        </span>
                      </ClickableZh>
                    </td>
                    <td className="px-6 py-4">X</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SlideFrame>
        </Slide>

        {/* SLIDE 9: 犹豫 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="犹豫"
            titlePinyin="yóuyù"
            titleMeaning="do dự, chần chừ"
          >
            <ul className="mt-2 space-y-5">
              <BulletItem chinese>
                <ClickableZh
                  compact
                  pinyin="yóuyù-bùjué / yóuyouyùyù / háobù yóuyù / yóuyùzhe"
                  meaning="Do dự không quyết / chần chừ / không chút do dự / đang do dự"
                >
                  犹豫不决 / 犹犹豫豫 / 毫不犹豫 / 犹豫着
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  compact
                  pinyin="Dāng biérén yùdào kùnnan shí, tā zǒng shì háobù yóuyù de bāngzhù tāmen."
                  meaning="Khi người khác gặp khó khăn, cô ấy luôn giúp đỡ họ không chút do dự."
                >
                  当别人遇到困难时，她总是毫不犹豫地帮助他们。
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  compact
                  pinyin="Xiǎomíng zhèng yóuyùzhe dàodǐ gāi bù gāi gēn māma tíqǐ nà jiàn shì."
                  meaning="Tiểu Minh đang phân vân không biết rốt cuộc có nên nhắc với mẹ về chuyện đó hay không."
                >
                  小明正犹豫着到底该不该跟妈妈提起那件事。
                </ClickableZh>
              </BulletItem>
              <BulletItem chinese>
                <ClickableZh
                  compact
                  pinyin="Duìyú tā de yāoqiú, wǒ yóuyùzhe yào bu yào dāying tā!"
                  meaning="Đối với yêu cầu của anh ấy, tôi đang do dự xem có nên nhận lời hay không!"
                >
                  对于他的要求，我犹豫着要不要答应他！
                </ClickableZh>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 10: 发动 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="发动"
            titlePinyin="fādòng"
            titleMeaning="phát động; khởi động (máy móc)"
          >
            <ul className="mt-3 space-y-6">
              <BulletItem>
                <ClickableZh
                  pinyin="fādòng zhànzhēng"
                  meaning="Phát động chiến tranh"
                >
                  phát động; bắt đầu{" "}
                  <span className="ztai__zh text-[1.25em]">发动战争</span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <ClickableZh
                  pinyin="fādòng qúnzhòng"
                  meaning="Phát động quần chúng"
                >
                  phát động (thúc đẩy người khác hành động){" "}
                  <span className="ztai__zh text-[1.25em]">发动群众</span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <div>làm cho chuyển động; khởi động (máy móc)。</div>
                <ClickableZh
                  pinyin="Tiānqì tài lěng, cháiyóujī bù róngyì fādòng."
                  meaning="Thời tiết lạnh quá, động cơ diesel không dễ khởi động."
                >
                  <div className="ztai__zh mt-2 text-[1.25em]">
                    天气太冷，柴油机不容易发动。
                  </div>
                </ClickableZh>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 11: 方向 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title="方向"
            titlePinyin="fāngxiàng"
            titleMeaning="phương hướng, hướng đi, phương châm"
          >
            <ul className="space-y-3">
              <BulletItem>
                <ClickableZh
                  compact
                  pinyin="Tàiyáng shēngqǐ de fāngxiàng shì dōngfāng."
                  meaning="Hướng mặt trời mọc là hướng Đông."
                >
                  Phương hướng (Đông, Tây, Nam Bắc):{" "}
                  <span className="ztai__zh text-[1.25em]">
                    太阳升起的方向是东方。
                  </span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <ClickableZh
                  compact
                  pinyin="Tā wǎng xuéxiào de fāngxiàng zǒu qù."
                  meaning="Anh ấy đi về phía trường học."
                >
                  Phương hướng mà hoạt động đang hướng tới:{" "}
                  <span className="ztai__zh text-[1.25em]">
                    他往学校的方向走去。
                  </span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <ClickableZh
                  compact
                  pinyin="Niánqīngrén yào zhǎozhǔn zìjǐ de fāngxiàng."
                  meaning="Người trẻ cần tìm đúng hướng đi của bản thân."
                >
                  mục tiêu, con đường hướng đến:{" "}
                  <span className="ztai__zh text-[1.25em]">
                    年轻人要找准自己的方向。
                  </span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <ClickableZh
                  compact
                  pinyin="Cóng mùqián de fāngxiàng kàn, qíngkuàng huì hǎozhuǎn."
                  meaning="Nhìn từ chiều hướng hiện tại, tình hình sẽ chuyển biến tốt."
                >
                  hướng phát triển:{" "}
                  <span className="ztai__zh text-[1.25em]">
                    从目前的方向看，情况会好转。
                  </span>
                </ClickableZh>
              </BulletItem>
              <BulletItem>
                <ClickableZh
                  compact
                  pinyin="Zhè cì gǎigé de fāngxiàng shì zhèngquè de."
                  meaning="Phương hướng của đợt cải cách lần này là đúng đắn."
                >
                  Phương châm, tư tưởng chủ đạo:{" "}
                  <span className="ztai__zh text-[1.25em]">
                    这次改革的方向是正确的。
                  </span>
                </ClickableZh>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 12: 选词填空 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame>
            <div className="flex items-center justify-between">
              <h2 className="ztai__zh text-[36px] font-medium text-slate-900">
                选词填空：
              </h2>
              <button
                type="button"
                onClick={() => setShowFillBlankAnswer((prev) => !prev)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-[20px] font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {showFillBlankAnswer ? "Ẩn đáp án" : "Hiện đáp án"}
              </button>
            </div>

            <p className="ztai__zh mt-4 text-justify text-[38px] leading-[1.65]">
              上周末，多年不见的老同学突然打电话来，邀请我参加聚会。接到电话时，我有些
              {renderBlank(0, "①")}
              ：一方面工作还没做完，另一方面又怕多年不见，彼此已经不再
              {renderBlank(1, "②")}
              。他再三邀请，我不好意思
              {renderBlank(2, "③")}
              ，只好答应了。聚会上，大家聊起往事，气氛并不热烈，话题也很
              {renderBlank(3, "④")}
              。可正是这种平淡，让我感到一种久违的亲切。
              {renderBlank(4, "⑤")}
              我也发现，
              {renderBlank(5, "⑥")}
              正是这些看似普通的相聚，才最值得珍惜。
            </p>

            <div className="mt-auto flex justify-end pt-3">
              <div className="rounded-xl border border-slate-300 bg-slate-50 px-7 py-3 text-center text-[26px] leading-[1.45]">
                <div className="ztai__zh text-[1.25em]">
                  1. 犹豫 / 2. 熟悉 / 3. 推辞 / 4. 平淡 /
                </div>
                <div className="ztai__zh text-[1.25em]">
                  5. 同时 / 6. 没准儿
                </div>
              </div>
            </div>
          </SlideFrame>
        </Slide>

        {/* SLIDE 13: 组句 + Đáp án, Pinyin, Dịch & Giải thích */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame>
            <div className="mb-3 flex shrink-0 items-center justify-between">
              <div className="flex items-baseline gap-3">
                <h2 className="ztai__zh text-[38px] font-medium text-slate-900">
                  组句：
                </h2>
                <span className="text-[18px] text-slate-400">
                  (Nhấn từng câu hoặc nút bên phải để xem đáp án)
                </span>
              </div>
              <button
                type="button"
                onClick={toggleAllReorder}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-[20px] font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {allReorderOpen ? "Ẩn tất cả đáp án" : "Hiện tất cả đáp án"}
              </button>
            </div>

            <ol className="space-y-4 text-[30px] leading-normal">
              {REORDER_QUESTIONS.map((item) => {
                const isOpen = Boolean(openReorderIds[item.id]);
                return (
                  <li
                    key={item.id}
                    className={`rounded-sm border px-4 py-2.5 transition-colors ${
                      isOpen
                        ? "border-slate-300 bg-slate-50/70"
                        : "border-transparent hover:bg-slate-50"
                    }`}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleOneReorder(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleOneReorder(item.id);
                        }
                      }}
                      className="ztai__zh cursor-pointer text-[32px] leading-snug"
                    >
                      {item.prompt}
                    </div>

                    {isOpen && (
                      <div className="mt-2.5 space-y-1 border-t border-slate-200 pt-2.5 font-sans text-[19px] leading-snug">
                        <div className="ztai__zh text-[28px] font-semibold text-red-600">
                          → {item.answer}
                        </div>
                        <div className="font-medium text-sky-700">
                          {item.pinyin}
                        </div>
                        <div className="text-slate-800">
                          <span className="font-semibold">Dịch:</span>{" "}
                          {item.translation}
                        </div>
                        <div className="text-slate-600">
                          <span className="font-semibold">Giải thích:</span>{" "}
                          {item.explanation}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </SlideFrame>
        </Slide>
      </Deck>
    </div>
  );
}
