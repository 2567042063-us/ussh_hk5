import type {
  Gthnq5Lesson05QuizFix as Fix,
  Gthnq5Lesson05QuizParagraph as Para,
  Gthnq5Lesson05QuizQuestion as Q,
  Gthnq5Lesson05QuizTab as Tab,
} from "@shared/types/gthnq5";

export const TAB3_A: Tab = {
  id: "3A",
  label: "3A",
  sub: "Chọn từ trong khung điền vào chỗ trống (có từ dùng hai lần)",
  options: [
    {
      zh: "打交道",
      py: "dǎ jiāodao",
    },
    {
      zh: "地道",
      py: "dìdao",
    },
    {
      zh: "没准儿",
      py: "méizhǔnr",
    },
    {
      zh: "实在",
      py: "shízài",
    },
    {
      zh: "再说",
      py: "zàishuō",
    },
    {
      zh: "打招呼",
      py: "dǎ zhāohu",
    },
    {
      zh: "至于",
      py: "zhìyú",
    },
    {
      zh: "犹豫",
      py: "yóuyù",
    },
    {
      zh: "同时",
      py: "tóngshí",
    },
    {
      zh: "其实",
      py: "qíshí",
    },
  ],
  items: [
    {
      q: "今天没有时间了，我们明天{}吧。",
      a: ["再说"],
      py: "Jīntiān méiyǒu shíjiān le, wǒmen míngtiān zàishuō ba.",
      vi: "Hôm nay hết thời gian rồi, ngày mai chúng ta tính sau nhé.",
      note: "再说 = để sau hãy nói/tính, hoãn việc lại. 明天再说吧 = để mai hẵng hay.",
    },
    {
      q: "你看他像中国人，{}他是日本人。",
      a: ["其实"],
      py: "Nǐ kàn tā xiàng Zhōngguórén, qíshí tā shì Rìběnrén.",
      vi: "Bạn thấy anh ấy giống người Trung Quốc, thật ra anh ấy là người Nhật.",
      note: "其实 = thật ra, kỳ thực. Dùng để nêu sự thật khác với ấn tượng bề ngoài.",
    },
    {
      q: "她汉语说得真{}。",
      a: ["地道"],
      py: "Tā Hànyǔ shuō de zhēn dìdao.",
      vi: "Tiếng Hán cô ấy nói thật chuẩn (như người bản xứ).",
      note: "地道 = chuẩn, đúng kiểu bản xứ, rất tự nhiên. 说得很地道.",
    },
    {
      q: "我{}想不起来把钥匙放在什么地方了。",
      a: ["实在"],
      py: "Wǒ shízài xiǎng bu qǐlái bǎ yàoshi fàng zài shénme dìfang le.",
      vi: "Tôi thật sự không nhớ ra mình để chìa khóa ở đâu.",
      note: "实在 (phó từ) = thật sự, quả thật; nhấn mạnh mức độ hoặc sự thật, hay đi với phủ định (实在想不起来, 实在没时间).",
    },
    {
      q: "我只听说他要去台湾开会，{}什么时候去我就不知道了。",
      a: ["至于"],
      py: "Wǒ zhǐ tīngshuō tā yào qù Táiwān kāihuì, zhìyú shénme shíhou qù wǒ jiù bù zhīdào le.",
      vi: "Tôi chỉ nghe nói anh ấy sẽ đi Đài Loan họp, còn bao giờ đi thì tôi không biết.",
      note: "至于 = còn về, còn như (chuyển sang một vấn đề liên quan), đứng đầu vế sau: 至于…就…",
    },
    {
      q: "我已经努力了，{}能不能毕业，就看考试结果了。",
      a: ["至于"],
      py: "Wǒ yǐjīng nǔlì le, zhìyú néng bu néng bìyè, jiù kàn kǎoshì jiéguǒ le.",
      vi: "Tôi đã cố gắng rồi, còn có tốt nghiệp được hay không thì phải xem kết quả thi.",
      note: "至于 dẫn ra vấn đề tiếp theo cần bàn, cũng là cách dùng như câu (5).",
    },
    {
      q: "中国人{}的方法很多，像“你去哪儿了？”“你吃了吗？”等都是。",
      a: ["打招呼"],
      py: "Zhōngguórén dǎ zhāohu de fāngfǎ hěn duō, xiàng “Nǐ qù nǎr le?” “Nǐ chī le ma?” děng dōu shì.",
      vi: "Người Trung Quốc có nhiều cách chào hỏi, như “Bạn đi đâu đấy?”, “Bạn ăn cơm chưa?”… đều vậy.",
      note: "打招呼 = chào hỏi (động từ ly hợp). 打招呼的方法 = cách chào hỏi.",
    },
    {
      q: "这件事你不能再{}了，应该决定了。",
      a: ["犹豫"],
      py: "Zhè jiàn shì nǐ bù néng zài yóuyù le, yīnggāi juédìng le.",
      vi: "Chuyện này bạn không thể do dự nữa, nên quyết định rồi.",
      note: "犹豫 = do dự, chần chừ. 不能再…了: không thể… thêm nữa.",
    },
    {
      q: "你把你的地址告诉我，{}我还有机会去你们国家旅行呢。",
      a: ["没准儿"],
      py: "Nǐ bǎ nǐ de dìzhǐ gàosu wǒ, méizhǔnr wǒ hái yǒu jīhuì qù nǐmen guójiā lǚxíng ne.",
      vi: "Bạn cho tôi địa chỉ của bạn đi, biết đâu tôi còn có cơ hội đến nước bạn du lịch đấy.",
      note: "没准儿 = biết đâu, có thể (phỏng đoán không chắc chắn, khẩu ngữ). Dùng trước câu nói về khả năng.",
    },
    {
      q: "她现在不来，{}今天就不来了。",
      a: ["没准儿"],
      py: "Tā xiànzài bù lái, méizhǔnr jīntiān jiù bù lái le.",
      vi: "Bây giờ cô ấy chưa đến, biết đâu hôm nay không đến luôn.",
      note: "没准儿 + câu: biết đâu, có thể là. Cách dùng như câu (9).",
    },
    {
      q: "学习汉语不但要学习语言，{}还要了解中国的社会和文化。",
      a: ["同时"],
      py: "Xuéxí Hànyǔ bùdàn yào xuéxí yǔyán, tóngshí hái yào liǎojiě Zhōngguó de shèhuì hé wénhuà.",
      vi: "Học tiếng Hán không chỉ phải học ngôn ngữ, đồng thời còn phải tìm hiểu xã hội và văn hóa Trung Quốc.",
      note: "同时 = đồng thời, cùng lúc. 不但…，同时还…: không những… mà đồng thời còn…",
    },
    {
      q: "学了汉语，以后跟中国人{}就方便多了。",
      a: ["打交道"],
      py: "Xué le Hànyǔ, yǐhòu gēn Zhōngguórén dǎ jiāodao jiù fāngbiàn duō le.",
      vi: "Học tiếng Hán rồi, sau này giao tiếp, làm việc với người Trung Quốc sẽ tiện hơn nhiều.",
      note: "打交道 = giao thiệp, tiếp xúc, làm việc với: 跟…打交道. Khác 打招呼 (chào hỏi).",
    },
  ],
};

