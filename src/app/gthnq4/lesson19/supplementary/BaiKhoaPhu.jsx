"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// 课文: [[ [ "câu có {1|đáp án}", "pinyin", "tiếng Việt" ], ... ], ... ]  (mỗi mảng ngoài = 1 đoạn)
const P = [
  [
    [
      "下班以后,天都快黑{1|了},我想顺便买点儿菜带回家,就向一个菜摊儿走去。",
      "Xiàbān yǐhòu, tiān dōu kuài hēi le, wǒ xiǎng shùnbiàn mǎi diǎnr cài dài huí jiā, jiù xiàng yí ge càitānr zǒu qù.",
      "Sau giờ tan làm, trời sắp tối rồi, tôi muốn tiện đường mua ít rau mang về nhà, bèn đi về phía một sạp rau.",
    ],
    [
      "卖菜的是一个小伙子。",
      "Màicài de shì yí ge xiǎohuǒzi.",
      "Người bán rau là một chàng trai trẻ.",
    ],
    [
      "问了价钱以后,我拿起一把菜,对他说:“{2|把}这些菜给我称一下儿。”",
      "Wèn le jiàqian yǐhòu, wǒ ná qǐ yì bǎ cài, duì tā shuō: “Bǎ zhèxiē cài gěi wǒ chēng yíxiàr.”",
      "Hỏi giá xong, tôi cầm một bó rau lên, nói với anh ta: “Cân giúp tôi chỗ rau này.”",
    ],
    [
      "“您给3块吧!”他称了以后说。",
      "“Nín gěi sān kuài ba!” Tā chēng le yǐhòu shuō.",
      "“Ông đưa 3 tệ nhé!” Anh ta cân xong nói.",
    ],
    [
      "“给,找吧。”我给了他一张10块的钱。",
      "“Gěi, zhǎo ba.” Wǒ gěi le tā yì zhāng shí kuài de qián.",
      "“Đây, thối tiền đi.” Tôi đưa cho anh ta một tờ 10 tệ.",
    ],
    [
      "“您没零钱吗?”他问。",
      "“Nín méi língqián ma?” Tā wèn.",
      "“Ông không có tiền lẻ à?” Anh ta hỏi.",
    ],
    [
      "“没有了,就这一张。”",
      "“Méiyǒu le, jiù zhè yì zhāng.”",
      "“Không có, chỉ có tờ này thôi.”",
    ],
    [
      "他找了半天,才把一把零钱放{3|在}我手里说:“您数一数吧。”",
      "Tā zhǎo le bàntiān, cái bǎ yì bǎ língqián fàng zài wǒ shǒu lǐ shuō: “Nín shǔ yi shǔ ba.”",
      "Anh ta tìm mãi mới đặt một nắm tiền lẻ vào tay tôi, nói: “Ông đếm đi.”",
    ],
  ],
  [
    [
      "我接过钱没有数,往口袋里一塞,拿起菜,骑上车就走了。",
      "Wǒ jiē guò qián méiyǒu shǔ, wǎng kǒudài lǐ yì sāi, ná qǐ cài, qí shàng chē jiù zǒu le.",
      "Tôi nhận tiền mà không đếm, nhét vào túi, cầm rau, lên xe đi luôn.",
    ],
    [
      "骑了一会儿,我忽然觉得不对,就想,他找了我多少钱啊,我从车上下{4|来}。",
      "Qí le yíhuìr, wǒ hūrán juéde bú duì, jiù xiǎng, tā zhǎo le wǒ duōshao qián a, wǒ cóng chē shàng xià lái.",
      "Đi một lát, tôi chợt thấy không ổn, bèn nghĩ, anh ta thối cho mình bao nhiêu tiền nhỉ, rồi tôi xuống xe.",
    ],
    [
      "从口袋里把钱拿出来认真地数{5|了}数,小伙子找了我97块,多找给我90块钱!",
      "Cóng kǒudài lǐ bǎ qián ná chūlái rènzhēn de shǔ le shǔ, xiǎohuǒzi zhǎo le wǒ jiǔshíqī kuài, duō zhǎo gěi wǒ jiǔshí kuài qián!",
      "Lấy tiền trong túi ra đếm kỹ, chàng trai thối cho tôi 97 tệ, tức là thối dư cho tôi 90 tệ!",
    ],
    [
      "还回去不回去呢?已经走这么远了……",
      "Hái huíqù bù huíqù ne? Yǐjīng zǒu zhème yuǎn le……",
      "Có quay lại hay không đây? Đã đi xa thế này rồi……",
    ],
  ],
  [
    [
      "就在我这么想的时候,脸上马上觉得发热。",
      "Jiù zài wǒ zhème xiǎng de shíhou, liǎn shàng mǎshàng juéde fārè.",
      "Đúng lúc tôi đang nghĩ như vậy, mặt lập tức thấy nóng bừng.",
    ],
    [
      "我怎么会有这种不好的想法,我的心变坏了吗?",
      "Wǒ zěnme huì yǒu zhè zhǒng bù hǎo de xiǎngfǎ, wǒ de xīn biàn huài le ma?",
      "Sao tôi lại có ý nghĩ xấu như vậy, lòng tôi trở nên xấu rồi sao?",
    ],
    [
      "想到这儿,就立刻骑上车回去找那个卖菜的小伙子。",
      "Xiǎng dào zhèr, jiù lìkè qí shàng chē huíqù zhǎo nàge màicài de xiǎohuǒzi.",
      "Nghĩ đến đây, tôi lập tức lên xe quay lại tìm chàng trai bán rau đó.",
    ],
  ],
  [
    ["天已经黑了。", "Tiān yǐjīng hēi le.", "Trời đã tối rồi."],
    [
      "我远远看见那个小伙子正准备走,就跑过去{6|把}他叫住:“喂,等一下儿!”",
      "Wǒ yuǎnyuǎn kànjiàn nàge xiǎohuǒzi zhèng zhǔnbèi zǒu, jiù pǎo guòqù bǎ tā jiàozhù: “Wèi, děng yíxiàr!”",
      "Từ xa tôi thấy chàng trai ấy đang chuẩn bị đi, liền chạy tới gọi anh ta lại: “Này, đợi một chút!”",
    ],
    [
      "“怎么了?”小伙子问我。",
      "“Zěnme le?” Xiǎohuǒzi wèn wǒ.",
      "“Sao vậy?” Chàng trai hỏi tôi.",
    ],
    ["“你把钱找错了。”", "“Nǐ bǎ qián zhǎo cuò le.”", "“Anh thối nhầm tiền rồi.”"],
    ["“少找了吗?”", "“Shǎo zhǎo le ma?”", "“Tôi thối thiếu à?”"],
    ["“不,你多找了。”", "“Bù, nǐ duō zhǎo le.”", "“Không, anh thối dư rồi.”"],
    ["“不会吧?”", "“Bú huì ba?”", "“Không thể nào chứ?”"],
    [
      "“怎么不会呢?你把我给你的10块钱看{7|成}100块的了。”我说,“给,这是你多找的90块钱。”我把多找的钱还给了他。",
      "“Zěnme bú huì ne? Nǐ bǎ wǒ gěi nǐ de shí kuài qián kàn chéng yìbǎi kuài de le.” Wǒ shuō, “Gěi, zhè shì nǐ duō zhǎo de jiǔshí kuài qián.” Wǒ bǎ duō zhǎo de qián huán gěi le tā.",
      "“Sao lại không thể? Anh đã nhìn nhầm tờ 10 tệ tôi đưa thành tờ 100 tệ rồi.” Tôi nói, “Đây, 90 tệ anh thối dư này.” Tôi trả lại cho anh ta số tiền thối dư.",
    ],
    [
      "他有点儿不太相信地把钱接过{8|来},很快,就感激地对我说:“谢谢了!大哥,谢谢你了!你真是好人。”",
      "Tā yǒudiǎnr bú tài xiāngxìn de bǎ qián jiē guòlái, hěn kuài, jiù gǎnjī de duì wǒ shuō: “Xièxie le! Dàgē, xièxie nǐ le! Nǐ zhēn shì hǎorén.”",
      "Anh ta hơi không dám tin mà nhận lại tiền, rất nhanh sau đó cảm kích nói với tôi: “Cảm ơn! Anh ơi, cảm ơn anh! Anh thật là người tốt.”",
    ],
  ],
  [
    [
      "我没有说话,骑上车就走了。这时,我心里才觉得轻松了。",
      "Wǒ méiyǒu shuōhuà, qí shàng chē jiù zǒu le. Zhè shí, wǒ xīnlǐ cái juéde qīngsōng le.",
      "Tôi không nói gì, lên xe đi luôn. Lúc này, trong lòng tôi mới thấy nhẹ nhõm.",
    ],
    [
      "(注:这个故事发生在上个世纪80年代,当时的10元人民币与100元的色调差不多。)",
      "(Zhù: Zhège gùshi fāshēng zài shàng ge shìjì bāshí niándài, dāngshí de shí yuán Rénmínbì yǔ yìbǎi yuán de sèdiào chàbuduō.)",
      "(Chú thích: Câu chuyện này xảy ra vào những năm 80 của thế kỷ trước, khi đó tờ 10 tệ và tờ 100 tệ có màu sắc gần giống nhau.)",
    ],
  ],
];

