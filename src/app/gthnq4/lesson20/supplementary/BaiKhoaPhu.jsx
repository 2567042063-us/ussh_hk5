"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// ===== Bài 7: 下列情景怎么说 (用“动词+可能补语”) =====
// [câu hỏi, pinyin, dịch + gợi ý]
const Q7 = [
  [
    "朋友请你去参加一个舞会，你有事不能去，怎么对朋友说？",
    "Péngyou qǐng nǐ qù cānjiā yí ge wǔhuì, nǐ yǒu shì bù néng qù, zěnme duì péngyou shuō?",
    "Bạn bè mời bạn đi dự vũ hội, bạn có việc không đi được, nói với bạn thế nào? Gợi ý: 真对不起，我有事去不了。(Zhēn duìbuqǐ, wǒ yǒu shì qù bù liǎo.)",
  ],
  [
    "你踢球时腿摔伤了，今天不能去上课了，怎么打电话向老师请假？",
    "Nǐ tī qiú shí tuǐ shuāi shāng le, jīntiān bù néng qù shàngkè le, zěnme dǎ diànhuà xiàng lǎoshī qǐngjià?",
    "Bạn đá bóng bị ngã thương chân, hôm nay không đi học được, gọi điện xin phép thầy thế nào? Gợi ý: 老师，我腿摔伤了，今天上不了课了，向您请个假。(Lǎoshī, wǒ tuǐ shuāi shāng le, jīntiān shàng bù liǎo kè le, xiàng nín qǐng ge jià.)",
  ],
  [
    "你买了很多东西，自己拿不了，正好看见麦克过来，你想请他帮你拿，怎么说？",
    "Nǐ mǎi le hěn duō dōngxi, zìjǐ ná bù liǎo, zhènghǎo kànjiàn Màikè guòlái, nǐ xiǎng qǐng tā bāng nǐ ná, zěnme shuō?",
    "Bạn mua nhiều đồ, tự mình cầm không nổi, đúng lúc thấy Mike đi tới, bạn muốn nhờ anh ấy cầm giúp, nói sao? Gợi ý: 麦克，东西太多了，我拿不了，你帮我拿一下儿吧。(Màikè, dōngxi tài duō le, wǒ ná bù liǎo, nǐ bāng wǒ ná yíxiàr ba.)",
  ],
  [
    "上听力课时你的耳机没有声音，你怎么对老师说？",
    "Shàng tīnglì kè shí nǐ de ěrjī méiyǒu shēngyīn, nǐ zěnme duì lǎoshī shuō?",
    "Giờ học nghe, tai nghe của bạn không có tiếng, bạn nói với thầy thế nào? Gợi ý: 老师，我的耳机听不见声音，听不了。(Lǎoshī, wǒ de ěrjī tīng bú jiàn shēngyīn, tīng bù liǎo.)",
  ],
];

