import type { Point } from "./types";

// Tag: "GTHNq4 - 第十一课" (第二册 下) · "GTHNq5 - 第一课" (第三册 上) · "Bổ sung"
const q4 = (n: string) => `GTHNq4 - 第${n}课`;
const q5 = (n: string) => `GTHNq5 - 第${n}课`;
const BS = "Bổ sung";

export const DATA: Point[] = [
  /* ───────────── GTHNq4 ───────────── */
  // 第十一课
  {
    slug: "yue-lai-yue",
    name: "越来越…",
    tags: [q4("十一")],
    structure: ["S + 越来越 + Adj / Động từ tâm lý"],
    note: "Mức độ tăng dần theo thời gian: ngày càng…",
    ex: [
      [
        "天气越来越冷了。",
        "Tiānqì yuè lái yuè lěng le.",
        "Thời tiết ngày càng lạnh.",
      ],
      [
        "我发现来胡志明市的中国公司越来越多了",
        "Wǒ fāxiàn lái Húzhìmíng Shì de Zhōngguó gōngsī yuè lái yuè duō le. ",
        "Mình phát hiện ngày càng nhiều công ty Trung Quốc vô TP.HCM",
      ],
      [
        "随着社会的发展,越来越多的年轻人离开家乡去外地工作。",
        "suízhe shèhuì de fāzhǎn, yuèláiyuè duō de niánqīng rén líkāi jiāxiāng qù wàidì gōngzuò.",
        "Cùng với sự phát triển của xã hội, ngày càng nhiều người trẻ rời quê hương đi làm việc ở nơi khác. (bài đọc hiểu)",
      ],
      // [
      //   "我的汉语越来越好了。",
      //   "Wǒ de Hànyǔ yuè lái yuè hǎo le.",
      //   "Tiếng Trung của tôi ngày càng tốt.",
      // ],
      // [
      //   "我越来越喜欢这个城市。",
      //   "Wǒ yuè lái yuè xǐhuan zhège chéngshì.",
      //   "Tôi ngày càng thích thành phố này.",
      // ],
    ],
  },
  {
    slug: "yue-yue",
    name: "越…越…",
    tags: [q4("十一")],
    structure: [
      "S + 越 + V1/Adj1, 越 + V2/Adj2",
      "A 越 + Adj, B 越 + Adj (hai chủ ngữ khác nhau)",
    ],
    note: "Mức độ vế sau thay đổi theo vế trước: càng… càng…",
    ex: [
      [
        "现在城市里大楼越盖越多。",
        "Xiànzài chéngshì li dàlóu yuè gài yuè duō.",
        "Bây giờ trong thành phố nhà cao tầng càng xây càng nhiều.",
      ],
      // [
      //   "水果越新鲜越好吃。",
      //   "Shuǐguǒ yuè xīnxiān yuè hǎochī.",
      //   "Hoa quả càng tươi càng ngon.",
      // ],
    ],
  },
  {
    slug: "dong-tu-zhe",
    name: "Verb + 着",
    tags: [q4("十一")],
    structure: [
      "V + 着 (+ O): trạng thái kéo dài sau động tác",
      "Nơi chốn + V + 着 + Danh từ (tồn hiện)",
      "V1 + 着 + V2: V1 là cách thức của V2",
      "Phủ định: 没(有) + V + 着",
    ],
    ex: [
      ["门开着呢。", "Mén kāizhe ne.", "Cửa đang mở."],
      [
        "墙上挂着一幅画儿。",
        "Qiáng shang guàzhe yì fú huàr.",
        "Trên tường treo một bức tranh.",
      ],
      [
        "她穿着红色的衣服。",
        "Tā chuānzhe hóngsè de yīfu.",
        "Cô ấy mặc áo màu đỏ.",
      ],
      [
        "他笑着说：“没问题！”",
        "Tā xiàozhe shuō: “Méi wèntí!”",
        "Anh ấy cười nói: “Không vấn đề!”",
      ],
    ],
  },
  // 第十二课
  {
    slug: "ba-zi-ju",
    name: "Câu chữ 把",
    tags: [q4("十二")],
    structure: [
      "S + 把 + O + V + thành phần khác (了 / bổ ngữ / 在・到・给・成…)",
      "Phủ định, 能愿 đặt trước 把: S + 没 / 不 / 想 / 应该 + 把…",
    ],
    note: "O phải xác định; động từ không đứng trơn một mình.",
    ex: [
      [
        "我把作业做完了。",
        "Wǒ bǎ zuòyè zuòwán le.",
        "Tôi đã làm xong bài tập.",
      ],
      ["请把门关上。", "Qǐng bǎ mén guānshang.", "Làm ơn đóng cửa lại."],
      [
        "他把钥匙放在桌子上了。",
        "Tā bǎ yàoshi fàng zài zhuōzi shang le.",
        "Anh ấy để chìa khóa trên bàn rồi.",
      ],
      [
        "我想把这封信翻译成英文。",
        "Wǒ xiǎng bǎ zhè fēng xìn fānyì chéng Yīngwén.",
        "Tôi muốn dịch lá thư này sang tiếng Anh.",
      ],
      [
        "我没把手机带来。",
        "Wǒ méi bǎ shǒujī dàilái.",
        "Tôi không mang điện thoại đến.",
      ],
    ],
  },
  // 第十三课
  {
    slug: "bei-zi-ju",
    name: "Câu chữ 被",
    tags: [q4("十三")],
    structure: [
      "S (chịu tác động) + 被 + (Người) + V + thành phần khác",
      "Phủ định: S + 没(有) + 被 + V…",
    ],
    note: "Thường mang nghĩa bất lợi / ngoài ý muốn; sau V phải có 了, bổ ngữ…",
    ex: [
      [
        "我的自行车被偷了。",
        "Wǒ de zìxíngchē bèi tōu le.",
        "Xe đạp của tôi bị trộm mất rồi.",
      ],
      [
        "杯子被弟弟打碎了。",
        "Bēizi bèi dìdi dǎsuì le.",
        "Cái ly bị em trai làm vỡ rồi.",
      ],
      [
        "他被老师批评了一顿。",
        "Tā bèi lǎoshī pīpíng le yí dùn.",
        "Cậu ấy bị thầy giáo phê bình một trận.",
      ],
      [
        "我的书没被借走。",
        "Wǒ de shū méi bèi jièzǒu.",
        "Sách của tôi chưa bị mượn đi.",
      ],
    ],
  },
  // 第十四课
  {
    slug: "bei-jiao-rang",
    name: "Câu chữ 被 / 叫 / 让",
    tags: [q4("十四")],
    structure: [
      "S + 叫 / 让 + Người + V + thành phần khác",
      "S + 被 / 叫 / 让 + Người + 给 + V…",
    ],
    note: "叫 / 让 mang tính khẩu ngữ và bắt buộc phải có người thực hiện; 被 có thể lược người thực hiện.",
    ex: [
      [
        "我的钱包叫小偷偷走了。",
        "Wǒ de qiánbāo jiào xiǎotōu tōuzǒu le.",
        "Ví của tôi bị kẻ trộm lấy mất.",
      ],
      [
        "手机让孩子摔坏了。",
        "Shǒujī ràng háizi shuāihuài le.",
        "Điện thoại bị đứa trẻ làm rơi hỏng rồi.",
      ],
      [
        "我的伞让朋友给拿走了。",
        "Wǒ de sǎn ràng péngyou gěi názǒu le.",
        "Ô của tôi bị bạn cầm đi rồi.",
      ],
      [
        "蛋糕叫弟弟吃光了。",
        "Dàngāo jiào dìdi chīguāng le.",
        "Bánh kem bị em trai ăn sạch rồi.",
      ],
      [
        "衣服被雨淋湿了。",
        "Yīfu bèi yǔ línshī le.",
        "Quần áo bị mưa làm ướt hết.",
      ],
    ],
  },
  // 第十五课
  {
    slug: "de-bu-liao",
    name: "Bổ ngữ khả năng: V + 得 / 不 + 了 (liǎo)",
    tags: [q4("十五")],
    structure: ["V + 得了 / 不了", "Phản vấn: V + 得了 + 吗?"],
    note: "Có thể / không thể thực hiện hoặc hoàn thành vì điều kiện khách quan; 了 đọc liǎo.",
    ex: [
      [
        "这么多菜，我们两个人吃得了吗？",
        "Zhème duō cài, wǒmen liǎng gè rén chī de liǎo ma?",
        "Nhiều món thế này, hai người chúng ta ăn hết nổi không?",
      ],
      [
        "明天我有事，去不了。",
        "Míngtiān wǒ yǒu shì, qù bu liǎo.",
        "Ngày mai tôi có việc, không đi được.",
      ],
      [
        "这么重的箱子，你一个人搬得了吗？",
        "Zhème zhòng de xiāngzi, nǐ yí gè rén bān de liǎo ma?",
        "Cái vali nặng vậy, một mình bạn khiêng nổi không?",
      ],
      [
        "他感冒了，明天的比赛参加不了了。",
        "Tā gǎnmào le, míngtiān de bǐsài cānjiā bu liǎo le.",
        "Anh ấy bị cảm, trận đấu ngày mai không tham gia được nữa.",
      ],
    ],
  },
  {
    slug: "de-bu-xia",
    name: "Bổ ngữ khả năng: V + 得 / 不 + 下",
    tags: [q4("十五")],
    structure: ["V + 得下 / 不下 (+ số lượng)"],
    note: "Không gian / sức chứa có đủ hay không (坐下, 放下, 住下, 吃下…).",
    ex: [
      [
        "这个教室坐得下五十个人。",
        "Zhège jiàoshì zuò de xià wǔshí gè rén.",
        "Phòng học này ngồi vừa 50 người.",
      ],
      [
        "书包太小，放不下这么多书。",
        "Shūbāo tài xiǎo, fàng bu xià zhème duō shū.",
        "Cặp nhỏ quá, không để vừa nhiều sách như vậy.",
      ],
      [
        "我吃饱了，再也吃不下了。",
        "Wǒ chībǎo le, zài yě chī bu xià le.",
        "Tôi no rồi, không ăn nổi nữa.",
      ],
      [
        "这辆车坐得下七个人吗？",
        "Zhè liàng chē zuò de xià qī gè rén ma?",
        "Xe này ngồi vừa bảy người không?",
      ],
    ],
  },
  // 第十六课
  {
    slug: "de-bu-dong",
    name: "Bổ ngữ khả năng: V + 得 / 不 + 动",
    tags: [q4("十六")],
    structure: ["V + 得动 / 不动"],
    note: "Có đủ sức để làm / di chuyển hay không (搬, 走, 爬, 跑…).",
    ex: [
      [
        "这个箱子太重了，我搬不动。",
        "Zhège xiāngzi tài zhòng le, wǒ bān bu dòng.",
        "Cái vali này nặng quá, tôi khiêng không nổi.",
      ],
      [
        "我累得一步也走不动了。",
        "Wǒ lèi de yí bù yě zǒu bu dòng le.",
        "Tôi mệt đến mức không bước nổi một bước nữa.",
      ],
      [
        "你一个人搬得动这张桌子吗？",
        "Nǐ yí gè rén bān de dòng zhè zhāng zhuōzi ma?",
        "Một mình bạn khiêng nổi cái bàn này không?",
      ],
      [
        "爷爷年纪大了，爬不动山了。",
        "Yéye niánjì dà le, pá bu dòng shān le.",
        "Ông nội lớn tuổi rồi, leo núi không nổi nữa.",
      ],
    ],
  },
  {
    slug: "de-bu-zhu",
    name: "Bổ ngữ khả năng: V + 得 / 不 + 住",
    tags: [q4("十六")],
    structure: ["V + 得住 / 不住"],
    note: "Giữ chắc, cố định, ghi nhớ, chịu được: 记住, 拿住, 站住, 忍住, 抓住. 忍不住 = không nhịn được.",
    ex: [
      [
        "这么多生词，我记不住。",
        "Zhème duō shēngcí, wǒ jì bu zhù.",
        "Nhiều từ mới thế này, tôi nhớ không nổi.",
      ],
      [
        "他的话太好笑了，我忍不住笑了起来。",
        "Tā de huà tài hǎoxiào le, wǒ rěn bu zhù xiào le qǐlái.",
        "Lời anh ấy buồn cười quá, tôi không nhịn được bật cười.",
      ],
      [
        "这个杯子很热，你拿得住吗？",
        "Zhège bēizi hěn rè, nǐ ná de zhù ma?",
        "Cái ly này rất nóng, bạn cầm nổi không?",
      ],
      [
        "他的手受伤了，拿不住笔。",
        "Tā de shǒu shòushāng le, ná bu zhù bǐ.",
        "Tay anh ấy bị thương, không cầm nổi bút.",
      ],
    ],
  },
  // 第十七课
  {
    slug: "xia-lai-xia-qu",
    name: "Bổ ngữ xu hướng: V + 下来 / 下去",
    tags: [q4("十七")],
    structure: [
      "V + 下来: từ cao xuống thấp; giữ lại / cố định; trở nên tĩnh, chậm",
      "V + 下去: tiếp tục hành động đang diễn ra",
    ],
    note: "安静下来, 写下来, 坚持下去, 说下去…",
    ex: [
      [
        "他从楼上走下来了。",
        "Tā cóng lóu shang zǒu xiàlái le.",
        "Anh ấy từ trên lầu đi xuống rồi.",
      ],
      [
        "请把你的名字写下来。",
        "Qǐng bǎ nǐ de míngzi xiě xiàlái.",
        "Hãy viết tên bạn ra (lại).",
      ],
      [
        "孩子们很快就安静下来了。",
        "Háizimen hěn kuài jiù ānjìng xiàlái le.",
        "Bọn trẻ nhanh chóng yên lặng lại.",
      ],
      [
        "你说下去，我在听。",
        "Nǐ shuō xiàqù, wǒ zài tīng.",
        "Bạn cứ nói tiếp đi, tôi đang nghe.",
      ],
      [
        "汉语很难，但是我会学下去的。",
        "Hànyǔ hěn nán, dànshì wǒ huì xué xiàqù de.",
        "Tiếng Trung khó nhưng tôi sẽ học tiếp.",
      ],
    ],
  },
  {
    slug: "chu-lai",
    name: "Bổ ngữ xu hướng: V + 出来",
    tags: [q4("十七")],
    structure: [
      "V + 出来: từ trong ra ngoài; xuất hiện; nhận ra / làm ra được",
    ],
    ex: [
      [
        "他从书包里拿出来一本词典。",
        "Tā cóng shūbāo li ná chūlái yì běn cídiǎn.",
        "Anh ấy lấy từ trong cặp ra một quyển từ điển.",
      ],
      [
        "我听出来了，这是你的声音。",
        "Wǒ tīng chūlái le, zhè shì nǐ de shēngyīn.",
        "Tôi nhận ra rồi, đây là giọng của bạn.",
      ],
      [
        "这道题你做出来了吗？",
        "Zhè dào tí nǐ zuò chūlái le ma?",
        "Bài này bạn làm ra (giải được) chưa?",
      ],
    ],
  },
  {
    slug: "qi-lai",
    name: "Bổ ngữ xu hướng: V + 起来",
    tags: [q4("十七")],
    structure: [
      "V + 起来: hướng lên",
      "V + 起来: bắt đầu và tiếp diễn",
      "看 / 听 / 吃 + 起来: xét từ góc độ… thì thấy",
      "想起来: nhớ ra",
    ],
    ex: [
      [
        "他从地上把书捡了起来。",
        "Tā cóng dì shang bǎ shū jiǎn le qǐlái.",
        "Cậu ấy nhặt quyển sách từ dưới đất lên.",
      ],
      [
        "听了他的话，大家都笑了起来。",
        "Tīngle tā de huà, dàjiā dōu xiào le qǐlái.",
        "Nghe lời anh ấy, mọi người bật cười.",
      ],
      [
        "这个菜看起来不好看，吃起来很好吃。",
        "Zhège cài kàn qǐlái bù hǎokàn, chī qǐlái hěn hǎochī.",
        "Món này nhìn không đẹp nhưng ăn lại rất ngon.",
      ],
      [
        "我想起来了，他就是上个月认识的那个人。",
        "Wǒ xiǎng qǐlái le, tā jiù shì shàng gè yuè rènshi de nàge rén.",
        "Tôi nhớ ra rồi, anh ấy chính là người quen tháng trước.",
      ],
    ],
  },
  // 第十八课
  {
    slug: "shenme-shenme",
    name: "什么…什么…",
    tags: [q4("十八")],
    structure: ["什么 + V1 + (就) + 什么 + V2"],
    note: "Nghi vấn từ chỉ chung, hai “什么” cùng chỉ một đối tượng: gì… thì…nấy.",
    ex: [
      [
        "你想吃什么就点什么。",
        "Nǐ xiǎng chī shénme jiù diǎn shénme.",
        "Bạn muốn ăn gì thì gọi món đó.",
      ],
      [
        "他说什么，我就做什么。",
        "Tā shuō shénme, wǒ jiù zuò shénme.",
        "Anh ấy nói gì, tôi làm nấy.",
      ],
      [
        "什么便宜买什么。",
        "Shénme piányi mǎi shénme.",
        "Cái gì rẻ thì mua cái đó.",
      ],
      [
        "妈妈做什么，我吃什么。",
        "Māma zuò shénme, wǒ chī shénme.",
        "Mẹ nấu gì, tôi ăn nấy.",
      ],
    ],
  },
  {
    slug: "zenme-zenme",
    name: "怎么…怎么…",
    tags: [q4("十八")],
    structure: ["怎么 + V1 + (就) + 怎么 + V2"],
    note: "Thế nào… thì… như thế ấy (phương thức).",
    ex: [
      [
        "你怎么方便怎么来。",
        "Nǐ zěnme fāngbiàn zěnme lái.",
        "Bạn thấy tiện thế nào thì đến thế ấy.",
      ],
      [
        "老师怎么说，我们就怎么做。",
        "Lǎoshī zěnme shuō, wǒmen jiù zěnme zuò.",
        "Thầy nói thế nào, chúng tôi làm thế ấy.",
      ],
      [
        "你想怎么玩就怎么玩。",
        "Nǐ xiǎng zěnme wán jiù zěnme wán.",
        "Bạn muốn chơi thế nào thì chơi thế ấy.",
      ],
    ],
  },
  {
    slug: "nar-nar",
    name: "哪儿…哪儿…",
    tags: [q4("十八")],
    structure: ["哪儿 + V1 + (就) + 哪儿 + V2"],
    note: "Đâu… thì… ở đó (địa điểm).",
    ex: [
      [
        "你想去哪儿，我就陪你去哪儿。",
        "Nǐ xiǎng qù nǎr, wǒ jiù péi nǐ qù nǎr.",
        "Bạn muốn đi đâu, tôi đi cùng bạn đến đó.",
      ],
      [
        "哪儿便宜，我们就在哪儿买。",
        "Nǎr piányi, wǒmen jiù zài nǎr mǎi.",
        "Chỗ nào rẻ, chúng ta mua ở chỗ đó.",
      ],
      [
        "他走到哪儿，就把音乐带到哪儿。",
        "Tā zǒudào nǎr, jiù bǎ yīnyuè dàidào nǎr.",
        "Anh ấy đi đến đâu thì mang âm nhạc đến đó.",
      ],
    ],
  },
  {
    slug: "na-na",
    name: "哪…哪… (哪个 / 哪本 / 哪件…)",
    tags: [q4("十八")],
    structure: ["哪 + Lượng từ + A + (就) + V + 哪 + Lượng từ"],
    note: "Cái nào… thì… cái đó (lựa chọn).",
    ex: [
      [
        "哪个好看，我就买哪个。",
        "Nǎge hǎokàn, wǒ jiù mǎi nǎge.",
        "Cái nào đẹp thì tôi mua cái đó.",
      ],
      [
        "哪本书有意思，你就看哪本。",
        "Nǎ běn shū yǒu yìsi, nǐ jiù kàn nǎ běn.",
        "Quyển nào thú vị thì bạn đọc quyển đó.",
      ],
      [
        "你喜欢哪件衣服，就穿哪件。",
        "Nǐ xǐhuan nǎ jiàn yīfu, jiù chuān nǎ jiàn.",
        "Bạn thích áo nào thì mặc áo đó.",
      ],
    ],
  },
  // 第十九课
  {
    slug: "liji",
    name: "立即",
    tags: [q4("十九")],
    structure: ["S + 立即 + V"],
    note: "Phó từ hơi trang trọng: lập tức, ngay; gần nghĩa 马上, 立刻.",
    ex: [
      [
        "听到消息，他立即给家里打了电话。",
        "Tīngdào xiāoxi, tā lìjí gěi jiālǐ dǎle diànhuà.",
        "Nghe tin, anh ấy lập tức gọi điện về nhà.",
      ],
      [
        "看到有人摔倒了，警察立即跑了过去。",
        "Kàndào yǒu rén shuāidǎo le, jǐngchá lìjí pǎo le guòqù.",
        "Thấy có người ngã, cảnh sát lập tức chạy tới.",
      ],
      [
        "请大家立即离开教室。",
        "Qǐng dàjiā lìjí líkāi jiàoshì.",
        "Mời mọi người rời khỏi lớp học ngay lập tức.",
      ],
    ],
  },
  {
    slug: "jiaozuo",
    name: "叫做",
    tags: [q4("十九")],
    structure: ["A + 叫做 + B (A được gọi là B)"],
    note: "Dùng để định nghĩa, giải thích tên gọi; cũng viết 叫作.",
    ex: [
      [
        "这种水果叫做榴莲。",
        "Zhè zhǒng shuǐguǒ jiàozuò liúlián.",
        "Loại trái cây này gọi là sầu riêng.",
      ],
      [
        "中国的新年叫做春节。",
        "Zhōngguó de xīnnián jiàozuò Chūnjié.",
        "Tết của Trung Quốc gọi là Xuân Tiết.",
      ],
      [
        "把“福”字倒过来贴，叫做“福到了”。",
        "Bǎ “fú” zì dào guòlái tiē, jiàozuò “fú dào le”.",
        "Dán chữ “phúc” ngược lại thì gọi là “phúc đến rồi”.",
      ],
    ],
  },
  {
    slug: "lian-ye-dou",
    name: "连…也 / 都…",
    tags: [q4("十九")],
    structure: [
      "连 + Danh từ / Số lượng + 也 / 都 + V (thường phủ định)",
      "连 + Cụm động từ + 都 / 也 + V",
    ],
    note: "Nhấn mạnh trường hợp cực đoan: ngay cả… cũng…",
    ex: [
      [
        "他连饭都没吃就走了。",
        "Tā lián fàn dōu méi chī jiù zǒu le.",
        "Anh ấy ngay cả cơm cũng chưa ăn đã đi rồi.",
      ],
      [
        "这个字太难了，连老师也不认识。",
        "Zhège zì tài nán le, lián lǎoshī yě bú rènshi.",
        "Chữ này khó quá, ngay cả thầy cũng không biết.",
      ],
      [
        "我连一句汉语也不会说。",
        "Wǒ lián yí jù Hànyǔ yě bú huì shuō.",
        "Tôi một câu tiếng Trung cũng không biết nói.",
      ],
      [
        "他忙得连睡觉的时间都没有。",
        "Tā máng de lián shuìjiào de shíjiān dōu méiyǒu.",
        "Anh ấy bận đến mức ngay cả thời gian ngủ cũng không có.",
      ],
    ],
  },
  // 第二十课
  {
    slug: "fanwen-mei-ma",
    name: "Câu hỏi tu từ: 没 + V…吗？",
    tags: [q4("二十")],
    structure: ["S + 没 + V (+ 过 / 着 / 补语) + 吗？"],
    note: "Hình thức phủ định nhưng ý khẳng định: “Chẳng phải… sao?”, thường mang sắc thái trách nhẹ hoặc nhắc nhở.",
    ex: [
      [
        "你没听见吗？老师叫你呢！",
        "Nǐ méi tīngjiàn ma? Lǎoshī jiào nǐ ne!",
        "Bạn không nghe thấy sao? Thầy đang gọi bạn kìa!",
      ],
      [
        "我昨天没跟你说吗？",
        "Wǒ zuótiān méi gēn nǐ shuō ma?",
        "Hôm qua tôi chẳng phải đã nói với bạn rồi sao?",
      ],
      [
        "门口没写着“请勿吸烟”吗？",
        "Ménkǒu méi xiězhe “qǐng wù xīyān” ma?",
        "Ở cửa chẳng phải có viết “xin đừng hút thuốc” sao?",
      ],
      [
        "你没看到外面下雨吗？",
        "Nǐ méi kàndào wàimiàn xià yǔ ma?",
        "Bạn không thấy bên ngoài đang mưa sao?",
      ],
    ],
  },
  {
    slug: "fanwen-bushi-ma",
    name: "Câu hỏi tu từ: 不是…吗？",
    tags: [q4("二十")],
    structure: ["S + 不是 + … + 吗？"],
    note: "Người nói cho là điều đó hiển nhiên; không cần người nghe trả lời.",
    ex: [
      [
        "你不是要去图书馆吗？",
        "Nǐ bú shì yào qù túshūguǎn ma?",
        "Chẳng phải bạn định đi thư viện sao?",
      ],
      [
        "这不是你的手机吗？",
        "Zhè bú shì nǐ de shǒujī ma?",
        "Đây chẳng phải điện thoại của bạn sao?",
      ],
      [
        "他不是学过汉语吗？怎么听不懂？",
        "Tā bú shì xuéguo Hànyǔ ma? Zěnme tīng bu dǒng?",
        "Anh ấy chẳng phải đã học tiếng Trung sao? Sao lại nghe không hiểu?",
      ],
      [
        "今天不是星期天吗？你怎么还上班？",
        "Jīntiān bú shì xīngqītiān ma? Nǐ zěnme hái shàngbān?",
        "Hôm nay chẳng phải Chủ nhật sao? Sao bạn vẫn đi làm?",
      ],
    ],
  },
  {
    slug: "renwei",
    name: "认为",
    tags: [q4("二十")],
    structure: ["S + 认为 + Câu / Cụm chủ vị", "S + 不认为 + …"],
    note: "Cho rằng, cho là — trang trọng hơn 觉得; phủ định đặt 不 trước 认为.",
    ex: [
      [
        "我认为这个办法很好。",
        "Wǒ rènwéi zhège bànfǎ hěn hǎo.",
        "Tôi cho rằng cách này rất tốt.",
      ],
      [
        "大家都认为他是个好老师。",
        "Dàjiā dōu rènwéi tā shì gè hǎo lǎoshī.",
        "Mọi người đều cho rằng anh ấy là giáo viên tốt.",
      ],
      [
        "我不认为这件事是他的错。",
        "Wǒ bú rènwéi zhè jiàn shì shì tā de cuò.",
        "Tôi không cho rằng việc này là lỗi của anh ấy.",
      ],
    ],
  },
  {
    slug: "bu-xiaoxin",
    name: "不小心",
    tags: [q4("二十")],
    structure: ["S + 不小心 + V + 了 / 补语", "S + 不小心 + 把 + O + V + …"],
    note: "Hành động ngoài ý muốn: lỡ tay, vô ý, không cẩn thận; đứng trước động từ.",
    ex: [
      [
        "我不小心把杯子打碎了。",
        "Wǒ bù xiǎoxīn bǎ bēizi dǎsuì le.",
        "Tôi lỡ tay làm vỡ ly.",
      ],
      [
        "他不小心摔了一跤。",
        "Tā bù xiǎoxīn shuāile yì jiāo.",
        "Anh ấy không cẩn thận bị ngã một cái.",
      ],
      [
        "我不小心把手机忘在出租车上了。",
        "Wǒ bù xiǎoxīn bǎ shǒujī wàng zài chūzūchē shang le.",
        "Tôi sơ ý để quên điện thoại trên taxi.",
      ],
    ],
  },

  /* ───────────── GTHNq5 ───────────── */
  // 第一课
  {
    slug: "zhongyu",
    name: "终于",
    tags: [q5("一")],
    structure: ["S + 终于 + V / Adj (+ 了)"],
    note: "Cuối cùng (sau một thời gian dài / chờ đợi, thường theo hướng mong muốn).",
    ex: [
      [
        "等了三个小时，他终于来了。",
        "Děngle sān gè xiǎoshí, tā zhōngyú lái le.",
        "Đợi ba tiếng, cuối cùng anh ấy cũng đến.",
      ],
      [
        "经过努力，我终于考上了大学。",
        "Jīngguò nǔlì, wǒ zhōngyú kǎoshàng le dàxué.",
        "Sau nỗ lực, cuối cùng tôi đã đỗ đại học.",
      ],
      [
        "放假了，我们终于可以休息了。",
        "Fàngjià le, wǒmen zhōngyú kěyǐ xiūxi le.",
        "Nghỉ rồi, cuối cùng chúng ta cũng được nghỉ ngơi.",
      ],
    ],
  },
  {
    slug: "yiqie",
    name: "一切",
    tags: [q5("一")],
    structure: ["一切 + (的) + Danh từ", "一切 + 都 + V"],
    note: "Đại từ: tất cả, mọi thứ; có thể làm định ngữ (không cần lượng từ) hoặc chủ / tân ngữ.",
    ex: [
      [
        "一切都会好起来的。",
        "Yíqiè dōu huì hǎo qǐlái de.",
        "Mọi thứ rồi sẽ tốt lên.",
      ],
      [
        "他把一切都告诉了我。",
        "Tā bǎ yíqiè dōu gàosu le wǒ.",
        "Anh ấy đã kể mọi chuyện cho tôi.",
      ],
      [
        "为了孩子，她愿意放弃一切。",
        "Wèile háizi, tā yuànyì fàngqì yíqiè.",
        "Vì con, cô ấy sẵn sàng từ bỏ tất cả.",
      ],
    ],
  },
  {
    slug: "guoran",
    name: "果然",
    tags: [q5("一")],
    structure: ["S + 果然 + V / Adj"],
    note: "Quả nhiên, đúng như dự đoán. Trái với 竟然 (không ngờ).",
    ex: [
      [
        "天气预报说今天下雨，果然下起雨来了。",
        "Tiānqì yùbào shuō jīntiān xià yǔ, guǒrán xià qǐ yǔ lái le.",
        "Dự báo nói hôm nay mưa, quả nhiên mưa rồi.",
      ],
      [
        "听说这家饭馆儿的菜很好吃，我一尝，果然不错。",
        "Tīngshuō zhè jiā fànguǎnr de cài hěn hǎochī, wǒ yì cháng, guǒrán búcuò.",
        "Nghe nói món ở quán này rất ngon, tôi nếm thử, quả nhiên không tồi.",
      ],
      [
        "我猜他会迟到，他果然迟到了。",
        "Wǒ cāi tā huì chídào, tā guǒrán chídào le.",
        "Tôi đoán anh ấy sẽ đến muộn, quả nhiên anh ấy đến muộn.",
      ],
    ],
  },
  {
    slug: "zhihao",
    name: "只好",
    tags: [q5("一"), q5("六")],
    structure: ["S + 只好 + V"],
    note: "Đành phải (không còn lựa chọn khác). Đừng nhầm với 只是 / 只要.",
    ex: [
      [
        "末班车已经走了，我们只好打车回家。",
        "Mòbānchē yǐjīng zǒu le, wǒmen zhǐhǎo dǎchē huí jiā.",
        "Chuyến xe cuối đã đi rồi, chúng tôi đành bắt taxi về nhà.",
      ],
      [
        "没带伞，下雨了，他只好在咖啡店里等雨停。",
        "Méi dài sǎn, xià yǔ le, tā zhǐhǎo zài kāfēidiàn lǐ děng yǔ tíng.",
        "Không mang ô mà trời mưa, anh ấy đành đợi mưa tạnh trong quán cà phê.",
      ],
      [
        "电脑坏了，我只好去图书馆写作业。",
        "Diànnǎo huài le, wǒ zhǐhǎo qù túshūguǎn xiě zuòyè.",
        "Máy tính hỏng, tôi đành đến thư viện làm bài tập.",
      ],
    ],
  },
  {
    slug: "duiyu",
    name: "对于",
    tags: [q5("一")],
    structure: ["对于 + Danh từ / Cụm, S + …", "S + 对于 + Danh từ + Vị ngữ"],
    note: "Giới từ: đối với, về (nêu đối tượng / chủ đề của nhận định).",
    ex: [
      [
        "对于这个问题，大家的看法不一样。",
        "Duìyú zhège wèntí, dàjiā de kànfǎ bù yíyàng.",
        "Về vấn đề này, quan điểm mọi người khác nhau.",
      ],
      [
        "对于学汉语来说，多听多说最重要。",
        "Duìyú xué Hànyǔ lái shuō, duō tīng duō shuō zuì zhòngyào.",
        "Đối với việc học tiếng Trung, nghe nhiều nói nhiều là quan trọng nhất.",
      ],
      [
        "他对于历史很感兴趣。",
        "Tā duìyú lìshǐ hěn gǎn xìngqù.",
        "Anh ấy rất hứng thú với lịch sử.",
      ],
    ],
  },
  {
    slug: "duoban",
    name: "多半",
    tags: [q5("一")],
    structure: ["S + 多半 + V / 是 + …", "Danh từ + 多半 + 是 + …"],
    note: "Phó từ: phần lớn; có lẽ (khả năng cao).",
    ex: [
      [
        "这个时间他多半在家。",
        "Zhège shíjiān tā duōbàn zài jiā.",
        "Giờ này phần nhiều anh ấy ở nhà.",
      ],
      [
        "他今天没来，多半是生病了。",
        "Tā jīntiān méi lái, duōbàn shì shēngbìng le.",
        "Hôm nay anh ấy không đến, có lẽ là bị ốm.",
      ],
      [
        "我们班的学生多半是女生。",
        "Wǒmen bān de xuésheng duōbàn shì nǚshēng.",
        "Học sinh lớp chúng tôi phần lớn là nữ.",
      ],
    ],
  },
  {
    slug: "yixiazi",
    name: "一下子",
    tags: [q5("一")],
    structure: ["S + 一下子 + V / Adj (+ 了)"],
    note: "Trong chốc lát, bỗng nhiên; với phủ định: nhất thời chưa thể…",
    ex: [
      [
        "听到这个消息，我一下子愣住了。",
        "Tīngdào zhège xiāoxi, wǒ yíxiàzi lèngzhù le.",
        "Nghe tin này, tôi sững người ngay lập tức.",
      ],
      [
        "这么多生词，我一下子记不住。",
        "Zhème duō shēngcí, wǒ yíxiàzi jì bu zhù.",
        "Nhiều từ mới thế này, tôi nhất thời nhớ không nổi.",
      ],
      ["天一下子黑了。", "Tiān yíxiàzi hēi le.", "Trời bỗng tối sầm lại."],
    ],
  },
  // 第二课
  {
    slug: "biaoshi",
    name: "表示",
    tags: [q5("二")],
    structure: [
      "S + 表示 + 感谢 / 欢迎 / 同意 / 关心…",
      "S + 对 + O + 表示 + …",
    ],
    note: "Động từ: bày tỏ, tỏ ý; cũng có nghĩa “cho thấy, biểu thị”.",
    ex: [
      [
        "我想对你表示感谢。",
        "Wǒ xiǎng duì nǐ biǎoshì gǎnxiè.",
        "Tôi muốn bày tỏ lòng cảm ơn với bạn.",
      ],
      [
        "他点点头，表示同意。",
        "Tā diǎndiǎn tóu, biǎoshì tóngyì.",
        "Anh ấy gật đầu tỏ ý đồng ý.",
      ],
      [
        "校长对大家的到来表示欢迎。",
        "Xiàozhǎng duì dàjiā de dàolái biǎoshì huānyíng.",
        "Hiệu trưởng bày tỏ sự chào đón mọi người đến.",
      ],
    ],
  },
  {
    slug: "fenbie",
    name: "分别",
    tags: [q5("二")],
    structure: [
      "S + 分别 + V (phó từ: lần lượt, riêng từng)",
      "S + 分别 + 了 (động từ: chia tay)",
    ],
    ex: [
      [
        "他们俩分别来自北京和上海。",
        "Tāmen liǎ fēnbié láizì Běijīng hé Shànghǎi.",
        "Hai người họ lần lượt đến từ Bắc Kinh và Thượng Hải.",
      ],
      [
        "老师分别问了每个学生一个问题。",
        "Lǎoshī fēnbié wènle měi gè xuésheng yí gè wèntí.",
        "Thầy hỏi riêng từng học sinh một câu.",
      ],
      [
        "毕业后我们就分别了，十年没见面。",
        "Bìyè hòu wǒmen jiù fēnbié le, shí nián méi jiànmiàn.",
        "Sau khi tốt nghiệp chúng tôi chia tay nhau, mười năm không gặp.",
      ],
    ],
  },
  {
    slug: "shiying",
    name: "适应",
    tags: [q5("二")],
    structure: [
      "S + 适应 + 环境 / 天气 / 生活 / 工作",
      "S + 适应得了 / 适应不了",
    ],
    note: "Thích ứng, quen với.",
    ex: [
      [
        "我已经适应了这里的天气。",
        "Wǒ yǐjīng shìyìng le zhèlǐ de tiānqì.",
        "Tôi đã quen với thời tiết ở đây.",
      ],
      [
        "刚来中国的时候，我不太适应这里的饮食。",
        "Gāng lái Zhōngguó de shíhou, wǒ bú tài shìyìng zhèlǐ de yǐnshí.",
        "Lúc mới đến Trung Quốc, tôi không quen lắm với ăn uống ở đây.",
      ],
      [
        "新同学很快就适应了学校的生活。",
        "Xīn tóngxué hěn kuài jiù shìyìng le xuéxiào de shēnghuó.",
        "Bạn học mới nhanh chóng quen với cuộc sống ở trường.",
      ],
    ],
  },
  {
    slug: "jiushi",
    name: "就是",
    tags: [q5("二")],
    structure: [
      "A + 就是 + B: A chính là B",
      "…，就是 + Adj / câu: chỉ có điều, chỉ là (nêu điểm chưa hoàn hảo)",
    ],
    ex: [
      [
        "这就是我常常说的那家书店。",
        "Zhè jiùshì wǒ chángcháng shuō de nà jiā shūdiàn.",
        "Đây chính là hiệu sách mà tôi thường nhắc.",
      ],
      [
        "这件衣服很漂亮，就是有点儿贵。",
        "Zhè jiàn yīfu hěn piàoliang, jiùshì yǒudiǎnr guì.",
        "Cái áo này rất đẹp, chỉ có điều hơi đắt.",
      ],
      [
        "这儿什么都好，就是离市中心太远。",
        "Zhèr shénme dōu hǎo, jiùshì lí shìzhōngxīn tài yuǎn.",
        "Ở đây cái gì cũng tốt, chỉ là cách trung tâm quá xa.",
      ],
    ],
  },
  // 第三课
  {
    slug: "shang",
    name: "Bổ ngữ kết quả / xu hướng: V + 上",
    tags: [q5("三")],
    structure: [
      "V + 上: tiếp xúc, gắn vào, đóng lại (穿上, 关上, 写上)",
      "V + 上: đạt được mục đích (考上)",
      "V + 上: bắt đầu một trạng thái (爱上)",
    ],
    ex: [
      [
        "外面冷，你穿上外套吧。",
        "Wàimiàn lěng, nǐ chuānshang wàitào ba.",
        "Bên ngoài lạnh, bạn mặc áo khoác vào đi.",
      ],
      [
        "他考上了北京大学。",
        "Tā kǎoshàng le Běijīng Dàxué.",
        "Anh ấy đã đỗ Đại học Bắc Kinh.",
      ],
      [
        "她很快就爱上了这座城市。",
        "Tā hěn kuài jiù àishàng le zhè zuò chéngshì.",
        "Cô ấy nhanh chóng yêu thành phố này.",
      ],
      [
        "他在信封上写上了地址。",
        "Tā zài xìnfēng shang xiěshang le dìzhǐ.",
        "Anh ấy viết địa chỉ lên phong bì.",
      ],
    ],
  },
  {
    slug: "xia",
    name: "Bổ ngữ kết quả / xu hướng: V + 下",
    tags: [q5("三")],
    structure: [
      "V + 下: hướng xuống (坐下)",
      "V + 下: cố định, để lại (写下, 留下)",
      "V + 得 / 不 + 下: chứa được / không chứa được",
    ],
    ex: [
      [
        "请坐下，我们开始上课。",
        "Qǐng zuòxià, wǒmen kāishǐ shàngkè.",
        "Mời ngồi xuống, chúng ta bắt đầu học.",
      ],
      [
        "他在纸上写下了自己的电话号码。",
        "Tā zài zhǐ shang xiěxià le zìjǐ de diànhuà hàomǎ.",
        "Anh ấy viết số điện thoại của mình lên giấy.",
      ],
      [
        "我们在这里留下了很多美好的回忆。",
        "Wǒmen zài zhèlǐ liúxià le hěn duō měihǎo de huíyì.",
        "Chúng tôi để lại nhiều kỷ niệm đẹp ở đây.",
      ],
    ],
  },
  {
    slug: "duome",
    name: "多么",
    tags: [q5("三")],
    structure: ["多么 + Adj / Động từ tâm lý + (啊 / 呀)！"],
    note: "Câu cảm thán, mức độ cao: biết bao, biết nhường nào.",
    ex: [
      [
        "这里的风景多么美啊！",
        "Zhèlǐ de fēngjǐng duōme měi a!",
        "Phong cảnh nơi đây đẹp biết bao!",
      ],
      [
        "你不知道我多么想家。",
        "Nǐ bù zhīdào wǒ duōme xiǎng jiā.",
        "Bạn không biết tôi nhớ nhà biết nhường nào.",
      ],
      [
        "能和你们在一起，我感到多么幸福！",
        "Néng hé nǐmen zài yìqǐ, wǒ gǎndào duōme xìngfú!",
        "Được ở cùng các bạn, tôi cảm thấy hạnh phúc biết bao!",
      ],
    ],
  },
  {
    slug: "yexu",
    name: "也许",
    tags: [q5("三")],
    structure: ["S + 也许 + V / Adj (+ 吧)", "也许 + câu"],
    note: "Phó từ phỏng đoán: có lẽ, biết đâu; gần với 可能, 说不定.",
    ex: [
      [
        "他今天也许不会来了。",
        "Tā jīntiān yěxǔ bú huì lái le.",
        "Hôm nay có lẽ anh ấy sẽ không đến nữa.",
      ],
      ["也许你说得对。", "Yěxǔ nǐ shuō de duì.", "Có lẽ bạn nói đúng."],
      [
        "明天也许会下雨，你带把伞吧。",
        "Míngtiān yěxǔ huì xià yǔ, nǐ dài bǎ sǎn ba.",
        "Ngày mai có thể mưa, bạn mang theo ô đi.",
      ],
    ],
  },
  {
    slug: "zongshi",
    name: "总是",
    tags: [q5("三")],
    structure: ["S + 总是 + V / Adj"],
    note: "Luôn luôn, lúc nào cũng (thói quen, không thay đổi).",
    ex: [
      [
        "他总是第一个到教室。",
        "Tā zǒngshì dì yī gè dào jiàoshì.",
        "Anh ấy luôn là người đầu tiên đến lớp.",
      ],
      [
        "妈妈总是担心我吃不好。",
        "Māma zǒngshì dānxīn wǒ chī bù hǎo.",
        "Mẹ luôn lo con ăn không ngon.",
      ],
      [
        "北京的春天总是刮大风。",
        "Běijīng de chūntiān zǒngshì guā dà fēng.",
        "Mùa xuân Bắc Kinh lúc nào cũng có gió lớn.",
      ],
    ],
  },
  {
    slug: "xiangwang",
    name: "向往",
    tags: [q5("三")],
    structure: ["S + 向往 + Danh từ / Cụm động từ"],
    note: "Khao khát, mong mỏi một cuộc sống / nơi chốn tốt đẹp.",
    ex: [
      [
        "我从小就向往大海。",
        "Wǒ cóngxiǎo jiù xiàngwǎng dàhǎi.",
        "Từ nhỏ tôi đã khao khát biển cả.",
      ],
      [
        "很多年轻人向往大城市的生活。",
        "Hěn duō niánqīngrén xiàngwǎng dàchéngshì de shēnghuó.",
        "Nhiều bạn trẻ hướng tới cuộc sống ở thành phố lớn.",
      ],
      [
        "他一直向往去中国留学。",
        "Tā yìzhí xiàngwǎng qù Zhōngguó liúxué.",
        "Anh ấy luôn mong ước được đi du học Trung Quốc.",
      ],
    ],
  },
  {
    slug: "chongman",
    name: "充满",
    tags: [q5("三")],
    structure: [
      "S + 充满 + (了) + Danh từ (希望 / 信心 / 活力 / 笑声…)",
      "Nơi chốn + 充满了 + …",
    ],
    ex: [
      [
        "教室里充满了笑声。",
        "Jiàoshì li chōngmǎn le xiàoshēng.",
        "Trong lớp học tràn ngập tiếng cười.",
      ],
      [
        "他对未来充满信心。",
        "Tā duì wèilái chōngmǎn xìnxīn.",
        "Anh ấy tràn đầy niềm tin vào tương lai.",
      ],
      [
        "这座城市充满了活力。",
        "Zhè zuò chéngshì chōngmǎn le huólì.",
        "Thành phố này tràn đầy sức sống.",
      ],
    ],
  },
  // 第四课
  {
    slug: "buguo",
    name: "不过",
    tags: [q5("四")],
    structure: ["…，不过 + …"],
    note: "Liên từ chuyển ý nhẹ (nhẹ hơn 但是), hay dùng khẩu ngữ để bổ sung điểm chưa hoàn hảo.",
    ex: [
      [
        "这个办法不错，不过有点儿麻烦。",
        "Zhège bànfǎ búcuò, búguò yǒudiǎnr máfan.",
        "Cách này không tồi, có điều hơi phiền.",
      ],
      [
        "我很想去，不过今天没有时间。",
        "Wǒ hěn xiǎng qù, búguò jīntiān méiyǒu shíjiān.",
        "Tôi rất muốn đi, nhưng hôm nay không có thời gian.",
      ],
      [
        "他的汉语说得很好，不过写得不太好。",
        "Tā de Hànyǔ shuō de hěn hǎo, búguò xiě de bú tài hǎo.",
        "Tiếng Trung anh ấy nói rất tốt, có điều viết chưa tốt lắm.",
      ],
    ],
  },
  {
    slug: "jianzhi",
    name: "简直",
    tags: [q5("四")],
    structure: ["S + 简直 + V / Adj (thường kèm 太…了 / …极了 / 像 / 是)"],
    note: "Phó từ nhấn mạnh, sắc thái cường điệu: quả thực, đơn giản là.",
    ex: [
      [
        "这里的夏天简直热极了。",
        "Zhèlǐ de xiàtiān jiǎnzhí rè jí le.",
        "Mùa hè ở đây nóng cực kỳ luôn.",
      ],
      [
        "他说汉语说得简直跟中国人一样。",
        "Tā shuō Hànyǔ shuō de jiǎnzhí gēn Zhōngguórén yíyàng.",
        "Anh ấy nói tiếng Trung chẳng khác gì người Trung Quốc.",
      ],
      [
        "这么便宜？简直不敢相信！",
        "Zhème piányi? Jiǎnzhí bù gǎn xiāngxìn!",
        "Rẻ vậy sao? Quả thực không dám tin!",
      ],
    ],
  },
  {
    slug: "cong-bu",
    name: "从 + 不",
    tags: [q5("四")],
    structure: [
      "S + 从不 + V: xưa nay không bao giờ (thói quen)",
      "S + 从没(有) + V + 过: từ trước đến nay chưa từng",
    ],
    ex: [
      [
        "他从不抽烟，也从不喝酒。",
        "Tā cóng bù chōuyān, yě cóng bù hējiǔ.",
        "Anh ấy xưa nay không hút thuốc, cũng không uống rượu.",
      ],
      ["我从不迟到。", "Wǒ cóng bù chídào.", "Tôi chưa bao giờ đi trễ."],
      [
        "我从没去过中国。",
        "Wǒ cóng méi qùguo Zhōngguó.",
        "Tôi chưa từng đến Trung Quốc.",
      ],
    ],
  },
  // 第五课
  {
    slug: "tiqi",
    name: "提起",
    tags: [q5("五")],
    structure: ["提起 + Danh từ / Người / Việc, S + …", "一提起 + …, 就 + …"],
    note: "Nhắc đến, nói về.",
    ex: [
      [
        "提起北京，我就想起那里的冬天。",
        "Tíqǐ Běijīng, wǒ jiù xiǎngqǐ nàlǐ de dōngtiān.",
        "Nhắc đến Bắc Kinh, tôi lại nhớ mùa đông ở đó.",
      ],
      [
        "他不愿意提起过去的事。",
        "Tā bú yuànyì tíqǐ guòqù de shì.",
        "Anh ấy không muốn nhắc lại chuyện cũ.",
      ],
      [
        "一提起考试，大家都很紧张。",
        "Yì tíqǐ kǎoshì, dàjiā dōu hěn jǐnzhāng.",
        "Hễ nhắc đến thi cử, mọi người đều căng thẳng.",
      ],
    ],
  },
  {
    slug: "qishi",
    name: "其实",
    tags: [q5("五")],
    structure: ["…，其实 + …"],
    note: "Thực ra, thật ra: nói rõ sự thật, thường trái với điều vừa nói / nghĩ.",
    ex: [
      [
        "他看起来很年轻，其实已经四十岁了。",
        "Tā kàn qǐlái hěn niánqīng, qíshí yǐjīng sìshí suì le.",
        "Trông anh ấy rất trẻ, thực ra đã bốn mươi tuổi rồi.",
      ],
      [
        "我以为汉字很难，其实学起来很有意思。",
        "Wǒ yǐwéi Hànzì hěn nán, qíshí xué qǐlái hěn yǒu yìsi.",
        "Tôi tưởng chữ Hán rất khó, thực ra học lên rất thú vị.",
      ],
      [
        "大家都说这件事很难，其实并不难。",
        "Dàjiā dōu shuō zhè jiàn shì hěn nán, qíshí bìng bù nán.",
        "Mọi người đều nói việc này khó, thực ra không hề khó.",
      ],
    ],
  },
  {
    slug: "shizai",
    name: "实在 (phó từ / tính từ)",
    tags: [q5("五")],
    structure: [
      "Phó từ: S + 实在 + Adj / V (thường 太…了, 不, 没办法)",
      "Tính từ: 实在 (shízai) = chân thật, thật thà",
    ],
    note: "Phó từ: thật sự, quả thực.",
    ex: [
      [
        "这道题实在太难了，我做不出来。",
        "Zhè dào tí shízài tài nán le, wǒ zuò bu chūlái.",
        "Bài này thật sự quá khó, tôi không làm ra được.",
      ],
      [
        "我实在没有办法了。",
        "Wǒ shízài méiyǒu bànfǎ le.",
        "Tôi thực sự hết cách rồi.",
      ],
      [
        "他这个人很实在，说话从来不骗人。",
        "Tā zhège rén hěn shízai, shuōhuà cónglái bú piàn rén.",
        "Anh ấy là người rất thật thà, nói chuyện chưa bao giờ lừa người.",
      ],
    ],
  },
  {
    slug: "yong-de-zhao",
    name: "用得着 / 用不着",
    tags: [q5("五")],
    structure: [
      "用得着 + V (thường trong câu hỏi / phản vấn)",
      "用不着 + V: không cần, khỏi phải",
    ],
    ex: [
      [
        "这点儿小事，用得着这么紧张吗？",
        "Zhè diǎnr xiǎo shì, yòng de zháo zhème jǐnzhāng ma?",
        "Chuyện nhỏ thế này, cần gì căng thẳng vậy?",
      ],
      [
        "我自己能做，用不着你帮忙。",
        "Wǒ zìjǐ néng zuò, yòng bu zháo nǐ bāngmáng.",
        "Tôi tự làm được, khỏi cần bạn giúp.",
      ],
      [
        "离得很近，用不着坐车。",
        "Lí de hěn jìn, yòng bu zháo zuò chē.",
        "Gần lắm, khỏi cần đi xe.",
      ],
    ],
  },
  {
    slug: "zhiyu",
    name: "至于",
    tags: [q5("五")],
    structure: [
      "…，至于 + Danh từ / Cụm, … (còn về…)",
      "S + 不至于 + V / Adj: không đến mức",
      "至于 + …吗？: có đáng… không?",
    ],
    ex: [
      [
        "我已经决定去了，至于他去不去，我不知道。",
        "Wǒ yǐjīng juédìng qù le, zhìyú tā qù bu qù, wǒ bù zhīdào.",
        "Tôi đã quyết định đi, còn anh ấy đi hay không thì tôi không biết.",
      ],
      [
        "这件事不难，不至于那么紧张。",
        "Zhè jiàn shì bù nán, bú zhìyú nàme jǐnzhāng.",
        "Việc này không khó, không đến mức phải căng thẳng thế.",
      ],
      [
        "他只是迟到了一会儿，至于生这么大的气吗？",
        "Tā zhǐshì chídào le yíhuìr, zhìyú shēng zhème dà de qì ma?",
        "Anh ấy chỉ đến muộn một lát, có đáng giận đến thế không?",
      ],
    ],
  },
  {
    slug: "meizhunr",
    name: "没准儿",
    tags: [q5("五")],
    structure: [
      "没准儿 + câu (biết đâu)",
      "S + V + 不 + V + 没准儿 (chưa chắc)",
    ],
    note: "Khẩu ngữ, nghĩa như 说不定 / 也许.",
    ex: [
      [
        "别着急，没准儿他已经到了。",
        "Bié zháojí, méizhǔnr tā yǐjīng dào le.",
        "Đừng vội, biết đâu anh ấy đã đến rồi.",
      ],
      [
        "天这么阴，没准儿一会儿就下雨。",
        "Tiān zhème yīn, méizhǔnr yíhuìr jiù xià yǔ.",
        "Trời âm u thế này, biết đâu lát nữa mưa.",
      ],
      [
        "他来不来还没准儿呢。",
        "Tā lái bu lái hái méizhǔnr ne.",
        "Anh ấy đến hay không còn chưa chắc.",
      ],
    ],
  },
  {
    slug: "bu-yiding",
    name: "不一定",
    tags: [q5("五")],
    structure: ["S + 不一定 + V / Adj"],
    note: "Chưa chắc, không nhất định. Khác 一定不 (nhất định không).",
    ex: [
      [
        "贵的东西不一定好。",
        "Guì de dōngxi bù yídìng hǎo.",
        "Đồ đắt chưa chắc đã tốt.",
      ],
      [
        "他不一定会来，你别等他了。",
        "Tā bù yídìng huì lái, nǐ bié děng tā le.",
        "Anh ấy chưa chắc sẽ đến, bạn đừng chờ nữa.",
      ],
      [
        "学得多不一定学得好。",
        "Xué de duō bù yídìng xué de hǎo.",
        "Học nhiều chưa chắc đã học tốt.",
      ],
    ],
  },
  {
    slug: "bu-jinjin",
    name: "不仅仅",
    tags: [q5("五")],
    structure: ["不仅仅 + (是) + A, 还 / 也 / 而且 + B"],
    note: "Không chỉ…; nhấn mạnh hơn 不仅.",
    ex: [
      [
        "学习不仅仅是为了考试。",
        "Xuéxí bù jǐnjǐn shì wèile kǎoshì.",
        "Học không chỉ là để thi.",
      ],
      [
        "他不仅仅会说汉语，还会说日语。",
        "Tā bù jǐnjǐn huì shuō Hànyǔ, hái huì shuō Rìyǔ.",
        "Anh ấy không chỉ biết nói tiếng Trung mà còn biết tiếng Nhật.",
      ],
      [
        "旅行不仅仅是看风景，也是认识新朋友。",
        "Lǚxíng bù jǐnjǐn shì kàn fēngjǐng, yě shì rènshi xīn péngyou.",
        "Du lịch không chỉ là ngắm cảnh mà còn là làm quen bạn mới.",
      ],
    ],
  },
  {
    slug: "zai-ye",
    name: "再也",
    tags: [q5("五")],
    structure: ["S + 再也 + 不 / 没(有) + V (+ 了)"],
    note: "Không bao giờ… nữa; luôn đi với phủ định.",
    ex: [
      [
        "我再也不吃这么多了。",
        "Wǒ zài yě bù chī zhème duō le.",
        "Tôi sẽ không bao giờ ăn nhiều thế nữa.",
      ],
      [
        "他走了以后，再也没有回来过。",
        "Tā zǒu le yǐhòu, zài yě méiyǒu huílái guo.",
        "Sau khi đi, anh ấy không bao giờ trở lại nữa.",
      ],
      [
        "这个地方我再也不想来了。",
        "Zhège dìfang wǒ zài yě bù xiǎng lái le.",
        "Nơi này tôi không muốn đến nữa.",
      ],
    ],
  },
  {
    slug: "zai-v",
    name: "再 + V",
    tags: [q5("五")],
    structure: [
      "再 + V: lặp lại trong tương lai",
      "先…, 再…: làm xong việc trước rồi mới làm việc sau",
    ],
    note: "So sánh với 又 (hành động đã lặp lại).",
    ex: [
      ["请再说一遍。", "Qǐng zài shuō yí biàn.", "Xin nói lại một lần nữa."],
      [
        "我吃完饭再给你打电话。",
        "Wǒ chīwán fàn zài gěi nǐ dǎ diànhuà.",
        "Ăn xong tôi sẽ gọi điện cho bạn.",
      ],
      [
        "明天我再来找你。",
        "Míngtiān wǒ zài lái zhǎo nǐ.",
        "Mai tôi lại đến tìm bạn.",
      ],
    ],
  },
  {
    slug: "you-adv",
    name: "又 (phó từ)",
    tags: [q5("五")],
    structure: [
      "S + 又 + V (+ 了): hành động đã lặp lại",
      "又 + 是 + …: lại là…",
    ],
    ex: [
      [
        "他昨天迟到了，今天又迟到了。",
        "Tā zuótiān chídào le, jīntiān yòu chídào le.",
        "Hôm qua anh ấy đến muộn, hôm nay lại đến muộn.",
      ],
      ["外面又下雨了。", "Wàimiàn yòu xià yǔ le.", "Bên ngoài lại mưa rồi."],
      [
        "又是星期一了，时间过得真快。",
        "Yòu shì xīngqīyī le, shíjiān guò de zhēn kuài.",
        "Lại là thứ Hai rồi, thời gian trôi nhanh thật.",
      ],
    ],
  },
  // 第六课
  {
    slug: "ban-bu",
    name: "半…不…",
    tags: [q5("六")],
    structure: ["半 + 天 / 个小时 / 晌… + 不 / 没 + V"],
    note: "Chưa chắc chắn 100% về cách dùng trong sách — nên đối chiếu lại với phần ngữ pháp bài 6 (q5) rồi chỉnh. Ở đây dùng nghĩa: mãi / hồi lâu mà vẫn không… (như 半天不说话).",
    ex: [
      [
        "他半天不说话，不知道在想什么。",
        "Tā bàntiān bù shuōhuà, bù zhīdào zài xiǎng shénme.",
        "Anh ấy mãi không nói gì, không biết đang nghĩ gì.",
      ],
      [
        "我等了半天，他还是没来。",
        "Wǒ děngle bàntiān, tā háishi méi lái.",
        "Tôi đợi hồi lâu mà anh ấy vẫn chưa đến.",
      ],
      [
        "这个字我想了半天也没想起来。",
        "Zhège zì wǒ xiǎngle bàntiān yě méi xiǎng qǐlái.",
        "Chữ này tôi nghĩ hồi lâu cũng không nhớ ra.",
      ],
    ],
  },
  {
    slug: "buliao",
    name: "不料",
    tags: [q5("六")],
    structure: ["…，不料 + kết quả ngoài dự đoán"],
    note: "Không ngờ, ai ngờ; đặt ở đầu vế sau.",
    ex: [
      [
        "我以为他会来，不料他临时有事去不了。",
        "Wǒ yǐwéi tā huì lái, búliào tā línshí yǒu shì qù bu liǎo.",
        "Tôi tưởng anh ấy sẽ đến, không ngờ anh ấy có việc đột xuất không đi được.",
      ],
      [
        "早上还是晴天，不料中午下起了大雨。",
        "Zǎoshang hái shì qíngtiān, búliào zhōngwǔ xià qǐ le dàyǔ.",
        "Buổi sáng còn nắng, không ngờ trưa lại mưa to.",
      ],
      [
        "我本来想早点儿睡，不料朋友打来了电话。",
        "Wǒ běnlái xiǎng zǎodiǎnr shuì, búliào péngyou dǎlái le diànhuà.",
        "Tôi định đi ngủ sớm, ai ngờ bạn gọi điện đến.",
      ],
    ],
  },
  {
    slug: "jingran",
    name: "竟然",
    tags: [q5("六")],
    structure: ["S + 竟然 + V / Adj", "竟然 + câu"],
    note: "Bất ngờ: lại, thế mà lại. Khác 果然 (đúng như dự đoán).",
    ex: [
      [
        "他竟然忘了自己的生日。",
        "Tā jìngrán wàng le zìjǐ de shēngrì.",
        "Anh ấy mà lại quên cả sinh nhật của mình.",
      ],
      [
        "这么难的题，他竟然一分钟就做完了。",
        "Zhème nán de tí, tā jìngrán yì fēnzhōng jiù zuòwán le.",
        "Bài khó vậy mà anh ấy làm xong chỉ trong một phút.",
      ],
      [
        "我竟然在这儿遇到了小学同学。",
        "Wǒ jìngrán zài zhèr yùdào le xiǎoxué tóngxué.",
        "Tôi lại gặp bạn học tiểu học ở đây, thật không ngờ.",
      ],
    ],
  },
  {
    slug: "zhishi",
    name: "只是",
    tags: [q5("六")],
    structure: ["…，只是 + … (chỉ có điều)", "S + 只是 + V / Danh từ (chỉ là)"],
    note: "Gần với 就是, 不过. Đừng nhầm với 只要 / 只有.",
    ex: [
      [
        "他人很好，只是话太少。",
        "Tā rén hěn hǎo, zhǐshì huà tài shǎo.",
        "Anh ấy rất tốt, chỉ là ít nói quá.",
      ],
      [
        "房间很干净，只是有点儿小。",
        "Fángjiān hěn gānjìng, zhǐshì yǒudiǎnr xiǎo.",
        "Phòng rất sạch, chỉ hơi nhỏ.",
      ],
      [
        "我只是随便问问，没有别的意思。",
        "Wǒ zhǐshì suíbiàn wènwen, méiyǒu bié de yìsi.",
        "Tôi chỉ hỏi vu vơ thôi, không có ý gì khác.",
      ],
    ],
  },
  {
    slug: "bing-bu",
    name: "并不 / 并没有",
    tags: [q5("六")],
    structure: ["S + 并 + 不 / 没(有) + V / Adj"],
    note: "并 chỉ đứng trước phủ định để nhấn mạnh, thường dùng phản bác hiểu lầm: không hề, vốn không.",
    ex: [
      [
        "这个问题并不难。",
        "Zhège wèntí bìng bù nán.",
        "Vấn đề này không hề khó.",
      ],
      [
        "他并不知道这件事。",
        "Tā bìng bù zhīdào zhè jiàn shì.",
        "Anh ấy hoàn toàn không biết việc này.",
      ],
      [
        "我并没有生气，你别误会。",
        "Wǒ bìng méiyǒu shēngqì, nǐ bié wùhuì.",
        "Tôi không hề giận, bạn đừng hiểu lầm.",
      ],
    ],
  },
  // 第七课
  {
    slug: "genben",
    name: "根本 (phó từ)",
    tags: [q5("七")],
    structure: ["S + 根本 + 不 / 没(有) + V"],
    note: "Hoàn toàn (không), căn bản (không); luôn đi với phủ định.",
    ex: [
      [
        "我根本不认识他。",
        "Wǒ gēnběn bú rènshi tā.",
        "Tôi hoàn toàn không quen anh ấy.",
      ],
      [
        "他说的话我根本听不懂。",
        "Tā shuō de huà wǒ gēnběn tīng bu dǒng.",
        "Lời anh ấy nói tôi hoàn toàn nghe không hiểu.",
      ],
      [
        "这件事我根本没听说过。",
        "Zhè jiàn shì wǒ gēnběn méi tīngshuō guo.",
        "Chuyện này tôi hoàn toàn chưa nghe nói bao giờ.",
      ],
    ],
  },
  {
    slug: "weile",
    name: "为了",
    tags: [q5("七")],
    structure: ["为了 + Mục đích, S + V…", "S + 为了 + Mục đích + V…"],
    note: "Giới từ chỉ mục đích (để, vì). Khác 因为 (nguyên nhân).",
    ex: [
      [
        "为了学好汉语，他每天听半个小时录音。",
        "Wèile xuéhǎo Hànyǔ, tā měitiān tīng bàn gè xiǎoshí lùyīn.",
        "Để học giỏi tiếng Trung, mỗi ngày anh ấy nghe băng nửa tiếng.",
      ],
      [
        "为了健康，我们应该多运动。",
        "Wèile jiànkāng, wǒmen yīnggāi duō yùndòng.",
        "Vì sức khỏe, chúng ta nên vận động nhiều.",
      ],
      [
        "他为了给妈妈买礼物，打了两个月的工。",
        "Tā wèile gěi māma mǎi lǐwù, dǎ le liǎng gè yuè de gōng.",
        "Để mua quà cho mẹ, anh ấy đã làm thêm hai tháng.",
      ],
    ],
  },
  {
    slug: "qizhong",
    name: "其中",
    tags: [q5("七")],
    structure: ["Tổng thể, 其中 + phần trong đó"],
    note: "Trong đó; đứng sau câu nêu tổng thể.",
    ex: [
      [
        "我们班有二十个学生，其中十个是女生。",
        "Wǒmen bān yǒu èrshí gè xuésheng, qízhōng shí gè shì nǚshēng.",
        "Lớp chúng tôi có 20 học sinh, trong đó 10 em là nữ.",
      ],
      [
        "我去过很多国家，其中我最喜欢日本。",
        "Wǒ qùguo hěn duō guójiā, qízhōng wǒ zuì xǐhuan Rìběn.",
        "Tôi đã đi nhiều nước, trong đó tôi thích Nhật Bản nhất.",
      ],
      [
        "书架上有很多书，其中一本是中文小说。",
        "Shūjià shang yǒu hěn duō shū, qízhōng yì běn shì Zhōngwén xiǎoshuō.",
        "Trên giá có nhiều sách, trong đó một quyển là tiểu thuyết tiếng Trung.",
      ],
    ],
  },
  {
    slug: "yiqi-tongshi",
    name: "一齐",
    tags: [q5("七")],
    structure: ["S (nhiều người) + 一齐 + V"],
    note: "Cùng lúc, đồng thời. Khác 一起 (cùng nhau, nhấn mạnh làm chung).",
    ex: [
      [
        "听到老师进来，同学们一齐站了起来。",
        "Tīngdào lǎoshī jìnlái, tóngxuémen yìqí zhàn le qǐlái.",
        "Nghe thầy bước vào, các bạn cùng đứng dậy.",
      ],
      ["大家一齐鼓掌。", "Dàjiā yìqí gǔzhǎng.", "Mọi người cùng vỗ tay."],
      [
        "孩子们一齐喊：“新年快乐！”",
        "Háizimen yìqí hǎn: “Xīnnián kuàilè!”",
        "Bọn trẻ cùng hô: “Chúc mừng năm mới!”",
      ],
    ],
  },
  {
    slug: "yuanlai",
    name: "原来",
    tags: [q5("七")],
    structure: [
      "原来 + (的) + …: vốn dĩ, trước đây",
      "原来 + câu: hóa ra (vừa phát hiện sự thật)",
    ],
    ex: [
      [
        "我原来住在河内，后来搬到了胡志明市。",
        "Wǒ yuánlái zhù zài Hénèi, hòulái bān dào le Húzhìmíng Shì.",
        "Trước đây tôi sống ở Hà Nội, sau đó chuyển vào TP. Hồ Chí Minh.",
      ],
      [
        "原来是你！我还以为是别人呢。",
        "Yuánlái shì nǐ! Wǒ hái yǐwéi shì biéren ne.",
        "Hóa ra là bạn! Tôi còn tưởng là người khác.",
      ],
      [
        "我原来的想法和现在不一样。",
        "Wǒ yuánlái de xiǎngfǎ hé xiànzài bù yíyàng.",
        "Suy nghĩ trước đây của tôi khác bây giờ.",
      ],
    ],
  },

  /* ───────────── Bổ sung ───────────── */
  {
    slug: "yibian-yibian",
    name: "一边…一边…",
    tags: [BS],
    structure: ["S + 一边 + V1, 一边 + V2"],
    note: "Hai động tác diễn ra đồng thời, cùng một chủ thể; có thể rút gọn 边…边….",
    ex: [
      [
        "他一边吃饭，一边看电视。",
        "Tā yìbiān chīfàn, yìbiān kàn diànshì.",
        "Anh ấy vừa ăn cơm vừa xem tivi.",
      ],
      [
        "我们一边走，一边聊天儿。",
        "Wǒmen yìbiān zǒu, yìbiān liáotiānr.",
        "Chúng tôi vừa đi vừa trò chuyện.",
      ],
      [
        "她一边听音乐，一边做作业。",
        "Tā yìbiān tīng yīnyuè, yìbiān zuò zuòyè.",
        "Cô ấy vừa nghe nhạc vừa làm bài tập.",
      ],
    ],
  },
  {
    slug: "you-you",
    name: "又…又…",
    tags: [BS],
    structure: ["S + 又 + Adj1 / V1 + 又 + Adj2 / V2"],
    note: "Hai tính chất / trạng thái cùng tồn tại; hai vế thường cùng loại (cùng tốt hoặc cùng xấu).",
    ex: [
      [
        "这家饭馆儿的菜又好吃又便宜。",
        "Zhè jiā fànguǎnr de cài yòu hǎochī yòu piányi.",
        "Món ở quán này vừa ngon vừa rẻ.",
      ],
      [
        "她又聪明又努力。",
        "Tā yòu cōngming yòu nǔlì.",
        "Cô ấy vừa thông minh vừa chăm chỉ.",
      ],
      [
        "他又累又饿，一回家就睡了。",
        "Tā yòu lèi yòu è, yì huíjiā jiù shuì le.",
        "Anh ấy vừa mệt vừa đói, về đến nhà là ngủ ngay.",
      ],
    ],
  },
  {
    slug: "ji-you",
    name: "既…又…",
    tags: [BS],
    structure: ["S + 既 + A, 又 + B"],
    note: "Trang trọng hơn 又…又…; A và B cùng loại.",
    ex: [
      [
        "这个工作既轻松又有意思。",
        "Zhège gōngzuò jì qīngsōng yòu yǒu yìsi.",
        "Công việc này vừa nhẹ nhàng vừa thú vị.",
      ],
      [
        "他既会唱歌，又会跳舞。",
        "Tā jì huì chànggē, yòu huì tiàowǔ.",
        "Anh ấy vừa biết hát vừa biết nhảy.",
      ],
      [
        "这本书既实用又便宜。",
        "Zhè běn shū jì shíyòng yòu piányi.",
        "Quyển sách này vừa thiết thực vừa rẻ.",
      ],
    ],
  },
  {
    slug: "jiran-jiu",
    name: "既然…就 / 也…",
    tags: [BS],
    structure: ["既然 + sự thật đã biết, (S) + 就 / 也 + kết luận / đề nghị"],
    note: "Đã… thì…; vế sau thường là đề nghị, kết luận hoặc câu hỏi.",
    ex: [
      [
        "既然你不舒服，就早点儿回家休息吧。",
        "Jìrán nǐ bù shūfu, jiù zǎodiǎnr huí jiā xiūxi ba.",
        "Đã không khỏe thì về nhà nghỉ sớm đi.",
      ],
      [
        "既然已经来了，我们就好好儿玩玩吧。",
        "Jìrán yǐjīng lái le, wǒmen jiù hǎohāor wánwan ba.",
        "Đã đến rồi thì chúng ta chơi cho vui đi.",
      ],
      [
        "既然你不想去，我也不去了。",
        "Jìrán nǐ bù xiǎng qù, wǒ yě bú qù le.",
        "Bạn đã không muốn đi thì tôi cũng không đi nữa.",
      ],
    ],
  },
  {
    slug: "yi-jiu",
    name: "一…就…",
    tags: [BS],
    structure: [
      "一 + V1, 就 + V2: vừa… là… (nối tiếp nhanh)",
      "一 + V / Adj, 就 + …: hễ… thì… (điều kiện – kết quả)",
    ],
    ex: [
      [
        "他一下课就去打篮球。",
        "Tā yí xiàkè jiù qù dǎ lánqiú.",
        "Vừa tan học là anh ấy đi chơi bóng rổ.",
      ],
      [
        "我一看就明白了。",
        "Wǒ yí kàn jiù míngbai le.",
        "Tôi vừa nhìn là hiểu ngay.",
      ],
      [
        "他一紧张就说不出话来。",
        "Tā yì jǐnzhāng jiù shuō bu chū huà lái.",
        "Hễ căng thẳng là anh ấy nói không ra lời.",
      ],
    ],
  },
  {
    slug: "xian-zai-ranhou-zuihou",
    name: "先…再…然后…最后…",
    tags: [BS],
    structure: ["先 + V1, 再 + V2, 然后 + V3, 最后 + V4"],
    note: "Diễn đạt trình tự các bước.",
    ex: [
      [
        "我先洗手，再吃饭，然后写作业，最后睡觉。",
        "Wǒ xiān xǐshǒu, zài chīfàn, ránhòu xiě zuòyè, zuìhòu shuìjiào.",
        "Tôi rửa tay trước, rồi ăn cơm, sau đó làm bài tập, cuối cùng đi ngủ.",
      ],
      [
        "做饭时，先把菜洗干净，再切好，然后放进锅里，最后加盐。",
        "Zuòfàn shí, xiān bǎ cài xǐ gānjìng, zài qiēhǎo, ránhòu fàng jìn guō li, zuìhòu jiā yán.",
        "Khi nấu ăn, rửa sạch rau trước, rồi thái, sau đó cho vào nồi, cuối cùng thêm muối.",
      ],
      [
        "你先想想，再回答。",
        "Nǐ xiān xiǎngxiang, zài huídá.",
        "Bạn nghĩ đã rồi hãy trả lời.",
      ],
    ],
  },
  {
    slug: "zhiyao-jiu",
    name: "只要…就…",
    tags: [BS],
    structure: ["只要 + điều kiện đủ, S + 就 + kết quả"],
    note: "Chỉ cần… là…",
    ex: [
      [
        "只要你努力，就一定能成功。",
        "Zhǐyào nǐ nǔlì, jiù yídìng néng chénggōng.",
        "Chỉ cần bạn nỗ lực thì nhất định sẽ thành công.",
      ],
      [
        "只要有时间，我就去看你。",
        "Zhǐyào yǒu shíjiān, wǒ jiù qù kàn nǐ.",
        "Chỉ cần có thời gian là tôi đến thăm bạn.",
      ],
      [
        "只要多听多说，汉语就会越来越好。",
        "Zhǐyào duō tīng duō shuō, Hànyǔ jiù huì yuè lái yuè hǎo.",
        "Chỉ cần nghe nhiều nói nhiều, tiếng Trung sẽ ngày càng tốt.",
      ],
    ],
  },
  {
    slug: "zhiyou-cai",
    name: "只有…才…",
    tags: [BS],
    structure: ["只有 + điều kiện duy nhất, S + 才 + kết quả"],
    note: "Chỉ có… mới… (điều kiện cần). So sánh với 只要…就….",
    ex: [
      [
        "只有多练习，才能说好汉语。",
        "Zhǐyǒu duō liànxí, cái néng shuōhǎo Hànyǔ.",
        "Chỉ có luyện tập nhiều mới nói tốt tiếng Trung.",
      ],
      [
        "只有你亲自去，他才会同意。",
        "Zhǐyǒu nǐ qīnzì qù, tā cái huì tóngyì.",
        "Chỉ có bạn đích thân đi, anh ấy mới đồng ý.",
      ],
      [
        "只有坚持下去，才能看到成果。",
        "Zhǐyǒu jiānchí xiàqù, cái néng kàndào chéngguǒ.",
        "Chỉ có kiên trì tiếp tục mới thấy được thành quả.",
      ],
    ],
  },
  {
    slug: "yaoshi-jiu",
    name: "要是…就…",
    tags: [BS],
    structure: ["要是 + giả thiết, (S) + 就 + kết quả", "要是…的话, 就…"],
    note: "Khẩu ngữ: nếu… thì…",
    ex: [
      [
        "要是明天下雨，我们就不去爬山了。",
        "Yàoshi míngtiān xià yǔ, wǒmen jiù bú qù pá shān le.",
        "Nếu mai mưa thì chúng ta không đi leo núi nữa.",
      ],
      [
        "要是你有问题，就来问我。",
        "Yàoshi nǐ yǒu wèntí, jiù lái wèn wǒ.",
        "Nếu bạn có vấn đề thì cứ đến hỏi tôi.",
      ],
      [
        "你要是累了的话，就休息一会儿吧。",
        "Nǐ yàoshi lèi le dehuà, jiù xiūxi yíhuìr ba.",
        "Nếu bạn mệt thì nghỉ một lát đi.",
      ],
    ],
  },
  {
    slug: "ruguo-jiu",
    name: "如果…就…",
    tags: [BS],
    structure: ["如果 + giả thiết, (S) + 就 + kết quả"],
    note: "Trang trọng hơn 要是; dùng được cả văn nói và văn viết.",
    ex: [
      [
        "如果你想学好汉语，就要多说多练。",
        "Rúguǒ nǐ xiǎng xuéhǎo Hànyǔ, jiù yào duō shuō duō liàn.",
        "Nếu bạn muốn học giỏi tiếng Trung thì phải nói và luyện nhiều.",
      ],
      [
        "如果我有一百万，就环游世界。",
        "Rúguǒ wǒ yǒu yì bǎi wàn, jiù huányóu shìjiè.",
        "Nếu tôi có một triệu thì sẽ đi vòng quanh thế giới.",
      ],
      [
        "如果明天天气好，我们就去公园。",
        "Rúguǒ míngtiān tiānqì hǎo, wǒmen jiù qù gōngyuán.",
        "Nếu mai thời tiết tốt, chúng ta sẽ đi công viên.",
      ],
    ],
  },
  {
    slug: "suiran-danshi",
    name: "虽然…但是…",
    tags: [BS],
    structure: ["虽然 + A, 但是 / 可是 / 不过 + B"],
    note: "Tuy… nhưng…; vế sau thường phải có 但是 / 可是 / 还是.",
    ex: [
      [
        "虽然汉语很难，但是我很喜欢学。",
        "Suīrán Hànyǔ hěn nán, dànshì wǒ hěn xǐhuan xué.",
        "Tuy tiếng Trung khó nhưng tôi rất thích học.",
      ],
      [
        "虽然天气不好，他还是去跑步了。",
        "Suīrán tiānqì bù hǎo, tā háishi qù pǎobù le.",
        "Tuy thời tiết không tốt, anh ấy vẫn đi chạy bộ.",
      ],
      [
        "虽然我们刚认识，但是已经成了好朋友。",
        "Suīrán wǒmen gāng rènshi, dànshì yǐjīng chéng le hǎo péngyou.",
        "Tuy mới quen nhưng chúng tôi đã thành bạn tốt.",
      ],
    ],
  },
  {
    slug: "budan-erqie",
    name: "不但…而且…",
    tags: [BS],
    structure: [
      "S + 不但 + A, 而且 + (还 / 也) + B",
      "不但 + S1 + A, 而且 + S2 + 也 + B (khác chủ ngữ)",
    ],
    note: "Không những… mà còn…",
    ex: [
      [
        "他不但会说汉语，而且说得很流利。",
        "Tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn liúlì.",
        "Anh ấy không những biết nói tiếng Trung mà còn nói rất lưu loát.",
      ],
      [
        "不但我喜欢这里，而且我的家人也喜欢这里。",
        "Búdàn wǒ xǐhuan zhèlǐ, érqiě wǒ de jiārén yě xǐhuan zhèlǐ.",
        "Không chỉ tôi thích nơi này, mà người nhà tôi cũng thích.",
      ],
      [
        "这个地方不但风景美，而且东西也很便宜。",
        "Zhège dìfang búdàn fēngjǐng měi, érqiě dōngxi yě hěn piányi.",
        "Nơi này không những phong cảnh đẹp mà đồ cũng rất rẻ.",
      ],
    ],
  },
  {
    slug: "buguan-ye-dou",
    name: "不管…也 / 都…",
    tags: [BS],
    structure: [
      "不管 + nghi vấn từ / 正反 / A 还是 B / 多+Adj, S + 也 / 都 + …",
    ],
    note: "Dù… thì cũng…; vế đầu phải có thành phần không xác định.",
    ex: [
      // ["不管天气好不好，我都去跑步。", "Bùguǎn tiānqì hǎo bu hǎo, wǒ dōu qù pǎobù.", "Dù thời tiết tốt hay không, tôi cũng đi chạy bộ."],
      [
        "不管多忙，他每天都要锻炼一小时。",
        "Bùguǎn duō máng, tā měitiān dōu yào duànliàn yì xiǎoshí.",
        "Dù bận đến đâu, mỗi ngày anh ấy cũng tập một tiếng.",
      ],
      [
        "不管你怎么说，我也不会改变主意。",
        "Bùguǎn nǐ zěnme shuō, wǒ yě bú huì gǎibiàn zhǔyi.",
        "Dù bạn nói thế nào, tôi cũng không đổi ý.",
      ],
    ],
  },
];