export const TAB3_B: Tab = {
  id: "3B",
  label: "3B",
  sub: "Chọn từ đúng trong hai từ gần nghĩa",
  items: [
    {
      q: "我早就{}去书市买书比较便宜，所以今天我一定要去书市逛逛。",
      a: ["听说"],
      py: "Wǒ zǎo jiù tīngshuō qù shūshì mǎi shū bǐjiào piányi, suǒyǐ jīntiān wǒ yídìng yào qù shūshì guàngguang.",
      vi: "Từ lâu tôi đã nghe nói đi chợ sách mua sách tương đối rẻ, nên hôm nay nhất định phải đi chợ sách dạo.",
      note: "听说 = nghe nói (tin nhận được từ người khác, không chủ động). 打听 là chủ động hỏi thăm nên không hợp ở đây.",
      choices: [
        {
          zh: "听说",
          py: "tīngshuō",
        },
        {
          zh: "打听",
          py: "dǎting",
        },
      ],
    },
    {
      q: "{}他不在这个公司了，你能不能帮我{}一下儿他到哪个公司去了。",
      a: ["听说", "打听"],
      py: "Tīngshuō tā bú zài zhège gōngsī le, nǐ néng bu néng bāng wǒ dǎting yíxiàr tā dào nǎge gōngsī qù le.",
      vi: "Nghe nói anh ấy không còn ở công ty này nữa, bạn có thể giúp tôi hỏi thăm xem anh ấy sang công ty nào không?",
      note: "Chỗ trống đầu: 听说 (nghe nói). Chỗ trống sau: 打听 (hỏi thăm, chủ động dò hỏi thông tin): 帮我打听一下儿.",
      choices: [
        {
          zh: "听说",
          py: "tīngshuō",
        },
        {
          zh: "打听",
          py: "dǎting",
        },
      ],
    },
    {
      q: "她从小在北京长大，汉语说得很{}，开始时我还以为她是中国人呢。",
      a: ["流利"],
      py: "Tā cóng xiǎo zài Běijīng zhǎng dà, Hànyǔ shuō de hěn liúlì, kāishǐ shí wǒ hái yǐwéi tā shì Zhōngguórén ne.",
      vi: "Cô ấy lớn lên ở Bắc Kinh từ nhỏ, nói tiếng Hán rất lưu loát, lúc đầu tôi còn tưởng cô ấy là người Trung Quốc.",
      note: "流利 = trôi chảy, lưu loát (nói không vấp). 地道 = chuẩn, đúng kiểu bản xứ. Hai từ đều hợp ngữ cảnh này.",
      alt: [["流利", "地道"]],
      warn: "Sách chọn 流利, nhưng 地道 cũng hợp nghĩa (còn tưởng là người Trung Quốc). Bài quiz chấp nhận cả hai.",
      choices: [
        {
          zh: "地道",
          py: "dìdao",
        },
        {
          zh: "流利",
          py: "liúlì",
        },
      ],
    },
    {
      q: "她这人说话{}，你不要听她的。",
      a: ["没准儿"],
      py: "Tā zhè rén shuōhuà méizhǔnr, nǐ búyào tīng tā de.",
      vi: "Con người cô ấy nói chuyện thất thường, chẳng đáng tin, bạn đừng nghe cô ấy.",
      note: "没准儿 làm vị ngữ = không chắc chắn, không đáng tin (nói năng thất thường): 说话没准儿. 不一定 = chưa chắc, không dùng làm vị ngữ kiểu này.",
      choices: [
        {
          zh: "没准儿",
          py: "méizhǔnr",
        },
        {
          zh: "不一定",
          py: "bù yídìng",
        },
      ],
    },
    {
      q: "今天的晚会，他{}参加得了，我们不要等他了。",
      a: ["不一定"],
      py: "Jīntiān de wǎnhuì, tā bù yídìng cānjiā de liǎo, wǒmen búyào děng tā le.",
      vi: "Buổi tiệc tối nay anh ấy chưa chắc tham gia được, chúng ta đừng chờ anh ấy nữa.",
      note: "不一定 = chưa chắc, không nhất định; đứng trước động từ: 不一定参加得了.",
      choices: [
        {
          zh: "没准儿",
          py: "méizhǔnr",
        },
        {
          zh: "不一定",
          py: "bù yídìng",
        },
      ],
    },
    {
      q: "都快九点了，又下这么大雨，今天{}她不来了。",
      a: ["没准儿"],
      py: "Dōu kuài jiǔ diǎn le, yòu xià zhème dà yǔ, jīntiān méizhǔnr tā bù lái le.",
      vi: "Gần chín giờ rồi, lại mưa to thế này, hôm nay biết đâu cô ấy không đến nữa.",
      note: "没准儿 + câu = biết đâu, có thể là (phó từ phỏng đoán): 今天没准儿她不来了.",
      choices: [
        {
          zh: "没准儿",
          py: "méizhǔnr",
        },
        {
          zh: "不一定",
          py: "bù yídìng",
        },
      ],
    },
  ],
};

