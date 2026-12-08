"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// 课文 (bài 9 综合填空: 占座位): [[ [ "câu có {1|đáp án}", "pinyin", "tiếng Việt" ], ... ], ... ]
const P = [
  [
    [
      "我是去年九月到这个大学学习的。",
      "Wǒ shì qùnián jiǔ yuè dào zhège dàxué xuéxí de.",
      "Tôi đến trường đại học này học vào tháng Chín năm ngoái.",
    ],
    [
      "以前曾在另一个学校学过一年汉语。",
      "Yǐqián céng zài lìng yí ge xuéxiào xuéguo yì nián Hànyǔ.",
      "Trước đây tôi từng học tiếng Hán một năm ở một trường khác.",
    ],
    [
      "刚来中国时我只是想看看,玩儿玩儿,没想好好儿学,对自己没有什么要求,常常不上课,跟朋友一起到外边去逛。",
      "Gāng lái Zhōngguó shí wǒ zhǐshì xiǎng kànkan, wánrwanr, méi xiǎng hǎohāor xué, duì zìjǐ méiyǒu shénme yāoqiú, chángcháng bú shàngkè, gēn péngyou yìqǐ dào wàibian qù guàng.",
      "Lúc mới đến Trung Quốc tôi chỉ muốn xem xem, chơi chơi, không nghĩ đến chuyện học cho tử tế, không đặt yêu cầu gì với bản thân, thường xuyên nghỉ học, cùng bạn bè ra ngoài dạo chơi.",
    ],
    [
      "来到这个学校以后,才发现过去的一年真是白过了,学到的东西太少了,汉语水平一点儿也没有提高。",
      "Láidào zhège xuéxiào yǐhòu, cái fāxiàn guòqù de yì nián zhēn shì bái guò le, xuédào de dōngxi tài shǎo le, Hànyǔ shuǐpíng yìdiǎnr yě méiyǒu tígāo.",
      "Đến trường này rồi tôi mới phát hiện một năm qua thật sự trôi qua vô ích, học được quá ít, trình độ tiếng Hán không tiến bộ chút nào.",
    ],
    [
      "而且,我从来没去过学校的图书馆。",
      "Érqiě, wǒ cónglái méi qù guo xuéxiào de túshūguǎn.",
      "Hơn nữa, tôi chưa từng đến thư viện của trường.",
    ],
  ],
  [
    [
      "这一天,因为要准备考试,宿舍楼里不太安静,我只好去图书馆复习。",
      "Zhè yì tiān, yīnwèi yào zhǔnbèi kǎoshì, sùshè lóu lǐ bú tài ānjìng, wǒ zhǐhǎo qù túshūguǎn fùxí.",
      "Hôm đó, vì phải chuẩn bị thi, trong ký túc xá không yên tĩnh lắm, tôi đành đến thư viện ôn bài.",
    ],
    [
      "到阅览室一看,一个空座位也没有,所有的座位都已经有人了。",
      "Dào yuèlǎnshì yí kàn, yí ge kòng zuòwèi yě méiyǒu, suǒyǒu de zuòwèi dōu yǐjīng yǒu rén le.",
      "Đến phòng đọc nhìn thì không còn một chỗ trống nào, tất cả chỗ ngồi đều đã có người.",
    ],
    [
      "这时一个中国同学让我坐他的位子,我觉得很不好意思。",
      "Zhè shí yí ge Zhōngguó tóngxué ràng wǒ zuò tā de wèizi, wǒ juéde hěn bù hǎoyìsi.",
      "Lúc này một bạn học Trung Quốc nhường tôi ngồi chỗ của bạn ấy, tôi thấy rất ngại.",
    ],
    [
      "他还告诉我,要想在这儿看书{1|就}应该早点儿来。",
      "Tā hái gàosu wǒ, yào xiǎng zài zhèr kàn shū jiù yīnggāi zǎo diǎnr lái.",
      "Bạn ấy còn nói với tôi, muốn đọc sách ở đây thì nên đến sớm một chút.",
    ],
  ],
  [
    [
      "第二天上午我没有课,所以吃了早饭就又到图书馆去了,心想这次一定能找到一个好座位。",
      "Dì-èr tiān shàngwǔ wǒ méiyǒu kè, suǒyǐ chī le zǎofàn jiù yòu dào túshūguǎn qù le, xīn xiǎng zhè cì yídìng néng zhǎodào yí ge hǎo zuòwèi.",
      "Sáng hôm sau tôi không có tiết nên ăn sáng xong lại đến thư viện, thầm nghĩ lần này nhất định sẽ tìm được chỗ ngồi tốt.",
    ],
    [
      "{2|没想到}进去以后,还是没有空座位,因为中国同学去得比我早得多。",
      "Méi xiǎngdào jìnqù yǐhòu, háishi méiyǒu kòng zuòwèi, yīnwèi Zhōngguó tóngxué qù de bǐ wǒ zǎo de duō.",
      "Không ngờ vào rồi vẫn không còn chỗ trống, vì các bạn Trung Quốc đến sớm hơn tôi nhiều.",
    ],
  ],
  [
    [
      "第三天,我一吃完早饭,就急急忙忙往图书馆跑去,远远看到一群人站在图书馆门口等着开门。",
      "Dì-sān tiān, wǒ yì chī wán zǎofàn, jiù jíjímángmáng wǎng túshūguǎn pǎo qù, yuǎnyuǎn kàndào yì qún rén zhàn zài túshūguǎn ménkǒu děng zhe kāimén.",
      "Ngày thứ ba, tôi vừa ăn sáng xong liền vội vàng chạy đến thư viện, từ xa đã thấy một đám người đứng trước cổng thư viện chờ mở cửa.",
    ],
    [
      "天啊!这么早就来了这么多人!",
      "Tiān a! Zhème zǎo jiù lái le zhème duō rén!",
      "Trời ơi! Sớm thế này mà đã đến nhiều người thế!",
    ],
  ],
  [
    [
      "大门一开,人们就都往里走,{3|我}也随着人流挤了进去,还好,这次我找到了一个座位。",
      "Dàmén yì kāi, rénmen jiù dōu wǎng lǐ zǒu, wǒ yě suízhe rénliú jǐ le jìnqù, hái hǎo, zhè cì wǒ zhǎodào le yí ge zuòwèi.",
      "Cổng vừa mở, mọi người đều đi vào trong, tôi cũng theo dòng người chen vào, may là lần này tôi tìm được một chỗ ngồi.",
    ],
    [
      "坐在座位上,我想了好久,中国同学的学习热情怎么这么高?他们为什么这么努力呢?",
      "Zuò zài zuòwèi shàng, wǒ xiǎng le hǎojiǔ, Zhōngguó tóngxué de xuéxí rèqíng zěnme zhème gāo? Tāmen wèishénme zhème nǔlì ne?",
      "Ngồi ở chỗ ngồi, tôi nghĩ rất lâu: sao nhiệt huyết học tập của các bạn Trung Quốc lại cao thế? Vì sao họ lại cố gắng như vậy?",
    ],
  ],
  [
    [
      "后来,我认识{4|了}一个中国同学。",
      "Hòulái, wǒ rènshi le yí ge Zhōngguó tóngxué.",
      "Sau đó, tôi quen một bạn học Trung Quốc.",
    ],
    [
      "看到她星期天也不休息,就问她,你们为什么这么努力呢?",
      "Kàndào tā xīngqītiān yě bù xiūxi, jiù wèn tā, nǐmen wèishénme zhème nǔlì ne?",
      "Thấy bạn ấy Chủ nhật cũng không nghỉ, tôi hỏi bạn ấy: các bạn vì sao lại cố gắng thế?",
    ],
    [
      "{5|她}看了我一眼,觉得我问的问题很奇怪,不过她还是回答了我的问题,而且很认真。",
      "Tā kàn le wǒ yì yǎn, juéde wǒ wèn de wèntí hěn qíguài, búguò tā háishi huídá le wǒ de wèntí, érqiě hěn rènzhēn.",
      "Bạn ấy nhìn tôi một cái, thấy câu hỏi của tôi rất lạ, nhưng bạn ấy vẫn trả lời, hơn nữa còn rất nghiêm túc.",
    ],
    [
      "她说:“在中国考上好大学很不容易,很多同学因为少一分就进不了理想大学的门,所以,我们大学生总是感到身上有很重的责任。要说为什么,我可以告诉你,一是为了国家的富强,{6|二}是为了我自己的未来。”",
      "Tā shuō: “Zài Zhōngguó kǎo shàng hǎo dàxué hěn bù róngyì, hěn duō tóngxué yīnwèi shǎo yì fēn jiù jìn bu liǎo lǐxiǎng dàxué de mén, suǒyǐ, wǒmen dàxuéshēng zǒngshì gǎndào shēn shàng yǒu hěn zhòng de zérèn. Yào shuō wèishénme, wǒ kěyǐ gàosu nǐ, yī shì wèile guójiā de fùqiáng, èr shì wèile wǒ zìjǐ de wèilái.”",
      "Bạn ấy nói: “Ở Trung Quốc thi đỗ đại học tốt rất không dễ, nhiều bạn chỉ thiếu một điểm là không vào được cổng trường đại học lý tưởng, nên sinh viên chúng mình luôn cảm thấy trên vai có trách nhiệm rất nặng. Nếu hỏi vì sao thì mình có thể nói cho bạn biết: một là vì sự giàu mạnh của đất nước, hai là vì tương lai của chính mình.”",
    ],
  ],
  [
    [
      "我明白了。我想我应该{7|向}他们学习。",
      "Wǒ míngbai le. Wǒ xiǎng wǒ yīnggāi xiàng tāmen xuéxí.",
      "Tôi hiểu rồi. Tôi nghĩ mình nên học tập các bạn ấy.",
    ],
    [
      "从此以后,我差不多每天都来图书馆和中国同学一起学习。",
      "Cóng cǐ yǐhòu, wǒ chàbuduō měitiān dōu lái túshūguǎn hé Zhōngguó tóngxué yìqǐ xuéxí.",
      "Từ đó về sau, hầu như ngày nào tôi cũng đến thư viện học cùng các bạn Trung Quốc.",
    ],
    [
      "在拥挤的人群中,我学会了珍惜时间,{8|也}学到了很多书本上没有的东西。",
      "Zài yōngjǐ de rénqún zhōng, wǒ xuéhuì le zhēnxī shíjiān, yě xuédào le hěn duō shūběn shàng méiyǒu de dōngxi.",
      "Giữa đám đông chen chúc, tôi học được cách quý trọng thời gian, cũng học được rất nhiều điều mà sách vở không có.",
    ],
  ],
];

