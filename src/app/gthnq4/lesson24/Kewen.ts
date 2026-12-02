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

const MIKE = { zh: "麦克", vi: "Mike" };
const EDWARD = { zh: "爱德华", vi: "Edward" };
const LANDI = { zh: "兰笛", vi: "Randi" };
const WANG = { zh: "王老师", vi: "Thầy Vương" };
const XIE = { zh: "谢大力", vi: "Tạ Đại Lực" };

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）有困难找警察",
    "(Yī) Yǒu kùnnan zhǎo jǐngchá",
    "(1) Gặp khó khăn hãy tìm cảnh sát",
  ]),
  intro: s([
    "（几个同学在聊天儿，他们谈到“有困难找警察”这句话……）",
    "(Jǐ ge tóngxué zài liáotiānr, tāmen tándào “yǒu kùnnan zhǎo jǐngchá” zhè jù huà……)",
    "(Mấy bạn học đang trò chuyện, họ nói đến câu “gặp khó khăn hãy tìm cảnh sát”...)",
  ]),
  turns: [
    turn(MIKE, [
      [
        "街上到处都写着“有困难找警察”，你找过警察吗？",
        "Jiē shang dàochù dōu xiězhe “yǒu kùnnan zhǎo jǐngchá”, nǐ zhǎoguo jǐngchá ma?",
        "Trên phố đâu đâu cũng viết “gặp khó khăn hãy tìm cảnh sát”, bạn đã từng tìm cảnh sát chưa?",
      ],
    ]),
    turn(EDWARD, [["没有。", "Méiyǒu.", "Chưa."]]),
    turn(LANDI, [
      [
        "昨天我在街上遇到一件事儿。",
        "Zuótiān wǒ zài jiē shang yùdào yí jiàn shìr.",
        "Hôm qua mình gặp một chuyện trên phố.",
      ],
    ]),
    turn(MIKE, [["什么事儿？", "Shénme shìr?", "Chuyện gì vậy?"]]),
    turn(LANDI, [
      [
        "在一个十字路口儿，我看见一对老夫妻，看样子腿脚不太好。",
        "Zài yí ge shízì lùkǒur, wǒ kànjiàn yí duì lǎo fūqī, kàn yàngzi tuǐjiǎo bú tài hǎo.",
        "Ở một ngã tư, mình thấy một cặp vợ chồng già, trông có vẻ chân cẳng không được tốt.",
      ],
      [
        "他们要过马路，但是看到来往的车那么多，等了半天，也没敢过来。",
        "Tāmen yào guò mǎlù, dànshì kàndào láiwǎng de chē nàme duō, děng le bàntiān, yě méi gǎn guòlai.",
        "Họ muốn qua đường, nhưng thấy xe cộ qua lại nhiều như vậy, đợi mãi cũng không dám qua.",
      ],
      [
        "这时，一个交通警察看见了，就立即跑了过去，扶着这两位老人，一步一步地走过来。",
        "Zhè shí, yí ge jiāotōng jǐngchá kànjiàn le, jiù lìjí pǎo le guòqu, fúzhe zhè liǎng wèi lǎorén, yí bù yí bù de zǒu guòlai.",
        "Lúc đó, một cảnh sát giao thông nhìn thấy, liền lập tức chạy tới, dìu hai cụ, từng bước từng bước đi sang.",
      ],
      [
        "看到这种情景，我非常感动。",
        "Kàndào zhè zhǒng qíngjǐng, wǒ fēicháng gǎndòng.",
        "Thấy cảnh tượng đó, mình vô cùng xúc động.",
      ],
    ]),
    turn(MIKE, [
      [
        "这是警察应该做的事儿，有什么可感动的？",
        "Zhè shì jǐngchá yīnggāi zuò de shìr, yǒu shénme kě gǎndòng de?",
        "Đó là việc cảnh sát nên làm, có gì đáng xúc động đâu?",
      ],
    ]),
    turn(LANDI, [
      [
        "可是，有的地方，还发生过警察打人的事儿。",
        "Kěshì, yǒu de dìfang, hái fāshēngguo jǐngchá dǎ rén de shìr.",
        "Nhưng ở một số nơi, còn từng xảy ra chuyện cảnh sát đánh người.",
      ],
    ]),
    turn(EDWARD, [
      [
        "我觉得中国的警察还是不错的。",
        "Wǒ juéde Zhōngguó de jǐngchá háishi búcuò de.",
        "Mình thấy cảnh sát Trung Quốc vẫn khá tốt.",
      ],
      [
        "我有个同学，去年秋天去重庆旅行，不小心把钱包儿和护照都丢了，身上一分钱也没有了，非常着急。",
        "Wǒ yǒu ge tóngxué, qùnián qiūtiān qù Chóngqìng lǚxíng, bù xiǎoxīn bǎ qiánbāor hé hùzhào dōu diū le, shēn shang yì fēn qián yě méiyǒu le, fēicháng zháojí.",
        "Mình có một bạn học, mùa thu năm ngoái đi Trùng Khánh du lịch, không cẩn thận làm mất cả ví lẫn hộ chiếu, trong người không còn một xu, vô cùng sốt ruột.",
      ],
      [
        "正在不知道怎么办的时候，他想到“有困难找警察”这句话，就去找警察。",
        "Zhèngzài bù zhīdào zěnme bàn de shíhou, tā xiǎngdào “yǒu kùnnan zhǎo jǐngchá” zhè jù huà, jiù qù zhǎo jǐngchá.",
        "Đúng lúc đang không biết làm sao, bạn ấy nghĩ đến câu “gặp khó khăn hãy tìm cảnh sát”, bèn đi tìm cảnh sát.",
      ],
      [
        "警察为他安排了住的地方，还借给他钱买了回北京的机票，又开车把他送到机场。",
        "Jǐngchá wèi tā ānpái le zhù de dìfang, hái jiè gěi tā qián mǎi le huí Běijīng de jīpiào, yòu kāi chē bǎ tā sòngdào jīchǎng.",
        "Cảnh sát sắp xếp chỗ ở cho bạn ấy, còn cho bạn ấy mượn tiền mua vé máy bay về Bắc Kinh, rồi lại lái xe đưa bạn ấy ra sân bay.",
      ],
    ]),
    turn(MIKE, [["真的吗？", "Zhēn de ma?", "Thật không?"]]),
    turn(EDWARD, [
      ["当然是真的！", "Dāngrán shì zhēn de!", "Đương nhiên là thật!"],
      [
        "我还在网上看到这样一件事儿：一个四五岁的小男孩儿把球滚到大街上去了。",
        "Wǒ hái zài wǎng shang kàndào zhèyàng yí jiàn shìr: yí ge sì-wǔ suì de xiǎo nánháir bǎ qiú gǔndào dàjiē shang qù le.",
        "Mình còn thấy trên mạng một chuyện thế này: một bé trai bốn năm tuổi làm quả bóng lăn ra đường lớn.",
      ],
      [
        "他要跑过去拿，被警察看见了。",
        "Tā yào pǎo guòqu ná, bèi jǐngchá kànjiàn le.",
        "Cậu bé định chạy qua lấy thì bị cảnh sát nhìn thấy.",
      ],
      [
        "警察就帮孩子把球捡了回来，然后把小男孩儿抱到路边。",
        "Jǐngchá jiù bāng háizi bǎ qiú jiǎn le huílai, ránhòu bǎ xiǎo nánháir bào dào lùbiān.",
        "Cảnh sát bèn giúp cậu bé nhặt bóng về, rồi bế cậu bé vào lề đường.",
      ],
      [
        "孩子说了一声“谢谢叔叔”，刚要走，又回来对警察说：“叔叔，我的鞋带儿开了。”",
        "Háizi shuō le yì shēng “xièxie shūshu”, gāng yào zǒu, yòu huílai duì jǐngchá shuō: “Shūshu, wǒ de xiédàir kāi le.”",
        "Cậu bé nói một tiếng “cảm ơn chú”, vừa định đi thì lại quay lại nói với cảnh sát: “Chú ơi, dây giày cháu bị tuột rồi.”",
      ],
      [
        "说着就把小脚伸到警察面前，警察笑着弯下腰去，给孩子把鞋带儿系好，就像照顾自己的孩子一样。",
        "Shuōzhe jiù bǎ xiǎo jiǎo shēndào jǐngchá miànqián, jǐngchá xiàozhe wān xià yāo qù, gěi háizi bǎ xiédàir jìhǎo, jiù xiàng zhàogù zìjǐ de háizi yíyàng.",
        "Nói rồi liền đưa bàn chân nhỏ ra trước mặt cảnh sát, cảnh sát cười khom lưng xuống, buộc dây giày cho cậu bé, giống như chăm sóc con mình vậy.",
      ],
      [
        "这时孩子的妈妈也跑了过来，看到这种情景，感动得不知道说什么好。",
        "Zhè shí háizi de māma yě pǎo le guòlai, kàndào zhè zhǒng qíngjǐng, gǎndòng de bù zhīdào shuō shénme hǎo.",
        "Lúc này mẹ cậu bé cũng chạy tới, thấy cảnh đó, xúc động đến mức không biết nói gì cho phải.",
      ],
    ]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）我们把松竹梅叫作“岁寒三友”",
    "(Èr) Wǒmen bǎ sōng-zhú-méi jiàozuò “suìhán sān yǒu”",
    "(2) Chúng tôi gọi tùng, trúc, mai là “Tuế hàn tam hữu”",
  ]),
  intro: s([
    "（在王老师家的客厅里，王老师正与外国朋友谢大力先生谈话……）",
    "(Zài Wáng lǎoshī jiā de kètīng li, Wáng lǎoshī zhèng yǔ wàiguó péngyou Xiè Dàlì xiānsheng tánhuà……)",
    "(Trong phòng khách nhà thầy Vương, thầy Vương đang trò chuyện với người bạn nước ngoài là ông Tạ Đại Lực...)",
  ]),
  turns: [
    turn(XIE, [
      [
        "这幅《红梅图》画得真好！",
        "Zhè fú 《Hóngméi Tú》 huà de zhēn hǎo!",
        "Bức 《Hồng mai đồ》 này vẽ đẹp thật!",
      ],
    ]),
    turn(WANG, [
      [
        "这是一位画家朋友送的。",
        "Zhè shì yí wèi huàjiā péngyou sòng de.",
        "Đây là bức tranh một người bạn họa sĩ tặng.",
      ],
    ]),
    turn(XIE, [
      [
        "虽然是冬天，但是一看到这幅画儿就感到像春天一样。",
        "Suīrán shì dōngtiān, dànshì yí kàndào zhè fú huàr jiù gǎndào xiàng chūntiān yíyàng.",
        "Tuy là mùa đông, nhưng vừa nhìn thấy bức tranh này là cảm thấy như mùa xuân vậy.",
      ],
    ]),
    turn(WANG, [
      [
        "梅、松、竹是中国画家最喜欢画的。",
        "Méi, sōng, zhú shì Zhōngguó huàjiā zuì xǐhuan huà de.",
        "Mai, tùng, trúc là những thứ họa sĩ Trung Quốc thích vẽ nhất.",
      ],
      [
        "中国人把松竹梅叫作“岁寒三友”。",
        "Zhōngguórén bǎ sōng zhú méi jiàozuò “suìhán sān yǒu”.",
        "Người Trung Quốc gọi tùng, trúc, mai là “Tuế hàn tam hữu” (ba người bạn của mùa đông giá lạnh).",
      ],
      [
        "听说先生很喜欢中国画和中国书法。",
        "Tīngshuō xiānsheng hěn xǐhuan Zhōngguó huà hé Zhōngguó shūfǎ.",
        "Nghe nói ông rất thích tranh Trung Quốc và thư pháp Trung Quốc.",
      ],
    ]),
    turn(XIE, [
      [
        "是。我每次到中国来，看到喜欢的字画，总要买一些带回去。",
        "Shì. Wǒ měi cì dào Zhōngguó lái, kàndào xǐhuan de zìhuà, zǒng yào mǎi yìxiē dài huíqu.",
        "Vâng. Mỗi lần đến Trung Quốc, thấy tranh chữ ưng ý, tôi đều mua một ít mang về.",
      ],
    ]),
    turn(WANG, [
      [
        "我跟您一样，也非常喜欢书法和中国画。",
        "Wǒ gēn nín yíyàng, yě fēicháng xǐhuan shūfǎ hé Zhōngguó huà.",
        "Tôi cũng giống ông, rất thích thư pháp và tranh Trung Quốc.",
      ],
    ]),
    turn(XIE, [
      [
        "我看您的字写得很漂亮。",
        "Wǒ kàn nín de zì xiě de hěn piàoliang.",
        "Tôi thấy chữ ông viết rất đẹp.",
      ],
    ]),
    turn(WANG, [
      [
        "哪里。您过奖了。",
        "Nǎli. Nín guòjiǎng le.",
        "Đâu có. Ông quá khen rồi.",
      ],
    ]),
  ],
};
