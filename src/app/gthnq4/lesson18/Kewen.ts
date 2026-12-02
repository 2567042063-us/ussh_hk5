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

const GUAN = { zh: "关建平", vi: "Quan Kiến Bình" };
const XIAYU = { zh: "夏雨", vi: "Hạ Vũ" };
const STAFF = { zh: "服务员", vi: "Nhân viên" };
const STEWARDESS = { zh: "空姐", vi: "Tiếp viên hàng không" };

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）请把护照和机票给我",
    "(Yī) Qǐng bǎ hùzhào hé jīpiào gěi wǒ",
    "(1) Xin đưa hộ chiếu và vé máy bay cho tôi",
  ]),
  intro: s([
    "（关建平和妻子夏雨一起坐飞机去国外旅行，夏雨是第一次乘飞机……）",
    "(Guān Jiànpíng hé qīzi Xià Yǔ yìqǐ zuò fēijī qù guówài lǚxíng, Xià Yǔ shì dì-yī cì chéng fēijī……)",
    "(Quan Kiến Bình và vợ là Hạ Vũ cùng đi máy bay ra nước ngoài du lịch, Hạ Vũ lần đầu đi máy bay...)",
  ]),
  turns: [
    // （对夏雨）Duì Xià Yǔ — Nói với Hạ Vũ
    turn(GUAN, [
      [
        "我们先去办理登机手续，把行李托运了。",
        "Wǒmen xiān qù bànlǐ dēngjī shǒuxù, bǎ xíngli tuōyùn le.",
        "Chúng ta đi làm thủ tục lên máy bay trước, gửi hành lý đã.",
      ],
    ]),
    turn(STAFF, [
      [
        "请把护照和机票给我。",
        "Qǐng bǎ hùzhào hé jīpiào gěi wǒ.",
        "Xin đưa hộ chiếu và vé máy bay cho tôi.",
      ],
      [
        "哪个箱子要托运？",
        "Nǎ ge xiāngzi yào tuōyùn?",
        "Va-li nào cần gửi?",
      ],
      [
        "把它放上去吧。",
        "Bǎ tā fàng shàngqu ba.",
        "Đặt nó lên đi.",
      ],
      [
        "这是登机牌儿，请拿好。",
        "Zhè shì dēngjīpáir, qǐng náhǎo.",
        "Đây là thẻ lên máy bay, xin cầm cẩn thận.",
      ],
    ]),
    turn(GUAN, [["谢谢！", "Xièxie!", "Cảm ơn!"]]),
    // （夏雨通过安全检查门时，安全检查门发出响声……）
    // Xià Yǔ tōngguò ānquán jiǎnchámén shí, ānquán jiǎnchámén fāchū xiǎngshēng……
    // Khi Hạ Vũ đi qua cổng kiểm tra an ninh, cổng phát ra tiếng kêu...
    turn(STAFF, [
      [
        "这位女士，你口袋里装的是什么？",
        "Zhè wèi nǚshì, nǐ kǒudai li zhuāng de shì shénme?",
        "Thưa chị, trong túi áo chị đựng gì vậy?",
      ],
    ]),
    turn(XIAYU, [
      [
        "没有什么呀！",
        "Méiyǒu shénme ya!",
        "Không có gì mà!",
      ],
    ]),
    turn(STAFF, [
      [
        "请把口袋里的东西都掏出来。",
        "Qǐng bǎ kǒudai li de dōngxi dōu tāo chūlai.",
        "Xin lấy hết đồ trong túi ra.",
      ],
    ]),
    turn(XIAYU, [
      [
        "啊，是几把钥匙和两个硬币。",
        "À, shì jǐ bǎ yàoshi hé liǎng ge yìngbì.",
        "À, là mấy chiếc chìa khóa và hai đồng xu.",
      ],
    ]),
    turn(STAFF, [
      [
        "好了。",
        "Hǎo le.",
        "Được rồi.",
      ],
      [
        "请进去吧。",
        "Qǐng jìnqu ba.",
        "Mời vào đi.",
      ],
    ]),
    // （在飞机上）Zài fēijī shang — Trên máy bay
    turn(GUAN, [
      [
        "把手提包放到行李箱里去吧。",
        "Bǎ shǒutíbāo fàngdào xínglixiāng li qù ba.",
        "Cất túi xách tay vào ngăn hành lý đi.",
      ],
    ]),
    turn(XIAYU, [
      [
        "等一下儿，先把相机拿出来，我想在飞机上照两张照片。",
        "Děng yíxiàr, xiān bǎ xiàngjī ná chūlai, wǒ xiǎng zài fēijī shang zhào liǎng zhāng zhàopiàn.",
        "Đợi một chút, lấy máy ảnh ra trước đã, em muốn chụp hai tấm ảnh trên máy bay.",
      ],
    ]),
    // （关建平把相机从手提包里拿出来）
    // Guān Jiànpíng bǎ xiàngjī cóng shǒutíbāo li ná chūlai
    // Quan Kiến Bình lấy máy ảnh từ túi xách tay ra
    turn(GUAN, [
      [
        "给你。",
        "Gěi nǐ.",
        "Đưa em đây.",
      ],
      [
        "对了，相机里还没有电池呢，我先把电池装上。",
        "Duì le, xiàngjī li hái méiyǒu diànchí ne, wǒ xiān bǎ diànchí zhuāngshàng.",
        "Phải rồi, trong máy ảnh còn chưa có pin, để anh lắp pin vào trước.",
      ],
    ]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）你把灯打开",
    "(Èr) Nǐ bǎ dēng dǎkāi",
    "(2) Em bật đèn lên đi",
  ]),
  // Bài khóa (二) trong sách không có câu dẫn nhập
  intro: s(["", "", ""]),
  turns: [
    turn(XIAYU, [
      [
        "这里边有点儿暗。",
        "Zhè lǐbian yǒudiǎnr àn.",
        "Bên trong này hơi tối.",
      ],
    ]),
    turn(GUAN, [
      [
        "你把灯打开。",
        "Nǐ bǎ dēng dǎkāi.",
        "Em bật đèn lên đi.",
      ],
    ]),
    turn(XIAYU, [
      [
        "开关在哪儿呢？",
        "Kāiguān zài nǎr ne?",
        "Công tắc ở đâu vậy?",
      ],
    ]),
    turn(GUAN, [
      [
        "在座位的扶手上。",
        "Zài zuòwèi de fúshou shang.",
        "Ở tay vịn của ghế ngồi.",
      ],
    ]),
    turn(STEWARDESS, [
      [
        "飞机马上就要起飞了，请大家把安全带系好，把手机关上……",
        "Fēijī mǎshàng jiù yào qǐfēi le, qǐng dàjiā bǎ ānquándài jìhǎo, bǎ shǒujī guānshang……",
        "Máy bay sắp cất cánh rồi, xin mọi người thắt chặt dây an toàn, tắt điện thoại...",
      ],
    ]),
    turn(XIAYU, [
      [
        "我还不会系安全带呢。",
        "Wǒ hái bú huì jì ānquándài ne.",
        "Em còn chưa biết thắt dây an toàn.",
      ],
    ]),
    turn(GUAN, [
      [
        "把这个插头往里一插就行了。",
        "Bǎ zhège chātóu wǎng lǐ yì chā jiù xíng le.",
        "Cắm cái đầu cắm này vào trong là được.",
      ],
    ]),
    turn(XIAYU, [
      [
        "怎么打开呢？",
        "Zěnme dǎkāi ne?",
        "Mở ra thế nào?",
      ],
    ]),
    turn(GUAN, [
      [
        "把卡子扳一下儿就打开了。",
        "Bǎ kǎzi bān yíxiàr jiù dǎkāi le.",
        "Bẩy cái khóa một cái là mở ra.",
      ],
    ]),
    turn(XIAYU, [
      [
        "啊，打开了。",
        "À, dǎkāi le.",
        "À, mở ra rồi.",
      ],
      [
        "你看，咖啡都凉了，快把它喝了吧。",
        "Nǐ kàn, kāfēi dōu liáng le, kuài bǎ tā hē le ba.",
        "Anh xem, cà phê nguội hết rồi, mau uống đi.",
      ],
    ]),
    // （关建平把小桌下边的画报抽出来，不小心把杯子碰倒了）
    // Guān Jiànpíng bǎ xiǎozhuō xiàbian de huàbào chōu chūlai, bù xiǎoxīn bǎ bēizi pèngdǎo le
    // Quan Kiến Bình rút tờ tạp chí ảnh dưới bàn nhỏ ra, vô ý làm đổ cốc
    turn(XIAYU, [["哎呀！", "Āiyā!", "Ôi chao!"]]),
    turn(GUAN, [["怎么了？", "Zěnme le?", "Sao vậy?"]]),
    turn(XIAYU, [
      [
        "你把杯子碰倒了，咖啡全洒了。",
        "Nǐ bǎ bēizi pèngdǎo le, kāfēi quán sǎ le.",
        "Anh làm đổ cốc rồi, cà phê đổ hết rồi.",
      ],
    ]),
    turn(GUAN, [
      [
        "快拿纸把桌子擦擦。",
        "Kuài ná zhǐ bǎ zhuōzi cāca.",
        "Mau lấy giấy lau bàn đi.",
      ],
    ]),
  ],
};