export const EX4: Q[] = [
  {
    q: "爬到这儿，我已经很累了，他们还要往上爬，{}。",
    a: ["实在爬不动了"],
    py: "Pá dào zhèr, wǒ yǐjīng hěn lèi le, tāmen hái yào wǎng shàng pá, shízài pá bu dòng le.",
    vi: "Leo đến đây tôi đã rất mệt, họ còn muốn leo lên nữa, tôi thật sự không leo nổi nữa.",
    note: "实在 (phó từ) = thật sự, nhấn mạnh. 爬不动 = bổ ngữ khả năng phủ định: không leo nổi (sức không đủ).",
    alt: [["我实在爬不动了", "实在爬不动", "实在是爬不动了"]],
  },
  {
    q: "{}，我愿意跟她交朋友。",
    a: ["她很实在"],
    py: "Tā hěn shízài, wǒ yuànyì gēn tā jiāo péngyou.",
    vi: "Cô ấy rất thật thà, tôi sẵn lòng kết bạn với cô ấy.",
    note: "实在 (tính từ) = thật thà, chân thật, không giả dối. Khác 实在 (phó từ) ở câu (1).",
    alt: [["她人很实在", "她这个人很实在", "她为人很实在", "她很实在的"]],
  },
  {
    q: "她告诉我下个月要来中国，{}。",
    a: ["至于什么时候来我就不知道了"],
    py: "Tā gàosu wǒ xià ge yuè yào lái Zhōngguó, zhìyú shénme shíhou lái wǒ jiù bù zhīdào le.",
    vi: "Cô ấy nói với tôi tháng sau sẽ đến Trung Quốc, còn bao giờ đến thì tôi không biết.",
    note: "至于 + vấn đề tiếp theo, vế sau thường có 就: 至于…我就不知道了.",
    alt: [
      [
        "至于什么时候来我就不知道",
        "至于哪天来我就不知道了",
        "至于什么时候来我不知道",
      ],
    ],
  },
  {
    q: "我听说过这本书，{}。",
    a: ["至于什么内容我就不清楚了"],
    py: "Wǒ tīngshuō guo zhè běn shū, zhìyú shénme nèiróng wǒ jiù bù qīngchu le.",
    vi: "Tôi từng nghe nói về cuốn sách này, còn nội dung là gì thì tôi không rõ.",
    note: "至于 chuyển sang chi tiết liên quan mà người nói không biết rõ.",
    alt: [
      [
        "至于内容我就不清楚了",
        "至于什么内容我就不清楚",
        "至于内容是什么我就不清楚了",
      ],
    ],
  },
  {
    q: "我的作业还没有做完呢，晚上看不看电影，{}。",
    a: ["犹豫了很久"],
    py: "Wǒ de zuòyè hái méiyǒu zuòwán ne, wǎnshang kàn bu kàn diànyǐng, yóuyù le hěn jiǔ.",
    vi: "Bài tập của tôi vẫn chưa làm xong, tối nay có xem phim hay không, tôi do dự rất lâu.",
    note: "犹豫 + 了 + thời lượng: do dự bao lâu (犹豫了很久, 犹豫了半天).",
    alt: [
      [
        "我犹豫了很久",
        "犹豫了半天",
        "我犹豫了半天",
        "我很犹豫",
        "我犹豫不决",
        "我有点儿犹豫",
      ],
    ],
  },
  {
    q: "我最后一次去上海还是两年前，{}。",
    a: ["之后就没回去过"],
    py: "Wǒ zuìhòu yí cì qù Shànghǎi hái shì liǎng nián qián, zhīhòu jiù méi huíqù guo.",
    vi: "Lần cuối tôi đến Thượng Hải là hai năm trước, sau đó không quay lại nữa.",
    note: "之后 = sau đó (từ mốc thời gian vừa nêu). 没…过: chưa từng.",
    alt: [
      [
        "之后我就没回去过",
        "之后就没去过",
        "之后就没再去过",
        "之后我就没去过",
        "之后就没有回去过",
      ],
    ],
  },
  {
    q: "虽然她说要买，{}。",
    a: ["其实她没钱"],
    py: "Suīrán tā shuō yào mǎi, qíshí tā méi qián.",
    vi: "Tuy cô ấy nói muốn mua, thật ra cô ấy không có tiền.",
    note: "其实 nêu sự thật trái với điều vừa nói: 虽然…，其实…",
    alt: [["其实她没有钱", "其实她没钱买", "其实她没有钱买"]],
  },
  {
    q: "从那次跟他见面以后，{}。",
    a: ["至今没有联系过"],
    py: "Cóng nà cì gēn tā jiànmiàn yǐhòu, zhìjīn méiyǒu liánxì guo.",
    vi: "Từ lần gặp anh ấy đó đến nay, tôi chưa từng liên lạc với anh ấy.",
    note: "至今 = cho đến nay, đứng trước 没…过 / 还…: 至今没有联系过.",
    warn: "Đáp án sách chỉ ghi 至今 (có vẻ chưa đầy đủ). Mình soạn câu mẫu 至今没有联系过 và chấp nhận mọi câu bắt đầu bằng 至今.",
    starts: "至今",
  },
];