// ===== Bài 8: 综合填空 “南辕北辙” =====
const P8 = [
  [
    [
      "这是中国古代的一个故事。",
      "Zhè shì Zhōngguó gǔdài de yí ge gùshi.",
      "Đây là một câu chuyện thời cổ đại Trung Quốc.",
    ],
    [
      "前边跑过来了一辆马车，{1|上}坐着一个大富翁，后面放着一个大箱子，前面还坐着一个赶车的。赶车的不停地赶着马，马车跑{2|得}飞快。",
      "Qiánbiān pǎo guòlái le yí liàng mǎchē, shàng zuò zhe yí ge dà fùwēng, hòumiàn fàng zhe yí ge dà xiāngzi, qiánmiàn hái zuò zhe yí ge gǎnchē de. Gǎnchē de bùtíng de gǎn zhe mǎ, mǎchē pǎo de fēikuài.",
      "Từ phía trước chạy tới một cỗ xe ngựa, trên xe có một đại phú ông, phía sau đặt một cái rương lớn, phía trước còn có một người đánh xe. Người đánh xe không ngừng quất ngựa, xe ngựa chạy rất nhanh.",
    ],
    [
      "路上走过来一位老人。老人挑着水。",
      "Lùshang zǒu guòlái yí wèi lǎorén. Lǎorén tiāo zhe shuǐ.",
      "Trên đường có một cụ già đi tới. Cụ già đang gánh nước.",
    ],
    [
      "大富翁看见这位老人，{3|就}叫赶车的停下车，想向老人要点儿水喝。",
      "Dà fùwēng kànjiàn zhè wèi lǎorén, jiù jiào gǎnchē de tíng xià chē, xiǎng xiàng lǎorén yào diǎnr shuǐ hē.",
      "Đại phú ông thấy cụ già bèn bảo người đánh xe dừng xe lại, muốn xin cụ ít nước uống.",
    ],
    [
      "老人问他们要到什么地方去，富翁大声地说：“我们要到楚（Chǔ）国去。”",
      "Lǎorén wèn tāmen yào dào shénme dìfang qù, fùwēng dàshēng de shuō: “Wǒmen yào dào Chǔguó qù.”",
      "Cụ già hỏi họ định đi đâu, phú ông lớn tiếng nói: “Chúng tôi muốn đến nước Sở.”",
    ],
    [
      "老人一听就笑了，他对富翁说：“你们走错了，楚国在南边，应该往南走，怎么往北走呢？”",
      "Lǎorén yì tīng jiù xiào le, tā duì fùwēng shuō: “Nǐmen zǒu cuò le, Chǔguó zài nánbiān, yīnggāi wǎng nán zǒu, zěnme wǎng běi zǒu ne?”",
      "Cụ già nghe xong liền cười, nói với phú ông: “Các ông đi nhầm rồi, nước Sở ở phía nam, phải đi về phía nam, sao lại đi về phía bắc thế?”",
    ],
    [
      "富翁说：“没关系，你看，我的马跑得很{4|快}。”",
      "Fùwēng shuō: “Méi guānxi, nǐ kàn, wǒ de mǎ pǎo de hěn kuài.”",
      "Phú ông nói: “Không sao, ông xem, ngựa của tôi chạy rất nhanh.”",
    ],
    [
      "老人又说：“你的马跑得再快，{5|可}这不是去楚国的路啊。马跑得越快离楚国越远。”",
      "Lǎorén yòu shuō: “Nǐ de mǎ pǎo de zài kuài, kě zhè bú shì qù Chǔguó de lù a. Mǎ pǎo de yuè kuài lí Chǔguó yuè yuǎn.”",
      "Cụ già lại nói: “Ngựa ông chạy nhanh đến đâu, nhưng đây không phải đường đến nước Sở. Ngựa chạy càng nhanh càng xa nước Sở.”",
    ],
    [
      "“没问题。”大富翁指着车上的箱子说，“您看，这个大箱子里装着很多钱呢。”",
      "“Méi wèntí.” Dà fùwēng zhǐ zhe chē shàng de xiāngzi shuō, “Nín kàn, zhège dà xiāngzi lǐ zhuāng zhe hěn duō qián ne.”",
      "“Không vấn đề gì.” Đại phú ông chỉ vào cái rương trên xe nói, “Ông xem, trong cái rương lớn này đựng rất nhiều tiền.”",
    ],
    [
      "“你有很多钱，可是走的方向不对，是到不了楚国的。”",
      "“Nǐ yǒu hěn duō qián, kěshì zǒu de fāngxiàng bú duì, shì dào bù liǎo Chǔguó de.”",
      "“Ông có nhiều tiền, nhưng hướng đi không đúng thì không đến được nước Sở.”",
    ],
    [
      "大富翁又指着赶车的说：“你看我这个车夫，身强力壮，赶车的技术也特别好。”",
      "Dà fùwēng yòu zhǐ zhe gǎnchē de shuō: “Nǐ kàn wǒ zhège chēfū, shēnqiáng-lìzhuàng, gǎnchē de jìshù yě tèbié hǎo.”",
      "Đại phú ông lại chỉ người đánh xe nói: “Ông xem người đánh xe của tôi, thân hình khỏe mạnh, kỹ thuật đánh xe cũng đặc biệt tốt.”",
    ],
  ],
  [
    [
      "老人觉得这位先生简直不懂道理，{6|就}说：“你的车夫是不错。可是，楚国在南边，你却要他赶着车往北跑，{7|怎么}能到得了楚国呢？”",
      "Lǎorén juéde zhè wèi xiānsheng jiǎnzhí bù dǒng dàolǐ, jiù shuō: “Nǐ de chēfū shì búcuò. Kěshì, Chǔguó zài nánbiān, nǐ què yào tā gǎn zhe chē wǎng běi pǎo, zěnme néng dào de liǎo Chǔguó ne?”",
      "Cụ già thấy vị tiên sinh này thật không hiểu đạo lý, bèn nói: “Người đánh xe của ông khá tốt. Nhưng nước Sở ở phía nam, ông lại bảo anh ta đánh xe chạy về phía bắc, sao đến được nước Sở chứ?”",
    ],
    [
      "大富翁听了老人的话，不高兴地说：“我们已经走{8|了}好几百里路了，怎么能再往回走呢？”",
      "Dà fùwēng tīng le lǎorén de huà, bù gāoxìng de shuō: “Wǒmen yǐjīng zǒu le hǎo jǐ bǎi lǐ lù le, zěnme néng zài wǎng huí zǒu ne?”",
      "Đại phú ông nghe cụ già nói, không vui nói: “Chúng tôi đã đi mấy trăm dặm rồi, sao có thể quay lại được?”",
    ],
    [
      "说完他就让赶车的继续赶着车一直往北跑去，车越跑越快，一会儿就看不见了。",
      "Shuō wán tā jiù ràng gǎnchē de jìxù gǎn zhe chē yìzhí wǎng běi pǎo qù, chē yuè pǎo yuè kuài, yíhuìr jiù kàn bú jiàn le.",
      "Nói xong, ông ta bảo người đánh xe tiếp tục đánh xe chạy thẳng về phía bắc, xe càng chạy càng nhanh, một lát sau đã không thấy đâu nữa.",
    ],
  ],
];

