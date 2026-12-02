"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// ===== Bài 7: 下列情景怎么说 (用“动词+可能补语”) =====
// [câu hỏi, pinyin, dịch + gợi ý]
const Q7 = [
  [
    "一个女同学拿了很多东西，你想帮她拿，怎么说？",
    "Yí ge nǚ tóngxué ná le hěn duō dōngxi, nǐ xiǎng bāng tā ná, zěnme shuō?",
    "Một bạn nữ cầm nhiều đồ, bạn muốn giúp cô ấy cầm, nói thế nào? Gợi ý: 东西太多了，你拿不了，我帮你拿吧。(Dōngxi tài duō le, nǐ ná bù liǎo, wǒ bāng nǐ ná ba.)",
  ],
  [
    "你想把一个冰箱搬出去，可是一个人搬不动，你想请朋友帮忙，怎么说？",
    "Nǐ xiǎng bǎ yí ge bīngxiāng bān chūqù, kěshì yí ge rén bān bú dòng, nǐ xiǎng qǐng péngyou bāngmáng, zěnme shuō?",
    "Bạn muốn khiêng một cái tủ lạnh ra ngoài, nhưng một mình khiêng không nổi, bạn muốn nhờ bạn bè giúp, nói sao? Gợi ý: 这个冰箱我一个人搬不动，你能帮我一下儿吗？(Zhège bīngxiāng wǒ yí ge rén bān bú dòng, nǐ néng bāng wǒ yíxiàr ma?)",
  ],
  [
    "老师说明天要听写25个生词，你觉得太多，记不住，怎么说？",
    "Lǎoshī shuō míngtiān yào tīngxiě èrshíwǔ ge shēngcí, nǐ juéde tài duō, jì bú zhù, zěnme shuō?",
    "Thầy nói mai sẽ nghe viết 25 từ mới, bạn thấy quá nhiều, nhớ không nổi, nói sao? Gợi ý: 老师，25个生词太多了，我记不住。(Lǎoshī, èrshíwǔ ge shēngcí tài duō le, wǒ jì bú zhù.)",
  ],
  [
    "你去邮局给国内的朋友寄书，你想知道什么时候能寄到，怎么问工作人员？",
    "Nǐ qù yóujú gěi guónèi de péngyou jì shū, nǐ xiǎng zhīdào shénme shíhou néng jì dào, zěnme wèn gōngzuò rényuán?",
    "Bạn đến bưu điện gửi sách cho bạn trong nước, bạn muốn biết khi nào có thể gửi đến, hỏi nhân viên thế nào? Gợi ý: 请问，这些书什么时候能寄到？(Qǐngwèn, zhèxiē shū shénme shíhou néng jì dào?)",
  ],
  [
    "你穿36号的鞋，售货员给你了一双35号的，你要怎么对她说？",
    "Nǐ chuān sānshíliù hào de xié, shòuhuòyuán gěi nǐ le yì shuāng sānshíwǔ hào de, nǐ yào zěnme duì tā shuō?",
    "Bạn mang giày số 36, nhân viên bán hàng đưa cho bạn một đôi số 35, bạn nói với cô ấy thế nào? Gợi ý: 这双鞋太小了，我穿不了，请给我拿一双36号的。(Zhè shuāng xié tài xiǎo le, wǒ chuān bù liǎo, qǐng gěi wǒ ná yì shuāng sānshíliù hào de.)",
  ],
];

// ===== Bài 8: 交际会话 =====
// [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "转告 Passing on a message · Chuyển lời",
    [
      [
        "A",
        "老师，麦克让我告诉您，他今天去不了了。",
        "Lǎoshī, Màikè ràng wǒ gàosu nín, tā jīntiān qù bù liǎo le.",
        "Thưa thầy, Mike bảo em nói với thầy, hôm nay anh ấy không đi được.",
      ],
      ["B", "他怎么了？", "Tā zěnme le?", "Anh ấy bị sao vậy?"],
      ["A", "他感冒了。", "Tā gǎnmào le.", "Anh ấy bị cảm rồi."],
    ],
  ],
  [
    "表达可能 Expressing a potentiality · Diễn đạt khả năng",
    [
      [
        "A",
        "你的腿怎么样了？",
        "Nǐ de tuǐ zěnme yàng le?",
        "Chân của bạn thế nào rồi?",
      ],
      ["B", "好多了。", "Hǎo duō le.", "Đỡ nhiều rồi."],
      ["A", "走得了路吗？", "Zǒu de liǎo lù ma?", "Đi lại được chưa?"],
      [
        "B",
        "现在还走不了路，一走就疼得很。",
        "Xiànzài hái zǒu bù liǎo lù, yì zǒu jiù téng de hěn.",
        "Bây giờ vẫn chưa đi được, cứ đi là đau lắm.",
      ],
      [
        "A",
        "后天就是春节了，你回得来回不来？",
        "Hòutiān jiù shì Chūnjié le, nǐ huí de lái huí bù lái?",
        "Ngày kia là Tết rồi, bạn về được không?",
      ],
      [
        "B",
        "这儿今天下大雪，飞机飞不了。天气预报说，明天晴天，明天一定回得去。",
        "Zhèr jīntiān xià dàxuě, fēijī fēi bù liǎo. Tiānqì yùbào shuō, míngtiān qíngtiān, míngtiān yídìng huí de qù.",
        "Ở đây hôm nay tuyết rơi to, máy bay không bay được. Dự báo thời tiết nói mai trời nắng, mai nhất định về được.",
      ],
      [
        "A",
        "我等你回来过节呢，一定要回来啊！",
        "Wǒ děng nǐ huílái guòjié ne, yídìng yào huílái a!",
        "Tớ đợi cậu về ăn Tết đấy, nhất định phải về nhé!",
      ],
    ],
  ],
];

