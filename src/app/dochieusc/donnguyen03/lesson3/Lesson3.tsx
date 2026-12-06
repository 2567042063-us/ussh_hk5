import LessonViewer, { Lesson } from "../../LessonViewer";

const lesson: Lesson = {
  unit: "第三单元 · Đơn nguyên 3",
  title: "三、婚姻倒计时",
  titlePy: "Hūnyīn dàojìshí",
  titleVi: "Đếm ngược hôn nhân",
  paras: [
    [
      {
        zh: "景和景妻都觉得这样的日子再也没法过了。",
        py: "Jǐng hé Jǐng qī dōu juéde zhèyàng de rìzi zài yě méi fǎ guò le.",
        vi: "Cảnh và vợ Cảnh đều thấy những ngày tháng thế này không thể sống tiếp được nữa.",
      },
      {
        zh: "整天不是吵就是闹,谁也容不下谁。",
        py: "Zhěngtiān bú shì chǎo jiù shì nào, shéi yě róng bu xià shéi.",
        vi: "Suốt ngày không cãi thì cũng ầm ĩ, ai cũng không chịu nổi ai.",
      },
      {
        zh: "没有办法,他俩便订了个协定,给双方最后三个月的适应期。",
        py: "Méiyǒu bànfǎ, tā liǎ biàn dìng le ge xiédìng, gěi shuāngfāng zuìhòu sān gè yuè de shìyìngqī.",
        vi: "Hết cách, hai người bèn lập một thỏa thuận, cho đôi bên ba tháng cuối cùng để thích nghi.",
      },
      {
        zh: "如果三个月过后,俩人还是合不来,就友好地散伙;如果三个月后俩人都有所改进,能过下去了,就继续过。",
        py: "Rúguǒ sān gè yuè guòhòu, liǎ rén háishi hé bu lái, jiù yǒuhǎo de sànhuǒ; rúguǒ sān gè yuè hòu liǎ rén dōu yǒu suǒ gǎijìn, néng guò xiàqù le, jiù jìxù guò.",
        vi: "Nếu sau ba tháng hai người vẫn không hợp nhau thì chia tay trong hòa bình; nếu sau ba tháng cả hai có cải thiện, sống tiếp được thì tiếp tục.",
      },
    ],
    [
      {
        zh: "人往往对得到的东西不珍惜,而一旦要失去了,却又依依不舍。",
        py: "Rén wǎngwǎng duì dédào de dōngxi bù zhēnxī, ér yídàn yào shīqù le, què yòu yīyī bù shě.",
        vi: "Con người thường không trân trọng thứ đã có, nhưng một khi sắp mất thì lại lưu luyến không rời.",
      },
      {
        zh: "婚姻也是如此。",
        py: "Hūnyīn yě shì rúcǐ.",
        vi: "Hôn nhân cũng vậy.",
      },
      {
        zh: "夫妻一场,就剩最后三个月了,咬着牙也只有90多天,以后就自由了,为什么不彼此留个最后的好印象呢?",
        py: "Fūqī yì chǎng, jiù shèng zuìhòu sān gè yuè le, yǎozhe yá yě zhǐ yǒu jiǔshí duō tiān, yǐhòu jiù zìyóu le, wèishénme bù bǐcǐ liú ge zuìhòu de hǎo yìnxiàng ne?",
        vi: "Đã làm vợ chồng một lần, chỉ còn ba tháng cuối, nghiến răng chịu cũng chỉ hơn 90 ngày, sau đó là tự do, sao không để lại cho nhau ấn tượng tốt cuối cùng?",
      },
    ],
    [
      {
        zh: "于是,一向不做饭的景现在只要比妻子早下班,一回家他就下到厨房张罗饭菜,等妻子回到家时,饭菜常常都端到了桌上。",
        py: "Yúshì, yíxiàng bú zuòfàn de Jǐng xiànzài zhǐyào bǐ qīzi zǎo xiàbān, yì huíjiā tā jiù xiàdào chúfáng zhāngluo fàncài, děng qīzi huídào jiā shí, fàncài chángcháng dōu duāndào le zhuō shàng.",
        vi: "Thế là Cảnh, người xưa nay không nấu ăn, giờ hễ tan làm sớm hơn vợ, về nhà là xuống bếp lo cơm nước, đến khi vợ về, thức ăn thường đã bày sẵn trên bàn.",
      },
    ],
    [
      {
        zh: "一向爱唠叨的妻子也开始学会沉默,而且慢慢地改变了不喜欢清理房间的习惯,把杂乱无章的家收拾得既整洁又舒适。",
        py: "Yíxiàng ài láodao de qīzi yě kāishǐ xuéhuì chénmò, érqiě mànmàn de gǎibiàn le bù xǐhuan qīnglǐ fángjiān de xíguàn, bǎ záluàn wú zhāng de jiā shōushi de jì zhěngjié yòu shūshì.",
        vi: "Người vợ xưa nay hay cằn nhằn cũng bắt đầu học cách im lặng, lại dần dần bỏ thói quen không thích dọn phòng, dọn căn nhà bừa bộn thành vừa gọn gàng vừa thoải mái.",
      },
    ],
    [
      {
        zh: "景从来不陪妻子逛街,更不用说陪她买菜了。",
        py: "Jǐng cónglái bù péi qīzi guàngjiē, gèng búyòng shuō péi tā mǎicài le.",
        vi: "Cảnh xưa nay chưa từng đi dạo phố cùng vợ, huống chi là đi chợ cùng.",
      },
      {
        zh: "可是现在,周末早上只要妻子一邀请,他就提上菜篮子跟着一起去菜市场。",
        py: "Kěshì xiànzài, zhōumò zǎoshang zhǐyào qīzi yì yāoqǐng, tā jiù tíshàng càilánzi gēnzhe yìqǐ qù càishìchǎng.",
        vi: "Nhưng giờ, sáng cuối tuần hễ vợ vừa mời, anh xách giỏ đi chợ cùng ngay.",
      },
      {
        zh: "妻子邀请他的理由是:免得我三个月后离开了你,你连菜价也不知道,只好让小商小贩宰了。",
        py: "Qīzi yāoqǐng tā de lǐyóu shì: miǎnde wǒ sān gè yuè hòu líkāi le nǐ, nǐ lián càijià yě bù zhīdào, zhǐhǎo ràng xiǎo shāng xiǎo fàn zǎi le.",
        vi: "Lý do vợ mời anh là: để khỏi sau ba tháng em rời xa anh, anh đến giá rau cũng không biết, đành bị tiểu thương chặt chém.",
      },
      {
        zh: "他也觉得这话有理,现在就当是为三个月后作准备吧。",
        py: "Tā yě juéde zhè huà yǒu lǐ, xiànzài jiù dàngshì wèi sān gè yuè hòu zuò zhǔnbèi ba.",
        vi: "Anh cũng thấy lời này có lý, bây giờ coi như chuẩn bị cho ba tháng sau vậy.",
      },
    ],
    [
      {
        zh: "婚姻倒计时给他俩带来了紧迫感、危机感和末日感。",
        py: "Hūnyīn dàojìshí gěi tā liǎ dàilái le jǐnpò gǎn, wēijī gǎn hé mòrì gǎn.",
        vi: "Đếm ngược hôn nhân đem lại cho hai người cảm giác cấp bách, khủng hoảng và ngày tận thế.",
      },
      {
        zh: "他俩都在心里默默地计算着时间:我俩婚姻存在的时间还有88天、87天……还剩最后一天。",
        py: "Tā liǎ dōu zài xīnlǐ mòmò de jìsuànzhe shíjiān: wǒ liǎ hūnyīn cúnzài de shíjiān hái yǒu bāshíbā tiān, bāshíqī tiān…… hái shèng zuìhòu yì tiān.",
        vi: "Cả hai đều thầm tính thời gian trong lòng: hôn nhân của đôi ta còn 88 ngày, 87 ngày… còn đúng một ngày cuối.",
      },
    ],
    [
      {
        zh: "三个月的期限到了,他俩各自都向对方所期望的方向努力靠近了一大步。",
        py: "Sān gè yuè de qīxiàn dào le, tā liǎ gèzì dōu xiàng duìfāng suǒ qīwàng de fāngxiàng nǔlì kàojìn le yí dà bù.",
        vi: "Hạn ba tháng đã đến, mỗi người đều nỗ lực tiến một bước lớn về hướng mà đối phương mong đợi.",
      },
      {
        zh: "当婚姻倒计时为0天时,他俩似乎都十分健忘,早已“忘”掉了那个协定。",
        py: "Dāng hūnyīn dàojìshí wéi líng tiān shí, tā liǎ sìhū dōu shífēn jiànwàng, zǎoyǐ “wàng” diào le nàge xiédìng.",
        vi: "Khi đếm ngược hôn nhân về 0 ngày, hai người dường như đều rất hay quên, đã “quên” mất bản thỏa thuận kia từ lâu.",
      },
    ],
  ],
  vocab: [
    {
      zh: "吵闹",
      py: "chǎonào",
      hv: "sảo náo",
      vi: "cãi om sòm; tranh cãi ầm ĩ",
      syn: "",
    },
    {
      zh: "不是A就是B",
      py: "bú shì A jiù shì B",
      hv: "",
      vi: "không phải A thì là B, 不是吵就是闹,",
      syn: "",
    },
    {
      zh: "容不下",
      py: "róng bu xià",
      hv: "dung bất hạ",
      vi: "không chịu nổi, không dung thứ được",
      syn: "容忍不了, 受不了",
    },
    {
      zh: "协定",
      py: "xiédìng",
      hv: "hiệp định",
      vi: "thỏa thuận (hai bên cùng tuân thủ)",
      syn: "协议",
    },
    {
      zh: "适应期",
      py: "shìyìngqī",
      hv: "thích ứng kỳ",
      vi: "thời gian thích nghi",
      syn: "磨合期",
    },
    {
      zh: "合不来",
      py: "hé bu lái",
      hv: "hợp bất lai",
      vi: "không hợp nhau",
      syn: "不和, 处不来",
    },
    {
      zh: "散伙",
      py: "sànhuǒ",
      hv: "tán hỏa",
      vi: "chia tay, giải tán",
      syn: "分手, 分开",
    },
    {
      zh: "有所改进",
      py: "yǒu suǒ gǎijìn",
      hv: "hữu sở cải tiến",
      vi: "có cải thiện, tiến bộ phần nào",
      syn: "有所进步",
    },
    {
      zh: "依依不舍",
      py: "yīyī bù shě",
      hv: "y y bất xá",
      vi: "lưu luyến không rời",
      syn: "恋恋不舍, 难舍难分",
    },
    {
      zh: "夫妻一场",
      py: "fūqī yì chǎng",
      hv: "phu thê nhất trường",
      vi: "đã từng là vợ chồng một thời",
      syn: "—",
    },
    {
      zh: "张罗",
      py: "zhāngluo",
      hv: "trương la",
      vi: "lo liệu, sắp xếp chuẩn bị",
      syn: "筹备, 操办",
    },
    {
      zh: "唠叨",
      py: "láodao",
      hv: "lao thao",
      vi: "cằn nhằn, lải nhải",
      syn: "啰唆, 絮叨",
    },
    {
      zh: "杂乱无章",
      py: "záluàn wú zhāng",
      hv: "tạp loạn vô chương",
      vi: "bừa bộn, lộn xộn",
      syn: "乱七八糟",
    },
    {
      zh: "免得",
      py: "miǎnde",
      hv: "miễn đắc",
      vi: "để khỏi, kẻo",
      syn: "以免, 省得",
    },
    {
      zh: "宰",
      py: "zǎi",
      hv: "tể",
      vi: "chặt chém (bán giá cắt cổ); giết mổ",
      syn: "敲竹杠",
    },
    {
      zh: "倒计时",
      py: "dàojìshí",
      hv: "đảo kế thời",
      vi: "đếm ngược",
      syn: "—",
    },
    {
      zh: "健忘",
      py: "jiànwàng",
      hv: "kiện vong",
      vi: "hay quên",
      syn: "忘性大",
    },
  ],
  usage: {
    容不下:
      "Dạng khả năng phủ định V + 不 + 下: không chứa nổi, không dung thứ nổi. 谁也容不下谁.",
    协定: "Thỏa thuận chính thức mà đôi bên cùng tuân thủ: 订协定 (lập thỏa thuận).",
    适应期: "Giai đoạn thích nghi; với quan hệ hai người còn nói 磨合期.",
    合不来: "V + 不 + 来: không hợp nhau, không hòa hợp. Trái nghĩa 合得来.",
    散伙: "Khẩu ngữ: giải tán, chia tay (nhóm, hùn hạp, vợ chồng), sắc thái đời thường.",
    有所改进:
      "有所 + động từ hai âm tiết (thư diện): có phần…; 有所改进 = có cải thiện đôi chút.",
    依依不舍: "Thành ngữ lưu luyến không rời, thường tả lúc chia tay.",
    夫妻一场:
      "Dạng “danh từ + 一场”: đã từng làm vợ chồng một lần, ngụ ý đáng trân trọng.",
    张罗: "Khẩu ngữ: lo liệu, sắp xếp chuẩn bị (cơm nước, tiệc tùng). Đọc zhāngluo (nhẹ).",
    唠叨: "Cằn nhằn lải nhải; 爱唠叨 = hay cằn nhằn.",
    杂乱无章: "Thành ngữ: bừa bộn, thiếu trật tự. Làm định ngữ: 杂乱无章的家.",
    免得: "Liên từ: để khỏi, kẻo (vế sau là điều không mong muốn): 免得我离开了你…",
    宰: "Nghĩa gốc “giết mổ”; khẩu ngữ: bị chặt chém, bán giá cắt cổ: 被宰了.",
    倒计时: "Đếm ngược thời gian, dùng cho sự kiện sắp đến.",
    健忘: "Hay quên. Ở đây dùng hóm hỉnh: cố ý “quên” bản thỏa thuận.",
  },
  ex1: [
    {
      q: "容不下",
      py: "róng bu xià",
      vi: "không chịu nổi, không dung thứ nổi",
      a: 1,
      opts: [
        ["装不下", "zhuāng bu xià", "Chứa không hết"],
        ["不原谅", "bù yuánliàng", "Không tha thứ"],
        ["不允许", "bù yǔnxǔ", "Không cho phép"],
        ["放不下", "fàng bu xià", "Đặt không xuống"],
      ],
    },
    {
      q: "协定",
      py: "xiédìng",
      vi: "thỏa thuận",
      a: 2,
      opts: [
        [
          "互相帮助的决定",
          "hùxiāng bāngzhù de juédìng",
          "Quyết định giúp đỡ lẫn nhau",
        ],
        ["友好的决定", "yǒuhǎo de juédìng", "Quyết định thân thiện"],
        [
          "商量后做出的共同遵守的决定",
          "shāngliang hòu zuòchū de gòngtóng zūnshǒu de juédìng",
          "Quyết định sau khi bàn bạc mà cả hai cùng tuân thủ",
        ],
        [
          "经过互相帮助作出的最后的决定",
          "jīngguò hùxiāng bāngzhù zuòchū de zuìhòu de juédìng",
          "Quyết định cuối cùng sau khi giúp nhau",
        ],
      ],
    },
    {
      q: "合不来",
      py: "hé bu lái",
      vi: "không hợp nhau",
      a: 0,
      opts: [
        ["不能在一起", "bù néng zài yìqǐ", "Không thể ở bên nhau"],
        ["无法放在一起", "wúfǎ fàng zài yìqǐ", "Không thể để chung"],
        ["不能一起来", "bù néng yìqǐ lái", "Không thể cùng đến"],
        ["无法合上", "wúfǎ héshàng", "Không thể đóng lại"],
      ],
    },
    {
      q: "散伙",
      py: "sànhuǒ",
      vi: "chia tay, giải tán",
      a: 3,
      opts: [
        ["解散", "jiěsàn", "Giải tán"],
        ["大家都散了", "dàjiā dōu sàn le", "Mọi người đều tản đi"],
        ["离开", "líkāi", "Rời đi"],
        ["分开", "fēnkāi", "Chia tay, tách ra"],
      ],
    },
    {
      q: "有所改进",
      py: "yǒu suǒ gǎijìn",
      vi: "có cải thiện, tiến bộ phần nào",
      a: 2,
      opts: [
        [
          "因为改变所以进步",
          "yīnwèi gǎibiàn suǒyǐ jìnbù",
          "Vì thay đổi nên tiến bộ",
        ],
        [
          "因为进步所以改变",
          "yīnwèi jìnbù suǒyǐ gǎibiàn",
          "Vì tiến bộ nên thay đổi",
        ],
        ["有改变、有进步", "yǒu gǎibiàn, yǒu jìnbù", "Có thay đổi, có tiến bộ"],
        [
          "所有的都改变了、进步了",
          "suǒyǒu de dōu gǎibiàn le, jìnbù le",
          "Tất cả đều đã thay đổi, tiến bộ",
        ],
      ],
    },
    {
      q: "依依不舍",
      py: "yīyī bù shě",
      vi: "lưu luyến không rời",
      a: 2,
      opts: [
        ["靠在那儿舍不得走", "kào zài nàr shěbude zǒu", "Dựa ở đó không nỡ đi"],
        [
          "不愿放开的样子",
          "bú yuàn fàngkāi de yàngzi",
          "Vẻ không muốn buông ra",
        ],
        ["非常留恋", "fēicháng liúliàn", "Vô cùng lưu luyến"],
        [
          "来回摇摆不能决定",
          "láihuí yáobǎi bù néng juédìng",
          "Chao đảo không quyết định được",
        ],
      ],
    },
    {
      q: "夫妻一场",
      py: "fūqī yì chǎng",
      vi: "đã làm vợ chồng một lần",
      a: 3,
      opts: [
        [
          "夫妻看了一场戏",
          "fūqī kàn le yì chǎng xì",
          "Vợ chồng xem một vở kịch",
        ],
        [
          "夫妻演了一场戏",
          "fūqī yǎn le yì chǎng xì",
          "Vợ chồng diễn một vở kịch",
        ],
        ["演了一回夫妻", "yǎn le yì huí fūqī", "Đóng vai vợ chồng một lần"],
        ["做了一回夫妻", "zuò le yì huí fūqī", "Từng làm vợ chồng một lần"],
      ],
    },
    {
      q: "张罗",
      py: "zhāngluo",
      vi: "lo liệu, chuẩn bị",
      a: 1,
      opts: [
        [
          "打开放饭菜的东西",
          "dǎkāi fàng fàncài de dōngxi",
          "Mở đồ đựng thức ăn",
        ],
        ["准备", "zhǔnbèi", "Chuẩn bị"],
        ["寻找", "xúnzhǎo", "Tìm kiếm"],
        ["计划做什么", "jìhuà zuò shénme", "Lên kế hoạch làm gì"],
      ],
    },
    {
      q: "免得",
      py: "miǎnde",
      vi: "để khỏi, kẻo",
      a: 2,
      opts: [
        ["免费得到", "miǎnfèi dédào", "Nhận miễn phí"],
        ["避免得到", "bìmiǎn dédào", "Tránh nhận được"],
        ["为了避免", "wèile bìmiǎn", "Để tránh"],
        ["不要得到", "búyào dédào", "Đừng nhận"],
      ],
    },
    {
      q: "宰",
      py: "zǎi",
      vi: "chặt chém (đòi giá cắt cổ)",
      a: 2,
      opts: [
        ["杀", "shā", "Giết"],
        ["被杀", "bèi shā", "Bị giết"],
        ["要高价", "yào gāojià", "Đòi giá cao"],
        ["被要了高价", "bèi yào le gāojià", "Bị đòi giá cao"],
      ],
    },
    {
      q: "健忘",
      py: "jiànwàng",
      vi: "hay quên",
      a: 0,
      opts: [
        ["容易忘记", "róngyì wàngjì", "Dễ quên"],
        ["忘记健康", "wàngjì jiànkāng", "Quên sức khỏe"],
        ["不想忘记", "bù xiǎng wàngjì", "Không muốn quên"],
        ["忘记锻炼", "wàngjì duànliàn", "Quên tập luyện"],
      ],
    },
  ],
  ex2: [
    {
      q: "“婚姻倒计时”的意思是",
      py: "“Hūnyīn dàojìshí” de yìsi shì",
      vi: "Nghĩa của “đếm ngược hôn nhân” là",
      a: 2,
      opts: [
        [
          "景和景妻觉得日子再也没法过了",
          "Jǐng hé Jǐng qī juéde rìzi zài yě méi fǎ guò le",
          "Cảnh và vợ thấy cuộc sống không thể tiếp tục được nữa",
        ],
        [
          "整天不是吵就是闹的日子应该马上结束",
          "zhěngtiān bú shì chǎo jiù shì nào de rìzi yīnggāi mǎshàng jiéshù",
          "Những ngày suốt ngày cãi cọ nên chấm dứt ngay",
        ],
        [
          "景和景妻决定再过最后三个月的婚姻生活",
          "Jǐng hé Jǐng qī juédìng zài guò zuìhòu sān gè yuè de hūnyīn shēnghuó",
          "Cảnh và vợ quyết định sống thêm ba tháng hôn nhân cuối cùng",
        ],
        [
          "景和景妻再也无法容忍对方了",
          "Jǐng hé Jǐng qī zài yě wúfǎ róngrěn duìfāng le",
          "Cảnh và vợ không thể chịu nổi nhau nữa",
        ],
      ],
    },
    {
      q: "本文想说明",
      py: "Běnwén xiǎng shuōmíng",
      vi: "Bài này muốn nói rõ rằng",
      a: 2,
      opts: [
        [
          "婚姻倒计时是改变夫妻关系的一个好方法",
          "hūnyīn dàojìshí shì gǎibiàn fūqī guānxi de yí gè hǎo fāngfǎ",
          "Đếm ngược hôn nhân là cách hay để thay đổi quan hệ vợ chồng",
        ],
        [
          "要改变夫妻关系至少要有三个月",
          "yào gǎibiàn fūqī guānxi zhìshǎo yào yǒu sān gè yuè",
          "Muốn thay đổi quan hệ vợ chồng ít nhất cần ba tháng",
        ],
        [
          "如果双方都能够改进自己,原谅对方,婚姻还是可以继续的",
          "rúguǒ shuāngfāng dōu nénggòu gǎijìn zìjǐ, yuánliàng duìfāng, hūnyīn háishi kěyǐ jìxù de",
          "Nếu đôi bên đều cải thiện bản thân, tha thứ cho nhau thì hôn nhân vẫn có thể tiếp tục",
        ],
        [
          "人对已经得到的东西常常不珍惜,一旦要失去时才会觉得珍贵",
          "rén duì yǐjīng dédào de dōngxi chángcháng bù zhēnxī, yídàn yào shīqù shí cái huì juéde zhēnguì",
          "Người ta thường không trân trọng thứ đã có, đến khi sắp mất mới thấy quý",
        ],
      ],
    },
    {
      q: "从课文中,我们可以看到一开始",
      py: "Cóng kèwén zhōng, wǒmen kěyǐ kàndào yì kāishǐ",
      vi: "Từ bài khoá, ta thấy ban đầu",
      a: 3,
      opts: [
        ["景想离婚", "Jǐng xiǎng líhūn", "Cảnh muốn ly hôn"],
        ["景妻想离婚", "Jǐng qī xiǎng líhūn", "Vợ Cảnh muốn ly hôn"],
        [
          "他们都不想离婚",
          "tāmen dōu bù xiǎng líhūn",
          "Cả hai đều không muốn ly hôn",
        ],
        ["他们都想离婚", "tāmen dōu xiǎng líhūn", "Cả hai đều muốn ly hôn"],
      ],
    },
    {
      q: "婚姻倒计时的结果是",
      py: "Hūnyīn dàojìshí de jiéguǒ shì",
      vi: "Kết quả của đếm ngược hôn nhân là",
      a: 2,
      opts: [
        [
          "景不想离婚了",
          "Jǐng bù xiǎng líhūn le",
          "Cảnh không muốn ly hôn nữa",
        ],
        [
          "景妻不想离婚了",
          "Jǐng qī bù xiǎng líhūn le",
          "Vợ Cảnh không muốn ly hôn nữa",
        ],
        [
          "他们都不想离婚了",
          "tāmen dōu bù xiǎng líhūn le",
          "Cả hai đều không muốn ly hôn nữa",
        ],
        [
          "他们都想离婚了",
          "tāmen dōu xiǎng líhūn le",
          "Cả hai đều muốn ly hôn",
        ],
      ],
    },
    {
      q: "这种变化的原因是",
      py: "Zhè zhǒng biànhuà de yuányīn shì",
      vi: "Nguyên nhân của sự thay đổi này là",
      a: 3,
      opts: [
        ["景开始做饭了", "Jǐng kāishǐ zuòfàn le", "Cảnh bắt đầu nấu cơm"],
        [
          "景妻开始清理房间了",
          "Jǐng qī kāishǐ qīnglǐ fángjiān le",
          "Vợ Cảnh bắt đầu dọn phòng",
        ],
        [
          "他们开始一起去买菜了",
          "tāmen kāishǐ yìqǐ qù mǎicài le",
          "Họ bắt đầu cùng đi chợ",
        ],
        [
          "他们都向对方期望的方向努力了",
          "tāmen dōu xiàng duìfāng qīwàng de fāngxiàng nǔlì le",
          "Cả hai đều nỗ lực theo hướng đối phương mong đợi",
        ],
      ],
    },
    {
      q: "景为什么开始做饭买菜了?",
      py: "Jǐng wèishénme kāishǐ zuòfàn mǎicài le?",
      vi: "Vì sao Cảnh bắt đầu nấu cơm, đi chợ?",
      a: 1,
      opts: [
        [
          "想学会怎么做家务",
          "xiǎng xuéhuì zěnme zuò jiāwù",
          "Muốn học cách làm việc nhà",
        ],
        [
          "想给妻子留个好印象",
          "xiǎng gěi qīzi liú ge hǎo yìnxiàng",
          "Muốn để lại ấn tượng tốt cho vợ",
        ],
        [
          "想让妻子高兴高兴",
          "xiǎng ràng qīzi gāoxìng gāoxìng",
          "Muốn làm vợ vui",
        ],
        [
          "不想和妻子离婚",
          "bù xiǎng hé qīzi líhūn",
          "Không muốn ly hôn với vợ",
        ],
      ],
    },
    {
      q: "景妻为什么要邀请景一起去买菜?",
      py: "Jǐng qī wèishénme yào yāoqǐng Jǐng yìqǐ qù mǎicài?",
      vi: "Vì sao vợ Cảnh mời Cảnh cùng đi chợ?",
      a: 1,
      opts: [
        [
          "想给景留个好印象",
          "xiǎng gěi Jǐng liú ge hǎo yìnxiàng",
          "Muốn để lại ấn tượng tốt cho Cảnh",
        ],
        [
          "想让景学会怎么买菜",
          "xiǎng ràng Jǐng xuéhuì zěnme mǎicài",
          "Muốn Cảnh học cách đi chợ",
        ],
        [
          "想和景多待一会儿",
          "xiǎng hé Jǐng duō dāi yíhuìr",
          "Muốn ở bên Cảnh thêm chút nữa",
        ],
        [
          "不想和景离婚",
          "bù xiǎng hé Jǐng líhūn",
          "Không muốn ly hôn với Cảnh",
        ],
      ],
    },
  ],
  ex3: [
    {
      q: "景和妻子常常吵架。",
      py: "Jǐng hé qīzi chángcháng chǎojià.",
      vi: "Cảnh và vợ thường cãi nhau.",
      a: true,
      why: "Bài viết: suốt ngày không cãi thì cũng ầm ĩ.",
    },
    {
      q: "他们决定三个月后离婚。",
      py: "Tāmen juédìng sān gè yuè hòu líhūn.",
      vi: "Họ quyết định ba tháng sau sẽ ly hôn.",
      a: false,
      why: "Thỏa thuận có điều kiện: sau ba tháng vẫn không hợp mới chia tay, có cải thiện thì tiếp tục.",
    },
    {
      q: "开始景和景妻都非常想离婚。",
      py: "Kāishǐ Jǐng hé Jǐng qī dōu fēicháng xiǎng líhūn.",
      vi: "Lúc đầu cả Cảnh và vợ đều rất muốn ly hôn.",
      a: true,
      why: "Cả hai đều thấy cuộc sống thế này không thể tiếp tục.",
    },
    {
      q: "这三个月中,景常常把饭菜做好等妻子。",
      py: "Zhè sān gè yuè zhōng, Jǐng chángcháng bǎ fàncài zuòhǎo děng qīzi.",
      vi: "Trong ba tháng này, Cảnh thường nấu sẵn cơm nước chờ vợ.",
      a: true,
      why: "Khi vợ về, thức ăn thường đã bày sẵn trên bàn.",
    },
    {
      q: "他们的家一向是既整洁又舒适。",
      py: "Tāmen de jiā yíxiàng shì jì zhěngjié yòu shūshì.",
      vi: "Nhà họ xưa nay vừa gọn gàng vừa thoải mái.",
      a: false,
      why: "Trước đây vợ không thích dọn dẹp; chỉ sau khi đếm ngược nhà mới gọn gàng, thoải mái.",
    },
    {
      q: "景妻是一个比较沉默的人。",
      py: "Jǐng qī shì yí gè bǐjiào chénmò de rén.",
      vi: "Vợ Cảnh là người khá trầm lặng.",
      a: false,
      why: "Xưa nay cô hay cằn nhằn, chỉ gần đây mới học cách im lặng.",
    },
    {
      q: "景不喜欢陪妻子逛街,但常陪妻子逛菜场。",
      py: "Jǐng bù xǐhuan péi qīzi guàngjiē, dàn cháng péi qīzi guàng càichǎng.",
      vi: "Cảnh không thích đi dạo phố cùng vợ nhưng thường cùng vợ đi chợ.",
      a: false,
      why: "Xưa nay anh không đi dạo phố, càng không đi chợ cùng; chỉ trong ba tháng đếm ngược mới đi theo lời mời.",
    },
    {
      q: "在菜场买菜一不小心就会被小商小贩宰了。",
      py: "Zài càichǎng mǎicài yì bù xiǎoxīn jiù huì bèi xiǎo shāng xiǎo fàn zǎi le.",
      vi: "Đi chợ mua rau chỉ cần bất cẩn là bị tiểu thương chặt chém.",
      a: false,
      why: "Đây chỉ là lý do vợ viện ra để mời chồng, không phải khẳng định chung của bài.",
    },
    {
      q: "婚姻倒计时使他们都觉得很紧张。",
      py: "Hūnyīn dàojìshí shǐ tāmen dōu juéde hěn jǐnzhāng.",
      vi: "Đếm ngược hôn nhân khiến cả hai đều thấy rất căng thẳng.",
      a: true,
      why: "Bài nói nó đem lại cảm giác cấp bách, khủng hoảng và ngày tận thế.",
    },
    {
      q: "三个月后他们都忘了他们的协定。",
      py: "Sān gè yuè hòu tāmen dōu wàng le tāmen de xiédìng.",
      vi: "Ba tháng sau cả hai đều quên mất thỏa thuận của họ.",
      a: false,
      why: "Chữ “忘” trong bài đặt trong ngoặc kép, mang nghĩa bóng: họ không còn nghĩ đến chuyện chia tay, chứ không phải quên thật.",
    },
  ],
  extras: [
    {
      kind: "fill",
      label: "练习(四) 填空",
      items: [
        {
          parts: ["景和景妻整天不是", "就是", "。"],
          answers: ["吵", "闹"],
          py: "Jǐng hé Jǐng qī zhěngtiān bú shì chǎo jiù shì nào.",
          vi: "Cảnh và vợ suốt ngày không cãi thì cũng ầm ĩ.",
        },
        {
          parts: ["如果三个月后,俩人还是", ",就友好地", "。"],
          answers: ["合不来", "散伙"],
          py: "Rúguǒ sān gè yuè hòu, liǎ rén háishi hé bu lái, jiù yǒuhǎo de sànhuǒ.",
          vi: "Nếu sau ba tháng hai người vẫn không hợp nhau thì chia tay trong hòa bình.",
        },
        {
          parts: ["人往往对已经得到的东西", ",一旦要失去了却又", "。"],
          answers: ["不珍惜", "依依不舍"],
          py: "Rén wǎngwǎng duì yǐjīng dédào de dōngxi bù zhēnxī, yídàn yào shīqù le què yòu yīyī bù shě.",
          vi: "Con người thường không trân trọng thứ đã có, nhưng một khi sắp mất thì lại lưu luyến không rời.",
        },
        {
          parts: [
            "夫妻",
            ",就只剩最后三个月了,",
            "也只有90多天,以后就自由了。",
          ],
          answers: ["一场", "咬着牙"],
          py: "Fūqī yì chǎng, jiù zhǐ shèng zuìhòu sān gè yuè le, yǎozhe yá yě zhǐ yǒu jiǔshí duō tiān, yǐhòu jiù zìyóu le.",
          vi: "Đã làm vợ chồng một lần, chỉ còn ba tháng cuối, nghiến răng chịu cũng chỉ hơn 90 ngày, sau đó là tự do.",
        },
        {
          parts: ["景一回家就赶忙", "厨房", "饭菜。"],
          answers: ["下到", "张罗"],
          py: "Jǐng yì huíjiā jiù gǎnmáng xiàdào chúfáng zhāngluo fàncài.",
          vi: "Cảnh vừa về nhà là vội xuống bếp lo cơm nước.",
        },
        {
          parts: ["景妻把", "的家收拾得", "。"],
          answers: ["杂乱无章", "既整洁又舒适"],
          py: "Jǐng qī bǎ záluàn wú zhāng de jiā shōushi de jì zhěngjié yòu shūshì.",
          vi: "Vợ Cảnh dọn căn nhà bừa bộn thành vừa gọn gàng vừa thoải mái.",
        },
        {
          parts: ["婚姻倒计时给他俩都带来了", "、", "和", "。"],
          answers: ["紧迫感", "危机感", "末日感"],
          py: "Hūnyīn dàojìshí gěi tā liǎ dōu dàilái le jǐnpò gǎn, wēijī gǎn hé mòrì gǎn.",
          vi: "Đếm ngược hôn nhân đem lại cho cả hai cảm giác cấp bách, khủng hoảng và ngày tận thế.",
        },
      ],
    },
    {
      kind: "qa",
      label: "练习(五) 回答问题",
      items: [
        {
          q: "在倒计时开始以前的日子里,景和景妻的生活是什么样的?",
          qp: "Zài dàojìshí kāishǐ yǐqián de rìzi lǐ, Jǐng hé Jǐng qī de shēnghuó shì shénmeyàng de?",
          qv: "Trước khi bắt đầu đếm ngược, cuộc sống của Cảnh và vợ ra sao?",
          a: "他们整天不是吵就是闹,谁也容不下谁,都觉得这样的日子再也没法过了。",
          py: "Tāmen zhěngtiān bú shì chǎo jiù shì nào, shéi yě róng bu xià shéi, dōu juéde zhèyàng de rìzi zài yě méi fǎ guò le.",
          vi: "Họ suốt ngày không cãi thì cũng ầm ĩ, ai cũng không chịu nổi ai, đều thấy cuộc sống như thế không thể tiếp tục.",
        },
        {
          q: "在倒计时的三个月里,他们的生活是什么样的?",
          qp: "Zài dàojìshí de sān gè yuè lǐ, tāmen de shēnghuó shì shénmeyàng de?",
          qv: "Trong ba tháng đếm ngược, cuộc sống của họ ra sao?",
          a: "景下班早就回家张罗饭菜,周末陪妻子去菜市场;妻子学会了沉默,把家收拾得整洁舒适。两人都有紧迫感,并且各自向对方期望的方向努力。",
          py: "Jǐng xiàbān zǎo jiù huíjiā zhāngluo fàncài, zhōumò péi qīzi qù càishìchǎng; qīzi xuéhuì le chénmò, bǎ jiā shōushi de zhěngjié shūshì. Liǎng rén dōu yǒu jǐnpò gǎn, bìngqiě gèzì xiàng duìfāng qīwàng de fāngxiàng nǔlì.",
          vi: "Cảnh tan làm sớm là về nhà lo cơm nước, cuối tuần cùng vợ đi chợ; vợ học cách im lặng, dọn nhà gọn gàng thoải mái. Cả hai đều có cảm giác cấp bách và mỗi người nỗ lực theo hướng đối phương mong đợi.",
        },
        {
          q: "景以前有哪些缺点?",
          qp: "Jǐng yǐqián yǒu nǎxiē quēdiǎn?",
          qv: "Trước đây Cảnh có những khuyết điểm nào?",
          a: "景一向不做饭,从来不陪妻子逛街,更不陪她买菜。",
          py: "Jǐng yíxiàng bú zuòfàn, cónglái bù péi qīzi guàngjiē, gèng bù péi tā mǎicài.",
          vi: "Cảnh xưa nay không nấu cơm, chưa từng đi dạo phố cùng vợ, càng không đi chợ cùng cô.",
        },
        {
          q: "景妻以前有哪些缺点?",
          qp: "Jǐng qī yǐqián yǒu nǎxiē quēdiǎn?",
          qv: "Trước đây vợ Cảnh có những khuyết điểm nào?",
          a: "景妻一向爱唠叨,不喜欢清理房间,家里杂乱无章。",
          py: "Jǐng qī yíxiàng ài láodao, bù xǐhuan qīnglǐ fángjiān, jiālǐ záluàn wú zhāng.",
          vi: "Vợ Cảnh xưa nay hay cằn nhằn, không thích dọn dẹp phòng ốc, nhà cửa bừa bộn.",
        },
      ],
    },
  ],
};

export default function Lesson3() {
  return <LessonViewer lesson={lesson} />;
}
