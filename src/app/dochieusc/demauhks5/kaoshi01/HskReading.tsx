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

/* HSK 5 – Mô phỏng đề 2 – Đọc, Phần 3 (câu 71–90) */
const PASSAGES: Passage[] = [
  {
    id: "kim-nhan",
    title: "三个金人",
    titleVi: "Ba pho tượng vàng",
    range: "71–73",
    paragraphs: [
      [
        s(
          "从前有个小国的使者向大国国王进贡了三个一模一样的金人，十分精美，把大国的国王高兴坏了。",
          "Cóngqián yǒu gè xiǎoguó de shǐzhě xiàng dàguó guówáng jìngòng le sān gè yīmú yīyàng de jīnrén, shífēn jīngměi, bǎ dàguó de guówáng gāoxìng huài le.",
          "Ngày xưa, sứ giả của một nước nhỏ dâng lên vua nước lớn ba pho tượng người vàng giống hệt nhau, vô cùng tinh xảo, khiến nhà vua nước lớn vui mừng khôn xiết.",
        ),
        s(
          "可是这小国的使者不厚道，给国王出了一道题目：这三个金人哪个最有价值？",
          "Kěshì zhè xiǎoguó de shǐzhě bù hòudao, gěi guówáng chū le yī dào tímù: zhè sān gè jīnrén nǎge zuì yǒu jiàzhí?",
          "Nhưng sứ giả nước nhỏ ấy không tử tế, ra cho nhà vua một câu đố: trong ba pho tượng vàng này, pho nào có giá trị nhất?",
        ),
        s(
          "于是国王想了许多的办法，请来珠宝匠检查，称重量，看做工，但结果三个金人都是一模一样的，没办法判断价值大小。",
          "Yúshì guówáng xiǎng le xǔduō de bànfǎ, qǐng lái zhūbǎojiàng jiǎnchá, chēng zhòngliàng, kàn zuògōng, dàn jiéguǒ sān gè jīnrén dōu shì yīmú yīyàng de, méi bànfǎ pànduàn jiàzhí dàxiǎo.",
          "Thế là nhà vua nghĩ ra nhiều cách, mời thợ kim hoàn đến kiểm tra, cân trọng lượng, xem tay nghề, nhưng kết quả ba pho tượng đều giống hệt nhau, không cách nào phán đoán giá trị lớn nhỏ.",
        ),
      ],
      [
        s(
          "怎么办呢？使者还等着回去汇报呢。",
          "Zěnme bàn ne? Shǐzhě hái děngzhe huíqù huìbào ne.",
          "Làm sao đây? Sứ giả còn đang đợi để về báo cáo.",
        ),
        s(
          "国王十分苦恼，心想：“我泱泱大国，如果连这件小事都解决不了，会被小国瞧不起的。”",
          "Guówáng shífēn kǔnǎo, xīn xiǎng: “Wǒ yāngyāng dàguó, rúguǒ lián zhè jiàn xiǎoshì dōu jiějué bùliǎo, huì bèi xiǎoguó qiáobuqǐ de.”",
          "Nhà vua vô cùng phiền não, nghĩ thầm: “Ta là nước lớn hùng mạnh, nếu đến việc nhỏ này cũng không giải quyết được thì sẽ bị nước nhỏ coi thường.”",
        ),
        s(
          "最后，国王只好广诏天下，看有没有解决的方法。",
          "Zuìhòu, guówáng zhǐhǎo guǎng zhào tiānxià, kàn yǒu méiyǒu jiějué de fāngfǎ.",
          "Cuối cùng, nhà vua đành ban chiếu khắp thiên hạ, xem có ai có cách giải quyết không.",
        ),
        s(
          "有一位退位的老大臣说他有办法。",
          "Yǒu yī wèi tuìwèi de lǎo dàchén shuō tā yǒu bànfǎ.",
          "Có một vị lão đại thần đã thôi chức nói rằng ông có cách.",
        ),
        s(
          "皇帝将使者请到大殿，老臣胸有成竹地拿着三根稻草，插入第一个金人的耳朵里，这稻草从另一边耳朵出来了。",
          "Huángdì jiāng shǐzhě qǐng dào dàdiàn, lǎochén xiōng yǒu chéngzhú de názhe sān gēn dàocǎo, chārù dì yī gè jīnrén de ěrduo lǐ, zhè dàocǎo cóng lìng yībiān ěrduo chūlái le.",
          "Hoàng đế mời sứ giả vào đại điện, lão thần tự tin cầm ba cọng rơm, cắm vào tai pho tượng thứ nhất, cọng rơm này chui ra từ bên tai kia.",
        ),
        s(
          "第二个金人，稻草从它嘴巴里直接掉了出来。",
          "Dì èr gè jīnrén, dàocǎo cóng tā zuǐba lǐ zhíjiē diào le chūlái.",
          "Với pho tượng thứ hai, cọng rơm rơi thẳng ra từ miệng nó.",
        ),
        s(
          "而第三个金人，稻草进去后掉进了肚子，什么响动也没有。",
          "Ér dì sān gè jīnrén, dàocǎo jìnqù hòu diào jìn le dùzi, shénme xiǎngdòng yě méiyǒu.",
          "Còn pho tượng thứ ba, cọng rơm vào rồi rơi xuống bụng, không có chút động tĩnh nào.",
        ),
        s(
          "老臣说：“第三个金人最有价值！”使者默默无语，承认答案是正确的。",
          "Lǎochén shuō: “Dì sān gè jīnrén zuì yǒu jiàzhí!” Shǐzhě mòmò wúyǔ, chéngrèn dá’àn shì zhèngquè de.",
          "Lão thần nói: “Pho thứ ba có giá trị nhất!” Sứ giả lặng im không nói, thừa nhận đáp án là đúng.",
        ),
      ],
      [
        s(
          "大家都不理解这是怎么回事，老臣解释说，最有价值的人，不一定是最能说的人。",
          "Dàjiā dōu bù lǐjiě zhè shì zěnme huí shì, lǎochén jiěshì shuō, zuì yǒu jiàzhí de rén, bù yīdìng shì zuì néng shuō de rén.",
          "Mọi người đều không hiểu chuyện gì đang xảy ra, lão thần giải thích rằng người có giá trị nhất không nhất thiết là người nói giỏi nhất.",
        ),
        s(
          "老天给我们两只耳朵一个嘴巴，本来就是让我们多听少说的。",
          "Lǎotiān gěi wǒmen liǎng zhī ěrduo yī gè zuǐba, běnlái jiùshì ràng wǒmen duō tīng shǎo shuō de.",
          "Trời cho chúng ta hai tai một miệng, vốn là để chúng ta nghe nhiều nói ít.",
        ),
        s(
          "善于倾听，才是成熟的人最基本的素质。",
          "Shànyú qīngtīng, cái shì chéngshú de rén zuì jīběn de sùzhì.",
          "Biết lắng nghe mới là phẩm chất cơ bản nhất của người trưởng thành.",
        ),
        s(
          "所以说第三个金人最有价值。",
          "Suǒyǐ shuō dì sān gè jīnrén zuì yǒu jiàzhí.",
          "Vì thế nói pho tượng thứ ba có giá trị nhất.",
        ),
      ],
    ],
  },
  {
    id: "banh-xuan",
    title: "春饼",
    titleVi: "Bánh xuân",
    range: "74–77",
    paragraphs: [
      [
        s(
          "春饼，又叫荷叶饼、薄饼，是一种做得很薄的面饼，是中国的传统美食。",
          "Chūnbǐng, yòu jiào héyèbǐng, báobǐng, shì yī zhǒng zuò de hěn báo de miànbǐng, shì Zhōngguó de chuántǒng měishí.",
          "Bánh xuân (春饼), còn gọi là bánh lá sen, bánh mỏng, là loại bánh bột mì làm rất mỏng, là món ăn truyền thống của Trung Quốc.",
        ),
        s(
          "立春时吃春饼是中国的一种古老风俗，被称为“咬春”。",
          "Lìchūn shí chī chūnbǐng shì Zhōngguó de yī zhǒng gǔlǎo fēngsú, bèi chēngwéi “yǎo chūn”.",
          "Ăn bánh xuân vào tiết Lập Xuân là một phong tục cổ xưa của Trung Quốc, được gọi là “cắn xuân”.",
        ),
        s(
          "发展到今天，吃春饼的时间已不再仅限于立春当天。",
          "Fāzhǎn dào jīntiān, chī chūnbǐng de shíjiān yǐ bù zài jǐn xiàn yú Lìchūn dàngtiān.",
          "Phát triển đến ngày nay, thời gian ăn bánh xuân không còn chỉ giới hạn trong ngày Lập Xuân.",
        ),
        s(
          "春饼的做法很多，有烙的，也有蒸的。",
          "Chūnbǐng de zuòfǎ hěn duō, yǒu lào de, yě yǒu zhēng de.",
          "Cách làm bánh xuân có nhiều, có loại áp chảo, cũng có loại hấp.",
        ),
      ],
      [
        s(
          "古代立春当天吃的春饼，是与多种蔬菜一起吃的。",
          "Gǔdài Lìchūn dàngtiān chī de chūnbǐng, shì yǔ duō zhǒng shūcài yīqǐ chī de.",
          "Bánh xuân ăn vào ngày Lập Xuân thời cổ được ăn cùng nhiều loại rau.",
        ),
        s(
          "南方的春饼与北方的不同。",
          "Nánfāng de chūnbǐng yǔ běifāng de bù tóng.",
          "Bánh xuân miền Nam khác với miền Bắc.",
        ),
        s(
          "清代时，春饼用白面做外皮，圆薄均匀，里面包着菜丝，卷成圆筒形，用油炸熟后就可以吃了。",
          "Qīngdài shí, chūnbǐng yòng báimiàn zuò wàipí, yuán báo jūnyún, lǐmiàn bāozhe càisī, juǎn chéng yuántǒngxíng, yòng yóu zhá shú hòu jiù kěyǐ chī le.",
          "Thời nhà Thanh, bánh xuân dùng bột mì trắng làm vỏ, tròn mỏng đều, bên trong gói rau thái sợi, cuốn thành hình ống tròn, chiên chín bằng dầu là có thể ăn.",
        ),
        s(
          "今天我们在立春时也吃这种食品，不过把它称为“春卷”，有甜、咸等不同的馅儿。",
          "Jīntiān wǒmen zài Lìchūn shí yě chī zhè zhǒng shípǐn, búguò bǎ tā chēngwéi “chūnjuǎn”, yǒu tián, xián děng bùtóng de xiànr.",
          "Ngày nay vào Lập Xuân chúng ta cũng ăn món này, nhưng gọi nó là “chả giò” (春卷), có nhân ngọt, mặn khác nhau.",
        ),
      ],
      [
        s(
          "最早的春饼是用麦面烙制或蒸制的薄饼，食用时，常常用豆芽、菠菜、韭菜等炒成合菜一起吃或以春饼包菜食用。",
          "Zuì zǎo de chūnbǐng shì yòng màimiàn làozhì huò zhēngzhì de báobǐng, shíyòng shí, chángcháng yòng dòuyá, bōcài, jiǔcài děng chǎo chéng hécài yīqǐ chī huò yǐ chūnbǐng bāo cài shíyòng.",
          "Bánh xuân sớm nhất là bánh mỏng làm từ bột lúa mạch, áp chảo hoặc hấp; khi ăn thường dùng giá đỗ, rau chân vịt, hẹ… xào thành món hợp thái ăn cùng, hoặc dùng bánh xuân cuốn rau để ăn.",
        ),
        s(
          "传说吃了春饼和其中所包的各种蔬菜，地里的庄稼就会大丰收。",
          "Chuánshuō chī le chūnbǐng hé qízhōng suǒ bāo de gèzhǒng shūcài, dì lǐ de zhuāngjia jiù huì dà fēngshōu.",
          "Truyền thuyết nói ăn bánh xuân và các loại rau gói trong đó thì hoa màu trên đồng sẽ được mùa lớn.",
        ),
        s(
          "有的地区认为吃了包有芹菜、韭菜的春饼，会使人们更勤劳、生命更长久、家业更兴旺。",
          "Yǒu de dìqū rènwéi chī le bāo yǒu qíncài, jiǔcài de chūnbǐng, huì shǐ rénmen gèng qínláo, shēngmìng gèng chángjiǔ, jiāyè gèng xīngwàng.",
          "Một số vùng cho rằng ăn bánh xuân có cần tây, hẹ sẽ khiến con người chăm chỉ hơn, sống lâu hơn, gia nghiệp hưng thịnh hơn.",
        ),
      ],
      [
        s(
          "在食用时间上，大部分地区仍流行立春时吃春饼的古俗，福建、广州一些地区在清明节前后吃春饼。",
          "Zài shíyòng shíjiān shàng, dà bùfen dìqū réng liúxíng Lìchūn shí chī chūnbǐng de gǔsú, Fújiàn, Guǎngzhōu yīxiē dìqū zài Qīngmíng Jié qiánhòu chī chūnbǐng.",
          "Về thời gian ăn, phần lớn các vùng vẫn lưu hành tục xưa ăn bánh xuân vào Lập Xuân; một số nơi ở Phúc Kiến, Quảng Châu ăn bánh xuân quanh tiết Thanh Minh.",
        ),
        s(
          "在福建漳州，有清明节前吃春饼的习俗，据说这是为了纪念英雄郑成功。",
          "Zài Fújiàn Zhāngzhōu, yǒu Qīngmíng Jié qián chī chūnbǐng de xísú, jùshuō zhè shì wèile jìniàn yīngxióng Zhèng Chénggōng.",
          "Ở Chương Châu, Phúc Kiến, có tục ăn bánh xuân trước tiết Thanh Minh, nghe nói là để tưởng nhớ anh hùng Trịnh Thành Công.",
        ),
      ],
    ],
  },
  {
    id: "can-cau",
    title: "鱼竿和鱼",
    titleVi: "Cần câu và cá",
    range: "78–82",
    paragraphs: [
      [
        s(
          "从前，有两个饥饿的人得到了一位长者的赏赐：一根鱼竿和一篮大鱼。",
          "Cóngqián, yǒu liǎng gè jī’è de rén dédào le yī wèi zhǎngzhě de shǎngcì: yī gēn yúgān hé yī lán dà yú.",
          "Ngày xưa, có hai người đói được một vị trưởng giả ban thưởng: một chiếc cần câu và một giỏ cá lớn.",
        ),
        s(
          "一个人要了一篮鱼，另一个人要了一根鱼竿，然后他们便分开了。",
          "Yī gè rén yào le yī lán yú, lìng yī gè rén yào le yī gēn yúgān, ránhòu tāmen biàn fēnkāi le.",
          "Một người xin giỏ cá, người kia xin cần câu, rồi hai người chia tay nhau.",
        ),
        s(
          "得到鱼的人原地就用干柴生起火煮起了鱼，他还没有品出鲜鱼的肉香，就连鱼带汤吃了个精光，但是不久，他便饿死了。",
          "Dédào yú de rén yuándì jiù yòng gānchái shēng qǐ huǒ zhǔ qǐ le yú, tā hái méiyǒu pǐn chū xiānyú de ròuxiāng, jiù lián yú dài tāng chī le gè jīngguāng, dànshì bùjiǔ, tā biàn è sǐ le.",
          "Người nhận cá nhóm lửa bằng củi khô ngay tại chỗ để nấu cá, chưa kịp nếm ra vị thơm của thịt cá tươi đã ăn sạch cả cá lẫn nước canh, nhưng không lâu sau thì chết đói.",
        ),
        s(
          "另一个人则提着鱼竿继续忍饥挨饿，一步步艰难地向海边走去，可在他已经看到不远处那片蓝色的海洋时，他的最后一点儿力气也用完了，他只能眼巴巴地带着无尽的遗憾死去。",
          "Lìng yī gè rén zé tízhe yúgān jìxù rěn jī ái è, yī bù yī bù jiānnán de xiàng hǎibiān zǒu qù, kě zài tā yǐjīng kàndào bù yuǎn chù nà piàn lánsè de hǎiyáng shí, tā de zuìhòu yīdiǎnr lìqi yě yòng wán le, tā zhǐ néng yǎnbābā de dàizhe wújìn de yíhàn sǐ qù.",
          "Người kia thì xách cần câu tiếp tục chịu đói, từng bước khó nhọc đi về phía biển, nhưng khi vừa thấy biển xanh ở không xa thì chút sức lực cuối cùng cũng cạn, anh chỉ có thể trơ mắt nhìn, mang theo nỗi tiếc nuối vô tận mà chết.",
        ),
      ],
      [
        s(
          "后来，又有两个饥饿的人同样得到了长者赏赐的一根鱼竿和一篮鱼。",
          "Hòulái, yòu yǒu liǎng gè jī’è de rén tóngyàng dédào le zhǎngzhě shǎngcì de yī gēn yúgān hé yī lán yú.",
          "Về sau, lại có hai người đói khác cũng được trưởng giả ban thưởng một cần câu và một giỏ cá.",
        ),
        s(
          "只是他们并没有各奔东西，而是商定共同去寻找大海。",
          "Zhǐshì tāmen bìng méiyǒu gèbèn dōngxī, ér shì shāngdìng gòngtóng qù xúnzhǎo dàhǎi.",
          "Chỉ là họ không mỗi người một ngả, mà bàn bạc cùng nhau đi tìm biển.",
        ),
        s(
          "他们每次只煮一条鱼，走了很长时间后，终于来到了海边。",
          "Tāmen měi cì zhǐ zhǔ yī tiáo yú, zǒu le hěn cháng shíjiān hòu, zhōngyú lái dào le hǎibiān.",
          "Mỗi lần họ chỉ nấu một con cá, đi rất lâu, cuối cùng cũng đến được bờ biển.",
        ),
        s(
          "从此，两个人开始了捕鱼为生的日子。",
          "Cóngcǐ, liǎng gè rén kāishǐ le bǔyú wéi shēng de rìzi.",
          "Từ đó, hai người bắt đầu cuộc sống kiếm sống bằng nghề đánh cá.",
        ),
        s(
          "几年后，他们盖起了房子，有了各自的家庭和子女，有了自己建造的渔船，过上了幸福快乐的生活。",
          "Jǐ nián hòu, tāmen gàiqǐ le fángzi, yǒu le gèzì de jiātíng hé zǐnǚ, yǒu le zìjǐ jiànzào de yúchuán, guò shàng le xìngfú kuàilè de shēnghuó.",
          "Vài năm sau, họ xây nhà, có gia đình và con cái riêng, có thuyền đánh cá do chính mình đóng, sống cuộc đời hạnh phúc vui vẻ.",
        ),
      ],
      [
        s(
          "一个人鼠目寸光，得到的终将是短暂的欢快；一个人目标高远，但也要面对现实的生活。",
          "Yī gè rén shǔmù-cùnguāng, dédào de zhōng jiāng shì duǎnzàn de huānkuài; yī gè rén mùbiāo gāoyuǎn, dàn yě yào miànduì xiànshí de shēnghuó.",
          "Người nhìn gần thấy hẹp (鼠目寸光) thì thứ nhận được rốt cuộc chỉ là niềm vui ngắn ngủi; người có mục tiêu cao xa thì cũng phải đối mặt với cuộc sống thực tế.",
        ),
        s(
          "只有把理想和现实有机结合起来，才有可能成为一个成功的人。",
          "Zhǐyǒu bǎ lǐxiǎng hé xiànshí yǒujī jiéhé qǐlái, cái yǒu kěnéng chéngwéi yī gè chénggōng de rén.",
          "Chỉ khi kết hợp hữu cơ giữa lý tưởng và hiện thực thì mới có thể trở thành người thành công.",
        ),
        s(
          "有时候，一个简单的道理，却足以给人意味深长的生命启示。",
          "Yǒu shíhou, yī gè jiǎndān de dàolǐ, què zúyǐ gěi rén yìwèi shēncháng de shēngmìng qǐshì.",
          "Đôi khi, một đạo lý đơn giản lại đủ để cho người ta bài học sâu sắc về cuộc sống.",
        ),
      ],
    ],
  },
  {
    id: "tien-chung-thu",
    title: "钱锺书",
    titleVi: "Tiền Chung Thư",
    range: "83–86",
    paragraphs: [
      [
        s(
          "钱锺书，中国现代著名作家、学者，一生不把金钱和利益放在心上。",
          "Qián Zhōngshū, Zhōngguó xiàndài zhùmíng zuòjiā, xuézhě, yīshēng bù bǎ jīnqián hé lìyì fàng zài xīn shàng.",
          "Tiền Chung Thư, nhà văn, học giả nổi tiếng của Trung Quốc hiện đại, cả đời không đặt tiền bạc và lợi ích trong lòng.",
        ),
        s(
          "他拒绝所有新闻媒体的采访，中央电视台《东方之子》栏目的记者曾千方百计想采访钱锺书，最后还是遗憾地对全国观众说：“钱锺书先生坚决不接受采访，我们只能尊重他的意见。”",
          "Tā jùjué suǒyǒu xīnwén méitǐ de cǎifǎng, Zhōngyāng Diànshìtái 《Dōngfāng zhī Zǐ》 lánmù de jìzhě céng qiānfāng-bǎijì xiǎng cǎifǎng Qián Zhōngshū, zuìhòu háishi yíhàn de duì quánguó guānzhòng shuō: “Qián Zhōngshū xiānsheng jiānjué bù jiēshòu cǎifǎng, wǒmen zhǐ néng zūnzhòng tā de yìjiàn.”",
          "Ông từ chối phỏng vấn của mọi cơ quan báo chí; phóng viên chuyên mục 《Con người phương Đông》 của Đài Truyền hình Trung ương từng tìm trăm phương nghìn kế muốn phỏng vấn ông, cuối cùng vẫn tiếc nuối nói với khán giả cả nước: “Ông Tiền Chung Thư kiên quyết không nhận phỏng vấn, chúng tôi chỉ có thể tôn trọng ý kiến của ông.”",
        ),
      ],
      [
        s(
          "20世纪80年代，美国一所著名大学邀请钱锺书去讲学，每周只需讲40分钟课，一共只讲12次，就可以给他16万美元，生活费全包，还可以带夫人一起去。",
          "Èrshí shìjì bāshí niándài, Měiguó yī suǒ zhùmíng dàxué yāoqǐng Qián Zhōngshū qù jiǎngxué, měi zhōu zhǐ xū jiǎng sìshí fēnzhōng kè, yīgòng zhǐ jiǎng shí’èr cì, jiù kěyǐ gěi tā shíliù wàn měiyuán, shēnghuófèi quán bāo, hái kěyǐ dài fūrén yīqǐ qù.",
          "Thập niên 80 thế kỷ 20, một trường đại học nổi tiếng của Mỹ mời Tiền Chung Thư sang giảng dạy, mỗi tuần chỉ cần giảng 40 phút, tổng cộng chỉ giảng 12 buổi là có thể trả ông 160.000 đô la Mỹ, bao trọn chi phí sinh hoạt, lại còn có thể đưa phu nhân đi cùng.",
        ),
        s(
          "待遇这么好，可是钱锺书却拒绝了。",
          "Dàiyù zhème hǎo, kěshì Qián Zhōngshū què jùjué le.",
          "Đãi ngộ tốt như vậy, nhưng Tiền Chung Thư lại từ chối.",
        ),
      ],
      [
        s(
          "钱锺书发表著名小说《围城》后，不仅在国内引起轰动，而且在国外反响也很大。",
          "Qián Zhōngshū fābiǎo zhùmíng xiǎoshuō 《Wéichéng》 hòu, bùjǐn zài guónèi yǐnqǐ hōngdòng, érqiě zài guówài fǎnxiǎng yě hěn dà.",
          "Sau khi Tiền Chung Thư xuất bản tiểu thuyết nổi tiếng 《Vây thành》, không chỉ gây chấn động trong nước mà còn có tiếng vang lớn ở nước ngoài.",
        ),
        s(
          "有很多人想见他，一睹他的风采，都被他委婉地拒绝了。",
          "Yǒu hěn duō rén xiǎng jiàn tā, yī dǔ tā de fēngcǎi, dōu bèi tā wěiwǎn de jùjué le.",
          "Rất nhiều người muốn gặp ông, để được chiêm ngưỡng phong thái của ông, nhưng đều bị ông khéo léo từ chối.",
        ),
        s(
          "有一次，一位女士打电话给钱锺书，说她读了《围城》后非常想见他，钱锺书再三拒绝，她仍然坚持要见。",
          "Yǒu yī cì, yī wèi nǚshì dǎ diànhuà gěi Qián Zhōngshū, shuō tā dú le 《Wéichéng》 hòu fēicháng xiǎng jiàn tā, Qián Zhōngshū zàisān jùjué, tā réngrán jiānchí yào jiàn.",
          "Có lần, một nữ sĩ gọi điện cho Tiền Chung Thư, nói đọc 《Vây thành》 xong rất muốn gặp ông, Tiền Chung Thư từ chối nhiều lần, bà vẫn khăng khăng đòi gặp.",
        ),
        s(
          "钱锺书幽默地对她说：“如果你吃了个鸡蛋觉得不错，为什么一定要认识那只下蛋的母鸡呢？”",
          "Qián Zhōngshū yōumò de duì tā shuō: “Rúguǒ nǐ chī le gè jīdàn juéde búcuò, wèishénme yīdìng yào rènshi nà zhī xià dàn de mǔjī ne?”",
          "Tiền Chung Thư hóm hỉnh nói với bà: “Nếu bà ăn một quả trứng thấy ngon, thì cần gì nhất định phải quen con gà mái đẻ ra nó?”",
        ),
      ],
      [
        s(
          "1991年11月钱锺书80岁生日前夕，家中电话不断，亲朋好友、学者名人纷纷要给他祝寿，很多人要为他开祝寿会、学术讨论会等，都被钱锺书一概推辞。",
          "Yī jiǔ jiǔ yī nián shíyī yuè Qián Zhōngshū bāshí suì shēngrì qiánxī, jiāzhōng diànhuà bùduàn, qīnpéng hǎoyǒu, xuézhě míngrén fēnfēn yào gěi tā zhùshòu, hěn duō rén yào wèi tā kāi zhùshòuhuì, xuéshù tǎolùnhuì děng, dōu bèi Qián Zhōngshū yīgài tuīcí.",
          "Tháng 11 năm 1991, trước sinh nhật 80 tuổi của Tiền Chung Thư, điện thoại trong nhà reo không dứt, người thân bạn bè, học giả danh nhân đều lần lượt muốn chúc thọ ông, nhiều người muốn tổ chức tiệc mừng thọ, hội thảo học thuật cho ông, nhưng đều bị ông từ chối hết.",
        ),
      ],
    ],
  },
  {
    id: "thanh-tin",
    title: "诚信",
    titleVi: "Thành tín (chữ tín)",
    range: "87–90",
    paragraphs: [
      [
        s(
          "诚信是一种道德，是我们的第二张“身份证”，是日常行为的诚实和正式交往的信用的合称。",
          "Chéngxìn shì yī zhǒng dàodé, shì wǒmen de dì èr zhāng “shēnfènzhèng”, shì rìcháng xíngwéi de chéngshí hé zhèngshì jiāowǎng de xìnyòng de héchēng.",
          "Thành tín là một loại đạo đức, là “chứng minh thư” thứ hai của chúng ta, là tên gọi chung của sự trung thực trong hành vi thường ngày và sự tín nhiệm trong giao thiệp chính thức.",
        ),
        s(
          "即待人处事要真诚、老实、讲信誉。",
          "Jí dàirén chǔshì yào zhēnchéng, lǎoshi, jiǎng xìnyù.",
          "Tức là đối nhân xử thế phải chân thành, thật thà, coi trọng uy tín.",
        ),
        s(
          "诚信是中国人的传统美德之一。",
          "Chéngxìn shì Zhōngguórén de chuántǒng měidé zhī yī.",
          "Thành tín là một trong những đức tính tốt đẹp truyền thống của người Trung Quốc.",
        ),
        s(
          "无论在过去还是现在，诚信对于人类的社会文明建设都是极为重要的。",
          "Wúlùn zài guòqù háishi xiànzài, chéngxìn duìyú rénlèi de shèhuì wénmíng jiànshè dōu shì jíwéi zhòngyào de.",
          "Dù là quá khứ hay hiện tại, thành tín đều cực kỳ quan trọng đối với việc xây dựng văn minh xã hội của nhân loại.",
        ),
        s(
          "在现代社会，商人在签订合约时，都会希望对方信守合约。",
          "Zài xiàndài shèhuì, shāngrén zài qiāndìng héyuē shí, dōu huì xīwàng duìfāng xìnshǒu héyuē.",
          "Trong xã hội hiện đại, thương nhân khi ký hợp đồng đều mong đối phương tuân thủ hợp đồng.",
        ),
        s(
          "诚信更是各种商业活动中最重要的竞争手段，是市场经济的灵魂，是企业家一张真正的“金质名片”。",
          "Chéngxìn gèng shì gèzhǒng shāngyè huódòng zhōng zuì zhòngyào de jìngzhēng shǒuduàn, shì shìchǎng jīngjì de línghún, shì qǐyèjiā yī zhāng zhēnzhèng de “jīnzhì míngpiàn”.",
          "Thành tín còn là thủ đoạn cạnh tranh quan trọng nhất trong các hoạt động thương mại, là linh hồn của kinh tế thị trường, là “danh thiếp vàng” thực sự của doanh nhân.",
        ),
        s(
          "如果大家都不讲诚信，社会就会秩序混乱，彼此之间就没有信任感，后果将会很严重。",
          "Rúguǒ dàjiā dōu bù jiǎng chéngxìn, shèhuì jiù huì zhìxù hùnluàn, bǐcǐ zhījiān jiù méiyǒu xìnrèn gǎn, hòuguǒ jiāng huì hěn yánzhòng.",
          "Nếu mọi người đều không giữ chữ tín, xã hội sẽ rối loạn trật tự, giữa người với người không còn lòng tin, hậu quả sẽ rất nghiêm trọng.",
        ),
        s(
          "正如中国一本古书中所说：如果君臣不讲信用，那么百姓就会在背后议论朝廷，国家就不得安宁；",
          "Zhèngrú Zhōngguó yī běn gǔshū zhōng suǒ shuō: rúguǒ jūnchén bù jiǎng xìnyòng, nàme bǎixìng jiù huì zài bèihòu yìlùn cháotíng, guójiā jiù bùdé ānníng;",
          "Đúng như một cuốn sách cổ của Trung Quốc từng nói: nếu vua tôi không giữ tín, thì dân chúng sẽ bàn tán sau lưng triều đình, đất nước sẽ không yên;",
        ),
        s(
          "如果赏罚不讲信用，那么老百姓就会轻易犯法，法令就难以实施；",
          "Rúguǒ shǎngfá bù jiǎng xìnyòng, nàme lǎobǎixìng jiù huì qīngyì fànfǎ, fǎlìng jiù nányǐ shíshī;",
          "nếu thưởng phạt không giữ tín, thì dân thường dễ phạm pháp, pháp lệnh khó thi hành;",
        ),
        s(
          "如果交朋友不讲信用，那么朋友之间就会互相怨恨；",
          "Rúguǒ jiāo péngyou bù jiǎng xìnyòng, nàme péngyou zhījiān jiù huì hùxiāng yuànhèn;",
          "nếu kết bạn không giữ tín, thì bạn bè sẽ oán hận nhau;",
        ),
        s(
          "如果工人没有信用，那么手工产品就会质量粗糙，把质量差的东西当成质量好的东西。",
          "Rúguǒ gōngrén méiyǒu xìnyòng, nàme shǒugōng chǎnpǐn jiù huì zhìliàng cūcāo, bǎ zhìliàng chà de dōngxi dàngchéng zhìliàng hǎo de dōngxi.",
          "nếu người thợ không có tín, thì sản phẩm thủ công sẽ chất lượng thô ráp, coi hàng kém là hàng tốt.",
        ),
        s(
          "可见，失去诚信对社会的危害有多大！",
          "Kějiàn, shīqù chéngxìn duì shèhuì de wēihài yǒu duō dà!",
          "Có thể thấy, mất đi thành tín gây hại cho xã hội lớn đến nhường nào!",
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

export default function HskReading() {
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
