"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// 课文 (bài 9 综合填空: 换换搭档): [[ [ "câu có {1|đáp án}", "pinyin", "tiếng Việt" ], ... ], ... ]
const P = [
  [
    [
      "邻居一个小女孩儿{1|在}一家体育馆工作。",
      "Línjū yí ge xiǎo nǚháir zài yì jiā tǐyùguǎn gōngzuò.",
      "Một cô bé hàng xóm làm việc ở một nhà thi đấu thể thao.",
    ],
    [
      "她说:“在羽毛球馆看人打球,发现了一{2|个}非常有趣的现象。”",
      "Tā shuō: “Zài yǔmáoqiúguǎn kàn rén dǎqiú, fāxiàn le yí ge fēicháng yǒuqù de xiànxiàng.”",
      "Cô bé nói: “Xem người ta chơi cầu ở nhà thi đấu cầu lông, mình phát hiện ra một hiện tượng vô cùng thú vị.”",
    ],
  ],
  [
    [
      "两对夫妻双打,当然是两位先生和各自的太太搭配。",
      "Liǎng duì fūqī shuāngdǎ, dāngrán shì liǎng wèi xiānsheng hé gèzì de tàitai dāpèi.",
      "Hai cặp vợ chồng đánh đôi, đương nhiên là hai ông chồng ghép cặp với vợ của mình.",
    ],
    [
      "奇怪{3|的}是,夫妻之间常常吵架,男的说女的打{4|得}不对,女的说男的打{5|得}不好,两人互相埋怨,结果闹得几乎无法再继续打下{6|去}了。",
      "Qíguài de shì, fūqī zhījiān chángcháng chǎojià, nán de shuō nǚ de dǎ de bú duì, nǚ de shuō nán de dǎ de bù hǎo, liǎng rén hùxiāng mányuàn, jiéguǒ nào de jīhū wúfǎ zài jìxù dǎ xiàqù le.",
      "Điều lạ là vợ chồng thường cãi nhau: chồng nói vợ đánh không đúng, vợ nói chồng đánh không tốt, hai người trách móc lẫn nhau, kết quả ầm ĩ đến mức gần như không thể tiếp tục đánh nữa.",
    ],
  ],
  [
    [
      "这时候,邻居女孩儿很有经验地走过去,{7|建议}他们“换换搭档”,就是让各自的太太换到对方一边去,再开始打。",
      "Zhè shíhou, línjū nǚháir hěn yǒu jīngyàn de zǒu guòqù, jiànyì tāmen “huànhuan dādàng”, jiù shì ràng gèzì de tàitai huàn dào duìfāng yìbiān qù, zài kāishǐ dǎ.",
      "Lúc này, cô bé hàng xóm rất từng trải bước tới, đề nghị họ “đổi cặp một chút”, tức là để vợ của mỗi người đổi sang bên đối phương rồi bắt đầu đánh lại.",
    ],
  ],
  [
    [
      "结果,球场{8|上}充满了欢笑,双方打得高高兴兴,不愿离去。",
      "Jiéguǒ, qiúchǎng shàng chōngmǎn le huānxiào, shuāngfāng dǎ de gāogāoxìngxìng, bú yuàn líqù.",
      "Kết quả, sân cầu tràn ngập tiếng cười, hai bên chơi vui vẻ, không muốn rời đi.",
    ],
  ],
];

// Sách chưa cung cấp đáp án bài 9: đáp án dưới đây điền theo ngữ cảnh, cần đối chiếu.
const ANS = ["在", "个", "的", "得", "得", "去", "建议", "上"];

// Ghi chú đáp án khác (footer): [số câu, đáp án, đáp án khác hoặc "—", ghi chú]
const NOTES = [
  [
    2,
    "个",
    "种",
    "一个非常有趣的现象 hoặc 一种非常有趣的现象 đều đúng (一种 nhấn mạnh loại hiện tượng).",
  ],
  [
    7,
    "建议",
    "提议",
    "建议 / 提议 (đề nghị) đều đúng; 劝 (khuyên) hoặc 让 (bảo, để) cũng nói được nhưng sắc thái khác, 建议 hợp nhất với câu có “换换搭档”.",
  ],
  [
    8,
    "上",
    "里",
    "球场上 (trên sân) hoặc 球场里 (trong sân) đều đúng; 上 thường dùng hơn với “sân”.",
  ],
  [
    3,
    "的",
    "—",
    "奇怪的是… là cấu trúc cố định (điều lạ là…); không có đáp án thay thế.",
  ],
  [
    "4, 5",
    "得",
    "—",
    "Bổ ngữ trạng thái: 打得不对 / 打得不好; không dùng 的 hay 地.",
  ],
  [6, "去", "—", "打下去 (tiếp tục đánh); 下去 biểu thị hành động tiếp diễn."],
];

