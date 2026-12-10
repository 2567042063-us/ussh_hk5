import type {
  Gthnq5QuizFillItem as Fill,
  Gthnq5QuizCorrection as Fix,
  Gthnq5QuizParagraph as Para,
  Gthnq5QuizSayItemWithOptionalWord as Say,
  Gthnq5QuizSituation as Sit,
  Gthnq5QuizTab as Tab,
} from "@shared/types/gthnq5";

export const TAB3: Tab = {
  id: "3",
  label: "3",
  sub: "Chọn từ trong khung điền vào chỗ trống",
  options: [
    {
      zh: "热爱",
      py: "rè'ài",
    },
    {
      zh: "向往",
      py: "xiàngwǎng",
    },
    {
      zh: "脱",
      py: "tuō",
    },
    {
      zh: "多么",
      py: "duōme",
    },
    {
      zh: "数",
      py: "shǔ",
    },
    {
      zh: "也许",
      py: "yěxǔ",
    },
    {
      zh: "团圆",
      py: "tuányuán",
    },
    {
      zh: "划船",
      py: "huáchuán",
    },
    {
      zh: "冻",
      py: "dòng",
    },
    {
      zh: "充满",
      py: "chōngmǎn",
    },
  ],
  items: [
    {
      q: "进屋要{}鞋，觉得特麻烦。",
      a: ["脱"],
      py: "Jìn wū yào tuō xié, juéde tè máfan.",
      vi: "Vào nhà phải cởi giày, thấy rất phiền.",
      note: "脱 = cởi (giày, áo, mũ). Trái nghĩa với 穿 (mặc, xỏ) hoặc 戴 (đeo).",
    },
    {
      q: "星期天我们去公园{}吧。",
      a: ["划船"],
      py: "Xīngqītiān wǒmen qù gōngyuán huáchuán ba.",
      vi: "Chủ nhật chúng ta ra công viên chèo thuyền nhé.",
      note: "划船 = chèo thuyền (động từ ly hợp 划 + 船). 去公园划船 là cấu trúc liên động: đi đến đâu để làm gì.",
    },
    {
      q: "她对自己的未来{}信心。",
      a: ["充满"],
      py: "Tā duì zìjǐ de wèilái chōngmǎn xìnxīn.",
      vi: "Cô ấy tràn đầy niềm tin vào tương lai của mình.",
      note: "充满 + danh từ trừu tượng (信心, 希望, 欢乐, 感情) = tràn đầy, đầy ắp. 对…充满信心: tràn đầy tin tưởng vào…",
    },
    {
      q: "那是个让世界各国的人都十分{}的地方。",
      a: ["向往"],
      py: "Nà shì ge ràng shìjiè gè guó de rén dōu shífēn xiàngwǎng de dìfang.",
      vi: "Đó là nơi khiến người dân các nước trên thế giới đều vô cùng hướng tới.",
      note: "向往 = khao khát hướng tới (nơi chốn, cuộc sống tốt đẹp), thường là điều chưa đạt được. 十分向往的地方 = nơi rất được mong đến.",
    },
    {
      q: "我的手已经{}得没有感觉了。",
      a: ["冻"],
      py: "Wǒ de shǒu yǐjīng dòng de méiyǒu gǎnjué le.",
      vi: "Tay tôi đã lạnh cóng đến mức không còn cảm giác.",
      note: "冻 = lạnh cóng, đóng băng. V得 + bổ ngữ trình độ: 冻得没有感觉了 (lạnh đến mức…).",
    },
    {
      q: "要说个子高，张东还{}不上，他只是中等个子。",
      a: ["数"],
      py: "Yào shuō gèzi gāo, Zhāng Dōng hái shǔ bu shàng, tā zhǐshì zhōngděng gèzi.",
      vi: "Nói về chiều cao thì Trương Đông còn chưa xếp vào hàng được, anh ấy chỉ cao trung bình.",
      note: "数 (đọc shǔ) = tính vào hàng, xếp vào (người nổi bật). 数得上 = xếp được vào hàng; 数不上 = chưa xếp được, chưa tới mức đó.",
    },
    {
      q: "没有去过云南的人，就不会知道那是一个{}美丽的地方。",
      a: ["多么"],
      py: "Méiyǒu qù guo Yúnnán de rén, jiù bú huì zhīdào nà shì yí ge duōme měilì de dìfang.",
      vi: "Người chưa từng đến Vân Nam thì sẽ không biết đó là một nơi đẹp biết bao.",
      note: "多么 + tính từ: biết bao, thật là (cảm thán, mức độ rất cao).",
    },
    {
      q: "我们的人民{}和平，希望和世界各国人民友好相处。",
      a: ["热爱"],
      py: "Wǒmen de rénmín rè'ài hépíng, xīwàng hé shìjiè gè guó rénmín yǒuhǎo xiāngchǔ.",
      vi: "Nhân dân chúng tôi yêu chuộng hòa bình, mong muốn chung sống hữu nghị với nhân dân các nước trên thế giới.",
      note: "热爱 = yêu tha thiết. Thường dùng với đối tượng lớn lao, trừu tượng: 热爱和平, 热爱祖国, 热爱工作.",
    },
    {
      q: "刚去时当然会感到寂寞，会想家。但是，如果你语言通了，再交一些好朋友，{}你就不想回来了。",
      a: ["也许"],
      py: "Gāng qù shí dāngrán huì gǎndào jìmò, huì xiǎng jiā. Dànshì, rúguǒ nǐ yǔyán tōng le, zài jiāo yìxiē hǎo péngyou, yěxǔ nǐ jiù bù xiǎng huílái le.",
      vi: "Mới đến chắc chắn sẽ thấy cô đơn, nhớ nhà. Nhưng nếu ngôn ngữ của bạn thông thạo, lại kết thêm vài người bạn tốt thì có lẽ bạn sẽ không muốn quay về nữa.",
      note: "也许 = có lẽ (phỏng đoán, không chắc chắn). Đứng trước chủ ngữ hoặc động từ: 也许你就不想回来了.",
    },
    {
      q: "中国的春节跟我们的圣诞节一样，也是一个全家{}的节日。",
      a: ["团圆"],
      py: "Zhōngguó de Chūnjié gēn wǒmen de Shèngdànjié yíyàng, yě shì yí ge quánjiā tuányuán de jiérì.",
      vi: "Tết Xuân của Trung Quốc giống Giáng sinh của chúng tôi, cũng là ngày lễ cả nhà đoàn tụ.",
      note: "团圆 = đoàn viên, sum họp. 全家团圆 = cả nhà sum họp.",
    },
  ],
};