const ANS8 = ["上", "得", "就", "快", "可", "就", "怎么", "了"];

// Ghi chú đáp án khác bài 8
const NOTES8 = [
  [1, "上", "—", "“马车上坐着……” — 在 + 交通工具 + 上, chỉ vị trí trên xe."],
  [2, "得", "—", "“跑得飞快” — 得 bổ ngữ trình độ: chạy nhanh như bay."],
  [3, "就", "—", "“看见……就叫……” — 就 nối hành động liền ngay sau."],
  [4, "快", "—", "“跑得很快” — tính từ đi sau 得, bổ ngữ trình độ."],
  [
    5,
    "可",
    "但是",
    "可 = 可是 (nhưng), mang sắc thái khẩu ngữ; 但是 cũng đúng nhưng trang trọng hơn.",
  ],
  [6, "就", "—", "“觉得……就说……” — 就 nối tiếp hành động."],
  [
    7,
    "怎么",
    "—",
    "“怎么能到得了呢?” — câu hỏi tu từ, 怎么 = làm sao, sao có thể.",
  ],
  [8, "了", "—", "“走了好几百里路” — 了 hoàn thành: đã đi được mấy trăm dặm."],
];

// ===== Bài 9: 交际会话 =====
// [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "拒绝 Refusing · Từ chối",
    [
      [
        "A",
        "星期六我们一起去看京剧，怎么样？",
        "Xīngqīliù wǒmen yìqǐ qù kàn jīngjù, zěnme yàng?",
        "Thứ bảy chúng ta cùng đi xem kinh kịch nhé, thế nào?",
      ],
      [
        "B",
        "京剧我看不懂，不想去。",
        "Jīngjù wǒ kàn bù dǒng, bù xiǎng qù.",
        "Kinh kịch tôi xem không hiểu, không muốn đi.",
      ],
      [
        "A",
        "这么多东西你一个人可能拿不了，我来帮你拿吧。",
        "Zhème duō dōngxi nǐ yí ge rén kěnéng ná bù liǎo, wǒ lái bāng nǐ ná ba.",
        "Nhiều đồ thế này một mình bạn có thể cầm không nổi, để tôi giúp bạn cầm nhé.",
      ],
      [
        "B",
        "谢谢，不用了。我拿得了。",
        "Xièxie, bú yòng le. Wǒ ná de liǎo.",
        "Cảm ơn, không cần đâu. Tôi cầm được.",
      ],
    ],
  ],
  [
    "通知 Informing · Thông báo",
    [
      [
        "女",
        "喂，是赵教授吗？",
        "Wèi, shì Zhào jiàoshòu ma?",
        "Alô, có phải giáo sư Triệu không ạ?",
      ],
      [
        "男",
        "我是赵文。你是哪位？",
        "Wǒ shì Zhào Wén. Nǐ shì nǎ wèi?",
        "Tôi là Triệu Văn. Bạn là ai?",
      ],
      ["女", "我是小张。", "Wǒ shì Xiǎo Zhāng.", "Tôi là Tiểu Trương."],
      [
        "男",
        "小张，有什么事儿吗？",
        "Xiǎo Zhāng, yǒu shénme shìr ma?",
        "Tiểu Trương, có việc gì không?",
      ],
      [
        "女",
        "请您明天上午参加一个会。",
        "Qǐng nín míngtiān shàngwǔ cānjiā yí ge huì.",
        "Mời thầy sáng mai tham gia một cuộc họp.",
      ],
      ["男", "在什么地方？", "Zài shénme dìfang?", "Ở đâu ạ?"],
      ["女", "在三楼会议室。", "Zài sān lóu huìyìshì.", "Ở phòng họp tầng ba."],
      ["男", "几点？", "Jǐ diǎn?", "Mấy giờ?"],
      ["女", "八点半。", "Bā diǎn bàn.", "Tám giờ rưỡi."],
      ["男", "好，知道了。", "Hǎo, zhīdào le.", "Được, biết rồi."],
    ],
  ],
];

