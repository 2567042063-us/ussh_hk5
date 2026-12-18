import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 23 · Bài 23";

/* 汉语阅读教程（第3版）第二册 – 第二十三课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "哈尔滨冰灯",
    titleVi: "Đèn băng Cáp Nhĩ Tân",
    paragraphs: [
      [
        s(
          "哈尔滨是中国东北一座美丽的大城市，被人们称作“冰城”。",
          "Hā’ěrbīn shì Zhōngguó dōngběi yī zuò měilì de dà chéngshì, bèi rénmen chēngzuò “Bīngchéng”.",
          "Cáp Nhĩ Tân là một thành phố lớn xinh đẹp ở Đông Bắc Trung Quốc, được người ta gọi là “Thành phố Băng”.",
        ),
        s(
          "这里每年冬天都要举办冰雪节。",
          "Zhèlǐ měi nián dōngtiān dōu yào jǔbàn bīngxuějié.",
          "Mỗi mùa đông ở đây đều tổ chức Lễ hội Băng tuyết.",
        ),
        s(
          "每到这个时候，冰雕艺术家们都会把他们丰富的想象力表现在一座座生动有趣的冰雕作品中。",
          "Měi dào zhège shíhou, bīngdiāo yìshùjiāmen dōu huì bǎ tāmen fēngfù de xiǎngxiànglì biǎoxiàn zài yī zuò zuò shēngdòng yǒuqù de bīngdiāo zuòpǐn zhōng.",
          "Mỗi khi đến lúc này, các nghệ sĩ điêu khắc băng đều thể hiện trí tưởng tượng phong phú của mình trong từng tác phẩm điêu khắc băng sinh động thú vị.",
        ),
        s(
          "在这里，人们能看到“长城”“故宫”“天坛”，还能找到“桂林山水”“苏州园林”“版纳风光”。",
          "Zài zhèlǐ, rénmen néng kàndào “Chángchéng” “Gùgōng” “Tiāntán”, hái néng zhǎodào “Guìlín shānshuǐ” “Sūzhōu yuánlín” “Bǎnnà fēngguāng”.",
          "Ở đây, người ta có thể thấy “Trường Thành”, “Cố Cung”, “Thiên Đàn”, còn có thể tìm thấy “non nước Quế Lâm”, “vườn Tô Châu”, “phong cảnh Bản Nạp”.",
        ),
        s(
          "一盏盏冰灯，组成了一个七彩的世界。",
          "Yī zhǎn zhǎn bīngdēng, zǔchéng le yī gè qīcǎi de shìjiè.",
          "Từng chiếc đèn băng tạo thành một thế giới bảy sắc.",
        ),
        s(
          "一座座冰雕，展现出了一片晶莹的艺术天地。",
          "Yī zuò zuò bīngdiāo, zhǎnxiàn chū le yī piàn jīngyíng de yìshù tiāndì.",
          "Từng tác phẩm điêu khắc băng bày ra một thế giới nghệ thuật lấp lánh trong suốt.",
        ),
      ],
      [
        s(
          "哈尔滨人喜爱冰雪，他们把冰雪看作是大自然给他们的礼物，也是展现自己才华的材料。",
          "Hā’ěrbīn rén xǐ’ài bīngxuě, tāmen bǎ bīngxuě kànzuò shì dàzìrán gěi tāmen de lǐwù, yě shì zhǎnxiàn zìjǐ cáihuá de cáiliào.",
          "Người Cáp Nhĩ Tân yêu băng tuyết, họ coi băng tuyết là món quà thiên nhiên dành cho mình, cũng là chất liệu để thể hiện tài hoa của bản thân.",
        ),
        s(
          "参加冰雕制作的，有艺术家，也有不少青年学生。",
          "Cānjiā bīngdiāo zhìzuò de, yǒu yìshùjiā, yě yǒu bù shǎo qīngnián xuésheng.",
          "Người tham gia làm điêu khắc băng có nghệ sĩ, cũng có không ít học sinh sinh viên trẻ.",
        ),
        s(
          "在他们的手中，又硬又冷的冰雪好像有了生气，有了灵性。",
          "Zài tāmen de shǒu zhōng, yòu yìng yòu lěng de bīngxuě hǎoxiàng yǒu le shēngqì, yǒu le língxìng.",
          "Trong tay họ, băng tuyết vừa cứng vừa lạnh dường như có sức sống, có linh tính.",
        ),
        s(
          "一座座冰雕表达了创作者的心声和情感，也美化了冰城人的生活。",
          "Yī zuò zuò bīngdiāo biǎodá le chuàngzuòzhě de xīnshēng hé qínggǎn, yě měihuà le Bīngchéng rén de shēnghuó.",
          "Từng tác phẩm điêu khắc băng thể hiện tiếng lòng và tình cảm của người sáng tạo, cũng làm đẹp cuộc sống của người dân Thành phố Băng.",
        ),
      ],
      [
        s(
          "冰灯、冰雕已经成为冰城人特有的艺术表现形式。",
          "Bīngdēng, bīngdiāo yǐjīng chéngwéi Bīngchéng rén tèyǒu de yìshù biǎoxiàn xíngshì.",
          "Đèn băng, điêu khắc băng đã trở thành hình thức biểu đạt nghệ thuật đặc trưng của người dân Thành phố Băng.",
        ),
        s(
          "傍晚，当你走在这座城市的大街上，你会看到一座座冰灯和冰雕在雪中发出多彩、温暖的灯光，你会感到冬天的冰城是那么美丽。",
          "Bàngwǎn, dāng nǐ zǒu zài zhè zuò chéngshì de dàjiē shàng, nǐ huì kàndào yī zuò zuò bīngdēng hé bīngdiāo zài xuě zhōng fāchū duōcǎi, wēnnuǎn de dēngguāng, nǐ huì gǎndào dōngtiān de Bīngchéng shì nàme měilì.",
          "Vào buổi chiều tối, khi bạn đi trên đại lộ của thành phố này, bạn sẽ thấy từng chiếc đèn băng và tác phẩm điêu khắc băng tỏa ra ánh sáng nhiều màu, ấm áp giữa tuyết, bạn sẽ cảm thấy Thành phố Băng mùa đông đẹp biết bao.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "秦始皇陵兵马俑",
    titleVi: "Binh mã dũng lăng Tần Thủy Hoàng",
    paragraphs: [
      [
        s(
          "秦始皇是中国历史上第一个皇帝。",
          "Qín Shǐhuáng shì Zhōngguó lìshǐ shàng dì yī gè huángdì.",
          "Tần Thủy Hoàng là vị hoàng đế đầu tiên trong lịch sử Trung Quốc.",
        ),
        s(
          "他的陵墓位于西安市城东30公里处。",
          "Tā de língmù wèiyú Xī’ān Shì chéng dōng sānshí gōnglǐ chù.",
          "Lăng mộ của ông nằm cách phía đông thành phố Tây An 30 km.",
        ),
        s(
          "1974年春天，当地的农民在秦始皇陵东面1.5公里的地方打井时发现了一些与真人真马一样大小的兵马俑。",
          "Yī jiǔ qī sì nián chūntiān, dāngdì de nóngmín zài Qín Shǐhuáng Líng dōngmiàn yī diǎn wǔ gōnglǐ de dìfang dǎ jǐng shí fāxiàn le yīxiē yǔ zhēnrén zhēnmǎ yīyàng dàxiǎo de bīngmǎyǒng.",
          "Mùa xuân năm 1974, nông dân địa phương khi đào giếng ở nơi cách phía đông lăng Tần Thủy Hoàng 1,5 km đã phát hiện một số tượng binh mã có kích thước bằng người thật ngựa thật.",
        ),
        s(
          "开始时，人们并不知道这些兵马俑是什么时候做的，也不知道是为什么人做的。",
          "Kāishǐ shí, rénmen bìng bù zhīdào zhèxiē bīngmǎyǒng shì shénme shíhou zuò de, yě bù zhīdào shì wèi shénme rén zuò de.",
          "Lúc đầu, người ta hoàn toàn không biết những tượng binh mã này làm vào lúc nào, cũng không biết làm cho ai.",
        ),
        s(
          "后来经过考古专家的研究，最后确认这些兵马俑是秦始皇陵的陪葬物。",
          "Hòulái jīngguò kǎogǔ zhuānjiā de yánjiū, zuìhòu quèrèn zhèxiē bīngmǎyǒng shì Qín Shǐhuáng Líng de péizàngwù.",
          "Sau đó, qua nghiên cứu của các chuyên gia khảo cổ, cuối cùng xác nhận những tượng binh mã này là vật bồi táng của lăng Tần Thủy Hoàng.",
        ),
        s(
          "从此，这些埋藏在地下两千多年的珍贵文物被挖掘出来，并且建成了秦始皇陵兵马俑博物馆。",
          "Cóngcǐ, zhèxiē máicáng zài dìxià liǎngqiān duō nián de zhēnguì wénwù bèi wājué chūlái, bìngqiě jiànchéng le Qín Shǐhuáng Líng Bīngmǎyǒng Bówùguǎn.",
          "Từ đó, những di vật quý giá bị chôn dưới đất hơn hai nghìn năm này được khai quật, đồng thời xây dựng nên Bảo tàng Binh mã dũng lăng Tần Thủy Hoàng.",
        ),
      ],
      [
        s(
          "博物馆由一号坑、二号坑、三号坑和兵马俑坑组成。",
          "Bówùguǎn yóu yī hào kēng, èr hào kēng, sān hào kēng hé bīngmǎyǒng kēng zǔchéng.",
          "Bảo tàng gồm hố số một, hố số hai, hố số ba và hố binh mã dũng.",
        ),
        s(
          "这里展出的陶武士俑和兵马俑共有8000多个。",
          "Zhèlǐ zhǎnchū de táo wǔshì yǒng hé bīngmǎyǒng gòng yǒu bāqiān duō gè.",
          "Tượng võ sĩ và tượng binh mã bằng gốm được trưng bày ở đây có hơn 8000 tượng.",
        ),
        s(
          "它们都与真人大小差不多，排着整齐的队伍，身穿不同服装，手拿各种兵器，气势十分壮观。",
          "Tāmen dōu yǔ zhēnrén dàxiǎo chàbuduō, páizhe zhěngqí de duìwu, shēn chuān bùtóng fúzhuāng, shǒu ná gèzhǒng bīngqì, qìshì shífēn zhuàngguān.",
          "Chúng đều có kích thước gần bằng người thật, xếp thành hàng ngũ chỉnh tề, mặc trang phục khác nhau, tay cầm các loại binh khí, khí thế vô cùng hùng vĩ.",
        ),
      ],
      [
        s(
          "1987年秦始皇陵及兵马俑坑被联合国教科文组织批准列入《世界遗产名录》。",
          "Yī jiǔ bā qī nián Qín Shǐhuáng Líng jí bīngmǎyǒng kēng bèi Liánhéguó Jiàokēwén Zǔzhī pīzhǔn lièrù 《Shìjiè Yíchǎn Mínglù》.",
          "Năm 1987, lăng Tần Thủy Hoàng và các hố binh mã dũng được UNESCO phê chuẩn đưa vào 《Danh mục Di sản Thế giới》.",
        ),
      ],
    ],
  },
];
