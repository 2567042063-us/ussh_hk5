export type Sentence = { zh: string; py: string; vi: string };

export type Turn = {
  speaker: { zh: string; vi: string };
  sentences: Sentence[];
};

export type Dialogue = {
  title: Sentence;
  intro: Sentence;
  turns: Turn[];
};

type Raw = [string, string, string];

const LIN = { zh: "林老师", vi: "Cô Lâm" };
const WANG = { zh: "王老师", vi: "Thầy Vương" };
const LI = { zh: "李美英", vi: "Lý Mỹ Anh" };
const MIKE = { zh: "麦克", vi: "Mike" };
const EDWARD = { zh: "爱德华", vi: "Edward" };
const YAMAMOTO = { zh: "山本", vi: "Yamamoto" };
const ROLAND = { zh: "罗兰", vi: "Roland" };

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）山这么高，你爬得上去吗",
    "(Yī) Shān zhème gāo, nǐ pá de shàngqù ma",
    "(1) Núi cao thế này, thầy leo lên được không",
  ]),
  intro: s([
    "（王老师和林老师跟同学们一起去爬山……）",
    "(Wáng lǎoshī hé Lín lǎoshī gēn tóngxuémen yìqǐ qù páshān……)",
    "(Thầy Vương và cô Lâm cùng các bạn học sinh đi leo núi...)",
  ]),
  turns: [
    turn(LIN, [
      [
        "王老师，咱们怎么上山？坐缆车上去还是爬上去？",
        "Wáng lǎoshī, zánmen zěnme shàng shān? Zuò lǎnchē shàngqu háishi pá shàngqu?",
        "Thầy Vương, chúng ta lên núi bằng cách nào? Đi cáp treo lên hay leo lên?",
      ],
    ]),
    turn(WANG, [
      [
        "别坐缆车了。跟同学们一起爬上去吧。",
        "Bié zuò lǎnchē le. Gēn tóngxuémen yìqǐ pá shàngqu ba.",
        "Đừng đi cáp treo nữa. Cùng các em leo lên đi.",
      ],
    ]),
    turn(LIN, [
      [
        "山这么高，你爬得上去吗？",
        "Shān zhème gāo, nǐ pá de shàngqù ma?",
        "Núi cao thế này, thầy leo lên được không?",
      ],
    ]),
    turn(WANG, [
      [
        "没问题。爬得上去。",
        "Méi wèntí. Pá de shàngqù.",
        "Không vấn đề gì. Leo lên được.",
      ],
    ]),
    // （老师和同学们一起爬山……）
    // Lǎoshī hé tóngxuémen yìqǐ páshān……
    // Thầy cô và các bạn học sinh cùng leo núi...
    turn(LIN, [
      [
        "美英，我看你累得都喘不上气来了，还爬得动吗？",
        "Měiyīng, wǒ kàn nǐ lèi de dōu chuǎn bu shàng qì lái le, hái pá de dòng ma?",
        "Mỹ Anh, cô thấy em mệt đến thở không ra hơi rồi, còn leo nổi không?",
      ],
    ]),
    turn(LI, [
      [
        "爬得动。",
        "Pá de dòng.",
        "Leo nổi ạ.",
      ],
    ]),
    turn(LIN, [
      [
        "别着急，一步一步地往上爬，爬不动的时候就休息一会儿。",
        "Bié zháojí, yí bù yí bù de wǎng shàng pá, pá bu dòng de shíhou jiù xiūxi yíhuìr.",
        "Đừng vội, cứ leo lên từng bước một, lúc leo không nổi thì nghỉ một lát.",
      ],
      [
        "走，咱们一起爬，要坚持到底，坚持就是胜利。",
        "Zǒu, zánmen yìqǐ pá, yào jiānchí dàodǐ, jiānchí jiù shì shènglì.",
        "Đi nào, chúng ta cùng leo, phải kiên trì đến cùng, kiên trì chính là thắng lợi.",
      ],
      [
        "……王老师，加油儿啊！",
        "…… Wáng lǎoshī, jiāyóur a!",
        "...Thầy Vương, cố lên nhé!",
      ],
    ]),
    turn(WANG, [
      [
        "刚爬一会儿就出了一身汗，我休息一会儿再接着爬，比不了你们年轻人啦。",
        "Gāng pá yíhuìr jiù chū le yì shēn hàn, wǒ xiūxi yíhuìr zài jiēzhe pá, bǐ bu liǎo nǐmen niánqīngrén la.",
        "Mới leo một lát đã đổ mồ hôi đầy người, thầy nghỉ một lát rồi leo tiếp, không so được với những người trẻ như các em rồi.",
      ],
    ]),
    turn(LI, [
      [
        "啊，看，王老师也爬上来了。",
        "À, kàn, Wáng lǎoshī yě pá shànglai le.",
        "Á, nhìn kìa, thầy Vương cũng leo lên rồi.",
      ],
    ]),
    turn(WANG, [
      [
        "麦克，别从那儿上，太危险了。",
        "Màikè, bié cóng nàr shàng, tài wēixiǎn le.",
        "Mike, đừng leo từ chỗ đó, nguy hiểm lắm.",
      ],
      [
        "要注意安全。",
        "Yào zhùyì ānquán.",
        "Phải chú ý an toàn.",
      ],
    ]),
    turn(MIKE, [["知道了。", "Zhīdao le.", "Em biết rồi ạ."]]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）我担心自己演不好",
    "(Èr) Wǒ dānxīn zìjǐ yǎn bu hǎo",
    "(2) Mình lo bản thân diễn không tốt",
  ]),
  intro: s([
    "（同学们都在积极准备节目，参加联欢会……）",
    "(Tóngxuémen dōu zài jījí zhǔnbèi jiémù, cānjiā liánhuānhuì……)",
    "(Các bạn học sinh đều đang tích cực chuẩn bị tiết mục để tham gia buổi liên hoan...)",
  ]),
  turns: [
    turn(LIN, [
      [
        "爱德华，咱们班参加联欢会的节目准备得怎么样了？",
        "Àidéhuá, zánmen bān cānjiā liánhuānhuì de jiémù zhǔnbèi de zěnmeyàng le?",
        "Edward, tiết mục lớp ta tham gia buổi liên hoan chuẩn bị thế nào rồi?",
      ],
    ]),
    turn(EDWARD, [
      [
        "大家都在积极地准备呢。",
        "Dàjiā dōu zài jījí de zhǔnbèi ne.",
        "Mọi người đều đang tích cực chuẩn bị ạ.",
      ],
    ]),
    turn(LIN, [
      [
        "你表演什么节目？",
        "Nǐ biǎoyǎn shénme jiémù?",
        "Em biểu diễn tiết mục gì?",
      ],
    ]),
    turn(EDWARD, [
      [
        "我和麦克说个相声。",
        "Wǒ hé Màikè shuō ge xiàngsheng.",
        "Em và Mike diễn một tiết mục tướng thanh.",
      ],
      [
        "可是我总记不住台词，正背台词呢。",
        "Kěshì wǒ zǒng jì bu zhù táicí, zhèng bèi táicí ne.",
        "Nhưng em cứ nhớ không nổi lời thoại, đang học thuộc đây ạ.",
      ],
    ]),
    turn(LIN, [
      [
        "背会了吗？",
        "Bèihuì le ma?",
        "Thuộc chưa?",
      ],
    ]),
    turn(EDWARD, [
      [
        "快了。",
        "Kuài le.",
        "Sắp rồi ạ.",
      ],
      [
        "山本，你们的小话剧呢？",
        "Shānběn, nǐmen de xiǎo huàjù ne?",
        "Yamamoto, kịch ngắn của các bạn thì sao?",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "我们也正在排练呢。",
        "Wǒmen yě zhèng zài páiliàn ne.",
        "Bọn mình cũng đang tập luyện.",
      ],
      [
        "有的音我发不准，我请田芳一句一句地给我纠正。",
        "Yǒu de yīn wǒ fā bu zhǔn, wǒ qǐng Tián Fāng yí jù yí jù de gěi wǒ jiūzhèng.",
        "Có vài âm mình phát âm không chuẩn, mình nhờ Điền Phương sửa cho từng câu một.",
      ],
    ]),
    turn(LIN, [
      [
        "谁跟你一起表演？",
        "Shéi gēn nǐ yìqǐ biǎoyǎn?",
        "Ai biểu diễn cùng em?",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "原来是玛丽，可是玛丽腿受伤了，参加不了了。",
        "Yuánlái shì Mǎlì, kěshì Mǎlì tuǐ shòushāng le, cānjiā bu liǎo le.",
        "Ban đầu là Mary, nhưng Mary bị thương ở chân, không tham gia được nữa.",
      ],
      [
        "我请罗兰跟我一起表演。",
        "Wǒ qǐng Luólán gēn wǒ yìqǐ biǎoyǎn.",
        "Em mời Roland cùng biểu diễn với em.",
      ],
    ]),
    turn(ROLAND, [
      [
        "我担心自己演不好。",
        "Wǒ dānxīn zìjǐ yǎn bu hǎo.",
        "Mình lo bản thân diễn không tốt.",
      ],
    ]),
    turn(LIN, [
      [
        "要有自信，相信自己能演好。",
        "Yào yǒu zìxìn, xiāngxìn zìjǐ néng yǎn hǎo.",
        "Phải có tự tin, tin rằng mình diễn tốt được.",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "只要我们好好儿练，就一定能演好。",
        "Zhǐyào wǒmen hǎohāor liàn, jiù yídìng néng yǎn hǎo.",
        "Chỉ cần chúng ta chăm chỉ luyện tập thì nhất định sẽ diễn tốt.",
      ],
      [
        "“世上无难事，只怕有心人”嘛！",
        "“Shì shàng wú nán shì, zhǐ pà yǒuxīnrén” ma!",
        "“Thế gian không có việc khó, chỉ sợ người có lòng” mà!",
      ],
    ]),
    turn(ROLAND, [
      [
        "我一定努力，争取演出成功。",
        "Wǒ yídìng nǔlì, zhēngqǔ yǎnchū chénggōng.",
        "Mình nhất định sẽ cố gắng, phấn đấu để biểu diễn thành công.",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "老师，您也给我们表演个节目吧。",
        "Lǎoshī, nín yě gěi wǒmen biǎoyǎn ge jiémù ba.",
        "Cô ơi, cô cũng biểu diễn cho chúng em một tiết mục đi ạ.",
      ],
    ]),
    turn(LIN, [
      [
        "我准备了一首歌，不过，很长时间没唱了，恐怕唱不好。",
        "Wǒ zhǔnbèi le yì shǒu gē, búguò, hěn cháng shíjiān méi chàng le, kǒngpà chàng bu hǎo.",
        "Cô có chuẩn bị một bài hát, có điều lâu rồi cô không hát, e là hát không hay.",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "老师，这个地方这么小，坐得下二百多人吗？",
        "Lǎoshī, zhège dìfang zhème xiǎo, zuò de xià èrbǎi duō rén ma?",
        "Cô ơi, chỗ này nhỏ thế này, ngồi được hơn hai trăm người không ạ?",
      ],
    ]),
    turn(LIN, [
      [
        "联欢会在楼下小礼堂举行，那儿能坐下三四百人呢。",
        "Liánhuānhuì zài lóuxià xiǎo lǐtáng jǔxíng, nàr néng zuòxià sān-sì bǎi rén ne.",
        "Buổi liên hoan tổ chức ở hội trường nhỏ dưới lầu, ở đó ngồi được ba bốn trăm người đấy.",
      ],
    ]),
  ],
};