// ===== 生词补充 (bài 8) =====
// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "南辕北辙",
    "nányuán-běizhé",
    "成语",
    "NAM VIÊN BẮC TRIỆT",
    "đi về hướng nam mà lại đánh xe về hướng bắc — hành động trái với mục đích · to act in opposite to one's goal",
    "Thành ngữ, thường dùng như vị ngữ hoặc định ngữ: 这真是南辕北辙。",
    "你这样做,简直是南辕北辙。",
    "Nǐ zhèyàng zuò, jiǎnzhí shì nányuán-běizhé.",
    "Bạn làm như vậy chẳng khác nào nam viên bắc triệt.",
    "背道而驰 bèidào'érchí: đi ngược chiều, trái ngược · 缘木求鱼 yuánmùqiúyú: leo cây tìm cá (làm việc vô ích)",
    "辕 yuán: càng xe · 辙 zhé: vết bánh xe",
  ],
  [
    2,
    "富翁",
    "fùwēng",
    "名",
    "PHÚ ÔNG",
    "phú ông, người giàu có · rich man",
    "大富翁 · 成为富翁 · 一个富翁",
    "他爸爸是个大富翁。",
    "Tā bàba shì ge dà fùwēng.",
    "Bố anh ấy là một đại phú ông.",
    "富人 fùrén: người giàu · 财主 cáizhu: địa chủ, người giàu (cổ) · (trái nghĩa) 穷人 qióngrén: người nghèo",
    "富 fù: giàu · 翁 wēng: ông già, người đàn ông lớn tuổi",
  ],
  [
    3,
    "赶",
    "gǎn",
    "动",
    "CẢM",
    "đuổi, quất (xe, ngựa); vội, gấp · to drive; to hurry",
    "赶 + 车 / 马 / 路 · 赶得上 / 赶不上 · 赶时间",
    "他赶着马车去城里。",
    "Tā gǎn zhe mǎchē qù chénglǐ.",
    "Anh ấy đánh xe ngựa vào thành.",
    "驾驶 jiàshǐ: lái xe (hiện đại) · 驾 jià: đánh xe, cưỡi · (gần nghĩa) 催 cuī: thúc giục",
    "赶车 gǎnchē: đánh xe · 赶路 gǎnlù: đi đường gấp · 赶飞机 gǎn fēijī: đuổi kịp chuyến bay",
  ],
  [
    4,
    "挑",
    "tiāo",
    "动",
    "KHIÊU",
    "gánh (trên vai) · to carry on the shoulder with a pole",
    "挑 + 水 / 担子 · 挑着 + N · 挑起来",
    "老人挑着两桶水。",
    "Lǎorén tiāo zhe liǎng tǒng shuǐ.",
    "Cụ già gánh hai thùng nước.",
    "担 dān: gánh, đảm nhận · 背 bēi: cõng · 扛 káng: vác",
    "挑 còn đọc tiǎo: chọn lựa (挑选 tiāoxuǎn) · 挑担子 tiāo dànzi: gánh vác trách nhiệm",
  ],
  [
    5,
    "指",
    "zhǐ",
    "动",
    "CHỈ",
    "chỉ (tay), chỉ ra · to point to",
    "指 + 着 + N · 指 + 向 · 指 + 出",
    "他指着地图说:“我们在这儿。”",
    "Tā zhǐ zhe dìtú shuō: “Wǒmen zài zhèr.”",
    "Anh ấy chỉ vào bản đồ nói: “Chúng ta ở đây.”",
    "点 diǎn: chỉ nhẹ, chấm · 指向 zhǐxiàng: hướng về · 指出 zhǐchū: chỉ ra",
    "手指 shǒuzhǐ: ngón tay · 指导 zhǐdǎo: hướng dẫn · 指示 zhǐshì: chỉ thị",
  ],
  [
    6,
    "车夫",
    "chēfū",
    "名",
    "XA PHU",
    "người đánh xe, phu xe · driver (of a cart, carriage, rickshaw, etc.)",
    "一个车夫 · 当车夫 · 马车车夫",
    "那个车夫的技术很好。",
    "Nàge chēfū de jìshù hěn hǎo.",
    "Kỹ thuật của người đánh xe đó rất tốt.",
    "司机 sījī: tài xế (xe cơ giới hiện đại) · 赶车的 gǎnchē de: người đánh xe (khẩu ngữ)",
    "车 chē: xe · 夫 fū: người đàn ông, người làm nghề",
  ],
  [
    7,
    "身强力壮",
    "shēnqiáng-lìzhuàng",
    "成语",
    "THÂN CƯỜNG LỰC TRÁNG",
    "thân hình khỏe mạnh, lực lưỡng · (of a person) strong and tough",
    "Thành ngữ, thường làm vị ngữ: 他身强力壮。",
    "这个小伙子身强力壮,干活儿一点儿也不觉得累。",
    "Zhège xiǎohuǒzi shēnqiáng-lìzhuàng, gàn huór yìdiǎnr yě bù juéde lèi.",
    "Chàng trai này thân hình khỏe mạnh, làm việc chẳng thấy mệt chút nào.",
    "强壮 qiángzhuàng: khỏe mạnh · 健壮 jiànzhuàng: khỏe khoắn · (trái nghĩa) 体弱多病 tǐruò-duōbìng: ốm yếu",
    "身 shēn: thân thể · 强 qiáng: mạnh · 力 lì: sức lực · 壮 zhuàng: khỏe",
  ],
  [
    8,
    "技术",
    "jìshù",
    "名",
    "KỸ THUẬT",
    "kỹ thuật · technique",
    "学 / 掌握 + 技术 · 技术 + 好 / 高 / 先进",
    "他的开车技术很高。",
    "Tā de kāichē jìshù hěn gāo.",
    "Kỹ thuật lái xe của anh ấy rất cao.",
    "技能 jìnéng: kỹ năng · 技巧 jìqiǎo: kỹ xảo · 手艺 shǒuyì: tay nghề",
    "科技 kējì: khoa học kỹ thuật · 技术人员 jìshù rényuán: nhân viên kỹ thuật",
  ],
  [
    9,
    "简直",
    "jiǎnzhí",
    "副",
    "GIẢN TRỰC",
    "thật là, quả thực, chẳng khác nào · simply; virtually",
    "简直 + 是 / 不 / 太…了 · 简直 + 像…一样",
    "这道题简直太难了。",
    "Zhè dào tí jiǎnzhí tài nán le.",
    "Bài này quả thực quá khó.",
    "几乎 jīhū: gần như · 差不多 chàbuduō: gần như · 真是 zhēnshi: thật là",
    "简 jiǎn: đơn giản · 直 zhí: thẳng, trực tiếp",
  ],
  [
    10,
    "道理",
    "dàolǐ",
    "名",
    "ĐẠO LÝ",
    "đạo lý, lý lẽ, nguyên tắc · truth; reason; principle",
    "讲 / 懂 / 明白 + 道理 · 有 / 没有 + 道理",
    "他讲得很有道理。",
    "Tā jiǎng de hěn yǒu dàolǐ.",
    "Anh ấy nói rất có lý.",
    "理由 lǐyóu: lý do · 原因 yuányīn: nguyên nhân · 理 lǐ: lý lẽ",
    "道德 dàodé: đạo đức · 理论 lǐlùn: lý luận",
  ],
  [
    11,
    "继续",
    "jìxù",
    "动",
    "KẾ TỤC",
    "tiếp tục · to go on; to continue",
    "继续 + V · 继续 + 下去 · 继续努力",
    "我们继续走吧。",
    "Wǒmen jìxù zǒu ba.",
    "Chúng ta tiếp tục đi thôi.",
    "接着 jiēzhe: tiếp theo, nối tiếp · 持续 chíxù: kéo dài · (trái nghĩa) 停止 tíngzhǐ: dừng lại",
    "继 jì: nối tiếp · 续 xù: tiếp nối",
  ],
];