// ===== Bài 9: 读后复述 “画蛇添足” =====
const P9 = [
  [
    [
      "从前，有几个人得到了一壶酒。他们谁都想喝这壶酒，可是这壶酒只够一个人喝，给谁喝呢，半天决定不了。",
      "Cóngqián, yǒu jǐ ge rén dédào le yì hú jiǔ. Tāmen shéi dōu xiǎng hē zhè hú jiǔ, kěshì zhè hú jiǔ zhǐ gòu yí ge rén hē, gěi shéi hē ne, bàntiān juédìng bù liǎo.",
      "Ngày xưa, có mấy người được một bình rượu. Ai cũng muốn uống bình rượu này, nhưng bình rượu chỉ đủ cho một người uống, cho ai uống đây, nửa ngày không quyết định được.",
    ],
    [
      "一个人说：“这样吧，我们每个人都在地上画一条蛇。谁先画完，这壶酒就给谁喝。”",
      "Yí ge rén shuō: “Zhèyàng ba, wǒmen měi ge rén dōu zài dìshang huà yì tiáo shé. Shéi xiān huà wán, zhè hú jiǔ jiù gěi shéi hē.”",
      "Một người nói: “Thế này nhé, mỗi người chúng ta vẽ một con rắn trên mặt đất. Ai vẽ xong trước, bình rượu này cho người đó uống.”",
    ],
    [
      "大家都同意他的办法，于是就在地上画了起来。",
      "Dàjiā dōu tóngyì tā de bànfǎ, yúshì jiù zài dìshang huà le qǐlái.",
      "Mọi người đều đồng ý với cách của anh ta, thế là bắt đầu vẽ trên mặt đất.",
    ],
    [
      "有一个人很快把蛇画好了。他看别人还都没有画完，就左手拿起酒壶，右手又画起来，还得意地说：“你们画得太慢了！你们看我，还能给蛇添上几只脚呢。”",
      "Yǒu yí ge rén hěn kuài bǎ shé huà hǎo le. Tā kàn biérén hái dōu méiyǒu huà wán, jiù zuǒshǒu ná qǐ jiǔhú, yòushǒu yòu huà qǐlái, hái déyì de shuō: “Nǐmen huà de tài màn le! Nǐmen kàn wǒ, hái néng gěi shé tiān shàng jǐ zhī jiǎo ne.”",
      "Có một người rất nhanh vẽ xong con rắn. Anh ta thấy người khác vẫn chưa vẽ xong, bèn tay trái cầm bình rượu, tay phải lại vẽ tiếp, còn đắc ý nói: “Các anh vẽ chậm quá! Các anh xem tôi, còn có thể thêm mấy cái chân cho rắn nữa kìa.”",
    ],
  ],
  [
    [
      "当他正在给蛇画脚的时候，另一个人也把蛇画好了，就把酒壶拿了过去，说：“蛇是没有脚的，你给它画上了脚，就不是蛇了。所以，第一个画完蛇的是我，不是你！”说完就把酒喝了。",
      "Dāng tā zhèngzài gěi shé huà jiǎo de shíhou, lìng yí ge rén yě bǎ shé huà hǎo le, jiù bǎ jiǔhú ná le guòqù, shuō: “Shé shì méiyǒu jiǎo de, nǐ gěi tā huà shàng le jiǎo, jiù bú shì shé le. Suǒyǐ, dì yī ge huà wán shé de shì wǒ, bú shì nǐ!” Shuō wán jiù bǎ jiǔ hē le.",
      "Khi anh ta đang vẽ chân cho rắn, một người khác cũng vẽ xong con rắn, liền giật lấy bình rượu, nói: “Rắn làm gì có chân, anh vẽ thêm chân cho nó thì không phải là rắn nữa. Vì vậy, người đầu tiên vẽ xong rắn là tôi, không phải anh!” Nói xong liền uống rượu.",
    ],
  ],
];