export const EX5: Q[] = [
  {
    q: "A：好久没去爬山了，这个星期日咱们去爬山，好吗？\nB：这个星期日我实在没时间，{}。",
    a: ["回头再说"],
    py: "A: Hǎojiǔ méi qù páshān le, zhège xīngqīrì zánmen qù páshān, hǎo ma? B: Zhège xīngqīrì wǒ shízài méi shíjiān, huítóu zàishuō.",
    vi: "A: Lâu rồi không đi leo núi, chủ nhật này chúng ta đi leo núi nhé? B: Chủ nhật này tôi thật sự không có thời gian, để lúc khác hẵng tính.",
    note: "回头 = lát nữa, lúc khác, sau này. 回头再说 = để sau hãy nói/tính.",
    alt: [["回头再说吧"]],
  },
  {
    q: "A：给你买菜的钱。\nB：我这儿有钱，{}。",
    a: ["回头再说"],
    py: "A: Gěi nǐ mǎi cài de qián. B: Wǒ zhèr yǒu qián, huítóu zàishuō.",
    vi: "A: Đây là tiền mua rau cho bạn. B: Tôi có tiền đây, để sau hẵng tính.",
    note: "回头再说 ở đây nghĩa là để sau hãy tính (đừng vội đưa tiền ngay).",
    alt: [["回头再说吧", "回头再给"]],
  },
  {
    q: "A：他长得真像中国人。\nB：{}。",
    a: ["其实他是日本人"],
    py: "A: Tā zhǎng de zhēn xiàng Zhōngguórén. B: Qíshí tā shì Rìběnrén.",
    vi: "A: Anh ấy trông thật giống người Trung Quốc. B: Thật ra anh ấy là người Nhật.",
    note: "其实 nêu sự thật khác với ấn tượng của người nói trước.",
    alt: [["其实他是日本人啊", "其实他不是中国人"]],
  },
  {
    q: "A：你觉得他这个人怎么样？\nB：我觉得{}。",
    a: ["他很实在"],
    py: "A: Nǐ juéde tā zhège rén zěnmeyàng? B: Wǒ juéde tā hěn shízài.",
    vi: "A: Bạn thấy con người anh ấy thế nào? B: Tôi thấy anh ấy rất thật thà.",
    note: "实在 (tính từ) = thật thà, chân thật. Dùng để nhận xét tính cách con người.",
    alt: [["他人很实在", "他这个人很实在", "他很实在的", "他挺实在的"]],
  },
  {
    q: "A：都快八点了，他怎么还不来呢？\nB：{}。",
    a: ["没准儿他不来了"],
    py: "A: Dōu kuài bā diǎn le, tā zěnme hái bù lái ne? B: Méizhǔnr tā bù lái le.",
    vi: "A: Gần tám giờ rồi, sao anh ấy còn chưa đến? B: Biết đâu anh ấy không đến nữa.",
    note: "没准儿 + câu: phỏng đoán khả năng, nói khẩu ngữ.",
    alt: [["没准儿他不来了", "没准儿他今天不来了", "没准儿他不来了呢"]],
  },
  {
    q: "A：你说我去不去留学呢？\nB：这是多好的机会呀，{}。",
    a: ["不要再犹豫了"],
    py: "A: Nǐ shuō wǒ qù bu qù liúxué ne? B: Zhè shì duō hǎo de jīhuì ya, búyào zài yóuyù le.",
    vi: "A: Theo bạn tôi có nên đi du học không? B: Đây là cơ hội tốt biết bao, đừng do dự nữa.",
    note: "不要再…了 = đừng… nữa. 犹豫 = do dự.",
    alt: [
      [
        "别再犹豫了",
        "你不要再犹豫了",
        "你别再犹豫了",
        "不要犹豫了",
        "别犹豫了",
      ],
    ],
  },
];

