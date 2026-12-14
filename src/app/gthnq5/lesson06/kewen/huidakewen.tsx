"use client";

import { useState } from "react";

type Sentence = { zh: string; py: string; vi: string };

/* ---------- Dữ liệu ---------- */

const summary: Sentence[] = [
  {
    zh: "课文里讲到一个男人，他种了一棵葡萄树，这棵树一直半死不活的。",
    py: "Kèwén lǐ jiǎng dào yí ge nánrén, tā zhòngle yì kē pútáo shù, zhè kē shù yìzhí bàn sǐ bù huó de.",
    vi: "Bài khoá kể về một người đàn ông, ông trồng một cây nho, cây này cứ sống dở chết dở mãi.",
  },
  {
    zh: "不料，它竟然长得郁郁葱葱，还结出了许多葡萄。",
    py: "Bùliào, tā jìngrán zhǎng de yùyù cōngcōng, hái jié chū le xǔduō pútao.",
    vi: "Không ngờ, nó lại mọc lên tươi tốt um tùm, thậm chí còn ra nhiều nho.",
  },
  {
    zh: "葡萄成熟时，他想送一些给别人尝尝，让大家也分享一下他收获的喜悦。",
    py: "Pútáo chéngshú shí, tā xiǎng sòng yìxiē gěi biérén chángchang, ràng dàjiā yě fēnxiǎng yíxià tā shōuhuò de xǐyuè.",
    vi: "Khi nho chín, ông muốn tặng một ít cho người khác nếm thử, để mọi người cũng chia sẻ niềm vui thu hoạch của ông.",
  },
  {
    zh: "但是，真正懂得品尝葡萄的，却只有一个孩子。",
    py: "Dànshì, zhēnzhèng dǒngde pǐncháng pútáo de, què zhǐyǒu yí ge háizi.",
    vi: "Nhưng người thực sự biết thưởng thức nho thì chỉ có một đứa trẻ.",
  },
];

const questions: {
  zh: Sentence;
  answer: Sentence[];
}[] = [
  {
    zh: {
      zh: "你觉得这篇文章要说明什么？",
      py: "Nǐ juéde zhè piān wénzhāng yào shuōmíng shénme?",
      vi: "Bạn thấy bài văn này muốn nói lên điều gì?",
    },
    answer: [
      {
        zh: "有时候送别人礼物，其实也没有别的意思，只是想跟对方分享一下心意，有时候只是想看对方开心一下。",
        py: "Yǒu shíhou sòng biérén lǐwù, qíshí yě méiyǒu bié de yìsi, zhǐ shì xiǎng gēn duìfāng fēnxiǎng yíxià xīnyì, yǒu shíhou zhǐ shì xiǎng kàn duìfāng kāixīn yíxià.",
        vi: "Đôi khi tặng quà cho người khác, thực ra không có ý gì khác, chỉ là muốn chia sẻ với họ một chút, có khi chỉ là muốn nhìn thấy người đó có một khoảnh khắc vui vẻ hạnh phúc giữa cuộc sống bộn bè lo toan.",
      },
      {
        zh: "但是生活并不简单，在成年人的世界里，每个人往往都有自己的心思，只有孩子们收到礼物时才是真正高高兴兴的。",
        py: "Dànshì shēnghuó bìng bù jiǎndān, zài chéngniánrén de shìjiè lǐ, měi ge rén wǎngwǎng dōu yǒu zìjǐ de xīnsi, zhǐyǒu háizimen shōudào lǐwù shí cái shì zhēnzhèng gāogāoxìngxìng de.",
        vi: "Nhưng cuộc sống không hề đơn giản, trong thế giới của người trưởng thành, mỗi người thường đều có tâm tư riêng, chỉ có trẻ con khi nhận được quà mới thực sự vui vẻ.",
      },
      {
        zh: "对我来说恰恰相反。",
        py: "Duì wǒ lái shuō qiàqià xiāngfǎn.",
        vi: "Đối với tôi thì hoàn toàn ngược lại.",
      },
      {
        zh: "小时候，我绝对不被允许接受陌生人的任何东西，更不可能随便吃陌生人给的食物。",
        py: "Xiǎo shíhou, wǒ juéduì bú bèi yǔnxǔ jiēshòu mòshēngrén de rènhé dōngxi, gèng bù kěnéng suíbiàn chī mòshēngrén gěi de shíwù.",
        vi: "Hồi nhỏ, tôi tuyệt đối không được phép nhận bất cứ thứ gì của người lạ, càng không thể tự ý ăn đồ ăn người lạ đưa.",
      },
      {
        zh: "但现在，邻居送什么我都会收下，一点也不见外。",
        py: "Dàn xiànzài, línjū sòng shénme wǒ dōu huì shōuxià, yìdiǎn yě bú jiànwài.",
        vi: "Nhưng bây giờ, hàng xóm tặng gì tôi cũng nhận, không hề khách sáo.",
      },
    ],
  },
  {
    zh: {
      zh: "你和邻居是怎么相处的？",
      py: "Nǐ hé línjū shì zěnme xiāngchǔ de?",
      vi: "Bạn và hàng xóm chung sống với nhau như thế nào?",
    },
    answer: [
      {
        zh: "我的邻居和朋友经常给我带一些家乡的水果。",
        py: "Wǒ de línjū hé péngyou jīngcháng gěi wǒ dài yìxiē jiāxiāng de shuǐguǒ.",
        vi: "Hàng xóm và bạn bè của mình thường mang cho mình ít trái cây quê nhà.",
      },
      {
        zh: "整个夏天，我都有吃不完的榴莲和牛油果，都是自己家果园种的。",
        py: "Zhěnggè xiàtiān, wǒ dōu yǒu chī bu wán de liúlián hé niúyóuguǒ, dōu shì zìjǐ jiā guǒyuán zhòng de.",
        vi: "Suốt mùa hè, mình có sầu riêng và bơ ăn không hết, toàn là do vườn nhà họ trồng.",
      },
      {
        zh: "如果我有什么东西，也会分给他们。",
        py: "Rúguǒ wǒ yǒu shénme dōngxi, yě huì fēn gěi tāmen.",
        vi: "Nếu mình có gì thì cũng chia cho họ.",
      },
      {
        zh: "有时候他们工作忙，也会请我帮忙看着孩子，或者接送一下。",
        py: "Yǒu shíhou tāmen gōngzuò máng, yě huì qǐng wǒ bāngmáng kānzhe háizi, huòzhě jiēsòng yíxià.",
        vi: "Có lúc họ bận việc, cũng nhờ mình trông con giúp, hoặc đưa đón một chút.",
      },
      {
        zh: "朋友邻居就是这样，经常互相来往，互相帮助。",
        py: "Péngyou línjū jiù shì zhèyàng, jīngcháng hùxiāng láiwǎng, hùxiāng bāngzhù.",
        vi: "Bạn bè hàng xóm là như vậy đó, thường xuyên qua lại, giúp đỡ lẫn nhau.",
      },
      {
        zh: "在西贡，爸爸妈妈和兄弟姐妹都不在身边。",
        py: "Zài Xīgòng, bàba māma hé xiōngdì jiěmèi dōu bú zài shēnbiān.",
        vi: "Ở Sài Gòn, bố mẹ và anh chị em đều không ở bên cạnh.",
      },
      {
        zh: "要是像课文里那样客气，遇到什么事儿就不知道找谁帮忙了。",
        py: "Yàoshi xiàng kèwén lǐ nàyàng kèqi, yùdào shénme shìr jiù bù zhīdào zhǎo shéi bāngmáng le.",
        vi: "Nếu cũng khách sáo như trong bài khoá thì gặp chuyện gì cũng không biết tìm ai giúp.",
      },
    ],
  },
];