const ANS = ["就", "没想到/可是", "我", "了", "她", "二", "向", "也"];

// Ghi chú đáp án khác (footer): [số câu, đáp án sách, đáp án khác hoặc "—", ghi chú]
const NOTES = [
  [
    2,
    "没想到",
    "可是",
    "Đáp án sách cho cả hai: 没想到进去以后 (không ngờ vào rồi…) hoặc 可是进去以后 (nhưng vào rồi…) đều đúng.",
  ],
  [
    7,
    "向",
    "跟",
    "向他们学习 (học tập từ, noi theo họ) hoặc 跟他们学习 (học từ / học cùng họ, khẩu ngữ hơn) đều đúng.",
  ],
  [
    8,
    "也",
    "还",
    "也学到了 (cũng học được) hoặc 还学到了 (còn học được) đều đúng; sách chọn 也.",
  ],
  [
    1,
    "就",
    "—",
    "Cấu trúc 要想…就应该… (muốn… thì nên…); không có đáp án thay thế.",
  ],
];

// Bài 8: 情景表达. Sách không có đáp án; phần gợi ý là câu mẫu.
// [câu, pinyin, dịch + gợi ý]
const Q8A = [
  [
    "我们愉快地聊了一路。",
    "Wǒmen yúkuài de liáo le yí lù.",
    "Chúng tôi vui vẻ trò chuyện suốt dọc đường. Tình huống: sau một chuyến đi (đi xe, đi bộ…) cùng ai đó, khi người khác hỏi chuyến đi thế nào.",
  ],
  [
    "有空儿来家里玩儿吧。",
    "Yǒu kòngr lái jiā lǐ wánr ba.",
    "Có rảnh thì đến nhà chơi nhé. Tình huống: lời mời xã giao với bạn bè, đồng nghiệp lúc chia tay, chưa hẹn thời gian cụ thể.",
  ],
  [
    "最近太忙,回头再说吧。",
    "Zuìjìn tài máng, huítóu zài shuō ba.",
    "Dạo này bận quá, để lát nữa (sau này) hãy nói. Tình huống: khi ai đó nhờ hoặc đề nghị việc gì mà bạn chưa thể bàn ngay, muốn hoãn lại.",
  ],
];
const Q8B = [
  [
    "朋友邀请你去他家,可是你正好有事,又不能决定什么时候去。(至于)",
    "Péngyou yāoqǐng nǐ qù tā jiā, kěshì nǐ zhènghǎo yǒu shì, yòu bù néng juédìng shénme shíhou qù. (Zhìyú)",
    "Bạn mời bạn đến nhà, nhưng bạn đang có việc, lại chưa quyết định được khi nào đi. Gợi ý: 最近我正好有点儿事,我会去的,至于什么时候去,现在还不能决定,等我安排好了再告诉你。(Zuìjìn wǒ zhènghǎo yǒudiǎnr shì, wǒ huì qù de, zhìyú shénme shíhou qù, xiànzài hái bù néng juédìng, děng wǒ ānpái hǎo le zài gàosu nǐ.)",
  ],
  [
    "朋友问你暑假后还要不要继续在中国学习,你现在还决定不了。(犹豫)",
    "Péngyou wèn nǐ shǔjià hòu hái yào bu yào jìxù zài Zhōngguó xuéxí, nǐ xiànzài hái juédìng bu liǎo. (Yóuyù)",
    "Bạn hỏi sau kỳ nghỉ hè bạn có tiếp tục học ở Trung Quốc không, bạn chưa quyết định được. Gợi ý: 我还在犹豫呢,现在还决定不了暑假以后要不要继续在中国学习。(Wǒ hái zài yóuyù ne, xiànzài hái juédìng bu liǎo shǔjià yǐhòu yào bu yào jìxù zài Zhōngguó xuéxí.)",
  ],
  [
    "你要回国了,有些东西不需要了,你想把它们送给朋友。(用不着)",
    "Nǐ yào huí guó le, yǒuxiē dōngxi bù xūyào le, nǐ xiǎng bǎ tāmen sòng gěi péngyou. (Yòng bu zháo)",
    "Bạn sắp về nước, một số đồ không cần nữa, muốn tặng bạn bè. Gợi ý: 我要回国了,这些东西我都用不着了,送给你吧。(Wǒ yào huí guó le, zhèxiē dōngxi wǒ dōu yòng bu zháo le, sòng gěi nǐ ba.)",
  ],
];