export const EX6: Para[] = [
  {
    sents: [
      {
        k: "A",
        t: "可能是因为那里从来没有去过外国人吧",
      },
      {
        k: "B",
        t: "一天我跟一个中国朋友去了他的家乡——一个小山村",
      },
      {
        k: "C",
        t: "所以我一到，很多人就都围着我看",
      },
      {
        k: "D",
        t: "走到路上，常常听到孩子们叫：“外国人！外国人！”",
      },
      {
        k: "E",
        t: "我想这是因为我的头发太黄，眼睛太蓝，跟他们长得不一样，所以他们感到奇怪",
      },
    ],
    a: "BACDE",
    full: "一天我跟一个中国朋友去了他的家乡——一个小山村，可能是因为那里从来没有去过外国人吧，所以我一到，很多人就都围着我看。走到路上，常常听到孩子们叫：“外国人！外国人！”我想这是因为我的头发太黄，眼睛太蓝，跟他们长得不一样，所以他们感到奇怪。",
    py: "Yì tiān wǒ gēn yí ge Zhōngguó péngyou qù le tā de jiāxiāng — yí ge xiǎo shāncūn, kěnéng shì yīnwèi nàlǐ cónglái méiyǒu qù guo wàiguórén ba, suǒyǐ wǒ yí dào, hěn duō rén jiù dōu wéizhe wǒ kàn. Zǒu dào lù shang, chángcháng tīngdào háizimen jiào: “Wàiguórén! Wàiguórén!” Wǒ xiǎng zhè shì yīnwèi wǒ de tóufa tài huáng, yǎnjing tài lán, gēn tāmen zhǎng de bù yíyàng, suǒyǐ tāmen gǎndào qíguài.",
    vi: "Một hôm tôi cùng một người bạn Trung Quốc về quê anh ấy, một ngôi làng nhỏ trên núi. Có lẽ vì ở đó chưa từng có người nước ngoài đến, nên tôi vừa tới, rất nhiều người vây quanh nhìn tôi. Đi trên đường, thường nghe bọn trẻ gọi: “Người nước ngoài! Người nước ngoài!” Tôi nghĩ đó là vì tóc tôi quá vàng, mắt quá xanh, trông không giống họ nên họ thấy lạ.",
    note: "B mở đầu bằng thời gian (一天) và sự việc. A nêu nguyên nhân (可能是因为…), C là hệ quả (所以我一到…). D kể tiếp trên đường. E đưa ra suy đoán về lý do (我想这是因为…所以…) nên đứng cuối.",
  },
  {
    sents: [
      {
        k: "A",
        t: "我也是名胜古迹，不能免费参观，如果你们要看我，就快来买票",
      },
      {
        k: "B",
        t: "他们一听都哈哈大笑起来",
      },
      {
        k: "C",
        t: "中国人15块，外国人10块",
      },
      {
        k: "D",
        t: "看那么多人跟着我，我就站住了，对他们说",
      },
      {
        k: "E",
        t: "看到他们笑得那么开心，我觉得这些孩子非常可爱",
      },
    ],
    a: "DACBE",
    full: "看那么多人跟着我，我就站住了，对他们说：“我也是名胜古迹，不能免费参观，如果你们要看我，就快来买票，中国人15块，外国人10块。”他们一听都哈哈大笑起来。看到他们笑得那么开心，我觉得这些孩子非常可爱。",
    py: "Kàn nàme duō rén gēnzhe wǒ, wǒ jiù zhànzhù le, duì tāmen shuō: “Wǒ yě shì míngshèng gǔjì, bù néng miǎnfèi cānguān, rúguǒ nǐmen yào kàn wǒ, jiù kuài lái mǎi piào, Zhōngguórén shíwǔ kuài, wàiguórén shí kuài.” Tāmen yì tīng dōu hāhā dà xiào qǐlái. Kàndào tāmen xiào de nàme kāixīn, wǒ juéde zhèxiē háizi fēicháng kě'ài.",
    vi: "Thấy nhiều người đi theo mình như vậy, tôi liền dừng lại, nói với họ: “Tôi cũng là danh lam thắng cảnh, không thể tham quan miễn phí, nếu các bạn muốn xem tôi thì mau đến mua vé, người Trung Quốc 15 tệ, người nước ngoài 10 tệ.” Họ vừa nghe đều cười ha hả. Thấy họ cười vui như vậy, tôi thấy những đứa trẻ này thật đáng yêu.",
    note: "D nêu hoàn cảnh và dẫn lời nói (对他们说). A và C là nội dung lời nói (A: tôi cũng là thắng cảnh, C: giá vé). B là phản ứng của họ (他们一听…). E là cảm nhận cuối cùng (看到…我觉得…).",
  },
];

