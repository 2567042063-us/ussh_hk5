import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 18 · Bài 18";

/* 汉语阅读教程（第3版）第二册 – 第十八课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "北京首都国际机场",
    titleVi: "Sân bay quốc tế Thủ đô Bắc Kinh",
    paragraphs: [
      [
        s(
          "北京首都国际机场位于北京市的东北郊，距市中心20多公里，现共有三座航站楼——T1、T2和T3。",
          "Běijīng Shǒudū Guójì Jīchǎng wèiyú Běijīng Shì de dōngběi jiāo, jù shì zhōngxīn èrshí duō gōnglǐ, xiàn gòng yǒu sān zuò hángzhànlóu — T1, T2 hé T3.",
          "Sân bay quốc tế Thủ đô Bắc Kinh nằm ở vùng ngoại ô đông bắc thành phố Bắc Kinh, cách trung tâm thành phố hơn 20 km, hiện có tổng cộng ba nhà ga — T1, T2 và T3.",
        ),
        s(
          "其中T3航站楼于2004年开始建设，2008年2月29日开始使用。",
          "Qízhōng T3 hángzhànlóu yú èr líng líng sì nián kāishǐ jiànshè, èr líng líng bā nián èr yuè èrshíjiǔ rì kāishǐ shǐyòng.",
          "Trong đó nhà ga T3 bắt đầu xây dựng năm 2004, đưa vào sử dụng ngày 29 tháng 2 năm 2008.",
        ),
        s(
          "T3航站楼南北长2900米，宽790米，高45米，总建筑面积98.6万平方米，是目前世界上最大的单体航站楼。",
          "T3 hángzhànlóu nánběi cháng liǎngqiān jiǔbǎi mǐ, kuān qībǎi jiǔshí mǐ, gāo sìshíwǔ mǐ, zǒng jiànzhù miànjī jiǔshíbā diǎn liù wàn píngfāngmǐ, shì mùqián shìjiè shàng zuì dà de dāntǐ hángzhànlóu.",
          "Nhà ga T3 dài 2900 mét theo hướng nam bắc, rộng 790 mét, cao 45 mét, tổng diện tích xây dựng 986.000 mét vuông, là nhà ga nguyên khối lớn nhất thế giới hiện nay.",
        ),
      ],
      [
        s(
          "T3航站楼分T3C、T3D和T3E三个区。",
          "T3 hángzhànlóu fēn T3C, T3D hé T3E sān gè qū.",
          "Nhà ga T3 chia thành ba khu T3C, T3D và T3E.",
        ),
        s(
          "其中T3C区用于国内、国际及中国香港、澳门、台湾地区乘机手续办理，国内出发及国内、国际行李提取；T3E区用于国际及中国香港、澳门等地区的出发和到达；而T3D区用于国际包机服务。",
          "Qízhōng T3C qū yòngyú guónèi, guójì jí Zhōngguó Xiānggǎng, Àomén, Táiwān dìqū chéng jī shǒuxù bànlǐ, guónèi chūfā jí guónèi, guójì xíngli tíqǔ; T3E qū yòngyú guójì jí Zhōngguó Xiānggǎng, Àomén děng dìqū de chūfā hé dàodá; ér T3D qū yòngyú guójì bāojī fúwù.",
          "Trong đó khu T3C dùng để làm thủ tục lên máy bay các chuyến nội địa, quốc tế và Hồng Kông, Ma Cao, Đài Loan (Trung Quốc), nhận hành lý chuyến đi nội địa và hành lý nội địa, quốc tế; khu T3E dùng cho chuyến đi và đến quốc tế và Hồng Kông, Ma Cao…; còn khu T3D dùng cho dịch vụ bay thuê chuyến quốc tế.",
        ),
      ],
      [
        s(
          "在T3航站楼办理乘机手续非常方便。",
          "Zài T3 hángzhànlóu bànlǐ chéng jī shǒuxù fēicháng fāngbiàn.",
          "Làm thủ tục lên máy bay ở nhà ga T3 rất thuận tiện.",
        ),
        s(
          "需要办理海关申报手续的乘客可先到T3C四层大厅海关申报柜台办理，然后去各航空公司的柜台办理行李托运手续。",
          "Xūyào bànlǐ hǎiguān shēnbào shǒuxù de chéngkè kě xiān dào T3C sì céng dàtīng hǎiguān shēnbào guìtái bànlǐ, ránhòu qù gè hángkōng gōngsī de guìtái bànlǐ xíngli tuōyùn shǒuxù.",
          "Hành khách cần làm thủ tục khai báo hải quan có thể đến quầy khai báo hải quan ở sảnh tầng 4 khu T3C trước, sau đó đến quầy của các hãng hàng không để làm thủ tục ký gửi hành lý.",
        ),
        s(
          "不需要办理海关申报手续的乘客，可以直接去各航空公司的柜台办理登机手续。",
          "Bù xūyào bànlǐ hǎiguān shēnbào shǒuxù de chéngkè, kěyǐ zhíjiē qù gè hángkōng gōngsī de guìtái bànlǐ dēngjī shǒuxù.",
          "Hành khách không cần khai báo hải quan có thể đến thẳng quầy của các hãng hàng không để làm thủ tục lên máy bay.",
        ),
      ],
      [
        s(
          "T3航站楼的行李处理采用了世界上最先进的技术，乘客的行李从飞机到行李提取处，国内航班的平均时间为10分钟，国际航班的平均时间为20分钟，大大减少了乘客等候提取行李的时间。",
          "T3 hángzhànlóu de xíngli chǔlǐ cǎiyòng le shìjiè shàng zuì xiānjìn de jìshù, chéngkè de xíngli cóng fēijī dào xíngli tíqǔchù, guónèi hángbān de píngjūn shíjiān wéi shí fēnzhōng, guójì hángbān de píngjūn shíjiān wéi èrshí fēnzhōng, dàdà jiǎnshǎo le chéngkè děnghòu tíqǔ xíngli de shíjiān.",
          "Việc xử lý hành lý ở nhà ga T3 áp dụng công nghệ tiên tiến nhất thế giới, hành lý của hành khách từ máy bay đến nơi nhận hành lý, chuyến bay nội địa trung bình 10 phút, chuyến bay quốc tế trung bình 20 phút, giảm đáng kể thời gian hành khách chờ nhận hành lý.",
        ),
      ],
      [
        s(
          "T3航站楼还为乘客提供十分方便的商业服务。",
          "T3 hángzhànlóu hái wèi chéngkè tígōng shífēn fāngbiàn de shāngyè fúwù.",
          "Nhà ga T3 còn cung cấp cho hành khách các dịch vụ thương mại rất thuận tiện.",
        ),
        s(
          "这里有银行、外币兑换处、宾馆服务处、商务中心、免税品商店，还有中西正餐、快餐，咖啡厅、茶馆儿等，可以满足不同国家、不同地区乘客的多种需求。",
          "Zhèlǐ yǒu yínháng, wàibì duìhuànchù, bīnguǎn fúwùchù, shāngwù zhōngxīn, miǎnshuìpǐn shāngdiàn, hái yǒu Zhōng-Xī zhèngcān, kuàicān, kāfēitīng, cháguǎnr děng, kěyǐ mǎnzú bùtóng guójiā, bùtóng dìqū chéngkè de duō zhǒng xūqiú.",
          "Ở đây có ngân hàng, quầy đổi ngoại tệ, quầy dịch vụ khách sạn, trung tâm thương vụ, cửa hàng miễn thuế, còn có bữa ăn chính kiểu Trung và Tây, đồ ăn nhanh, quán cà phê, quán trà…, có thể đáp ứng nhiều nhu cầu của hành khách ở các nước, các vùng khác nhau.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "旅客登机程序",
    titleVi: "Quy trình lên máy bay của hành khách",
    paragraphs: [
      [
        s(
          "乘坐国际航班旅行的旅客登机程序如下：",
          "Chéngzuò guójì hángbān lǚxíng de lǚkè dēngjī chéngxù rúxià:",
          "Quy trình lên máy bay của hành khách đi chuyến bay quốc tế như sau:",
        ),
      ],
      [
        s("1. 海关申报", "1. Hǎiguān shēnbào", "1. Khai báo hải quan"),
        s(
          "旅客需要填写《中华人民共和国海关出境旅客行李物品申报单》。在《申报单》中选择“否”的旅客，可以选择“无申报通道”（绿色通道）；在《申报单》申报事项中选择“是”的旅客，应在《申报单》相关项目中详细填写所携物品的品名、数量、型号等内容，并选择“申报通道”（红色通道）通关。",
          "Lǚkè xūyào tiánxiě 《Zhōnghuá Rénmín Gònghéguó Hǎiguān Chūjìng Lǚkè Xíngli Wùpǐn Shēnbàodān》. Zài 《Shēnbàodān》 zhōng xuǎnzé “fǒu” de lǚkè, kěyǐ xuǎnzé “wú shēnbào tōngdào” (lǜsè tōngdào); zài 《Shēnbàodān》 shēnbào shìxiàng zhōng xuǎnzé “shì” de lǚkè, yīng zài 《Shēnbàodān》 xiāngguān xiàngmù zhōng xiángxì tiánxiě suǒ xié wùpǐn de pǐnmíng, shùliàng, xínghào děng nèiróng, bìng xuǎnzé “shēnbào tōngdào” (hóngsè tōngdào) tōngguān.",
          "Hành khách cần điền 《Tờ khai hành lý vật phẩm của hành khách xuất cảnh – Hải quan nước Cộng hòa Nhân dân Trung Hoa》. Hành khách chọn “Không” trong tờ khai có thể chọn “lối không khai báo” (lối xanh); hành khách chọn “Có” ở mục khai báo trong tờ khai thì phải điền chi tiết tên hàng, số lượng, mẫu mã… của vật phẩm mang theo vào các mục liên quan trong tờ khai, và chọn “lối khai báo” (lối đỏ) để thông quan.",
        ),
      ],
      [
        s(
          "2. 行李托运，换登机牌",
          "2. Xíngli tuōyùn, huàn dēngjīpái",
          "2. Ký gửi hành lý, đổi thẻ lên máy bay",
        ),
        s(
          "凭机票及本人有效护照、签证到相应值机柜台办理乘机和行李托运手续，领取登机牌。",
          "Píng jīpiào jí běnrén yǒuxiào hùzhào, qiānzhèng dào xiāngyìng zhíjī guìtái bànlǐ chéng jī hé xíngli tuōyùn shǒuxù, lǐngqǔ dēngjīpái.",
          "Dựa vào vé máy bay cùng hộ chiếu, thị thực hợp lệ của bản thân đến quầy làm thủ tục tương ứng để làm thủ tục lên máy bay và ký gửi hành lý, nhận thẻ lên máy bay.",
        ),
      ],
      [
        s("3. 边防检查", "3. Biānfáng jiǎnchá", "3. Kiểm tra biên phòng"),
        s(
          "外国旅客，请将有效护照、签证、出境登记卡交给边检工作人员；中国旅客（包括港澳台地区居民），请将有效护照、签证、登机牌交给边检工作人员。",
          "Wàiguó lǚkè, qǐng jiāng yǒuxiào hùzhào, qiānzhèng, chūjìng dēngjìkǎ jiāo gěi biānjiǎn gōngzuò rényuán; Zhōngguó lǚkè (bāokuò Gǎng Ào Tái dìqū jūmín), qǐng jiāng yǒuxiào hùzhào, qiānzhèng, dēngjīpái jiāo gěi biānjiǎn gōngzuò rényuán.",
          "Hành khách nước ngoài, xin đưa hộ chiếu, thị thực, tờ đăng ký xuất cảnh hợp lệ cho nhân viên kiểm tra biên phòng; hành khách Trung Quốc (bao gồm cư dân Hồng Kông, Ma Cao, Đài Loan), xin đưa hộ chiếu, thị thực, thẻ lên máy bay hợp lệ cho nhân viên kiểm tra biên phòng.",
        ),
      ],
      [
        s("4. 安全检查", "4. Ānquán jiǎnchá", "4. Kiểm tra an ninh"),
        s(
          "请提前准备好登机牌、飞机票和有效身份证件，交给安全检查员查验，随身物品须经X光机检查。",
          "Qǐng tíqián zhǔnbèi hǎo dēngjīpái, fēijīpiào hé yǒuxiào shēnfèn zhèngjiàn, jiāo gěi ānquán jiǎncháyuán cháyàn, suíshēn wùpǐn xū jīng X guāngjī jiǎnchá.",
          "Xin chuẩn bị sẵn thẻ lên máy bay, vé máy bay và giấy tờ tùy thân hợp lệ, đưa cho nhân viên an ninh kiểm tra, đồ dùng mang theo người phải qua máy soi X-quang.",
        ),
      ],
      [
        s("5. 候机登机", "5. Hòujī dēngjī", "5. Chờ và lên máy bay"),
        s(
          "经过安检以后，旅客可以按照登机牌上的登机口号到相应候机区休息候机。",
          "Jīngguò ānjiǎn yǐhòu, lǚkè kěyǐ ànzhào dēngjīpái shàng de dēngjīkǒu hào dào xiāngyìng hòujīqū xiūxi hòujī.",
          "Sau khi qua kiểm tra an ninh, hành khách có thể theo số cửa lên máy bay trên thẻ lên máy bay đến khu chờ tương ứng để nghỉ ngơi chờ bay.",
        ),
        s(
          "通常情况下，约在航班起飞前30分钟开始登机，登机时需要出示登机牌。",
          "Tōngcháng qíngkuàng xià, yuē zài hángbān qǐfēi qián sānshí fēnzhōng kāishǐ dēngjī, dēngjī shí xūyào chūshì dēngjīpái.",
          "Thông thường, khoảng 30 phút trước khi chuyến bay cất cánh bắt đầu cho lên máy bay, khi lên máy bay cần xuất trình thẻ lên máy bay.",
        ),
      ],
    ],
  },
];