// ===== 生词补充 (bài 9) =====
// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "画蛇添足",
    "huàshé-tiānzú",
    "成语",
    "HỌA XÀ THIÊM TÚC",
    "vẽ rắn thêm chân — làm việc thừa, phá hỏng việc · to draw a snake and add feet to it—to ruin the effect by adding sth. superfluous",
    "Thành ngữ, thường làm vị ngữ: 你这样做真是画蛇添足。",
    "文章已经写得很好了，再加这段就有点儿画蛇添足了。",
    "Wénzhāng yǐjīng xiě de hěn hǎo le, zài jiā zhè duàn jiù yǒudiǎnr huàshé-tiānzú le.",
    "Bài văn đã viết rất hay rồi, thêm đoạn này nữa thì hơi thừa.",
    "多此一举 duōcǐ-yìjǔ: làm việc thừa · 弄巧成拙 nòngqiǎo-chéngzhuō: khéo léo hóa vụng về",
    "画 huà: vẽ · 蛇 shé: rắn · 添 tiān: thêm · 足 zú: chân",
  ],
  [
    2,
    "壶",
    "hú",
    "名",
    "HỒ",
    "bình, ấm, chai (đựng nước, rượu) · pot; kettle",
    "一壶 + 酒 / 茶 / 水 · 茶壶 / 酒壶 / 水壶",
    "他买了一壶茶。",
    "Tā mǎi le yì hú chá.",
    "Anh ấy mua một bình trà.",
    "瓶 píng: chai · 罐 guàn: lon, hũ · 坛 tán: vò",
    "茶壶 cháhú: ấm trà · 酒壶 jiǔhú: bình rượu · 水壶 shuǐhú: bình nước",
  ],
  [
    3,
    "同意",
    "tóngyì",
    "动",
    "ĐỒNG Ý",
    "đồng ý · to agree",
    "同意 + N / V · 同意 + 意见 / 办法 · 不同意",
    "我同意你的意见。",
    "Wǒ tóngyì nǐ de yìjiàn.",
    "Tôi đồng ý với ý kiến của bạn.",
    "赞成 zànchéng: tán thành · 答应 dāying: đồng ý, nhận lời · (trái nghĩa) 反对 fǎnduì: phản đối",
    "同 tóng: cùng · 意 yì: ý, ý kiến",
  ],
  [
    4,
    "得意",
    "déyì",
    "形",
    "ĐẮC Ý",
    "đắc ý, tự mãn · pleased with oneself; proud of oneself",
    "很 / 非常 + 得意 · 得意地 + V · 得意洋洋",
    "他考了第一名，很得意。",
    "Tā kǎo le dì yī míng, hěn déyì.",
    "Anh ấy thi được hạng nhất, rất đắc ý.",
    "骄傲 jiāo'ào: kiêu ngạo · 自豪 zìháo: tự hào · 满意 mǎnyì: hài lòng",
    "得意洋洋 déyì-yángyáng: đắc ý dương dương · 自得 zìdé: tự đắc",
  ],
  [
    5,
    "脚",
    "jiǎo",
    "名",
    "CƯỚC",
    "chân, bàn chân · foot",
    "一只脚 · 双脚 · 脚 + 疼 / 大 / 小",
    "他跑了一天，脚都疼了。",
    "Tā pǎo le yì tiān, jiǎo dōu téng le.",
    "Anh ấy chạy cả ngày, chân đau luôn.",
    "足 zú: chân (văn viết) · 腿 tuǐ: chân (từ đùi trở xuống)",
    "脚步 jiǎobù: bước chân · 脚趾 jiǎozhǐ: ngón chân · 山脚 shānjiǎo: chân núi",
  ],
];

// ===== Bài dịch Việt – Trung =====
const QUIZ_LESSON = {
  id: "gthnq4-lesson21-supplementary",
  title: "",
  items: [
    ...Q7.map(([zh, pinyin, vietnamese]) => ({
      zh,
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
    ...P9.flat().map(([zh, pinyin, vietnamese]) => ({
      zh,
      pinyin,
      vietnamese,
    })),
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

export default function Lesson21BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">
        第二十一课 我们明天七点出发 · 补充课文
      </h1>
      <p className="mb-4 text-sm text-stone-500">
        汉语教程 (第3版) 第二册 下 · Bài khoá phụ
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
          <h2 className="ztai__zh mb-1 text-2xl">
            7 下列情景怎么说 (用“动词+可能补语”)
          </h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào câu hỏi để xem pinyin, bản dịch và câu gợi ý.
          </p>
          <Toggle all={all} setAll={setAll} />
          {Q7.map((q, i) => (
            <Sent key={i} zh={q[0]} py={q[1]} vi={q[2]} all={all} />
          ))}

          <h2 className="ztai__zh mb-1 mt-8 text-2xl">
            9 读后复述 · 画蛇添足
          </h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          {P9.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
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
          <h2 className="ztai__zh mb-1 text-2xl">交际会话 · Communication</h2>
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
    </div>
  );
}