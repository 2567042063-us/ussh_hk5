import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 4 · Bài 4";

/* 汉语阅读教程（第3版）第二册 – 第四课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "准备考试",
    titleVi: "Chuẩn bị thi",
    paragraphs: [
      [
        s(
          "今天我们学习第四课了。",
          "Jīntiān wǒmen xuéxí dì sì kè le.",
          "Hôm nay chúng tôi học bài 4.",
        ),
        s(
          "老师说，学完第五课以后，我们有期中考试。",
          "Lǎoshī shuō, xué wán dì wǔ kè yǐhòu, wǒmen yǒu qīzhōng kǎoshì.",
          "Thầy giáo nói, sau khi học xong bài 5, chúng tôi sẽ có kỳ thi giữa kỳ.",
        ),
      ],
      [
        s(
          "想想两个月以前我刚开始学习汉语的时候，有很多困难。",
          "Xiǎngxiang liǎng gè yuè yǐqián wǒ gāng kāishǐ xuéxí Hànyǔ de shíhou, yǒu hěn duō kùnnan.",
          "Nghĩ lại hai tháng trước khi tôi mới bắt đầu học tiếng Hán, có rất nhiều khó khăn.",
        ),
        s(
          "汉语的发音比较难，汉字就更难了，所以，我常常说错，也常常写错。",
          "Hànyǔ de fāyīn bǐjiào nán, Hànzì jiù gèng nán le, suǒyǐ, wǒ chángcháng shuō cuò, yě chángcháng xiě cuò.",
          "Phát âm tiếng Hán khá khó, chữ Hán còn khó hơn, vì vậy tôi thường nói sai, cũng thường viết sai.",
        ),
        s(
          "后来，我找了一个中国朋友，请他帮助我学习。",
          "Hòulái, wǒ zhǎo le yī gè Zhōngguó péngyou, qǐng tā bāngzhù wǒ xuéxí.",
          "Sau đó, tôi tìm một người bạn Trung Quốc, nhờ cậu ấy giúp tôi học.",
        ),
        s(
          "我说错的时候，他就告诉我应该怎么说；我写错的时候，他也告诉我应该怎么写。",
          "Wǒ shuō cuò de shíhou, tā jiù gàosu wǒ yīnggāi zěnme shuō; wǒ xiě cuò de shíhou, tā yě gàosu wǒ yīnggāi zěnme xiě.",
          "Khi tôi nói sai, cậu ấy bảo tôi nên nói thế nào; khi tôi viết sai, cậu ấy cũng bảo tôi nên viết thế nào.",
        ),
        s(
          "我觉得我进步很快。",
          "Wǒ juéde wǒ jìnbù hěn kuài.",
          "Tôi thấy mình tiến bộ rất nhanh.",
        ),
        s(
          "现在我汉语说得不错，汉字写得也不错，不过，我还要继续努力。",
          "Xiànzài wǒ Hànyǔ shuō de búcuò, Hànzì xiě de yě búcuò, búguò, wǒ hái yào jìxù nǔlì.",
          "Bây giờ tôi nói tiếng Hán khá tốt, viết chữ Hán cũng khá, có điều tôi còn phải tiếp tục cố gắng.",
        ),
      ],
      [
        s(
          "这个周末我要好好儿复习。",
          "Zhège zhōumò wǒ yào hǎohāor fùxí.",
          "Cuối tuần này tôi phải ôn tập thật tốt.",
        ),
        s(
          "我们学了500多个汉字，1000多个生词。",
          "Wǒmen xué le wǔbǎi duō gè Hànzì, yīqiān duō gè shēngcí.",
          "Chúng tôi đã học hơn 500 chữ Hán, hơn 1000 từ mới.",
        ),
        s(
          "这些汉字和生词我得认真写、认真记。",
          "Zhèxiē Hànzì hé shēngcí wǒ děi rènzhēn xiě, rènzhēn jì.",
          "Những chữ Hán và từ mới này tôi phải nghiêm túc viết, nghiêm túc ghi nhớ.",
        ),
        s(
          "还有，以前作业中有一些做错的地方，复习的时候我也要再做一遍。",
          "Háiyǒu, yǐqián zuòyè zhōng yǒu yīxiē zuò cuò de dìfang, fùxí de shíhou wǒ yě yào zài zuò yī biàn.",
          "Ngoài ra, trước đây trong bài tập có một số chỗ làm sai, khi ôn tập tôi cũng phải làm lại một lượt.",
        ),
        s(
          "期中考试我要考一个好成绩。",
          "Qīzhōng kǎoshì wǒ yào kǎo yī gè hǎo chéngjì.",
          "Kỳ thi giữa kỳ tôi phải đạt thành tích tốt.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "我的相册",
    titleVi: "Album ảnh của tôi",
    paragraphs: [
      [
        s(
          "这是我的相册，一共三大本。",
          "Zhè shì wǒ de xiàngcè, yīgòng sān dà běn.",
          "Đây là album ảnh của tôi, tổng cộng ba cuốn lớn.",
        ),
        s(
          "怎么样，照片不少吧？",
          "Zěnmeyàng, zhàopiàn bù shǎo ba?",
          "Thế nào, ảnh không ít nhỉ?",
        ),
        s(
          "有在教室照的，有在宿舍照的，有一个人照的，还有跟同学和中国朋友一起照的。",
          "Yǒu zài jiàoshì zhào de, yǒu zài sùshè zhào de, yǒu yī gè rén zhào de, hái yǒu gēn tóngxué hé Zhōngguó péngyou yīqǐ zhào de.",
          "Có ảnh chụp ở lớp học, có ảnh chụp ở ký túc xá, có ảnh chụp một mình, còn có ảnh chụp cùng bạn học và bạn Trung Quốc.",
        ),
        s(
          "看到这些照片，我常常回想我在中国的学习和生活，真是太有意思了。",
          "Kàndào zhèxiē zhàopiàn, wǒ chángcháng huíxiǎng wǒ zài Zhōngguó de xuéxí hé shēnghuó, zhēn shì tài yǒu yìsi le.",
          "Nhìn những bức ảnh này, tôi thường nhớ lại việc học tập và cuộc sống của mình ở Trung Quốc, thật là thú vị.",
        ),
      ],
      [
        s(
          "这张我在教室黑板上写字的照片是我的同学帮我照的。",
          "Zhè zhāng wǒ zài jiàoshì hēibǎn shàng xiě zì de zhàopiàn shì wǒ de tóngxué bāng wǒ zhào de.",
          "Tấm ảnh tôi viết chữ trên bảng đen trong lớp này là bạn học chụp giúp tôi.",
        ),
        s(
          "那时我刚开始学习写汉字。",
          "Nà shí wǒ gāng kāishǐ xuéxí xiě Hànzì.",
          "Lúc đó tôi mới bắt đầu học viết chữ Hán.",
        ),
        s(
          "我写得很慢，字也写得不好看，可是我很认真。",
          "Wǒ xiě de hěn màn, zì yě xiě de bù hǎokàn, kěshì wǒ hěn rènzhēn.",
          "Tôi viết rất chậm, chữ cũng viết không đẹp, nhưng tôi rất nghiêm túc.",
        ),
        s(
          "朋友看我写字的样子好玩儿，就照了这张照片。",
          "Péngyou kàn wǒ xiě zì de yàngzi hǎowánr, jiù zhào le zhè zhāng zhàopiàn.",
          "Bạn thấy dáng tôi viết chữ vui vui, bèn chụp tấm ảnh này.",
        ),
        s(
          "这张跟中国朋友在一起的照片是我和几个朋友去颐和园玩儿的时候照的。",
          "Zhè zhāng gēn Zhōngguó péngyou zài yīqǐ de zhàopiàn shì wǒ hé jǐ gè péngyou qù Yíhéyuán wánr de shíhou zhào de.",
          "Tấm ảnh chụp cùng bạn Trung Quốc này là lúc tôi và mấy người bạn đi chơi Di Hòa Viên.",
        ),
        s(
          "那天，我们几个人骑自行车去颐和园玩儿。",
          "Nà tiān, wǒmen jǐ gè rén qí zìxíngchē qù Yíhéyuán wánr.",
          "Hôm đó, mấy người chúng tôi đi xe đạp đến Di Hòa Viên chơi.",
        ),
        s(
          "在公园里，我们遇上了中国的几个中学生。",
          "Zài gōngyuán lǐ, wǒmen yù shàng le Zhōngguó de jǐ gè zhōngxuéshēng.",
          "Trong công viên, chúng tôi gặp mấy học sinh trung học Trung Quốc.",
        ),
        s(
          "我们想练练我们的汉语，就用刚学会的汉语跟他们打招呼，跟他们说话。",
          "Wǒmen xiǎng liànlian wǒmen de Hànyǔ, jiù yòng gāng xuéhuì de Hànyǔ gēn tāmen dǎ zhāohu, gēn tāmen shuōhuà.",
          "Chúng tôi muốn luyện tiếng Hán, nên dùng tiếng Hán vừa học được chào hỏi và trò chuyện với họ.",
        ),
        s(
          "他们很高兴，我们更高兴。",
          "Tāmen hěn gāoxìng, wǒmen gèng gāoxìng.",
          "Họ rất vui, chúng tôi còn vui hơn.",
        ),
        s(
          "我们一边走，一边说。",
          "Wǒmen yībiān zǒu, yībiān shuō.",
          "Chúng tôi vừa đi vừa nói chuyện.",
        ),
        s(
          "快分手的时候，我提议大家一起照张相，就请一个中国朋友帮忙照了这张照片。",
          "Kuài fēnshǒu de shíhou, wǒ tíyì dàjiā yīqǐ zhào zhāng xiàng, jiù qǐng yī gè Zhōngguó péngyou bāngmáng zhào le zhè zhāng zhàopiàn.",
          "Sắp chia tay, tôi đề nghị mọi người cùng chụp một tấm, bèn nhờ một bạn Trung Quốc chụp giúp tấm ảnh này.",
        ),
      ],
      [
        s(
          "相册里的这些照片，每张都可以讲一个故事，以后慢慢讲吧。",
          "Xiàngcè lǐ de zhèxiē zhàopiàn, měi zhāng dōu kěyǐ jiǎng yī gè gùshi, yǐhòu mànmàn jiǎng ba.",
          "Những bức ảnh trong album này, tấm nào cũng có thể kể thành một câu chuyện, sau này sẽ từ từ kể.",
        ),
      ],
    ],
  },
];
