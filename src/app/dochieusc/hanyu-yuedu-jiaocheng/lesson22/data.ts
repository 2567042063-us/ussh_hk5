import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 22 · Bài 22";

/* 汉语阅读教程（第3版）第二册 – 第二十二课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "中国国际广播电台",
    titleVi: "Đài Phát thanh Quốc tế Trung Quốc",
    paragraphs: [
      [
        s(
          "中国国际广播电台是中国向全世界广播的国家广播电台，它的英文名字是China Radio International（CRI）。",
          "Zhōngguó Guójì Guǎngbō Diàntái shì Zhōngguó xiàng quán shìjiè guǎngbō de guójiā guǎngbō diàntái, tā de Yīngwén míngzi shì China Radio International (CRI).",
          "Đài Phát thanh Quốc tế Trung Quốc là đài phát thanh quốc gia của Trung Quốc phát sóng ra toàn thế giới, tên tiếng Anh là China Radio International (CRI).",
        ),
        s(
          "中国国际广播电台成立于1941年。",
          "Zhōngguó Guójì Guǎngbō Diàntái chénglì yú yī jiǔ sì yī nián.",
          "Đài được thành lập năm 1941.",
        ),
        s(
          "现在它每天用英、法、日、俄、阿拉伯、西班牙等61种外语和汉语普通话及4种方言向全世界广播，每天的播出时间共计2000多个小时。",
          "Xiànzài tā měitiān yòng Yīng, Fǎ, Rì, È, Ālābó, Xībānyá děng liùshíyī zhǒng wàiyǔ hé Hànyǔ pǔtōnghuà jí sì zhǒng fāngyán xiàng quán shìjiè guǎngbō, měitiān de bōchū shíjiān gòngjì liǎngqiān duō gè xiǎoshí.",
          "Hiện nay mỗi ngày đài phát sóng ra toàn thế giới bằng 61 ngoại ngữ như Anh, Pháp, Nhật, Nga, Ả Rập, Tây Ban Nha…, cùng tiếng Hán phổ thông và 4 phương ngữ, tổng thời gian phát sóng mỗi ngày hơn 2000 giờ.",
        ),
        s(
          "它的网站“国际在线”有43种文字、61种语言音频节目，是中国语种最多的网站。",
          "Tā de wǎngzhàn “Guójì Zàixiàn” yǒu sìshísān zhǒng wénzì, liùshíyī zhǒng yǔyán yīnpín jiémù, shì Zhōngguó yǔzhǒng zuì duō de wǎngzhàn.",
          "Trang web “Quốc tế trực tuyến” của đài có 43 loại văn tự, chương trình âm thanh bằng 61 ngôn ngữ, là trang web có nhiều ngôn ngữ nhất ở Trung Quốc.",
        ),
        s(
          "中国国际广播电台已经成为世界上有较大影响的国际广播电台之一。",
          "Zhōngguó Guójì Guǎngbō Diàntái yǐjīng chéngwéi shìjiè shàng yǒu jiào dà yǐngxiǎng de guójì guǎngbō diàntái zhī yī.",
          "Đài Phát thanh Quốc tế Trung Quốc đã trở thành một trong những đài phát thanh quốc tế có ảnh hưởng khá lớn trên thế giới.",
        ),
      ],
      [
        s(
          "中国国际广播电台播出的节目十分丰富，除了新闻节目以外，还有音乐、汉语教学、中国文化介绍等各种节目。",
          "Zhōngguó Guójì Guǎngbō Diàntái bōchū de jiémù shífēn fēngfù, chúle xīnwén jiémù yǐwài, hái yǒu yīnyuè, Hànyǔ jiàoxué, Zhōngguó wénhuà jièshào děng gèzhǒng jiémù.",
          "Chương trình do Đài Phát thanh Quốc tế Trung Quốc phát sóng rất phong phú, ngoài tin tức còn có các chương trình âm nhạc, dạy tiếng Hán, giới thiệu văn hóa Trung Quốc…",
        ),
        s(
          "此外，它还经常举办由听众参加的各种知识性、娱乐性的活动。",
          "Cǐwài, tā hái jīngcháng jǔbàn yóu tīngzhòng cānjiā de gèzhǒng zhīshixìng, yúlèxìng de huódòng.",
          "Ngoài ra, đài còn thường tổ chức các hoạt động mang tính kiến thức, giải trí có thính giả tham gia.",
        ),
        s(
          "它已经成为世界人民认识中国、了解中国的一个窗口。",
          "Tā yǐjīng chéngwéi shìjiè rénmín rènshi Zhōngguó, liǎojiě Zhōngguó de yī gè chuāngkǒu.",
          "Đài đã trở thành một cửa sổ để người dân thế giới nhận biết và tìm hiểu Trung Quốc.",
        ),
        s(
          "通过它，世界各地的听众可以了解中国各方面的情况，可以欣赏中国的民族音乐，可以学习汉语，还可以了解中国的历史、现状以及中华文化。",
          "Tōngguò tā, shìjiè gèdì de tīngzhòng kěyǐ liǎojiě Zhōngguó gè fāngmiàn de qíngkuàng, kěyǐ xīnshǎng Zhōngguó de mínzú yīnyuè, kěyǐ xuéxí Hànyǔ, hái kěyǐ liǎojiě Zhōngguó de lìshǐ, xiànzhuàng yǐjí Zhōnghuá wénhuà.",
          "Thông qua đài, thính giả khắp nơi trên thế giới có thể tìm hiểu tình hình các mặt của Trung Quốc, thưởng thức âm nhạc dân tộc Trung Quốc, học tiếng Hán, còn có thể tìm hiểu lịch sử, hiện trạng và văn hóa Trung Hoa.",
        ),
      ],
      [
        s(
          "中国国际广播电台在国内外有大量的听众，每年它都能收到来自世界180多个国家和地区的几百万封听众来信和电子邮件。",
          "Zhōngguó Guójì Guǎngbō Diàntái zài guónèiwài yǒu dàliàng de tīngzhòng, měi nián tā dōu néng shōudào láizì shìjiè yībǎi bāshí duō gè guójiā hé dìqū de jǐ bǎi wàn fēng tīngzhòng láixìn hé diànzǐ yóujiàn.",
          "Đài Phát thanh Quốc tế Trung Quốc có lượng lớn thính giả trong và ngoài nước, mỗi năm đều nhận được vài triệu thư và email của thính giả từ hơn 180 quốc gia và khu vực trên thế giới.",
        ),
        s(
          "听众们称赞中国国际广播电台是“中国的空中大使”，是中外人民之间的“友谊桥梁”。",
          "Tīngzhòngmen chēngzàn Zhōngguó Guójì Guǎngbō Diàntái shì “Zhōngguó de kōngzhōng dàshǐ”, shì zhōngwài rénmín zhījiān de “yǒuyì qiáoliáng”.",
          "Thính giả khen ngợi Đài Phát thanh Quốc tế Trung Quốc là “đại sứ trên không của Trung Quốc”, là “cầu nối hữu nghị” giữa nhân dân Trung Quốc và nước ngoài.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "中央人民广播电台",
    titleVi: "Đài Phát thanh Nhân dân Trung ương",
    paragraphs: [
      [
        s(
          "中央人民广播电台是中华人民共和国国家广播电台，英文名是China National Radio（CNR）。",
          "Zhōngyāng Rénmín Guǎngbō Diàntái shì Zhōnghuá Rénmín Gònghéguó guójiā guǎngbō diàntái, Yīngwén míng shì China National Radio (CNR).",
          "Đài Phát thanh Nhân dân Trung ương là đài phát thanh quốc gia của nước Cộng hòa Nhân dân Trung Hoa, tên tiếng Anh là China National Radio (CNR).",
        ),
        s(
          "它成立于1940年，当时叫“延安新华广播电台”。",
          "Tā chénglì yú yī jiǔ sì líng nián, dāngshí jiào “Yán’ān Xīnhuá Guǎngbō Diàntái”.",
          "Đài thành lập năm 1940, lúc đó gọi là “Đài Phát thanh Tân Hoa Diên An”.",
        ),
        s(
          "1949年正式定名为中央人民广播电台。",
          "Yī jiǔ sì jiǔ nián zhèngshì dìngmíng wéi Zhōngyāng Rénmín Guǎngbō Diàntái.",
          "Năm 1949 chính thức đặt tên là Đài Phát thanh Nhân dân Trung ương.",
        ),
      ],
      [
        s(
          "中央人民广播电台现在共有“中国之声”“经济之声”“音乐之声”“都市之声”“中华之声”“神州之声”“华夏之声”“民族之声”“文艺之声”“老年之声”等16套节目，覆盖全国，每天播音300多个小时。",
          "Zhōngyāng Rénmín Guǎngbō Diàntái xiànzài gòng yǒu “Zhōngguó zhī shēng” “Jīngjì zhī shēng” “Yīnyuè zhī shēng” “Dūshì zhī shēng” “Zhōnghuá zhī shēng” “Shénzhōu zhī shēng” “Huáxià zhī shēng” “Mínzú zhī shēng” “Wényì zhī shēng” “Lǎonián zhī shēng” děng shíliù tào jiémù, fùgài quánguó, měitiān bōyīn sānbǎi duō gè xiǎoshí.",
          "Đài Phát thanh Nhân dân Trung ương hiện có 16 kênh chương trình như “Tiếng nói Trung Quốc”, “Tiếng nói Kinh tế”, “Tiếng nói Âm nhạc”, “Tiếng nói Đô thị”, “Tiếng nói Trung Hoa”, “Tiếng nói Thần Châu”, “Tiếng nói Hoa Hạ”, “Tiếng nói Dân tộc”, “Tiếng nói Văn nghệ”, “Tiếng nói Người cao tuổi”…, phủ sóng toàn quốc, mỗi ngày phát sóng hơn 300 giờ.",
        ),
        s(
          "这16套节目各有特色，如“中国之声”以综合新闻信息节目为主，“经济之声”主要内容为财经资讯，“音乐之声”面向喜爱流行音乐的听众，“都市之声”的内容大都与都市人生活密切相关，“神州之声”“华夏之声”和“民族之声”主要是对港澳台地区和少数民族地区的广播，“文艺之声”主要播出语言类文艺节目，“老年之声”是老年人的精神文化家园。",
          "Zhè shíliù tào jiémù gè yǒu tèsè, rú “Zhōngguó zhī shēng” yǐ zōnghé xīnwén xìnxī jiémù wéi zhǔ, “Jīngjì zhī shēng” zhǔyào nèiróng wéi cáijīng zīxùn, “Yīnyuè zhī shēng” miànxiàng xǐ’ài liúxíng yīnyuè de tīngzhòng, “Dūshì zhī shēng” de nèiróng dàdōu yǔ dūshìrén shēnghuó mìqiè xiāngguān, “Shénzhōu zhī shēng” “Huáxià zhī shēng” hé “Mínzú zhī shēng” zhǔyào shì duì Gǎng Ào Tái dìqū hé shǎoshù mínzú dìqū de guǎngbō, “Wényì zhī shēng” zhǔyào bōchū yǔyánlèi wényì jiémù, “Lǎonián zhī shēng” shì lǎoniánrén de jīngshén wénhuà jiāyuán.",
          "Mười sáu kênh này đều có nét riêng, như “Tiếng nói Trung Quốc” chủ yếu là chương trình tin tức tổng hợp, “Tiếng nói Kinh tế” nội dung chính là thông tin tài chính kinh tế, “Tiếng nói Âm nhạc” hướng đến thính giả yêu nhạc đại chúng, nội dung “Tiếng nói Đô thị” phần lớn liên quan mật thiết đến đời sống người thành thị, “Tiếng nói Thần Châu”, “Tiếng nói Hoa Hạ” và “Tiếng nói Dân tộc” chủ yếu phát sóng cho khu vực Hồng Kông, Ma Cao, Đài Loan và vùng dân tộc thiểu số, “Tiếng nói Văn nghệ” chủ yếu phát các chương trình văn nghệ dạng lời nói, “Tiếng nói Người cao tuổi” là mái nhà tinh thần văn hóa của người cao tuổi.",
        ),
        s(
          "中央人民广播电台的网站中国广播网是全国最大的音频网站，并拥有网络电台“银河台”。",
          "Zhōngyāng Rénmín Guǎngbō Diàntái de wǎngzhàn Zhōngguó Guǎngbō Wǎng shì quánguó zuì dà de yīnpín wǎngzhàn, bìng yōngyǒu wǎngluò diàntái “Yínhé Tái”.",
          "Trang web của đài, Mạng Phát thanh Trung Quốc, là trang web âm thanh lớn nhất cả nước, đồng thời sở hữu đài phát thanh trực tuyến “Ngân Hà Đài”.",
        ),
      ],
      [
        s(
          "中央人民广播电台有不少听众喜欢的节目，比如《新闻和报纸摘要》《新闻纵横》《体育天地》《新鲜早世界》《天下财经》《中国经济报道》《名家书场》《戏曲舞台》等。",
          "Zhōngyāng Rénmín Guǎngbō Diàntái yǒu bù shǎo tīngzhòng xǐhuan de jiémù, bǐrú 《Xīnwén hé Bàozhǐ Zhāiyào》《Xīnwén Zònghéng》《Tǐyù Tiāndì》《Xīnxiān Zǎo Shìjiè》《Tiānxià Cáijīng》《Zhōngguó Jīngjì Bàodào》《Míngjiā Shūchǎng》《Xìqǔ Wǔtái》 děng.",
          "Đài Phát thanh Nhân dân Trung ương có không ít chương trình được thính giả yêu thích, ví dụ 《Tin tức và Điểm báo》, 《Tin tức đa chiều》, 《Thế giới thể thao》, 《Thế giới buổi sáng tươi mới》, 《Tài chính thiên hạ》, 《Tin kinh tế Trung Quốc》, 《Sân khấu kể chuyện danh gia》, 《Sân khấu hí khúc》…",
        ),
      ],
      [
        s(
          "中央人民广播电台有大量的听众，它是中国最重要的、最具有影响力的大众传媒之一。",
          "Zhōngyāng Rénmín Guǎngbō Diàntái yǒu dàliàng de tīngzhòng, tā shì Zhōngguó zuì zhòngyào de, zuì jùyǒu yǐngxiǎnglì de dàzhòng chuánméi zhī yī.",
          "Đài Phát thanh Nhân dân Trung ương có lượng thính giả lớn, là một trong những phương tiện truyền thông đại chúng quan trọng nhất, có sức ảnh hưởng nhất của Trung Quốc.",
        ),
      ],
    ],
  },
];
