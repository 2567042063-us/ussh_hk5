"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// ===== Bài 7: 综合填空 “司马光砸缸” =====
const P7 = [
  [
    [
      "这是一个中国古时候的故事。",
      "Zhè shì yí ge Zhōngguó gǔ shíhou de gùshi.",
      "Đây là một câu chuyện thời cổ đại Trung Quốc.",
    ],
    [
      "有一天，司马光和小朋友们在院子里玩儿。院子里有个大水缸，水缸里装满了水。他们玩儿得正高兴的时候，一个小朋友不小心掉{1|到}水缸里去了。",
      "Yǒu yì tiān, Sīmǎ Guāng hé xiǎopéngyoumen zài yuànzi lǐ wánr. Yuànzi lǐ yǒu ge dà shuǐgāng, shuǐgāng lǐ zhuāng mǎn le shuǐ. Tāmen wánr de zhèng gāoxìng de shíhou, yí ge xiǎopéngyou bù xiǎoxīn diào dào shuǐgāng lǐ qù le.",
      "Một hôm, Tư Mã Quang và các bạn nhỏ chơi trong sân. Trong sân có một cái chum nước lớn, trong chum đầy nước. Khi họ đang chơi vui vẻ, một bạn nhỏ không cẩn thận bị ngã vào trong chum nước.",
    ],
    [
      "一个孩子看见了，就大声喊了{2|起来}：“救人啊！救人啊！有人掉到水缸里{3|去}了。”",
      "Yí ge háizi kànjiàn le, jiù dàshēng hǎn le qǐlái: “Jiù rén a! Jiù rén a! Yǒu rén diào dào shuǐgāng lǐ qù le.”",
      "Một đứa trẻ nhìn thấy, liền hét to lên: “Cứu người! Cứu người! Có người ngã vào chum nước rồi.”",
    ],
    [
      "有的孩子吓得哭了{4|起来}。",
      "Yǒude háizi xià de kū le qǐlái.",
      "Có đứa trẻ sợ quá khóc òa lên.",
    ],
    [
      "水缸很大，不容易从上面救人。司马光看到这种情况，很快想{5|出}了一个好办法。",
      "Shuǐgāng hěn dà, bù róngyì cóng shàngmiàn jiù rén. Sīmǎ Guāng kàndào zhè zhǒng qíngkuàng, hěn kuài xiǎng chū le yí ge hǎo bànfǎ.",
      "Chum nước rất lớn, không dễ cứu người từ phía trên. Tư Mã Quang thấy tình hình như vậy, rất nhanh nghĩ ra một cách hay.",
    ],
    [
      "他连忙搬起一块石头，跑了过来，向水缸砸去，一下子{6|把}水缸砸破了。",
      "Tā liánmáng bān qǐ yí kuài shítou, pǎo le guòlái, xiàng shuǐgāng zá qù, yíxiàzi bǎ shuǐgāng zá pò le.",
      "Cậu vội vàng bê một tảng đá, chạy tới, ném về phía chum nước, một cái đập vỡ chum nước.",
    ],
    [
      "水缸里的水都流了{7|出来}。",
      "Shuǐgāng lǐ de shuǐ dōu liú le chūlái.",
      "Nước trong chum đều chảy ra ngoài.",
    ],
    [
      "掉在水缸里的小朋友得救了。看到从水缸里爬出来的小朋友，大家都笑了{8|起来}。",
      "Diào zài shuǐgāng lǐ de xiǎopéngyou déjiù le. Kàndào cóng shuǐgāng lǐ pá chūlái de xiǎopéngyou, dàjiā dōu xiào le qǐlái.",
      "Bạn nhỏ bị ngã trong chum được cứu. Thấy bạn nhỏ bò ra từ trong chum, mọi người đều cười lên.",
    ],
  ],
];

const ANS7 = ["到", "起来", "去", "起来", "出", "把", "出来", "起来"];