export const EX4: Fill[] = [
  {
    q: "{}来说吧，刚来中国时，也特别想家。",
    word: {
      zh: "拿",
      py: "ná",
    },
    a: "拿他",
    py: "Ná tā lái shuō ba, gāng lái Zhōngguó shí, yě tèbié xiǎng jiā.",
    vi: "Lấy anh ấy làm ví dụ nhé, lúc mới đến Trung Quốc anh ấy cũng đặc biệt nhớ nhà.",
    note: "拿…来说 = lấy… làm ví dụ mà nói, nêu một trường hợp cụ thể để minh họa. Chủ thể có thể là 他, 我, 她…",
    alt: ["拿我", "拿她", "拿我自己"],
    warn: "Đáp án sách in là 那他 (có vẻ gõ nhầm 那 thay cho 拿). Cấu trúc đúng là 拿他来说吧, theo gợi ý (拿) ở cuối câu.",
  },
  {
    q: "晚会上{}，同学们玩儿得非常高兴。",
    word: {
      zh: "充满",
      py: "chōngmǎn",
    },
    a: "充满活动",
    py: "Wǎnhuì shang chōngmǎn huódòng, tóngxuémen wánr de fēicháng gāoxìng.",
    vi: "Buổi tiệc đầy ắp các hoạt động, các bạn chơi rất vui.",
    note: "充满 + danh từ: đầy ắp, tràn đầy. Có thể nói 充满活动, hoặc tự nhiên hơn 充满欢乐.",
    alt: ["充满欢乐", "充满了欢乐", "充满了活动", "充满了各种活动"],
  },
  {
    q: "把大衣{}吧，我给您挂在这里。",
    word: {
      zh: "动词 + 下",
      py: "dòngcí + xià",
    },
    a: "给我",
    py: "Bǎ dàyī gěi wǒ ba, wǒ gěi nín guà zài zhèlǐ.",
    vi: "Đưa áo khoác cho tôi đi, tôi treo giúp ngài ở đây.",
    note: "把 + tân ngữ + 给我 = đưa cho tôi. Gợi ý 动词 + 下 hợp với 脱下来 (cởi áo xuống), nên quiz chấp nhận cả hai cách.",
    alt: ["脱下", "脱下来"],
    warn: "Đáp án sách ghi 给我, trong khi gợi ý trong ngoặc là (động từ + 下), hợp với 脱下(来). Mình chấp nhận cả hai.",
    chk: "下",
  },
  {
    q: "你是不是{}了？要不为什么常常去找她？",
    word: {
      zh: "动词 + 上",
      py: "dòngcí + shàng",
    },
    a: "喜欢上她",
    py: "Nǐ shì bu shì xǐhuan shàng tā le? Yàobù wèi shénme chángcháng qù zhǎo tā?",
    vi: "Có phải bạn đã thích cô ấy rồi không? Nếu không thì sao lại thường xuyên đi tìm cô ấy?",
    note: "V + 上: bắt đầu một trạng thái mới. 喜欢上 = (bắt đầu) thích, phải lòng. 要不 = nếu không thì.",
    alt: ["爱上她"],
    chk: "上",
  },
  {
    q: "我弟弟今年{}北京大学了。",
    word: {
      zh: "动词 + 上",
      py: "dòngcí + shàng",
    },
    a: "考上",
    py: "Wǒ dìdi jīnnián kǎoshàng Běijīng Dàxué le.",
    vi: "Năm nay em trai tôi đã thi đỗ Đại học Bắc Kinh.",
    note: "考上 = thi đỗ. 上 làm bổ ngữ kết quả, chỉ đạt được mục tiêu.",
    chk: "上",
  },
  {
    q: "你不知道，我爸爸妈妈听到这个消息是{}。",
    word: {
      zh: "多么",
      py: "duōme",
    },
    a: "多么高兴",
    py: "Nǐ bù zhīdào, wǒ bàba māma tīngdào zhège xiāoxi shì duōme gāoxìng.",
    vi: "Bạn không biết đâu, bố mẹ tôi nghe tin này vui biết bao.",
    note: "多么 + tính từ: biết bao, thật là. Cuối câu có thể thêm 啊.",
    alt: ["多么高兴啊", "多么的高兴"],
  },
  {
    q: "他们个子都很高，{}最高。",
    word: {
      zh: "数",
      py: "shǔ",
    },
    a: "数他",
    py: "Tāmen gèzi dōu hěn gāo, shǔ tā zuì gāo.",
    vi: "Họ đều rất cao, tính ra thì anh ấy cao nhất.",
    note: "数 + người + 最 + tính từ: xét ra ai là nhất. 数 đọc shǔ.",
    alt: ["数张东", "数我", "数他们"],
    warn: "Bản đáp án của sách không có đáp án cho câu (7): dòng (7) trong sách (也许他快到了) thật ra là đáp án của câu (8). Đáp án câu này do mình soạn dựa trên cụm 数他最高 ở phần luyện từ đầu bài.",
  },
  {
    q: "我们再等他一会儿吧，{}。",
    word: {
      zh: "也许",
      py: "yěxǔ",
    },
    a: "也许他快到了",
    py: "Wǒmen zài děng tā yíhuìr ba, yěxǔ tā kuài dào le.",
    vi: "Chúng ta đợi anh ấy thêm một lát nhé, có lẽ anh ấy sắp đến rồi.",
    note: "也许 + câu phỏng đoán. 快…了 = sắp…",
    alt: ["也许他快来了", "也许他马上就到了", "也许他马上就到"],
  },
];

