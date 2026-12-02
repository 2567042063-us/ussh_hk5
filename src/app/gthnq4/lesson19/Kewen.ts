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

const ROLAND = { zh: "罗兰", vi: "Roland" };
const MARY = { zh: "玛丽", vi: "Mary" };
const DASHAN = { zh: "大山", vi: "Đại Sơn" };
const EDWARD = { zh: "爱德华", vi: "Edward" };

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）我的腿被自行车撞伤了",
    "(Yī) Wǒ de tuǐ bèi zìxíngchē zhuàngshāng le",
    "(1) Chân của mình bị xe đạp đâm bị thương rồi",
  ]),
  // Bài khóa (一) trong sách không có câu dẫn nhập
  intro: s(["", "", ""]),
  turns: [
    turn(ROLAND, [
      [
        "你的腿怎么了？",
        "Nǐ de tuǐ zěnme le?",
        "Chân của bạn làm sao vậy?",
      ],
    ]),
    turn(MARY, [
      [
        "星期天我骑车上街的时候，被一个小伙子撞倒了，从车上摔下来把腿摔伤了。",
        "Xīngqītiān wǒ qí chē shàng jiē de shíhou, bèi yí ge xiǎohuǒzi zhuàngdǎo le, cóng chē shang shuāi xiàlai bǎ tuǐ shuāishāng le.",
        "Chủ nhật mình đạp xe ra phố, bị một chàng trai đâm ngã, ngã từ xe xuống làm chân bị thương.",
      ],
    ]),
    turn(ROLAND, [
      [
        "要紧吗？",
        "Yàojǐn ma?",
        "Có nghiêm trọng không?",
      ],
    ]),
    turn(MARY, [
      [
        "流了一点儿血，不要紧。",
        "Liú le yìdiǎnr xiě, bú yàojǐn.",
        "Chảy một chút máu thôi, không sao.",
      ],
    ]),
    turn(ROLAND, [["还疼吗？", "Hái téng ma?", "Còn đau không?"]]),
    turn(MARY, [
      [
        "还有点儿疼。",
        "Hái yǒudiǎnr téng.",
        "Vẫn còn hơi đau.",
      ],
    ]),
    turn(ROLAND, [
      [
        "伤着骨头了没有？",
        "Shāngzháo gǔtou le méiyǒu?",
        "Có bị thương đến xương không?",
      ],
    ]),
    turn(MARY, [
      [
        "我被撞倒后，小伙子看我躺在地上，马上叫了辆出租车，把我送到了医院。",
        "Wǒ bèi zhuàngdǎo hòu, xiǎohuǒzi kàn wǒ tǎng zài dì shang, mǎshàng jiào le liàng chūzūchē, bǎ wǒ sòngdào le yīyuàn.",
        "Sau khi mình bị đâm ngã, chàng trai thấy mình nằm trên đất, lập tức gọi một chiếc taxi, đưa mình đến bệnh viện.",
      ],
      [
        "大夫给我检查了一下儿，还好，没伤到骨头。",
        "Dàifu gěi wǒ jiǎnchá le yíxiàr, hái hǎo, méi shāngdào gǔtou.",
        "Bác sĩ khám cho mình một lượt, may là không bị thương đến xương.",
      ],
    ]),
    turn(ROLAND, [
      [
        "那个小伙子是哪儿的？",
        "Nà ge xiǎohuǒzi shì nǎr de?",
        "Chàng trai đó là người ở đâu vậy?",
      ],
    ]),
    turn(MARY, [
      [
        "是北京大学的学生。",
        "Shì Běijīng Dàxué de xuésheng.",
        "Là sinh viên Đại học Bắc Kinh.",
      ],
      [
        "昨天他还来看过我。",
        "Zuótiān tā hái lái kànguo wǒ.",
        "Hôm qua cậu ấy còn đến thăm mình.",
      ],
      [
        "他也觉得挺不好意思的。",
        "Tā yě juéde tǐng bù hǎoyìsi de.",
        "Cậu ấy cũng thấy khá ngại.",
      ],
      [
        "我说，没什么，你又不是故意的。",
        "Wǒ shuō, méi shénme, nǐ yòu bú shì gùyì de.",
        "Mình nói, không sao đâu, bạn đâu có cố ý.",
      ],
    ]),
    turn(ROLAND, [
      [
        "街上人多车也多，骑车上街的时候，一定要特别小心。",
        "Jiē shang rén duō chē yě duō, qí chē shàng jiē de shíhou, yídìng yào tèbié xiǎoxīn.",
        "Trên phố người nhiều xe cũng nhiều, khi đạp xe ra phố nhất định phải đặc biệt cẩn thận.",
      ],
    ]),
    turn(MARY, [["可不是！", "Kěbushì!", "Đúng vậy đó!"]]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）钱包儿让小偷儿偷走了",
    "(Èr) Qiánbāor ràng xiǎotōur tōuzǒu le",
    "(2) Ví bị kẻ trộm lấy mất rồi",
  ]),
  intro: s([
    "（大山遇到了不少倒霉事……）",
    "(Dàshān yùdào le bù shǎo dǎoméi shì……)",
    "(Đại Sơn gặp không ít chuyện xui xẻo...)",
  ]),
  turns: [
    turn(DASHAN, [["真倒霉！", "Zhēn dǎoméi!", "Xui thật!"]]),
    turn(EDWARD, [["怎么了？", "Zěnme le?", "Sao vậy?"]]),
    turn(DASHAN, [
      [
        "唉，别提了，我的钱包儿让小偷儿偷走了。",
        "Ài, bié tí le, wǒ de qiánbāor ràng xiǎotōur tōuzǒu le.",
        "Haizz, đừng nhắc nữa, ví của mình bị kẻ trộm lấy mất rồi.",
      ],
    ]),
    turn(EDWARD, [
      [
        "丢了多少钱？",
        "Diū le duōshao qián?",
        "Mất bao nhiêu tiền?",
      ],
    ]),
    turn(DASHAN, [
      [
        "钱不多，才几十块钱。",
        "Qián bù duō, cái jǐshí kuài qián.",
        "Tiền không nhiều, mới vài chục đồng.",
      ],
      [
        "但我最近遇到好几件倒霉事儿了。",
        "Dàn wǒ zuìjìn yùdào hǎo jǐ jiàn dǎoméi shìr le.",
        "Nhưng gần đây mình gặp khá nhiều chuyện xui xẻo rồi.",
      ],
    ]),
    turn(EDWARD, [
      [
        "都遇到什么倒霉事儿了？",
        "Dōu yùdào shénme dǎoméi shìr le?",
        "Đã gặp những chuyện xui xẻo gì rồi?",
      ],
    ]),
    turn(DASHAN, [
      [
        "我刚买了一辆自行车，就叫人骑走了，到现在也没送回来。",
        "Wǒ gāng mǎi le yí liàng zìxíngchē, jiù jiào rén qízǒu le, dào xiànzài yě méi sòng huílai.",
        "Mình vừa mua một chiếc xe đạp thì bị người ta đạp đi mất, đến giờ vẫn chưa trả lại.",
      ],
    ]),
    turn(EDWARD, [
      [
        "你还等着给你送回来呀？",
        "Nǐ hái děngzhe gěi nǐ sòng huílai ya?",
        "Bạn còn đợi người ta mang trả lại cho bạn à?",
      ],
    ]),
    turn(DASHAN, [
      [
        "上星期跟朋友一起去长城，出发时天气好好儿的，没想到，刚到就下雨了。",
        "Shàng xīngqī gēn péngyou yìqǐ qù Chángchéng, chūfā shí tiānqì hǎohāor de, méi xiǎngdào, gāng dào jiù xià yǔ le.",
        "Tuần trước mình cùng bạn bè đi Trường Thành, lúc xuất phát thời tiết đẹp đẽ, không ngờ vừa đến nơi thì trời mưa.",
      ],
      [
        "雨下得还特别大，我们又没带雨伞，个个都被淋得像落汤鸡似的，衣服全都湿了。",
        "Yǔ xià de hái tèbié dà, wǒmen yòu méi dài yǔsǎn, gègè dōu bèi lín de xiàng luòtāngjī shìde, yīfu quán dōu shī le.",
        "Mưa lại còn rất to, bọn mình không mang ô, ai nấy đều bị mưa ướt như gà rơi xuống nước, quần áo ướt hết cả.",
      ],
      [
        "前天我坐出租车要去“首都剧场”，差点儿被司机拉到“首都机场”。",
        "Qiántiān wǒ zuò chūzūchē yào qù “Shǒudū Jùchǎng”, chàdiǎnr bèi sījī lādào “Shǒudū Jīchǎng”.",
        "Hôm kia mình đi taxi định đến “Nhà hát Thủ Đô”, suýt nữa bị tài xế chở đến “Sân bay Thủ Đô”.",
      ],
      [
        "他说我的音发得不准，把“剧场”说成“机场”了。",
        "Tā shuō wǒ de yīn fā de bù zhǔn, bǎ “jùchǎng” shuōchéng “jīchǎng” le.",
        "Ông ấy bảo mình phát âm không chuẩn, đã nói “jùchǎng” (nhà hát) thành “jīchǎng” (sân bay).",
      ],
      [
        "你说可气不可气？",
        "Nǐ shuō kěqì bu kěqì?",
        "Bạn nói xem có tức không?",
      ],
    ]),
    turn(EDWARD, [
      [
        "怎么倒霉的事儿都让你碰上了？",
        "Zěnme dǎoméi de shìr dōu ràng nǐ pèngshàng le?",
        "Sao chuyện xui xẻo nào cũng để bạn gặp phải thế?",
      ],
    ]),
    turn(DASHAN, [
      [
        "所以，前几天我遇到一个算命的，就叫他给我算了一下儿。",
        "Suǒyǐ, qián jǐ tiān wǒ yùdào yí ge suànmìng de, jiù jiào tā gěi wǒ suàn le yíxiàr.",
        "Vì thế mấy hôm trước mình gặp một thầy bói, bèn nhờ ông ấy xem cho một quẻ.",
      ],
    ]),
    turn(EDWARD, [
      [
        "结果怎么样？",
        "Jiéguǒ zěnmeyàng?",
        "Kết quả thế nào?",
      ],
    ]),
    turn(DASHAN, [
      [
        "他说我今年运气不太好，明年就好了。",
        "Tā shuō wǒ jīnnián yùnqi bú tài hǎo, míngnián jiù hǎo le.",
        "Ông ấy nói năm nay vận may của mình không tốt lắm, sang năm sẽ tốt.",
      ],
      [
        "为了感谢他，我给了他一百块钱。",
        "Wèile gǎnxiè tā, wǒ gěi le tā yì bǎi kuài qián.",
        "Để cảm ơn ông ấy, mình đưa cho ông ấy một trăm đồng.",
      ],
      [
        "朋友们都说我傻，花钱受骗。",
        "Péngyoumen dōu shuō wǒ shǎ, huā qián shòupiàn.",
        "Bạn bè đều bảo mình ngốc, tốn tiền để bị lừa.",
      ],
      [
        "没想到，那天跟大家一起去爬山，因为在山上抽烟，又被公园管理员罚了五十块钱。",
        "Méi xiǎngdào, nàtiān gēn dàjiā yìqǐ qù páshān, yīnwèi zài shān shang chōuyān, yòu bèi gōngyuán guǎnlǐyuán fá le wǔshí kuài qián.",
        "Không ngờ hôm đó cùng mọi người đi leo núi, vì hút thuốc trên núi nên lại bị nhân viên quản lý công viên phạt năm mươi đồng.",
      ],
      [
        "你说倒霉不倒霉？",
        "Nǐ shuō dǎoméi bu dǎoméi?",
        "Bạn nói xem có xui không?",
      ],
    ]),
    turn(EDWARD, [
      [
        "要是山上的树被你点着了，就更倒霉了。",
        "Yàoshi shān shang de shù bèi nǐ diǎnzháo le, jiù gèng dǎoméi le.",
        "Nếu cây trên núi bị bạn châm cháy thì còn xui hơn nữa.",
      ],
    ]),
    turn(DASHAN, [
      [
        "你说得也对。",
        "Nǐ shuō de yě duì.",
        "Bạn nói cũng đúng.",
      ],
      [
        "所以从下星期起，我决定把烟戒掉，不抽了。",
        "Suǒyǐ cóng xià xīngqī qǐ, wǒ juédìng bǎ yān jièdiào, bù chōu le.",
        "Vì vậy từ tuần sau, mình quyết định bỏ thuốc, không hút nữa.",
      ],
    ]),
    turn(EDWARD, [
      [
        "为什么从下星期开始呢？",
        "Wèi shénme cóng xià xīngqī kāishǐ ne?",
        "Sao lại bắt đầu từ tuần sau?",
      ],
    ]),
    turn(DASHAN, [
      [
        "我的烟还能抽到下星期，要是不抽完就浪费了。",
        "Wǒ de yān hái néng chōudào xià xīngqī, yàoshi bù chōuwán jiù làngfèi le.",
        "Thuốc của mình còn hút được đến tuần sau, nếu không hút hết thì lãng phí mất.",
      ],
    ]),
  ],
};