// Bài 8: 情景表达. Sách không có đáp án; phần gợi ý là câu mẫu.
// [câu, pinyin, dịch + gợi ý]
const Q8A = [
  [
    "我想让朋友和我分享快乐和喜悦。",
    "Wǒ xiǎng ràng péngyou hé wǒ fēnxiǎng kuàilè hé xǐyuè.",
    "Tôi muốn để bạn bè cùng chia sẻ niềm vui và hạnh phúc với tôi. Tình huống: bạn có chuyện vui, món ngon hoặc món quà và muốn mời bạn bè cùng hưởng, hoặc giải thích vì sao mình rủ bạn.",
  ],
  [
    "没办法,我只好这样做。",
    "Méi bànfǎ, wǒ zhǐhǎo zhèyàng zuò.",
    "Hết cách, tôi đành làm như vậy. Tình huống: giải thích lý do khi bạn buộc phải làm một việc mình không muốn vì không còn lựa chọn khác.",
  ],
  [
    "当时我真的感到非常尴尬。",
    "Dāngshí wǒ zhēn de gǎndào fēicháng gāngà.",
    "Lúc đó tôi thật sự cảm thấy vô cùng ngượng ngùng. Tình huống: kể lại một lần rơi vào hoàn cảnh khó xử, mất mặt (nói sai, gặp người không nên gặp…).",
  ],
];
const Q8B = [
  [
    "你的书包丢了,不久有人给你送回来了。(没想到)",
    "Nǐ de shūbāo diū le, bùjiǔ yǒu rén gěi nǐ sòng huílái le. (Méi xiǎngdào)",
    "Cặp sách của bạn bị mất, không lâu sau có người mang trả lại. Gợi ý: 我的书包丢了,没想到不久就有人给我送回来了。(Wǒ de shūbāo diū le, méi xiǎngdào bùjiǔ jiù yǒu rén gěi wǒ sòng huílái le.)",
  ],
  [
    "你买了一件和朋友一样的衣服,但价钱却比朋友的贵得多。(竟然)",
    "Nǐ mǎi le yí jiàn hé péngyou yíyàng de yīfu, dàn jiàqian què bǐ péngyou de guì de duō. (Jìngrán)",
    "Bạn mua chiếc áo giống bạn mình nhưng giá lại đắt hơn nhiều. Gợi ý: 我买了一件和朋友一样的衣服,价钱竟然比她的贵得多!(Wǒ mǎi le yí jiàn hé péngyou yíyàng de yīfu, jiàqian jìngrán bǐ tā de guì de duō!)",
  ],
  [
    "你送给朋友一件小礼物,他问你为什么。(只是)",
    "Nǐ sòng gěi péngyou yí jiàn xiǎo lǐwù, tā wèn nǐ wèishénme. (Zhǐshì)",
    "Bạn tặng bạn một món quà nhỏ, bạn ấy hỏi vì sao. Gợi ý: 没什么,我只是想送你一件小礼物。(Méi shénme, wǒ zhǐshì xiǎng sòng nǐ yí jiàn xiǎo lǐwù.)",
  ],
];

