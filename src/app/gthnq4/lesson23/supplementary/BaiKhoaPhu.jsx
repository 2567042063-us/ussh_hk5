"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// ===== Bài 8: 交际会话 =====
// [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "计划 Making a plan · Lên kế hoạch",
    [
      [
        "A",
        "快放寒假了，你打算去哪儿玩儿？",
        "Kuài fàng hánjià le, nǐ dǎsuàn qù nǎr wánr?",
        "Sắp nghỉ đông rồi, bạn định đi đâu chơi?",
      ],
      [
        "B",
        "哪儿风景漂亮我就去哪儿。",
        "Nǎr fēngjǐng piàoliang wǒ jiù qù nǎr.",
        "Nơi nào phong cảnh đẹp thì tôi đi nơi đó.",
      ],
      ["A", "杭州风景很漂亮。", "Hángzhōu fēngjǐng hěn piàoliang.", "Phong cảnh Hàng Châu rất đẹp."],
      [
        "B",
        "除了杭州，我还想去苏州看看。",
        "Chúle Hángzhōu, wǒ hái xiǎng qù Sūzhōu kànkan.",
        "Ngoài Hàng Châu, tôi còn muốn đi Tô Châu xem thử.",
      ],
    ],
  ],
  [
    "送行 Seeing someone off · Tiễn đưa",
    [
      ["A", "车快开了，快上去吧。", "Chē kuài kāi le, kuài shàngqù ba.", "Xe sắp chạy rồi, mau lên đi."],
      ["B", "好，我走了。再见吧。", "Hǎo, wǒ zǒu le. Zàijiàn ba.", "Được, tôi đi đây. Tạm biệt nhé."],
      ["A", "再见！一路平安！", "Zàijiàn! Yílù píng'ān!", "Tạm biệt! Thượng lộ bình an!"],
      ["B", "谢谢！", "Xièxie!", "Cảm ơn!"],
    ],
  ],
  [
    "表达无所谓 Expressing “it doesn’t matter; anything will do” · Diễn đạt “sao cũng được”",
    [
      ["张东", "你想吃点儿什么？", "Nǐ xiǎng chī diǎnr shénme?", "Bạn muốn ăn gì?"],
      ["田芳", "随便，吃什么都行。你点吧。", "Suíbiàn, chī shénme dōu xíng. Nǐ diǎn ba.", "Tùy ý, ăn gì cũng được. Bạn gọi đi."],
      ["张东", "你来点吧。你喜欢吃什么咱们就吃什么。", "Nǐ lái diǎn ba. Nǐ xǐhuan chī shénme zánmen jiù chī shénme.", "Bạn gọi đi. Bạn thích ăn gì thì chúng ta ăn cái đó."],
      ["田芳", "你想喝点儿什么？", "Nǐ xiǎng hē diǎnr shénme?", "Bạn muốn uống gì?"],
      ["张东", "我无所谓，喝什么都行。", "Wǒ wúsuǒwèi, hē shénme dōu xíng.", "Tôi sao cũng được, uống gì cũng được."],
    ],
  ],
];

