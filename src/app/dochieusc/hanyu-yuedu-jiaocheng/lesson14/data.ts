import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 14 · Bài 14";

/* 汉语阅读教程（第3版）第二册 – 第十四课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "大熊猫",
    titleVi: "Gấu trúc",
    paragraphs: [
      [
        s(
          "大熊猫是中国特有的珍稀动物。",
          "Dàxióngmāo shì Zhōngguó tèyǒu de zhēnxī dòngwù.",
          "Gấu trúc là loài động vật quý hiếm đặc hữu của Trung Quốc.",
        ),
        s(
          "大熊猫有着圆圆的脸、大大的黑眼圈、胖胖的身体，头部和身体的毛色黑白相间。",
          "Dàxióngmāo yǒuzhe yuányuán de liǎn, dàdà de hēi yǎnquān, pàngpàng de shēntǐ, tóubù hé shēntǐ de máosè hēibái xiāngjiàn.",
          "Gấu trúc có khuôn mặt tròn tròn, quầng mắt đen to, thân hình mập mạp, màu lông ở đầu và thân đen trắng xen kẽ.",
        ),
      ],
      [
        s(
          "据调查，到2016年，野生大熊猫共有1800多只，主要生活在中国四川、陕西和甘肃的山区。",
          "Jù diàochá, dào èr líng yī liù nián, yěshēng dàxióngmāo gòng yǒu yīqiān bābǎi duō zhī, zhǔyào shēnghuó zài Zhōngguó Sìchuān, Shǎnxī hé Gānsù de shānqū.",
          "Theo điều tra, đến năm 2016, gấu trúc hoang dã có hơn 1800 con, chủ yếu sống ở vùng núi Tứ Xuyên, Thiểm Tây và Cam Túc của Trung Quốc.",
        ),
        s(
          "全世界圈养大熊猫共有470多只。",
          "Quán shìjiè juànyǎng dàxióngmāo gòng yǒu sìbǎi qīshí duō zhī.",
          "Gấu trúc nuôi nhốt trên toàn thế giới có hơn 470 con.",
        ),
        s(
          "野生大熊猫一般可以活到20岁，圈养的大熊猫，寿命可以超过30岁。",
          "Yěshēng dàxióngmāo yībān kěyǐ huó dào èrshí suì, juànyǎng de dàxióngmāo, shòumìng kěyǐ chāoguò sānshí suì.",
          "Gấu trúc hoang dã thường sống đến 20 tuổi, gấu trúc nuôi nhốt có thể sống trên 30 tuổi.",
        ),
      ],
      [
        s(
          "大熊猫生活在海拔2600～3500米的竹林里。",
          "Dàxióngmāo shēnghuó zài hǎibá liǎngqiān liùbǎi dào sānqiān wǔbǎi mǐ de zhúlín lǐ.",
          "Gấu trúc sống trong rừng tre ở độ cao 2600–3500 mét so với mực nước biển.",
        ),
        s(
          "那里常年空气稀薄，气温低于20℃。",
          "Nàlǐ chángnián kōngqì xībó, qìwēn dī yú èrshí shèshìdù.",
          "Ở đó quanh năm không khí loãng, nhiệt độ thấp hơn 20℃.",
        ),
        s(
          "大熊猫不怕寒冷和潮湿，它们更喜欢在潮湿的地方生活。",
          "Dàxióngmāo bú pà hánlěng hé cháoshī, tāmen gèng xǐhuan zài cháoshī de dìfang shēnghuó.",
          "Gấu trúc không sợ lạnh và ẩm, chúng càng thích sống ở nơi ẩm ướt.",
        ),
        s(
          "大熊猫以竹子为主要食物，它每天一半的时间在吃东西，一半的时间在睡觉。",
          "Dàxióngmāo yǐ zhúzi wéi zhǔyào shíwù, tā měitiān yī bàn de shíjiān zài chī dōngxi, yī bàn de shíjiān zài shuìjiào.",
          "Gấu trúc lấy tre làm thức ăn chính, mỗi ngày một nửa thời gian ăn, một nửa thời gian ngủ.",
        ),
        s(
          "大熊猫非常灵活，胖胖的身体可以摆出各种各样的姿势，样子十分可爱。",
          "Dàxióngmāo fēicháng línghuó, pàngpàng de shēntǐ kěyǐ bǎi chū gèzhǒng gèyàng de zīshì, yàngzi shífēn kě’ài.",
          "Gấu trúc rất linh hoạt, thân hình mập mạp có thể làm đủ kiểu tư thế, trông vô cùng đáng yêu.",
        ),
        s(
          "一般情况下，大熊猫十分温顺，很少攻击其他动物或人，但是当它做了妈妈以后，就不是这样了。",
          "Yībān qíngkuàng xià, dàxióngmāo shífēn wēnshùn, hěn shǎo gōngjī qítā dòngwù huò rén, dànshì dāng tā zuò le māma yǐhòu, jiù bú shì zhèyàng le.",
          "Thông thường, gấu trúc rất hiền, ít khi tấn công động vật khác hay con người, nhưng khi nó làm mẹ thì không còn như vậy.",
        ),
        s(
          "人们不能动它的小宝贝，那样会让熊猫妈妈十分生气，甚至会张牙舞爪。",
          "Rénmen bù néng dòng tā de xiǎo bǎobèi, nàyàng huì ràng xióngmāo māma shífēn shēngqì, shènzhì huì zhāngyá-wǔzhǎo.",
          "Người ta không thể động vào con của nó, làm vậy sẽ khiến gấu trúc mẹ rất tức giận, thậm chí giương nanh múa vuốt.",
        ),
        s(
          "大熊猫的视觉很差，这是因为它们长期生活在密密的竹林里，光线不好，障碍物又多，所以它们的目光变得十分“短浅”。",
          "Dàxióngmāo de shìjué hěn chà, zhè shì yīnwèi tāmen chángqī shēnghuó zài mìmì de zhúlín lǐ, guāngxiàn bù hǎo, zhàng’àiwù yòu duō, suǒyǐ tāmen de mùguāng biàn de shífēn “duǎnqiǎn”.",
          "Thị lực của gấu trúc rất kém, đó là vì chúng sống lâu dài trong rừng tre rậm rạp, ánh sáng không tốt, vật cản lại nhiều, nên tầm nhìn của chúng trở nên rất “ngắn”.",
        ),
      ],
      [
        s(
          "大熊猫是中国国宝，它常常作为友好使者，出访其他国家。",
          "Dàxióngmāo shì Zhōngguó guóbǎo, tā chángcháng zuòwéi yǒuhǎo shǐzhě, chūfǎng qítā guójiā.",
          "Gấu trúc là quốc bảo của Trung Quốc, nó thường được làm sứ giả hữu nghị đi thăm các nước khác.",
        ),
        s(
          "在各地的动物园里，大熊猫都是最受宠爱的“贵宾”之一。",
          "Zài gèdì de dòngwùyuán lǐ, dàxióngmāo dōu shì zuì shòu chǒng’ài de “guìbīn” zhī yī.",
          "Ở các vườn thú khắp nơi, gấu trúc đều là một trong những “vị khách quý” được cưng chiều nhất.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "钥匙链",
    titleVi: "Móc chìa khóa",
    paragraphs: [
      [
        s(
          "我有一个爱好——收集钥匙链，现在已经收集了300多个了。",
          "Wǒ yǒu yī gè àihào — shōují yàoshiliàn, xiànzài yǐjīng shōují le sānbǎi duō gè le.",
          "Tôi có một sở thích — sưu tầm móc chìa khóa, hiện đã sưu tầm được hơn 300 cái.",
        ),
        s(
          "有金属的，有塑料的，有皮的，有瓷的；有硬的，有软的；有动物图案的，有植物图案的；有音乐的，有能说话的；有我们国家的，也有不少别的国家的；有朋友送的，也有我自己买的。",
          "Yǒu jīnshǔ de, yǒu sùliào de, yǒu pí de, yǒu cí de; yǒu yìng de, yǒu ruǎn de; yǒu dòngwù tú’àn de, yǒu zhíwù tú’àn de; yǒu yīnyuè de, yǒu néng shuōhuà de; yǒu wǒmen guójiā de, yě yǒu bù shǎo bié de guójiā de; yǒu péngyou sòng de, yě yǒu wǒ zìjǐ mǎi de.",
          "Có cái bằng kim loại, có cái bằng nhựa, có cái bằng da, có cái bằng sứ; có cái cứng, có cái mềm; có cái hình động vật, có cái hình thực vật; có cái phát nhạc, có cái biết nói; có cái của nước chúng tôi, cũng có không ít của nước khác; có cái bạn tặng, cũng có cái tôi tự mua.",
        ),
        s(
          "这些钥匙链中我最喜欢的是米老鼠的，一共有30多个，图案不同，用的材料也不一样，而且不是一个国家生产的。",
          "Zhèxiē yàoshiliàn zhōng wǒ zuì xǐhuan de shì Mǐ Lǎoshǔ de, yīgòng yǒu sānshí duō gè, tú’àn bù tóng, yòng de cáiliào yě bù yīyàng, érqiě bú shì yī gè guójiā shēngchǎn de.",
          "Trong số móc chìa khóa này, tôi thích nhất là loại hình chuột Mickey, tổng cộng hơn 30 cái, hình khác nhau, chất liệu cũng khác nhau, hơn nữa không phải sản xuất ở cùng một nước.",
        ),
      ],
      [
        s("我喜欢旅行。", "Wǒ xǐhuan lǚxíng.", "Tôi thích du lịch."),
        s(
          "每到一个地方，除了参观游览那儿的名胜古迹和旅游景点以外，我一定还要逛逛卖纪念品的商店，就是为了买钥匙链。",
          "Měi dào yī gè dìfang, chúle cānguān yóulǎn nàr de míngshèng gǔjì hé lǚyóu jǐngdiǎn yǐwài, wǒ yīdìng hái yào guàngguang mài jìniànpǐn de shāngdiàn, jiùshì wèile mǎi yàoshiliàn.",
          "Mỗi khi đến một nơi, ngoài tham quan danh lam thắng cảnh, di tích và điểm du lịch ở đó, tôi nhất định còn đi dạo các cửa hàng bán đồ lưu niệm, chính là để mua móc chìa khóa.",
        ),
        s(
          "我记得在欧洲的一个小城市，钥匙链可以现做。",
          "Wǒ jìde zài Ōuzhōu de yī gè xiǎo chéngshì, yàoshiliàn kěyǐ xiàn zuò.",
          "Tôi nhớ ở một thành phố nhỏ ở châu Âu, móc chìa khóa có thể làm ngay tại chỗ.",
        ),
        s(
          "游客把自己喜欢的照片交给制作者，他把照片放进一个小机器里，一两分钟以后一个带有游客照片的钥匙链就做好了。",
          "Yóukè bǎ zìjǐ xǐhuan de zhàopiàn jiāo gěi zhìzuòzhě, tā bǎ zhàopiàn fàng jìn yī gè xiǎo jīqì lǐ, yī liǎng fēnzhōng yǐhòu yī gè dài yǒu yóukè zhàopiàn de yàoshiliàn jiù zuò hǎo le.",
          "Du khách đưa bức ảnh mình thích cho người làm, anh ta bỏ ảnh vào một cái máy nhỏ, một hai phút sau một chiếc móc chìa khóa có ảnh của du khách đã làm xong.",
        ),
        s(
          "我给了他两张照片，一张是我的头像，另一张是我和制作者当时照的合影。",
          "Wǒ gěi le tā liǎng zhāng zhàopiàn, yī zhāng shì wǒ de tóuxiàng, lìng yī zhāng shì wǒ hé zhìzuòzhě dāngshí zhào de héyǐng.",
          "Tôi đưa anh ta hai tấm ảnh, một tấm là ảnh chân dung của tôi, tấm kia là ảnh chụp chung của tôi và người làm lúc đó.",
        ),
        s(
          "一会儿，两个钥匙链就做好了。",
          "Yīhuìr, liǎng gè yàoshiliàn jiù zuò hǎo le.",
          "Một lát sau, hai chiếc móc chìa khóa đã làm xong.",
        ),
        s(
          "我觉得这两个钥匙链很有意思。",
          "Wǒ juéde zhè liǎng gè yàoshiliàn hěn yǒu yìsi.",
          "Tôi thấy hai chiếc móc chìa khóa này rất thú vị.",
        ),
      ],
      [
        s(
          "我给钥匙链都分了类，植物类、动物类、人物类、交通工具类、器物类，等等。",
          "Wǒ gěi yàoshiliàn dōu fēn le lèi, zhíwù lèi, dòngwù lèi, rénwù lèi, jiāotōng gōngjù lèi, qìwù lèi, děngděng.",
          "Tôi phân loại tất cả móc chìa khóa: loại thực vật, loại động vật, loại nhân vật, loại phương tiện giao thông, loại đồ vật, vân vân.",
        ),
        s(
          "我还要收集更多的钥匙链，也许有一天，我可以办一个小的钥匙链展览呢。",
          "Wǒ hái yào shōují gèng duō de yàoshiliàn, yěxǔ yǒu yī tiān, wǒ kěyǐ bàn yī gè xiǎo de yàoshiliàn zhǎnlǎn ne.",
          "Tôi còn muốn sưu tầm nhiều móc chìa khóa hơn, có thể một ngày nào đó, tôi sẽ tổ chức một triển lãm móc chìa khóa nhỏ.",
        ),
      ],
    ],
  },
];
