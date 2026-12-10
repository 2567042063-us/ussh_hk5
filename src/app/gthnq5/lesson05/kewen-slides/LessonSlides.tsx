"use client";

import React, { useState } from "react";
import { Deck, Slide } from "@revealjs/react";

import "reveal.js/reveal.css";

interface SlideFrameProps {
  title?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Khung slide nền trắng tối giản, sạch sẽ, dễ đọc.
 */
function SlideFrame({ title, children }: SlideFrameProps) {
  return (
    <div className="h-167.5 w-300 mx-auto flex flex-col bg-white px-14 py-10 text-left text-slate-800">
      {title && (
        <header className="mb-6">
          <h1 className="text-center text-[50px] font-medium tracking-wide text-slate-900">
            {typeof title === "string" ? (
              <span className="ztai__zh text-[1.25em]">{title}</span>
            ) : (
              title
            )}
          </h1>
          <div className="mt-4 h-[1.5px] w-full bg-slate-200" />
        </header>
      )}
      <div className="flex flex-1 flex-col justify-start">{children}</div>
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
      <span className="mt-3 h-3 w-3 shrink-0 rounded-full bg-slate-400" />
      <div className={`flex-1 ${chinese ? "ztai__zh text-[1.25em]" : ""}`}>
        {children}
      </div>
    </li>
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

export default function ChineseLessonSlides() {
  const [showFillBlankAnswer, setShowFillBlankAnswer] = useState(false);
  const [showReorderAnswer, setShowReorderAnswer] = useState(false);

  const fillBlankAnswers = ["犹豫", "熟悉", "推辞", "平淡", "同时", "没准儿"];

  const renderBlank = (index: number, numberLabel: string) => {
    if (showFillBlankAnswer) {
      return (
        <span className="ztai__zh mx-1 inline-block border-b-2 border-red-600 px-2 text-[1.25em] font-semibold text-red-600">
          {fillBlankAnswers[index]}
        </span>
      );
    }
    return (
      <span className="mx-1 inline-block min-w-20 border-b-2 border-slate-700 text-center">
        {numberLabel}
      </span>
    );
  };

  return (
    <div
      className="aspect-video w-full overflow-hidden rounded-xl bg-white"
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
          <SlideFrame title="路">
            <ul className="mt-4 space-y-8">
              <BulletItem chinese>条 / 道</BulletItem>
              <BulletItem chinese>走路</BulletItem>
              <BulletItem chinese>路程遥远 / 前方的路 / 漫长的路</BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 2: 熟悉 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="熟悉">
            <ul className="mt-4 space-y-8">
              <BulletItem chinese>
                熟悉的面孔 / 熟悉的人（熟人）/ 熟悉的地方
              </BulletItem>
              <BulletItem chinese>熟悉 ≠ 陌生</BulletItem>
              <BulletItem chinese>
                熟悉的地方少了那些熟悉的面孔也变得陌生。
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 3: 左顾右盼 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="左顾右盼">
            <div className="mt-2 grid grid-cols-12 items-center gap-6">
              <div className="col-span-4 flex justify-center">
                <HedgehogIllustration />
              </div>
              <div className="col-span-8">
                <ul className="space-y-6">
                  <BulletItem chinese>
                    正步走时要向前看，不能左顾右盼的。
                  </BulletItem>
                  <BulletItem chinese>
                    他在大街上左顾右盼，好像在等人。
                  </BulletItem>
                  <BulletItem chinese>
                    在这件事的处理上，他始终是左顾右盼，犹豫再三，下不了决心。
                  </BulletItem>
                </ul>
              </div>
            </div>
          </SlideFrame>
        </Slide>

        {/* SLIDE 4: 主动 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="主动">
            <ul className="mt-4 space-y-7">
              <BulletItem chinese>他主动向前跟我打招呼。</BulletItem>
              <BulletItem chinese>
                她主动把座位让给一个怀抱婴儿的妇女。
              </BulletItem>
              <BulletItem chinese>
                正因为那里条件艰苦，我才主动要求去。
              </BulletItem>
              <BulletItem chinese>主动 ≠ 被动</BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 5: 打招呼 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="打招呼">
            <ul className="space-y-5">
              <BulletItem>
                <div>Chào hỏi:</div>
                <div className="ztai__zh mt-1 text-[1.25em]">
                  他向我点了点头，
                  <span className="text-red-600">打了个招呼</span>。 / 她微笑着
                  <span className="text-red-600">跟我打招呼</span>。
                </div>
              </BulletItem>
              <BulletItem>
                <div>đánh tiếng (trước khi thực hiện việc gì đó):</div>
                <div className="ztai__zh mt-1 text-[1.25em]">
                  你要走怎么不提前
                  <span className="text-red-600">跟我打个招呼</span>？ /
                  下次来之前记得
                  <span className="text-red-600">打声招呼</span>。
                </div>
              </BulletItem>
              <BulletItem>
                <div>chạy chọt (khẩu ngữ):</div>
                <div className="ztai__zh mt-1 text-[1.25em]">
                  不能什么事都靠
                  <span className="text-red-600">打招呼</span>、走关系。
                </div>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 6: 理 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="理">
            <ul className="mt-2 space-y-6">
              <BulletItem>
                quản lý; sắp xếp công việc:{" "}
                <span className="ztai__zh ml-2 text-[1.25em]">处理 / 理财</span>
              </BulletItem>
              <BulletItem>
                chỉnh lý; sửa sang:{" "}
                <span className="ztai__zh ml-2 text-[1.25em]">
                  理发 / 理一理衣柜
                </span>
              </BulletItem>
              <BulletItem>
                <div>quan tâm; để ý (thường dùng trong câu phủ định)</div>
                <div className="mt-2 space-y-2">
                  <p className="ztai__zh text-[1.25em]">
                    我叫了好几遍，他都不理我。
                  </p>
                  <p className="ztai__zh text-[1.25em]">
                    每次提到那件事，他总是置之不理。
                  </p>
                </div>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 7: 打交道 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="打交道">
            <ul className="mt-2 space-y-6">
              <BulletItem>
                giao tiếp; giao thiệp; liên hệ; quan hệ; tiếp xúc。
              </BulletItem>
            </ul>
            <div className="mt-5 space-y-5 pl-7 text-[31px] leading-normal">
              <p>
                <span className="ztai__zh text-[1.25em]">
                  我没跟他<span className="text-red-600">打过交道</span>。
                </span>{" "}
                tôi chưa từng tiếp xúc với anh ấy.
              </p>
              <p>
                <span className="ztai__zh text-[1.25em]">
                  他成年累月和牲口
                  <span className="text-red-600">打交道</span>
                  ，养牲口的经验很丰富。
                </span>{" "}
                ông ấy quanh năm suốt tháng làm bạn với gia súc, nên kinh nghiệm
                nuôi gia súc rất phong phú.
              </p>
            </div>
          </SlideFrame>
        </Slide>

        {/* SLIDE 8: 没准儿 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="没准儿">
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-300">
              <table className="w-full border-collapse text-left text-[32px]">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-100 text-slate-900">
                    <th className="w-1/2 border-r border-slate-300 px-6 py-4 font-semibold">
                      <span className="ztai__zh text-[1.25em]">没准儿</span>
                    </th>
                    <th className="ztai__zh w-1/2 px-6 py-4 text-[1.25em] font-semibold">
                      不一定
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
                    <td className="ztai__zh border-r border-slate-200 px-6 py-4 text-[1.25em]">
                      这事没准儿能成。
                    </td>
                    <td className="ztai__zh px-6 py-4 text-[1.25em]">
                      他今天不一定能来。
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="ztai__zh border-r border-slate-200 px-6 py-4 text-[1.25em]">
                      他说话总是没准儿。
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
          <SlideFrame title="犹豫">
            <ul className="mt-2 space-y-6">
              <BulletItem chinese>
                犹豫不决 / 犹犹豫豫 / 毫不犹豫 / 犹豫着
              </BulletItem>
              <BulletItem chinese>
                当别人遇到困难时，她总是毫不犹豫地帮助他们。
              </BulletItem>
              <BulletItem chinese>
                小明正犹豫着到底该不该跟妈妈提起那件事。
              </BulletItem>
              <BulletItem chinese>
                对于他的要求，我犹豫着要不要答应他！
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 10: 发动 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="发动">
            <ul className="mt-4 space-y-7">
              <BulletItem>
                phát động; bắt đầu{" "}
                <span className="ztai__zh text-[1.25em]">发动战争</span>
              </BulletItem>
              <BulletItem>
                phát động (thúc đẩy người khác hành động){" "}
                <span className="ztai__zh text-[1.25em]">发动群众</span>
              </BulletItem>
              <BulletItem>
                <div>làm cho chuyển động; khởi động (máy móc)。</div>
                <div className="ztai__zh mt-3 text-[1.25em]">
                  天气太冷，柴油机不容易发动。
                </div>
              </BulletItem>
            </ul>
          </SlideFrame>
        </Slide>

        {/* SLIDE 11: 方向 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame title="方向">
            <ul className="space-y-4">
              <BulletItem>
                Phương hướng (Đông, Tây, Nam Bắc):{" "}
                <span className="ztai__zh text-[1.25em]">
                  太阳升起的方向是东方。
                </span>
              </BulletItem>
              <BulletItem>
                Phương hướng mà hoạt động đang hướng tới:{" "}
                <span className="ztai__zh text-[1.25em]">
                  他往学校的方向走去。
                </span>
              </BulletItem>
              <BulletItem>
                mục tiêu, con đường hướng đến:{" "}
                <span className="ztai__zh text-[1.25em]">
                  年轻人要找准自己的方向。
                </span>
              </BulletItem>
              <BulletItem>
                hướng phát triển:{" "}
                <span className="ztai__zh text-[1.25em]">
                  从目前的方向看，情况会好转。
                </span>
              </BulletItem>
              <BulletItem>
                Phương châm, tư tưởng chủ đạo:{" "}
                <span className="ztai__zh text-[1.25em]">
                  这次改革的方向是正确的。
                </span>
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

        {/* SLIDE 13: 组句 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame>
            <div className="flex items-center justify-between">
              <h2 className="ztai__zh text-[38px] font-medium text-slate-900">
                组句：
              </h2>
              <button
                type="button"
                onClick={() => setShowReorderAnswer((prev) => !prev)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-[20px] font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {showReorderAnswer ? "Ẩn đáp án nhanh" : "Hiện đáp án nhanh"}
              </button>
            </div>

            <ol className="ztai__zh mt-5 space-y-5 text-[32px] leading-normal">
              <li>
                <div>
                  1. 然后 / 坐 / 个 / 先 / 他 / 跟 / 老师 / 打 / 招呼 / 了 / 才
                  / 下 / 各位 / 。 / ，
                </div>
                {showReorderAnswer && (
                  <div className="mt-1 text-[26px] font-semibold text-red-600">
                    → 他先跟各位老师打了个招呼，然后才坐下。
                  </div>
                )}
              </li>
              <li>
                <div>2. 几乎 / 了 / 的 / 会议 / 那天 / 我 / 迟到 / 。</div>
                {showReorderAnswer && (
                  <div className="mt-1 text-[26px] font-semibold text-red-600">
                    → 那天的会议我几乎迟到了。
                  </div>
                )}
              </li>
              <li>
                <div>
                  3. 小 / 进入 / 工作 / 他 / 一 / 家 / 了 / 两年 / 才 / 这家 /
                  外企 / 在 / 先 / 公司 / 之后 / ， / 。
                </div>
                {showReorderAnswer && (
                  <div className="mt-1 text-[26px] font-semibold text-red-600">
                    → 他先在一家小公司工作了两年之后，才进入这家外企。
                  </div>
                )}
              </li>
              <li>
                <div>
                  4. 因此 / 问题 / 的 / 遇到 / 他总 / 不懂 / 主动 / 老师 / 请教
                  / 进步 / 能 / 向 / 很快 / 得 / 。 / ， / ，
                </div>
                {showReorderAnswer && (
                  <div className="mt-1 text-[26px] font-semibold text-red-600">
                    → 遇到不懂的问题，他总主动向老师请教，因此能进步得很快。
                  </div>
                )}
              </li>
            </ol>
          </SlideFrame>
        </Slide>

        {/* SLIDE 14: Chữa bài 组句 */}
        <Slide backgroundColor="#ffffff">
          <SlideFrame
            title={
              <>
                <span className="ztai__zh text-[1.25em]">组句</span> · Sửa bài
              </>
            }
          >
            <div className="mt-2 grid grid-cols-2 gap-6">
              <div className="rounded-xl bg-white p-5">
                <div className="text-[22px] font-semibold text-slate-500">
                  Câu 1
                </div>
                <p className="ztai__zh mt-2 text-[28px] leading-snug">
                  他先跟各位老师打了个招呼，然后才坐下。
                </p>
              </div>

              <div className="rounded-xl bg-white p-5">
                <div className="text-[22px] font-semibold text-slate-500">
                  Câu 2
                </div>
                <p className="ztai__zh mt-2 text-[30px] leading-snug">
                  那天的会议我几乎迟到了。
                </p>
                <p className="mt-2 text-[19px] text-slate-500">
                  *Trên bảng viết: 「
                  <span className="ztai__zh text-[30px]">
                    那天的会议我几乎的迟到
                  </span>
                  。」 (bỏ 「<span className="ztai__zh text-[30px]">的</span>
                  」, thêm 「<span className="ztai__zh text-[30px]">了</span>」
                  cuối câu)
                </p>
              </div>

              <div className="rounded-xl bg-white p-5">
                <div className="text-[22px] font-semibold text-slate-500">
                  Câu 3
                </div>
                <p className="ztai__zh mt-2 text-[30px] leading-snug">
                  他先在一家小公司工作了两年之后，才进入这家外企。
                </p>
              </div>

              <div className="rounded-xl bg-white p-5">
                <div className="text-[22px] font-semibold text-slate-500">
                  Câu 4
                </div>
                <p className="ztai__zh mt-2 text-[30px] leading-snug">
                  遇到不懂的问题，他总主动向老师请教，因此能进步得很快。
                </p>
                <p className="mt-2 text-[19px] text-slate-500">
                  *Trên bảng thiếu từ 「
                  <span className="ztai__zh text-[30px]">主动</span>」 và 「
                  <span className="ztai__zh text-[30px]">向</span>」 (đáp án
                  chuẩn dùng đủ các từ trong đề).
                </p>
              </div>
            </div>
          </SlideFrame>
        </Slide>
      </Deck>
    </div>
  );
}