// ===== Bài 9: 读后复述 “吃药吃的” =====
const P9 = [
  [
    [
      "因为吃得好也吃得多，我越来越胖。天冷了，为了减肥，我决定去游泳。",
      "Yīnwèi chī de hǎo yě chī de duō, wǒ yuèláiyuè pàng. Tiān lěng le, wèile jiǎnféi, wǒ juédìng qù yóuyǒng.",
      "Vì ăn ngon lại ăn nhiều, tôi ngày càng béo. Trời lạnh, để giảm cân, tôi quyết định đi bơi.",
    ],
    [
      "那天，我去奥林匹克体育中心游泳馆游了一会儿泳，第二天头就疼起来了。",
      "Nà tiān, wǒ qù Àolínpìkè tǐyù zhōngxīn yóuyǒngguǎn yóu le yíhuìr yǒng, dì èr tiān tóu jiù téng qǐlái le.",
      "Hôm đó, tôi đến bể bơi Trung tâm Thể thao Olympic bơi một lúc, hôm sau đầu bắt đầu đau.",
    ],
    [
      "我到医院去看病。大夫说我感冒了，开了一些药让我吃。吃了感冒药就想睡觉。",
      "Wǒ dào yīyuàn qù kànbìng. Dàifu shuō wǒ gǎnmào le, kāi le yìxiē yào ràng wǒ chī. Chī le gǎnmàoyào jiù xiǎng shuìjiào.",
      "Tôi đến bệnh viện khám. Bác sĩ nói tôi bị cảm, kê ít thuốc cho tôi uống. Uống thuốc cảm là muốn ngủ.",
    ],
    [
      "睡了两天以后，头不疼了，但是嗓子却疼起来了。大夫说，天气太干燥，又让我吃药。",
      "Shuì le liǎng tiān yǐhòu, tóu bù téng le, dànshì sǎngzi què téng qǐlái le. Dàifu shuō, tiānqì tài gānzào, yòu ràng wǒ chī yào.",
      "Ngủ hai ngày xong, đầu không đau nữa, nhưng cổ họng lại đau lên. Bác sĩ nói thời tiết quá khô, lại bảo tôi uống thuốc.",
    ],
    [
      "过了三天，嗓子不疼了，又咳嗽起来了，而且越咳越厉害，咳得晚上睡不着觉。",
      "Guò le sān tiān, sǎngzi bù téng le, yòu késou qǐlái le, érqiě yuè ké yuè lìhai, ké de wǎnshang shuì bù zháo jiào.",
      "Qua ba ngày, cổ họng không đau nữa, lại bắt đầu ho, hơn nữa càng ho càng dữ dội, ho đến mức tối không ngủ được.",
    ],
    [
      "大夫看了以后给我开了一些咳嗽药。没想到，当天晚上我就发起烧来了。大夫只好又给我开退烧药。他说这药很好，但是要多喝水。",
      "Dàifu kàn le yǐhòu gěi wǒ kāi le yìxiē késouyào. Méi xiǎngdào, dāngtiān wǎnshang wǒ jiù fā qǐ shāo lái le. Dàifu zhǐhǎo yòu gěi wǒ kāi tuìshāoyào. Tā shuō zhè yào hěn hǎo, dànshì yào duō hē shuǐ.",
      "Bác sĩ khám xong kê cho tôi ít thuốc ho. Không ngờ, tối hôm đó tôi lại bắt đầu sốt. Bác sĩ đành kê thêm thuốc hạ sốt. Ông ấy nói thuốc này rất tốt, nhưng phải uống nhiều nước.",
    ],
  ],
  [
    [
      "药真的很好，很快就不发烧了。但是好几天没有大便了。大夫一检查说我大便干燥。这次，大夫说吃点儿中药吧。",
      "Yào zhēn de hěn hǎo, hěn kuài jiù bù fāshāo le. Dànshì hǎo jǐ tiān méiyǒu dàbiàn le. Dàifu yì jiǎnchá shuō wǒ dàbiàn gānzào. Zhè cì, dàifu shuō chī diǎnr zhōngyào ba.",
      "Thuốc thật sự rất tốt, rất nhanh đã hết sốt. Nhưng mấy ngày không đi đại tiện. Bác sĩ khám xong nói tôi bị táo bón. Lần này, bác sĩ nói uống chút thuốc bắc đi.",
    ],
    [
      "中药也很好，吃了以后，第二天就有了要大便的感觉，连忙去厕所，没想到又拉起肚子来了。",
      "Zhōngyào yě hěn hǎo, chī le yǐhòu, dì èr tiān jiù yǒu le yào dàbiàn de gǎnjué, liánmáng qù cèsuǒ, méi xiǎngdào yòu lā qǐ dùzi lái le.",
      "Thuốc bắc cũng rất tốt, uống xong, hôm sau đã có cảm giác muốn đi đại tiện, vội vàng vào nhà vệ sinh, không ngờ lại bị tiêu chảy.",
    ],
    [
      "去找大夫，他说我把肚子吃坏了，再开点儿治肚子的药吃吃吧。",
      "Qù zhǎo dàifu, tā shuō wǒ bǎ dùzi chī huài le, zài kāi diǎnr zhì dùzi de yào chīchi ba.",
      "Đi tìm bác sĩ, ông ấy nói tôi ăn hỏng bụng rồi, kê thêm ít thuốc trị bụng uống đi.",
    ],
    [
      "昨天下午，一位当医生的朋友来看我。他说：“你的脸色怎么这么难看，我给你开点儿药吃吃吧。”",
      "Zuótiān xiàwǔ, yí wèi dāng yīshēng de péngyou lái kàn wǒ. Tā shuō: “Nǐ de liǎnsè zěnme zhème nánkàn, wǒ gěi nǐ kāi diǎnr yào chīchi ba.”",
      "Chiều hôm qua, một người bạn làm bác sĩ đến thăm tôi. Anh ấy nói: “Sắc mặt cậu sao khó coi thế, tôi kê cho cậu ít thuốc uống đi.”",
    ],
    [
      "我说：“不用了。我这难看的脸色都是吃药吃的。”",
      "Wǒ shuō: “Bú yòng le. Wǒ zhè nánkàn de liǎnsè dōu shì chī yào chī de.”",
      "Tôi nói: “Không cần đâu. Sắc mặt khó coi này của tôi đều là do uống thuốc mà ra.”",
    ],
    [
      "他好像听不懂我的话，我就把这些天看病的经过跟他说了说。他听了以后大笑起来，对我说：“是，是，你不能再吃药了。不过，应该去运动运动。冬天太冷，到外边运动容易感冒，到奥体中心去游游泳吧。”我一听他的话，头又立刻疼了起来。",
      "Tā hǎoxiàng tīng bù dǒng wǒ de huà, wǒ jiù bǎ zhèxiē tiān kànbìng de jīngguò gēn tā shuō le shuō. Tā tīng le yǐhòu dà xiào qǐlái, duì wǒ shuō: “Shì, shì, nǐ bù néng zài chī yào le. Búguò, yīnggāi qù yùndòng yùndòng. Dōngtiān tài lěng, dào wàibiān yùndòng róngyì gǎnmào, dào Àotǐ zhōngxīn qù yóuyou yǒng ba.” Wǒ yì tīng tā de huà, tóu yòu lìkè téng le qǐlái.",
      "Anh ấy hình như không hiểu lời tôi, tôi bèn kể cho anh ấy nghe quá trình khám bệnh mấy ngày nay. Anh ấy nghe xong cười lớn, nói với tôi: “Đúng, đúng, cậu không thể uống thuốc nữa. Nhưng nên vận động một chút. Mùa đông quá lạnh, ra ngoài vận động dễ bị cảm, đến Trung tâm Thể thao Olympic bơi đi.” Tôi vừa nghe lời anh ấy, đầu lại lập tức đau lên.",
    ],
  ],
];