export const EX5: Fill[] = [
  {
    q: "A：他学习怎么样？\nB：{}。",
    word: {
      zh: "数",
      py: "shǔ",
    },
    a: "在班里数一数二",
    py: "A: Tā xuéxí zěnmeyàng? B: Zài bān li shǔ yī shǔ èr.",
    vi: "A: Anh ấy học thế nào? B: Trong lớp anh ấy thuộc hàng nhất nhì.",
    note: "数一数二 = đứng nhất nhì, xuất sắc. 在班里数一数二: trong lớp thuộc top đầu.",
    alt: ["他在班里数一数二", "在班里他数一数二", "他数一数二"],
  },
  {
    q: "A：那是个什么样的地方？\nB：{}。",
    word: {
      zh: "向往",
      py: "xiàngwǎng",
    },
    a: "那是一个人人都向往的地方",
    py: "A: Nà shì ge shénme yàng de dìfang? B: Nà shì yí ge rénrén dōu xiàngwǎng de dìfang.",
    vi: "A: Đó là nơi như thế nào? B: Đó là nơi ai ai cũng hướng tới.",
    note: "人人 = mọi người. 人人都向往的地方: cụm có 的 làm định ngữ cho 地方.",
  },
  {
    q: "A：不知道为什么，他已经三天没来上课了。\nB：{}。",
    word: {
      zh: "也许",
      py: "yěxǔ",
    },
    a: "也许他生病了",
    py: "A: Bù zhīdào wèi shénme, tā yǐjīng sān tiān méi lái shàngkè le. B: Yěxǔ tā shēngbìng le.",
    vi: "A: Không biết vì sao, anh ấy đã ba ngày không đến lớp. B: Có lẽ anh ấy bị bệnh rồi.",
    note: "也许 + câu: đưa ra phỏng đoán về nguyên nhân.",
    alt: ["也许他病了"],
  },
  {
    q: "A：你们班这次考试考得怎么样？\nB：{}。",
    word: {
      zh: "大部分",
      py: "dàbùfen",
    },
    a: "大部分考的都很好",
    py: "A: Nǐmen bān zhè cì kǎoshì kǎo de zěnmeyàng? B: Dàbùfen kǎo de dōu hěn hǎo.",
    vi: "A: Kỳ thi lần này lớp bạn thi thế nào? B: Phần lớn đều thi rất tốt.",
    note: "大部分 = phần lớn. 大部分 + (人/…) + 都 + … Bổ ngữ trình độ dùng 得: 考得很好.",
    alt: [
      "大部分考得都很好",
      "大部分同学考得都很好",
      "大部分都考得很好",
      "大部分人考得都很好",
    ],
    warn: "Sách viết 考的, còn chuẩn là 考得 (V得 + bổ ngữ trình độ). Quiz chấp nhận cả hai cách viết.",
  },
  {
    q: "A：你现在对这里的生活习惯了吗？\nB：早习惯了，我{}。",
    word: {
      zh: "动词 + 上",
      py: "dòngcí + shàng",
    },
    a: "爱上了这个地方",
    py: "A: Nǐ xiànzài duì zhèlǐ de shēnghuó xíguàn le ma? B: Zǎo xíguàn le, wǒ àishàng le zhège dìfang.",
    vi: "A: Bây giờ bạn đã quen cuộc sống ở đây chưa? B: Quen từ lâu rồi, tôi còn yêu nơi này nữa.",
    note: "爱上 = phải lòng, bắt đầu yêu. 上 chỉ trạng thái mới bắt đầu. Có thể thêm 了 sau 爱上.",
    alt: ["爱上这个地方"],
    chk: "上",
  },
  {
    q: "A：这个电影怎么样？你看了吗？\nB：看了，非常好。很多人感动得{}。",
    word: {
      zh: "动词 + 下",
      py: "dòngcí + xià",
    },
    a: "流下了眼泪",
    py: "A: Zhège diànyǐng zěnmeyàng? Nǐ kàn le ma? B: Kàn le, fēicháng hǎo. Hěn duō rén gǎndòng de liúxià le yǎnlèi.",
    vi: "A: Bộ phim này thế nào? Bạn xem chưa? B: Xem rồi, rất hay. Nhiều người cảm động đến rơi nước mắt.",
    note: "V得 + bổ ngữ trình độ: 感动得流下了眼泪 (cảm động đến mức rơi nước mắt). 流下 = rơi xuống; 下 chỉ hướng đi xuống.",
    alt: ["流下眼泪", "流下了泪"],
    chk: "下",
  },
];