// Ghi chú đáp án khác bài 7
const NOTES7 = [
  [1, "到", "进", "掉到 / 掉进 đều đúng: ngã vào trong. 到 nhấn mạnh đích đến, 进 nhấn mạnh vào bên trong."],
  [2, "起来", "—", "喊了起来 = bắt đầu hét lên (起来 biểu thị bắt đầu và tiếp diễn)."],
  [3, "去", "—", "掉到水缸里去了 — 去 biểu thị hướng ra xa người nói / hướng tới đích."],
  [4, "起来", "—", "吓得哭了起来 = sợ đến mức khóc òa lên (起来 = bắt đầu)."],
  [5, "出", "—", "想出了一个好办法 = nghĩ ra được một cách hay (出 = ra, kết quả)."],
  [6, "把", "—", "把水缸砸破了 — câu chữ 把: đập vỡ chum nước."],
  [7, "出来", "—", "流了出来 = chảy ra ngoài (出来 = hướng ra ngoài, về phía người nói)."],
  [8, "起来", "—", "笑了起来 = cười lên (起来 = bắt đầu)."],
];

// ===== Bài 8: 交际会话 =====
// [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "邀请与谢绝 Inviting and declining · Mời và từ chối",
    [
      [
        "A",
        "老师，星期五下午六点有一个宴会，我们希望您能参加。",
        "Lǎoshī, xīngqīwǔ xiàwǔ liù diǎn yǒu yí ge yànhuì, wǒmen xīwàng nín néng cānjiā.",
        "Thưa thầy, sáu giờ chiều thứ sáu có một bữa tiệc, chúng em mong thầy có thể tham gia.",
      ],
      [
        "B",
        "谢谢你们的邀请。不过，真不巧，星期五晚上我正好有客人要来，去不了。",
        "Xièxie nǐmen de yāoqǐng. Búguò, zhēn bù qiǎo, xīngqīwǔ wǎnshang wǒ zhènghǎo yǒu kèrén yào lái, qù bù liǎo.",
        "Cảm ơn lời mời của các em. Nhưng thật không may, tối thứ sáu tôi đúng lúc có khách đến, không đi được.",
      ],
      [
        "A",
        "那太遗憾了！",
        "Nà tài yíhàn le!",
        "Thế thì tiếc quá!",
      ],
    ],
  ],
];

