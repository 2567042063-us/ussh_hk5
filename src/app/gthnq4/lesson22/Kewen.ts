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

const HELEN = { zh: "海伦", vi: "Helen" };
const WANG = { zh: "王老师", vi: "Thầy Vương" };
const PAUL = { zh: "保罗", vi: "Paul" };

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）我想起来了",
    "(Yī) Wǒ xiǎng qǐlai le",
    "(1) Mình nhớ ra rồi",
  ]),
  intro: s([
    "（一天，王老师突然接到一个电话，原来是他三年前的学生打来的……）",
    "(Yì tiān, Wáng lǎoshī tūrán jiēdào yí ge diànhuà, yuánlái shì tā sān nián qián de xuésheng dǎ lái de……)",
    "(Một hôm, thầy Vương bỗng nhận được một cuộc điện thoại, hóa ra là học trò cũ của thầy ba năm trước gọi đến...)",
  ]),
  turns: [
    turn(HELEN, [
      [
        "喂，是王老师吗？",
        "Wèi, shì Wáng lǎoshī ma?",
        "A lô, có phải thầy Vương không ạ?",
      ],
    ]),
    turn(WANG, [
      [
        "是。你是……",
        "Shì. Nǐ shì……",
        "Vâng. Em là...",
      ],
    ]),
    turn(HELEN, [
      [
        "老师，您听得出来我是谁吗？",
        "Lǎoshī, nín tīng de chūlái wǒ shì shéi ma?",
        "Thầy ơi, thầy có nghe ra em là ai không ạ?",
      ],
    ]),
    turn(WANG, [
      [
        "你是……对不起，声音有点儿熟，但一下子想不起来是谁了。",
        "Nǐ shì…… duìbuqǐ, shēngyīn yǒudiǎnr shú, dàn yíxiàzi xiǎng bu qǐlái shì shéi le.",
        "Em là... xin lỗi, giọng nghe hơi quen, nhưng nhất thời thầy không nhớ ra là ai.",
      ],
    ]),
    turn(HELEN, [
      [
        "我是您三年前的学生，您还参加过我的婚礼呢。",
        "Wǒ shì nín sān nián qián de xuésheng, nín hái cānjiāguo wǒ de hūnlǐ ne.",
        "Em là học trò của thầy ba năm trước, thầy còn từng dự đám cưới của em đấy ạ.",
      ],
    ]),
    turn(WANG, [
      [
        "啊，我想起来了，海伦！你现在在哪儿？",
        "À, wǒ xiǎng qǐlai le, Hǎilún! Nǐ xiànzài zài nǎr?",
        "À, thầy nhớ ra rồi, Helen! Bây giờ em đang ở đâu?",
      ],
    ]),
    turn(HELEN, [
      [
        "我就在北京。",
        "Wǒ jiù zài Běijīng.",
        "Em đang ở ngay Bắc Kinh ạ.",
      ],
    ]),
    turn(WANG, [
      [
        "你是怎么知道这个电话号码的？",
        "Nǐ shì zěnme zhīdào zhège diànhuà hàomǎ de?",
        "Sao em biết số điện thoại này vậy?",
      ],
    ]),
    turn(HELEN, [
      [
        "是罗兰告诉我的。",
        "Shì Luólán gàosu wǒ de.",
        "Là Roland cho em biết ạ.",
      ],
    ]),
    turn(WANG, [
      [
        "是吗？你是来旅行的吗？",
        "Shì ma? Nǐ shì lái lǚxíng de ma?",
        "Vậy à? Em đến du lịch phải không?",
      ],
    ]),
    turn(HELEN, [
      [
        "不是。我是应国际广播电台的邀请来北京工作的。",
        "Bú shì. Wǒ shì yìng Guójì Guǎngbō Diàntái de yāoqǐng lái Běijīng gōngzuò de.",
        "Không ạ. Em đến Bắc Kinh làm việc theo lời mời của Đài Phát thanh Quốc tế.",
      ],
    ]),
    turn(WANG, [
      [
        "要待多长时间？",
        "Yào dāi duō cháng shíjiān?",
        "Phải ở lại bao lâu?",
      ],
    ]),
    turn(HELEN, [
      [
        "我跟他们签了两年的合同。",
        "Wǒ gēn tāmen qiān le liǎng nián de hétong.",
        "Em ký hợp đồng hai năm với họ ạ.",
      ],
    ]),
    turn(WANG, [
      [
        "保罗呢？",
        "Bǎoluó ne?",
        "Còn Paul thì sao?",
      ],
    ]),
    turn(HELEN, [
      [
        "保罗也来了。他在北京的一家中外合资公司工作。",
        "Bǎoluó yě lái le. Tā zài Běijīng de yì jiā zhōng-wài hézī gōngsī gōngzuò.",
        "Paul cũng đến rồi ạ. Anh ấy làm việc ở một công ty liên doanh Trung - nước ngoài tại Bắc Kinh.",
      ],
      [
        "老师，我们想请您来我家做客。",
        "Lǎoshī, wǒmen xiǎng qǐng nín lái wǒ jiā zuòkè.",
        "Thầy ơi, bọn em muốn mời thầy đến nhà em chơi.",
      ],
    ]),
    turn(WANG, [["好啊。", "Hǎo a.", "Được chứ."]]),
    turn(HELEN, [
      [
        "不知道您星期六下午有没有空儿？",
        "Bù zhīdào nín Xīngqīliù xiàwǔ yǒu méiyǒu kòngr?",
        "Không biết chiều thứ Bảy thầy có rảnh không ạ?",
      ],
    ]),
    turn(WANG, [
      [
        "这个星期六下午可以。",
        "Zhège Xīngqīliù xiàwǔ kěyǐ.",
        "Chiều thứ Bảy này thì được.",
      ],
    ]),
    turn(HELEN, [
      [
        "那我让保罗开车去接您。",
        "Nà wǒ ràng Bǎoluó kāi chē qù jiē nín.",
        "Vậy em bảo Paul lái xe đến đón thầy.",
      ],
      [
        "您还住在原来的地方吗？",
        "Nín hái zhù zài yuánlái de dìfang ma?",
        "Thầy vẫn ở chỗ cũ chứ ạ?",
      ],
    ]),
    turn(WANG, [
      [
        "不，我早就搬家了，搬到学校附近一个新建的住宅小区了。",
        "Bù, wǒ zǎo jiù bānjiā le, bāndào xuéxiào fùjìn yí ge xīn jiàn de zhùzhái xiǎoqū le.",
        "Không, thầy chuyển nhà từ lâu rồi, chuyển đến một khu dân cư mới xây gần trường.",
      ],
      [
        "我告诉你，你把我的地址记下来。",
        "Wǒ gàosu nǐ, nǐ bǎ wǒ de dìzhǐ jì xiàlai.",
        "Thầy nói cho em, em ghi địa chỉ của thầy lại nhé.",
      ],
      [
        "保罗来的时候，给我来个电话，我去门口接他。",
        "Bǎoluó lái de shíhou, gěi wǒ lái ge diànhuà, wǒ qù ménkǒu jiē tā.",
        "Lúc Paul đến, gọi cho thầy một cuộc, thầy ra cổng đón cậu ấy.",
      ],
    ]),
    turn(HELEN, [["好的。", "Hǎo de.", "Vâng ạ."]]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）我们还想学下去",
    "(Èr) Wǒmen hái xiǎng xué xiàqu",
    "(2) Chúng em còn muốn học tiếp",
  ]),
  intro: s([
    "（在海伦家）",
    "(Zài Hǎilún jiā)",
    "(Ở nhà Helen)",
  ]),
  turns: [
    turn(HELEN, [
      [
        "老师，您喝点儿什么？茶还是咖啡？",
        "Lǎoshī, nín hē diǎnr shénme? Chá háishi kāfēi?",
        "Thầy uống gì ạ? Trà hay cà phê?",
      ],
    ]),
    turn(WANG, [
      [
        "我茶和咖啡都喝不了，一喝晚上就睡不着觉。",
        "Wǒ chá hé kāfēi dōu hē bu liǎo, yì hē wǎnshang jiù shuì bu zháo jiào.",
        "Thầy trà và cà phê đều không uống được, hễ uống là buổi tối ngủ không được.",
      ],
      [
        "就喝点儿水吧。",
        "Jiù hē diǎnr shuǐ ba.",
        "Cứ uống chút nước thôi.",
      ],
      [
        "你们这儿真不错！",
        "Nǐmen zhèr zhēn búcuò!",
        "Chỗ các em đây thật không tệ!",
      ],
    ]),
    turn(HELEN, [
      [
        "这是保罗的公司给我们租的房子。",
        "Zhè shì Bǎoluó de gōngsī gěi wǒmen zū de fángzi.",
        "Đây là nhà công ty của Paul thuê cho bọn em.",
      ],
      [
        "要是让我们自己花钱可租不起。",
        "Yàoshi ràng wǒmen zìjǐ huā qián kě zū bu qǐ.",
        "Nếu bắt bọn em tự bỏ tiền ra thì không thuê nổi đâu ạ.",
      ],
    ]),
    turn(WANG, [
      [
        "保罗，你们公司的业务是什么？",
        "Bǎoluó, nǐmen gōngsī de yèwù shì shénme?",
        "Paul, nghiệp vụ của công ty các em là gì?",
      ],
    ]),
    turn(PAUL, [
      [
        "我们公司是搞中外文化交流的。",
        "Wǒmen gōngsī shì gǎo zhōng-wài wénhuà jiāoliú de.",
        "Công ty bọn em làm về giao lưu văn hóa Trung - nước ngoài.",
      ],
      [
        "公司成立不久，业务也刚开展起来。",
        "Gōngsī chénglì bù jiǔ, yèwù yě gāng kāizhǎn qǐlai.",
        "Công ty thành lập chưa lâu, hoạt động cũng vừa mới triển khai.",
      ],
    ]),
    turn(HELEN, [
      [
        "老师，我和保罗的工作都需要用汉语，所以打算继续学下去。",
        "Lǎoshī, wǒ hé Bǎoluó de gōngzuò dōu xūyào yòng Hànyǔ, suǒyǐ dǎsuàn jìxù xué xiàqu.",
        "Thầy ơi, công việc của em và Paul đều cần dùng tiếng Hán, nên bọn em định học tiếp.",
      ],
      [
        "我们想利用在北京工作的机会把汉语学好。",
        "Wǒmen xiǎng lìyòng zài Běijīng gōngzuò de jīhuì bǎ Hànyǔ xuéhǎo.",
        "Bọn em muốn tận dụng cơ hội làm việc ở Bắc Kinh để học tốt tiếng Hán.",
      ],
    ]),
    turn(WANG, [
      [
        "你们俩原来都学得不错，有一定的基础，坚持学下去的话，一定能学好。",
        "Nǐmen liǎ yuánlái dōu xué de búcuò, yǒu yídìng de jīchǔ, jiānchí xué xiàqu de huà, yídìng néng xuéhǎo.",
        "Hai em trước đây đều học khá tốt, có nền tảng nhất định, nếu kiên trì học tiếp thì chắc chắn sẽ học tốt.",
      ],
    ]),
    turn(HELEN, [
      [
        "时间过得真快！",
        "Shíjiān guò de zhēn kuài!",
        "Thời gian trôi nhanh thật!",
      ],
      [
        "离开中国都三年多了。",
        "Líkāi Zhōngguó dōu sān nián duō le.",
        "Rời Trung Quốc đã hơn ba năm rồi.",
      ],
      [
        "刚回国的时候，还常听听录音，读读课文。",
        "Gāng huí guó de shíhou, hái cháng tīngting lùyīn, dúdu kèwén.",
        "Lúc mới về nước, em còn thường nghe ghi âm, đọc bài khóa.",
      ],
      [
        "后来因为忙，也没坚持下来。",
        "Hòulái yīnwèi máng, yě méi jiānchí xiàlai.",
        "Sau đó vì bận nên cũng không kiên trì được.",
      ],
      [
        "很长时间不说，汉语差不多都忘光了，要用的时候，好多词都想不起来了。",
        "Hěn cháng shíjiān bù shuō, Hànyǔ chàbuduō dōu wàngguāng le, yào yòng de shíhou, hǎo duō cí dōu xiǎng bu qǐlái le.",
        "Lâu ngày không nói, tiếng Hán gần như quên sạch, đến lúc cần dùng thì nhiều từ không nhớ ra nữa.",
      ],
    ]),
    turn(WANG, [
      [
        "是。学外语，只有坚持下去，多听、多说、多练才能学好。",
        "Shì. Xué wàiyǔ, zhǐyǒu jiānchí xiàqu, duō tīng, duō shuō, duō liàn cái néng xuéhǎo.",
        "Đúng vậy. Học ngoại ngữ, chỉ có kiên trì học tiếp, nghe nhiều, nói nhiều, luyện nhiều mới học tốt được.",
      ],
    ]),
    turn(HELEN, [
      [
        "我们还想请老师业余教我们，不知道老师能不能抽出时间来。",
        "Wǒmen hái xiǎng qǐng lǎoshī yèyú jiāo wǒmen, bù zhīdào lǎoshī néng bu néng chōu chū shíjiān lái.",
        "Bọn em còn muốn nhờ thầy dạy bọn em ngoài giờ, không biết thầy có thể dành ra thời gian không ạ.",
      ],
    ]),
    turn(WANG, [
      [
        "我工作比较忙，抽不出时间来。",
        "Wǒ gōngzuò bǐjiào máng, chōu bu chū shíjiān lái.",
        "Công việc của thầy khá bận, không dành ra được thời gian.",
      ],
      [
        "你们打算怎么学？",
        "Nǐmen dǎsuàn zěnme xué?",
        "Các em định học thế nào?",
      ],
    ]),
    turn(HELEN, [
      [
        "白天我们都没有时间，只有晚上才抽得出时间。",
        "Báitiān wǒmen dōu méiyǒu shíjiān, zhǐyǒu wǎnshang cái chōu de chū shíjiān.",
        "Ban ngày bọn em đều không có thời gian, chỉ có buổi tối mới dành ra được.",
      ],
      [
        "要是老师同意的话，我们想到老师家里去上课。",
        "Yàoshi lǎoshī tóngyì de huà, wǒmen xiǎng dào lǎoshī jiā li qù shàngkè.",
        "Nếu thầy đồng ý, bọn em muốn đến nhà thầy để học.",
      ],
    ]),
  ],
};
