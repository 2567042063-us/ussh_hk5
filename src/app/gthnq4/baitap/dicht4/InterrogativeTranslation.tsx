"use client";

import { useState } from "react";

type Item = {
  prompt: string; // đề bài
  promptPinyin?: string; // pinyin của đề (khi đề là tiếng Trung)
  answer: string; // đáp án; {{...}} = phần được tô nổi bật
  answerPinyin?: string; // pinyin của đáp án (khi đáp án là tiếng Trung)
  notes: string[]; // giải thích; {{...}} = in đậm
};

type TabKey = "vi-zh" | "zh-vi";

const VI_ZH: Item[] = [
  {
    prompt:
      "Con người anh ta là như thế đấy, bất kể làm việc gì cũng phải đứng nhất.",
    answer: "他这个人就是这样,{{不管}}做{{什么}}事都要争第一。",
    answerPinyin:
      "Tā zhège rén jiùshì zhèyàng, bùguǎn zuò shénme shì dōu yào zhēng dì-yī.",
    notes: [
      "{{不管 / 无论 + 疑问代词 + 都/也}}: “bất kể … đều …”. 什么 (shénme) ở đây chỉ mọi sự việc, không phải câu hỏi.",
      "“đứng nhất” = 争第一 (zhēng dì-yī) / 拿第一 (ná dì-yī). 争 nhấn mạnh sự cố gắng giành vị trí đầu.",
    ],
  },
  {
    prompt:
      "Làm việc gì cũng cần phải có một phương pháp khoa học, không thì chỉ hoài công vô ích.",
    answer: "做{{什么}}事{{都}}需要有科学的方法,不然只会白费力气。",
    answerPinyin:
      "Zuò shénme shì dōu xūyào yǒu kēxué de fāngfǎ, bùrán zhǐ huì báifèi lìqi.",
    notes: [
      "{{疑问代词 + 都}} (không có 不管): “… gì cũng …”, nghĩa là bất kỳ việc nào cũng vậy (chỉ chung, không đặc định).",
      "不然 (bùrán) = nếu không thì. 白费力气 (báifèi lìqi) = hoài công; cũng có thể dùng 徒劳无益 (túláo wúyì).",
    ],
  },
  {
    prompt: "Bạn nghĩ quá đơn giản rồi, làm gì có việc dễ dàng như thế chứ.",
    answer: "你想得太简单了,{{哪}}有这么容易的事呢!",
    answerPinyin: "Nǐ xiǎng de tài jiǎndān le, nǎ yǒu zhème róngyì de shì ne!",
    notes: [
      "{{哪 + 有 + …}} là câu phản vấn (反问句): “làm gì có …”, ý nghĩa là không có, phủ định mạnh.",
      "Cuối câu thêm 呢 (ne) để giọng phản bác tự nhiên hơn.",
    ],
  },
  {
    prompt:
      "Cứ đi từ từ thôi, bạn đến lúc nào thì chúng ta bắt đầu lúc đó, không phải vội!",
    answer: "慢慢走就行,你{{什么时候}}到,我们就{{什么时候}}开始,不用着急!",
    answerPinyin:
      "Mànmàn zǒu jiù xíng, nǐ shénme shíhou dào, wǒmen jiù shénme shíhou kāishǐ, búyòng zháojí!",
    notes: [
      "{{Hai đại từ nghi vấn giống nhau hô ứng}}: 什么时候 … 就 什么时候 …, nghĩa là “lúc nào … thì lúc đó …”. Cả hai vế cùng chỉ một thời điểm.",
      "不用着急 (búyòng zháojí) = không cần vội; có thể nói 别着急.",
    ],
  },
  {
    prompt: "Con thích đi đâu thì cha mẹ sẽ dẫn con đi đến đó.",
    answer: "你想去{{哪儿}},爸爸妈妈就带你去{{哪儿}}。",
    answerPinyin: "Nǐ xiǎng qù nǎr, bàba māma jiù dài nǐ qù nǎr.",
    notes: [
      "{{哪儿 … 就 … 哪儿}}: hô ứng, “muốn đi đâu thì dẫn đi đó”. Hai đại từ chỉ cùng một địa điểm.",
      "“dẫn đi” = 带 + người + 去 + nơi chốn. Nếu cần có thể thêm 孩子 (háizi) để gọi con.",
    ],
  },
  {
    prompt: "Bên cạnh chúng ta, có được bao nhiêu người tốt như anh ấy.",
    answer: "我们身边,有{{多少}}像他那样的好人呢?",
    answerPinyin: "Wǒmen shēnbiān, yǒu duōshao xiàng tā nàyàng de hǎorén ne?",
    notes: [
      "{{多少}} dùng trong câu phản vấn: “có được bao nhiêu …”, ý nghĩa là không có mấy.",
      "像 … 那样 (xiàng … nàyàng) = giống như … vậy; 好人 (hǎorén) = người tốt.",
    ],
  },
  {
    prompt:
      "Tôi mới có lương, nói đi, bạn thích thứ gì tôi mua cho bạn thứ đó.",
    answer: "我刚发工资了,说吧,你喜欢{{什么}},我就给你买{{什么}}。",
    answerPinyin:
      "Wǒ gāng fā gōngzī le, shuō ba, nǐ xǐhuan shénme, wǒ jiù gěi nǐ mǎi shénme.",
    notes: [
      "{{什么 … 就 … 什么}}: hô ứng, “thích gì thì mua cho cái đó”.",
      "“mới có lương” = 刚发工资了 (gāng fā gōngzī le). 说吧 (shuō ba) = nói đi, giọng thúc giục nhẹ.",
    ],
  },
  {
    prompt: "Anh ấy thích nhất là đi du lịch, đâu đâu cũng muốn đến thăm thú.",
    answer: "他最喜欢旅游,{{哪儿}}{{都}}想去看看。",
    answerPinyin: "Tā zuì xǐhuan lǚyóu, nǎr dōu xiǎng qù kànkan.",
    notes: [
      "{{哪儿 + 都 + …}}: “đâu cũng …”, chỉ mọi địa điểm không loại trừ.",
      "“thăm thú” có thể dịch là 看看 (kànkan) hoặc 逛逛 (guàngguang) / 玩玩 (wánwan).",
    ],
  },
  {
    prompt: "Em đi rồi, căn nhà dường như thiếu đi thứ gì đó.",
    answer: "你走了以后,家里好像少了点{{什么}}。",
    answerPinyin: "Nǐ zǒu le yǐhòu, jiālǐ hǎoxiàng shǎo le diǎn shénme.",
    notes: [
      "{{什么}} chỉ không xác định (phiếm chỉ): “một thứ gì đó”, nói về cái chưa rõ hoặc không muốn nói cụ thể.",
      "好像 (hǎoxiàng) = dường như; 少了 (shǎo le) = thiếu mất.",
    ],
  },
  {
    prompt:
      "Người này hình như tôi đã gặp ở đâu rồi, sao mà mãi không nhớ ra được nhỉ?",
    answer: "这个人我好像在{{哪儿}}见过,{{怎么}}就是想不起来呢?",
    answerPinyin:
      "Zhège rén wǒ hǎoxiàng zài nǎr jiànguo, zěnme jiù shì xiǎng bù qǐlái ne?",
    notes: [
      "哪儿 trong 在哪儿见过 là {{phiếm chỉ}}: “đâu đó / ở một nơi nào đó”, không phải hỏi.",
      "怎么 (zěnme) hỏi nguyên nhân: “sao lại …”. 想不起来 (xiǎng bù qǐlái) = không nhớ ra được.",
    ],
  },
];