// ===== 生词补充 (bài 7) =====
// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "司马光",
    "Sīmǎ Guāng",
    "名",
    "TƯ MÃ QUANG",
    "Tư Mã Quang (danh nhân lịch sử Trung Quốc) · Sima Guang, an ancient Chinese scholar-official and historian",
    "Danh từ riêng, tên người. 司马 là họ kép.",
    "司马光是中国古代著名的历史学家。",
    "Sīmǎ Guāng shì Zhōngguó gǔdài zhùmíng de lìshǐxuéjiā.",
    "Tư Mã Quang là nhà sử học nổi tiếng thời cổ đại Trung Quốc.",
    "—",
    "《资治通鉴》Zīzhì Tōngjiàn: Tư trị thông giám (tác phẩm do ông chủ biên)",
  ],
  [
    2,
    "砸",
    "zá",
    "动",
    "TẠP",
    "đập, ném mạnh, làm vỡ · to smash",
    "砸 + 破 / 碎 / 坏 · 砸 + 门 / 窗 / 石头",
    "他把窗户砸破了。",
    "Tā bǎ chuānghu zá pò le.",
    "Anh ấy đập vỡ cửa sổ.",
    "打 dǎ: đánh · 敲 qiāo: gõ · 撞 zhuàng: đâm, va",
    "砸锅 záguō: làm hỏng việc (khẩu ngữ) · 砸碎 zá suì: đập vụn",
  ],
  [
    3,
    "缸",
    "gāng",
    "名",
    "ANG",
    "chum, vại, lu · vat; jar",
    "一口缸 · 水缸 / 鱼缸 / 酒缸",
    "院子里有一口大水缸。",
    "Yuànzi lǐ yǒu yì kǒu dà shuǐgāng.",
    "Trong sân có một cái chum nước lớn.",
    "罐 guàn: lon, hũ · 坛 tán: vò · 桶 tǒng: thùng",
    "水缸 shuǐgāng: chum nước · 鱼缸 yúgāng: bể cá",
  ],
  [
    4,
    "喊",
    "hǎn",
    "动",
    "HÁM",
    "hét, gọi, la · to shout",
    "喊 + 一声 / 起来 · 大声喊 · 喊 + 人",
    "他大声喊:“救命!”",
    "Tā dàshēng hǎn: “Jiùmìng!”",
    "Anh ấy hét to: “Cứu mạng!”",
    "叫 jiào: gọi · 嚷 rǎng: la lối · 呼 hū: gọi",
    "喊叫 hǎnjiào: la hét · 大喊大叫 dàhǎn-dàjiào: la lối om sòm",
  ],
  [
    5,
    "救",
    "jiù",
    "动",
    "CỨU",
    "cứu, cứu giúp · to save",
    "救 + 人 / 命 · 救人 · 得救",
    "医生救了他的命。",
    "Yīshēng jiù le tā de mìng.",
    "Bác sĩ đã cứu mạng anh ấy.",
    "帮 bāng: giúp · 援助 yuánzhù: viện trợ · 抢救 qiǎngjiù: cấp cứu",
    "救命 jiùmìng: cứu mạng · 救火 jiùhuǒ: chữa cháy · 得救 déjiù: được cứu",
  ],
  [
    6,
    "吓",
    "xià",
    "动",
    "HÁCH",
    "làm sợ, dọa · to scare",
    "吓 + 人 · 吓 + 得 + bổ ngữ · 吓死 / 吓哭",
    "你别吓我。",
    "Nǐ bié xià wǒ.",
    "Bạn đừng dọa tôi.",
    "怕 pà: sợ · 惊 jīng: kinh ngạc · 恐 kǒng: sợ hãi",
    "吓人 xiàrén: đáng sợ · 吓唬 xiàhu: dọa nạt (khẩu ngữ)",
  ],
  [
    7,
    "连忙",
    "liánmáng",
    "副",
    "LIÊN MANG",
    "vội vàng, mau chóng · quickly; at once",
    "连忙 + V · 连忙 + 跑 / 说 / 拿",
    "他连忙跑过去。",
    "Tā liánmáng pǎo guòqù.",
    "Anh ấy vội vàng chạy tới.",
    "马上 mǎshàng: ngay lập tức · 立刻 lìkè: lập tức · 赶紧 gǎnjǐn: mau lên",
    "连 lián: liền · 忙 máng: bận, vội",
  ],
  [
    8,
    "石头",
    "shítou",
    "名",
    "THẠCH ĐẦU",
    "đá, hòn đá · stone; rock",
    "一块石头 · 大 / 小 + 石头 · 扔石头",
    "他捡起一块石头。",
    "Tā jiǎn qǐ yí kuài shítou.",
    "Anh ấy nhặt một hòn đá.",
    "石块 shíkuài: hòn đá · 石子 shízǐ: sỏi đá",
    "石 shí: đá · 头 tou: hậu tố danh từ hóa",
  ],
];

// ===== Bài dịch Việt – Trung =====
const QUIZ_LESSON = {
  id: "gthnq4-lesson22-supplementary",
  title: "",
  items: [
    ...P7.flat().map(([zh, pinyin, vietnamese]) => ({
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

export default function Lesson22BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">
        第二十二课 我的护照你找到了没有 · 补充课文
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
            7 综合填空 · 司马光砸缸
          </h2>
          <div className="mb-3 flex flex-wrap gap-2">
            {ANS7.map((a, i) => (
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
          {P7.map((para, i) => (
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

      <footer className="mt-8 border-t pt-3 text-sm text-gray-600">
        <div className="mb-1 font-semibold">Ghi chú đáp án bài 7</div>
        <ul className="list-disc space-y-1 pl-5">
          {NOTES7.map((n, i) => (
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