export const EX6: Para[] = [
  {
    sents: [
      {
        k: "A",
        t: "让你感到既新奇又有点儿担心",
      },
      {
        k: "B",
        t: "我们这些老外一到北京就会看到很多很多电动车",
      },
      {
        k: "C",
        t: "那么多的电动车在小汽车、公共汽车和行人中间穿来穿去，来来往往",
      },
      {
        k: "D",
        t: "特别是上下班的时候",
      },
    ],
    a: "BDCA",
    full: "我们这些老外一到北京就会看到很多很多电动车，特别是上下班的时候，那么多的电动车在小汽车、公共汽车和行人中间穿来穿去，来来往往，让你感到既新奇又有点儿担心。",
    py: "Wǒmen zhèxiē lǎowài yí dào Běijīng jiù huì kàndào hěn duō hěn duō diàndòngchē, tèbié shì shàngxiàbān de shíhou, nàme duō de diàndòngchē zài xiǎoqìchē, gōnggòng qìchē hé xíngrén zhōngjiān chuān lái chuān qù, láilái wǎngwǎng, ràng nǐ gǎndào jì xīnqí yòu yǒudiǎnr dānxīn.",
    vi: "Những người nước ngoài như chúng tôi hễ đến Bắc Kinh là sẽ thấy rất nhiều xe điện, nhất là vào giờ đi làm và tan làm, nhiều xe điện như vậy len lỏi qua lại giữa ô tô con, xe buýt và người đi bộ, khiến bạn vừa thấy mới lạ vừa hơi lo.",
    note: "B nêu bối cảnh chung (一到北京就会看到…). D thu hẹp thời điểm (特别是…). C mô tả cảnh tượng cụ thể. A nêu cảm giác (让你感到…) nên đứng cuối vì cần có sự việc ở trước làm nguyên nhân.",
  },
  {
    sents: [
      {
        k: "A",
        t: "而是那些随处可见、满街跑的出租车",
      },
      {
        k: "B",
        t: "但我要说的是，最吸引我的还不是这些电动车",
      },
      {
        k: "C",
        t: "因为我下边要讲的这个故事跟这出租车有关系",
      },
      {
        k: "D",
        t: "虽然那满大街的电动车能把我吓了一跳",
      },
    ],
    a: "DBAC",
    full: "虽然那满大街的电动车能把我吓了一跳，但我要说的是，最吸引我的还不是这些电动车，而是那些随处可见、满街跑的出租车，因为我下边要讲的这个故事跟这出租车有关系。",
    py: "Suīrán nà mǎn dàjiē de diàndòngchē néng bǎ wǒ xià le yí tiào, dàn wǒ yào shuō de shì, zuì xīyǐn wǒ de hái bú shì zhèxiē diàndòngchē, érshì nàxiē suíchù kějiàn, mǎn jiē pǎo de chūzūchē, yīnwèi wǒ xiàbian yào jiǎng de zhège gùshi gēn zhè chūzūchē yǒu guānxi.",
    vi: "Tuy cả đường đầy xe điện cũng đủ làm tôi giật mình, nhưng điều tôi muốn nói là, thứ thu hút tôi nhất vẫn không phải những chiếc xe điện này, mà là những chiếc taxi thấy ở khắp nơi, chạy đầy phố, vì câu chuyện tôi sắp kể liên quan đến taxi.",
    note: "Cặp 虽然…但…: D (虽然) → B (但…最吸引我的还不是…). Vế B có 不是 nên A (而是…) nối tiếp ngay theo kiểu 不是…而是…. C (因为) giải thích lý do, đứng cuối.",
  },
];

