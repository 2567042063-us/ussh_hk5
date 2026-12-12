"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// 课文 (bài 9 综合填空: 刻舟求剑): [[ [ "câu có {1|đáp án}", "pinyin", "tiếng Việt" ], ... ], ... ]
const P = [
  [
    ["从前,有一个人坐船过{1|河},船走到河中间的时候,他不小心{2|把}身上带的剑掉到河里{3|去}了。", "Cóngqián, yǒu yí ge rén zuò chuán guò hé, chuán zǒu dào hé zhōngjiān de shíhou, tā bù xiǎoxīn bǎ shēn shàng dài de jiàn diào dào hé lǐ qù le.", "Ngày xưa, có một người đi thuyền qua sông, khi thuyền đến giữa sông, anh ta sơ ý làm rơi thanh kiếm mang trên người xuống sông."],
    ["这个人马上在船上刻了一个记号,还自言自语地说:“我的剑就是{4|从}这儿掉到河里去的。”", "Zhège rén mǎshàng zài chuán shàng kè le yí ge jìhao, hái zìyán-zìyǔ de shuō: “Wǒ de jiàn jiù shì cóng zhèr diào dào hé lǐ qù de.”", "Người này lập tức khắc một dấu trên thuyền, còn lẩm bẩm một mình: “Thanh kiếm của ta chính là rơi xuống sông từ chỗ này.”"],
  ],
  [
    ["船在河里走了好久,终于到了岸边。", "Chuán zài hé lǐ zǒu le hǎojiǔ, zhōngyú dào le ànbiān.", "Thuyền đi trên sông rất lâu, cuối cùng cũng đến bờ."],
    ["这个人急忙从船上刻着记号的地方跳下水{5|去},找他的剑。", "Zhège rén jímáng cóng chuán shàng kè zhe jìhao de dìfang tiào xià shuǐ qù, zhǎo tā de jiàn.", "Người này vội vàng nhảy xuống nước từ chỗ có khắc dấu trên thuyền để tìm thanh kiếm của mình."],
    ["你想,他怎么能{6|找}到他的剑呢?", "Nǐ xiǎng, tā zěnme néng zhǎodào tā de jiàn ne?", "Bạn thử nghĩ xem, làm sao anh ta tìm được thanh kiếm của mình chứ?"],
  ],
  [
    ["这也是中国一个很有名的成语故事,名字叫“刻舟求剑”。", "Zhè yě shì Zhōngguó yí ge hěn yǒumíng de chéngyǔ gùshi, míngzi jiào “kèzhōu qiújiàn”.", "Đây cũng là một câu chuyện thành ngữ rất nổi tiếng của Trung Quốc, tên là “khắc thuyền tìm kiếm”."],
  ],
];

// Sách chưa cung cấp đáp án bài 9: đáp án dưới đây điền theo ngữ cảnh, cần đối chiếu.
const ANS = ["河", "把", "去", "从", "去", "找"];

// Ghi chú đáp án khác (footer): [số câu, đáp án, đáp án khác hoặc "—", ghi chú]
const NOTES = [
  [4, "从", "在", "就是从这儿掉到河里去的 (rơi từ chỗ này) hoặc 就是在这儿掉到河里去的 (rơi ở chỗ này) đều đúng; 从 nhấn vào điểm xuất phát của việc rơi."],
  [6, "找", "捞", "找到他的剑 (tìm được) hoặc 捞到他的剑 (vớt được) đều đúng vì kiếm rơi dưới nước."],
  [2, "把", "将", "Trong khẩu ngữ nói 把身上带的剑掉到河里; 将 là cách nói văn viết, trang trọng hơn, cũng đúng."],
  [1, "河", "—", "过河 (qua sông) là cụm cố định; không có đáp án thay thế."],
  ["3, 5", "去", "—", "掉到河里去了, 跳下水去: 去 chỉ hướng rời xa người nói / người kể; không dùng 来."],
];