// ===== Bài dịch Việt – Trung =====
const stripBlank = (s) => s.replace(/\{\d+\|([^}]*)\}/g, "$1");
const QUIZ_LESSON = {
  id: "gthnq4-lesson20-supplementary",
  title: "",
  items: [
    ...Q7.map(([zh, pinyin, vietnamese]) => ({
      zh,
      pinyin,
      vietnamese,
    })),
    ...P8.flat().map(([zh, pinyin, vietnamese]) => ({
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
      {all ? "Ẩn pinyin + dịch" : "Hiện tất cả pinyin + dịch"}
    </button>
  );
}

export default function Lesson20BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">
        第二十课 祝你生日快乐 · 补充课文
      </h1>
      <p className="mb-4 text-sm text-stone-500">
        汉语教程 (第3版) 第二册 下 · Bài khoá phụ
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
          <h2 className="ztai__zh mb-1 text-2xl">
            7 下列情景怎么说 (用“动词+可能补语”)
          </h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào câu hỏi để xem pinyin, bản dịch và câu gợi ý.
          </p>
          <Toggle all={all} setAll={setAll} />
          {Q7.map((q, i) => (
            <Sent key={i} zh={q[0]} py={q[1]} vi={q[2]} all={all} />
          ))}

          <h2 className="ztai__zh mb-1 mt-8 text-2xl">8 综合填空 · 南辕北辙</h2>
          <div className="mb-3 flex flex-wrap gap-2">
            {ANS8.map((a, i) => (
              <span
                key={i}
                className="ztai__zh rounded bg-yellow-50 px-2 py-0.5 text-2xl text-sky-700"
              >
                <sup className="mr-0.5 text-gray-500">{i + 1}</sup>
                {a}
              </span>
            ))}
          </div>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          {P8.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === 1 && (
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

      {tab === 2 && (
        <div>
          <h2 className="ztai__zh mb-1 text-2xl">交际会话 · Communication</h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          <Toggle all={all} setAll={setAll} />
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

      {tab === 3 && <TranslationQuiz lesson={QUIZ_LESSON} />}

      <footer className="mt-8 border-t pt-3 text-sm text-gray-600">
        <div className="mb-1 font-semibold">Ghi chú đáp án bài 8</div>
        <ul className="list-disc space-y-1 pl-5">
          {NOTES8.map((n, i) => (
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
  );
}
