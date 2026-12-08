import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});
export const LESSON_TITLE_VI = "Lesson 15 · Bài 15";

/* 汉语阅读教程（第3版）第二册 – 第十五课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "婚礼",
    titleVi: "Đám cưới",
    paragraphs: [
      [
        s(
          "最近，我参加了一个中国朋友的婚礼。",
          "Zuìjìn, wǒ cānjiā le yī gè Zhōngguó péngyou de hūnlǐ.",
          "Gần đây, tôi tham dự đám cưới của một người bạn Trung Quốc.",
        ),
        s(
          "这个婚礼办得很有意义。",
          "Zhège hūnlǐ bàn de hěn yǒu yìyì.",
          "Đám cưới này được tổ chức rất có ý nghĩa.",
        ),
      ],
      [
        s(
          "新娘和新郎是大学同学，恋爱已经五年了。",
          "Xīnniáng hé xīnláng shì dàxué tóngxué, liàn’ài yǐjīng wǔ nián le.",
          "Cô dâu và chú rể là bạn học đại học, đã yêu nhau năm năm.",
        ),
        s(
          "新郎现在在一家中外合资公司工作。",
          "Xīnláng xiànzài zài yī jiā zhōngwài hézī gōngsī gōngzuò.",
          "Chú rể hiện làm việc ở một công ty liên doanh Trung – nước ngoài.",
        ),
        s(
          "新娘是我的老师，上课时她是我和同学们的老师，下课以后她是我们的朋友，而且是很好的朋友。",
          "Xīnniáng shì wǒ de lǎoshī, shàngkè shí tā shì wǒ hé tóngxuémen de lǎoshī, xiàkè yǐhòu tā shì wǒmen de péngyou, érqiě shì hěn hǎo de péngyou.",
          "Cô dâu là cô giáo của tôi, lúc lên lớp cô là cô giáo của tôi và các bạn, tan học rồi cô là bạn của chúng tôi, hơn nữa là bạn rất thân.",
        ),
      ],
      [
        s(
          "听说老师要结婚，我们班的同学都想参加她的婚礼。",
          "Tīngshuō lǎoshī yào jiéhūn, wǒmen bān de tóngxué dōu xiǎng cānjiā tā de hūnlǐ.",
          "Nghe nói cô giáo sắp kết hôn, các bạn trong lớp chúng tôi đều muốn tham dự đám cưới của cô.",
        ),
        s(
          "我们还从来没参加过中国人的婚礼呢。",
          "Wǒmen hái cónglái méi cānjiā guo Zhōngguórén de hūnlǐ ne.",
          "Chúng tôi còn chưa từng dự đám cưới của người Trung Quốc bao giờ.",
        ),
        s(
          "我们问老师：“我们可以参加吗？”老师说：“当然可以了！”",
          "Wǒmen wèn lǎoshī: “Wǒmen kěyǐ cānjiā ma?” Lǎoshī shuō: “Dāngrán kěyǐ le!”",
          "Chúng tôi hỏi cô: “Chúng em có thể tham dự không ạ?” Cô nói: “Đương nhiên là được!”",
        ),
        s(
          "老师又说，他们的婚礼跟别人不一样，我们问怎么不一样，老师不说。",
          "Lǎoshī yòu shuō, tāmen de hūnlǐ gēn biérén bù yīyàng, wǒmen wèn zěnme bù yīyàng, lǎoshī bù shuō.",
          "Cô lại nói, đám cưới của họ không giống đám cưới của người khác, chúng tôi hỏi khác thế nào, cô không nói.",
        ),
        s(
          "她只说到时候我们就知道了。",
          "Tā zhǐ shuō dào shíhou wǒmen jiù zhīdào le.",
          "Cô chỉ nói đến lúc đó chúng tôi sẽ biết.",
        ),
      ],
      [
        s(
          "婚礼那天，我们来到老师家。",
          "Hūnlǐ nà tiān, wǒmen láidào lǎoshī jiā.",
          "Hôm đám cưới, chúng tôi đến nhà cô giáo.",
        ),
        s(
          "这天客人很多，大部分是老师的同学和同事。",
          "Zhè tiān kèrén hěn duō, dà bùfen shì lǎoshī de tóngxué hé tóngshì.",
          "Hôm đó khách rất đông, phần lớn là bạn học và đồng nghiệp của cô.",
        ),
        s(
          "我们问老师：“婚礼在哪儿举行？”老师说：“咱们现在就出发。”",
          "Wǒmen wèn lǎoshī: “Hūnlǐ zài nǎr jǔxíng?” Lǎoshī shuō: “Zánmen xiànzài jiù chūfā.”",
          "Chúng tôi hỏi cô: “Đám cưới tổ chức ở đâu ạ?” Cô nói: “Chúng ta xuất phát ngay bây giờ.”",
        ),
        s(
          "老师和新郎带着参加婚礼的人来到一个公园。",
          "Lǎoshī hé xīnláng dàizhe cānjiā hūnlǐ de rén láidào yī gè gōngyuán.",
          "Cô giáo và chú rể dẫn những người dự đám cưới đến một công viên.",
        ),
        s(
          "这个公园不小，里面有很多树，还有很多花儿。",
          "Zhège gōngyuán bù xiǎo, lǐmiàn yǒu hěn duō shù, hái yǒu hěn duō huār.",
          "Công viên này không nhỏ, bên trong có rất nhiều cây, còn có nhiều hoa.",
        ),
        s(
          "老师对大家说：“朋友们，我们的婚礼现在开始。大家知道，今天对我们来说是一个很有意义的日子。为了让我们和大家都记住这个日子，我请大家跟我们一起来种树。”",
          "Lǎoshī duì dàjiā shuō: “Péngyoumen, wǒmen de hūnlǐ xiànzài kāishǐ. Dàjiā zhīdào, jīntiān duì wǒmen lái shuō shì yī gè hěn yǒu yìyì de rìzi. Wèile ràng wǒmen hé dàjiā dōu jìzhù zhège rìzi, wǒ qǐng dàjiā gēn wǒmen yīqǐ lái zhòng shù.”",
          "Cô nói với mọi người: “Các bạn, đám cưới của chúng tôi bắt đầu từ bây giờ. Mọi người biết đấy, hôm nay đối với chúng tôi là một ngày rất có ý nghĩa. Để chúng tôi và mọi người đều nhớ ngày này, tôi mời mọi người cùng chúng tôi trồng cây.”",
        ),
        s(
          "大家听了，都很高兴，觉得这个婚礼又新颖又有意义。",
          "Dàjiā tīng le, dōu hěn gāoxìng, juéde zhège hūnlǐ yòu xīnyǐng yòu yǒu yìyì.",
          "Mọi người nghe xong đều rất vui, thấy đám cưới này vừa mới lạ vừa có ý nghĩa.",
        ),
        s(
          "十几棵树很快就种好了。",
          "Shí jǐ kē shù hěn kuài jiù zhòng hǎo le.",
          "Mười mấy cây rất nhanh đã trồng xong.",
        ),
        s(
          "这时候，有人拿来一些小纸牌儿，我们在牌儿上写上“祝老师新婚快乐！”，下面写上了我们的名字。",
          "Zhè shíhou, yǒu rén ná lái yīxiē xiǎo zhǐpáir, wǒmen zài páir shàng xiě shàng “zhù lǎoshī xīnhūn kuàilè!”, xiàmiàn xiě shàng le wǒmen de míngzi.",
          "Lúc này, có người mang đến một ít tấm thẻ giấy nhỏ, chúng tôi viết lên thẻ “Chúc cô giáo tân hôn hạnh phúc!”, bên dưới viết tên của chúng tôi.",
        ),
        s(
          "写好后就挂在我们种的那棵树上。",
          "Xiě hǎo hòu jiù guà zài wǒmen zhòng de nà kē shù shàng.",
          "Viết xong liền treo lên cái cây mà chúng tôi trồng.",
        ),
        s(
          "然后，我们跟老师一起照了相。",
          "Ránhòu, wǒmen gēn lǎoshī yīqǐ zhào le xiàng.",
          "Sau đó, chúng tôi chụp ảnh cùng cô giáo.",
        ),
      ],
      [
        s(
          "种完树我们又回到老师家，老师请我们吃喜糖、吃蛋糕。",
          "Zhòng wán shù wǒmen yòu huí dào lǎoshī jiā, lǎoshī qǐng wǒmen chī xǐtáng, chī dàngāo.",
          "Trồng cây xong chúng tôi lại về nhà cô giáo, cô mời chúng tôi ăn kẹo cưới, ăn bánh ngọt.",
        ),
        s(
          "我们一边吃一边聊。",
          "Wǒmen yībiān chī yībiān liáo.",
          "Chúng tôi vừa ăn vừa trò chuyện.",
        ),
        s(
          "大家都觉得这个婚礼真的很有意义。",
          "Dàjiā dōu juéde zhège hūnlǐ zhēn de hěn yǒu yìyì.",
          "Mọi người đều thấy đám cưới này thật sự rất có ý nghĩa.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "“礼帽”与“礼貌”",
    titleVi: "“Mũ lễ” và “lễ phép”",
    paragraphs: [
      [
        s(
          "王丽是一家商店的年轻售货员。",
          "Wáng Lì shì yī jiā shāngdiàn de niánqīng shòuhuòyuán.",
          "Vương Lệ là một nhân viên bán hàng trẻ của một cửa hàng.",
        ),
        s(
          "她工作很负责，对顾客很热情，很有礼貌。",
          "Tā gōngzuò hěn fùzé, duì gùkè hěn rèqíng, hěn yǒu lǐmào.",
          "Cô làm việc rất có trách nhiệm, rất nhiệt tình với khách, rất lễ phép.",
        ),
      ],
      [
        s(
          "一天，来了一位老先生。",
          "Yī tiān, lái le yī wèi lǎo xiānsheng.",
          "Một hôm, có một cụ ông đến.",
        ),
        s(
          "王丽热情地对老先生说：“欢迎您，老先生。请问您要买什么？”",
          "Wáng Lì rèqíng de duì lǎo xiānsheng shuō: “Huānyíng nín, lǎo xiānsheng. Qǐngwèn nín yào mǎi shénme?”",
          "Vương Lệ nhiệt tình nói với cụ: “Chào mừng cụ. Xin hỏi cụ muốn mua gì ạ?”",
        ),
        s(
          "老先生告诉她，他要买一顶帽子。",
          "Lǎo xiānsheng gàosu tā, tā yào mǎi yī dǐng màozi.",
          "Cụ nói với cô, cụ muốn mua một chiếc mũ.",
        ),
        s(
          "王丽说：“我们这里有各种各样的帽子。您看，都在这儿挂着呢。不知道您要什么样子的。是您自己戴，还是给别人买？”",
          "Wáng Lì shuō: “Wǒmen zhèlǐ yǒu gèzhǒng gèyàng de màozi. Nín kàn, dōu zài zhèr guàzhe ne. Bù zhīdào nín yào shénme yàngzi de. Shì nín zìjǐ dài, háishi gěi biérén mǎi?”",
          "Vương Lệ nói: “Chỗ chúng cháu có đủ loại mũ. Cụ xem, đều treo ở đây ạ. Không biết cụ muốn kiểu nào. Cụ tự đội, hay mua cho người khác?”",
        ),
        s(
          "老先生说：“我自己戴。我想要一顶礼帽。”",
          "Lǎo xiānsheng shuō: “Wǒ zìjǐ dài. Wǒ xiǎng yào yī dǐng lǐmào.”",
          "Cụ nói: “Tôi tự đội. Tôi muốn một chiếc mũ lễ (礼帽).”",
        ),
        s(
          "“老先生，真对不起，我们这里没有礼帽。”王丽说，“这样吧，请您留下您的地址、姓名、电话号码，还有您要的礼帽的颜色和大小。我到别的商店去看看，等买到了，我打电话告诉您，然后再给您送去。您看好吗？”",
          "“Lǎo xiānsheng, zhēn duìbuqǐ, wǒmen zhèlǐ méiyǒu lǐmào.” Wáng Lì shuō, “zhèyàng ba, qǐng nín liúxià nín de dìzhǐ, xìngmíng, diànhuà hàomǎ, hái yǒu nín yào de lǐmào de yánsè hé dàxiǎo. Wǒ dào bié de shāngdiàn qù kànkan, děng mǎi dào le, wǒ dǎ diànhuà gàosu nín, ránhòu zài gěi nín sòng qù. Nín kàn hǎo ma?”",
          "“Thưa cụ, thật xin lỗi, chỗ chúng cháu không có mũ lễ.” Vương Lệ nói, “Thế này nhé, xin cụ để lại địa chỉ, họ tên, số điện thoại, và màu sắc, kích cỡ mũ lễ cụ cần. Cháu sẽ đi xem ở cửa hàng khác, mua được rồi cháu gọi điện báo cụ, sau đó mang đến cho cụ. Cụ thấy được không ạ?”",
        ),
        s(
          "“不用了，不用了。谢谢你，小姐。我已经买到了。”",
          "“Bú yòng le, bú yòng le. Xièxie nǐ, xiǎojiě. Wǒ yǐjīng mǎi dào le.”",
          "“Không cần đâu, không cần đâu. Cảm ơn cô, cô gái. Tôi đã mua được rồi.”",
        ),
        s(
          "“买到了？那您……”",
          "“Mǎi dào le? Nà nín……”",
          "“Mua được rồi? Vậy cụ…”",
        ),
        s(
          "“啊，小姐，我没买到‘礼帽’，可是却买到了‘礼貌’。谢谢你。”",
          "“À, xiǎojiě, wǒ méi mǎi dào ‘lǐmào’, kěshì què mǎi dào le ‘lǐmào’. Xièxie nǐ.”",
          "“À, cô gái, tôi không mua được ‘mũ lễ’ (礼帽), nhưng lại mua được ‘lễ phép’ (礼貌). Cảm ơn cô.”",
        ),
      ],
    ],
  },
];