const ANS = ["了", "把", "在", "来", "了", "把", "成", "来"];

// Ghi chú đáp án khác (footer): [số câu, đáp án sách, đáp án khác hoặc "—", ghi chú]
const NOTES = [
  [
    3,
    "在",
    "到",
    "放在我手里 (đặt ở trong tay) hoặc 放到我手里 (đặt vào tay) đều đúng; sách chọn 在.",
  ],
  [
    5,
    "了",
    "一",
    "数了数 (đếm thử một chút, đã đếm) hoặc 数一数 (đếm một chút) đều đúng; sách chọn 了 vì hành động đã xảy ra (động từ lặp V了V).",
  ],
  [
    7,
    "成",
    "—",
    "看成 (nhìn nhầm thành) là đúng; không dùng 看作 (coi là, xem như) vì ở đây là nhìn nhầm chứ không phải coi như.",
  ],
  [
    8,
    "来",
    "—",
    "接过来 (nhận lấy, hướng về phía người nói); không dùng 接过去 vì tiền được đưa về phía anh ta.",
  ],
];

// Bài 7: 综合填空 (我被解雇了) — đáp án điền sẵn
const P7 = [
  [
    [
      "“你还{1|在}那家花店工作吗?”",
      "“Nǐ hái zài nà jiā huādiàn gōngzuò ma?”",
      "“Cậu vẫn làm ở tiệm hoa đó à?”",
    ],
    [
      "“不了,我{2|被}老板炒鱿鱼了。”",
      "“Bù le, wǒ bèi lǎobǎn chǎo yóuyú le.”",
      "“Không, tôi bị ông chủ đuổi việc rồi.”",
    ],
    [
      "“为什么?”",
      "“Wèi shénme?”",
      "“Tại sao?”",
    ],
    [
      "“每次给人家送花儿之前,我得在每束花儿里放上一{3|张}卡片。上次,我把两张卡片放错了。”",
      "“Měi cì gěi rénjiā sòng huār zhīqián, wǒ děi zài měi shù huār lǐ fàng shàng yì zhāng kǎpiàn. Shàng cì, wǒ bǎ liǎng zhāng kǎpiàn fàng cuò le.”",
      "“Mỗi lần giao hoa cho người ta, tôi phải đặt một tấm thiệp vào mỗi bó hoa. Lần trước, tôi đặt nhầm hai tấm thiệp.”",
    ],
    [
      "“你是怎么放{4|的}?”",
      "“Nǐ shì zěnme fàng de?”",
      "“Cậu đặt nhầm thế nào?”",
    ],
    [
      "“我{5|在}送到婚礼上去的花儿里放上了一张‘致以深深的哀悼’;而那张新婚贺卡却被我放到了送给葬礼的花儿里去了。”",
      "“Wǒ zài sòng dào hūnlǐ shàng qù de huār lǐ fàng shàng le yì zhāng ‘zhì yǐ shēnshēn de āidào’; ér nà zhāng xīnhūn hèkǎ què bèi wǒ fàng dào le sòng gěi zànglǐ de huār lǐ qù le.”",
      "“Tôi đặt tấm ‘Gửi lời chia buồn sâu sắc’ vào bó hoa gửi đến đám cưới; còn tấm thiệp chúc mừng tân hôn thì lại bị tôi đặt vào bó hoa gửi đến đám tang.”",
    ],
    [
      "“上面写的什么?”",
      "“Shàngmiàn xiě de shénme?”",
      "“Trên đó viết gì?”",
    ],
    [
      "“祝你们{6|在}新的家幸福快乐!”",
      "“Zhù nǐmen zài xīn de jiā xìngfú kuàilè!”",
      "“Chúc hai người hạnh phúc vui vẻ trong ngôi nhà mới!”",
    ],
  ],
];

