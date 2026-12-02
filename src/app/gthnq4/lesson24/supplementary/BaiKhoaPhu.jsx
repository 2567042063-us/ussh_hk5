"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// ===== Bài 8: 综合填空 “十字路口儿” =====
const P8 = [
  [
    [
      "天快黑了。",
      "Tiān kuài hēi le.",
      "Trời sắp tối rồi.",
    ],
    [
      "我骑{1|着}自行车，急急忙忙地往家走。到了十字路口儿的时候，前面红灯亮{2|了}。",
      "Wǒ qí zhe zìxíngchē, jíjímángmáng de wǎng jiā zǒu. Dào le shízì lùkǒur de shíhou, qiánmiàn hóngdēng liàng le.",
      "Tôi đang đi xe đạp, vội vã đi về nhà. Đến ngã tư thì đèn đỏ phía trước bật lên.",
    ],
    [
      "我急忙停车，但是车没停{3|住}，还是向前跑，我紧握车闸，还是不行，车闸坏{4|了}！我连忙往下跳，但是还是过了停车线。",
      "Wǒ jímáng tíng chē, dànshì chē méi tíng zhù, háishì xiàng qián pǎo, wǒ jǐn wò chēzhá, háishì bù xíng, chēzhá huài le! Wǒ liánmáng wǎng xià tiào, dànshì háishì guò le tíngchē xiàn.",
      "Tôi vội phanh xe, nhưng xe không dừng lại được, vẫn lao về phía trước, tôi nắm chặt phanh, vẫn không được, phanh xe hỏng rồi! Tôi vội nhảy xuống, nhưng vẫn vượt qua vạch dừng.",
    ],
    [
      "一个警察正站在我面前，他向我敬了个礼说：“先生，请你把自行车推{5|到}那边去。”他指了指路边的岗亭。",
      "Yí ge jǐngchá zhèng zhàn zài wǒ miànqián, tā xiàng wǒ jìng le ge lǐ shuō: “Xiānsheng, qǐng nǐ bǎ zìxíngchē tuī dào nàbiān qù.” Tā zhǐ le zhǐ lùbiān de gǎngtíng.",
      "Một cảnh sát đang đứng trước mặt tôi, anh ấy chào tôi một cái rồi nói: “Thưa ông, xin đẩy xe đạp sang bên kia.” Anh ấy chỉ về phía chòi gác bên đường.",
    ],
    [
      "“什么？过一点儿也要罚款？”我心里很不高兴，说：“只过这么一小点儿，我以后一定遵守交通规则，不再……”",
      "“Shénme? Guò yìdiǎnr yě yào fákuǎn?” Wǒ xīnlǐ hěn bù gāoxìng, shuō: “Zhǐ guò zhème yì xiǎo diǎnr, wǒ yǐhòu yídìng zūnshǒu jiāotōng guīzé, bú zài……”",
      "“Cái gì? Vượt một chút cũng bị phạt à?” Trong lòng tôi rất không vui, nói: “Chỉ vượt có một chút xíu thế này, sau này tôi nhất định tuân thủ luật giao thông, không còn…”",
    ],
    [
      "“先生，请你过去！”他又敬了个礼，很礼貌。我只好把车推过{6|去}。",
      "“Xiānsheng, qǐng nǐ guòqù!” Tā yòu jìng le ge lǐ, hěn lǐmào. Wǒ zhǐhǎo bǎ chē tuī guòqù.",
      "“Thưa ông, xin mời qua bên kia!” Anh ấy lại chào một cái, rất lịch sự. Tôi đành phải đẩy xe qua.",
    ],
    [
      "他从岗亭里拿{7|出}一个工具箱，取出一把钳子，说：“我看你的车闸坏了，所以得给你修{8|好}，大街上还有好多个十字路口儿呢！”",
      "Tā cóng gǎngtíng lǐ ná chū yí ge gōngjùxiāng, qǔ chū yì bǎ qiánzi, shuō: “Wǒ kàn nǐ de chēzhá huài le, suǒyǐ děi gěi nǐ xiū hǎo, dàjiē shàng hái yǒu hǎo duō ge shízì lùkǒur ne!”",
      "Anh ấy lấy từ trong chòi gác ra một hộp dụng cụ, lấy ra một cái kìm, nói: “Tôi thấy phanh xe của ông hỏng rồi, nên phải sửa cho ông, trên đường còn nhiều ngã tư lắm!”",
    ],
  ],
];

const ANS8 = ["着", "了", "住", "了", "到", "去", "出", "好"];

// Ghi chú đáp án khác bài 8
const NOTES8 = [
  [1, "着", "—", "骑 + 着 + 交通工具: đang cưỡi/đi (trạng thái tiếp diễn)."],
  [2, "了", "—", "红灯亮了 — 了 chỉ sự việc đã xảy ra: đèn đỏ đã bật."],
  [3, "住", "—", "没停住 = không dừng lại được (住 = giữ lại, dừng hẳn)."],
  [4, "了", "—", "车闸坏了 — 了 chỉ trạng thái thay đổi: phanh đã hỏng."],
  [5, "到", "—", "推到那边去 — 到 chỉ đích đến: đẩy đến bên kia."],
  [6, "去", "—", "推过去 — 去 chỉ hướng ra xa người nói."],
  [7, "出", "—", "拿出一个工具箱 — 出 chỉ hướng ra ngoài."],
  [8, "好", "—", "修好 = sửa xong, sửa lành (好 = kết quả tốt)."],
];

