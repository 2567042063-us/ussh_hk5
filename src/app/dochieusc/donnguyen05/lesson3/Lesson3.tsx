import LessonViewer, { Lesson } from "../../LessonViewer";

const lesson: Lesson = {
  unit: "第五单元 · Đơn nguyên 5",
  title: "三、重男轻女",
  titlePy: "Zhòng nán qīng nǚ",
  titleVi: "Trọng nam khinh nữ",
  paras: [
    [
      {
        zh: "我叫张巧,今年九岁了,现在是小学三年级的学生。",
        py: "Wǒ jiào Zhāng Qiǎo, jīnnián jiǔ suì le, xiànzài shì xiǎoxué sān niánjí de xuésheng.",
        vi: "Cháu tên Trương Xảo, năm nay chín tuổi, đang học lớp ba tiểu học.",
      },
      {
        zh: "我的家里有爷爷、奶奶、爸爸和妈妈。",
        py: "Wǒ de jiālǐ yǒu yéye, nǎinai, bàba hé māma.",
        vi: "Nhà cháu có ông nội, bà nội, bố và mẹ.",
      },
      {
        zh: "你们一定会觉得我的家既幸福又美满吧?",
        py: "Nǐmen yídìng huì juéde wǒ de jiā jì xìngfú yòu měimǎn ba?",
        vi: "Mọi người chắc sẽ nghĩ gia đình cháu vừa hạnh phúc vừa viên mãn nhỉ?",
      },
      {
        zh: "其实不是这样的,我的家一点儿也不幸福。",
        py: "Qíshí bú shì zhèyàng de, wǒ de jiā yìdiǎnr yě bú xìngfú.",
        vi: "Thật ra không phải vậy, nhà cháu chẳng hạnh phúc chút nào.",
      },
      {
        zh: "为什么呢?很简单,因为我是一个女孩子。",
        py: "Wèishénme ne? Hěn jiǎndān, yīnwèi wǒ shì yí gè nǚháizi.",
        vi: "Vì sao vậy? Đơn giản lắm, vì cháu là con gái.",
      },
    ],
    [
      {
        zh: "在我们家乡,很多人都认为只有男孩子才是家里的希望,因为男孩子可以传宗接代,继承家里的香火。",
        py: "Zài wǒmen jiāxiāng, hěn duō rén dōu rènwéi zhǐyǒu nánháizi cái shì jiālǐ de xīwàng, yīnwèi nánháizi kěyǐ chuánzōng jiēdài, jìchéng jiālǐ de xiānghuǒ.",
        vi: "Ở quê cháu, nhiều người đều cho rằng chỉ con trai mới là hy vọng của gia đình, vì con trai có thể nối dõi tông đường, thừa kế hương hoả.",
      },
      {
        zh: "女孩子是泼出去的水,以后早晚是要嫁给别人的。",
        py: "Nǚháizi shì pō chūqù de shuǐ, yǐhòu zǎowǎn shì yào jià gěi biérén de.",
        vi: "Con gái như bát nước hắt đi, sau này sớm muộn cũng gả cho nhà khác.",
      },
      {
        zh: "这种想法在过去就更厉害了。",
        py: "Zhè zhǒng xiǎngfa zài guòqù jiù gèng lìhai le.",
        vi: "Suy nghĩ này hồi xưa còn nặng nề hơn nữa.",
      },
      {
        zh: "在古代,只有男孩子可以上学读书、做官,女孩子只能待在家里做家务。",
        py: "Zài gǔdài, zhǐyǒu nánháizi kěyǐ shàngxué dúshū, zuòguān, nǚháizi zhǐ néng dāi zài jiālǐ zuò jiāwù.",
        vi: "Thời cổ đại chỉ con trai mới được đi học, làm quan; con gái chỉ có thể ở nhà làm việc nhà.",
      },
    ],
    [
      {
        zh: "我们家就是这样一个非常重男轻女的家庭。",
        py: "Wǒmen jiā jiùshì zhèyàng yí gè fēicháng zhòng nán qīng nǚ de jiātíng.",
        vi: "Nhà cháu chính là một gia đình rất trọng nam khinh nữ như vậy.",
      },
      {
        zh: "我爸爸每天看见我都要叹气,他总是唠叨说:“计划生育,计划生育,咱们家三代单传,到你就断子绝孙!”",
        py: "Wǒ bàba měitiān kànjiàn wǒ dōu yào tànqì, tā zǒngshì láodao shuō: “Jìhuà shēngyù, jìhuà shēngyù, zánmen jiā sān dài dānchuán, dào nǐ jiù duànzǐ juésūn!”",
        vi: "Bố cháu ngày nào nhìn thấy cháu cũng thở dài, luôn cằn nhằn: “Kế hoạch hoá sinh đẻ gì chứ, nhà mình ba đời độc đinh, đến đời con là tuyệt tự!”",
      },
      {
        zh: "听奶奶说,在我出生时,爷爷一听到我是女孩子,气得差点儿晕过去。",
        py: "Tīng nǎinai shuō, zài wǒ chūshēng shí, yéye yì tīngdào wǒ shì nǚháizi, qì de chàdiǎnr yūn guòqù.",
        vi: "Nghe bà nội kể, lúc cháu chào đời, ông nội vừa nghe nói cháu là con gái liền tức đến suýt ngất đi.",
      },
      {
        zh: "因为我是女孩子,爸爸和妈妈都不喜欢我,有一次我听见他们商量着生二胎的事,我伤心极了。",
        py: "Yīnwèi wǒ shì nǚháizi, bàba hé māma dōu bù xǐhuan wǒ, yǒu yí cì wǒ tīngjiàn tāmen shāngliangzhe shēng èrtāi de shì, wǒ shāngxīn jí le.",
        vi: "Vì cháu là con gái nên bố mẹ đều không thích cháu; có lần cháu nghe thấy họ bàn chuyện sinh con thứ hai, cháu buồn vô cùng.",
      },
    ],
    [
      {
        zh: "其实也不是所有的人都像我的家人那样。",
        py: "Qíshí yě bú shì suǒyǒu de rén dōu xiàng wǒ de jiārén nàyàng.",
        vi: "Thật ra không phải ai cũng như người nhà cháu.",
      },
      {
        zh: "我同学小莉也是一个女孩子,她的父母就很爱她,还常常说:时代不同了,男女都一样。",
        py: "Wǒ tóngxué Xiǎolì yě shì yí gè nǚháizi, tā de fùmǔ jiù hěn ài tā, hái chángcháng shuō: shídài bùtóng le, nánnǚ dōu yíyàng.",
        vi: "Bạn học Tiểu Lệ cũng là con gái, nhưng bố mẹ bạn ấy rất yêu thương bạn ấy và hay nói: thời đại khác rồi, trai gái đều như nhau.",
      },
      {
        zh: "我要是有这样的父母该多好啊!",
        py: "Wǒ yàoshi yǒu zhèyàng de fùmǔ gāi duō hǎo a!",
        vi: "Cháu mà có bố mẹ như vậy thì tốt biết bao!",
      },
    ],
  ],
  vocab: [
    {
      zh: "重男轻女",
      py: "zhòng nán qīng nǚ",
      hv: "trọng nam khinh nữ",
      vi: "coi trọng con trai, coi thường con gái",
      syn: "—",
    },
    {
      zh: "美满",
      py: "měimǎn",
      hv: "mỹ mãn",
      vi: "tốt đẹp, viên mãn, hạnh phúc đủ đầy",
      syn: "幸福, 圆满",
    },
    {
      zh: "传宗接代",
      py: "chuánzōng jiēdài",
      hv: "truyền tông tiếp đại",
      vi: "nối dõi tông đường",
      syn: "延续香火",
    },
    {
      zh: "继承",
      py: "jìchéng",
      hv: "kế thừa",
      vi: "thừa kế, kế thừa",
      syn: "接替, 延续",
    },
    {
      zh: "香火",
      py: "xiānghuǒ",
      hv: "hương hoả",
      vi: "hương hoả (ẩn dụ: người nối dõi trong nhà)",
      syn: "后代",
    },
    {
      zh: "泼",
      py: "pō",
      hv: "bát",
      vi: "hắt, té nước mạnh ra ngoài",
      syn: "洒, 倒",
    },
    {
      zh: "早晚",
      py: "zǎowǎn",
      hv: "tảo vãn",
      vi: "sớm muộn gì cũng",
      syn: "迟早",
    },
    {
      zh: "嫁",
      py: "jià",
      hv: "giá",
      vi: "gả chồng, lấy chồng (dùng cho nữ)",
      syn: "出嫁",
    },
    {
      zh: "叹气",
      py: "tànqì",
      hv: "thán khí",
      vi: "thở dài",
      syn: "叹息",
    },
    {
      zh: "唠叨",
      py: "láodao",
      hv: "lao thao",
      vi: "cằn nhằn, nói đi nói lại không ngớt",
      syn: "絮叨",
    },
    {
      zh: "三代单传",
      py: "sān dài dānchuán",
      hv: "tam đại đơn truyền",
      vi: "ba đời độc đinh (mỗi đời chỉ có một con trai)",
      syn: "—",
    },
    {
      zh: "断子绝孙",
      py: "duànzǐ juésūn",
      hv: "đoạn tử tuyệt tôn",
      vi: "tuyệt tự, không có con cháu nối dõi",
      syn: "无后",
    },
    {
      zh: "晕",
      py: "yūn",
      hv: "vựng",
      vi: "choáng váng, ngất xỉu",
      syn: "昏",
    },
    {
      zh: "商量",
      py: "shāngliang",
      hv: "thương lượng",
      vi: "bàn bạc, thảo luận",
      syn: "讨论, 协商",
    },
    {
      zh: "二胎",
      py: "èrtāi",
      hv: "nhị thai",
      vi: "đứa con thứ hai",
      syn: "第二个孩子",
    },
  ],
  usage: {
    美满: "Đời sống gia đình, hôn nhân tốt đẹp viên mãn: 幸福美满.",
    早晚: "Trong câu này là phó từ “sớm hay muộn” (迟早), không phải “sáng tối”.",
    嫁: "Nữ lấy chồng dùng 嫁 (嫁给…); nam cưới vợ dùng 娶.",
    三代单传: "Chú thích SGK: 一个家族的三代中每一代只有一个男孩.",
    二胎: "Chú thích SGK: 第二个孩子 (đứa con thứ hai).",
  },
  ex1: [
    {
      q: "美满",
      py: "měimǎn",
      vi: "tốt đẹp, viên mãn",
      a: 1,
      opts: [
        [
          "美丽、使人满足",
          "měilì, shǐ rén mǎnzú",
          "Đẹp đẽ, khiến người thoả mãn",
        ],
        [
          "美好、使人满意",
          "měihǎo, shǐ rén mǎnyì",
          "Tốt đẹp, khiến người hài lòng",
        ],
        ["非常高兴", "fēicháng gāoxìng", "Rất vui"],
        ["很满足", "hěn mǎnzú", "Rất thoả mãn"],
      ],
    },
    {
      q: "传宗接代",
      py: "chuánzōng jiēdài",
      vi: "nối dõi tông đường",
      a: 0,
      opts: [
        [
          "子孙一代接一代地传下去",
          "zǐsūn yídài jiē yídài de chuán xiàqù",
          "Con cháu đời này nối đời khác truyền xuống",
        ],
        [
          "几代人生活在一起",
          "jǐ dài rén shēnghuó zài yìqǐ",
          "Mấy thế hệ sống cùng nhau",
        ],
        [
          "每一代人都有孩子",
          "měi yídài rén dōu yǒu háizi",
          "Mỗi thế hệ đều có con",
        ],
        [
          "一代接一代地连起来",
          "yídài jiē yídài de lián qǐlái",
          "Nối liền từng thế hệ với nhau",
        ],
      ],
    },
    {
      q: "继承",
      py: "jìchéng",
      vi: "kế thừa, thừa kế",
      a: 2,
      opts: [
        ["继续做下去", "jìxù zuò xiàqù", "Tiếp tục làm tiếp"],
        [
          "接受别人的东西",
          "jiēshòu biérén de dōngxi",
          "Nhận đồ của người khác",
        ],
        [
          "接受前人留下来的东西",
          "jiēshòu qiánrén liú xiàlái de dōngxi",
          "Tiếp nhận những thứ người đi trước để lại",
        ],
        [
          "学习前人留下来的东西",
          "xuéxí qiánrén liú xiàlái de dōngxi",
          "Học tập thứ người trước để lại",
        ],
      ],
    },
    {
      q: "泼",
      py: "pō",
      vi: "hắt mạnh ra ngoài",
      a: 0,
      opts: [
        ["用力地向外洒", "yònglì de xiàng wài sǎ", "Dùng sức hắt/vẩy ra ngoài"],
        ["用力地打下去", "yònglì de dǎ xiàqù", "Dùng sức đánh xuống"],
        ["掉下去", "diào xiàqù", "Rơi xuống"],
        ["把东西扔出去", "bǎ dōngxi rēng chūqù", "Ném đồ ra ngoài"],
      ],
    },
    {
      q: "早晚",
      py: "zǎowǎn",
      vi: "sớm muộn gì",
      a: 3,
      opts: [
        ["早上和晚上", "zǎoshang hé wǎnshang", "Buổi sáng và buổi tối"],
        ["什么时候", "shénme shíhou", "Lúc nào"],
        ["不早也不晚", "bù zǎo yě bù wǎn", "Không sớm cũng không muộn"],
        ["或早或迟", "huò zǎo huò chí", "Hoặc sớm hoặc muộn"],
      ],
    },
    {
      q: "嫁",
      py: "jià",
      vi: "lấy chồng (nữ)",
      a: 2,
      opts: [
        ["女人的家", "nǚrén de jiā", "Nhà của phụ nữ"],
        [
          "女人和别人在一起",
          "nǚrén hé biérén zài yìqǐ",
          "Phụ nữ ở cùng người khác",
        ],
        ["女人结婚", "nǚrén jiéhūn", "Phụ nữ kết hôn"],
        ["女子和男子", "nǚzǐ hé nánzǐ", "Con gái và con trai"],
      ],
    },
    {
      q: "叹气",
      py: "tànqì",
      vi: "thở dài",
      a: 3,
      opts: [
        ["说生气的话", "shuō shēngqì de huà", "Nói lời giận dữ"],
        [
          "因为生气而大声说话",
          "yīnwèi shēngqì ér dàshēng shuōhuà",
          "Tức giận nên nói lớn tiếng",
        ],
        ["呼吸声音很大", "hūxī shēngyīn hěn dà", "Tiếng hít thở rất to"],
        [
          "因为不高兴而大声出气",
          "yīnwèi bù gāoxìng ér dàshēng chūqì",
          "Thở hắt ra mạnh vì không vui",
        ],
      ],
    },
    {
      q: "唠叨",
      py: "láodao",
      vi: "cằn nhằn, nói mãi không thôi",
      a: 1,
      opts: [
        ["很生气地说话", "hěn shēngqì de shuōhuà", "Nói rất giận dữ"],
        ["说个不停", "shuō gè bùtíng", "Nói mãi không ngừng"],
        ["很厉害地说话", "hěn lìhai de shuōhuà", "Nói rất gay gắt"],
        ["边唱边说", "biān chàng biān shuō", "Vừa hát vừa nói"],
      ],
    },
    {
      q: "断子绝孙",
      py: "duànzǐ juésūn",
      vi: "không có con cháu nối dõi",
      a: 0,
      opts: [
        ["没有子孙", "méiyǒu zǐsūn", "Không có con cháu"],
        ["拒绝孩子", "jùjué háizi", "Từ chối con cái"],
        ["没有女孩子", "méiyǒu nǚháizi", "Không có con gái"],
        ["男孩子太少", "nánháizi tài shǎo", "Con trai quá ít"],
      ],
    },
  ],
  ex2: [
    {
      q: "“重男轻女”的意思是",
      py: "“Zhòng nán qīng nǚ” de yìsi shì",
      vi: "Ý của “trọng nam khinh nữ” là",
      a: 2,
      opts: [
        [
          "男人重,女人轻",
          "nánrén zhòng, nǚrén qīng",
          "Đàn ông nặng, phụ nữ nhẹ",
        ],
        [
          "男人比女人重要",
          "nánrén bǐ nǚrén zhòngyào",
          "Đàn ông quan trọng hơn phụ nữ",
        ],
        [
          "重视男孩子,看不起女孩子",
          "zhòngshì nánháizi, kànbuqǐ nǚháizi",
          "Coi trọng con trai, coi thường con gái",
        ],
        [
          "男孩子看不起女孩子",
          "nánháizi kànbuqǐ nǚháizi",
          "Con trai coi thường con gái",
        ],
      ],
    },
    {
      q: "下面哪一句话不符合课文内容?张巧",
      py: "Xiàmiàn nǎ yí jù huà bù fúhé kèwén nèiróng? Zhāng Qiǎo",
      vi: "Câu nào dưới đây không phù hợp nội dung bài? Trương Xảo",
      a: 3,
      why: "Trương Xảo đang học lớp 3 tiểu học; chuyện “只能在家做家务” là nói về con gái thời cổ đại.",
      opts: [
        [
          "如果是男孩子,她会有一个幸福的家庭",
          "rúguǒ shì nánháizi, tā huì yǒu yí gè xìngfú de jiātíng",
          "Nếu là con trai, bạn ấy sẽ có gia đình hạnh phúc",
        ],
        [
          "家里有老少三代,共五口人",
          "jiālǐ yǒu lǎoshào sān dài, gòng wǔ kǒu rén",
          "Nhà có ba thế hệ, tổng cộng năm người",
        ],
        [
          "家里的人有重男轻女的思想",
          "jiālǐ de rén yǒu zhòng nán qīng nǚ de sīxiǎng",
          "Người trong nhà có tư tưởng trọng nam khinh nữ",
        ],
        [
          "只能在家做家务",
          "zhǐ néng zài jiā zuò jiāwù",
          "Chỉ được ở nhà làm việc nhà",
        ],
      ],
    },
    {
      q: "“继承家里的香火”,意思是",
      py: "“Jìchéng jiālǐ de xiānghuǒ”, yìsi shì",
      vi: "“Thừa kế hương hoả của gia đình” nghĩa là",
      a: 3,
      opts: [
        [
          "继续家中的生活",
          "jìxù jiāzhōng de shēnghuó",
          "Tiếp tục cuộc sống trong nhà",
        ],
        [
          "让家中的人生活下去",
          "ràng jiāzhōng de rén shēnghuó xiàqù",
          "Để người trong nhà sống tiếp",
        ],
        [
          "只有男孩子可以用父亲的姓",
          "zhǐyǒu nánháizi kěyǐ yòng fùqin de xìng",
          "Chỉ con trai mới được mang họ cha",
        ],
        [
          "家里有继承人",
          "jiālǐ yǒu jìchéngrén",
          "Gia đình có người kế thừa (nối dõi)",
        ],
      ],
    },
    {
      q: "“女孩子是泼出去的水”,意思是:女孩子",
      py: "“Nǚháizi shì pō chūqù de shuǐ”, yìsi shì: nǚháizi",
      vi: "“Con gái như bát nước hắt đi” nghĩa là: con gái",
      a: 2,
      opts: [
        [
          "是倒在地上的水,很快会消失",
          "shì dào zài dìshàng de shuǐ, hěn kuài huì xiāoshī",
          "Là nước đổ xuống đất, mau chóng biến mất",
        ],
        [
          "像倒在地上的水一样没有用了",
          "xiàng dào zài dìshàng de shuǐ yíyàng méiyǒu yòng le",
          "Vô dụng như nước đổ xuống đất",
        ],
        [
          "结婚后会离开父母,像倒在地上的水一样不能收回来",
          "jiéhūn hòu huì líkāi fùmǔ, xiàng dào zài dìshàng de shuǐ yíyàng bù néng shōu huílái",
          "Sau khi cưới sẽ rời cha mẹ, như nước đổ ra không lấy lại được",
        ],
        ["像水一样流走", "xiàng shuǐ yíyàng liúzǒu", "Chảy đi như nước"],
      ],
    },
    {
      q: "在张巧的家乡",
      py: "Zài Zhāng Qiǎo de jiāxiāng",
      vi: "Ở quê hương của Trương Xảo",
      a: 3,
      opts: [
        [
          "女孩子早晚都要送给别人",
          "nǚháizi zǎowǎn dōu yào sòng gěi biérén",
          "Con gái sớm muộn đều phải cho người khác",
        ],
        [
          "男孩子才可以继承父亲的姓",
          "nánháizi cái kěyǐ jìchéng fùqin de xìng",
          "Chỉ con trai mới được mang họ cha",
        ],
        [
          "男孩子都可以做官",
          "nánháizi dōu kěyǐ zuòguān",
          "Con trai đều có thể làm quan",
        ],
        [
          "一些人有重男轻女的思想",
          "yìxiē rén yǒu zhòng nán qīng nǚ de sīxiǎng",
          "Một số người có tư tưởng trọng nam khinh nữ",
        ],
      ],
    },
    {
      q: "“时代不同了,男女都一样。”意思是",
      py: "“Shídài bùtóng le, nánnǚ dōu yíyàng.” Yìsi shì",
      vi: "“Thời đại khác rồi, trai gái đều như nhau” nghĩa là",
      a: 2,
      opts: [
        [
          "虽然时间不相同,但是男女都是一样的",
          "suīrán shíjiān bù xiāngtóng, dànshì nánnǚ dōu shì yíyàng de",
          "Tuy thời gian khác nhưng nam nữ giống nhau",
        ],
        [
          "时间不相同,男孩子和女孩子都是孩子",
          "shíjiān bù xiāngtóng, nánháizi hé nǚháizi dōu shì háizi",
          "Thời gian khác, trai hay gái đều là trẻ con",
        ],
        [
          "社会变化了,男女应该有平等的地位",
          "shèhuì biànhuà le, nánnǚ yīnggāi yǒu píngděng de dìwèi",
          "Xã hội thay đổi rồi, nam nữ nên có địa vị bình đẳng",
        ],
        [
          "社会变化了,但是男女的地位不变",
          "shèhuì biànhuà le, dànshì nánnǚ de dìwèi bú biàn",
          "Xã hội thay đổi nhưng địa vị nam nữ không đổi",
        ],
      ],
    },
  ],
  ex3: [
    {
      q: "张巧是一个小学生。",
      py: "Zhāng Qiǎo shì yí gè xiǎoxuéshēng.",
      vi: "Trương Xảo là học sinh tiểu học.",
      a: true,
      why: "Em học lớp 3 tiểu học (小学三年级的学生).",
    },
    {
      q: "在古代,女孩子只能呆在家里做家务。",
      py: "Zài gǔdài, nǚháizi zhǐ néng dāi zài jiālǐ zuò jiāwù.",
      vi: "Thời xưa con gái chỉ được ở nhà làm việc nhà.",
      a: true,
      why: "Khớp nguyên văn đoạn 2: 女孩子只能待在家里做家务.",
    },
    {
      q: "张巧的父亲每天批评张巧。",
      py: "Zhāng Qiǎo de fùqin měitiān pīpíng Zhāng Qiǎo.",
      vi: "Bố Trương Xảo ngày nào cũng phê bình em.",
      a: false,
      why: "Bố em ngày nào gặp em cũng thở dài và cằn nhằn chuyện kế hoạch hoá sinh đẻ và tuyệt tự, không phải phê bình em.",
    },
    {
      q: "张巧的爷爷在出生时非常生气。",
      py: "Zhāng Qiǎo de yéye zài chūshēng shí fēicháng shēngqì.",
      vi: "Ông nội Trương Xảo lúc mới sinh ra đã rất tức giận.",
      a: false,
      why: "Câu này thiếu chữ chủ thể thành nghĩa “lúc ông nội chào đời” (đáp án chuẩn 4×). Đúng ra là lúc *Trương Xảo* chào đời, ông nội nghe tin là con gái mới tức suýt ngất.",
    },
    {
      q: "张巧的父母想要第二个孩子。",
      py: "Zhāng Qiǎo de fùmǔ xiǎngyào dì-èr gè háizi.",
      vi: "Bố mẹ Trương Xảo muốn sinh đứa con thứ hai.",
      a: true,
      why: "Trương Xảo nghe thấy bố mẹ bàn bạc chuyện sinh con thứ hai (商量着生二胎的事).",
    },
    {
      q: "小莉有一个幸福的家庭。",
      py: "Xiǎolì yǒu yí gè xìngfú de jiātíng.",
      vi: "Tiểu Lệ có một gia đình hạnh phúc.",
      a: true,
      why: "Bố mẹ Tiểu Lệ rất thương yêu bạn ấy và nghĩ nam nữ bình đẳng.",
    },
  ],
  extras: [
    {
      kind: "fill",
      label: "练习(四) 填空",
      items: [
        {
          parts: [
            "在张巧的家乡,很多人都认为",
            "男孩子",
            "家里的希望,因为男孩子可以",
            ",继承家里的",
            "。",
          ],
          answers: ["只有", "才是", "传宗接代", "香火"],
          py: "Zài Zhāng Qiǎo de jiāxiāng, hěn duō rén dōu rènwéi zhǐyǒu nánháizi cái shì jiālǐ de xīwàng, yīnwèi nánháizi kěyǐ chuánzōng jiēdài, jìchéng jiālǐ de xiānghuǒ.",
          vi: "Ở quê Trương Xảo, nhiều người cho rằng chỉ con trai mới là hy vọng của gia đình, vì con trai có thể nối dõi tông đường, thừa kế hương hoả.",
        },
        {
          parts: ["在张巧的家乡,有些人认为女孩子是", ",以后早晚是要", "的。"],
          answers: ["泼出去的水", "嫁给别人"],
          py: "Zài Zhāng Qiǎo de jiāxiāng, yǒuxiē rén rènwéi nǚháizi shì pō chūqù de shuǐ, yǐhòu zǎowǎn shì yào jià gěi biérén de.",
          vi: "Ở quê Trương Xảo, một số người cho rằng con gái như bát nước hắt đi, sau này sớm muộn cũng gả cho người khác.",
        },
        {
          parts: ["张巧的爸爸是个有", "思想的人。"],
          answers: ["重男轻女"],
          py: "Zhāng Qiǎo de bàba shì gè yǒu zhòng nán qīng nǚ sīxiǎng de rén.",
          vi: "Bố Trương Xảo là người có tư tưởng trọng nam khinh nữ.",
        },
        {
          parts: ["张巧家", ",所以,爷爷听到生了个女孩子时气得", "。"],
          answers: ["三代单传", "差点儿晕过去"],
          py: "Zhāng Qiǎo jiā sān dài dānchuán, suǒyǐ, yéye tīngdào shēng le gè nǚháizi shí qì de chàdiǎnr yūn guòqù.",
          vi: "Nhà Trương Xảo ba đời độc đinh, nên ông nội nghe tin sinh con gái tức suýt ngất.",
        },
        {
          parts: ["张巧的父母想", "。"],
          answers: ["生二胎"],
          py: "Zhāng Qiǎo de fùmǔ xiǎng shēng èrtāi.",
          vi: "Bố mẹ Trương Xảo muốn sinh con thứ hai.",
        },
      ],
    },
    {
      kind: "qa",
      label: "练习(五) 回答问题",
      items: [
        {
          q: "本文中谈到的传统观念是什么?",
          qp: "Běnwén zhōng tándào de chuántǒng guānniàn shì shénme?",
          qv: "Quan niệm truyền thống được nhắc đến trong bài là gì?",
          a: "就是重男轻女的观念:认为只有男孩子才能传宗接代、继承家里的香火;女孩子是泼出去的水,早晚要嫁给别人。",
          py: "Jiùshì zhòng nán qīng nǚ de guānniàn: rènwéi zhǐyǒu nánháizi cái néng chuánzōng jiēdài, jìchéng jiālǐ de xiānghuǒ; nǚháizi shì pō chūqù de shuǐ, zǎowǎn yào jià gěi biérén.",
          vi: "Đó là quan niệm trọng nam khinh nữ: cho rằng chỉ con trai mới nối dõi tông đường, thừa kế hương hoả; con gái như bát nước hắt đi, sớm muộn cũng gả cho nhà người khác.",
        },
        {
          q: "张巧为什么觉得自己的家不幸福?",
          qp: "Zhāng Qiǎo wèishénme juéde zìjǐ de jiā bú xìngfú?",
          qv: "Vì sao Trương Xảo thấy gia đình mình không hạnh phúc?",
          a: "因为她家重男轻女,她是女孩子:出生时爷爷气得差点儿晕过去,爸爸每天看见她就叹气唠叨,父母都不喜欢她,还商量着生二胎。",
          py: "Yīnwèi tā jiā zhòng nán qīng nǚ, tā shì nǚháizi: chūshēng shí yéye qì de chàdiǎnr yūn guòqù, bàba měitiān kànjiàn tā jiù tànqì láodao, fùmǔ dōu bù xǐhuan tā, hái shāngliangzhe shēng èrtāi.",
          vi: "Vì gia đình em trọng nam khinh nữ mà em lại là con gái: lúc em chào đời ông nội tức suýt ngất, bố ngày nào thấy em cũng thở dài cằn nhằn, bố mẹ đều không thích em và còn bàn sinh con thứ hai.",
        },
      ],
    },
  ],
};

export default function Lesson3() {
  return <LessonViewer lesson={lesson} />;
}
