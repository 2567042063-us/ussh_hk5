import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 13 · Bài 13";

/* 汉语阅读教程（第3版）第二册 – 第十三课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "注意交通安全",
    titleVi: "Chú ý an toàn giao thông",
    paragraphs: [
      [
        s(
          "在北京，因为有共享单车，所以出门非常方便。",
          "Zài Běijīng, yīnwèi yǒu gòngxiǎng dānchē, suǒyǐ chūmén fēicháng fāngbiàn.",
          "Ở Bắc Kinh, vì có xe đạp chia sẻ nên ra ngoài rất tiện.",
        ),
        s(
          "骑上共享单车，去哪儿都可以，可是要注意安全，别骑得太快，太快了很容易发生交通事故。",
          "Qí shàng gòngxiǎng dānchē, qù nǎr dōu kěyǐ, kěshì yào zhùyì ānquán, bié qí de tài kuài, tài kuài le hěn róngyì fāshēng jiāotōng shìgù.",
          "Đi xe đạp chia sẻ, đi đâu cũng được, nhưng phải chú ý an toàn, đừng đi quá nhanh, quá nhanh rất dễ xảy ra tai nạn giao thông.",
        ),
        s(
          "昨天，我就碰到一起交通事故。",
          "Zuótiān, wǒ jiù pèngdào yī qǐ jiāotōng shìgù.",
          "Hôm qua, tôi đã gặp một vụ tai nạn giao thông.",
        ),
      ],
      [
        s(
          "昨天下午我骑车去看一个朋友。",
          "Zuótiān xiàwǔ wǒ qí chē qù kàn yī gè péngyou.",
          "Chiều hôm qua tôi đạp xe đi thăm một người bạn.",
        ),
        s(
          "骑到一个十字路口，遇上了红灯。",
          "Qí dào yī gè shízì lùkǒu, yù shàng le hóngdēng.",
          "Đạp đến một ngã tư, gặp đèn đỏ.",
        ),
        s(
          "我下了车，想等绿灯亮了再过去。",
          "Wǒ xià le chē, xiǎng děng lǜdēng liàng le zài guòqù.",
          "Tôi xuống xe, định đợi đèn xanh sáng rồi mới đi qua.",
        ),
        s(
          "这时候，一个戴眼镜的小伙子从后边骑过来。",
          "Zhè shíhou, yī gè dài yǎnjìng de xiǎohuǒzi cóng hòubian qí guòlái.",
          "Lúc này, một chàng trai đeo kính từ phía sau đạp tới.",
        ),
        s(
          "他骑得很快，到了十字路口也没停车，还继续往前边骑。",
          "Tā qí de hěn kuài, dào le shízì lùkǒu yě méi tíng chē, hái jìxù wǎng qiánbian qí.",
          "Anh ta đạp rất nhanh, đến ngã tư cũng không dừng xe, còn tiếp tục đạp về phía trước.",
        ),
        s(
          "忽然，从左边路口开过来一辆汽车，小伙子没注意，一下子撞到了汽车上。",
          "Hūrán, cóng zuǒbian lùkǒu kāi guòlái yī liàng qìchē, xiǎohuǒzi méi zhùyì, yīxiàzi zhuàng dào le qìchē shàng.",
          "Đột nhiên, từ ngã rẽ bên trái một chiếc ô tô chạy tới, chàng trai không để ý, đâm sầm vào ô tô.",
        ),
        s(
          "小伙子摔了一跤，手摔破了，眼镜也摔坏了。",
          "Xiǎohuǒzi shuāi le yī jiāo, shǒu shuāi pò le, yǎnjìng yě shuāi huài le.",
          "Chàng trai ngã một cú, tay bị trầy rách, kính cũng vỡ hỏng.",
        ),
        s(
          "大家赶快把他扶起来，汽车司机也下车来看他。",
          "Dàjiā gǎnkuài bǎ tā fú qǐlái, qìchē sījī yě xià chē lái kàn tā.",
          "Mọi người vội đỡ anh ta dậy, tài xế ô tô cũng xuống xe xem anh ta.",
        ),
        s(
          "看到他没受什么重伤，大家都放心了。",
          "Kàndào tā méi shòu shénme zhòngshāng, dàjiā dōu fàngxīn le.",
          "Thấy anh ta không bị thương nặng, mọi người đều yên tâm.",
        ),
      ],
      [
        s(
          "引发交通事故的原因很多，但是不遵守交通规则是其中一个重要原因。",
          "Yǐnfā jiāotōng shìgù de yuányīn hěn duō, dànshì bù zūnshǒu jiāotōng guīzé shì qízhōng yī gè zhòngyào yuányīn.",
          "Nguyên nhân gây tai nạn giao thông rất nhiều, nhưng không tuân thủ luật giao thông là một nguyên nhân quan trọng trong đó.",
        ),
        s(
          "这起事故就是因为小伙子骑快车、不遵守交通规则。",
          "Zhè qǐ shìgù jiùshì yīnwèi xiǎohuǒzi qí kuài chē, bù zūnshǒu jiāotōng guīzé.",
          "Vụ tai nạn này chính là do chàng trai đạp xe nhanh, không tuân thủ luật giao thông.",
        ),
      ],
      [
        s(
          "为了保证交通安全，大家都要遵守交通规则。",
          "Wèile bǎozhèng jiāotōng ānquán, dàjiā dōu yào zūnshǒu jiāotōng guīzé.",
          "Để đảm bảo an toàn giao thông, mọi người đều phải tuân thủ luật giao thông.",
        ),
        s(
          "骑自行车时，一定要在自行车道里骑，不要骑得太快。",
          "Qí zìxíngchē shí, yīdìng yào zài zìxíngchē dào lǐ qí, bú yào qí de tài kuài.",
          "Khi đạp xe, nhất định phải đi trong làn xe đạp, không đi quá nhanh.",
        ),
        s(
          "到了路口，更要特别注意。",
          "Dào le lùkǒu, gèng yào tèbié zhùyì.",
          "Đến ngã tư, càng phải đặc biệt chú ý.",
        ),
        s(
          "遇上红灯时，一定要停下来，等绿灯亮了再走。",
          "Yù shàng hóngdēng shí, yīdìng yào tíng xiàlái, děng lǜdēng liàng le zài zǒu.",
          "Gặp đèn đỏ, nhất định phải dừng lại, đợi đèn xanh sáng rồi mới đi.",
        ),
        s(
          "只要人们遵守交通规则，注意交通安全，事故就会减少。",
          "Zhǐyào rénmen zūnshǒu jiāotōng guīzé, zhùyì jiāotōng ānquán, shìgù jiù huì jiǎnshǎo.",
          "Chỉ cần mọi người tuân thủ luật giao thông, chú ý an toàn giao thông, tai nạn sẽ giảm.",
        ),
      ],
      [
        s(
          "为了您和他人的安全，请遵守交通规则。",
          "Wèile nín hé tārén de ānquán, qǐng zūnshǒu jiāotōng guīzé.",
          "Vì an toàn của bạn và người khác, xin hãy tuân thủ luật giao thông.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "骑车要遵守交通规则",
    titleVi: "Đạp xe phải tuân thủ luật giao thông",
    paragraphs: [
      [
        s(
          "骑自行车或者骑电动车很方便，但是一定要遵守交通规则，注意安全，大家一定要做到：",
          "Qí zìxíngchē huòzhě qí diàndòngchē hěn fāngbiàn, dànshì yīdìng yào zūnshǒu jiāotōng guīzé, zhùyì ānquán, dàjiā yīdìng yào zuòdào:",
          "Đạp xe đạp hoặc đi xe điện rất tiện, nhưng nhất định phải tuân thủ luật giao thông, chú ý an toàn, mọi người nhất định phải làm được:",
        ),
        s(
          "1. 讲究交通公德，遵守交通法规，自觉服从交通警察的指挥；",
          "1. Jiǎngjiu jiāotōng gōngdé, zūnshǒu jiāotōng fǎguī, zìjué fúcóng jiāotōng jǐngchá de zhǐhuī;",
          "1. Coi trọng đạo đức giao thông, tuân thủ pháp quy giao thông, tự giác nghe theo chỉ huy của cảnh sát giao thông;",
        ),
        s(
          "2. 各行其道，在没有划分车道的路上，要靠右行驶；",
          "2. Gè xíng qí dào, zài méiyǒu huàfēn chēdào de lù shàng, yào kào yòu xíngshǐ;",
          "2. Mỗi loại xe đi đúng làn của mình, trên đường không chia làn thì đi sát bên phải;",
        ),
        s(
          "3. 通过路口时要遵守交通信号，停车不越线；",
          "3. Tōngguò lùkǒu shí yào zūnshǒu jiāotōng xìnhào, tíng chē bù yuè xiàn;",
          "3. Khi qua ngã tư phải tuân thủ tín hiệu giao thông, dừng xe không vượt vạch;",
        ),
        s(
          "4. 不要逆行，不要双手离把骑行，不能攀扶其他车辆，不应在人行道上行驶；",
          "4. Bú yào nìxíng, bú yào shuāng shǒu lí bǎ qíxíng, bù néng pānfú qítā chēliàng, bù yīng zài rénxíngdào shàng xíngshǐ;",
          "4. Không đi ngược chiều, không buông cả hai tay khi đạp xe, không bám vào xe khác, không chạy trên vỉa hè;",
        ),
        s(
          "5. 转弯时要慢，不要抢行猛拐；",
          "5. Zhuǎnwān shí yào màn, bú yào qiǎng xíng měng guǎi;",
          "5. Khi rẽ phải chậm, không tranh đường, không bẻ lái đột ngột;",
        ),
        s(
          "6. 骑车不带人，载物不违章；",
          "6. Qí chē bú dài rén, zàiwù bù wéizhāng;",
          "6. Đi xe không chở người, chở hàng không vi phạm quy định;",
        ),
        s(
          "7. 停车不乱放，在画有停车线的区域内停车要摆放整齐；",
          "7. Tíng chē bù luàn fàng, zài huà yǒu tíngchēxiàn de qūyù nèi tíng chē yào bǎifàng zhěngqí;",
          "7. Đỗ xe không bừa bãi, trong khu vực có vạch đỗ xe phải xếp ngay ngắn;",
        ),
        s(
          "8. 车铃、车闸、车锁、牌照要齐全有效。",
          "8. Chēlíng, chēzhá, chēsuǒ, páizhào yào qíquán yǒuxiào.",
          "8. Chuông, phanh, khóa, biển số xe phải đầy đủ và có hiệu lực.",
        ),
      ],
    ],
  },
];