const ANS7 = ["在", "被", "张", "的", "在", "在"];

const NOTES7 = [
  [
    1,
    "在",
    "—",
    "“在 + nơi chốn + 工作” là kết cấu cố định, chỉ nơi làm việc.",
  ],
  [
    2,
    "被",
    "—",
    "Câu bị động với 被: 被 + tác nhân + động từ. 炒鱿鱼 là quán ngữ “đuổi việc”.",
  ],
  [
    3,
    "张",
    "—",
    "Lượng từ dùng cho vật mỏng, phẳng như thiệp, giấy, bàn: 一张卡片.",
  ],
  [
    4,
    "的",
    "—",
    "“是……的” nhấn mạnh cách thức/thời gian/thì quá khứ: 你是怎么放的?",
  ],
  [
    5,
    "在",
    "—",
    "“在 + nơi chốn + 放上” chỉ địa điểm đặt vật gì đó.",
  ],
  [
    6,
    "在",
    "—",
    "“在 + nơi chốn + 生活/住/快乐” — ở đây 在新的家 = trong ngôi nhà mới.",
  ],
];

// Bài 9: 下列情景怎么说 (用“把”字句). Sách không có đáp án, phần gợi ý là câu mẫu.
// [câu hỏi, pinyin, dịch + gợi ý]
const Q9 = [
  [
    "屋子里太热,你想请服务员打开空调,怎么说?",
    "Wūzi lǐ tài rè, nǐ xiǎng qǐng fúwùyuán dǎkāi kōngtiáo, zěnme shuō?",
    "Trong phòng nóng quá, bạn muốn nhờ nhân viên bật điều hòa, nói thế nào? Gợi ý: 请把空调打开。(Qǐng bǎ kōngtiáo dǎkāi.)",
  ],
  [
    "老师要你把作业本给他,你还没有做完,怎么对老师说?",
    "Lǎoshī yào nǐ bǎ zuòyè běn gěi tā, nǐ hái méiyǒu zuò wán, zěnme duì lǎoshī shuō?",
    "Thầy bảo bạn nộp vở bài tập, bạn chưa làm xong, nói với thầy thế nào? Gợi ý: 老师,我还没把作业做完。(Lǎoshī, wǒ hái méi bǎ zuòyè zuò wán.)",
  ],
  [
    "你去银行换钱,营业员问你换什么钱,你怎么说?",
    "Nǐ qù yínháng huànqián, yíngyèyuán wèn nǐ huàn shénme qián, nǐ zěnme shuō?",
    "Bạn đến ngân hàng đổi tiền, nhân viên hỏi bạn đổi loại tiền nào, bạn nói sao? Gợi ý: 我想把美元换成人民币。(Wǒ xiǎng bǎ měiyuán huàn chéng Rénmínbì.)",
  ],
  [
    "在火车上,一位老人想把他的手提包放在行李架上,但他自己不能放上去,你要帮助他,怎么说?",
    "Zài huǒchē shàng, yí wèi lǎorén xiǎng bǎ tā de shǒutíbāo fàng zài xínglijià shàng, dàn tā zìjǐ bù néng fàng shàngqù, nǐ yào bāngzhù tā, zěnme shuō?",
    "Trên tàu, một cụ già muốn đặt túi xách lên giá hành lý nhưng tự mình không với tới, bạn muốn giúp, nói sao? Gợi ý: 我来帮您把包放到行李架上吧。(Wǒ lái bāng nín bǎ bāo fàng dào xínglijià shàng ba.)",
  ],
];

