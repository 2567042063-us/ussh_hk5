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
const MARY = { zh: "玛丽", vi: "Mary" };
const WAITER = { zh: "服务员", vi: "Phục vụ" };
const TANAKA = { zh: "田中", vi: "Tanaka" };

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）吃什么都可以",
    "(Yī) Chī shénme dōu kěyǐ",
    "(1) Ăn gì cũng được",
  ]),
  // Bài khóa (一) trong sách không có câu dẫn nhập
  intro: s(["", "", ""]),
  turns: [
    turn(MIKE, [
      [
        "我有点儿饿了，想吃点儿什么。你呢？",
        "Wǒ yǒudiǎnr è le, xiǎng chī diǎnr shénme. Nǐ ne?",
        "Mình hơi đói rồi, muốn ăn chút gì đó. Còn bạn?",
      ],
    ]),
    turn(MARY, [
      [
        "我也又饿又渴。咱们去饭馆儿吧。",
        "Wǒ yě yòu è yòu kě. Zánmen qù fànguǎnr ba.",
        "Mình cũng vừa đói vừa khát. Chúng ta đi nhà hàng đi.",
      ],
    ]),
    // （在饭馆儿）Zài fànguǎnr — Trong nhà hàng
    turn(MIKE, [
      [
        "你想吃点儿什么？",
        "Nǐ xiǎng chī diǎnr shénme?",
        "Bạn muốn ăn gì?",
      ],
    ]),
    turn(MARY, [
      [
        "你点吧，什么都可以。",
        "Nǐ diǎn ba, shénme dōu kěyǐ.",
        "Bạn gọi đi, gì cũng được.",
      ],
    ]),
    turn(MIKE, [
      [
        "那就什么好吃吃什么。",
        "Nà jiù shénme hǎochī chī shénme.",
        "Vậy thì món nào ngon ăn món đó.",
      ],
    ]),
    turn(WAITER, [
      [
        "你们两位要点儿什么？",
        "Nǐmen liǎng wèi yào diǎnr shénme?",
        "Hai vị muốn gọi món gì ạ?",
      ],
    ]),
    turn(MIKE, [
      [
        "服务员，你们这儿有什么好吃的菜？",
        "Fúwùyuán, nǐmen zhèr yǒu shénme hǎochī de cài?",
        "Phục vụ ơi, chỗ các bạn có món gì ngon?",
      ],
    ]),
    turn(WAITER, [
      [
        "我们这儿什么菜都好吃啊。",
        "Wǒmen zhèr shénme cài dōu hǎochī a.",
        "Chỗ chúng tôi món nào cũng ngon ạ.",
      ],
    ]),
    turn(MIKE, [
      [
        "是吗？那把你们这儿最好吃的菜给我们来两个。",
        "Shì ma? Nà bǎ nǐmen zhèr zuì hǎochī de cài gěi wǒmen lái liǎng ge.",
        "Vậy à? Thế thì mang cho chúng tôi hai món ngon nhất của chỗ các bạn.",
      ],
    ]),
    turn(WAITER, [
      [
        "这儿的辣子鸡丁和糖醋鱼都不错。",
        "Zhèr de làzi jīdīng hé tángcù yú dōu búcuò.",
        "Gà xào ớt thái hạt lựu (辣子鸡丁) và cá sốt chua ngọt (糖醋鱼) ở đây đều khá ngon.",
      ],
    ]),
    turn(MIKE, [
      [
        "那就一样来一个吧。",
        "Nà jiù yí yàng lái yí ge ba.",
        "Vậy mỗi món lấy một phần nhé.",
      ],
      [
        "我们喝点儿什么呢？",
        "Wǒmen hē diǎnr shénme ne?",
        "Chúng ta uống gì đây?",
      ],
    ]),
    turn(MARY, [
      [
        "随便。你说喝什么就喝什么吧。",
        "Suíbiàn. Nǐ shuō hē shénme jiù hē shénme ba.",
        "Tùy bạn. Bạn bảo uống gì thì uống nấy.",
      ],
    ]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）你是哪儿冷去哪儿啊",
    "(Èr) Nǐ shì nǎr lěng qù nǎr a",
    "(2) Bạn đúng là chỗ nào lạnh thì đi chỗ đó nhỉ",
  ]),
  // Bài khóa (二) trong sách không có câu dẫn nhập
  intro: s(["", "", ""]),
  turns: [
    turn(TANAKA, [
      [
        "时间过得真快，下周考完试就要放寒假了。",
        "Shíjiān guò de zhēn kuài, xiàzhōu kǎowán shì jiù yào fàng hánjià le.",
        "Thời gian trôi nhanh thật, tuần sau thi xong là sắp nghỉ đông rồi.",
      ],
    ]),
    turn(MIKE, [
      [
        "是啊。寒假你有什么打算吗？",
        "Shì a. Hánjià nǐ yǒu shénme dǎsuàn ma?",
        "Ừ. Kỳ nghỉ đông bạn có dự định gì không?",
      ],
    ]),
    turn(TANAKA, [
      [
        "学校要组织留学生去外地旅行，谁都可以报名，你报名吗？",
        "Xuéxiào yào zǔzhī liúxuéshēng qù wàidì lǚxíng, shéi dōu kěyǐ bàomíng, nǐ bàomíng ma?",
        "Trường sẽ tổ chức cho lưu học sinh đi du lịch ở tỉnh khác, ai cũng có thể đăng ký, bạn có đăng ký không?",
      ],
    ]),
    turn(MIKE, [
      [
        "我听谁说过这件事儿。",
        "Wǒ tīng shéi shuōguo zhè jiàn shìr.",
        "Mình nghe ai đó nói về chuyện này rồi.",
      ],
      [
        "不过我想自己去旅行。",
        "Búguò wǒ xiǎng zìjǐ qù lǚxíng.",
        "Nhưng mình muốn tự đi du lịch.",
      ],
    ]),
    turn(TANAKA, [["去哪儿？", "Qù nǎr?", "Đi đâu?"]]),
    turn(MIKE, [
      [
        "哪儿好玩儿就去哪儿。",
        "Nǎr hǎowánr jiù qù nǎr.",
        "Chỗ nào vui thì đi chỗ đó.",
      ],
      [
        "我想去哈尔滨。",
        "Wǒ xiǎng qù Hā'ěrbīn.",
        "Mình muốn đi Cáp Nhĩ Tân.",
      ],
    ]),
    turn(TANAKA, [
      [
        "哈尔滨？你是哪儿冷去哪儿啊。",
        "Hā'ěrbīn? Nǐ shì nǎr lěng qù nǎr a.",
        "Cáp Nhĩ Tân á? Bạn đúng là chỗ nào lạnh thì đi chỗ đó.",
      ],
      [
        "现在那儿白天已经零下二十多度了。",
        "Xiànzài nàr báitiān yǐjīng língxià èrshí duō dù le.",
        "Bây giờ ban ngày ở đó đã âm hơn hai mươi độ rồi.",
      ],
    ]),
    turn(MIKE, [
      [
        "听说哈尔滨的冰灯冰雕很好看，我想去看看。",
        "Tīngshuō Hā'ěrbīn de bīngdēng bīngdiāo hěn hǎokàn, wǒ xiǎng qù kànkan.",
        "Nghe nói đèn băng và điêu khắc băng ở Cáp Nhĩ Tân rất đẹp, mình muốn đi xem.",
      ],
    ]),
    turn(TANAKA, [
      [
        "你想怎么去？",
        "Nǐ xiǎng zěnme qù?",
        "Bạn định đi bằng cách nào?",
      ],
    ]),
    turn(MIKE, [
      [
        "除了骑自行车以外，怎么去都行。",
        "Chúle qí zìxíngchē yǐwài, zěnme qù dōu xíng.",
        "Ngoài đi xe đạp ra thì đi kiểu nào cũng được.",
      ],
    ]),
    turn(TANAKA, [
      [
        "你又开玩笑。",
        "Nǐ yòu kāi wánxiào.",
        "Bạn lại đùa rồi.",
      ],
    ]),
    turn(MIKE, [
      [
        "要是买不到火车票就坐飞机去。",
        "Yàoshi mǎi bu dào huǒchē piào jiù zuò fēijī qù.",
        "Nếu không mua được vé tàu thì đi máy bay.",
      ],
      [
        "你的计划呢？",
        "Nǐ de jìhuà ne?",
        "Còn kế hoạch của bạn thì sao?",
      ],
    ]),
    turn(TANAKA, [
      [
        "我打算先去西安看看碑林和兵马俑，再到重庆，从重庆坐船游览长江三峡，然后去云南、桂林，最后去苏州和杭州。",
        "Wǒ dǎsuàn xiān qù Xī'ān kànkan Bēilín hé Bīngmǎyǒng, zài dào Chóngqìng, cóng Chóngqìng zuò chuán yóulǎn Chángjiāng Sānxiá, ránhòu qù Yúnnán, Guìlín, zuìhòu qù Sūzhōu hé Hángzhōu.",
        "Mình định trước tiên đi Tây An xem Bi Lâm (Rừng bia) và Binh mã dũng, rồi đến Trùng Khánh, từ Trùng Khánh đi thuyền ngắm Tam Hiệp sông Trường Giang, sau đó đi Vân Nam, Quế Lâm, cuối cùng đi Tô Châu và Hàng Châu.",
      ],
    ]),
    turn(MIKE, [
      [
        "田芳说，苏州、杭州很美。",
        "Tián Fāng shuō, Sūzhōu, Hángzhōu hěn měi.",
        "Điền Phương nói Tô Châu, Hàng Châu rất đẹp.",
      ],
    ]),
    turn(TANAKA, [
      [
        "“上有天堂，下有苏杭”嘛。",
        "“Shàng yǒu tiāntáng, xià yǒu Sū-Háng” ma.",
        "“Trên có thiên đường, dưới có Tô Hàng” mà.",
      ],
      [
        "另外，桂林也不错，“桂林山水甲天下”，风景像画儿一样，美极了。",
        "Lìngwài, Guìlín yě búcuò, “Guìlín shānshuǐ jiǎ tiānxià”, fēngjǐng xiàng huàr yíyàng, měi jí le.",
        "Ngoài ra Quế Lâm cũng không tệ, “Sơn thủy Quế Lâm đẹp nhất thiên hạ”, phong cảnh đẹp như tranh vẽ, đẹp vô cùng.",
      ],
      [
        "你去过桂林吗？",
        "Nǐ qùguo Guìlín ma?",
        "Bạn đã đến Quế Lâm chưa?",
      ],
    ]),
    turn(MIKE, [
      [
        "没有。",
        "Méiyǒu.",
        "Chưa.",
      ],
      [
        "我对云南少数民族的风俗很感兴趣。",
        "Wǒ duì Yúnnán shǎoshù mínzú de fēngsú hěn gǎn xìngqù.",
        "Mình rất hứng thú với phong tục của các dân tộc thiểu số ở Vân Nam.",
      ],
      [
        "要是有机会一定去看看。",
        "Yàoshi yǒu jīhuì yídìng qù kànkan.",
        "Nếu có cơ hội nhất định sẽ đi xem.",
      ],
      [
        "你的旅行路线很好，不过要花多少钱啊？",
        "Nǐ de lǚxíng lùxiàn hěn hǎo, búguò yào huā duōshao qián a?",
        "Lộ trình du lịch của bạn rất hay, có điều phải tốn bao nhiêu tiền vậy?",
      ],
    ]),
    turn(TANAKA, [
      [
        "我喜欢旅行，只要玩儿得开心，多花点儿钱也值得。",
        "Wǒ xǐhuan lǚxíng, zhǐyào wánr de kāixīn, duō huā diǎnr qián yě zhídé.",
        "Mình thích du lịch, chỉ cần chơi vui thì tốn thêm chút tiền cũng đáng.",
      ],
      [
        "另外最重要的是还可以一边旅行一边练习说汉语，多有意义啊！",
        "Lìngwài zuì zhòngyào de shì hái kěyǐ yìbiān lǚxíng yìbiān liànxí shuō Hànyǔ, duō yǒu yìyì a!",
        "Ngoài ra, điều quan trọng nhất là còn có thể vừa du lịch vừa luyện nói tiếng Hán, thật có ý nghĩa biết bao!",
      ],
    ]),
    turn(MIKE, [
      [
        "你说得对。",
        "Nǐ shuō de duì.",
        "Bạn nói đúng.",
      ],
    ]),
  ],
};