// Bài 8: 情景表达. Sách không có đáp án; phần gợi ý là câu mẫu.
// [câu, pinyin, dịch + gợi ý]
const Q8A = [
  ["我参加,不过我是滥竽充数。", "Wǒ cānjiā, búguò wǒ shì lànyú-chōngshù.", "Tôi sẽ tham gia, nhưng chỉ là góp mặt cho đủ số thôi. Tình huống: được mời vào đội, nhóm hay hoạt động nhưng bản thân không giỏi, nói khiêm tốn rằng mình chỉ để đủ người."],
  ["你这么说不是自相矛盾吗?", "Nǐ zhème shuō bú shì zìxiāng máodùn ma?", "Bạn nói vậy chẳng phải tự mâu thuẫn sao? Tình huống: người khác nói hai ý trước sau trái ngược nhau, bạn chỉ ra chỗ mâu thuẫn."],
  ["你又吹牛。", "Nǐ yòu chuīniú.", "Bạn lại khoác lác rồi. Tình huống: bạn bè lại nói quá sự thật, khoe khoang, bạn không tin."],
];
const Q8B = [
  [
    "一个朋友说他一次能吃十个包子,你不相信。",
    "Yí ge péngyou shuō tā yí cì néng chī shí ge bāozi, nǐ bù xiāngxìn.",
    "Một người bạn nói anh ấy một lần ăn được mười cái bánh bao, bạn không tin. Gợi ý: 你吹牛吧?一次能吃十个包子?我不信!(Nǐ chuīniú ba? Yí cì néng chī shí ge bāozi? Wǒ bú xìn!)",
  ],
  [
    "你们班要跟别的班踢足球比赛,你们班的队还少一个人,同学要你参加,你踢得不太好,但还是参加了。",
    "Nǐmen bān yào gēn bié de bān tī zúqiú bǐsài, nǐmen bān de duì hái shǎo yí ge rén, tóngxué yào nǐ cānjiā, nǐ tī de bú tài hǎo, dàn háishi cānjiā le.",
    "Lớp bạn sắp đá bóng với lớp khác, đội còn thiếu một người, bạn học nhờ bạn tham gia, bạn đá không giỏi nhưng vẫn tham gia. Gợi ý: 我踢得不太好,不过队里还少一个人,我就去滥竽充数吧。(Wǒ tī de bú tài hǎo, búguò duì lǐ hái shǎo yí ge rén, wǒ jiù qù lànyú-chōngshù ba.)",
  ],
  [
    "一个人常常对别人说自己不怕冷,但是每天穿得比别人都多。",
    "Yí ge rén chángcháng duì biérén shuō zìjǐ bú pà lěng, dànshì měitiān chuān de bǐ biérén dōu duō.",
    "Một người thường nói với người khác mình không sợ lạnh, nhưng ngày nào cũng mặc nhiều hơn mọi người. Gợi ý: 你不是说你不怕冷吗?可每天穿得比别人都多,这不是自相矛盾吗?(Nǐ bú shì shuō nǐ bú pà lěng ma? Kě měitiān chuān de bǐ biérén dōu duō, zhè bú shì zìxiāng máodùn ma?)",
  ],
];

// Hội thoại: [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "安慰 Comforting · An ủi",
    [
      ["A", "我觉得中国人的想法很有意思。", "Wǒ juéde Zhōngguórén de xiǎngfǎ hěn yǒu yìsi.", "Mình thấy cách nghĩ của người Trung Quốc rất thú vị."],
      ["B", "你又发现什么有趣的事儿了?", "Nǐ yòu fāxiàn shénme yǒuqù de shìr le?", "Bạn lại phát hiện ra chuyện thú vị gì nữa à?"],
      ["A", "有一次,我跟田芳一起去买东西,把钱包丢了。田芳对我说,丢了就丢了,别难过了,破财免灾。", "Yǒu yí cì, wǒ gēn Tián Fāng yìqǐ qù mǎi dōngxi, bǎ qiánbāo diū le. Tián Fāng duì wǒ shuō, diū le jiù diū le, bié nánguò le, pòcái miǎnzāi.", "Có lần mình đi mua đồ với Điền Phương, bị mất ví. Điền Phương nói với mình: mất thì thôi, đừng buồn, tốn của đỡ họa."],
      ["B", "什么意思?", "Shénme yìsi?", "Nghĩa là gì vậy?"],
      ["A", "开始我也不知道是什么意思,她就给我解释说,一个人丢了钱或什么东西,这就叫“破财”。因为破了财,所以可以免除灾害。比如,不生病,不受伤,不出车祸,等等。", "Kāishǐ wǒ yě bù zhīdào shì shénme yìsi, tā jiù gěi wǒ jiěshì shuō, yí ge rén diū le qián huò shénme dōngxi, zhè jiù jiào “pòcái”. Yīnwèi pò le cái, suǒyǐ kěyǐ miǎnchú zāihài. Bǐrú, bù shēngbìng, bù shòushāng, bù chū chēhuò, děngděng.", "Lúc đầu mình cũng không biết nghĩa là gì, bạn ấy giải thích: một người mất tiền hoặc mất đồ gì đó thì gọi là “phá tài”. Vì đã tốn của nên có thể tránh (免除 miǎnchú) được tai họa (灾害 zāihài), ví dụ: không bị bệnh, không bị thương, không gặp tai nạn xe (车祸 chēhuò), v.v."],
      ["B", "真的吗?", "Zhēn de ma?", "Thật sao?"],
      ["A", "谁知道呢?不过,我丢了钱包以后,真的没有生过病,也没出过车祸。", "Shéi zhīdào ne? Búguò, wǒ diū le qiánbāo yǐhòu, zhēn de méiyǒu shēng guo bìng, yě méi chū guo chēhuò.", "Ai mà biết được? Nhưng sau khi mất ví, mình thật sự chưa từng bị bệnh, cũng chưa gặp tai nạn xe nào."],
      ["B", "你以前常生病吗?", "Nǐ yǐqián cháng shēngbìng ma?", "Trước đây bạn hay bị bệnh à?"],
      ["A", "我以前也不常生病,身体很健康。可是,我以前也常常丢钱丢东西呀。", "Wǒ yǐqián yě bù cháng shēngbìng, shēntǐ hěn jiànkāng. Kěshì, wǒ yǐqián yě chángcháng diū qián diū dōngxi ya.", "Trước đây mình cũng không hay bị bệnh, sức khỏe rất tốt. Nhưng trước đây mình cũng thường làm mất tiền, mất đồ mà. (Ý đùa: chưa bị bệnh chưa chắc nhờ mất của.)"],
    ],
  ],
];

// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [1, "刻舟求剑", "kèzhōu-qiújiàn", "成语", "KHẮC CHÂU CẦU KIẾM", "khắc dấu trên thuyền để tìm kiếm; làm việc cứng nhắc, không biết thay đổi theo hoàn cảnh · to carve the boat to seek the sword", "Mang nghĩa chê · Làm vị ngữ / định ngữ: 刻舟求剑的人 · 像刻舟求剑一样 · Xuất xứ: 《吕氏春秋》", "时代变了,你还用老办法,这不是刻舟求剑吗?", "Shídài biàn le, nǐ hái yòng lǎo bànfǎ, zhè bú shì kèzhōu-qiújiàn ma?", "Thời đại đã thay đổi, bạn còn dùng cách cũ, chẳng phải là khắc thuyền tìm kiếm sao?", "守株待兔 shǒuzhū-dàitù: ôm cây đợi thỏ · 墨守成规 mòshǒu-chéngguī: giữ nếp cũ không đổi · 因循守旧 yīnxún shǒujiù: cứ theo lối cũ", "Trái nghĩa: 与时俱进 yǔshí-jùjìn: tiến cùng thời đại · 随机应变 suíjī-yìngbiàn: tùy cơ ứng biến"],
  [2, "刻", "kè", "动", "KHẮC", "khắc, chạm · to carve", "刻 + 字 / 名字 / 记号 · 在…上刻…", "他在树上刻了自己的名字。", "Tā zài shù shàng kè le zìjǐ de míngzi.", "Anh ấy khắc tên mình lên cây.", "雕 diāo / 雕刻 diāokè: chạm trổ (thiên về nghệ thuật điêu khắc)", "一刻钟 yí kè zhōng: 15 phút · 刻苦 kèkǔ: chịu khó, cần cù · 时刻 shíkè: thời khắc"],
  [3, "剑", "jiàn", "名", "KIẾM", "kiếm, thanh kiếm · sword", "Lượng từ: 把 / 口 · 一把剑 · 拔剑 · 剑术", "他从小学习剑术,有一把好剑。", "Tā cóng xiǎo xuéxí jiànshù, yǒu yì bǎ hǎo jiàn.", "Anh ấy học kiếm thuật từ nhỏ, có một thanh kiếm tốt.", "宝剑 bǎojiàn: bảo kiếm · Phân biệt: 刀 dāo: đao, dao (một lưỡi); 剑 có hai lưỡi, thẳng", "剑术 jiànshù: kiếm thuật · 击剑 jījiàn: đấu kiếm"],
  [4, "记号", "jìhao", "名", "KÝ HIỆU", "dấu, ký hiệu dùng để nhận biết · mark", "做 / 画 / 留 + 记号 · 在…上做记号 · (sách ghi jìhào; trong từ điển đọc nhẹ là jìhao)", "我在书上做了一个记号。", "Wǒ zài shū shàng zuò le yí ge jìhao.", "Tôi đã đánh dấu vào quyển sách.", "标记 biāojì: đánh dấu, ký hiệu (trang trọng) · 符号 fúhào: ký hiệu quy ước (toán học, chữ viết) · 标志 biāozhì: biểu tượng, dấu hiệu", "记 jì: ghi nhớ · 号 hào: số, dấu hiệu"],
  [5, "岸", "àn", "名", "NGẠN", "bờ (sông, biển) · bank (of a river)", "河岸 / 海岸 · 上岸 (lên bờ) · 靠岸 (cập bờ) · 岸边 (ven bờ)", "船慢慢地靠岸了。", "Chuán mànmàn de kào àn le.", "Thuyền từ từ cập bờ.", "岸边 ànbiān: ven bờ · 堤 dī: đê (khác nghĩa, bờ đắp)", "对岸 duì’àn: bờ bên kia · 两岸 liǎng’àn: hai bờ"],
];

// Bài dịch Việt – Trung: lấy câu từ 课文 (P) và 交际会话 (C); bỏ ký hiệu ô trống {n|đáp án}
const stripBlank = (s) => s.replace(/\{\d+\|([^}]*)\}/g, "$1");
const QUIZ_LESSON = {
  id: "gthnq5-lesson7-supplementary",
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

export default function Lesson7BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">第七课 成语故事 · 补充课文</h1>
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
          <div className="ztai__zh mb-3 text-center text-2xl">刻舟求剑</div>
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
          <h2 className="ztai__zh mb-1 text-2xl">10 交际会话 · Communication</h2>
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
          Lưu ý: sách chưa có đáp án bài 9, các đáp án ở trên được điền theo
          ngữ cảnh; hãy đối chiếu với đáp án của sách / giáo viên.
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
