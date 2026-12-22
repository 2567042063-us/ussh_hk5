import LessonViewer, { Lesson } from "../../LessonViewer";

const lesson: Lesson = {
  unit: "第五单元 · Đơn nguyên 5",
  title: "四、望子成龙",
  titlePy: "Wàng zǐ chéng lóng",
  titleVi: "Mong con thành tài",
  paras: [
    [
      {
        zh: "由于计划生育政策的实行,中国的独生子女家庭越来越多了。",
        py: "Yóuyú jìhuà shēngyù zhèngcè de shíxíng, Zhōngguó de dúshēng zǐnǚ jiātíng yuèláiyuè duō le.",
        vi: "Nhờ việc thực thi chính sách kế hoạch hoá sinh đẻ, số gia đình con một ở Trung Quốc ngày càng nhiều.",
      },
      {
        zh: "年轻的父母们在关心孩子的生活和健康的同时,也开始注意对子女的智力开发。",
        py: "Niánqīng de fùmǔmen zài guānxīn háizi de shēnghuó hé jiànkāng de tóngshí, yě kāishǐ zhùyì duì zǐnǚ de zhìlì kāifā.",
        vi: "Các bậc phụ huynh trẻ vừa quan tâm đến đời sống và sức khoẻ của con, vừa bắt đầu chú ý phát triển trí tuệ cho con cái.",
      },
      {
        zh: "近几年的“艺术热”、“家教热”以及各种各样的启蒙“训练班热”就很能说明问题。",
        py: "Jìn jǐ nián de “yìshù rè”, “jiājiào rè” yǐjí gèzhǒng gèyàng de qǐméng “xùnliànbān rè” jiù hěn néng shuōmíng wèntí.",
        vi: "Những “cơn sốt nghệ thuật”, “cơn sốt gia sư” cùng đủ loại “lớp rèn luyện khai tâm” mấy năm gần đây đã nói rõ điều đó.",
      },
      {
        zh: "家长们认为,将来社会上的竞争一定会越来越激烈,从小培养孩子的某种特长,让孩子得到全面发展是做父母的一种责任。",
        py: "Jiāzhǎngmen rènwéi, jiānglái shèhuì shàng de jìngzhēng yídìng huì yuèláiyuè jīliè, cóng xiǎo péiyǎng háizi de mǒu zhǒng tècháng, ràng háizi dédào quánmiàn fāzhǎn shì zuò fùmǔ de yì zhǒng zérèn.",
        vi: "Phụ huynh cho rằng tương lai cạnh tranh ngoài xã hội chắc chắn sẽ ngày càng gay gắt; bồi dưỡng năng khiếu từ nhỏ, giúp con phát triển toàn diện là trách nhiệm của cha mẹ.",
      },
      {
        zh: "一些父母为了孩子的前途,几乎投入了自己所有的精力和财力。",
        py: "Yìxiē fùmǔ wèile háizi de qiántú, jīhū tóurù le zìjǐ suǒyǒu de jīnglì hé cáilì.",
        vi: "Một số cha mẹ vì tương lai của con gần như dồn hết toàn bộ tinh lực và tài chính của mình.",
      },
    ],
    [
      {
        zh: "从大中城市到富裕起来的乡村,越来越多的家长认为,培养孩子对艺术的爱好,是开发智力的重要方面。",
        py: "Cóng dà zhōng chéngshì dào fùyù qǐlái de xiāngcūn, yuèláiyuè duō de jiāzhǎng rènwéi, péiyǎng háizi duì yìshù de àihào, shì kāifā zhìlì de zhòngyào fāngmiàn.",
        vi: "Từ các thành phố lớn, vừa cho đến vùng nông thôn đang giàu lên, ngày càng nhiều phụ huynh tin rằng bồi dưỡng niềm yêu thích nghệ thuật là khía cạnh quan trọng để phát triển trí tuệ.",
      },
      {
        zh: "因此,让孩子具备一门艺术特长,已经成为大多数父母的一种愿望。",
        py: "Yīncǐ, ràng háizi jùbèi yì mén yìshù tècháng, yǐjīng chéngwéi dàduōshù fùmǔ de yì zhǒng yuànwàng.",
        vi: "Do đó, để con có một năng khiếu nghệ thuật đã trở thành mong ước của đa số bậc cha mẹ.",
      },
      {
        zh: "一到周末,就有许许多多的孩子被家长领着,去参加各种各样的培训班。",
        py: "Yí dào zhōumò, jiù yǒu xǔxǔ duōduō de háizi bèi jiāzhǎng lǐngzhe, qù cānjiā gèzhǒng gèyàng de péixùnbān.",
        vi: "Cứ đến cuối tuần là có rất nhiều trẻ em được bố mẹ dẫn đi tham gia đủ loại lớp bồi dưỡng.",
      },
      {
        zh: "过去一般中国家庭很少购买的各种中高档乐器也开始迅速进入普通老百姓的家庭。",
        py: "Guòqù yìbān Zhōngguó jiātíng hěn shǎo gòumǎi de gèzhǒng zhōng gāodàng yuèqì yě kāishǐ xùnsù jìnrù pǔtōng lǎobǎixìng de jiātíng.",
        vi: "Những nhạc cụ trung và cao cấp mà trước đây gia đình Trung Quốc bình thường hiếm khi mua cũng bắt đầu nhanh chóng đi vào nhà người dân thường.",
      },
      {
        zh: "仅天津市、北京市,近几年就卖出钢琴10万架以上,其中大多数是为孩子学琴而购买的。",
        py: "Jǐn Tiānjīn shì, Běijīng shì, jìn jǐ nián jiù màichū gāngqín shí wàn jià yǐshàng, qízhōng dàduōshù shì wèi háizi xué qín ér gòumǎi de.",
        vi: "Chỉ riêng Thiên Tân và Bắc Kinh, mấy năm gần đây đã bán ra hơn 100.000 cây đàn piano, đa số mua cho con học đàn.",
      },
    ],
    [
      {
        zh: "家长们望子成龙的愿望是非常好的。",
        py: "Jiāzhǎngmen wàng zǐ chéng lóng de yuànwàng shì fēicháng hǎo de.",
        vi: "Mong ước con cái thành tài của các bậc cha mẹ là rất tốt đẹp.",
      },
      {
        zh: "但是,不管学什么,对孩子来说,最宝贵的是健康、活泼、自然的天性,这种天性如果失去就很难再找回来了。",
        py: "Dànshì, bùguǎn xué shénme, duì háizi lái shuō, zuì bǎoguì de shì jiànkāng, huópo, zìrán de tiānxìng, zhè zhǒng tiānxìng rúguǒ shīqù jiù hěn nán zài zhǎo huílái le.",
        vi: "Thế nhưng dù học gì đi nữa, với trẻ nhỏ điều quý giá nhất là bản tính khoẻ mạnh, hoạt bát, tự nhiên; nếu đánh mất bản tính đó thì rất khó tìm lại được.",
      },
    ],
  ],
  vocab: [
    {
      zh: "望子成龙",
      py: "wàng zǐ chéng lóng",
      hv: "vọng tử thành long",
      vi: "mong con thành rồng (thành đạt, có thành tựu)",
      syn: "—",
    },
    {
      zh: "智力开发",
      py: "zhìlì kāifā",
      hv: "trí lực khai phát",
      vi: "phát triển, khơi dậy trí tuệ",
      syn: "开发智力",
    },
    {
      zh: "……热",
      py: "…… rè",
      hv: "nhiệt",
      vi: "cơn sốt, trào lưu được mọi người quan tâm",
      syn: "热潮",
    },
    {
      zh: "家教",
      py: "jiājiào",
      hv: "gia giáo",
      vi: "gia sư (dạy kèm tại nhà)",
      syn: "家庭教师",
    },
    {
      zh: "启蒙",
      py: "qǐméng",
      hv: "khải mông",
      vi: "vỡ lòng, khai tâm, nhập môn",
      syn: "入门",
    },
    {
      zh: "竞争",
      py: "jìngzhēng",
      hv: "cạnh tranh",
      vi: "cạnh tranh, tranh đua vì lợi ích nào đó",
      syn: "角逐",
    },
    {
      zh: "激烈",
      py: "jīliè",
      hv: "kích liệt",
      vi: "gay gắt, khốc liệt",
      syn: "剧烈",
    },
    {
      zh: "特长",
      py: "tècháng",
      hv: "đặc trường",
      vi: "sở trường, năng khiếu đặc biệt",
      syn: "专长",
    },
    {
      zh: "前途",
      py: "qiántú",
      hv: "tiền đồ",
      vi: "tương lai, tiền đồ",
      syn: "未来, 前程",
    },
    {
      zh: "投入",
      py: "tóurù",
      hv: "đầu nhập",
      vi: "đầu tư, dồn vào (sức lực, tiền bạc)",
      syn: "投放, 付出",
    },
    {
      zh: "精力",
      py: "jīnglì",
      hv: "tinh lực",
      vi: "tinh lực (sức lực tinh thần và thể chất)",
      syn: "精神和体力",
    },
    {
      zh: "财力",
      py: "cáilì",
      hv: "tài lực",
      vi: "sức mạnh kinh tế, tài chính",
      syn: "经济力量",
    },
    {
      zh: "富裕",
      py: "fùyù",
      hv: "phú dụ",
      vi: "giàu có, sung túc",
      syn: "富足, 富有",
    },
    {
      zh: "具备",
      py: "jùbèi",
      hv: "cụ bị",
      vi: "có được, hội đủ (điều kiện, khả năng)",
      syn: "拥有, 具有",
    },
    {
      zh: "老百姓",
      py: "lǎobǎixìng",
      hv: "lão bách tính",
      vi: "người dân bình thường",
      syn: "普通人",
    },
    {
      zh: "宝贵",
      py: "bǎoguì",
      hv: "bảo quý",
      vi: "quý báu, quý giá",
      syn: "珍贵",
    },
    {
      zh: "天性",
      py: "tiānxìng",
      hv: "thiên tính",
      vi: "bản tính tự nhiên, tính cách bẩm sinh",
      syn: "本性",
    },
  ],
  usage: {
    望子成龙:
      "Thành ngữ: cha mẹ mong con cái tương lai thành người tài giỏi, có thành tựu.",
    "……热":
      "Hậu tố chỉ trào lưu nóng được xã hội quan tâm: 艺术热, 家教热, 汉语热.",
    精力: "Bao gồm cả tinh thần lẫn thể lực: 投入所有的精力和财力.",
    财力: "Khả năng/nguồn lực kinh tế, tài chính.",
    天性: "Tính cách, đặc điểm tự nhiên vốn có từ khi sinh ra: 健康、活泼、自然的天性.",
  },
  ex1: [
    {
      q: "智力开发",
      py: "zhìlì kāifā",
      vi: "phát triển trí tuệ",
      a: 2,
      opts: [
        [
          "开始发现孩子聪明的能力",
          "kāishǐ fāxiàn háizi cōngming de nénglì",
          "Bắt đầu phát hiện sự thông minh của trẻ",
        ],
        [
          "看一看孩子聪明不聪明",
          "kàn yi kàn háizi cōngming bù cōngming",
          "Xem thử trẻ có thông minh không",
        ],
        [
          "发现孩子的才能,让他得到发展",
          "fāxiàn háizi de cáinéng, ràng tā dédào fāzhǎn",
          "Phát hiện tài năng của trẻ và giúp nó phát triển",
        ],
        [
          "发现孩子的能力后开始利用",
          "fāxiàn háizi de nénglì hòu kāishǐ lìyòng",
          "Phát hiện năng lực của trẻ rồi bắt đầu tận dụng",
        ],
      ],
    },
    {
      q: "……热",
      py: "…… rè",
      vi: "cơn sốt / trào lưu",
      a: 1,
      opts: [
        ["温度非常高", "wēndù fēicháng gāo", "Nhiệt độ rất cao"],
        [
          "人们都关心的方面",
          "rénmen dōu guānxīn de fāngmiàn",
          "Lĩnh vực mà mọi người đều quan tâm",
        ],
        ["非常热闹", "fēicháng rènao", "Rất náo nhiệt"],
        [
          "非常喜欢某种情况",
          "fēicháng xǐhuan mǒu zhǒng qíngkuàng",
          "Rất thích tình huống nào đó",
        ],
      ],
    },
    {
      q: "竞争",
      py: "jìngzhēng",
      vi: "cạnh tranh",
      a: 0,
      opts: [
        [
          "为了某种利益和别人争胜",
          "wèile mǒu zhǒng lìyì hé biérén zhēngshèng",
          "Vì một lợi ích nào đó mà tranh thắng với người khác",
        ],
        [
          "为了某种利益和别人争论",
          "wèile mǒu zhǒng lìyì hé biérén zhēnglùn",
          "Vì lợi ích mà tranh luận với người khác",
        ],
        [
          "很多人参加的比赛",
          "hěn duō rén cānjiā de bǐsài",
          "Cuộc thi có nhiều người tham gia",
        ],
        ["争取胜利", "zhēngqǔ shènglì", "Giành lấy thắng lợi"],
      ],
    },
    {
      q: "特长",
      py: "tècháng",
      vi: "sở trường, năng khiếu",
      a: 3,
      opts: [
        ["特别的地方", "tèbié de dìfang", "Điểm đặc biệt"],
        ["特别高的水平", "tèbié gāo de shuǐpíng", "Trình độ đặc biệt cao"],
        ["特别的长度", "tèbié de chángdù", "Độ dài đặc biệt"],
        ["特有的才能", "tèyǒu de cáinéng", "Tài năng riêng có, sở trường"],
      ],
    },
    {
      q: "精力",
      py: "jīnglì",
      vi: "tinh lực",
      a: 2,
      opts: [
        ["精神力量", "jīngshén lìliang", "Sức mạnh tinh thần"],
        ["身体力量", "shēntǐ lìliang", "Sức mạnh thể chất"],
        ["精神和体力", "jīngshén hé tǐlì", "Tinh thần và thể lực"],
        ["时间和生命", "shíjiān hé shēngmìng", "Thời gian và sinh mệnh"],
      ],
    },
    {
      q: "财力",
      py: "cáilì",
      vi: "tài lực, khả năng tài chính",
      a: 3,
      opts: [
        ["财产", "cáichǎn", "Tài sản"],
        ["才能", "cáinéng", "Tài năng"],
        ["钱的作用", "qián de zuòyòng", "Tác dụng của tiền"],
        ["经济力量", "jīngjì lìliang", "Sức mạnh kinh tế"],
      ],
    },
    {
      q: "富裕",
      py: "fùyù",
      vi: "giàu có, dư dả",
      a: 0,
      opts: [
        ["财物充足", "cáiwù chōngzú", "Tiền của vật chất đầy đủ"],
        ["东西很多", "dōngxi hěn duō", "Đồ đạc rất nhiều"],
        ["足够多", "zúgòu duō", "Đủ nhiều"],
        ["经济发展", "jīngjì fāzhǎn", "Kinh tế phát triển"],
      ],
    },
    {
      q: "老百姓",
      py: "lǎobǎixìng",
      vi: "người dân thường",
      a: 3,
      opts: [
        ["老人和孩子", "lǎorén hé háizi", "Người già và trẻ nhỏ"],
        ["大家", "dàjiā", "Mọi người"],
        ["特别的人", "tèbié de rén", "Người đặc biệt"],
        ["普通人", "pǔtōng rén", "Người bình thường"],
      ],
    },
    {
      q: "天性",
      py: "tiānxìng",
      vi: "bản tính tự nhiên",
      a: 0,
      opts: [
        [
          "生来就有的性格",
          "shēnglái jiù yǒu de xìnggé",
          "Tính cách có sẵn từ khi sinh ra",
        ],
        ["普通的性格", "pǔtōng de xìnggé", "Tính cách bình thường"],
        [
          "经过人们改变的性格",
          "jīngguò rénmen gǎibiàn de xìnggé",
          "Tính cách đã qua thay đổi",
        ],
        ["不自然的性格", "bú zìrán de xìnggé", "Tính cách không tự nhiên"],
      ],
    },
  ],
  ex2: [
    {
      q: "年轻的父母们",
      py: "Niánqīng de fùmǔmen",
      vi: "Các bậc phụ huynh trẻ",
      a: 1,
      opts: [
        [
          "只注意对子女的智力开发",
          "zhǐ zhùyì duì zǐnǚ de zhìlì kāifā",
          "Chỉ chú ý phát triển trí tuệ cho con",
        ],
        [
          "希望孩子在将来的竞争中获得胜利",
          "xīwàng háizi zài jiānglái de jìngzhēng zhōng huòdé shènglì",
          "Mong con chiến thắng trong sự cạnh tranh tương lai",
        ],
        [
          "花费了自己所有的精力和财力",
          "huāfèi le zìjǐ suǒyǒu de jīnglì hé cáilì",
          "Đã tiêu hết toàn bộ tinh lực và tài chính",
        ],
        ["让孩子学习钢琴", "ràng háizi xuéxí gāngqín", "Cho con học đàn piano"],
      ],
    },
    {
      q: "课文第一自然段的内容是",
      py: "Kèwén dì-yī zìránduàn de nèiróng shì",
      vi: "Nội dung đoạn 1 của bài khoá là",
      a: 3,
      opts: [
        [
          "说明中国独生子女家庭越来越多的原因",
          "shuōmíng Zhōngguó dúshēng zǐnǚ jiātíng yuèláiyuè duō de yuányīn",
          "Nêu lý do gia đình con một ở Trung Quốc ngày càng nhiều",
        ],
        [
          "年轻父母为孩子花费了大量的精力和财力",
          "niánqīng fùmǔ wèi háizi huāfèi le dàliàng de jīnglì hé cáilì",
          "Phụ huynh trẻ tốn nhiều sức lực và tiền của cho con",
        ],
        [
          "现在父母的责任是让孩子具有某种特长",
          "xiànzài fùmǔ de zérèn shì ràng háizi jùyǒu mǒu zhǒng tècháng",
          "Trách nhiệm của cha mẹ nay là giúp con có năng khiếu",
        ],
        [
          "父母不但关心孩子的健康,也关心孩子的智力发展",
          "fùmǔ búdàn guānxīn háizi de jiànkāng, yě guānxīn háizi de zhìlì fāzhǎn",
          "Cha mẹ không chỉ quan tâm sức khoẻ mà còn quan tâm phát triển trí tuệ của con",
        ],
      ],
    },
    {
      q: "各种中高档乐器开始进入普通老百姓的家庭,是因为",
      py: "Gèzhǒng zhōng gāodàng yuèqì kāishǐ jìnrù pǔtōng lǎobǎixìng de jiātíng, shì yīnwèi",
      vi: "Nhạc cụ trung và cao cấp đi vào gia đình người dân thường là vì",
      a: 2,
      opts: [
        [
          "过去普通老百姓的家庭中没有中高档乐器",
          "guòqù pǔtōng lǎobǎixìng de jiātíng zhōng méiyǒu zhōng gāodàng yuèqì",
          "Trước đây nhà dân thường không có nhạc cụ trung cao cấp",
        ],
        [
          "过去普通老百姓的家庭中只有低档乐器",
          "guòqù pǔtōng lǎobǎixìng de jiātíng zhōng zhǐyǒu dīdàng yuèqì",
          "Trước đây nhà dân thường chỉ có nhạc cụ rẻ tiền",
        ],
        [
          "父母希望通过学习音乐培养孩子对艺术的爱好",
          "fùmǔ xīwàng tōngguò xuéxí yīnyuè péiyǎng háizi duì yìshù de àihào",
          "Cha mẹ mong qua việc học nhạc bồi dưỡng niềm yêu thích nghệ thuật cho con",
        ],
        [
          "父母认为中高档乐器是开发孩子智力的重要方面",
          "fùmǔ rènwéi zhōng gāodàng yuèqì shì kāifā háizi zhìlì de zhòngyào fāngmiàn",
          "Cha mẹ cho rằng nhạc cụ trung cao cấp giúp khai phá trí tuệ",
        ],
      ],
    },
    {
      q: "“望子成龙”的意思是:希望孩子将来成为",
      py: "“Wàng zǐ chéng lóng” de yìsi shì: xīwàng háizi jiānglái chéngwéi",
      vi: "“Vọng tử thành long” nghĩa là: mong con tương lai trở thành",
      a: 2,
      opts: [
        ["一条龙", "yì tiáo lóng", "Một con rồng"],
        ["一个特别的人", "yí gè tèbié de rén", "Một người đặc biệt"],
        [
          "一个有成就的人",
          "yí gè yǒu chéngjiù de rén",
          "Một người có thành tựu, thành tài",
        ],
        [
          "一个不一般的人",
          "yí gè bù yìbān de rén",
          "Một người không bình thường",
        ],
      ],
    },
    {
      q: "课文第三自然段的意思是",
      py: "Kèwén dì-sān zìránduàn de yìsi shì",
      vi: "Ý của đoạn 3 bài khoá là",
      a: 3,
      opts: [
        [
          "家长们必须望子成龙",
          "jiāzhǎngmen bìxū wàng zǐ chéng lóng",
          "Phụ huynh nhất định phải mong con thành tài",
        ],
        [
          "望子成龙会使孩子没有天性",
          "wàng zǐ chéng lóng huì shǐ háizi méiyǒu tiānxìng",
          "Mong con thành tài làm trẻ mất bản tính",
        ],
        [
          "望子成龙的家长应该把孩子最宝贵的东西找回来",
          "wàng zǐ chéng lóng de jiāzhǎng yīnggāi bǎ háizi zuì bǎoguì de dōngxi zhǎo huílái",
          "Phụ huynh nên tìm lại thứ quý giá nhất của trẻ",
        ],
        [
          "望子成龙的家长要注意保护孩子的天性",
          "wàng zǐ chéng lóng de jiāzhǎng yào zhùyì bǎohù háizi de tiānxìng",
          "Phụ huynh mong con thành tài cần chú ý bảo vệ bản tính tự nhiên của trẻ",
        ],
      ],
    },
  ],
  ex3: [
    {
      q: "计划生育政策的实行使中国的独生子女越来越多。",
      py: "Jìhuà shēngyù zhèngcè de shíxíng shǐ Zhōngguó de dúshēng zǐnǚ yuèláiyuè duō.",
      vi: "Việc thực thi chính sách kế hoạch hoá sinh đẻ làm con một ngày càng nhiều.",
      a: true,
      why: "Khớp ngay câu đầu bài.",
    },
    {
      q: "独生子女得到父母各方面的关心。",
      py: "Dúshēng zǐnǚ dédào fùmǔ gè fāngmiàn de guānxīn.",
      vi: "Con một nhận được sự quan tâm mọi mặt từ cha mẹ.",
      a: true,
      why: "Cha mẹ vừa lo đời sống, sức khoẻ, vừa đầu tư phát triển trí tuệ, năng khiếu.",
    },
    {
      q: "父母的责任是让孩子学习艺术。",
      py: "Fùmǔ de zérèn shì ràng háizi xuéxí yìshù.",
      vi: "Trách nhiệm của cha mẹ là cho con học nghệ thuật.",
      a: false,
      why: "Bài nói trách nhiệm là bồi dưỡng sở trường nào đó (某种特长) và phát triển toàn diện, không chỉ riêng nghệ thuật.",
    },
    {
      q: "父母都希望自己的孩子超过别人。",
      py: "Fùmǔ dōu xīwàng zìjǐ de háizi chāoguò biérén.",
      vi: "Cha mẹ đều mong con mình vượt trội hơn người khác.",
      a: true,
      why: "Đúng với tinh thần “望子成龙” và lo ngại cạnh tranh xã hội ngày càng gay gắt.",
    },
    {
      q: "越来越多的家长认为学习钢琴可以增强竞争能力。",
      py: "Yuèláiyuè duō de jiāzhǎng rènwéi xuéxí gāngqín kěyǐ zēngqiáng jìngzhēng nénglì.",
      vi: "Ngày càng nhiều phụ huynh cho rằng học piano giúp tăng sức cạnh tranh.",
      a: false,
      why: "Phụ huynh cho rằng bồi dưỡng yêu thích nghệ thuật giúp *phát triển trí tuệ* (开发智力), không nói riêng piano để tăng sức cạnh tranh.",
    },
    {
      q: "作者的态度是望子成龙不要太过分。",
      py: "Zuòzhě de tàidù shì wàng zǐ chéng lóng búyào tài guòfèn.",
      vi: "Thái độ của tác giả là mong con thành tài nhưng đừng quá mức.",
      a: true,
      why: "Tác giả khẳng định mong muốn tốt đẹp, nhưng nhắc nhở đừng đánh mất bản tính khoẻ mạnh, hoạt bát, tự nhiên của trẻ.",
    },
  ],
  extras: [
    {
      kind: "fill",
      label: "练习(四) 填空",
      items: [
        {
          parts: ["家长们认为,将来社会上的", "一定会越来越", "。"],
          answers: ["竞争", "激烈"],
          py: "Jiāzhǎngmen rènwéi, jiānglái shèhuì shàng de jìngzhēng yídìng huì yuèláiyuè jīliè.",
          vi: "Phụ huynh cho rằng tương lai cạnh tranh trong xã hội chắc chắn sẽ ngày càng gay gắt.",
        },
        {
          parts: ["一些父母为了孩子的前途,几乎", "了自己所有的", "和", "。"],
          answers: ["投入", "精力", "财力"],
          py: "Yìxiē fùmǔ wèile háizi de qiántú, jīhū tóurù le zìjǐ suǒyǒu de jīnglì hé cáilì.",
          vi: "Một số cha mẹ vì tương lai của con gần như dồn hết toàn bộ tinh lực và tài chính.",
        },
        {
          parts: [
            "家长们",
            "的愿望是非常好的。但是,不管学什么,对孩子来说,最宝贵的是",
            "、",
            "、",
            "的天性。",
          ],
          answers: ["望子成龙", "健康", "活泼", "自然"],
          py: "Jiāzhǎngmen wàng zǐ chéng lóng de yuànwàng shì fēicháng hǎo de. Dànshì, bùguǎn xué shénme, duì háizi lái shuō, zuì bǎoguì de shì jiànkāng, huópo, zìrán de tiānxìng.",
          vi: "Mong ước con thành tài của cha mẹ là rất tốt. Nhưng dù học gì đi nữa, với trẻ nhỏ quý giá nhất là bản tính khoẻ mạnh, hoạt bát, tự nhiên.",
        },
      ],
    },
    {
      kind: "qa",
      label: "练习(五) 回答问题",
      items: [
        {
          q: "中国为什么会有这么多望子成龙的家长?",
          qp: "Zhōngguó wèishénme huì yǒu zhème duō wàng zǐ chéng lóng de jiāzhǎng?",
          qv: "Vì sao Trung Quốc có nhiều phụ huynh mong con thành tài đến vậy?",
          a: "一方面,由于计划生育政策的实行,独生子女家庭越来越多,父母把全部希望寄托在孩子身上;另一方面,家长认为将来社会竞争会越来越激烈,所以从小投入精力、财力培养孩子的特长。",
          py: "Yì fāngmiàn, yóuyú jìhuà shēngyù zhèngcè de shíxíng, dúshēng zǐnǚ jiātíng yuèláiyuè duō, fùmǔ bǎ quánbù xīwàng jìtuō zài háizi shēnshang; lìng yì fāngmiàn, jiāzhǎng rènwéi jiānglái shèhuì jìngzhēng huì yuèláiyuè jīliè, suǒyǐ cóng xiǎo tóurù jīnglì, cáilì péiyǎng háizi de tècháng.",
          vi: "Một mặt do thực hiện chính sách kế hoạch hoá sinh đẻ nên gia đình con một ngày càng nhiều, cha mẹ gửi gắm hết hy vọng vào con; mặt khác cha mẹ lo cạnh tranh xã hội ngày càng gay gắt nên đầu tư tinh lực, tiền của bồi dưỡng năng khiếu từ nhỏ.",
        },
        {
          q: "各种“热”说明了什么问题?",
          qp: "Gèzhǒng “rè” shuōmíng le shénme wèntí?",
          qv: "Các “cơn sốt” nói lên vấn đề gì?",
          a: "说明年轻父母们在关心孩子生活和健康的同时,也非常重视子女的智力开发和全面发展,愿意为孩子学习投入大量时间和金钱。",
          py: "Shuōmíng niánqīng fùmǔmen zài guānxīn háizi shēnghuó hé jiànkāng de tóngshí, yě fēicháng zhòngshì zǐnǚ de zhìlì kāifā hé quánmiàn fāzhǎn, yuànyì wèi háizi xuéxí tóurù dàliàng shíjiān hé jīnqián.",
          vi: "Cho thấy các phụ huynh trẻ ngoài việc chăm lo đời sống, sức khoẻ còn rất coi trọng phát triển trí tuệ và phát triển toàn diện cho con, sẵn sàng đầu tư nhiều thời gian và tiền bạc cho việc học của con.",
        },
        {
          q: "你认为对于孩子来说最宝贵的是什么?",
          qp: "Nǐ rènwéi duìyú háizi lái shuō zuì bǎoguì de shì shénme?",
          qv: "Theo bạn điều quý giá nhất đối với trẻ nhỏ là gì?",
          a: "我认为对孩子来说,最宝贵的是健康、活泼、自然的天性和快乐的童年。在培养特长的同时,应该尊重孩子的兴趣,不要给他们太大的压力。(开放性问题)",
          py: "Wǒ rènwéi duì háizi lái shuō, zuì bǎoguì de shì jiànkāng, huópo, zìrán de tiānxìng hé kuàilè de tóngnián. Zài péiyǎng tècháng de tóngshí, yīnggāi zūnzhòng háizi de xìngqù, búyào gěi tāmen tài dà de yālì.",
          vi: "Tôi cho rằng điều quý giá nhất với trẻ nhỏ là bản tính khoẻ mạnh, hoạt bát, tự nhiên và tuổi thơ vui vẻ. Khi bồi dưỡng năng khiếu nên tôn trọng hứng thú của trẻ, không tạo áp lực quá lớn. (Câu hỏi mở.)",
        },
      ],
    },
  ],
};

export default function Lesson4() {
  return <LessonViewer lesson={lesson} />;
}