// Hội thoại: [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "追问 Making a detailed inquiry · Hỏi dồn, hỏi sâu",
    [
      [
        "A",
        "我问你一个问题,可以吗?",
        "Wǒ wèn nǐ yí ge wèntí, kěyǐ ma?",
        "Mình hỏi bạn một câu được không?",
      ],
      [
        "B",
        "当然可以。什么问题?你说吧。",
        "Dāngrán kěyǐ. Shénme wèntí? Nǐ shuō ba.",
        "Tất nhiên được. Câu hỏi gì? Bạn nói đi.",
      ],
      [
        "A",
        "我的问题是,一个人该不该和别人分享快乐和喜悦?",
        "Wǒ de wèntí shì, yí ge rén gāi bu gāi hé biérén fēnxiǎng kuàilè hé xǐyuè?",
        "Câu hỏi của mình là: một người có nên chia sẻ niềm vui và hạnh phúc với người khác không?",
      ],
      [
        "B",
        "当然应该。一个善良的人,在他得到快乐的时候,会自然地想到与别人分享。",
        "Dāngrán yīnggāi. Yí ge shànliáng de rén, zài tā dédào kuàilè de shíhou, huì zìrán de xiǎngdào yǔ biérén fēnxiǎng.",
        "Tất nhiên là nên. Một người lương thiện, khi có được niềm vui, sẽ tự nhiên (自然 zìrán) nghĩ đến chuyện chia sẻ với người khác.",
      ],
      [
        "A",
        "那为什么这个送葡萄的人竟遇到那么多的麻烦?",
        "Nà wèishénme zhège sòng pútao de rén jìng yùdào nàme duō de máfan?",
        "Vậy vì sao người tặng nho này lại gặp nhiều rắc rối như thế?",
      ],
      [
        "B",
        "我想这个故事当然不只是说送葡萄,它表现的是人和人之间的关系。",
        "Wǒ xiǎng zhège gùshi dāngrán bù zhǐshì shuō sòng pútao, tā biǎoxiàn de shì rén hé rén zhījiān de guānxi.",
        "Mình nghĩ câu chuyện này tất nhiên không chỉ nói về chuyện tặng nho, nó thể hiện mối quan hệ giữa người với người.",
      ],
      [
        "A",
        "人和人之间的关系为什么这么复杂?为什么善良的人总是那么容易被误解?",
        "Rén hé rén zhījiān de guānxi wèishénme zhème fùzá? Wèishénme shànliáng de rén zǒngshì nàme róngyì bèi wùjiě?",
        "Vì sao quan hệ giữa người với người lại phức tạp (复杂 fùzá) thế? Vì sao người lương thiện luôn dễ bị hiểu lầm như vậy?",
      ],
      [
        "B",
        "这可能就是作者想要告诉我们的吧。",
        "Zhè kěnéng jiù shì zuòzhě xiǎngyào gàosu wǒmen de ba.",
        "Có lẽ đây chính là điều tác giả muốn nói với chúng ta.",
      ],
    ],
  ],
];

// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "搭档",
    "dādàng",
    "名 / 动",
    "ĐÁP ĐƯƠNG",
    "bạn đồng hành, cộng sự, người cùng cặp; hợp tác · partner",
    "好搭档 · 换搭档 · 跟 / 和 + người + 搭档 · 双打搭档 (cặp đánh đôi)",
    "我们是很好的搭档。",
    "Wǒmen shì hěn hǎo de dādàng.",
    "Chúng tôi là cặp cộng sự rất ăn ý.",
    "伙伴 huǒbàn: bạn đồng hành, đồng đội · 同伴 tóngbàn: người cùng đi · 拍档 pāidàng: cộng sự (cách nói của Hồng Kông)",
    "黄金搭档 huángjīn dādàng: cặp bài trùng · 搭配 dāpèi: phối hợp, ghép cặp",
  ],
  [
    2,
    "羽毛球",
    "yǔmáoqiú",
    "名",
    "VŨ MAO CẦU",
    "cầu lông (môn thể thao, quả cầu) · badminton",
    "打羽毛球 · 羽毛球拍 (vợt) / 羽毛球馆 (nhà thi đấu) · Lượng từ quả cầu: 个",
    "周末我们常常去打羽毛球。",
    "Zhōumò wǒmen chángcháng qù dǎ yǔmáoqiú.",
    "Cuối tuần chúng tôi thường đi đánh cầu lông.",
    "羽球 yǔqiú: cầu lông (nói tắt, khẩu ngữ)",
    "单打 dāndǎ: đánh đơn · 双打 shuāngdǎ: đánh đôi · 乒乓球 pīngpāngqiú: bóng bàn",
  ],
  [
    3,
    "现象",
    "xiànxiàng",
    "名",
    "HIỆN TƯỢNG",
    "hiện tượng · phenomenon",
    "一种 / 一个 + 现象 · 社会 / 自然 / 普遍 + 现象 · 这种现象",
    "这是一种很普遍的现象。",
    "Zhè shì yì zhǒng hěn pǔbiàn de xiànxiàng.",
    "Đây là một hiện tượng rất phổ biến.",
    "情况 qíngkuàng: tình hình · (đối lập) 本质 běnzhì: bản chất",
    "景象 jǐngxiàng: cảnh tượng · 象 xiàng: hình dáng",
  ],
  [
    4,
    "埋怨",
    "mányuàn",
    "动",
    "MAI OÁN",
    "oán trách, trách móc · to complain",
    "埋怨 + người · 互相埋怨 · 别 / 不要 + 埋怨",
    "不要总是埋怨别人。",
    "Bú yào zǒngshì mányuàn biérén.",
    "Đừng lúc nào cũng trách người khác.",
    "抱怨 bàoyuàn: than phiền, oán thán (cả hoàn cảnh lẫn người) · 责怪 zéguài: trách mắng · 怪 guài: trách (khẩu ngữ)",
    "埋怨 thường trách người liên quan vì họ gây ra kết quả xấu; 抱怨 nghiêng về than thở nói chung",
  ],
  [
    5,
    "闹",
    "nào",
    "动",
    "NÁO",
    "làm ồn, gây chuyện, cãi vã · to make a scene",
    "闹 + 得 + kết quả (闹得…) · 闹矛盾 · 吵闹 (cãi ồn)",
    "他们俩闹得很不愉快。",
    "Tāmen liǎ nào de hěn bù yúkuài.",
    "Hai người họ cãi nhau đến mức rất không vui.",
    "吵 chǎo: cãi, ồn · 吵闹 chǎonào: ồn ào, cãi lộn · 折腾 zhēteng: làm đảo lộn, vật vã",
    "热闹 rènao: náo nhiệt · 闹钟 nàozhōng: đồng hồ báo thức · 闹笑话 nào xiàohua: làm trò cười",
  ],
  [
    6,
    "经验",
    "jīngyàn",
    "名",
    "KINH NGHIỆM",
    "kinh nghiệm · experience",
    "有 / 没有 + 经验 · 工作 / 教学 + 经验 · 积累经验 · 很有经验地 + V",
    "他有很多教学经验。",
    "Tā yǒu hěn duō jiàoxué jīngyàn.",
    "Anh ấy có nhiều kinh nghiệm giảng dạy.",
    "经历 jīnglì: những gì đã trải qua (sự việc, quá trình) · 阅历 yuèlì: từng trải (văn viết)",
    "经验 là tri thức, kỹ năng rút ra được; 经历 là bản thân quá trình đã trải qua",
  ],
];