// ===== 生词补充 (bài 9) =====
// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "减肥",
    "jiǎn féi",
    "动",
    "GIẢM PHÌ",
    "giảm cân · to lose weight",
    "减肥 + 成功 / 方法 · 为了减肥 · 减不了肥",
    "她为了减肥,每天只吃一点儿。",
    "Tā wèile jiǎnféi, měi tiān zhǐ chī yìdiǎnr.",
    "Cô ấy để giảm cân, mỗi ngày chỉ ăn một chút.",
    "瘦身 shòushēn: làm thon gọn · (trái nghĩa) 增肥 zēngféi: tăng cân",
    "减 jiǎn: giảm · 肥 féi: béo · 胖 pàng: béo (tính từ)",
  ],
  [
    2,
    "奥林匹克",
    "Àolínpìkè",
    "名",
    "ÁO LÂM THẤT KHẮC",
    "Olympic · Olympic",
    "奥林匹克运动会 / 奥运会 · 奥林匹克体育中心",
    "2008年奥林匹克运动会在北京举行。",
    "Èr líng líng bā nián Àolínpìkè yùndònghuì zài Běijīng jǔxíng.",
    "Thế vận hội Olympic năm 2008 được tổ chức tại Bắc Kinh.",
    "奥运 Àoyùn: Olympic (viết tắt) · 奥运会 Àoyùnhuì: Thế vận hội",
    "奥林匹克精神 Àolínpìkè jīngshén: tinh thần Olympic",
  ],
  [
    3,
    "嗓子",
    "sǎngzi",
    "名",
    "TẢNG TỬ",
    "cổ họng, giọng · throat",
    "嗓子 + 疼 / 哑 / 干 · 大嗓子",
    "我嗓子疼,不想说话。",
    "Wǒ sǎngzi téng, bù xiǎng shuōhuà.",
    "Tôi đau họng, không muốn nói chuyện.",
    "喉咙 hóulóng: cổ họng (trang trọng) · 咽喉 yānhóu: yết hầu",
    "嗓门 sǎngmén: âm lượng giọng · 嗓音 sǎngyīn: giọng nói",
  ],
  [
    4,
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
    5,
    "厕所",
    "cèsuǒ",
    "名",
    "XÍ SỞ",
    "nhà vệ sinh · toilet; restroom",
    "上 / 去 + 厕所 · 男 / 女厕所 · 公共厕所",
    "请问,厕所在哪儿?",
    "Qǐngwèn, cèsuǒ zài nǎr?",
    "Xin hỏi, nhà vệ sinh ở đâu?",
    "洗手间 xǐshǒujiān: nhà vệ sinh (lịch sự) · 卫生间 wèishēngjiān: phòng vệ sinh",
    "公厕 gōngcè: nhà vệ sinh công cộng · 马桶 mǎtǒng: bồn cầu",
  ],
  [
    6,
    "脸色",
    "liǎnsè",
    "名",
    "KIỂM SẮC",
    "sắc mặt, nét mặt · look; complexion",
    "脸色 + 好 / 不好 / 难看 · 看脸色",
    "你今天脸色不太好。",
    "Nǐ jīntiān liǎnsè bú tài hǎo.",
    "Hôm nay sắc mặt bạn không được tốt lắm.",
    "面色 miànsè: sắc mặt · 神情 shénqíng: thần sắc · 表情 biǎoqíng: biểu cảm",
    "脸 liǎn: mặt · 色 sè: màu, sắc",
  ],
  [
    7,
    "难看",
    "nánkàn",
    "形",
    "NAN KHÁN",
    "khó coi, xấu · bad-looking",
    "很 / 太 + 难看 · 难看的 + N · 脸色难看",
    "这件衣服太难看。",
    "Zhè jiàn yīfu tài nánkàn.",
    "Bộ quần áo này quá xấu.",
    "丑 chǒu: xấu · 丑陋 chǒulòu: xấu xí · (trái nghĩa) 好看 hǎokàn: đẹp",
    "难 nán: khó · 看 kàn: nhìn",
  ],
  [
    8,
    "立刻",
    "lìkè",
    "副",
    "LẬP KHẮC",
    "lập tức, ngay · immediately; at once",
    "立刻 + V · 立刻 + 就 + V",
    "他立刻站了起来。",
    "Tā lìkè zhàn le qǐlái.",
    "Anh ấy lập tức đứng dậy.",
    "马上 mǎshàng: ngay · 立即 lìjí: lập tức · 连忙 liánmáng: vội vàng",
    "立 lì: đứng, lập tức · 刻 kè: khắc, thời gian",
  ],
];

// ===== Bài dịch Việt – Trung =====
const QUIZ_LESSON = {
  id: "gthnq4-lesson23-supplementary",
  title: "",
  items: [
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

export default function Lesson23BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">
        第二十三课 这是什么话 · 补充课文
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
            9 读后复述 · 吃药吃的
          </h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          <Toggle all={all} setAll={setAll} />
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