// ===== Bài 9: 交际会话 =====
// [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "改变 Talking about a change · Nói về sự thay đổi",
    [
      [
        "A",
        "看样子一会儿会下雨。",
        "Kàn yàngzi yíhuìr huì xià yǔ.",
        "Có vẻ một lát nữa sẽ mưa.",
      ],
      [
        "B",
        "是啊。那我们今天还去爬山吗？",
        "Shì a. Nà wǒmen jīntiān hái qù páshān ma?",
        "Ừ nhỉ. Vậy hôm nay chúng ta còn đi leo núi không?",
      ],
      ["A", "下雨就不去了。", "Xià yǔ jiù bú qù le.", "Mưa thì không đi nữa."],
      [
        "B",
        "好吧。“计划没有变化快”啊！",
        "Hǎo ba. “Jìhuà méiyǒu biànhuà kuài” a!",
        "Thôi được. Đúng là “kế hoạch không nhanh bằng thay đổi”!",
      ],
    ],
  ],
  [
    "谈喜好 Talking about an interest · Nói về sở thích",
    [
      [
        "A",
        "你喜欢中国画吗？",
        "Nǐ xǐhuan Zhōngguóhuà ma?",
        "Bạn có thích tranh Trung Quốc không?",
      ],
      [
        "B",
        "非常喜欢，中国画很有艺术美。",
        "Fēicháng xǐhuan, Zhōngguóhuà hěn yǒu yìshù měi.",
        "Rất thích, tranh Trung Quốc rất có vẻ đẹp nghệ thuật.",
      ],
      [
        "A",
        "我也喜欢中国画，最喜欢画松竹梅的《岁寒三友图》。",
        "Wǒ yě xǐhuan Zhōngguóhuà, zuì xǐhuan huà sōng zhú méi de 《Suìhán Sānyǒu Tú》.",
        "Tôi cũng thích tranh Trung Quốc, thích nhất là bức “Tuế hàn tam hữu đồ” vẽ tùng, trúc, mai.",
      ],
      [
        "B",
        "中国画跟西方画不一样。除了中国画，我还喜欢中国书法。每次来中国，我都要去荣宝斋看一看，遇到特别喜欢的就买下来。",
        "Zhōngguóhuà gēn xīfānghuà bù yíyàng. Chúle Zhōngguóhuà, wǒ hái xǐhuan Zhōngguó shūfǎ. Měi cì lái Zhōngguó, wǒ dōu yào qù Róngbǎo Zhāi kàn yi kàn, yùdào tèbié xǐhuan de jiù mǎi xiàlái.",
        "Tranh Trung Quốc khác với tranh phương Tây. Ngoài tranh Trung Quốc, tôi còn thích thư pháp Trung Quốc. Mỗi lần đến Trung Quốc, tôi đều phải đến Vinh Bảo Trai xem một chút, gặp thứ gì đặc biệt thích là mua về.",
      ],
      [
        "A",
        "我也喜欢欣赏字画，下次我们一起去吧。",
        "Wǒ yě xǐhuan xīnshǎng zìhuà, xià cì wǒmen yìqǐ qù ba.",
        "Tôi cũng thích thưởng thức chữ và tranh, lần sau chúng ta cùng đi nhé.",
      ],
      ["B", "好啊！", "Hǎo a!", "Được thôi!"],
    ],
  ],
];