// Hội thoại: [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "邀请 Inviting · Mời, lời mời",
    [
      [
        "A",
        "最近有时间吗?",
        "Zuìjìn yǒu shíjiān ma?",
        "Dạo này bạn có thời gian không?",
      ],
      ["B", "什么事儿?", "Shénme shìr?", "Có việc gì vậy?"],
      [
        "A",
        "请你到我家去玩儿。我刚搬了新家,你去看看,顺便吃顿便饭。",
        "Qǐng nǐ dào wǒ jiā qù wánr. Wǒ gāng bān le xīn jiā, nǐ qù kànkan, shùnbiàn chī dùn biànfàn.",
        "Mời bạn đến nhà mình chơi. Mình mới chuyển nhà, bạn đến xem, tiện thể ăn bữa cơm đạm bạc.",
      ],
      ["B", "好啊。什么时候?", "Hǎo a. Shénme shíhou?", "Được thôi. Khi nào?"],
      [
        "A",
        "这个星期六上午,行吗?",
        "Zhège xīngqīliù shàngwǔ, xíng ma?",
        "Sáng thứ Bảy tuần này, được không?",
      ],
      ["B", "行啊。", "Xíng a.", "Được chứ."],
      [
        "A",
        "如果你先生和孩子愿意的话,一块儿来吧。",
        "Rúguǒ nǐ xiānsheng hé háizi yuànyì de huà, yíkuàir lái ba.",
        "Nếu chồng và con bạn muốn thì cùng đến nhé.",
      ],
      ["B", "好,谢谢了!", "Hǎo, xièxie le!", "Vâng, cảm ơn nhé!"],
      ["A", "谢什么。", "Xiè shénme.", "Cảm ơn gì chứ."],
    ],
  ],
  [
    "推辞 Declining · Từ chối",
    [
      [
        "A",
        "你今晚有空儿吗?",
        "Nǐ jīnwǎn yǒu kòngr ma?",
        "Tối nay bạn rảnh không?",
      ],
      [
        "B",
        "我今晚要参加一个晚会。有事儿吗?",
        "Wǒ jīnwǎn yào cānjiā yí ge wǎnhuì. Yǒu shìr ma?",
        "Tối nay mình phải dự một buổi liên hoan. Có việc gì không?",
      ],
      [
        "A",
        "没什么重要事儿。咱们好久不见了,想请你来我家玩儿玩儿。",
        "Méi shénme zhòngyào shìr. Zánmen hǎojiǔ bú jiàn le, xiǎng qǐng nǐ lái wǒ jiā wánrwanr.",
        "Không có việc gì quan trọng. Lâu rồi chúng ta không gặp, muốn mời bạn đến nhà mình chơi.",
      ],
      [
        "B",
        "真对不起,我今天实在没时间。",
        "Zhēn duìbuqǐ, wǒ jīntiān shízài méi shíjiān.",
        "Thật xin lỗi, hôm nay mình thực sự không có thời gian.",
      ],
    ],
  ],
];

// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "占",
    "zhàn",
    "动",
    "CHIẾM",
    "chiếm, chiếm đóng, giữ chỗ · to occupy",
    "占 + 座位 / 位子 / 地方 · 占线 (máy bận) · 占…的比例 (chiếm tỉ lệ)",
    "他早上六点就去图书馆占座位了。",
    "Tā zǎoshang liù diǎn jiù qù túshūguǎn zhàn zuòwèi le.",
    "Sáu giờ sáng anh ấy đã đến thư viện giữ chỗ.",
    "占据 zhànjù: chiếm cứ (trang trọng) · 占有 zhànyǒu: chiếm hữu, sở hữu · 霸占 bàzhàn: chiếm đoạt (chê)",
    "占 còn đọc zhān trong 占卜 zhānbǔ (bói toán) · 占便宜 zhàn piányi: lợi dụng, hưởng lợi",
  ],
  [
    2,
    "白",
    "bái",
    "副 / 形",
    "BẠCH",
    "uổng công, vô ích; (tính từ) trắng · for nothing",
    "白 + V (白来 / 白跑 / 白费) · 白 + V + 了 · Phó từ đứng trước động từ",
    "我白跑了一趟,他不在家。",
    "Wǒ bái pǎo le yí tàng, tā bú zài jiā.",
    "Tôi chạy uổng một chuyến, anh ấy không có nhà.",
    "白白 báibái: uổng công (nhấn mạnh hơn) · 徒然 túrán / 枉然 wǎngrán: uổng phí (văn viết)",
    "白过 báiguò: sống uổng phí · 白色 báisè: màu trắng · 白吃 báichī: ăn không",
  ],
  [
    3,
    "热情",
    "rèqíng",
    "形 / 名",
    "NHIỆT TÌNH",
    "nhiệt tình; nhiệt huyết · warm-hearted",
    "很热情 · 热情地 + V · 学习 / 工作 + 热情 (danh từ)",
    "老板很热情地招待了我们。",
    "Lǎobǎn hěn rèqíng de zhāodài le wǒmen.",
    "Ông chủ đã tiếp đãi chúng tôi rất nhiệt tình.",
    "热心 rèxīn: nhiệt tâm (nhấn vào sẵn lòng giúp người) · 热忱 rèchén: nhiệt thành (văn viết) · (trái nghĩa) 冷淡 lěngdàn: lạnh nhạt",
    "热 rè: nóng · 情 qíng: tình",
  ],
  [
    4,
    "奇怪",
    "qíguài",
    "形 / 动",
    "KỲ QUÁI",
    "lạ, kỳ lạ, kỳ quái · strange",
    "很奇怪 · 奇怪的 + N · 觉得奇怪 · 奇怪 + câu hỏi (lấy làm lạ)",
    "这件事真奇怪,谁也不知道原因。",
    "Zhè jiàn shì zhēn qíguài, shéi yě bù zhīdào yuányīn.",
    "Việc này thật kỳ lạ, không ai biết nguyên nhân.",
    "奇特 qítè: đặc biệt, hiếm thấy (trung tính / khen) · 古怪 gǔguài: kỳ quặc (thường chê) · 怪 guài: lạ (khẩu ngữ)",
    "奇 qí: lạ, hiếm · 怪 guài: quái, lạ",
  ],
  [
    5,
    "责任",
    "zérèn",
    "名",
    "TRÁCH NHIỆM",
    "trách nhiệm · duty; responsibility",
    "有 / 负 / 承担 + 责任 · 对…有责任 · 责任感 / 责任心",
    "老师对学生有很大的责任。",
    "Lǎoshī duì xuésheng yǒu hěn dà de zérèn.",
    "Giáo viên có trách nhiệm rất lớn với học sinh.",
    "职责 zhízé: chức trách (theo chức vụ) · 义务 yìwù: nghĩa vụ",
    "负责 fùzé: chịu trách nhiệm, phụ trách · 责任心 zérènxīn: tinh thần trách nhiệm",
  ],
  [
    6,
    "未来",
    "wèilái",
    "名",
    "VỊ LAI",
    "tương lai · future",
    "未来 + 的 + N (未来的生活) · 为了未来 · 对未来 + 充满信心",
    "我对未来充满信心。",
    "Wǒ duì wèilái chōngmǎn xìnxīn.",
    "Tôi tràn đầy niềm tin vào tương lai.",
    "将来 jiānglái: sau này (khẩu ngữ, hay làm trạng ngữ: 将来我想…) · 前途 qiántú: tiền đồ · (trái nghĩa) 过去 guòqù: quá khứ, 现在 xiànzài: hiện tại",
    "未 wèi: chưa · 来 lái: đến",
  ],
  [
    7,
    "珍惜",
    "zhēnxī",
    "动",
    "TRÂN TÍCH",
    "quý trọng, trân trọng · to value",
    "Tân ngữ: 时间 / 机会 / 友谊 / 生命 · 要 / 应该 + 珍惜",
    "我们要珍惜现在的生活。",
    "Wǒmen yào zhēnxī xiànzài de shēnghuó.",
    "Chúng ta phải trân trọng cuộc sống hiện tại.",
    "爱惜 àixī: yêu quý, giữ gìn (đồ vật, sức khỏe) · 珍视 zhēnshì: coi trọng (trang trọng) · 重视 zhòngshì: coi trọng, xem trọng",
    "珍贵 zhēnguì: quý giá · 珍 zhēn: quý · 惜 xī: tiếc",
  ],
];

