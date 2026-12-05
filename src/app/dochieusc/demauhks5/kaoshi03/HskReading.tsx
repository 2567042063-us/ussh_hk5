"use client";

import { useState } from "react";

type Sentence = { zh: string; py: string; vi: string };

type Passage = {
  id: string;
  title: string;
  titleVi: string;
  range: string;
  paragraphs: Sentence[][];
};

const s = (zh: string, py: string, vi: string): Sentence => ({ zh, py, vi });

/* HSK 5 – Mô phỏng đề 3 – Đọc, Phần 3 (câu 71–90) */
const PASSAGES: Passage[] = [
  {
    id: "rau",
    title: "剃胡子的约翰",
    titleVi: "John cạo râu",
    range: "71–73",
    paragraphs: [
      [
        s(
          "约翰留胡子有很多年了，他想把胡子剃掉，可是又有点儿担心：朋友、同事会怎么想？他们会不会取笑我？",
          "Yuēhàn liú húzi yǒu hěn duō nián le, tā xiǎng bǎ húzi tìdiào, kěshì yòu yǒudiǎnr dānxīn: péngyou, tóngshì huì zěnme xiǎng? Tāmen huì bu huì qǔxiào wǒ?",
          "John để râu đã nhiều năm, anh muốn cạo râu đi, nhưng lại hơi lo: bạn bè, đồng nghiệp sẽ nghĩ sao? Họ có chế nhạo mình không?",
        ),
        s(
          "经过几天的深思熟虑，他终于下决心剃掉大胡子，留个小胡子。",
          "Jīngguò jǐ tiān de shēnsī-shúlǜ, tā zhōngyú xià juéxīn tìdiào dà húzi, liú gè xiǎo húzi.",
          "Sau mấy ngày cân nhắc kỹ lưỡng, cuối cùng anh quyết tâm cạo bộ râu lớn, chỉ để lại ria nhỏ.",
        ),
        s(
          "第二天上班时，他已有足够的心理准备来应付最糟的状况。",
          "Dì èr tiān shàngbān shí, tā yǐ yǒu zúgòu de xīnlǐ zhǔnbèi lái yìngfù zuì zāo de zhuàngkuàng.",
          "Hôm sau đi làm, anh đã chuẩn bị tinh thần đủ để đối phó với tình huống tệ nhất.",
        ),
        s(
          "结果，没有人对他的改变做任何评价。",
          "Jiéguǒ, méiyǒu rén duì tā de gǎibiàn zuò rènhé píngjià.",
          "Kết quả là không ai nhận xét gì về sự thay đổi của anh.",
        ),
        s(
          "大家匆匆忙忙来到办公室，紧张地做着各自的事情。",
          "Dàjiā cōngcōng-mángmáng láidào bàngōngshì, jǐnzhāng de zuòzhe gèzì de shìqing.",
          "Mọi người vội vã đến văn phòng, căng thẳng làm việc của riêng mình.",
        ),
        s(
          "事实上，一直到中午休息也没有一个人说过一个字。",
          "Shìshíshàng, yīzhí dào zhōngwǔ xiūxi yě méiyǒu yī gè rén shuōguo yī gè zì.",
          "Thực tế, cho đến giờ nghỉ trưa cũng không ai nói một chữ nào.",
        ),
        s(
          "最后约翰忍不住先问别人：“我这个样子怎么样？”",
          "Zuìhòu Yuēhàn rěnbuzhù xiān wèn biérén: “Wǒ zhège yàngzi zěnmeyàng?”",
          "Cuối cùng John không nhịn được, hỏi người khác trước: “Trông tôi thế nào?”",
        ),
        s(
          "对方一愣：“什么样子？”",
          "Duìfāng yī lèng: “Shénme yàngzi?”",
          "Đối phương ngớ ra: “Trông thế nào cơ?”",
        ),
        s(
          "“你没注意到我今天有点儿不一样吗？”",
          "“Nǐ méi zhùyì dào wǒ jīntiān yǒudiǎnr bù yīyàng ma?”",
          "“Bạn không để ý hôm nay tôi hơi khác à?”",
        ),
        s(
          "同事这才开始注意他，最后终于有人说出：“哦！你留了小胡子。”",
          "Tóngshì zhè cái kāishǐ zhùyì tā, zuìhòu zhōngyú yǒu rén shuō chū: “Ò! Nǐ liú le xiǎo húzi.”",
          "Lúc này đồng nghiệp mới bắt đầu để ý đến anh, cuối cùng có người nói: “Ồ! Anh để ria nhỏ rồi.”",
        ),
      ],
      [
        s(
          "永远不要把自己看得太重要，否则会大失所望。",
          "Yǒngyuǎn bùyào bǎ zìjǐ kàn de tài zhòngyào, fǒuzé huì dà shī suǒwàng.",
          "Đừng bao giờ coi bản thân quá quan trọng, nếu không sẽ thất vọng lớn.",
        ),
        s(
          "不要以为自己是世界的中心，每天对着镜子琢磨半小时决定用哪种口红、哪条领带，你的苦心也许根本没有人注意。",
          "Bùyào yǐwéi zìjǐ shì shìjiè de zhōngxīn, měitiān duìzhe jìngzi zuómo bàn xiǎoshí juédìng yòng nǎ zhǒng kǒuhóng, nǎ tiáo lǐngdài, nǐ de kǔxīn yěxǔ gēnběn méiyǒu rén zhùyì.",
          "Đừng nghĩ mình là trung tâm của thế giới; mỗi ngày soi gương nửa tiếng cân nhắc dùng loại son nào, cà vạt nào, công sức của bạn có lẽ hoàn toàn chẳng ai để ý.",
        ),
        s(
          "大家都在做自己的事情，应该把注意力放在工作上，不要总想着别人怎么评价你。",
          "Dàjiā dōu zài zuò zìjǐ de shìqing, yīnggāi bǎ zhùyìlì fàng zài gōngzuò shàng, bùyào zǒng xiǎngzhe biérén zěnme píngjià nǐ.",
          "Mọi người đều đang làm việc của mình, nên đặt sự chú ý vào công việc, đừng cứ nghĩ người khác đánh giá mình thế nào.",
        ),
      ],
    ],
  },
  {
    id: "co-hoi",
    title: "机遇与挑战",
    titleVi: "Cơ hội và thử thách",
    range: "74–77",
    paragraphs: [
      [
        s(
          "成功依靠机遇，英雄出自挑战。",
          "Chénggōng yīkào jīyù, yīngxióng chūzì tiǎozhàn.",
          "Thành công dựa vào cơ duyên, anh hùng xuất phát từ thử thách.",
        ),
        s(
          "机，就是命运给予我们的机会；遇，就是我们去闯，去感受，去把握。",
          "Jī, jiùshì mìngyùn jǐyǔ wǒmen de jīhuì; yù, jiùshì wǒmen qù chuǎng, qù gǎnshòu, qù bǎwò.",
          "“Cơ” là cơ hội mà số phận ban cho chúng ta; “ngộ” là việc chúng ta dấn thân, cảm nhận và nắm bắt.",
        ),
        s(
          "命运是公平的，每棵草上都有一颗露珠。",
          "Mìngyùn shì gōngpíng de, měi kē cǎo shàng dōu yǒu yī kē lùzhū.",
          "Số phận là công bằng, trên mỗi ngọn cỏ đều có một giọt sương.",
        ),
        s(
          "在人生路上，我们会有很多次机遇，或当官，或发财，或发明创造……抓住一个，你就会成功。",
          "Zài rénshēng lù shàng, wǒmen huì yǒu hěn duō cì jīyù, huò dāngguān, huò fācái, huò fāmíng chuàngzào…… zhuāzhù yī gè, nǐ jiù huì chénggōng.",
          "Trên đường đời, chúng ta sẽ có rất nhiều cơ hội, hoặc làm quan, hoặc phát tài, hoặc phát minh sáng tạo… nắm được một cái, bạn sẽ thành công.",
        ),
        s(
          "问题是，我们绝大部分的人总是与机遇擦肩而过，或者在机遇面前只是想想而没有采取行动。",
          "Wèntí shì, wǒmen jué dà bùfen de rén zǒngshì yǔ jīyù cājiān ér guò, huòzhě zài jīyù miànqián zhǐshì xiǎngxiang ér méiyǒu cǎiqǔ xíngdòng.",
          "Vấn đề là, tuyệt đại đa số chúng ta luôn lướt qua cơ hội, hoặc trước cơ hội chỉ nghĩ mà không hành động.",
        ),
        s(
          "到最后，人们总是抱怨命运不公平，认为自己没有出生在一个好的时代。",
          "Dào zuìhòu, rénmen zǒngshì bàoyuàn mìngyùn bù gōngpíng, rènwéi zìjǐ méiyǒu chūshēng zài yī gè hǎo de shídài.",
          "Rốt cuộc, người ta luôn oán trách số phận không công bằng, cho rằng mình không sinh ra trong một thời đại tốt.",
        ),
      ],
      [
        s(
          "有机遇就有挑战。",
          "Yǒu jīyù jiù yǒu tiǎozhàn.",
          "Có cơ hội thì có thử thách.",
        ),
        s(
          "我们一出生便面临各种挑战：学习走路时，我们无数次地摔倒，却仍然扶着墙站起来继续走；学话时，即使咬到舌头，一个字读了几千遍，也要把音念准；上学后，我们一心一意地读书，十多年如一日，放弃了自己的兴趣和爱好……挑战就是我们遇到的种种困难，我们无法回避，也不应该回避。",
          "Wǒmen yī chūshēng biàn miànlín gèzhǒng tiǎozhàn: xuéxí zǒulù shí, wǒmen wúshù cì de shuāidǎo, què réngrán fúzhe qiáng zhàn qǐlái jìxù zǒu; xué huà shí, jíshǐ yǎodào shétou, yī gè zì dú le jǐ qiān biàn, yě yào bǎ yīn niàn zhǔn; shàngxué hòu, wǒmen yīxīn-yīyì de dúshū, shí duō nián rú yī rì, fàngqì le zìjǐ de xìngqù hé àihào…… tiǎozhàn jiùshì wǒmen yùdào de zhǒngzhǒng kùnnan, wǒmen wúfǎ huíbì, yě bù yīnggāi huíbì.",
          "Ngay từ khi sinh ra chúng ta đã đối mặt đủ loại thử thách: lúc tập đi, ngã vô số lần nhưng vẫn vịn tường đứng dậy đi tiếp; lúc tập nói, dù cắn phải lưỡi, một chữ đọc mấy nghìn lần, cũng phải phát âm cho chuẩn; đi học rồi, một lòng đọc sách, hơn mười năm như một ngày, từ bỏ cả sở thích của mình… Thử thách chính là đủ loại khó khăn ta gặp phải, ta không thể né tránh, cũng không nên né tránh.",
        ),
        s(
          "每战胜一个困难，我们就前进一步，而新的困难又会拦在我们前进的路上，我们别无选择，只有迎难而上。",
          "Měi zhànshèng yī gè kùnnan, wǒmen jiù qiánjìn yī bù, ér xīn de kùnnan yòu huì lán zài wǒmen qiánjìn de lù shàng, wǒmen bié wú xuǎnzé, zhǐyǒu yíng nán ér shàng.",
          "Mỗi khi vượt qua một khó khăn, chúng ta tiến thêm một bước, mà khó khăn mới lại chắn trên đường tiến lên; chúng ta không có lựa chọn nào khác, chỉ có thể đối mặt và vượt lên.",
        ),
      ],
    ],
  },
  {
    id: "lang-ge",
    title: "朗格的机会",
    titleVi: "Cơ hội của Lãng Cách",
    range: "78–82",
    paragraphs: [
      [
        s(
          "那是一个星期五的下午，马上就要下班了。",
          "Nà shì yī gè xīngqīwǔ de xiàwǔ, mǎshàng jiù yào xiàbān le.",
          "Đó là một chiều thứ Sáu, sắp tan làm.",
        ),
        s(
          "因为是周末，其他人都有点儿放松，都想着怎么度过两天的假期。",
          "Yīnwèi shì zhōumò, qítā rén dōu yǒudiǎnr fàngsōng, dōu xiǎngzhe zěnme dùguò liǎng tiān de jiàqī.",
          "Vì là cuối tuần, những người khác đều hơi thả lỏng, ai cũng nghĩ xem hai ngày nghỉ sẽ trải qua thế nào.",
        ),
        s(
          "这时，一位陌生人走进来问朗格，哪儿能找到一位助手帮忙整理一下资料，因为他手头有些工作必须当天完成。",
          "Zhè shí, yī wèi mòshēngrén zǒu jìnlái wèn Lǎnggé, nǎr néng zhǎodào yī wèi zhùshǒu bāngmáng zhěnglǐ yīxià zīliào, yīnwèi tā shǒutóu yǒuxiē gōngzuò bìxū dàngtiān wánchéng.",
          "Lúc này, một người lạ bước vào hỏi Lãng Cách (朗格) chỗ nào có thể tìm một trợ lý giúp sắp xếp tài liệu, vì anh ta có một số việc phải hoàn thành trong ngày.",
        ),
      ],
      [
        s(
          "朗格问道：“请问你是谁？”他回答：“我们办公室跟你们在同一个楼层，我是一个律师，我知道你们这里有速记员。”",
          "Lǎnggé wèn dào: “Qǐngwèn nǐ shì shéi?” Tā huídá: “Wǒmen bàngōngshì gēn nǐmen zài tóng yī gè lóucéng, wǒ shì yī gè lǜshī, wǒ zhīdào nǐmen zhèlǐ yǒu sùjìyuán.”",
          "Lãng Cách hỏi: “Xin hỏi anh là ai?” Anh ta đáp: “Văn phòng chúng tôi cùng tầng với các anh, tôi là luật sư, tôi biết chỗ các anh có nhân viên tốc ký.”",
        ),
      ],
      [
        s(
          "朗格告诉他，公司其他的速记员都去看体育比赛了，如果他晚来5分钟，自己也会走。",
          "Lǎnggé gàosu tā, gōngsī qítā de sùjìyuán dōu qù kàn tǐyù bǐsài le, rúguǒ tā wǎn lái wǔ fēnzhōng, zìjǐ yě huì zǒu.",
          "Lãng Cách nói với anh ta rằng các nhân viên tốc ký khác của công ty đều đi xem thi đấu thể thao rồi, nếu anh ta đến muộn 5 phút thì chính anh cũng đã đi.",
        ),
        s(
          "但朗格却还是愿意留下来帮助他，因为“看比赛以后还有许多机会，但是工作必须在当天完成”。",
          "Dàn Lǎnggé què háishi yuànyì liú xiàlái bāngzhù tā, yīnwèi “kàn bǐsài yǐhòu hái yǒu xǔduō jīhuì, dànshì gōngzuò bìxū zài dàngtiān wánchéng”.",
          "Nhưng Lãng Cách vẫn sẵn lòng ở lại giúp anh ta, vì “xem thi đấu sau này còn nhiều cơ hội, nhưng công việc phải hoàn thành ngay trong ngày”.",
        ),
      ],
      [
        s(
          "做完工作后，律师问朗格应该付他多少钱。",
          "Zuò wán gōngzuò hòu, lǜshī wèn Lǎnggé yīnggāi fù tā duōshao qián.",
          "Làm xong việc, luật sư hỏi Lãng Cách nên trả anh bao nhiêu tiền.",
        ),
        s(
          "朗格开玩笑地回答：“既然是你的工作，大约1000美元吧。如果是别人的工作，我是不会收取任何费用的。”",
          "Lǎnggé kāi wánxiào de huídá: “Jìrán shì nǐ de gōngzuò, dàyuē yīqiān měiyuán ba. Rúguǒ shì biérén de gōngzuò, wǒ shì bù huì shōuqǔ rènhé fèiyòng de.”",
          "Lãng Cách đùa đáp: “Đã là việc của anh thì khoảng 1000 đô la nhé. Nếu là việc của người khác thì tôi sẽ không thu bất cứ khoản phí nào.”",
        ),
        s(
          "律师笑了笑，向朗格表示谢意。",
          "Lǜshī xiào le xiào, xiàng Lǎnggé biǎoshì xièyì.",
          "Luật sư cười, bày tỏ lời cảm ơn với Lãng Cách.",
        ),
      ],
      [
        s(
          "朗格的回答不过是一个玩笑，他没有真正想得到1000美元。",
          "Lǎnggé de huídá búguò shì yī gè wánxiào, tā méiyǒu zhēnzhèng xiǎng dédào yīqiān měiyuán.",
          "Câu trả lời của Lãng Cách chỉ là một câu đùa, anh không thật sự muốn nhận 1000 đô la.",
        ),
        s(
          "但出乎意料的是，那位律师竟然真的这样做了。",
          "Dàn chūhū yìliào de shì, nà wèi lǜshī jìngrán zhēn de zhèyàng zuò le.",
          "Nhưng ngoài dự đoán, vị luật sư ấy lại thật sự làm như vậy.",
        ),
        s(
          "3个月之后，在朗格已经不记得这件事的时候，律师找到了朗格，交给他1000美元，并且邀请朗格到自己的公司工作，工资比现在高一倍。",
          "Sān gè yuè zhīhòu, zài Lǎnggé yǐjīng bù jìde zhè jiàn shì de shíhou, lǜshī zhǎodào le Lǎnggé, jiāo gěi tā yīqiān měiyuán, bìngqiě yāoqǐng Lǎnggé dào zìjǐ de gōngsī gōngzuò, gōngzī bǐ xiànzài gāo yī bèi.",
          "Ba tháng sau, khi Lãng Cách đã không còn nhớ chuyện này, luật sư tìm đến anh, đưa anh 1000 đô la, đồng thời mời anh về công ty mình làm việc, lương cao gấp đôi hiện nay.",
        ),
      ],
      [
        s(
          "如果不是你的工作，而你帮助做了，这就是机会。",
          "Rúguǒ bú shì nǐ de gōngzuò, ér nǐ bāngzhù zuò le, zhè jiùshì jīhuì.",
          "Nếu không phải việc của bạn mà bạn giúp làm, đó chính là cơ hội.",
        ),
        s(
          "有人曾经研究为什么当机会来临时我们无法把握，答案是：因为机会总是变成“麻烦”的样子。",
          "Yǒu rén céngjīng yánjiū wèishénme dāng jīhuì láilín shí wǒmen wúfǎ bǎwò, dá’àn shì: yīnwèi jīhuì zǒngshì biànchéng “máfan” de yàngzi.",
          "Có người từng nghiên cứu vì sao khi cơ hội đến chúng ta lại không nắm được, đáp án là: vì cơ hội luôn mang dáng vẻ của “rắc rối”.",
        ),
      ],
    ],
  },
  {
    id: "franklin",
    title: "富兰克林",
    titleVi: "Franklin",
    range: "83–86",
    paragraphs: [
      [
        s(
          "富兰克林从小就非常喜欢读书，但因为家里穷而没有钱上学。",
          "Fùlánkèlín cóngxiǎo jiù fēicháng xǐhuan dúshū, dàn yīnwèi jiālǐ qióng ér méiyǒu qián shàngxué.",
          "Franklin từ nhỏ đã rất thích đọc sách, nhưng vì nhà nghèo nên không có tiền đi học.",
        ),
        s(
          "从少年时代起，富兰克林就自己照顾自己的生活，他还经常为了省钱买书而饿肚子。",
          "Cóng shàonián shídài qǐ, Fùlánkèlín jiù zìjǐ zhàogù zìjǐ de shēnghuó, tā hái jīngcháng wèile shěng qián mǎi shū ér è dùzi.",
          "Từ thuở thiếu niên, Franklin đã tự lo cuộc sống của mình, thậm chí thường nhịn đói để dành tiền mua sách.",
        ),
      ],
      [
        s(
          "有一天，富兰克林在路上看到一位白发老奶奶，她已经饿得走不动路了。",
          "Yǒu yī tiān, Fùlánkèlín zài lù shàng kàndào yī wèi báifà lǎo nǎinai, tā yǐjīng è de zǒu bù dòng lù le.",
          "Một hôm, Franklin gặp trên đường một bà cụ tóc bạc, bà đã đói đến mức không đi nổi nữa.",
        ),
        s(
          "富兰克林将心比心，将自己仅有的一块面包送给了她。",
          "Fùlánkèlín jiāng xīn bǐ xīn, jiāng zìjǐ jǐn yǒu de yī kuài miànbāo sòng gěi le tā.",
          "Franklin lấy lòng mình soi lòng người (将心比心), đem chiếc bánh mì duy nhất của mình tặng bà.",
        ),
        s(
          "老奶奶看到富兰克林也是一个穷人，不忍心收他的面包。",
          "Lǎo nǎinai kàndào Fùlánkèlín yěshì yī gè qióngrén, bù rěnxīn shōu tā de miànbāo.",
          "Bà cụ thấy Franklin cũng là người nghèo, không nỡ nhận bánh mì của cậu.",
        ),
      ],
      [
        s(
          "“你吃吧，我包里有的是。”富兰克林说着拍了拍那个装满书籍的背包。",
          "“Nǐ chī ba, wǒ bāo lǐ yǒudeshì.” Fùlánkèlín shuōzhe pāi le pāi nàge zhuāng mǎn shūjí de bēibāo.",
          "“Bà ăn đi, trong cặp cháu còn nhiều lắm.” Franklin vừa nói vừa vỗ vào chiếc ba lô đầy sách.",
        ),
        s(
          "老奶奶吃着面包，只见富兰克林从背包里抽出一本书，津津有味地读起来。",
          "Lǎo nǎinai chīzhe miànbāo, zhǐ jiàn Fùlánkèlín cóng bēibāo lǐ chōu chū yī běn shū, jīnjīn-yǒuwèi de dú qǐlái.",
          "Bà cụ vừa ăn bánh mì, chỉ thấy Franklin rút từ ba lô ra một cuốn sách, đọc say sưa thích thú.",
        ),
        s(
          "“孩子，你怎么不吃面包啊？”老奶奶问道。",
          "“Háizi, nǐ zěnme bù chī miànbāo a?” Lǎo nǎinai wèn dào.",
          "“Cháu ơi, sao cháu không ăn bánh mì?” bà cụ hỏi.",
        ),
        s(
          "富兰克林笑着回答说：“读书的味道要比面包好多了！”",
          "Fùlánkèlín xiàozhe huídá shuō: “Dúshū de wèidào yào bǐ miànbāo hǎo duō le!”",
          "Franklin cười đáp: “Mùi vị của việc đọc sách ngon hơn bánh mì nhiều!”",
        ),
      ],
      [
        s(
          "因为没有足够的钱，购书能力有限，富兰克林只能经常借书读。",
          "Yīnwèi méiyǒu zúgòu de qián, gòu shū nénglì yǒuxiàn, Fùlánkèlín zhǐ néng jīngcháng jiè shū dú.",
          "Vì không đủ tiền, khả năng mua sách có hạn, Franklin chỉ có thể thường xuyên mượn sách đọc.",
        ),
        s(
          "他常在晚上向朋友借书，说第二天一早准时送还。",
          "Tā cháng zài wǎnshang xiàng péngyou jiè shū, shuō dì èr tiān yī zǎo zhǔnshí sòng huán.",
          "Cậu thường buổi tối mượn sách của bạn, hứa sáng hôm sau trả đúng giờ.",
        ),
        s(
          "然后点起一盏灯，连夜苦读，累了就用冷水浇头提神，然后坐下来继续读。",
          "Ránhòu diǎn qǐ yī zhǎn dēng, liányè kǔdú, lèi le jiù yòng lěngshuǐ jiāo tóu tíshén, ránhòu zuò xiàlái jìxù dú.",
          "Rồi thắp một ngọn đèn, thức đêm khổ đọc, mệt thì dội nước lạnh lên đầu cho tỉnh, rồi ngồi xuống đọc tiếp.",
        ),
        s(
          "第二天一早，再准时把书还给主人，从来没有违背自己的诺言。",
          "Dì èr tiān yī zǎo, zài zhǔnshí bǎ shū huán gěi zhǔrén, cónglái méiyǒu wéibèi zìjǐ de nuòyán.",
          "Sáng hôm sau, lại đúng giờ trả sách cho chủ, chưa từng thất hứa.",
        ),
      ],
    ],
  },
  {
    id: "van-luan",
    title: "晕轮效应",
    titleVi: "Hiệu ứng vầng hào quang",
    range: "87–90",
    paragraphs: [
      [
        s(
          "晕轮效应，就是在人际交往中，人身上表现出的某一方面的特征，掩盖了其他特征，从而造成人际认知的障碍。",
          "Yùnlún xiàoyìng, jiùshì zài rénjì jiāowǎng zhōng, rén shēnshang biǎoxiàn chū de mǒu yī fāngmiàn de tèzhēng, yǎngài le qítā tèzhēng, cóng’ér zàochéng rénjì rènzhī de zhàng’ài.",
          "Hiệu ứng vầng hào quang (晕轮效应) là khi giao tiếp, một đặc điểm nào đó thể hiện ở một người che lấp các đặc điểm khác, từ đó gây ra trở ngại trong nhận thức về người khác.",
        ),
        s(
          "在日常生活中，“晕轮效应”往往在悄悄地影响着我们对别人的认知和评价。",
          "Zài rìcháng shēnghuó zhōng, “yùnlún xiàoyìng” wǎngwǎng zài qiāoqiāo de yǐngxiǎngzhe wǒmen duì biérén de rènzhī hé píngjià.",
          "Trong đời sống thường ngày, “hiệu ứng vầng hào quang” thường âm thầm ảnh hưởng đến nhận thức và đánh giá của chúng ta về người khác.",
        ),
        s(
          "比如有的老年人对青年人的个别缺点，或衣着打扮、生活习惯看不顺眼，就认为他们一定没出息；有的青年人由于倾慕朋友的某一可爱之处，就会把他看得处处可爱。",
          "Bǐrú yǒu de lǎoniánrén duì qīngniánrén de gèbié quēdiǎn, huò yīzhuó dǎban, shēnghuó xíguàn kàn bú shùnyǎn, jiù rènwéi tāmen yīdìng méi chūxi; yǒu de qīngniánrén yóuyú qīngmù péngyou de mǒu yī kě’ài zhī chù, jiù huì bǎ tā kàn de chùchù kě’ài.",
          "Ví dụ, có người già nhìn không vừa mắt một vài khuyết điểm, hoặc cách ăn mặc, thói quen sinh hoạt của người trẻ, liền cho rằng họ chắc chắn không có tương lai; có người trẻ vì ngưỡng mộ một điểm đáng yêu nào đó của bạn mình, sẽ thấy người ấy chỗ nào cũng đáng yêu.",
        ),
      ],
      [
        s(
          "俄国著名的大文豪普希金曾因晕轮效应吃了大苦头。",
          "Éguó zhùmíng de dà wénháo Pǔxījīn céng yīn yùnlún xiàoyìng chī le dà kǔtou.",
          "Đại văn hào nổi tiếng nước Nga Pushkin từng chịu khổ lớn vì hiệu ứng vầng hào quang.",
        ),
        s(
          "他狂热地爱上了被称为“莫斯科第一美人”的娜坦丽，并且和她结了婚。",
          "Tā kuángrè de àishàng le bèi chēngwéi “Mòsīkē dì yī měirén” de Nàtǎnlì, bìngqiě hé tā jié le hūn.",
          "Ông cuồng nhiệt yêu Natalia (娜坦丽), người được gọi là “mỹ nhân số một Moskva”, và kết hôn với bà.",
        ),
        s(
          "娜坦丽容貌惊人，但与普希金志不同道不合。",
          "Nàtǎnlì róngmào jīngrén, dàn yǔ Pǔxījīn zhì bù tóng dào bù hé.",
          "Natalia có nhan sắc kinh người, nhưng không cùng chí hướng, không hợp với Pushkin.",
        ),
        s(
          "她总是要普希金陪她游乐，出席一些豪华的舞会，普希金为此丢下创作，弄得债台高筑，最后还为她决斗而死。",
          "Tā zǒngshì yào Pǔxījīn péi tā yóulè, chūxí yīxiē háohuá de wǔhuì, Pǔxījīn wèi cǐ diūxià chuàngzuò, nòng de zhàitái-gāozhù, zuìhòu hái wèi tā juédòu ér sǐ.",
          "Bà luôn bắt Pushkin đi chơi cùng, dự những buổi dạ hội xa hoa, vì thế Pushkin bỏ bê sáng tác, nợ nần chồng chất, cuối cùng còn vì bà mà đấu súng đến chết.",
        ),
        s(
          "在普希金看来，一个漂亮的女人也必然有非凡的智慧和高贵的品格，然而事实并非如此，这是受了晕轮效应的影响。",
          "Zài Pǔxījīn kànlái, yī gè piàoliang de nǚrén yě bìrán yǒu fēifán de zhìhuì hé gāoguì de pǐngé, rán’ér shìshí bìngfēi rúcǐ, zhè shì shòu le yùnlún xiàoyìng de yǐngxiǎng.",
          "Trong mắt Pushkin, một người phụ nữ xinh đẹp ắt cũng có trí tuệ phi phàm và phẩm cách cao quý, nhưng sự thật không phải vậy, đó là do ảnh hưởng của hiệu ứng vầng hào quang.",
        ),
      ],
      [
        s(
          "晕轮效应是一种以偏概全的主观心理臆测，其错误在于：第一，它容易抓住事物的个别特征，习惯以个别推及一般，就像盲人摸象一样，以点代面；",
          "Yùnlún xiàoyìng shì yī zhǒng yǐ piān gài quán de zhǔguān xīnlǐ yìcè, qí cuòwù zàiyú: dì yī, tā róngyì zhuāzhù shìwù de gèbié tèzhēng, xíguàn yǐ gèbié tuījí yībān, jiù xiàng mángrén mō xiàng yīyàng, yǐ diǎn dài miàn;",
          "Hiệu ứng vầng hào quang là một kiểu suy đoán tâm lý chủ quan “lấy một phần suy ra toàn thể”, sai lầm của nó nằm ở: thứ nhất, nó dễ nắm lấy đặc điểm riêng lẻ của sự vật, quen suy từ cái riêng ra cái chung, giống như thầy bói xem voi, lấy điểm thay cho diện;",
        ),
        s(
          "第二，它把并无内在联系的一些个性或外貌特征联系在一起，断言有这种特征必然会有另一种特征；",
          "Dì èr, tā bǎ bìng wú nèibù liánxì de yīxiē gèxìng huò wàimào tèzhēng liánxì zài yīqǐ, duànyán yǒu zhè zhǒng tèzhēng bìrán huì yǒu lìng yī zhǒng tèzhēng;",
          "thứ hai, nó gắn những đặc điểm tính cách hay ngoại hình vốn không có liên hệ nội tại với nhau, khẳng định có đặc điểm này tất sẽ có đặc điểm kia;",
        ),
        s(
          "第三，它说好就全都肯定，说坏就全部否定，这是一种受主观偏见支配的绝对化倾向。",
          "Dì sān, tā shuō hǎo jiù quándōu kěndìng, shuō huài jiù quánbù fǒudìng, zhè shì yī zhǒng shòu zhǔguān piānjiàn zhīpèi de juéduìhuà qīngxiàng.",
          "thứ ba, nó nói tốt thì khẳng định hết, nói xấu thì phủ định hết, đây là xu hướng tuyệt đối hóa bị định kiến chủ quan chi phối.",
        ),
        s(
          "总之，晕轮效应是人际交往中对人的心理影响很大的认知障碍，我们在交往中要尽量地避免和克服晕轮效应对我们的影响。",
          "Zǒngzhī, yùnlún xiàoyìng shì rénjì jiāowǎng zhōng duì rén de xīnlǐ yǐngxiǎng hěn dà de rènzhī zhàng’ài, wǒmen zài jiāowǎng zhōng yào jǐnliàng de bìmiǎn hé kèfú yùnlún xiàoyìng duì wǒmen de yǐngxiǎng.",
          "Tóm lại, hiệu ứng vầng hào quang là một trở ngại nhận thức có ảnh hưởng tâm lý rất lớn đến con người trong giao tiếp; khi giao tiếp chúng ta phải cố gắng tránh và khắc phục ảnh hưởng của nó đối với mình.",
        ),
      ],
    ],
  },
];