// ===== 生词补充 (bài 8) =====
// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "急忙",
    "jímáng",
    "形/副",
    "CẤP MANG",
    "vội vàng, hấp tấp · in a hurry; in haste",
    "急忙 + V · 急急忙忙地 + V",
    "他急忙跑出去了。",
    "Tā jímáng pǎo chūqù le.",
    "Anh ấy vội vàng chạy ra ngoài.",
    "连忙 liánmáng: vội vàng · 赶紧 gǎnjǐn: mau lên · 匆忙 cōngmáng: vội vã",
    "急 jí: gấp · 忙 máng: bận",
  ],
  [
    2,
    "紧",
    "jǐn",
    "形",
    "KHẨN",
    "chặt, sát, căng · tight",
    "紧 + 握 / 抱 / 跟 · 握紧 / 抓紧",
    "他紧紧地握着我的手。",
    "Tā jǐnjǐn de wò zhe wǒ de shǒu.",
    "Anh ấy nắm chặt tay tôi.",
    "松 sōng: lỏng (trái nghĩa) · 牢 láo: chắc",
    "紧张 jǐnzhāng: căng thẳng · 紧急 jǐnjí: khẩn cấp",
  ],
  [
    3,
    "握",
    "wò",
    "动",
    "ÁC",
    "nắm, cầm, bắt tay · to hold; to grasp",
    "握 + 手 / 拳 / 笔 · 紧握",
    "他握着我的手说:“谢谢!”",
    "Tā wò zhe wǒ de shǒu shuō: “Xièxie!”",
    "Anh ấy nắm tay tôi nói: “Cảm ơn!”",
    "拿 ná: cầm · 抓 zhuā: nắm, bắt · 持 chí: giữ",
    "握手 wòshǒu: bắt tay · 把握 bǎwò: nắm bắt",
  ],
  [
    4,
    "车闸",
    "chēzhá",
    "名",
    "XA TRÁP",
    "phanh xe · brake",
    "车闸 + 坏 / 灵 / 紧 · 握车闸",
    "自行车的车闸坏了。",
    "Zìxíngchē de chēzhá huài le.",
    "Phanh xe đạp hỏng rồi.",
    "刹车 shāchē: phanh (xe cơ giới) · 闸 zhá: cửa chắn, phanh",
    "车闸线 chēzháxiàn: dây phanh · 手闸 shǒuzhá: phanh tay",
  ],
  [
    5,
    "敬礼",
    "jìng lǐ",
    "动",
    "KÍNH LỄ",
    "chào (kiểu quân đội, cảnh sát), kính lễ · to salute",
    "敬 + 个礼 · 向…敬礼",
    "警察向他敬了个礼。",
    "Jǐngchá xiàng tā jìng le ge lǐ.",
    "Cảnh sát chào anh ấy một cái.",
    "行礼 xínglǐ: hành lễ, chào · 鞠躬 jūgōng: cúi chào",
    "敬 jìng: kính trọng · 礼 lǐ: lễ",
  ],
  [
    6,
    "罚款",
    "fá kuǎn",
    "动/名",
    "PHẠT KHOẢN",
    "phạt tiền; tiền phạt · to fine",
    "被 / 要 + 罚款 · 罚款 + 多少钱",
    "闯红灯要被罚款。",
    "Chuǎng hóngdēng yào bèi fákuǎn.",
    "Vượt đèn đỏ sẽ bị phạt tiền.",
    "处罚 chǔfá: xử phạt · 罚 fá: phạt",
    "罚单 fádān: biên bản phạt · 交通罚款 jiāotōng fákuǎn: phạt giao thông",
  ],
  [
    7,
    "礼貌",
    "lǐmào",
    "形/名",
    "LỄ MẠO",
    "lịch sự, lễ phép · polite",
    "很 / 有 + 礼貌 · 礼貌地 + V",
    "他很礼貌地跟我打招呼。",
    "Tā hěn lǐmào de gēn wǒ dǎ zhāohu.",
    "Anh ấy rất lịch sự chào tôi.",
    "客气 kèqi: khách sáo · 文明 wénmíng: văn minh · (trái nghĩa) 粗鲁 cūlǔ: thô lỗ",
    "礼节 lǐjié: lễ tiết · 有礼貌 yǒu lǐmào: có lễ phép",
  ],
  [
    8,
    "工具箱",
    "gōngjùxiāng",
    "名",
    "CÔNG CỤ TƯƠNG",
    "hộp dụng cụ · tool kit",
    "一个工具箱 · 拿 / 打开 + 工具箱",
    "他从工具箱里拿出一把钳子。",
    "Tā cóng gōngjùxiāng lǐ ná chū yì bǎ qiánzi.",
    "Anh ấy lấy từ trong hộp dụng cụ ra một cái kìm.",
    "工具包 gōngjùbāo: túi dụng cụ · 箱子 xiāngzi: cái rương, hộp",
    "工具 gōngjù: dụng cụ · 修理 xiūlǐ: sửa chữa",
  ],
  [
    9,
    "钳子",
    "qiánzi",
    "名",
    "KIỀM TỬ",
    "cái kìm · pliers",
    "一把钳子 · 用钳子 + V",
    "他用钳子把铁丝剪断了。",
    "Tā yòng qiánzi bǎ tiěsī jiǎn duàn le.",
    "Anh ấy dùng kìm cắt đứt dây thép.",
    "扳手 bānshou: cờ lê · 螺丝刀 luósīdāo: tua vít · 锤子 chuízi: búa",
    "钳 qián: kẹp · 老虎钳 lǎohǔqián: kìm cáo",
  ],
];

// ===== Bài dịch Việt – Trung =====
const QUIZ_LESSON = {
  id: "gthnq4-lesson24-supplementary",
  title: "",
  items: [
    ...P8.flat().map(([zh, pinyin, vietnamese]) => ({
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

export default function Lesson24BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">
        第二十四课 她回去了 · 补充课文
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
            8 综合填空 · 十字路口儿
          </h2>
          <div className="mb-3 flex flex-wrap gap-2">
            {ANS8.map((a, i) => (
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
          {P8.map((para, i) => (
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
        <div className="mb-1 font-semibold">Ghi chú đáp án bài 8</div>
        <ul className="list-disc space-y-1 pl-5">
          {NOTES8.map((n, i) => (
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