// Bài dịch Việt – Trung: lấy câu từ 课文 (P) và 交际会话 (C); bỏ ký hiệu ô trống {n|đáp án}
const stripBlank = (s) => s.replace(/\{\d+\|([^}]*)\}/g, "$1");
const QUIZ_LESSON = {
  id: "gthnq5-lesson6-supplementary",
  title: "",
  items: [
    ...P.flat().map(([zh, pinyin, vietnamese]) => ({
      zh: stripBlank(zh),
      pinyin,
      vietnamese,
    })),
    ...C.flatMap(([, lines]) =>
      lines.map(([speaker, zh, pinyin, vietnamese]) => ({
        speaker,
        zh,
        pinyin,
        vietnamese,
      })),
    ),
  ],
};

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
      {all ? "Ẩn pinyin + dịch" : "Hiện tất cả pinyin + dịch"}
    </button>
  );
}

export default function Lesson6BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">第六课 吃葡萄 · 补充课文</h1>
      <p className="mb-4 text-sm text-stone-500">
        汉语教程 (第3版) 第三册 上 · Bài 8 + Bài 9 · Bài khoá phụ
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
          <h2 className="mb-1 text-lg font-bold">
            9 综合填空 (đã điền đáp án)
          </h2>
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
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          <Toggle all={all} setAll={setAll} />
          <div className="ztai__zh mb-3 text-center text-2xl">
            换换搭档 _ huàn huàn dādàng _ đổi bạn đồng hành
          </div>
          {P.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
          ))}

          <h2 className="ztai__zh mb-1 mt-8 text-2xl">8 情景表达</h2>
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

      {tab === 1 && (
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

      {tab === 2 && (
        <div>
          <h2 className="ztai__zh mb-1 text-2xl">
            10 交际会话 · Communication
          </h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          <Toggle all={all} setAll={setAll} />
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

      {tab === 3 && <TranslationQuiz lesson={QUIZ_LESSON} />}

      <footer className="mt-8 border-t pt-3 text-sm text-gray-600">
        <div className="mb-1 font-semibold">Ghi chú đáp án khác</div>
        <p className="mb-2 text-gray-500">
          Lưu ý: sách chưa có đáp án bài 9, các đáp án ở trên được điền theo ngữ
          cảnh; hãy đối chiếu với đáp án của sách / giáo viên.
        </p>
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
  );
}
