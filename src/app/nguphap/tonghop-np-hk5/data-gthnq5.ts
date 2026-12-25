import type { GrammarPoint } from "./grammar-types";

// Tổng hợp Ngữ pháp HK5 — phần GTHNq5 (mỗi điểm đúng 1 ví dụ lấy từ thư mục gthnq5)
// Ưu tiên word-usage.ts (Bài 1, 2, 3, 5) và word-usage-btdicht4.ts; các mục chưa có trong word-usage lấy từ vocab / kewen / exercises-quiz của gthnq5.
export const DATA_GTHNQ5: GrammarPoint[] = [
  {
    slug: "zhongyu",
    name: "终于",
    tags: ["GTHNq5 - 第一课"],
    structure: ["S + 终于 + V / Adj (+ 了)"],
    note: "Cuối cùng (sau một thời gian dài / chờ đợi, thường theo hướng mong muốn).",
    ex: [
      {
        zh: "经过努力，他{{终于}}考上了大学。",
        py: "Jīngguò nǔlì, tā zhōngyú kǎoshàng le dàxué.",
        vi: "Qua nỗ lực, cuối cùng anh ấy đã đỗ đại học.",
        source: "L1 · word-usage · zy2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "yiqie",
    name: "一切",
    tags: ["GTHNq5 - 第一课"],
    structure: ["一切 + (的) + Danh từ", "一切 + 都 + V"],
    note: "Đại từ: tất cả, mọi thứ; có thể làm định ngữ (không cần lượng từ) hoặc chủ / tân ngữ.",
    ex: [
      {
        zh: "刚来时是有很多地方不习惯，但是现在{{一切}}都习惯了。",
        py: "Gāng lái shí shì yǒu hěn duō dìfang bù xíguàn, dànshì xiànzài yíqiè dōu xíguàn le.",
        vi: "Lúc mới đến quả có nhiều chỗ không quen, nhưng giờ mọi thứ đều quen rồi.",
        source: "L1 · word-usage · yq2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "guoran",
    name: "果然",
    tags: ["GTHNq5 - 第一课"],
    structure: ["S + 果然 + V / Adj"],
    note: "Quả nhiên, đúng như dự đoán. Trái với 竟然 (không ngờ).",
    ex: [
      {
        zh: "听朋友说那个饭店的菜又好吃又便宜，我去吃了一次，{{果然}}不错。",
        py: "Tīng péngyou shuō nàge fàndiàn de cài yòu hǎochī yòu piányi, wǒ qù chī le yí cì, guǒrán búcuò.",
        vi: "Nghe bạn nói món ở nhà hàng đó vừa ngon vừa rẻ, tôi đi ăn một lần, quả nhiên không tệ.",
        source: "L1 · word-usage · gr2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "zhihao",
    name: "只好",
    tags: ["GTHNq5 - 第一课", "GTHNq5 - 第六课"],
    structure: ["S + 只好 + V"],
    note: "Đành phải (không còn lựa chọn khác). Đừng nhầm với 只是 / 只要.",
    ex: [
      {
        zh: "半路上忽然下起了雨，我没带雨伞，{{只好}}淋着雨往回跑。",
        py: "Bànlù shang hūrán xià qǐ le yǔ, wǒ méi dài yǔsǎn, zhǐhǎo lín zhe yǔ wǎng huí pǎo.",
        vi: "Giữa đường bỗng đổ mưa, tôi không mang ô, đành dầm mưa chạy về.",
        source: "L1 · word-usage · zh2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "duiyu",
    name: "对于",
    tags: ["GTHNq5 - 第一课"],
    structure: ["对于 + Danh từ / Cụm, S + …", "S + 对于 + Danh từ + Vị ngữ"],
    note: "Giới từ: đối với, về (nêu đối tượng / chủ đề của nhận định).",
    ex: [
      {
        zh: "{{对于}}这个问题，大家都很感兴趣。",
        py: "Duìyú zhège wèntí, dàjiā dōu hěn gǎn xìngqù.",
        vi: "Về vấn đề này, mọi người đều rất quan tâm.",
        source: "L1 · word-usage · dy2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "duoban",
    name: "多半",
    tags: ["GTHNq5 - 第一课"],
    structure: ["S + 多半 + V / 是 + …", "Danh từ + 多半 + 是 + …"],
    note: "Phó từ: phần lớn; có lẽ (khả năng cao).",
    ex: [
      {
        zh: "我是独生女，如果把这件事告诉父母，他们{{多半}}不会同意。",
        py: "Wǒ shì dúshēngnǚ, rúguǒ bǎ zhè jiàn shì gàosu fùmǔ, tāmen duōbàn bú huì tóngyì.",
        vi: "Tôi là con gái một, nếu nói chuyện này với bố mẹ, phần nhiều họ sẽ không đồng ý.",
        source: "L1 · word-usage · rg1",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "yixiazi",
    name: "一下子",
    tags: ["GTHNq5 - 第一课"],
    structure: ["S + 一下子 + V / Adj (+ 了)"],
    note: "Trong chốc lát, bỗng nhiên; với phủ định: nhất thời chưa thể…",
    ex: [
      {
        zh: "几年不见，他{{一下子}}长这么高了。",
        py: "Jǐ nián bú jiàn, tā yíxiàzi zhǎng zhème gāo le.",
        vi: "Mấy năm không gặp, anh ấy bỗng chốc cao thế này rồi.",
        source: "L1 · word-usage · yx1",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "biaoshi",
    name: "表示",
    tags: ["GTHNq5 - 第二课"],
    structure: [
      "S + 表示 + 感谢 / 欢迎 / 同意 / 关心…",
      "S + 对 + O + 表示 + …",
    ],
    note: "Động từ: bày tỏ, tỏ ý; cũng có nghĩa “cho thấy, biểu thị”.",
    ex: [
      {
        zh: "我送给老师一张照片，向老师{{表示}}感谢。",
        py: "Wǒ sòng gěi lǎoshī yì zhāng zhàopiàn, xiàng lǎoshī biǎoshì gǎnxiè.",
        vi: "Tôi tặng thầy một tấm ảnh để bày tỏ lòng cảm ơn với thầy.",
        source: "L2 · word-usage · bs2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "fenbie",
    name: "分别",
    tags: ["GTHNq5 - 第二课"],
    structure: [
      "S + 分别 + V (phó từ: lần lượt, riêng từng)",
      "S + 分别 + 了 (động từ: chia tay)",
    ],
    ex: [
      {
        zh: "对不同情况，应该{{分别}}对待。",
        py: "Duì bù tóng qíngkuàng, yīnggāi fēnbié duìdài.",
        vi: "Đối với các tình huống khác nhau, nên xử lý riêng từng trường hợp.",
        source: "L2 · word-usage · fb1",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "shiying",
    name: "适应",
    tags: ["GTHNq5 - 第二课"],
    structure: [
      "S + 适应 + 环境 / 天气 / 生活 / 工作",
      "S + 适应得了 / 适应不了",
    ],
    note: "Thích ứng, quen với.",
    ex: [
      {
        zh: "他很快就{{适应}}了这里的生活。",
        py: "Tā hěn kuài jiù shìyìng le zhèlǐ de shēnghuó.",
        vi: "Anh ấy rất nhanh đã thích nghi với cuộc sống ở đây.",
        source: "L2 · vocab · 适应",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "jiushi",
    name: "就是",
    tags: ["GTHNq5 - 第二课"],
    structure: [
      "A + 就是 + B: A chính là B",
      "…，就是 + Adj / câu: chỉ có điều, chỉ là (nêu điểm chưa hoàn hảo)",
    ],
    ex: [
      {
        zh: "可是现在，我{{就是}}想学汉语，想到中国——这个古老而年轻的国家去看看。",
        py: "Kěshì xiànzài, wǒ jiù shì xiǎng xué Hànyǔ, xiǎngdào Zhōngguó——zhège gǔlǎo ér niánqīng de guójiā qù kànkan.",
        vi: "Nhưng bây giờ, tôi chỉ muốn học tiếng Trung, muốn đến Trung Quốc, đất nước vừa cổ xưa vừa trẻ trung này, để xem.",
        source: "L1 · word-usage · er1",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "shang",
    name: "Bổ ngữ kết quả / xu hướng: V + 上",
    tags: ["GTHNq5 - 第三课"],
    structure: [
      "V + 上: tiếp xúc, gắn vào, đóng lại (穿上, 关上, 写上)",
      "V + 上: đạt được mục đích (考上)",
      "V + 上: bắt đầu một trạng thái (爱上)",
    ],
    ex: [
      {
        zh: "刚来时不习惯，一年后她已经{{爱上}}了这个地方，不愿意离开了。",
        py: "Gāng lái shí bù xíguàn, yì nián hòu tā yǐjīng àishàng le zhège dìfang, bú yuànyì líkāi le.",
        vi: "Lúc mới đến chưa quen, một năm sau cô ấy đã yêu nơi này, không muốn rời đi nữa.",
        source: "L3 · word-usage · su2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "xia",
    name: "Bổ ngữ kết quả / xu hướng: V + 下",
    tags: ["GTHNq5 - 第三课"],
    structure: [
      "V + 下: hướng xuống (坐下)",
      "V + 下: cố định, để lại (写下, 留下)",
      "V + 得 / 不 + 下: chứa được / không chứa được",
    ],
    ex: [
      {
        zh: "她一进屋就{{脱下}}皮鞋，换上拖鞋。",
        py: "Tā yí jìn wū jiù tuōxià píxié, huànshàng tuōxié.",
        vi: "Cô ấy vừa vào nhà là cởi giày da ra, thay dép lê.",
        source: "L3 · word-usage · xia2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "duome",
    name: "多么",
    tags: ["GTHNq5 - 第三课"],
    structure: ["多么 + Adj / Động từ tâm lý + (啊 / 呀)！"],
    note: "Câu cảm thán, mức độ cao: biết bao, biết nhường nào.",
    ex: [
      {
        zh: "你去了就会知道，那里的风景有{{多么}}美。",
        py: "Nǐ qù le jiù huì zhīdào, nàlǐ de fēngjǐng yǒu duōme měi.",
        vi: "Bạn đến đó sẽ biết, phong cảnh ở đó đẹp biết bao.",
        source: "L3 · word-usage · dm2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "yexu",
    name: "也许",
    tags: ["GTHNq5 - 第三课"],
    structure: ["S + 也许 + V / Adj (+ 吧)", "也许 + câu"],
    note: "Phó từ phỏng đoán: có lẽ, biết đâu; gần với 可能, 说不定.",
    ex: [
      {
        zh: "别着急，再好好儿找找，{{也许}}能找到。",
        py: "Bié zháojí, zài hǎohāor zhǎozhao, yěxǔ néng zhǎodào.",
        vi: "Đừng vội, tìm kỹ thêm lần nữa, có lẽ sẽ tìm thấy.",
        source: "L3 · word-usage · yx2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "zongshi",
    name: "总是",
    tags: ["GTHNq5 - 第三课"],
    structure: ["S + 总是 + V / Adj"],
    note: "Luôn luôn, lúc nào cũng (thói quen, không thay đổi).",
    ex: [
      {
        zh: "善良的人{{总是}}愿意帮助别人。",
        py: "Shànliáng de rén zǒngshì yuànyì bāngzhù biérén.",
        vi: "Người lương thiện luôn sẵn lòng giúp đỡ người khác.",
        source: "L3 · vocab · 善良",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "xiangwang",
    name: "向往",
    tags: ["GTHNq5 - 第三课"],
    structure: ["S + 向往 + Danh từ / Cụm động từ"],
    note: "Khao khát, mong mỏi một cuộc sống / nơi chốn tốt đẹp.",
    ex: [
      {
        zh: "他{{向往}}着北京。",
        py: "Tā xiàngwǎng zhe Běijīng.",
        vi: "Anh ấy luôn mong mỏi được đến Bắc Kinh.",
        source: "L3 · vocab · 向往",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "chongman",
    name: "充满",
    tags: ["GTHNq5 - 第三课"],
    structure: [
      "S + 充满 + (了) + Danh từ (希望 / 信心 / 活力 / 笑声…)",
      "Nơi chốn + 充满了 + …",
    ],
    ex: [
      {
        zh: "他对未来{{充满}}了信心。",
        py: "Tā duì wèilái chōngmǎn le xìnxīn.",
        vi: "Anh ấy tràn đầy niềm tin vào tương lai.",
        source: "L3 · vocab · 充满",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "buguo",
    name: "不过",
    tags: ["GTHNq5 - 第四课"],
    structure: ["…，不过 + …"],
    note: "Liên từ chuyển ý nhẹ (nhẹ hơn 但是), hay dùng khẩu ngữ để bổ sung điểm chưa hoàn hảo.",
    ex: [
      {
        zh: "我说：“这样当然好，{{不过}}，会不会太麻烦你了？”",
        py: "Wǒ shuō: “Zhèyàng dāngrán hǎo, búguò, huì bu huì tài máfan nǐ le?”",
        vi: "Tôi nói: “Như vậy đương nhiên tốt, nhưng, có quá làm phiền bạn không?”",
        source: "L4 · kewen",
        sourceKind: "kewen",
      },
    ],
  },
  {
    slug: "jianzhi",
    name: "简直",
    tags: ["GTHNq5 - 第四课"],
    structure: ["S + 简直 + V / Adj (thường kèm 太…了 / …极了 / 像 / 是)"],
    note: "Phó từ nhấn mạnh, sắc thái cường điệu: quả thực, đơn giản là.",
    ex: [
      {
        zh: "这儿的风景{{简直}}太美了！",
        py: "Zhèr de fēngjǐng jiǎnzhí tài měi le!",
        vi: "Phong cảnh ở đây đơn giản là quá đẹp!",
        source: "L4 · vocab · 简直",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "cong-bu",
    name: "从 + 不",
    tags: ["GTHNq5 - 第四课"],
    structure: [
      "S + 从不 + V: xưa nay không bao giờ (thói quen)",
      "S + 从没(有) + V + 过: từ trước đến nay chưa từng",
    ],
    ex: [
      {
        zh: "他{{从来不}}迟到。",
        py: "Tā cónglái bù chídào.",
        vi: "Anh ấy chưa bao giờ đến muộn.",
        source: "L4 · vocab · 从不",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "tiqi",
    name: "提起",
    tags: ["GTHNq5 - 第五课"],
    structure: ["提起 + Danh từ / Người / Việc, S + …", "一提起 + …, 就 + …"],
    note: "Nhắc đến, nói về.",
    ex: [
      {
        zh: "一{{提起}}这件事我就生气。",
        py: "Yì tíqǐ zhè jiàn shì wǒ jiù shēngqì.",
        vi: "Hễ nhắc đến chuyện này là tôi tức giận.",
        source: "L5 · word-usage · tq2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "qishi",
    name: "其实",
    tags: ["GTHNq5 - 第五课"],
    structure: ["…，其实 + …"],
    note: "Thực ra, thật ra: nói rõ sự thật, thường trái với điều vừa nói / nghĩ.",
    ex: [
      {
        zh: "你以为他回国了，{{其实}}他去云南旅行了。",
        py: "Nǐ yǐwéi tā huíguó le, qíshí tā qù Yúnnán lǚxíng le.",
        vi: "Bạn tưởng anh ấy về nước rồi, thực ra anh ấy đi Vân Nam du lịch.",
        source: "L5 · word-usage · qs2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "shizai",
    name: "实在 (phó từ / tính từ)",
    tags: ["GTHNq5 - 第五课"],
    structure: [
      "Phó từ: S + 实在 + Adj / V (thường 太…了, 不, 没办法)",
      "Tính từ: 实在 (shízai) = chân thật, thật thà",
    ],
    note: "Phó từ: thật sự, quả thực.",
    ex: [
      {
        zh: "要把汉语说得跟中国人一样好，{{实在}}不容易。",
        py: "Yào bǎ Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo, shízài bù róngyì.",
        vi: "Muốn nói tiếng Hán giỏi như người Trung Quốc thì thật sự không dễ.",
        source: "L5 · word-usage · sz4",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "yong-de-zhao",
    name: "用得着 / 用不着",
    tags: ["GTHNq5 - 第五课"],
    structure: [
      "用得着 + V (thường trong câu hỏi / phản vấn)",
      "用不着 + V: không cần, khỏi phải",
    ],
    ex: [
      {
        zh: "这台电脑我已经{{用不着}}了，如果你{{用得着}}的话就送给你吧。",
        py: "Zhè tái diànnǎo wǒ yǐjīng yòng bu zháo le, rúguǒ nǐ yòng de zháo de huà jiù sòng gěi nǐ ba.",
        vi: "Chiếc máy tính này tôi không cần dùng nữa, nếu bạn cần thì tặng bạn.",
        source: "L5 · word-usage · yd2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "zhiyu",
    name: "至于",
    tags: ["GTHNq5 - 第五课"],
    structure: [
      "…，至于 + Danh từ / Cụm, … (còn về…)",
      "S + 不至于 + V / Adj: không đến mức",
      "至于 + …吗？: có đáng… không?",
    ],
    ex: [
      {
        zh: "我知道这是四川菜，{{至于}}怎么做的，我就不知道了。",
        py: "Wǒ zhīdào zhè shì Sìchuān cài, zhìyú zěnme zuò de, wǒ jiù bù zhīdào le.",
        vi: "Tôi biết đây là món Tứ Xuyên, còn làm thế nào thì tôi không biết.",
        source: "L5 · word-usage · zy2",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "meizhunr",
    name: "没准儿",
    tags: ["GTHNq5 - 第五课"],
    structure: [
      "没准儿 + câu (biết đâu)",
      "S + V + 不 + V + 没准儿 (chưa chắc)",
    ],
    note: "Khẩu ngữ, nghĩa như 说不定 / 也许.",
    ex: [
      {
        zh: "都快九点了，又下这么大雨，今天{{没准儿}}她不来了。",
        py: "Dōu kuài jiǔ diǎn le, yòu xià zhème dà yǔ, jīntiān méizhǔnr tā bù lái le.",
        vi: "Gần chín giờ rồi, lại mưa to thế này, hôm nay biết đâu cô ấy không đến nữa.",
        source: "L5 · exercises-quiz",
        sourceKind: "exercises",
      },
    ],
  },
  {
    slug: "bu-yiding",
    name: "不一定",
    tags: ["GTHNq5 - 第五课"],
    structure: ["S + 不一定 + V / Adj"],
    note: "Chưa chắc, không nhất định. Khác 一定不 (nhất định không).",
    ex: [
      {
        zh: "今天的晚会，他{{不一定}}参加得了，我们不要等他了。",
        py: "Jīntiān de wǎnhuì, tā bù yídìng cānjiā de liǎo, wǒmen búyào děng tā le.",
        vi: "Buổi tiệc tối nay anh ấy chưa chắc tham gia được, chúng ta đừng chờ anh ấy nữa.",
        source: "L5 · exercises-quiz",
        sourceKind: "exercises",
      },
    ],
  },
  {
    slug: "bu-jinjin",
    name: "不仅仅",
    tags: ["GTHNq5 - 第五课"],
    structure: ["不仅仅 + (是) + A, 还 / 也 / 而且 + B"],
    note: "Không chỉ…; nhấn mạnh hơn 不仅. Trong dữ liệu gthnq5 hiện chưa có câu chứa 不仅仅; lấy câu gần nghĩa dùng 不只是 trong bài 5.",
    ex: [
      {
        zh: "它让我感到的{{不只是}}客气的推辞，更多的是温暖的等待。",
        py: "Tā ràng wǒ gǎndào de bù zhǐshì kèqi de tuící, gèng duō de shì wēnnuǎn de děngdài.",
        vi: "Nó khiến tôi cảm nhận được không chỉ là sự từ chối khách sáo, mà nhiều hơn là sự chờ đợi ấm áp.",
        source: "L5 · kewen (不只是)",
        sourceKind: "kewen",
      },
    ],
  },
  {
    slug: "zai-ye",
    name: "再也",
    tags: ["GTHNq5 - 第五课"],
    structure: ["S + 再也 + 不 / 没(有) + V (+ 了)"],
    note: "Không bao giờ… nữa; luôn đi với phủ định.",
    ex: [
      {
        zh: "那件事已经败露了，{{再也}}无法隐瞒。",
        py: "Nà jiàn shì yǐjīng bàilù le, zài yě wúfǎ yǐnmán.",
        vi: "Chuyện đó đã bại lộ rồi, không thể che giấu được nữa.",
        source: "L6 · vocab · 败露",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "zai-v",
    name: "再 + V",
    tags: ["GTHNq5 - 第五课"],
    structure: [
      "再 + V: lặp lại trong tương lai",
      "先…, 再…: làm xong việc trước rồi mới làm việc sau",
    ],
    note: "So sánh với 又 (hành động đã lặp lại).",
    ex: [
      {
        zh: "我的手机摔坏了，只好{{再}}买一个。",
        py: "Wǒ de shǒujī shuāihuài le, zhǐhǎo zài mǎi yí ge.",
        vi: "Điện thoại tôi rơi hỏng rồi, đành mua cái khác.",
        source: "L1 · word-usage · zh4",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "you-adv",
    name: "又 (phó từ)",
    tags: ["GTHNq5 - 第五课"],
    structure: [
      "S + 又 + V (+ 了): hành động đã lặp lại",
      "又 + 是 + …: lại là…",
    ],
    ex: [
      {
        zh: "他们恋爱已久，再说{{又}}得到了双方家庭的支持，所以他们在准备谈婚论嫁。",
        py: "Tāmen liàn'ài yǐ jiǔ, zàishuō yòu dédào le shuāngfāng jiātíng de zhīchí, suǒyǐ tāmen zài zhǔnbèi tánhūnlùnjià.",
        vi: "Họ yêu nhau đã lâu, hơn nữa hai bên gia đình đều ủng hộ nên sắp tới họ sẽ tính đến chuyện cưới hỏi.",
        source: "L5 · word-usage-btdicht4 · bt2-1",
        sourceKind: "word-usage-extra",
      },
    ],
  },
  {
    slug: "ban-bu",
    name: "半…不…",
    tags: ["GTHNq5 - 第六课"],
    structure: [
      "半 + A + 不 + B (A/B trái nghĩa hoặc lặp lại: 半死不活, 半生不熟, 半懂不懂)",
    ],
    note: "Trong GTHNq5 bài 6 dùng các thành ngữ/cụm 半…不… chỉ trạng thái lửng lơ, không hẳn bên nào (nửa sống nửa chết, sống sượng, hiểu nửa vời).",
    ex: [
      {
        zh: "我家院子里种着一棵葡萄树，几年来一直{{半死不活}}的。",
        py: "Wǒ jiā yuànzi li zhòngzhe yì kē pútaoshù, jǐ nián lái yìzhí bàn sǐ bù huó de.",
        vi: "Trong sân nhà tôi trồng một cây nho, mấy năm nay cứ còi cọc, xơ xác.",
        source: "L6 · kewen · 半死不活",
        sourceKind: "kewen",
      },
    ],
  },
  {
    slug: "buliao",
    name: "不料",
    tags: ["GTHNq5 - 第六课"],
    structure: ["…，不料 + kết quả ngoài dự đoán"],
    note: "Không ngờ, ai ngờ; đặt ở đầu vế sau.",
    ex: [
      {
        zh: "本来打算去动物园，{{不料}}来了位朋友，没去成。",
        py: "Běnlái dǎsuàn qù dòngwùyuán, búliào lái le wèi péngyou, méi qù chéng.",
        vi: "Vốn định đi sở thú, nào ngờ có người bạn đến nên không đi được.",
        source: "L6 · vocab · 不料",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "jingran",
    name: "竟然",
    tags: ["GTHNq5 - 第六课"],
    structure: ["S + 竟然 + V / Adj", "竟然 + câu"],
    note: "Bất ngờ: lại, thế mà lại. Khác 果然 (đúng như dự đoán).",
    ex: [
      {
        zh: "他真大意，{{竟然}}忘了地址。",
        py: "Tā zhēn dàyi, jìngrán wàng le dìzhǐ.",
        vi: "Anh ấy thật sơ ý, vậy mà quên cả địa chỉ.",
        source: "L6 · vocab · 竟然",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "zhishi",
    name: "只是",
    tags: ["GTHNq5 - 第六课"],
    structure: ["…，只是 + … (chỉ có điều)", "S + 只是 + V / Danh từ (chỉ là)"],
    note: "Gần với 就是, 不过. Đừng nhầm với 只要 / 只有.",
    ex: [
      {
        zh: "这{{只是}}我的一点儿意见，至于你们赞成不赞成，那我就不管了。",
        py: "Zhè zhǐshì wǒ de yìdiǎnr yìjiàn, zhìyú nǐmen zànchéng bu zànchéng, nà wǒ jiù bù guǎn le.",
        vi: "Đây chỉ là chút ý kiến của tôi, còn các bạn tán thành hay không thì tôi không quản.",
        source: "L5 · word-usage · zy3",
        sourceKind: "word-usage",
      },
    ],
  },
  {
    slug: "bing-bu",
    name: "并不 / 并没有",
    tags: ["GTHNq5 - 第六课"],
    structure: ["S + 并 + 不 / 没(有) + V / Adj"],
    note: "并 chỉ đứng trước phủ định để nhấn mạnh, thường dùng phản bác hiểu lầm: không hề, vốn không.",
    ex: [
      {
        zh: "他吃了我的葡萄，但是从他脸上的表情看得出来，他{{并不}}相信我的话。",
        py: "Tā chī le wǒ de pútao, dànshì cóng tā liǎn shang de biǎoqíng kàn de chūlái, tā bìng bù xiāngxìn wǒ de huà.",
        vi: "Ông ấy ăn nho của tôi, nhưng nhìn vẻ mặt ông có thể thấy, ông hoàn toàn không tin lời tôi.",
        source: "L6 · kewen",
        sourceKind: "kewen",
      },
    ],
  },
  {
    slug: "genben",
    name: "根本 (phó từ)",
    tags: ["GTHNq5 - 第七课"],
    structure: ["S + 根本 + 不 / 没(有) + V"],
    note: "Hoàn toàn (không), căn bản (không); luôn đi với phủ định.",
    ex: [
      {
        zh: "原来他{{根本}}不会吹竽。",
        py: "Yuánlái tā gēnběn bú huì chuī yú.",
        vi: "Hóa ra ông ta vốn dĩ hoàn toàn không biết thổi sáo vu.",
        source: "L7 · vocab · 根本",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "weile",
    name: "为了",
    tags: ["GTHNq5 - 第七课"],
    structure: ["为了 + Mục đích, S + V…", "S + 为了 + Mục đích + V…"],
    note: "Giới từ chỉ mục đích (để, vì). Khác 因为 (nguyên nhân).",
    ex: [
      {
        zh: "{{为了}}实现梦想，他每天努力学习。",
        py: "Wèile shíxiàn mèngxiǎng, tā měitiān nǔlì xuéxí.",
        vi: "Để thực hiện ước mơ, anh ấy ngày nào cũng nỗ lực học tập.",
        source: "L1 · vocab · 为了",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "qizhong",
    name: "其中",
    tags: ["GTHNq5 - 第七课"],
    structure: ["Tổng thể, 其中 + phần trong đó"],
    note: "Trong đó; đứng sau câu nêu tổng thể.",
    ex: [
      {
        zh: "{{其中}}一个人站出来问他问题。",
        py: "Qízhōng yí ge rén zhàn chūlai wèn tā wèntí.",
        vi: "Một người trong số đó bước ra hỏi ông ta một câu.",
        source: "L7 · vocab · 其中",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "yiqi-tongshi",
    name: "一齐",
    tags: ["GTHNq5 - 第七课"],
    structure: ["S (nhiều người) + 一齐 + V"],
    note: "Cùng lúc, đồng thời. Khác 一起 (cùng nhau, nhấn mạnh làm chung).",
    ex: [
      {
        zh: "大家{{一齐}}鼓掌欢迎客人。",
        py: "Dàjiā yìqí gǔzhǎng huānyíng kèrén.",
        vi: "Mọi người đồng loạt vỗ tay chào đón khách.",
        source: "L7 · vocab · 一齐",
        sourceKind: "vocab",
      },
    ],
  },
  {
    slug: "yuanlai",
    name: "原来",
    tags: ["GTHNq5 - 第七课"],
    structure: [
      "原来 + (的) + …: vốn dĩ, trước đây",
      "原来 + câu: hóa ra (vừa phát hiện sự thật)",
    ],
    ex: [
      {
        zh: "{{原来}}他根本不会吹竽。",
        py: "Yuánlái tā gēnběn bú huì chuī yú.",
        vi: "Hóa ra ông ta vốn dĩ hoàn toàn không biết thổi sáo vu.",
        source: "L7 · kewen",
        sourceKind: "kewen",
      },
    ],
  },
];
