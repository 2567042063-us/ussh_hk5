import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 21 · Bài 21";

/* 汉语阅读教程（第3版）第二册 – 第二十一课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "争先恐后",
    titleVi: "Tranh nhau lên trước, sợ bị tụt lại sau",
    paragraphs: [
      [
        s(
          "“争先恐后”是一个成语。",
          "“Zhēngxiān-kǒnghòu” shì yī gè chéngyǔ.",
          "“争先恐后” là một thành ngữ.",
        ),
        s(
          "这个成语是怎么来的呢？",
          "Zhège chéngyǔ shì zěnme lái de ne?",
          "Thành ngữ này từ đâu mà có?",
        ),
      ],
      [
        s(
          "中国古时候，有一个叫王良的赶车人，他车赶得很好。",
          "Zhōngguó gǔ shíhou, yǒu yī gè jiào Wáng Liáng de gǎnchērén, tā chē gǎn de hěn hǎo.",
          "Thời cổ Trung Quốc, có một người đánh xe tên Vương Lương, anh đánh xe rất giỏi.",
        ),
        s(
          "有一天，一个姓赵的王子请王良教他赶车。",
          "Yǒu yī tiān, yī gè xìng Zhào de wángzǐ qǐng Wáng Liáng jiāo tā gǎnchē.",
          "Một hôm, một vương tử họ Triệu mời Vương Lương dạy mình đánh xe.",
        ),
        s(
          "王良同意了，他教得很认真，赵王子学得也很认真。",
          "Wáng Liáng tóngyì le, tā jiāo de hěn rènzhēn, Zhào wángzǐ xué de yě hěn rènzhēn.",
          "Vương Lương đồng ý, ông dạy rất nghiêm túc, vương tử Triệu học cũng rất nghiêm túc.",
        ),
        s(
          "赵王子很快就学会了赶车，他想跟王良比赛一下，看看谁的马车跑得快。",
          "Zhào wángzǐ hěn kuài jiù xuéhuì le gǎnchē, tā xiǎng gēn Wáng Liáng bǐsài yīxià, kànkan shéi de mǎchē pǎo de kuài.",
          "Vương tử Triệu rất nhanh đã học được cách đánh xe, ông muốn thi đua với Vương Lương xem xe ngựa của ai chạy nhanh hơn.",
        ),
        s(
          "他们一共赛了三次，赵王子换了三次马，结果都输了。",
          "Tāmen yīgòng sài le sān cì, Zhào wángzǐ huàn le sān cì mǎ, jiéguǒ dōu shū le.",
          "Họ thi tổng cộng ba lần, vương tử Triệu đổi ngựa ba lần, kết quả đều thua.",
        ),
      ],
      [
        s(
          "赵王子非常不高兴，他对王良说：“你教我赶车，可是没把本领都教给我。”",
          "Zhào wángzǐ fēicháng bù gāoxìng, tā duì Wáng Liáng shuō: “Nǐ jiāo wǒ gǎnchē, kěshì méi bǎ běnlǐng dōu jiāo gěi wǒ.”",
          "Vương tử Triệu rất không vui, ông nói với Vương Lương: “Ngươi dạy ta đánh xe, nhưng không truyền hết bản lĩnh cho ta.”",
        ),
      ],
      [
        s(
          "王良说：“我的本领都交给您了，可是您没有好好儿地用。",
          "Wáng Liáng shuō: “Wǒ de běnlǐng dōu jiāo gěi nín le, kěshì nín méiyǒu hǎohāor de yòng.",
          "Vương Lương nói: “Bản lĩnh của tôi đều đã truyền cho ngài, nhưng ngài không dùng cho tốt.",
        ),
        s(
          "赶车的时候，重要的是让马和车配合好。",
          "Gǎnchē de shíhou, zhòngyào de shì ràng mǎ hé chē pèihé hǎo.",
          "Khi đánh xe, điều quan trọng là làm cho ngựa và xe phối hợp tốt.",
        ),
        s(
          "应该把注意力放在马上，不能放在比赛的对手上。",
          "Yīnggāi bǎ zhùyìlì fàng zài mǎ shàng, bù néng fàng zài bǐsài de duìshǒu shàng.",
          "Phải đặt sự chú ý vào con ngựa, không được đặt vào đối thủ thi đấu.",
        ),
        s(
          "这样才能让马跑得快，跑得远。",
          "Zhèyàng cái néng ràng mǎ pǎo de kuài, pǎo de yuǎn.",
          "Như vậy mới làm ngựa chạy nhanh, chạy xa.",
        ),
        s(
          "可是，您跟我比赛，落在我后边的时候，怕赶不上我。",
          "Kěshì, nín gēn wǒ bǐsài, là zài wǒ hòubian de shíhou, pà gǎn bu shàng wǒ.",
          "Nhưng ngài thi với tôi, lúc tụt lại sau tôi thì sợ không đuổi kịp tôi.",
        ),
        s(
          "跑在我前边的时候，又担心被我追上。",
          "Pǎo zài wǒ qiánbian de shíhou, yòu dānxīn bèi wǒ zhuī shàng.",
          "Lúc chạy trước tôi lại lo bị tôi đuổi kịp.",
        ),
        s(
          "是不是这样？",
          "Shì bu shì zhèyàng?",
          "Có phải như vậy không?",
        ),
        s(
          "比赛一定会有输有赢，不是你在前边，就是我在前边。",
          "Bǐsài yīdìng huì yǒu shū yǒu yíng, bú shì nǐ zài qiánbian, jiùshì wǒ zài qiánbian.",
          "Thi đấu nhất định có thắng có thua, không phải ngài ở trước thì là tôi ở trước.",
        ),
        s(
          "您只注意我了，而没有注意您的马，所以您三次都落在我后边。”",
          "Nín zhǐ zhùyì wǒ le, ér méiyǒu zhùyì nín de mǎ, suǒyǐ nín sān cì dōu là zài wǒ hòubian.”",
          "Ngài chỉ chú ý đến tôi mà không chú ý đến ngựa của mình, nên ba lần ngài đều tụt lại sau tôi.”",
        ),
        s(
          "赵王子听了王良的话，觉得他说得对。",
          "Zhào wángzǐ tīng le Wáng Liáng de huà, juéde tā shuō de duì.",
          "Vương tử Triệu nghe lời Vương Lương, thấy ông nói đúng.",
        ),
      ],
      [
        s(
          "“争先恐后”就是从这个故事来的。",
          "“Zhēngxiān-kǒnghòu” jiùshì cóng zhège gùshi lái de.",
          "“争先恐后” chính là bắt nguồn từ câu chuyện này.",
        ),
        s(
          "人们用它表示“争着向前，恐怕落后”。",
          "Rénmen yòng tā biǎoshì “zhēngzhe xiàng qián, kǒngpà luòhòu”.",
          "Người ta dùng nó để biểu thị “tranh nhau tiến lên trước, sợ bị tụt lại sau”.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "相声",
    titleVi: "Tướng thanh (tấu hài đối thoại)",
    paragraphs: [
      [
        s(
          "相声是中国人民喜闻乐见的一种艺术形式，是语言和表演艺术。",
          "Xiàngsheng shì Zhōngguó rénmín xǐwén-lèjiàn de yī zhǒng yìshù xíngshì, shì yǔyán hé biǎoyǎn yìshù.",
          "Tướng thanh (相声) là một hình thức nghệ thuật được người dân Trung Quốc ưa thích, là nghệ thuật ngôn ngữ và biểu diễn.",
        ),
      ],
      [
        s(
          "说相声是语言艺术，是因为从话语结构上看，它一般是对话形式。",
          "Shuō xiàngsheng shì yǔyán yìshù, shì yīnwèi cóng huàyǔ jiégòu shàng kàn, tā yībān shì duìhuà xíngshì.",
          "Nói tướng thanh là nghệ thuật ngôn ngữ, vì xét về cấu trúc lời nói, nó thường ở dạng đối thoại.",
        ),
        s(
          "表演时，一方是叙述者，另一方做辅助叙述的工作。",
          "Biǎoyǎn shí, yī fāng shì xùshùzhě, lìng yī fāng zuò fǔzhù xùshù de gōngzuò.",
          "Khi biểu diễn, một bên là người kể, bên kia làm việc hỗ trợ lời kể.",
        ),
        s(
          "表演的双方在舞台上你一句我一句，不断向观众传递信息。",
          "Biǎoyǎn de shuāngfāng zài wǔtái shàng nǐ yī jù wǒ yī jù, búduàn xiàng guānzhòng chuándì xìnxī.",
          "Hai bên biểu diễn trên sân khấu người một câu tôi một câu, không ngừng truyền thông tin đến khán giả.",
        ),
        s(
          "观众从接收到的信息中得到娱乐或受到教育，同时获得艺术的享受。",
          "Guānzhòng cóng jiēshōu dào de xìnxī zhōng dédào yúlè huò shòudào jiàoyù, tóngshí huòdé yìshù de xiǎngshòu.",
          "Khán giả từ thông tin tiếp nhận được mà có giải trí hoặc được giáo dục, đồng thời thưởng thức được nghệ thuật.",
        ),
        s(
          "有人说相声是引人发笑的艺术，这话确实不假。",
          "Yǒu rén shuō xiàngsheng shì yǐn rén fāxiào de yìshù, zhè huà quèshí bù jiǎ.",
          "Có người nói tướng thanh là nghệ thuật làm người ta bật cười, lời này quả thật không sai.",
        ),
      ],
      [
        s(
          "相声是表演艺术，它通过说、学、逗、唱等手段引人发笑。",
          "Xiàngsheng shì biǎoyǎn yìshù, tā tōngguò shuō, xué, dòu, chàng děng shǒuduàn yǐn rén fāxiào.",
          "Tướng thanh là nghệ thuật biểu diễn, nó làm người ta cười thông qua các thủ pháp nói, bắt chước, pha trò, hát…",
        ),
        s(
          "在相声表演中，有时一个演员向另一个演员提问，有时演员还向观众提问，这大大加强了演员与观众的联系与交流。",
          "Zài xiàngsheng biǎoyǎn zhōng, yǒu shí yī gè yǎnyuán xiàng lìng yī gè yǎnyuán tíwèn, yǒu shí yǎnyuán hái xiàng guānzhòng tíwèn, zhè dàdà jiāqiáng le yǎnyuán yǔ guānzhòng de liánxì yǔ jiāoliú.",
          "Trong biểu diễn tướng thanh, có lúc một diễn viên hỏi diễn viên kia, có lúc diễn viên còn hỏi khán giả, điều này tăng cường rất nhiều sự liên hệ và giao lưu giữa diễn viên và khán giả.",
        ),
        s(
          "观众一般不直接与演员对话，但是他们可以通过笑声表达自己的观点和态度。",
          "Guānzhòng yībān bù zhíjiē yǔ yǎnyuán duìhuà, dànshì tāmen kěyǐ tōngguò xiàoshēng biǎodá zìjǐ de guāndiǎn hé tàidu.",
          "Khán giả thường không đối thoại trực tiếp với diễn viên, nhưng họ có thể bày tỏ quan điểm và thái độ của mình qua tiếng cười.",
        ),
      ],
      [
        s(
          "在相声的表演和欣赏过程中，演员与观众的交流是双向的，而且是十分密切的。",
          "Zài xiàngsheng de biǎoyǎn hé xīnshǎng guòchéng zhōng, yǎnyuán yǔ guānzhòng de jiāoliú shì shuāngxiàng de, érqiě shì shífēn mìqiè de.",
          "Trong quá trình biểu diễn và thưởng thức tướng thanh, sự giao lưu giữa diễn viên và khán giả là hai chiều, hơn nữa rất mật thiết.",
        ),
        s(
          "这一特点跟它特有的艺术形式——对话——是分不开的。",
          "Zhè yī tèdiǎn gēn tā tèyǒu de yìshù xíngshì — duìhuà — shì fēn bù kāi de.",
          "Đặc điểm này không thể tách rời hình thức nghệ thuật đặc trưng của nó — đối thoại.",
        ),
        s(
          "这种形式满足了广大观众的参与意识，也因此产生了独特的艺术魅力。",
          "Zhè zhǒng xíngshì mǎnzú le guǎngdà guānzhòng de cānyù yìshí, yě yīncǐ chǎnshēng le dútè de yìshù mèilì.",
          "Hình thức này đáp ứng ý thức tham gia của đông đảo khán giả, cũng vì thế mà tạo nên sức hấp dẫn nghệ thuật độc đáo.",
        ),
        s(
          "相声与观众结成了“无话不谈”的朋友。",
          "Xiàngsheng yǔ guānzhòng jiéchéng le “wú huà bù tán” de péngyou.",
          "Tướng thanh và khán giả đã trở thành những người bạn “chuyện gì cũng nói”.",
        ),
      ],
    ],
  },
];