const ZH_FONT =
  '"KaiTi", "Kaiti SC", "STKaiti", "AR PL UKai CN", "Noto Serif SC", serif';

function ToggleButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={
        "rounded-xl px-4 py-2 text-sm font-medium transition-colors " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 " +
        (pressed
          ? "bg-stone-600 text-white hover:bg-stone-700"
          : "bg-stone-200 text-stone-600 hover:bg-stone-300")
      }
    >
      {children}
    </button>
  );
}

export default function HskReading3() {
  const [activeId, setActiveId] = useState<string>(PASSAGES[0].id);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);

  const passage = PASSAGES.find((p) => p.id === activeId) ?? PASSAGES[0];

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto">
        <nav aria-label="Chọn bài đọc" className="mb-4 flex flex-wrap gap-2">
          {PASSAGES.map((p) => {
            const active = p.id === passage.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-current={active ? "true" : undefined}
                onClick={() => setActiveId(p.id)}
                className={
                  "rounded-lg border px-3 py-1.5 text-sm transition-colors " +
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 " +
                  (active
                    ? "border-stone-700 bg-stone-700 text-white"
                    : "border-stone-300 bg-white text-stone-600 hover:bg-stone-50")
                }
              >
                <span style={{ fontFamily: ZH_FONT }} className="text-base">
                  {p.title}
                </span>
                <span className="ml-2 text-xs opacity-70">Câu {p.range}</span>
              </button>
            );
          })}
        </nav>

        <section>
          <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-200 pb-4">
            <h2 className="text-2xl font-bold text-stone-700 sm:text-3xl">
              <span aria-hidden="true">📖 </span>
              Bài đọc (课文)
            </h2>
            <div className="flex gap-3">
              <ToggleButton
                pressed={showPinyin}
                onClick={() => setShowPinyin((v) => !v)}
              >
                <span aria-hidden="true">👁️ </span>Pinyin
              </ToggleButton>
              <ToggleButton
                pressed={showVi}
                onClick={() => setShowVi((v) => !v)}
              >
                <span aria-hidden="true">🇻🇳 </span>Tiếng Việt
              </ToggleButton>
            </div>
          </header>

          <div className="mb-6 mt-8">
            <h3
              style={{ fontFamily: ZH_FONT }}
              className="text-xl font-semibold text-stone-800"
            >
              {passage.title}
              <span className="ml-3 font-sans text-sm font-normal text-stone-500">
                {passage.titleVi}
              </span>
            </h3>
          </div>

          <div className="space-y-12">
            {passage.paragraphs.map((para, pi) => (
              <div key={pi} className="space-y-7">
                {para.map((sen, si) => (
                  <div key={si}>
                    <p
                      lang="zh-CN"
                      style={{ fontFamily: ZH_FONT }}
                      className="text-2xl leading-relaxed text-stone-900 sm:text-3xl sm:leading-relaxed"
                    >
                      {sen.zh}
                    </p>
                    {showPinyin && (
                      <p className="mt-1 text-base leading-snug text-stone-500">
                        {sen.py}
                      </p>
                    )}
                    {showVi && (
                      <p className="mt-1 text-lg leading-snug text-slate-600">
                        {sen.vi}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
