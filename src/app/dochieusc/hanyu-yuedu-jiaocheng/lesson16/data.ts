import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});
export const LESSON_TITLE_VI = "Lesson 16 · Bài 16";

/* 汉语阅读教程（第3版）第二册 – 第十六课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "北京的四合院",
    titleVi: "Tứ hợp viện ở Bắc Kinh",
    paragraphs: [
      [
        s(
          "四合院是老北京的主要建筑形式。",
          "Sìhéyuàn shì lǎo Běijīng de zhǔyào jiànzhù xíngshì.",
          "Tứ hợp viện là kiểu kiến trúc chủ yếu của Bắc Kinh xưa.",
        ),
      ],
      [
        s(
          "四合院是由东、南、西、北四面房子围起来形成的院落住宅。",
          "Sìhéyuàn shì yóu dōng, nán, xī, běi sì miàn fángzi wéi qǐlái xíngchéng de yuànluò zhùzhái.",
          "Tứ hợp viện là nhà ở dạng sân do bốn phía đông, nam, tây, bắc có nhà vây quanh tạo thành.",
        ),
        s(
          "它是封闭的，对外只有一个大门，非常适合一家人居住。",
          "Tā shì fēngbì de, duì wài zhǐyǒu yī gè dàmén, fēicháng shìhé yī jiā rén jūzhù.",
          "Nó khép kín, ra bên ngoài chỉ có một cổng lớn, rất thích hợp cho một gia đình sinh sống.",
        ),
        s(
          "四合院里四周的房屋各自独立，房子的门都向院内开。",
          "Sìhéyuàn lǐ sìzhōu de fángwū gèzì dúlì, fángzi de mén dōu xiàng yuàn nèi kāi.",
          "Các căn nhà xung quanh trong tứ hợp viện đều độc lập, cửa nhà đều mở vào trong sân.",
        ),
        s(
          "四合院中，北面的房子最好，叫作正房，是家中的长辈居住的地方。",
          "Sìhéyuàn zhōng, běimiàn de fángzi zuì hǎo, jiàozuò zhèngfáng, shì jiāzhōng de zhǎngbèi jūzhù de dìfang.",
          "Trong tứ hợp viện, nhà phía bắc tốt nhất, gọi là chính phòng, là nơi bậc trưởng bối trong nhà ở.",
        ),
        s(
          "东西两边的房子比北房差一些，是晚辈们居住的地方。",
          "Dōng xī liǎngbiān de fángzi bǐ běifáng chà yīxiē, shì wǎnbèimen jūzhù de dìfang.",
          "Nhà hai bên đông tây kém hơn nhà phía bắc một chút, là nơi hàng con cháu ở.",
        ),
      ],
      [
        s(
          "四合院大小不一样，有的相差很大。",
          "Sìhéyuàn dàxiǎo bù yīyàng, yǒu de xiāngchà hěn dà.",
          "Tứ hợp viện lớn nhỏ không giống nhau, có cái chênh lệch rất nhiều.",
        ),
        s(
          "由四面房子围起一个院子是四合院的一个单元，有的四合院有四个或者五个这样的单元，多的还有九个单元的大四合院。",
          "Yóu sì miàn fángzi wéi qǐ yī gè yuànzi shì sìhéyuàn de yī gè dānyuán, yǒu de sìhéyuàn yǒu sì gè huòzhě wǔ gè zhèyàng de dānyuán, duō de hái yǒu jiǔ gè dānyuán de dà sìhéyuàn.",
          "Một sân được bốn phía nhà vây quanh là một đơn vị của tứ hợp viện, có tứ hợp viện có bốn hoặc năm đơn vị như vậy, nhiều thì còn có tứ hợp viện lớn tới chín đơn vị.",
        ),
      ],
      [
        s(
          "北京的四合院很讲究绿化。",
          "Běijīng de sìhéyuàn hěn jiǎngjiu lǜhuà.",
          "Tứ hợp viện ở Bắc Kinh rất chú trọng việc trồng cây xanh.",
        ),
        s(
          "院内的空地上常常种树，种花，种草。",
          "Yuàn nèi de kòngdì shàng chángcháng zhòng shù, zhòng huā, zhòng cǎo.",
          "Trên đất trống trong sân thường trồng cây, trồng hoa, trồng cỏ.",
        ),
        s(
          "一般在正房前左右两边各种两棵树，比如海棠树、石榴树、枣树等。",
          "Yībān zài zhèngfáng qián zuǒyòu liǎngbiān gè zhòng liǎng kē shù, bǐrú hǎitáng shù, shíliu shù, zǎo shù děng.",
          "Thường ở trước chính phòng, hai bên trái phải mỗi bên trồng hai cây, ví dụ cây hải đường, cây lựu, cây táo tàu…",
        ),
        s(
          "春天这些树会开出漂亮的花儿，夏天人们可以在树下乘凉，秋天树上结出很多水果。",
          "Chūntiān zhèxiē shù huì kāi chū piàoliang de huār, xiàtiān rénmen kěyǐ zài shù xià chéngliáng, qiūtiān shù shàng jiē chū hěn duō shuǐguǒ.",
          "Mùa xuân những cây này nở hoa đẹp, mùa hè mọi người có thể hóng mát dưới gốc cây, mùa thu trên cây kết nhiều trái.",
        ),
        s(
          "四合院中花草很多，有的大四合院还另有花园。",
          "Sìhéyuàn zhōng huācǎo hěn duō, yǒu de dà sìhéyuàn hái lìng yǒu huāyuán.",
          "Trong tứ hợp viện có rất nhiều hoa cỏ, có tứ hợp viện lớn còn có thêm vườn hoa riêng.",
        ),
        s(
          "每年春、夏、秋三季，园中的鲜花五颜六色，十分漂亮。",
          "Měi nián chūn, xià, qiū sān jì, yuán zhōng de xiānhuā wǔyán-liùsè, shífēn piàoliang.",
          "Mỗi năm ba mùa xuân, hạ, thu, hoa tươi trong vườn đủ màu sắc, vô cùng đẹp.",
        ),
      ],
      [
        s(
          "北京的四合院已经有几百年的历史了，它留给人们的不只是一座座建筑，而且还是宝贵的文化遗产。",
          "Běijīng de sìhéyuàn yǐjīng yǒu jǐ bǎi nián de lìshǐ le, tā liú gěi rénmen de bù zhǐshì yī zuò zuò jiànzhù, érqiě hái shì bǎoguì de wénhuà yíchǎn.",
          "Tứ hợp viện ở Bắc Kinh đã có lịch sử mấy trăm năm, thứ nó để lại cho mọi người không chỉ là từng công trình kiến trúc mà còn là di sản văn hóa quý báu.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "北京的胡同",
    titleVi: "Ngõ hẻm (hồ đồng) Bắc Kinh",
    paragraphs: [
      [
        s(
          "“胡同”这个词从中国古代的元朝开始就在北京使用了。",
          "“Hútòng” zhège cí cóng Zhōngguó gǔdài de Yuáncháo kāishǐ jiù zài Běijīng shǐyòng le.",
          "Từ “胡同” (hồ đồng) đã được dùng ở Bắc Kinh từ triều Nguyên thời cổ đại Trung Quốc.",
        ),
        s(
          "语言学家研究发现，“胡同”一词是汉语吸收了蒙古语“水井”的发音形成的。",
          "Yǔyánxuéjiā yánjiū fāxiàn, “hútòng” yī cí shì Hànyǔ xīshōu le Měnggǔyǔ “shuǐjǐng” de fāyīn xíngchéng de.",
          "Các nhà ngôn ngữ học nghiên cứu phát hiện, từ “胡同” là do tiếng Hán tiếp thu cách phát âm của từ “giếng nước” trong tiếng Mông Cổ mà hình thành.",
        ),
        s(
          "古时候北京缺水，在水井周围住着好多人家。",
          "Gǔ shíhou Běijīng quē shuǐ, zài shuǐjǐng zhōuwéi zhùzhe hǎo duō rénjiā.",
          "Thời xưa Bắc Kinh thiếu nước, quanh các giếng nước có rất nhiều hộ dân sinh sống.",
        ),
        s(
          "人们在盖房时会留出道路，住的人越多，道路就越长，胡同就这样慢慢形成了。",
          "Rénmen zài gài fáng shí huì liú chū dàolù, zhù de rén yuè duō, dàolù jiù yuè cháng, hútòng jiù zhèyàng mànmàn xíngchéng le.",
          "Khi xây nhà người ta chừa lại lối đi, người ở càng đông, lối đi càng dài, ngõ hẻm (hồ đồng) cứ thế dần dần hình thành.",
        ),
      ],
      [
        s(
          "胡同是北京特有的，大多数在紫禁城周围。",
          "Hútòng shì Běijīng tèyǒu de, dàduōshù zài Zǐjìnchéng zhōuwéi.",
          "Hồ đồng là nét đặc trưng của Bắc Kinh, phần lớn nằm quanh Tử Cấm Thành.",
        ),
        s(
          "北京有多少条胡同？",
          "Běijīng yǒu duōshao tiáo hútòng?",
          "Bắc Kinh có bao nhiêu ngõ hồ đồng?",
        ),
        s(
          "据统计，1944年北京有3200多条胡同。",
          "Jù tǒngjì, yī jiǔ sì sì nián Běijīng yǒu sānqiān èrbǎi duō tiáo hútòng.",
          "Theo thống kê, năm 1944 Bắc Kinh có hơn 3200 ngõ hồ đồng.",
        ),
        s(
          "70多年来，北京发生了巨大的变化，特别是最近30多年，高楼大厦越盖越多，胡同越来越少。",
          "Qīshí duō nián lái, Běijīng fāshēng le jùdà de biànhuà, tèbié shì zuìjìn sānshí duō nián, gāolóu dàshà yuè gài yuè duō, hútòng yuè lái yuè shǎo.",
          "Hơn 70 năm qua, Bắc Kinh có những thay đổi to lớn, đặc biệt hơn 30 năm gần đây, nhà cao tầng xây càng nhiều, hồ đồng càng ít đi.",
        ),
        s(
          "目前，在北京被叫作胡同的街大约只有1000条了，而且这个数字还在减少。",
          "Mùqián, zài Běijīng bèi jiàozuò hútòng de jiē dàyuē zhǐyǒu yīqiān tiáo le, érqiě zhège shùzì hái zài jiǎnshǎo.",
          "Hiện nay, ở Bắc Kinh những con phố được gọi là hồ đồng chỉ còn khoảng 1000 con, hơn nữa con số này vẫn đang giảm.",
        ),
      ],
      [
        s(
          "胡同是北京历史文化的重要组成部分。",
          "Hútòng shì Běijīng lìshǐ wénhuà de zhòngyào zǔchéng bùfen.",
          "Hồ đồng là bộ phận quan trọng của lịch sử văn hóa Bắc Kinh.",
        ),
        s(
          "那一条条胡同、一座座四合院、一个个门墩、一棵棵古树，都能讲出一个个故事来。",
          "Nà yī tiáo tiáo hútòng, yī zuò zuò sìhéyuàn, yī gè gè méndūn, yī kē kē gǔshù, dōu néng jiǎng chū yī gè gè gùshi lái.",
          "Từng con hồ đồng, từng tứ hợp viện, từng cái môn đôn (khối gỗ hoặc đá đỡ trục cửa), từng cây cổ thụ ấy, đều có thể kể ra từng câu chuyện.",
        ),
        s(
          "近些年，北京开办了“胡同游”，向人们展现老北京的历史。",
          "Jìn xiē nián, Běijīng kāibàn le “hútòng yóu”, xiàng rénmen zhǎnxiàn lǎo Běijīng de lìshǐ.",
          "Những năm gần đây, Bắc Kinh mở các tour “du lịch hồ đồng”, giới thiệu lịch sử Bắc Kinh xưa cho mọi người.",
        ),
        s(
          "专家们说：“保护胡同和四合院，就是保护北京城的完整。”",
          "Zhuānjiāmen shuō: “Bǎohù hútòng hé sìhéyuàn, jiùshì bǎohù Běijīng chéng de wánzhěng.”",
          "Các chuyên gia nói: “Bảo vệ hồ đồng và tứ hợp viện chính là bảo vệ sự toàn vẹn của thành Bắc Kinh.”",
        ),
      ],
    ],
  },
];