// Hội thoại: [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "指示 Giving instructions · Chỉ thị, hướng dẫn",
    [
      [
        "经理",
        "请把这份说明书翻译一下儿。",
        "Qǐng bǎ zhè fèn shuōmíngshū fānyì yíxiàr.",
        "Hãy dịch giúp bản hướng dẫn này một chút.",
      ],
      [
        "秘书",
        "翻译成英文的吗?",
        "Fānyì chéng Yīngwén de ma?",
        "Dịch sang tiếng Anh ạ?",
      ],
      ["经理", "对。", "Duì.", "Đúng."],
      [
        "秘书",
        "什么时候要?",
        "Shénme shíhou yào?",
        "Khi nào cần ạ?",
      ],
      [
        "经理",
        "下午能翻译完吗?",
        "Xiàwǔ néng fānyì wán ma?",
        "Chiều nay dịch xong được không?",
      ],
      ["秘书", "能。", "Néng.", "Được ạ."],
      [
        "经理",
        "下午交给我吧。",
        "Xiàwǔ jiāo gěi wǒ ba.",
        "Chiều giao cho tôi nhé.",
      ],
      ["秘书", "好。", "Hǎo.", "Vâng ạ."],
    ],
  ],
  [
    "打听 Inquiring about something · Hỏi thăm",
    [
      ["A", "听说你先生出国了?", "Tīngshuō nǐ xiānsheng chūguó le?", "Nghe nói chồng cậu xuất ngoại rồi?"],
      ["B", "是啊,他被公司派到中国去工作了。", "Shì a, tā bèi gōngsī pài dào Zhōngguó qù gōngzuò le.", "Ừ, anh ấy được công ty cử sang Trung Quốc làm việc."],
      ["A", "你去吗?", "Nǐ qù ma?", "Cậu có đi không?"],
      ["B", "我下个月就去。", "Wǒ xià ge yuè jiù qù.", "Tháng sau tôi đi."],
    ],
  ],
  [
    "相信 Expressing belief · Tin tưởng",
    [
      ["玛丽", "你的脖子还疼吗?", "Nǐ de bózi hái téng ma?", "Cổ cậu còn đau không?"],
      ["麦克", "一点儿也不疼了。", "Yìdiǎnr yě bù téng le.", "Không đau chút nào nữa."],
      ["玛丽", "吃的什么药?", "Chī de shénme yào?", "Uống thuốc gì thế?"],
      ["麦克", "什么药也没吃就好了。", "Shénme yào yě méi chī jiù hǎo le.", "Không uống thuốc gì mà khỏi luôn."],
      ["玛丽", "真的?我不相信。", "Zhēn de? Wǒ bù xiāngxìn.", "Thật à? Tớ không tin."],
      ["麦克", "真的!我不骗你。是让大夫按摩好的。", "Zhēn de! Wǒ bú piàn nǐ. Shì ràng dàifu ànmó hǎo de.", "Thật mà! Tớ không lừa cậu. Là để bác sĩ massage cho khỏi đấy."],
      ["玛丽", "是吗?按摩有那么灵吗?", "Shì ma? Ànmó yǒu nàme líng ma?", "Thế à? Massage có hiệu quả đến thế sao?"],
      ["麦克", "开始我也不相信。大夫按摩以后,马上就不疼了。我才相信按摩真好,又舒服又治病。", "Kāishǐ wǒ yě bù xiāngxìn. Dàifu ànmó yǐhòu, mǎshàng jiù bù téng le. Wǒ cái xiāngxìn ànmó zhēn hǎo, yòu shūfu yòu zhìbìng.", "Ban đầu tớ cũng không tin. Sau khi bác sĩ massage, lập tức không đau nữa. Tớ mới tin massage thật tốt, vừa thoải mái vừa chữa bệnh."],
    ],
  ],
];

// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "摊儿",
    "tānr",
    "名",
    "THAN",
    "sạp, quầy bán hàng ở vỉa hè · vendor’s stand",
    "Lượng từ: 个 · 摆摊儿 (bày sạp) · 菜摊儿 / 水果摊儿 / 书摊儿",
    "他在路边摆了一个水果摊儿。",
    "Tā zài lù biān bǎi le yí ge shuǐguǒ tānr.",
    "Anh ấy bày một sạp trái cây bên đường.",
    "摊子 tānzi: sạp (cách nói đầy đủ, không có âm 儿) · 货摊 huòtān: sạp hàng · 小摊 xiǎotān: sạp nhỏ",
    "地摊 dìtān: sạp bày dưới đất · 摊 tān: bày ra, trải ra",
  ],
  [
    2,
    "价钱",
    "jiàqian",
    "名",
    "GIÁ TIỀN",
    "giá cả, giá tiền · price",
    "问 / 讲 / 谈 + 价钱 · 价钱 + 便宜 / 贵 / 合适",
    "这件衣服价钱太贵了。",
    "Zhè jiàn yīfu jiàqian tài guì le.",
    "Chiếc áo này giá đắt quá.",
    "价格 jiàgé: giá cả (trang trọng, dùng cho thương mại, hàng hóa) · 价 jià: giá (từ ghép, văn viết)",
    "讲价 jiǎngjià: mặc cả · 还价 huánjià: trả giá",
  ],
  [
    3,
    "称",
    "chēng",
    "动",
    "XƯNG",
    "cân (đo trọng lượng) · to weigh",
    "称 + 一下儿 · 称 + 东西 (菜 / 苹果 / 肉) · 给 / 帮 + 我 + 称",
    "请帮我称一下这些苹果。",
    "Qǐng bāng wǒ chēng yíxià zhèxiē píngguǒ.",
    "Xin cân giúp tôi chỗ táo này.",
    "过秤 guòchèng: đem ra cân · 量 liáng: đo (chiều dài, nhiệt độ…) · 秤 chèng: cái cân (danh từ, khác âm)",
    "称 còn nghĩa: gọi là (称为 chēngwéi) · 称赞 chēngzàn: khen ngợi",
  ],
  [
    4,
    "零钱",
    "língqián",
    "名",
    "LINH TIỀN",
    "tiền lẻ · small change",
    "带 / 找 / 换 + 零钱 · 有 / 没有 + 零钱 · 一把零钱",
    "您有零钱吗?我只有一百块的。",
    "Nín yǒu língqián ma? Wǒ zhǐyǒu yì bǎi kuài de.",
    "Bạn có tiền lẻ không? Tôi chỉ có tờ một trăm.",
    "散钱 sǎnqián: tiền lẻ (khẩu ngữ) · 硬币 yìngbì: tiền xu · (trái nghĩa) 整钱 zhěngqián: tiền chẵn",
    "找钱 zhǎo qián: thối tiền · 零花钱 línghuāqián: tiền tiêu vặt (khác nghĩa)",
  ],
  [
    5,
    "塞",
    "sāi",
    "动",
    "TẮC",
    "nhét, nhồi · to fill in; to squeeze in",
    "塞 + 进 / 到 + nơi chốn · 往 + nơi + 塞 · 把 + O + 塞 + 进…",
    "他把书塞进书包里。",
    "Tā bǎ shū sāi jìn shūbāo lǐ.",
    "Anh ấy nhét sách vào cặp.",
    "装 zhuāng: cho vào, đựng · 填 tián: điền, lấp đầy · 揣 chuāi: nhét giấu vào người, túi áo",
    "塞车 sāichē: kẹt xe · 塞 còn đọc sè trong 堵塞 dǔsè (văn viết)",
  ],
  [
    6,
    "相信",
    "xiāngxìn",
    "动",
    "TƯƠNG TÍN",
    "tin, tin tưởng · to believe",
    "相信 + người / lời nói · 相信 + câu · 不相信 · 相信自己",
    "我相信你一定能成功。",
    "Wǒ xiāngxìn nǐ yídìng néng chénggōng.",
    "Tôi tin bạn nhất định sẽ thành công.",
    "信任 xìnrèn: tin cậy (chủ yếu với người, tổ chức, trang trọng) · 信 xìn: tin (ngắn gọn, khẩu ngữ) · (trái nghĩa) 怀疑 huáiyí: nghi ngờ",
    "相 xiāng: nhau, lẫn nhau · 信 xìn: tin",
  ],
  [
    7,
    "感激",
    "gǎnjī",
    "动",
    "CẢM KÍCH",
    "biết ơn, cảm kích · to be thankful",
    "感激 + người · 对…表示感激 · 非常 / 十分 + 感激 · 感激地 + V",
    "我非常感激您的帮助。",
    "Wǒ fēicháng gǎnjī nín de bāngzhù.",
    "Tôi vô cùng biết ơn sự giúp đỡ của ông.",
    "感谢 gǎnxiè: cảm ơn (nói ra lời, dùng rộng nhất) · 感恩 gǎn’ēn: biết ơn, nhớ ơn · 谢谢 xièxie: cảm ơn (khẩu ngữ)",
    "感激不尽 gǎnjī bú jìn: cảm kích vô cùng · 激 jī: xúc động",
  ],
  [
    8,
    "轻松",
    "qīngsōng",
    "形",
    "KHINH TÔNG",
    "nhẹ nhõm, thoải mái, thư thả · relieved",
    "觉得 / 感到 + 轻松 · 轻松地 + V · 轻松的 + N (心情 / 工作)",
    "考试结束了,我觉得很轻松。",
    "Kǎoshì jiéshù le, wǒ juéde hěn qīngsōng.",
    "Thi xong rồi, tôi thấy rất nhẹ nhõm.",
    "轻快 qīngkuài: nhẹ nhàng, vui tươi (bước chân, giai điệu) · 舒畅 shūchàng: dễ chịu, thoải mái trong lòng · 放松 fàngsōng: thư giãn (động từ) · (trái nghĩa) 紧张 jǐnzhāng: căng thẳng",
    "轻 qīng: nhẹ · 松 sōng: lỏng, thả lỏng",
  ],
];