export const EX7: Fix[] = [
  {
    wrong: "我很喜欢北京，大街上有很多树，很绿色。",
    a: "我很喜欢北京，大街上有很多树，很绿。",
    py: "Wǒ hěn xǐhuan Běijīng, dàjiē shang yǒu hěn duō shù, hěn lǜ.",
    vi: "Tôi rất thích Bắc Kinh, trên đường có rất nhiều cây, rất xanh.",
    note: "绿色 là danh từ (màu xanh lục), không đi với 很. Tính từ là 绿: 很绿. Cũng có thể nói 绿色的.",
  },
  {
    wrong: "中国的大街上到处充满了电动车。",
    a: "中国的大街上充满了电动车。",
    py: "Zhōngguó de dàjiē shang chōngmǎn le diàndòngchē.",
    vi: "Trên các đường phố Trung Quốc đầy ắp xe điện.",
    note: "充满 đã mang nghĩa đầy ắp khắp nơi, nên 到处 là thừa (lặp nghĩa). Bỏ 到处.",
  },
  {
    wrong: "我把房间干净了。",
    a: "我把房间打扫干净了。",
    py: "Wǒ bǎ fángjiān dǎsǎo gānjìng le.",
    vi: "Tôi đã dọn sạch phòng rồi.",
    note: "Câu chữ 把 cần có động từ: 把 + tân ngữ + động từ + bổ ngữ kết quả. 打扫 là động từ, 干净 làm bổ ngữ kết quả: 打扫干净.",
  },
  {
    wrong: "她毛病了，可是她不要去医院打打针。",
    a: "她病了，可是她不要去医院打打针。",
    py: "Tā bìng le, kěshì tā bú yào qù yīyuàn dǎdǎ zhēn.",
    vi: "Cô ấy bị bệnh rồi, nhưng cô ấy không muốn đến bệnh viện tiêm.",
    note: "毛病 là danh từ (bệnh, trục trặc), không dùng làm động từ. Động từ là 病 (bị bệnh). Bỏ 毛.",
  },
  {
    wrong: "这个星期末你想不想去旅行？",
    a: "这个周末你想不想去旅行？",
    py: "Zhège zhōumò nǐ xiǎng bu xiǎng qù lǚxíng?",
    vi: "Cuối tuần này bạn có muốn đi du lịch không?",
    note: "Tiếng Trung nói 周末 (cuối tuần), không nói 星期末. Đổi 星期末 thành 周末.",
  },
  {
    wrong: "我非常热爱我的女朋友。",
    a: "我非常爱我的女朋友。",
    py: "Wǒ fēicháng ài wǒ de nǚpéngyou.",
    vi: "Tôi rất yêu bạn gái tôi.",
    note: "热爱 dùng với đối tượng lớn lao, trừu tượng (祖国, 和平, 工作, 人民), không dùng cho người yêu. Với người thì nói 爱. Bỏ 热.",
  },
];