const ZH_VI: Item[] = [
  {
    prompt: "股票我可没什么认识,不敢妄言,你还是问问内行的人吧!",
    promptPinyin:
      "Gǔpiào wǒ kě méi shénme rènshi, bù gǎn wàngyán, nǐ háishi wènwen nèiháng de rén ba!",
    answer:
      "Cổ phiếu thì tôi {{chẳng hiểu biết gì mấy}}, không dám nói bừa, bạn vẫn nên hỏi người trong nghề thì hơn!",
    notes: [
      "{{没什么 + danh từ}}: “chẳng có … gì mấy”, giọng khiêm tốn, giảm nhẹ mức độ.",
      "妄言 (wàngyán) = nói bừa; 内行 (nèiháng) = người trong nghề, người sành; 还是 … 吧 (háishi … ba) = vẫn nên … thì hơn.",
    ],
  },
  {
    prompt: "难怪人家都看不起他,谁让他老说谎呢?",
    promptPinyin:
      "Nánguài rénjia dōu kànbuqǐ tā, shéi ràng tā lǎo shuōhuǎng ne?",
    answer:
      "Chẳng trách ai nấy đều coi thường anh ta, {{ai bảo}} anh ta cứ hay nói dối cơ chứ?",
    notes: [
      "{{谁让 + …?}} là câu phản vấn: “ai bảo … đấy”, hàm ý tự làm tự chịu.",
      "难怪 (nánguài) = chẳng trách; 看不起 (kànbuqǐ) = coi thường; 老 (lǎo) ở đây là phó từ, nghĩa “cứ, hay”.",
    ],
  },
  {
    prompt: "她看起来挺柔顺的,谁能想到她的脾气怎么那么固执!",
    promptPinyin:
      "Tā kàn qǐlái tǐng róushùn de, shéi néng xiǎngdào tā de píqi zěnme nàme gùzhi!",
    answer:
      "Trông cô ấy hiền dịu như vậy, {{ai ngờ}} tính khí lại bướng bỉnh {{đến thế}}!",
    notes: [
      "{{谁能想到 …}}: “ai mà ngờ được …”, diễn đạt sự bất ngờ (phản vấn, ngụ ý không ai ngờ).",
      "{{怎么那么 + tính từ}}: giọng cảm thán, “sao lại … đến thế”. 固执 (gùzhi) = bướng bỉnh, cố chấp.",
    ],
  },
  {
    prompt: "你别整天对他拉着脸,时间长了,他哪儿能不离你而去?",
    promptPinyin:
      "Nǐ bié zhěngtiān duì tā lāzhe liǎn, shíjiān zhǎng le, tā nǎr néng bù lí nǐ ér qù?",
    answer:
      "Bạn đừng suốt ngày xị mặt với anh ấy, lâu dần, {{làm sao}} anh ấy {{không}} bỏ bạn mà đi được?",
    notes: [
      "{{哪儿能不 + …?}}: phản vấn kép phủ định, ý khẳng định mạnh: “làm sao mà không …”, tức là chắc chắn sẽ …",
      "拉着脸 (lāzhe liǎn) = xị mặt, kéo mặt xuống; 离…而去 (lí … ér qù) = rời bỏ … mà đi.",
    ],
  },
  {
    prompt: "人家一个姑娘家,你说话怎么那么不客气,多少也给人家留点面子嘛!",
    promptPinyin:
      "Rénjia yí ge gūniang jia, nǐ shuōhuà zěnme nàme bú kèqi, duōshǎo yě gěi rénjia liú diǎn miànzi ma!",
    answer:
      "Người ta là con gái, {{sao}} bạn nói chuyện chẳng khách sáo chút nào thế, {{ít nhiều}} cũng nên chừa cho người ta chút thể diện chứ!",
    notes: [
      "{{怎么那么 + …}}: giọng trách móc, “sao lại … như thế”. 人家 (rénjia) ở đây chỉ cô gái được nói đến.",
      "{{多少 + 也 + …}}: “ít nhiều cũng …”, 多少 ở đây là phó từ, không phải hỏi số lượng. 留面子 (liú miànzi) = chừa thể diện.",
    ],
  },
  {
    prompt: "他无论走到哪儿,乐观总是感染着身边的每个人。",
    promptPinyin:
      "Tā wúlùn zǒudào nǎr, lèguān zǒngshì gǎnrǎnzhe shēnbiān de měi ge rén.",
    answer:
      "Dù anh ấy đi đến {{đâu}}, sự lạc quan của anh ấy cũng luôn lan tỏa đến từng người xung quanh.",
    notes: [
      "{{无论 + 疑问代词 + 总是/都}}: “dù … đâu / nào … cũng …”, điều kiện thay đổi nhưng kết quả không đổi.",
      "感染 (gǎnrǎn) = lây lan, truyền sang (ở đây là truyền cảm xúc tích cực). Đề bài gốc ghi “这”, nên sửa thành “着” (zhe).",
    ],
  },
  {
    prompt: "相处多年了,但我不怎么了解他。",
    promptPinyin: "Xiāngchǔ duō nián le, dàn wǒ bù zěnme liǎojiě tā.",
    answer:
      "Quen biết nhau nhiều năm rồi mà tôi {{không hiểu rõ lắm}} về anh ấy.",
    notes: [
      "{{不怎么 + động từ/tính từ}}: “không … lắm”, giảm nhẹ mức độ phủ định.",
      "相处 (xiāngchǔ) = chung sống, qua lại với nhau; 了解 (liǎojiě) = hiểu rõ.",
    ],
  },
];

