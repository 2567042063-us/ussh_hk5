import LessonViewer, { Lesson } from "../../LessonViewer";

const lesson: Lesson = {
  unit: "第五单元 · Đơn nguyên 5",
  title: "二、小孩子就是皇帝",
  titlePy: "Xiǎoháizi jiùshì huángdì",
  titleVi: "Trẻ con chính là hoàng đế",
  paras: [
    [
      {
        zh: "古代有个国王对自己的大臣说:",
        py: "Gǔdài yǒu gè guówáng duì zìjǐ de dàchén shuō:",
        vi: "Thời xưa có một vị quốc vương nói với đại thần của mình:",
      },
      {
        zh: "“我是世界上最厉害的人,难道会有人比我更厉害吗?”",
        py: "“Wǒ shì shìjiè shàng zuì lìhai de rén, nándào huì yǒu rén bǐ wǒ gèng lìhai ma?”",
        vi: "“Ta là người lợi hại nhất thế giới, lẽ nào lại có ai lợi hại hơn ta sao?”",
      },
    ],
    [
      {
        zh: "大臣站起身恭恭敬敬地回答:",
        py: "Dàchén zhàn qǐshēn gōnggōng jìngjìng de huídá:",
        vi: "Đại thần đứng dậy cung kính trả lời:",
      },
      {
        zh: "“伟大的国王啊,您的威力是有限的。”",
        py: "“Wěidà de guówáng a, nín de wēilì shì yǒuxiàn de.”",
        vi: "“Tâu quốc vương vĩ đại, uy lực của ngài là có hạn ạ.”",
      },
    ],
    [
      {
        zh: "国王听完非常气愤:",
        py: "Guówáng tīng wán fēicháng qìfèn:",
        vi: "Quốc vương nghe xong vô cùng tức giận:",
      },
      {
        zh: "“哼!大臣,在这个世界上,我想杀死谁,就杀死谁。我想把谁关到监狱里,就把谁关到监狱里。你说说,还有谁的威力比我更大?”",
        py: "“Hēng! Dàchén, zài zhège shìjiè shàng, wǒ xiǎng shāsǐ shéi, jiù shāsǐ shéi. Wǒ xiǎng bǎ shéi guān dào jiānyù lǐ, jiù bǎ shéi guān dào jiānyù lǐ. Nǐ shuōshuo, hái yǒu shéi de wēilì bǐ wǒ gèng dà?”",
        vi: "“Hừ! Đại thần, trên thế giới này ta muốn giết ai thì giết người đó, muốn nhốt ai vào ngục thì nhốt người đó. Ngươi nói xem còn ai uy lực lớn hơn ta?”",
      },
    ],
    [
      {
        zh: "于是,大臣把国王的小儿子领到了他的面前。",
        py: "Yúshì, dàchén bǎ guówáng de xiǎo érzi lǐngdào le tā de miànqián.",
        vi: "Thế là đại thần dẫn cậu con trai út của quốc vương đến trước mặt ông.",
      },
      {
        zh: "小儿子哼哼唧唧地说:“爸爸,我要喝水。”",
        py: "Xiǎo érzi hēngheng jījī de shuō: “Bàba, wǒ yào hē shuǐ.”",
        vi: "Cậu con trai út nhõng nhẽo rên rỉ: “Bố ơi, con muốn uống nước.”",
      },
    ],
    [
      {
        zh: "国王一看见他的宝贝儿子,马上露出了笑容。",
        py: "Guówáng yí kànjiàn tā de bǎobèi érzi, mǎshàng lùchū le xiàoróng.",
        vi: "Quốc vương vừa trông thấy đứa con cưng liền nở nụ cười ngay.",
      },
      {
        zh: "他手忙脚乱地从宝座上站起来,把水端给孩子。",
        py: "Tā shǒumáng jiǎoluàn de cóng bǎozuò shàng zhàn qǐlái, bǎ shuǐ duāngěi háizi.",
        vi: "Ông luống cuống đứng bật dậy khỏi ngai vàng, bưng nước đưa cho con.",
      },
      {
        zh: "大臣坐在一边只是心里发笑。",
        py: "Dàchén zuò zài yìbiān zhǐshì xīnlǐ fāxiào.",
        vi: "Đại thần ngồi một bên chỉ cười thầm trong bụng.",
      },
    ],
    [
      {
        zh: "“爸爸,我想喝牛奶!”小儿子又哭着说。",
        py: "“Bàba, wǒ xiǎng hē niúnǎi!” Xiǎo érzi yòu kūzhe shuō.",
        vi: "“Bố ơi, con muốn uống sữa!” cậu con trai út lại khóc lóc nói.",
      },
      {
        zh: "国王马上命人去取牛奶。",
        py: "Guówáng mǎshàng mìng rén qù qǔ niúnǎi.",
        vi: "Quốc vương lập tức ra lệnh cho người đi lấy sữa.",
      },
      {
        zh: "牛奶送来了,国王亲自把它倒好,端到儿子面前。",
        py: "Niúnǎi sòng lái le, guówáng qīnzì bǎ tā dàohǎo, duāndào érzi miànqián.",
        vi: "Sữa được mang tới, quốc vương tự tay rót sẵn rồi bưng đến trước mặt con.",
      },
    ],
    [
      {
        zh: "“爸爸,给牛奶里掺些水。”小儿子含含糊糊地说。",
        py: "“Bàba, gěi niúnǎi lǐ chān xiē shuǐ.” Xiǎo érzi hánhán hūhū de shuō.",
        vi: "“Bố ơi, pha thêm ít nước vào sữa đi.” Cậu con út nói lè nhè không rõ.",
      },
      {
        zh: "“什么?”国王不明白儿子要干什么。",
        py: "“Shénme?” Guówáng bù míngbai érzi yào gàn shénme.",
        vi: "“Cái gì cơ?” Quốc vương không hiểu con muốn làm gì.",
      },
      {
        zh: "“我要嘛!我要嘛!”儿子开始撒娇。",
        py: "“Wǒ yào ma! Wǒ yào ma!” Érzi kāishǐ sājiāo.",
        vi: "“Con muốn cơ! Con muốn cơ!” Cậu bé bắt đầu làm nũng.",
      },
    ],
    [
      {
        zh: "国王没有办法,只好给牛奶里倒了一些水。",
        py: "Guówáng méiyǒu bànfǎ, zhǐhǎo gěi niúnǎi lǐ dào le yìxiē shuǐ.",
        vi: "Quốc vương hết cách, đành đổ thêm một ít nước vào sữa.",
      },
      {
        zh: "这时小儿子调皮地笑起来:“爸爸,把水从牛奶里分出来!”",
        py: "Zhèshí xiǎo érzi tiáopí de xiào qǐlái: “Bàba, bǎ shuǐ cóng niúnǎi lǐ fēn chūlái!”",
        vi: "Lúc này cậu con trai út tinh nghịch cười lên: “Bố ơi, tách nước ra khỏi sữa đi!”",
      },
    ],
    [
      {
        zh: "国王一听,火冒三丈,骂道:“水怎么能从牛奶里分出来!”",
        py: "Guówáng yì tīng, huǒ mào sān zhàng, màdào: “Shuǐ zěnme néng cóng niúnǎi lǐ fēn chūlái!”",
        vi: "Quốc vương nghe xong nổi trận lôi đình, mắng: “Nước sao có thể tách ra khỏi sữa được!”",
      },
      {
        zh: "小儿子便开始大哭特哭。",
        py: "Xiǎo érzi biàn kāishǐ dà kū tè kū.",
        vi: "Cậu con trai út liền bắt đầu khóc toáng lên.",
      },
      {
        zh: "一直坐在一旁的大臣微笑地看着国王,国王连连摇头,叹服道:“确实,小儿子比我厉害。难怪人们都说,小孩子就是皇帝。”",
        py: "Yìzhí zuò zài yìpáng de dàchén wēixiào de kànzhe guówáng, guówáng liánlián yáotóu, tànfúdào: “Quèshí, xiǎo érzi bǐ wǒ lìhai. Nánguài rénmen dōu shuō, xiǎoháizi jiùshì huángdì.”",
        vi: "Vị đại thần nãy giờ ngồi bên mỉm cười nhìn quốc vương; quốc vương liên tục lắc đầu, thán phục nói: “Quả thật, thằng bé lợi hại hơn ta. Chẳng trách người ta đều nói, trẻ con chính là hoàng đế.”",
      },
    ],
  ],
  vocab: [
    {
      zh: "大臣",
      py: "dàchén",
      hv: "đại thần",
      vi: "quan đại thần (quan chức cấp cao trong triều)",
      syn: "官员",
    },
    {
      zh: "恭恭敬敬",
      py: "gōnggōng jìngjìng",
      hv: "cung cung kính kính",
      vi: "cung kính, lễ phép",
      syn: "毕恭毕敬",
    },
    {
      zh: "威力",
      py: "wēilì",
      hv: "uy lực",
      vi: "uy lực, sức mạnh khiến người khác sợ",
      syn: "权威, 力量",
    },
    {
      zh: "有限",
      py: "yǒuxiàn",
      hv: "hữu hạn",
      vi: "có hạn, không lớn lắm",
      syn: "无限 (trái nghĩa)",
    },
    {
      zh: "气愤",
      py: "qìfèn",
      hv: "khí phẫn",
      vi: "tức giận, phẫn nộ",
      syn: "生气, 愤怒",
    },
    {
      zh: "领",
      py: "lǐng",
      hv: "lĩnh",
      vi: "dẫn, dắt",
      syn: "带",
    },
    {
      zh: "哼哼唧唧",
      py: "hēngheng jījī",
      hv: "hanh hanh tức tức",
      vi: "rên rỉ, nhõng nhẽo khẽ khàng",
      syn: "咕哝",
    },
    {
      zh: "手忙脚乱",
      py: "shǒumáng jiǎoluàn",
      hv: "thủ mang cước loạn",
      vi: "luống cuống, cuống quýt",
      syn: "慌慌张张",
    },
    {
      zh: "命",
      py: "mìng",
      hv: "mệnh",
      vi: "ra lệnh",
      syn: "命令",
    },
    {
      zh: "掺",
      py: "chān",
      hv: "sàm",
      vi: "pha, trộn lẫn vào",
      syn: "混, 兑",
    },
    {
      zh: "含含糊糊",
      py: "hánhán hūhū",
      hv: "hàm hàm hồ hồ",
      vi: "lập lờ, nói không rõ ràng",
      syn: "不清不楚",
    },
    {
      zh: "撒娇",
      py: "sājiāo",
      hv: "tát kiều",
      vi: "làm nũng",
      syn: "耍赖",
    },
    {
      zh: "调皮",
      py: "tiáopí",
      hv: "điều bì",
      vi: "tinh nghịch, nghịch ngợm, không nghe lời",
      syn: "顽皮",
    },
    {
      zh: "火冒三丈",
      py: "huǒ mào sān zhàng",
      hv: "hoả mạo tam trượng",
      vi: "giận sôi người, nổi trận lôi đình",
      syn: "大发雷霆",
    },
    {
      zh: "大哭特哭",
      py: "dà kū tè kū",
      hv: "đại khóc đặc khóc",
      vi: "khóc rất dữ dội, khóc toáng lên",
      syn: "嚎啕大哭",
    },
    {
      zh: "叹服",
      py: "tànfú",
      hv: "thán phục",
      vi: "thán phục, tâm phục khẩu phục",
      syn: "佩服",
    },
    {
      zh: "难怪",
      py: "nánguài",
      hv: "nan quái",
      vi: "chẳng trách, thảo nào",
      syn: "怪不得",
    },
  ],
  usage: {
    大臣: "Chú thích SGK: 君主国家的管理一个部门的高级官员 (quan đại thần).",
    恭恭敬敬:
      "Lặp lại tính từ dạng AABB, tả thái độ cực kỳ kính trọng lễ phép.",
    威力: "Sức mạnh lớn khiến người ta kính sợ: 威力是有限的.",
    领: "Dẫn dắt người đến một nơi nào đó: 把小儿子领到他的面前.",
    手忙脚乱: "Thành ngữ: tay chân rối loạn vì vội vàng, luống cuống.",
    命: "Động từ viết gọn của 命令 (ra lệnh): 命人去取牛奶.",
    火冒三丈: "Thành ngữ: lửa giận bốc cao ba trượng — rất tức giận.",
    大哭特哭: "Cấu trúc 大V特V nhấn mạnh hành động diễn ra rất mạnh liệt.",
    难怪: "Phó từ “chẳng trách, thảo nào”, tương đương 怪不得.",
  },
  ex1: [
    {
      q: "恭恭敬敬",
      py: "gōnggōng jìngjìng",
      vi: "cung kính, lễ phép",
      a: 3,
      opts: [
        ["很害怕的样子", "hěn hàipà de yàngzi", "Bộ dạng rất sợ hãi"],
        [
          "很认真不马虎的样子",
          "hěn rènzhēn bù mǎhu de yàngzi",
          "Bộ dạng nghiêm túc không qua loa",
        ],
        [
          "很高兴很激动的样子",
          "hěn gāoxìng hěn jīdòng de yàngzi",
          "Bộ dạng rất vui và xúc động",
        ],
        [
          "又尊敬又有礼貌的样子",
          "yòu zūnjìng yòu yǒu lǐmào de yàngzi",
          "Bộ dạng vừa tôn kính vừa lễ phép",
        ],
      ],
    },
    {
      q: "威力",
      py: "wēilì",
      vi: "uy lực",
      a: 2,
      opts: [
        [
          "使人非常害怕的样子",
          "shǐ rén fēicháng hàipà de yàngzi",
          "Dáng vẻ khiến người ta rất sợ",
        ],
        [
          "很强大的、特别的力量",
          "hěn qiángdà de, tèbié de lìliang",
          "Sức mạnh rất lớn và đặc biệt",
        ],
        [
          "强大的、使人害怕的力量",
          "qiángdà de, shǐ rén hàipà de lìliang",
          "Sức mạnh lớn khiến người ta sợ hãi",
        ],
        [
          "巨大的、使人感动的力量",
          "jùdà de, shǐ rén gǎndòng de lìliang",
          "Sức mạnh to lớn khiến người ta cảm động",
        ],
      ],
    },
    {
      q: "有限",
      py: "yǒuxiàn",
      vi: "có hạn",
      a: 2,
      opts: [
        ["有时间", "yǒu shíjiān", "Có thời gian"],
        ["一定范围", "yídìng fànwéi", "Phạm vi nhất định"],
        ["不是很大", "bú shì hěn dà", "Không lớn lắm (có giới hạn)"],
        ["有意义", "yǒu yìyì", "Có ý nghĩa"],
      ],
    },
    {
      q: "领",
      py: "lǐng",
      vi: "dẫn, dắt",
      a: 0,
      opts: [
        ["带", "dài", "Dẫn, đưa"],
        ["拿", "ná", "Cầm"],
        ["拉", "lā", "Kéo"],
        ["取", "qǔ", "Lấy"],
      ],
    },
    {
      q: "手忙脚乱",
      py: "shǒumáng jiǎoluàn",
      vi: "luống cuống",
      a: 3,
      opts: [
        ["很快的样子", "hěn kuài de yàngzi", "Bộ dạng rất nhanh"],
        [
          "手一忙脚就乱了",
          "shǒu yì máng jiǎo jiù luàn le",
          "Tay vừa bận chân đã loạn",
        ],
        [
          "手和脚又忙又乱的样子",
          "shǒu hé jiǎo yòu máng yòu luàn de yàngzi",
          "Tay và chân vừa bận vừa loạn",
        ],
        [
          "急忙、慌乱的样子",
          "jímáng, huāngluàn de yàngzi",
          "Bộ dạng vội vàng, hoảng loạn luống cuống",
        ],
      ],
    },
    {
      q: "命",
      py: "mìng",
      vi: "ra lệnh",
      a: 2,
      opts: [
        ["大声叫", "dàshēng jiào", "Hét lớn"],
        ["说", "shuō", "Nói"],
        ["命令", "mìnglìng", "Mệnh lệnh, ra lệnh"],
        ["让", "ràng", "Bảo, để"],
      ],
    },
    {
      q: "调皮",
      py: "tiáopí",
      vi: "nghịch ngợm, tinh nghịch",
      a: 0,
      opts: [
        [
          "爱玩爱闹,不听话",
          "ài wán ài nào, bù tīnghuà",
          "Ham chơi ham quậy, không nghe lời",
        ],
        [
          "爱哭爱笑,不睡觉",
          "ài kū ài xiào, bú shuìjiào",
          "Hay khóc hay cười, không ngủ",
        ],
        [
          "非常聪明,很可爱",
          "fēicháng cōngming, hěn kě'ài",
          "Rất thông minh, đáng yêu",
        ],
        [
          "一会儿哭一会儿笑,不安静",
          "yíhuìr kū yíhuìr xiào, bù ānjìng",
          "Lúc khóc lúc cười, không yên",
        ],
      ],
    },
    {
      q: "火冒三丈",
      py: "huǒ mào sān zhàng",
      vi: "nổi trận lôi đình",
      a: 1,
      opts: [
        ["不高兴", "bù gāoxìng", "Không vui"],
        ["非常生气", "fēicháng shēngqì", "Vô cùng tức giận"],
        ["不太高兴", "bú tài gāoxìng", "Không vui lắm"],
        ["着火的样子", "zháohuǒ de yàngzi", "Bộ dạng như bốc cháy"],
      ],
    },
    {
      q: "大哭特哭",
      py: "dà kū tè kū",
      vi: "khóc dữ dội",
      a: 2,
      opts: [
        ["哭得很特别", "kū de hěn tèbié", "Khóc rất đặc biệt"],
        [
          "哭出一种很特别的声音",
          "kū chū yì zhǒng hěn tèbié de shēngyīn",
          "Khóc ra tiếng rất đặc biệt",
        ],
        ["哭得很厉害", "kū de hěn lìhai", "Khóc rất dữ dội, rất lớn"],
        ["哭得特别极了", "kū de tèbié jí le", "Khóc cực kỳ đặc biệt"],
      ],
    },
    {
      q: "难怪",
      py: "nánguài",
      vi: "chẳng trách",
      a: 0,
      opts: [
        ["怪不得", "guàibudé", "Chẳng trách, thảo nào"],
        ["很奇怪", "hěn qíguài", "Rất kỳ lạ"],
        ["不怪", "bú guài", "Không trách"],
        ["很清楚", "hěn qīngchu", "Rất rõ ràng"],
      ],
    },
  ],
  ex2: [
    {
      q: "“难道会有人比我更厉害吗?”意思是",
      py: "“Nándào huì yǒu rén bǐ wǒ gèng lìhai ma?” Yìsi shì",
      vi: "“Lẽ nào có người lợi hại hơn ta sao?” nghĩa là",
      a: 1,
      opts: [
        [
          "很难说有人比我更厉害",
          "hěn nán shuō yǒu rén bǐ wǒ gèng lìhai",
          "Khó nói có ai lợi hại hơn ta",
        ],
        [
          "没有人比我更厉害",
          "méiyǒu rén bǐ wǒ gèng lìhai",
          "Không có ai lợi hại hơn ta",
        ],
        [
          "可能有人比我更厉害吗",
          "kěnéng yǒu rén bǐ wǒ gèng lìhai ma",
          "Có thể có ai lợi hại hơn ta không",
        ],
        [
          "不会有人比我更厉害吧",
          "bú huì yǒu rén bǐ wǒ gèng lìhai ba",
          "Chắc không có ai lợi hại hơn ta đâu nhỉ",
        ],
      ],
    },
    {
      q: "“我想杀死谁,就杀死谁。”意思是",
      py: "“Wǒ xiǎng shāsǐ shéi, jiù shāsǐ shéi.” Yìsi shì",
      vi: "“Ta muốn giết ai thì giết người đó” nghĩa là",
      a: 3,
      opts: [
        [
          "我可以杀死哪个人",
          "wǒ kěyǐ shāsǐ nǎge rén",
          "Ta có thể giết người nào",
        ],
        [
          "我想杀死每一个人",
          "wǒ xiǎng shāsǐ měi yí gè rén",
          "Ta muốn giết từng người một",
        ],
        [
          "我能杀死那一个人",
          "wǒ néng shāsǐ nà yí gè rén",
          "Ta có thể giết người kia",
        ],
        [
          "我可以杀死任何人",
          "wǒ kěyǐ shāsǐ rènhé rén",
          "Ta có thể giết bất cứ ai",
        ],
      ],
    },
    {
      q: "国王火冒三丈是因为",
      py: "Guówáng huǒ mào sān zhàng shì yīnwèi",
      vi: "Quốc vương nổi trận lôi đình là vì",
      a: 3,
      opts: [
        ["儿子开始撒娇", "érzi kāishǐ sājiāo", "Con trai bắt đầu làm nũng"],
        [
          "儿子调皮地笑起来",
          "érzi tiáopí de xiào qǐlái",
          "Con trai tinh nghịch cười lên",
        ],
        [
          "他不能把水从牛奶里分出来",
          "tā bù néng bǎ shuǐ cóng niúnǎi lǐ fēn chūlái",
          "Ông không tách được nước khỏi sữa",
        ],
        [
          "儿子提出了过分的要求",
          "érzi tíchū le guòfèn de yāoqiú",
          "Con trai đưa ra yêu cầu quá đáng",
        ],
      ],
    },
    {
      q: "国王的儿子大哭特哭是因为",
      py: "Guówáng de érzi dà kū tè kū shì yīnwèi",
      vi: "Con trai quốc vương khóc toáng lên là vì",
      a: 2,
      opts: [
        [
          "他想分别喝牛奶和水",
          "tā xiǎng fēnbié hē niúnǎi hé shuǐ",
          "Cậu muốn uống riêng sữa và nước",
        ],
        ["国王火冒三丈", "guówáng huǒ mào sān zhàng", "Quốc vương nổi giận"],
        [
          "国王没有满足他的要求",
          "guówáng méiyǒu mǎnzú tā de yāoqiú",
          "Quốc vương không đáp ứng yêu cầu của cậu",
        ],
        ["国王批评了他", "guówáng pīpíng le tā", "Quốc vương phê bình cậu"],
      ],
    },
    {
      q: "“水怎么能从牛奶里分出来!”意思是",
      py: "“Shuǐ zěnme néng cóng niúnǎi lǐ fēn chūlái!” Yìsi shì",
      vi: "“Nước sao có thể tách ra khỏi sữa!” nghĩa là",
      a: 0,
      opts: [
        [
          "水无法从牛奶里分出来",
          "shuǐ wúfǎ cóng niúnǎi lǐ fēn chūlái",
          "Nước không thể tách ra khỏi sữa",
        ],
        [
          "水怎么样可以从牛奶里分出来",
          "shuǐ zěnmeyàng kěyǐ cóng niúnǎi lǐ fēn chūlái",
          "Nước làm sao có thể tách khỏi sữa",
        ],
        [
          "怎么才能把水和牛奶分开",
          "zěnme cái néng bǎ shuǐ hé niúnǎi fēnkāi",
          "Làm thế nào mới tách được nước và sữa",
        ],
        [
          "水和牛奶不能分开喝",
          "shuǐ hé niúnǎi bù néng fēnkāi hē",
          "Nước và sữa không thể uống riêng",
        ],
      ],
    },
    {
      q: "国王连连摇头是因为",
      py: "Guówáng liánlián yáotóu shì yīnwèi",
      vi: "Quốc vương liên tục lắc đầu là vì",
      a: 1,
      opts: [
        [
          "一点儿也不相信大臣的话",
          "yìdiǎnr yě bù xiāngxìn dàchén de huà",
          "Chẳng tin lời đại thần chút nào",
        ],
        [
          "他的威力在儿子面前没有用",
          "tā de wēilì zài érzi miànqián méiyǒu yòng",
          "Uy lực của ông vô dụng trước con trai",
        ],
        [
          "对他的儿子一点儿也不满意",
          "duì tā de érzi yìdiǎnr yě bù mǎnyì",
          "Không hài lòng chút nào với con trai",
        ],
        [
          "不知道怎样把水从牛奶里分出来",
          "bù zhīdào zěnyàng bǎ shuǐ cóng niúnǎi lǐ fēn chūlái",
          "Không biết cách tách nước ra khỏi sữa",
        ],
      ],
    },
    {
      q: "下面哪一句话正确?国王",
      py: "Xiàmiàn nǎ yí jù huà zhèngquè? Guówáng",
      vi: "Câu nào dưới đây đúng? Quốc vương",
      a: 3,
      opts: [
        [
          "很喜欢含含糊糊的儿子",
          "hěn xǐhuan hánhán hūhū de érzi",
          "Rất thích cậu con nói năng lè nhè",
        ],
        [
          "很怕哼哼唧唧的儿子",
          "hěn pà hēngheng jījī de érzi",
          "Rất sợ cậu con nhõng nhẽo",
        ],
        [
          "从来不对儿子生气",
          "cónglái bú duì érzi shēngqì",
          "Chưa từng tức giận với con",
        ],
        [
          "在儿子面前失去了威力",
          "zài érzi miànqián shīqù le wēilì",
          "Đã mất hết uy lực trước mặt con trai",
        ],
      ],
    },
  ],
  ex3: [
    {
      q: "国王曾经认为他是世界上最有威力的人。",
      py: "Guówáng céngjīng rènwéi tā shì shìjiè shàng zuì yǒu wēilì de rén.",
      vi: "Quốc vương từng cho rằng mình là người có uy lực nhất thế giới.",
      a: true,
      why: "Mở đầu ông tự đắc hỏi: “还有谁的威力比我更大?”.",
    },
    {
      q: "大臣对国王说了很不礼貌的话,所以国王很生气。",
      py: "Dàchén duì guówáng shuō le hěn bù lǐmào de huà, suǒyǐ guówáng hěn shēngqì.",
      vi: "Đại thần nói lời bất lịch sự nên quốc vương tức giận.",
      a: false,
      why: "Đại thần trả lời rất cung kính (恭恭敬敬地回答); vua giận chỉ vì không muốn nghe rằng uy lực của mình có hạn.",
    },
    {
      q: "国王愿意杀死任何人。",
      py: "Guówáng yuànyì shāsǐ rènhé rén.",
      vi: "Quốc vương muốn giết bất cứ ai.",
      a: false,
      why: "Ông chỉ nói “想杀死谁就杀死谁” để khoe quyền lực, không có ý sẵn lòng giết người vô cớ.",
    },
    {
      q: "国王的儿子撒娇是因为他非常爱国王。",
      py: "Guówáng de érzi sājiāo shì yīnwèi tā fēicháng ài guówáng.",
      vi: "Con trai quốc vương làm nũng vì rất yêu cha.",
      a: false,
      why: "Cậu làm nũng để đòi vua pha nước vào sữa theo ý mình.",
    },
    {
      q: "国王的儿子喜欢喝牛奶里的水。",
      py: "Guówáng de érzi xǐhuan hē niúnǎi lǐ de shuǐ.",
      vi: "Con trai quốc vương thích uống nước trong sữa.",
      a: false,
      why: "Cậu chỉ tinh nghịch bày trò để làm khó cha.",
    },
    {
      q: "大臣对国王很尊敬,所以他一直对国王微笑。",
      py: "Dàchén duì guówáng hěn zūnjìng, suǒyǐ tā yìzhí duì guówáng wēixiào.",
      vi: "Đại thần rất tôn kính vua nên luôn mỉm cười với vua.",
      a: false,
      why: "Đại thần cười thầm và mỉm cười vì chứng minh được đúng điều mình nói: uy lực của vua không thắng nổi con trai.",
    },
    {
      q: "国王的儿子大哭特哭,国王对他没办法。",
      py: "Guówáng de érzi dà kū tè kū, guówáng duì tā méi bànfǎ.",
      vi: "Con trai khóc toáng lên, quốc vương bó tay.",
      a: true,
      why: "Vua liên tục lắc đầu và thừa nhận con trai lợi hại hơn mình.",
    },
    {
      q: "国王不停地摇头,对大臣很失望。",
      py: "Guówáng bùtíng de yáotóu, duì dàchén hěn shīwàng.",
      vi: "Quốc vương lắc đầu không ngớt, rất thất vọng về đại thần.",
      a: false,
      why: "Ông lắc đầu thán phục (叹服) vì cuối cùng đã công nhận lời đại thần là đúng.",
    },
  ],
  extras: [
    {
      kind: "fill",
      label: "练习(四) 填空",
      items: [
        {
          parts: ["大臣站起身", "地回答国王的问话。"],
          answers: ["恭恭敬敬"],
          py: "Dàchén zhàn qǐshēn gōnggōng jìngjìng de huídá guówáng de wènhuà.",
          vi: "Đại thần đứng dậy cung kính trả lời câu hỏi của quốc vương.",
        },
        {
          parts: ["小儿子", "地说:“爸爸,我要喝水。”"],
          answers: ["哼哼唧唧"],
          py: "Xiǎo érzi hēngheng jījī de shuō: “Bàba, wǒ yào hē shuǐ.”",
          vi: "Cậu con trai út nhõng nhẽo nói: “Bố ơi, con muốn uống nước.”",
        },
        {
          parts: ["国王", "地站起来,把水", "孩子。"],
          answers: ["手忙脚乱", "端给"],
          py: "Guówáng shǒumáng jiǎoluàn de zhàn qǐlái, bǎ shuǐ duāngěi háizi.",
          vi: "Quốc vương luống cuống đứng dậy, bưng nước đưa cho con.",
        },
        {
          parts: ["小儿子", "地说:“爸爸,给牛奶里", "些水。”"],
          answers: ["含含糊糊", "掺"],
          py: "Xiǎo érzi hánhán hūhū de shuō: “Bàba, gěi niúnǎi lǐ chān xiē shuǐ.”",
          vi: "Cậu con trai út nói lè nhè: “Bố ơi, pha thêm ít nước vào sữa.”",
        },
        {
          parts: ["国王", "地骂道:“水怎么能从牛奶里分出来!”"],
          answers: ["火冒三丈"],
          py: "Guówáng huǒ mào sān zhàng de màdào: “Shuǐ zěnme néng cóng niúnǎi lǐ fēn chūlái!”",
          vi: "Quốc vương nổi trận lôi đình mắng: “Nước sao có thể tách khỏi sữa được!”",
        },
      ],
    },
    {
      kind: "qa",
      label: "练习(五) 回答问题",
      items: [
        {
          q: "为什么说“小孩子就是皇帝”?",
          qp: "Wèishénme shuō “xiǎoháizi jiùshì huángdì”?",
          qv: "Vì sao nói “trẻ con chính là hoàng đế”?",
          a: "因为连最有威力的国王在自己的小儿子面前也毫无办法,孩子要什么就给什么,甚至不敢让他哭。在很多家庭里,父母都过分宠爱孩子,把孩子放在最高的位置,所以说“小孩子就是皇帝”。",
          py: "Yīnwèi lián zuì yǒu wēilì de guówáng zài zìjǐ de xiǎo érzi miànqián yě háowú bànfǎ, háizi yào shénme jiù gěi shénme, shènzhì bù gǎn ràng tā kū. Zài hěn duō jiātíng lǐ, fùmǔ dōu guòfèn chǒng'ài háizi, bǎ háizi fàng zài zuì gāo de wèizhi, suǒyǐ shuō “xiǎoháizi jiùshì huángdì”.",
          vi: "Vì ngay cả vị quốc vương uy lực nhất cũng bó tay trước cậu con út, đòi gì chiều nấy; trong nhiều gia đình cha mẹ quá nuông chiều, đặt con lên vị trí cao nhất nên mới nói “trẻ con chính là hoàng đế”.",
        },
        {
          q: "大臣为什么“微笑地看着国王”?",
          qp: "Dàchén wèishénme “wēixiào de kànzhe guówáng”?",
          qv: "Vì sao đại thần “mỉm cười nhìn quốc vương”?",
          a: "因为刚才国王不相信自己的威力是有限的,而现在国王在小儿子的哭闹面前彻底没有办法了,事实证明大臣说的话是对的。",
          py: "Yīnwèi gāngcái guówáng bù xiāngxìn zìjǐ de wēilì shì yǒuxiàn de, ér xiànzài guówáng zài xiǎo érzi de kūnào miànqián chèdǐ méiyǒu bànfǎ le, shìshí zhèngmíng dàchén shuō de huà shì duì de.",
          vi: "Vì ban nãy vua không tin uy lực của mình có hạn, còn giờ trước tiếng khóc quấy của con út ông hoàn toàn hết cách; sự thật chứng minh lời đại thần nói là đúng.",
        },
      ],
    },
  ],
};

export default function Lesson2() {
  return <LessonViewer lesson={lesson} />;
}