/* ---------- Component hiển thị ---------- */

function Reveal({ sentence }: { sentence: Sentence }) {
  return (
    <div className="space-y-1 border-l-2 border-stone-300 pl-3">
      <p className="ztai__py text-md text-stone-500">{sentence.py}</p>
      <p className="text-sm text-stone-800">{sentence.vi}</p>
    </div>
  );
}

/** Một đoạn văn: bấm vào từng câu để xem pinyin + nghĩa, hoặc bấm "Cả đoạn". */
function Paragraph({
  id,
  sentences,
  open,
  toggle,
  toggleMany,
}: {
  id: string;
  sentences: Sentence[];
  open: Set<string>;
  toggle: (key: string) => void;
  toggleMany: (keys: string[]) => void;
}) {
  const keys = sentences.map((_, i) => `${id}-${i}`);
  const allOpen = keys.every((k) => open.has(k));

  return (
    <div className="space-y-3">
      <p className="font-serif text-2xl leading-8 text-stone-900">
        {sentences.map((s, i) => {
          const key = keys[i];
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggle(key)}
              aria-expanded={open.has(key)}
              className={`ztai__zh text-left transition-colors hover:bg-amber-100 ${
                open.has(key) ? "bg-amber-100" : ""
              }`}
            >
              {s.zh}
            </button>
          );
        })}
      </p>

      <button
        type="button"
        onClick={() => toggleMany(keys)}
        className="text-md text-stone-500 hover:text-stone-800"
      >
        {allOpen ? "≖⩊≖" : "≖⩊≖"}
      </button>

      {sentences.map((s, i) =>
        open.has(keys[i]) ? <Reveal key={keys[i]} sentence={s} /> : null,
      )}
    </div>
  );
}

/* ---------- Trang ---------- */

export default function Lesson16Reading() {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  // Nếu tất cả đang mở thì đóng hết, ngược lại mở hết
  const toggleMany = (keys: string[]) =>
    setOpen((prev) => {
      const next = new Set(prev);
      const allOpen = keys.every((k) => next.has(k));
      keys.forEach((k) => (allOpen ? next.delete(k) : next.add(k)));
      return next;
    });

  return (
    <main className="mx-3 space-y-8 border-t border-stone-300 py-8 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-6">
      <Paragraph
        id="summary"
        sentences={summary}
        open={open}
        toggle={toggle}
        toggleMany={toggleMany}
      />

      <ol className="space-y-8">
        {questions.map((q, qi) => {
          const qKey = `q${qi}`;
          return (
            <li key={qKey} className="space-y-3">
              <div className="flex gap-2">
                <span className="font-serif text-lg text-stone-900">
                  {qi + 1}.
                </span>
                <button
                  type="button"
                  onClick={() => toggle(qKey)}
                  aria-expanded={open.has(qKey)}
                  className={`ztai__zh text-left font-serif text-2xl leading-8 text-stone-900 hover:bg-amber-100 ${
                    open.has(qKey) ? "bg-amber-100" : ""
                  }`}
                >
                  {q.zh.zh}
                </button>
              </div>

              {open.has(qKey) && (
                <div className="pl-7">
                  <Reveal sentence={q.zh} />
                </div>
              )}

              <div className="pl-7">
                <Paragraph
                  id={`a${qi}`}
                  sentences={q.answer}
                  open={open}
                  toggle={toggle}
                  toggleMany={toggleMany}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