const TABS: { key: TabKey; label: string; items: Item[]; fromZh: boolean }[] = [
  {
    key: "vi-zh",
    label: "Bài 1 · Dịch Việt → Trung",
    items: VI_ZH,
    fromZh: false,
  },
  {
    key: "zh-vi",
    label: "Bài 2 · Dịch Trung → Việt",
    items: ZH_VI,
    fromZh: true,
  },
];

const CJK_FONT = '"Kaiti SC", "STKaiti", KaiTi, "楷体", serif';

/** Render text có đánh dấu {{...}}: tô nổi bật (answer) hoặc in đậm (note). */
function Rich({ text, mode }: { text: string; mode: "mark" | "bold" }) {
  return (
    <>
      {text.split(/(\{\{.*?\}\})/g).map((part, i) => {
        const m = part.match(/^\{\{(.*)\}\}$/);
        if (!m) return <span key={i}>{part}</span>;
        return mode === "mark" ? (
          <mark
            key={i}
            className="rounded-md bg-stone-300/80 px-0.5 text-inherit"
          >
            {m[1]}
          </mark>
        ) : (
          <strong key={i} className="font-semibold text-stone-800">
            {m[1]}
          </strong>
        );
      })}
    </>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 shrink-0 text-stone-400 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function InterrogativeTranslation() {
  const [tab, setTab] = useState<TabKey>("vi-zh");
  // Mặc định mở câu 1 ở mỗi tab (giống ảnh: "Đã mở 1/8 câu")
  const [opened, setOpened] = useState<Record<TabKey, number[]>>({
    "vi-zh": [],
    "zh-vi": [],
  });

  const current = TABS.find((t) => t.key === tab)!;
  const openList = opened[tab];

  const toggle = (idx: number) =>
    setOpened((prev) => ({
      ...prev,
      [tab]: prev[tab].includes(idx)
        ? prev[tab].filter((i) => i !== idx)
        : [...prev[tab], idx],
    }));

  const setAll = (open: boolean) =>
    setOpened((prev) => ({
      ...prev,
      [tab]: open ? current.items.map((_, i) => i) : [],
    }));

  return (
    <div className="mx-auto min-h-screen bg-white px-4 py-8 font-sans text-stone-900">
      <h1 className="mb-1 text-xl font-semibold">疑问代词特殊用法的翻译练习</h1>
      <p className="mb-5 text-sm text-stone-500">
        Luyện dịch với đại từ nghi vấn (cách dùng đặc biệt) · Yíwèn dàicí tèshū
        yòngfǎ de fānyì liànxí
      </p>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-1 rounded-sm bg-stone-200/80 p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-sm px-3 py-3 text-sm font-medium transition sm:text-base ${
              tab === t.key
                ? "bg-white text-stone-900 shadow"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-stone-500">
          Đã mở {openList.length}/{current.items.length} câu
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => setAll(true)}
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium hover:bg-stone-50"
          >
            Mở tất cả
          </button>
          <button
            onClick={() => setAll(false)}
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium hover:bg-stone-50"
          >
            Đóng tất cả
          </button>
        </div>
      </div>

      {/* Cards */}
      <ul className="mt-4 space-y-3">
        {current.items.map((item, idx) => {
          const isOpen = openList.includes(idx);
          return (
            <li
              key={`${tab}-${idx}`}
              className="overflow-hidden rounded-sm border border-stone-200 bg-white"
            >
              <button
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                className="flex w-full items-start gap-3 px-5 py-4 text-left hover:bg-stone-50/70"
              >
                <span className="mt-0.5 w-6 shrink-0 text-right font-medium text-stone-400">
                  {idx + 1}.
                </span>
                <span className="flex-1">
                  <span
                    className={`block text-lg leading-snug ${current.fromZh ? "" : ""}`}
                  >
                    {item.prompt}
                  </span>
                  {item.promptPinyin && (
                    <span className="mt-1 block text-sm italic text-stone-500">
                      {item.promptPinyin}
                    </span>
                  )}
                </span>
                <span className="mt-1">
                  <Chevron open={isOpen} />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-stone-200 bg-stone-50 px-5 py-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Đáp án
                  </p>
                  <p
                    className={`mt-2 ${
                      current.fromZh
                        ? "text-xl leading-relaxed"
                        : "text-3xl leading-snug"
                    }`}
                    style={
                      current.fromZh ? undefined : { fontFamily: CJK_FONT }
                    }
                  >
                    <Rich text={item.answer} mode="mark" />
                  </p>
                  {item.answerPinyin && (
                    <p className="mt-2 text-sm italic text-stone-500">
                      {item.answerPinyin}
                    </p>
                  )}

                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Giải thích
                  </p>
                  <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-stone-600">
                    {item.notes.map((n, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400" />
                        <span>
                          <Rich text={n} mode="bold" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