// Bài dịch Việt – Trung: lấy câu từ 课文 (P) và 交际会话 (C); bỏ ký hiệu ô trống {n|đáp án}
const stripBlank = (s) => s.replace(/\{\d+\|([^}]*)\}/g, "$1");
const QUIZ_LESSON = {
  id: "gthnq5-lesson5-supplementary",
  title: "",
  items: [
    ...P.flat().map(([zh, pinyin, vietnamese]) => ({
      zh: stripBlank(zh),
      pinyin,
      vietnamese,
    })),
    ...C.flatMap(([, lines]) =>
      lines.map(([speaker, zh, pinyin, vietnamese]) => ({
        speaker,
        zh,
        pinyin,
        vietnamese,
      })),
    ),
  ],
};

function Zh({ s }) {
  return s.split(/(\{[^}]+\})/).map((p, i) => {
    const m = p.match(/^\{(\d+)\|(.+)\}$/);
    if (!m) return <span key={i}>{p}</span>;
    return (
      <mark
        key={i}
        className="ztai__zh mx-0.5 rounded bg-yellow-50 px-1 text-sky-700"
      >
        <sup className="mr-0.5 text-[10px] text-gray-500">{m[1]}</sup>
        {m[2]}
      </mark>
    );
  });
}

function Sent({ zh, py, vi, all, who }) {
  const [o, setO] = useState(false);
  const show = all || o;
  return (
    <div
      onClick={() => setO(!o)}
      className={
        "cursor-pointer rounded-lg px-3 py-1 transition " +
        (show ? "bg-stone-50" : "hover:bg-gray-100")
      }
    >
      <div className="ztai__zh text-2xl leading-9 text-gray-900">
        {who && <span className="mr-2 text-stone-600">{who}:</span>}
        <Zh s={zh} />
      </div>
      {show && (
        <div className="mt-1 text-sm">
          <div className="text-gray-500">{py}</div>
          <div className="text-gray-900">{vi}</div>
        </div>
      )}
    </div>
  );
}