export const EX7: Fix[] = [
  {
    wrong: "中国人常常打招呼我“你去哪儿了？”。",
    a: "中国人常常跟我打招呼：“你去哪儿了？”",
    py: "Zhōngguórén chángcháng gēn wǒ dǎ zhāohu: “Nǐ qù nǎr le?”",
    vi: "Người Trung Quốc thường chào hỏi tôi: “Bạn đi đâu đấy?”",
    note: "打招呼 là động từ ly hợp, không mang tân ngữ trực tiếp. Muốn nêu đối tượng chào thì dùng 跟/向 + người + 打招呼. Lời chào đặt sau dấu hai chấm.",
    alt: [
      "中国人常常向我打招呼：“你去哪儿了？”",
      "中国人常常跟我打招呼，“你去哪儿了？”",
    ],
  },
  {
    wrong: "他们家有四口人，他和妻子、两个女儿子。",
    a: "他们家有四口人，他，妻子和两个女儿。",
    py: "Tāmen jiā yǒu sì kǒu rén, tā, qīzi hé liǎng ge nǚ'ér.",
    vi: "Nhà họ có bốn người: anh ấy, vợ và hai cô con gái.",
    note: "女儿子 sai: chỉ có 女儿 (con gái) hoặc 儿子 (con trai), không ghép. Câu liệt kê dùng 他，妻子和两个女儿: 和 đặt trước mục cuối cùng.",
  },
  {
    wrong: "我打交道了一个中国同学，她是个美丽的姑娘。",
    a: "我认识一个中国同学，她是一个美丽的姑娘。",
    py: "Wǒ rènshi yí ge Zhōngguó tóngxué, tā shì yí ge měilì de gūniang.",
    vi: "Tôi quen một bạn học người Trung Quốc, cô ấy là một cô gái xinh đẹp.",
    note: "打交道 là động từ ly hợp, dùng 跟…打交道 (giao thiệp với…), không mang tân ngữ và không thêm 了 kiểu này. Muốn nói quen biết ai thì dùng 认识.",
    alt: [
      "我认识了一个中国同学，她是一个美丽的姑娘。",
      "我认识一个中国同学，她是个美丽的姑娘。",
      "我认识了一个中国同学，她是个美丽的姑娘。",
    ],
  },
  {
    wrong: "他们招手我，但是我不想理他们。",
    a: "他们向我招手，但是我不想理他们。",
    py: "Tāmen xiàng wǒ zhāoshǒu, dànshì wǒ bù xiǎng lǐ tāmen.",
    vi: "Họ vẫy tay với tôi nhưng tôi không muốn để ý đến họ.",
    note: "招手 là động từ ly hợp (招 + 手), không mang tân ngữ trực tiếp. Dùng 向/对 + người + 招手.",
    alt: ["他们对我招手，但是我不想理他们。"],
  },
  {
    wrong: "今天天气不好，你要穿多衣服，不至于感冒。",
    a: "今天天气不好，你要多穿衣服，才不至于感冒。",
    py: "Jīntiān tiānqì bù hǎo, nǐ yào duō chuān yīfu, cái bú zhìyú gǎnmào.",
    vi: "Hôm nay thời tiết không tốt, bạn nên mặc nhiều áo vào, như vậy mới không đến nỗi bị cảm.",
    note: "Hai lỗi: 多 làm trạng ngữ đứng trước động từ: 多穿衣服 (không nói 穿多衣服). Và 不至于 = không đến nỗi, thường đi với 才 để nêu điều kiện: 才不至于感冒.",
  },
  {
    wrong: "我至今没把香港去过。",
    a: "我至今没去过香港。",
    py: "Wǒ zhìjīn méi qù guo Xiānggǎng.",
    vi: "Cho đến nay tôi chưa từng đến Hồng Kông.",
    note: "去 là động từ chỉ di chuyển, không làm đối tượng bị tác động hay thay đổi nên không dùng câu chữ 把. Dùng 没去过 + nơi chốn.",
    alt: ["我至今没有去过香港。"],
  },
];

export const TITLES: Record<string, { t: string; s: string }> = {
  "3A": {
    t: "3A. 选词填空",
    s: "Chọn từ trong khung điền vào chỗ trống (có từ dùng hai lần)",
  },
  "3B": { t: "3B. 选词填空", s: "Chọn từ đúng trong hai từ gần nghĩa" },
  "4": {
    t: "4. 用括号里的词语完成句子",
    s: "Gõ phần còn thiếu của câu, dùng từ trong ngoặc",
  },
  "5": {
    t: "5. 用括号里的词语完成会话",
    s: "Gõ phần còn thiếu của hội thoại, dùng từ trong ngoặc",
  },
  "6": {
    t: "6. 连句成段",
    s: "Bấm vào các câu theo thứ tự đúng để thành đoạn văn",
  },
  "7": { t: "7. 改错句", s: "Sửa câu sai" },
};

export const KEYS = ["3A", "3B", "4", "5", "6", "7"];