// Bài dịch Việt – Trung: lấy câu từ 课文 (P) và 交际会话 (C); bỏ ký hiệu ô trống {n|đáp án}
const stripBlank = (s) => s.replace(/\{\d+\|([^}]*)\}/g, "$1");
const QUIZ_LESSON = {
  id: "gthnq4-lesson18-supplementary",
  title: "",
  items: [
    ...P.flat().map(([zh, pinyin, vietnamese]) => ({
      zh: stripBlank(zh),
      pinyin,
      vietnamese,
    })),
    ...P7.flat().map(([zh, pinyin, vietnamese]) => ({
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

export default function Lesson18BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">
        第十八课 请把护照和机票给我 · 补充课文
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
          <h2 className="mb-1 text-lg font-bold">综合填空 (đã điền đáp án)</h2>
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
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          <Toggle all={all} setAll={setAll} />
          <div className="ztai__zh mb-3 text-center text-2xl">找 钱</div>
          {P.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
          ))}

          <h2 className="ztai__zh mb-1 mt-8 text-2xl">
            7 综合填空 · 我被解雇了
          </h2>
          <div className="mb-3 flex flex-wrap gap-2">
            {ANS7.map((a, i) => (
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
          {P7.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
          ))}

          <h2 className="ztai__zh mb-1 mt-8 text-2xl">
            9 下列情景怎么说 (用“把”字句)
          </h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào câu hỏi để xem pinyin, bản dịch và câu gợi ý (sách không có
            đáp án cho bài này).
          </p>
          {Q9.map((q, i) => (
            <Sent key={i} zh={q[0]} py={q[1]} vi={q[2]} all={all} />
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
        <div className="mb-1 mt-4 font-semibold">Ghi chú bài 7</div>
        <ul className="list-disc space-y-1 pl-5">
          {NOTES7.map((n, i) => (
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