function Toggle({ all, setAll }) {
  return (
    <button
      onClick={() => setAll(!all)}
      className="mb-3 cursor-pointer rounded-full border border-sky-300 px-3 py-1 text-sm text-sky-700 hover:bg-sky-50"
    >
      {all ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
    </button>
  );
}

export default function Lesson5BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "情景表达", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">第五课 回头再说 · 补充课文</h1>
      <p className="mb-4 text-sm text-stone-500">
        汉语教程 (第3版) 第三册 上 · Bài 8 + Bài 9 + Bài 10 · Bài khoá phụ
      </p>
      <div className="mb-4 flex gap-2 overflow-x-auto border-b border-stone-200 pb-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={
              "shrink-0 rounded-lg px-4 py-1.5 text-sm transition-colors " +
              (tab === i
                ? "bg-stone-800 text-white"
                : "text-stone-600 hover:bg-stone-200")
            }
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 0 && (
        <div>
          <div className="mb-1 flex justify-between">
            <h2 className="text-lg font-bold">9 综合填空 (đã điền đáp án)</h2>
            {/* <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p> */}
            <Toggle all={all} setAll={setAll} />
          </div>
          <div className="mb-3 flex flex-wrap gap-2">
            {ANS.map((a, i) => (
              <span
                key={i}
                className="ztai__zh rounded bg-yellow-50 px-2 py-0.5 text-2xl text-sky-700"
              >
                <sup className="mr-0.5 text-gray-500">{i + 1}</sup>
                {a}
              </span>
            ))}
          </div>

          <div className="ztai__zh mb-3 text-center text-2xl">占座位</div>
          {P.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
          ))}

          <footer className="mt-4 border-t border-gray-100 pt-3 text-sm text-gray-600">
            <div className="mb-1 font-semibold">Ghi chú đáp án khác</div>
            <ul className="list-disc space-y-1 pl-5">
              {NOTES.map((n, i) => (
                <li key={i}>
                  ({n[0]}) <b>{n[1]}</b>
                  {n[2] !== "—" && (
                    <>
                      {" "}
                      hoặc <b>{n[2]}</b>
                    </>
                  )}
                  : {n[3]}
                </li>
              ))}
            </ul>
          </footer>
        </div>
      )}

      {tab === 1 && (
        <div>
          <div className="mb-1 flex justify-between">
            <h2 className="ztai__zh mb-1 text-2xl">8 情景表达</h2>
            <Toggle all={all} setAll={setAll} />
          </div>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào câu để xem pinyin, bản dịch và tình huống / câu gợi ý (sách
            không có đáp án cho bài này).
          </p>
          <div className="mb-1 mt-3 border-l-4 border-stone-400 pl-2 font-semibold text-gray-700">
            1. 下列句子什么情景下说?
          </div>
          {Q8A.map((q, i) => (
            <Sent key={i} zh={q[0]} py={q[1]} vi={q[2]} all={all} />
          ))}
          <div className="mb-1 mt-4 border-l-4 border-stone-400 pl-2 font-semibold text-gray-700">
            2. 下列情景怎么说?
          </div>
          {Q8B.map((q, i) => (
            <Sent key={i} zh={q[0]} py={q[1]} vi={q[2]} all={all} />
          ))}
        </div>
      )}

      {tab === 2 && (
        <div>
          <h2 className="mb-3 text-lg font-bold">
            补充生词 · Supplementary words
          </h2>
          <div className="space-y-4">
            {V.map((v) => (
              <div
                key={v[0]}
                className="overflow-hidden rounded-sm border border-stone-300"
              >
                <div className="flex items-center gap-4 bg-gray-50 px-4 py-3">
                  <span className="w-5 text-sm text-gray-400">{v[0]}</span>
                  <div className="text-center">
                    <div className="text-xs text-gray-500">{v[2]}</div>
                    <div className="ztai__zh text-5xl">{v[1]}</div>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">({v[3]})</span>{" "}
                    <span className="font-bold text-red-700">{v[4]}</span>
                    <div className="text-gray-800">{v[5]}</div>
                  </div>
                </div>
                <div className="space-y-2 px-4 py-3 text-sm">
                  <div>
                    <span className="font-semibold">Cách dùng:</span> {v[6]}
                  </div>
                  <div className="rounded-lg bg-sky-50 p-2">
                    <div className="text-lg">{v[7]}</div>
                    <div className="italic text-gray-500">{v[8]}</div>
                    <div className="text-blue-700">{v[9]}</div>
                  </div>
                  <div>
                    <span className="font-semibold">
                      Đồng nghĩa / gần nghĩa:
                    </span>{" "}
                    {v[10]}
                  </div>
                  <div className="text-gray-600">
                    <span className="font-semibold">Mở rộng:</span> {v[11]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 3 && (
        <div>
          <div className="mb-1 flex justify-between">
            <h2 className="ztai__zh mb-1 text-2xl">
              10 交际会话 · Communication
            </h2>
            {/* <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p> */}
            <Toggle all={all} setAll={setAll} />
          </div>
          {C.map((sec, i) => (
            <div key={i} className="mb-4">
              <div className="mb-1 mt-3 border-l-4 border-stone-400 pl-2 font-semibold text-gray-700">
                {sec[0]}
              </div>
              {sec[1].map((c, j) => (
                <Sent
                  key={j}
                  who={c[0]}
                  zh={c[1]}
                  py={c[2]}
                  vi={c[3]}
                  all={all}
                />
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === 4 && <TranslationQuiz lesson={QUIZ_LESSON} />}
    </div>
  );
}