export const EX8A: Sit[] = [
  {
    s: "我们热爱和平。",
    py: "Wǒmen rè'ài hépíng.",
    vi: "Chúng tôi yêu chuộng hòa bình.",
    hint: "Khi nói về chiến tranh và hòa bình, hoặc giới thiệu quan điểm của nhân dân nước mình trong buổi giao lưu với bạn bè quốc tế.",
  },
  {
    s: "真是“瑞雪兆丰年”啊！",
    py: "Zhēn shì “ruìxuě zhào fēngnián” a!",
    vi: "Đúng là “tuyết lành báo hiệu năm được mùa” nhỉ!",
    hint: "Khi thấy tuyết rơi đầu mùa đông (như ở Bắc Kinh) và mọi người vui mừng, hy vọng năm sau được mùa. Đây là câu nói quen thuộc về tuyết, liên quan đến bài khóa về bốn mùa.",
  },
  {
    s: "我真羡慕他。",
    py: "Wǒ zhēn xiànmù tā.",
    vi: "Tôi thật ngưỡng mộ anh ấy.",
    hint: "Khi thấy người khác có điều mình mong muốn (học giỏi, được đi du học, đi nhiều nơi, gia đình hạnh phúc) và mình bày tỏ sự ngưỡng mộ.",
  },
];

export const EX8B: Say[] = [
  {
    q: "你和他/她在一个班学习了半年多，非常喜欢他/她。",
    qpy: "Nǐ hé tā zài yí ge bān xuéxí le bàn nián duō, fēicháng xǐhuan tā.",
    qvi: "Bạn và anh ấy/cô ấy học cùng lớp hơn nửa năm, rất thích anh ấy/cô ấy.",
    word: {
      zh: "爱上",
      py: "àishàng",
    },
    sample: "我和他在一个班学习了半年多，我爱上他了。",
    py: "Wǒ hé tā zài yí ge bān xuéxí le bàn nián duō, wǒ àishàng tā le.",
    vi: "Tôi và anh ấy học cùng lớp hơn nửa năm, tôi đã phải lòng anh ấy.",
    note: "爱上 + người = phải lòng, bắt đầu yêu ai. 上 chỉ trạng thái mới bắt đầu.",
  },
  {
    q: "你很喜欢一个地方/一份工作/一个学校。",
    qpy: "Nǐ hěn xǐhuan yí ge dìfang / yí fèn gōngzuò / yí ge xuéxiào.",
    qvi: "Bạn rất thích một nơi chốn / một công việc / một ngôi trường.",
    word: {
      zh: "向往",
      py: "xiàngwǎng",
    },
    sample: "我很向往北京的大学，希望将来能去那里学习。",
    py: "Wǒ hěn xiàngwǎng Běijīng de dàxué, xīwàng jiānglái néng qù nàlǐ xuéxí.",
    vi: "Tôi rất hướng tới các trường đại học ở Bắc Kinh, hy vọng sau này có thể đến đó học.",
    note: "向往 + nơi chốn / cuộc sống / công việc: khao khát hướng tới điều tốt đẹp mà mình chưa có.",
  },
];

export const TITLES: Record<string, { t: string; s: string }> = {
  "3": { t: "3. 选词填空", s: "Chọn từ trong khung điền vào chỗ trống" },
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
  "8": {
    t: "8. 情景表达",
    s: "Ngôn ngữ và tình huống (bài mở, sách không có đáp án, phần gợi ý do mình soạn)",
  },
};

export const KEYS = ["3", "4", "5", "6", "7", "8"];
