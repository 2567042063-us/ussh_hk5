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

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）吉利的数字",
    "(Yī) Jílì de shùzì",
    "(1) Những con số may mắn",
  ]),
  intro: s([
    "（这是联欢会上麦克和爱德华说的小相声）",
    "(Zhè shì liánhuānhuì shang Màikè hé Àidéhuá shuō de xiǎo xiàngsheng)",
    "(Đây là tiểu phẩm tấu hài do Mike và Edward biểu diễn trong buổi liên hoan)",
  ]),
  turns: [
    turn(MIKE, [
      [
        "你知道中国人喜欢什么数字吗？",
        "Nǐ zhīdào Zhōngguórén xǐhuan shénme shùzì ma?",
        "Bạn có biết người Trung Quốc thích con số nào không?",
      ],
    ]),
    turn(EDWARD, [["不知道。", "Bù zhīdào.", "Không biết."]]),
    turn(MIKE, [
      [
        "你怎么连这么简单的问题也不知道？",
        "Nǐ zěnme lián zhème jiǎndān de wèntí yě bù zhīdào?",
        "Sao đến câu hỏi đơn giản thế này mà bạn cũng không biết?",
      ],
      [
        "不过，不知道也好。",
        "Búguò, bù zhīdào yě hǎo.",
        "Có điều, không biết cũng tốt.",
      ],
    ]),
    turn(EDWARD, [["什么话！", "Shénme huà!", "Nói gì vậy!"]]),
    turn(MIKE, [
      [
        "以后你什么问题不知道就来问我好了。",
        "Yǐhòu nǐ shénme wèntí bù zhīdào jiù lái wèn wǒ hǎo le.",
        "Sau này bạn có vấn đề gì không biết thì cứ đến hỏi mình là được.",
      ],
    ]),
    turn(EDWARD, [["你知道？", "Nǐ zhīdào?", "Bạn biết sao?"]]),
    turn(MIKE, [
      ["知道。", "Zhīdào.", "Biết."],
      [
        "世界上的事我知道一半儿，中国的事我没有不知道的。",
        "Shìjiè shang de shì wǒ zhīdào yíbànr, Zhōngguó de shì wǒ méiyǒu bù zhīdào de.",
        "Chuyện trên thế giới mình biết một nửa, chuyện Trung Quốc thì không có gì mình không biết.",
      ],
    ]),
    turn(EDWARD, [["是吗？", "Shì ma?", "Vậy à?"]]),
    turn(MIKE, [
      [
        "你没听见大家都叫我什么吗？",
        "Nǐ méi tīngjiàn dàjiā dōu jiào wǒ shénme ma?",
        "Bạn không nghe mọi người gọi mình là gì sao?",
      ],
    ]),
    turn(EDWARD, [["叫你什么？", "Jiào nǐ shénme?", "Gọi bạn là gì?"]]),
    turn(MIKE, [
      [
        "“中国通”。",
        "“Zhōngguótōng”.",
        "“Trung Quốc thông” (người am hiểu Trung Quốc).",
      ],
    ]),
    turn(EDWARD, [
      [
        "你才学了三个半月的汉语，怎么就成“中国通”了？",
        "Nǐ cái xué le sān ge bàn yuè de Hànyǔ, zěnme jiù chéng “Zhōngguótōng” le?",
        "Bạn mới học tiếng Hán ba tháng rưỡi, sao đã thành “Trung Quốc thông” rồi?",
      ],
    ]),
    turn(MIKE, [
      [
        "这不是说相声吗？你怎么连这也不懂？",
        "Zhè bú shì shuō xiàngsheng ma? Nǐ zěnme lián zhè yě bù dǒng?",
        "Đây chẳng phải đang diễn tấu hài sao? Sao bạn đến cái này cũng không hiểu?",
      ],
    ]),
    turn(EDWARD, [
      ["谁说我不懂？", "Shéi shuō wǒ bù dǒng?", "Ai bảo mình không hiểu?"],
      [
        "相声是笑的艺术。",
        "Xiàngsheng shì xiào de yìshù.",
        "Tấu hài là nghệ thuật của tiếng cười.",
      ],
      [
        "说相声就是要大家笑，“笑一笑，十年少”嘛。",
        "Shuō xiàngsheng jiù shì yào dàjiā xiào, “xiào yi xiào, shí nián shào” ma.",
        "Diễn tấu hài là để mọi người cười, “cười một cái, trẻ ra mười năm” mà..",
      ],
    ]),
    turn(MIKE, [
      ["对呀。", "Duì ya.", "Đúng rồi."],
      [
        "谁听了我们的相声，谁就会笑起来，谁就会变年轻，今年二十，明年十岁。",
        "Shéi tīng le wǒmen de xiàngsheng, shéi jiù huì xiào qǐlai, shéi jiù huì biàn niánqīng, jīnnián èrshí, míngnián shí suì.",
        "Ai nghe tấu hài của chúng ta sẽ bật cười, người đó sẽ trẻ ra, năm nay hai mươi, sang năm mười tuổi.",
      ],
    ]),
    turn(EDWARD, [["什么？", "Shénme?", "Cái gì?"]]),
    turn(MIKE, [
      [
        "你不是说“笑一笑，十年少”吗？",
        "Nǐ bú shì shuō “xiào yi xiào, shí nián shào” ma?",
        "Chẳng phải bạn nói “cười một cái, trẻ ra mười năm” sao?",
      ],
    ]),
    turn(EDWARD, [
      ["别开玩笑了。", "Bié kāi wánxiào le.", "Đừng đùa nữa."],
      [
        "你还是说说中国人喜欢什么数字吧。",
        "Nǐ háishi shuōshuo Zhōngguórén xǐhuan shénme shùzì ba.",
        "Bạn vẫn nên nói xem người Trung Quốc thích con số nào đi.",
      ],
    ]),
    turn(MIKE, [
      [
        "我告诉你，你可别告诉别人。",
        "Wǒ gàosu nǐ, nǐ kě bié gàosu biérén.",
        "Mình nói cho bạn, bạn tuyệt đối đừng nói với người khác.",
      ],
      [
        "这是我的伟大发现，我正准备去申请专利呢。",
        "Zhè shì wǒ de wěidà fāxiàn, wǒ zhèng zhǔnbèi qù shēnqǐng zhuānlì ne.",
        "Đây là phát hiện vĩ đại của mình, mình đang chuẩn bị đi đăng ký bằng sáng chế đấy.",
      ],
    ]),
    turn(EDWARD, [
      [
        "你快说吧，我不会告诉别人的。",
        "Nǐ kuài shuō ba, wǒ bú huì gàosu biérén de.",
        "Bạn nói nhanh đi, mình sẽ không nói với người khác đâu.",
      ],
    ]),
    turn(MIKE, [
      [
        "中国人最喜欢的数字是“八”。",
        "Zhōngguórén zuì xǐhuan de shùzì shì “bā”.",
        "Con số người Trung Quốc thích nhất là “tám”.",
      ],
    ]),
    turn(EDWARD, [
      [
        "八？为什么喜欢“八”？",
        "Bā? Wèi shénme xǐhuan “bā”?",
        "Tám? Vì sao lại thích “tám”?",
      ],
    ]),
    turn(MIKE, [
      [
        "中国人认为这个数字最吉利。",
        "Zhōngguórén rènwéi zhège shùzì zuì jílì.",
        "Người Trung Quốc cho rằng con số này là may mắn nhất.",
      ],
    ]),
    turn(EDWARD, [
      ["“八”怎么吉利呢？", "“Bā” zěnme jílì ne?", "“Tám” may mắn ở chỗ nào?"],
    ]),
    turn(MIKE, [
      [
        "你听！我说“八、八、八”……你能听出什么音来吗？",
        "Nǐ tīng! Wǒ shuō “bā, bā, bā”…… nǐ néng tīng chū shénme yīn lái ma?",
        "Bạn nghe này! Mình nói “bā, bā, bā”... bạn nghe ra âm gì không?",
      ],
    ]),
    turn(EDWARD, [
      ["“八、八、八”呀！", "“Bā, bā, bā” ya!", "Thì “bā, bā, bā” chứ gì!"],
    ]),
    turn(MIKE, [
      [
        "你真笨啊！连这都听不出来。",
        "Nǐ zhēn bèn a! Lián zhè dōu tīng bu chūlái.",
        "Bạn ngốc thật! Đến cái này cũng nghe không ra.",
      ],
      [
        "“八”的谐音不是“发”吗？",
        "“Bā” de xiéyīn bú shì “fā” ma?",
        "Âm đồng âm của “八” chẳng phải là “发” sao?",
      ],
      [
        "“八、八、八”就是“发、发、发”呀。",
        "“Bā, bā, bā” jiù shì “fā, fā, fā” ya.",
        "“Bā, bā, bā” chính là “fā, fā, fā” đấy.",
      ],
    ]),
    turn(EDWARD, [
      [
        "我怎么听不出来呢？",
        "Wǒ zěnme tīng bu chūlái ne?",
        "Sao mình nghe không ra nhỉ?",
      ],
    ]),
    turn(MIKE, [
      [
        "你的汉语水平太低。",
        "Nǐ de Hànyǔ shuǐpíng tài dī.",
        "Trình độ tiếng Hán của bạn thấp quá.",
      ],
      [
        "汉语的“发”是什么意思你知道不？",
        "Hànyǔ de “fā” shì shénme yìsi nǐ zhīdao bù?",
        "Chữ “发” trong tiếng Hán nghĩa là gì bạn có biết không?",
      ],
    ]),
    turn(EDWARD, [["不知道。", "Bù zhīdào.", "Không biết."]]),
    turn(MIKE, [
      [
        "“发”就是“发财”。",
        "“Fā” jiù shì “fācái”.",
        "“Fā” chính là “fācái” (phát tài).",
      ],
      [
        "现在谁不想发财呀？",
        "Xiànzài shéi bù xiǎng fācái ya?",
        "Bây giờ ai mà không muốn phát tài chứ?",
      ],
      [
        "发了财就可以买房子，买汽车，买巧克力，买土豆儿……想买什么就买什么。",
        "Fā le cái jiù kěyǐ mǎi fángzi, mǎi qìchē, mǎi qiǎokèlì, mǎi tǔdòur…… xiǎng mǎi shénme jiù mǎi shénme.",
        "Phát tài rồi thì có thể mua nhà, mua xe, mua sô-cô-la, mua khoai tây... muốn mua gì thì mua nấy.",
      ],
    ]),
    turn(EDWARD, [
      ["你胡说什么呀！", "Nǐ húshuō shénme ya!", "Bạn nói nhảm cái gì vậy!"],
    ]),
    turn(MIKE, [
      [
        "只要有钱就能买好多好东西。",
        "Zhǐyào yǒu qián jiù néng mǎi hǎo duō hǎo dōngxi.",
        "Chỉ cần có tiền là có thể mua được rất nhiều thứ tốt.",
      ],
    ]),
    turn(EDWARD, [
      ["我想起来了。", "Wǒ xiǎng qǐlai le.", "Mình nhớ ra rồi."],
      [
        "我学过，中国人喜欢“518”这个数，也喜欢“五月十八号”这一天，因为“518”的谐音是“我要发”。",
        "Wǒ xuéguo, Zhōngguórén xǐhuan “wǔ yāo bā” zhège shù, yě xǐhuan “wǔ yuè shíbā hào” zhè yì tiān, yīnwèi “wǔ yāo bā” de xiéyīn shì “wǒ yào fā”.",
        "Mình từng học rồi, người Trung Quốc thích con số “518”, cũng thích ngày “18 tháng 5”, vì âm đồng âm của “518” là “我要发” (tôi muốn phát tài).",
      ],
    ]),
    turn(MIKE, [
      [
        "对！对！怎么？你也知道啊！",
        "Duì! Duì! Zěnme? Nǐ yě zhīdào a!",
        "Đúng! Đúng! Sao? Bạn cũng biết à!",
      ],
    ]),
    turn(EDWARD, [
      [
        "是啊，我还知道中国人也喜欢“六”和“九”。",
        "Shì a, wǒ hái zhīdào Zhōngguórén yě xǐhuan “liù” hé “jiǔ”.",
        "Ừ, mình còn biết người Trung Quốc cũng thích “sáu” và “chín”.",
      ],
    ]),
    turn(MIKE, [["为什么？", "Wèi shénme?", "Tại sao?"]]),
    turn(EDWARD, [
      [
        "因为……哎，你不是“中国通”吗？怎么又问起我来了？",
        "Yīnwèi…… āi, nǐ bú shì “Zhōngguótōng” ma? Zěnme yòu wènqǐ wǒ lái le?",
        "Bởi vì... này, bạn chẳng phải là “Trung Quốc thông” sao? Sao lại hỏi ngược mình rồi?",
      ],
    ]),
    turn(MIKE, [
      [
        "我问你，你告诉我，我懂了不就“通”了吗？",
        "Wǒ wèn nǐ, nǐ gàosu wǒ, wǒ dǒng le bú jiù “tōng” le ma?",
        "Mình hỏi bạn, bạn nói cho mình, mình hiểu rồi thì chẳng phải là “thông” rồi sao?",
      ],
    ]),
    turn(EDWARD, [
      [
        "“九”与“长久”的“久”谐音。",
        "“Jiǔ” yǔ “chángjiǔ” de “jiǔ” xiéyīn.",
        "“Jiǔ” (chín) đồng âm với chữ “jiǔ” (久) trong “chángjiǔ” (lâu dài).",
      ],
      [
        "谁不希望友谊长久，爱情长久，活得长久啊？",
        "Shéi bù xīwàng yǒuyì chángjiǔ, àiqíng chángjiǔ, huó de chángjiǔ a?",
        "Ai mà không mong tình bạn lâu dài, tình yêu lâu dài, sống lâu chứ?",
      ],
      [
        "中国人还常说“六六大顺”。",
        "Zhōngguórén hái cháng shuō “liù liù dà shùn”.",
        "Người Trung Quốc còn hay nói “liù liù dà shùn” (LỤC LỤC ĐẠI THUẬN, 六 đồng âm 溜; 大顺 là rất thuận lợi).",
      ],
      [
        "所以我知道中国人也喜欢“六”和“九”。",
        "Suǒyǐ wǒ zhīdào Zhōngguórén yě xǐhuan “liù” hé “jiǔ”.",
        "Vì vậy mình biết người Trung Quốc cũng thích “sáu” và “chín”.",
      ],
    ]),
    turn(MIKE, [["你不笨啊！", "Nǐ bú bèn a!", "Bạn không ngốc nhỉ!"]]),
    turn(EDWARD, [["你才笨呢！", "Nǐ cái bèn ne!", "Bạn mới ngốc ấy!"]]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）宴会上的规矩",
    "(Èr) Yànhuì shang de guīju",
    "(2) Quy tắc trên bàn tiệc",
  ]),
  // Bài khóa (二) trong sách không có câu dẫn nhập
  intro: s(["", "", ""]),
  turns: [
    turn(MIKE, [
      [
        "中国人在宴会上的规矩可多了。",
        "Zhōngguórén zài yànhuì shang de guīju kě duō le.",
        "Quy tắc của người Trung Quốc trên bàn tiệc nhiều lắm.",
      ],
    ]),
    turn(EDWARD, [
      ["都有什么规矩？", "Dōu yǒu shénme guīju?", "Có những quy tắc gì vậy?"],
    ]),
    turn(MIKE, [
      [
        "首先，要请重要的客人、老师、领导和长辈坐上座。",
        "Shǒuxiān, yào qǐng zhòngyào de kèrén, lǎoshī, lǐngdǎo hé zhǎngbèi zuò shàngzuò.",
        "Trước hết, phải mời khách quan trọng, thầy cô, lãnh đạo và bề trên ngồi ghế trên (chỗ danh dự).",
      ],
    ]),
    turn(EDWARD, [
      ["这是应该的。", "Zhè shì yīnggāi de.", "Điều này là nên làm."],
    ]),
    turn(MIKE, [
      [
        "上菜时，如果是鱼的话，鱼头要对着上座，让重要的客人先吃第一口。",
        "Shàng cài shí, rúguǒ shì yú de huà, yútóu yào duìzhe shàngzuò, ràng zhòngyào de kèrén xiān chī dì-yī kǒu.",
        "Khi dọn món, nếu là cá thì đầu cá phải hướng về ghế trên, để khách quan trọng ăn miếng đầu tiên.",
      ],
      [
        "喝酒的时候，大家都要先给他敬酒。",
        "Hē jiǔ de shíhou, dàjiā dōu yào xiān gěi tā jìngjiǔ.",
        "Lúc uống rượu, mọi người đều phải mời rượu ông ấy trước.",
      ],
    ]),
    turn(EDWARD, [
      [
        "上次我参加了一个中国朋友的婚礼，大家都让我先吃。",
        "Shàng cì wǒ cānjiā le yí ge Zhōngguó péngyou de hūnlǐ, dàjiā dōu ràng wǒ xiān chī.",
        "Lần trước mình dự đám cưới của một người bạn Trung Quốc, mọi người đều nhường mình ăn trước.",
      ],
      [
        "是不是也把我看成重要的客人了？",
        "Shì bu shì yě bǎ wǒ kànchéng zhòngyào de kèrén le?",
        "Có phải họ cũng coi mình là khách quan trọng không?",
      ],
    ]),
    turn(MIKE, [
      ["是。", "Shì.", "Đúng vậy."],
      [
        "要是你到中国人家里去做客，他们就会准备好多菜，让你怎么也吃不完。",
        "Yàoshi nǐ dào Zhōngguórén jiā li qù zuòkè, tāmen jiù huì zhǔnbèi hǎo duō cài, ràng nǐ zěnme yě chī bu wán.",
        "Nếu bạn đến nhà người Trung Quốc làm khách, họ sẽ chuẩn bị rất nhiều món, khiến bạn ăn thế nào cũng không hết.",
      ],
      [
        "给你敬酒的时候，一定要干杯，把杯子里的酒一口喝光。",
        "Gěi nǐ jìngjiǔ de shíhou, yídìng yào gānbēi, bǎ bēizi li de jiǔ yì kǒu hēguāng.",
        "Khi họ mời rượu bạn, nhất định phải cạn ly, uống hết rượu trong ly một hơi.",
      ],
    ]),
    turn(EDWARD, [
      [
        "要是不会喝酒怎么办呢？",
        "Yàoshi bú huì hē jiǔ zěnme bàn ne?",
        "Nếu không biết uống rượu thì làm sao?",
      ],
    ]),
    turn(MIKE, [
      ["那也没关系。", "Nà yě méi guānxi.", "Vậy cũng không sao."],
      [
        "他们会说“感情有，茶当酒”。",
        "Tāmen huì shuō “gǎnqíng yǒu, chá dàng jiǔ”.",
        "Họ sẽ nói “tình cảm có, trà thay rượu”.",
      ],
      [
        "你用茶代替就行了。",
        "Nǐ yòng chá dàitì jiù xíng le.",
        "Bạn dùng trà thay thế là được.",
      ],
    ]),
    turn(EDWARD, [
      [
        "你怎么知道得这么多啊！",
        "Nǐ zěnme zhīdào de zhème duō a!",
        "Sao bạn biết nhiều thế!",
      ],
    ]),
    turn(MIKE, [
      [
        "“中国通”嘛，当然知道得比你多了。",
        "“Zhōngguótōng” ma, dāngrán zhīdào de bǐ nǐ duō le.",
        "Là “Trung Quốc thông” mà, đương nhiên biết nhiều hơn bạn rồi.",
      ],
    ]),
    turn(EDWARD, [
      [
        "哈哈！又吹起来了。",
        "Hā hā! Yòu chuīqǐlai le.",
        "Ha ha! Lại khoác lác rồi.",
      ],
    ]),
  ],
};
