"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

// 课文: [[ [ "câu có {1|đáp án}", "pinyin", "tiếng Việt" ], ... ], ... ]  (mỗi mảng ngoài = 1 đoạn)
const P = [
  [
    [
      "看到很多朋友买了汽车,李四也买了一辆。",
      "Kàndào hěn duō péngyou mǎi le qìchē, Lǐ Sì yě mǎi le yí liàng.",
      "Thấy nhiều bạn bè mua ô tô, Lý Tứ cũng mua một chiếc.",
    ],
    [
      "去办理牌照的时候,工作人员{1|对}他说,如果多交100块钱,车牌的最后一个号码可以随便挑。",
      "Qù bànlǐ páizhào de shíhou, gōngzuò rényuán duì tā shuō, rúguǒ duō jiāo yìbǎi kuài qián, chēpái de zuìhòu yí ge hàomǎ kěyǐ suíbiàn tiāo.",
      "Lúc đi làm biển số, nhân viên nói với anh ấy rằng nếu nộp thêm 100 tệ thì chữ số cuối của biển số có thể chọn tùy ý.",
    ],
    [
      "李四就多交了100块钱。",
      "Lǐ Sì jiù duō jiāo le yìbǎi kuài qián.",
      "Lý Tứ liền nộp thêm 100 tệ.",
    ],
  ],
  [
    [
      "工作人员说:“从0到3,从5到9,您选哪个数字呀?”",
      "Gōngzuò rényuán shuō: “Cóng líng dào sān, cóng wǔ dào jiǔ, nín xuǎn nǎge shùzì ya?”",
      "Nhân viên nói: “Từ 0 đến 3, từ 5 đến 9, ông chọn số nào ạ?”",
    ],
    [
      "李四说:“我自己决定不{2|了},让我跟妻子商量商量,一会儿我再来告诉您。”",
      "Lǐ Sì shuō: “Wǒ zìjǐ juédìng bu liǎo, ràng wǒ gēn qīzi shāngliang shāngliang, yíhuìr wǒ zài lái gàosu nín.”",
      "Lý Tứ nói: “Tôi tự quyết định không được, để tôi bàn bạc với vợ, lát nữa tôi quay lại nói với anh.”",
    ],
    [
      "工作人员笑着说:“您快点儿啊。”",
      "Gōngzuò rényuán xiào zhe shuō: “Nín kuài diǎnr a.”",
      "Nhân viên cười nói: “Ông nhanh lên nhé.”",
    ],
    [
      "李四说一会儿就来。",
      "Lǐ Sì shuō yíhuìr jiù lái.",
      "Lý Tứ nói lát nữa sẽ đến ngay.",
    ],
  ],
  [
    [
      "李四回到家,对妻子讲了挑号码的事。",
      "Lǐ Sì huí dào jiā, duì qīzi jiǎng le tiāo hàomǎ de shì.",
      "Lý Tứ về đến nhà, kể với vợ chuyện chọn số.",
    ],
    [
      "妻子说:“就挑8嘛,还跟我商量什么?这几年只要带8的东西都卖得快,这个数字最吉利。”",
      "Qīzi shuō: “Jiù tiāo bā ma, hái gēn wǒ shāngliang shénme? Zhè jǐ nián zhǐyào dài bā de dōngxi dōu mài de kuài, zhège shùzì zuì jílì.”",
      "Vợ nói: “Chọn số 8 là được chứ, còn bàn với em làm gì? Mấy năm nay chỉ cần đồ có số 8 đều bán chạy, con số này cát lợi nhất.”",
    ],
    [
      "李四说:“8跟伤疤的‘疤’同音,不太好。我看6比较合适,六六大顺,你看行不行?”",
      "Lǐ Sì shuō: “Bā gēn shāngbā de ‘bā’ tóngyīn, bú tài hǎo. Wǒ kàn liù bǐjiào héshì, liùliù dàshùn, nǐ kàn xíng bu xíng?”",
      "Lý Tứ nói: “8 đồng âm với chữ ‘ba’ trong ‘vết sẹo’, không hay lắm. Anh thấy 6 khá hợp, LỤC LỤC ĐẠI THUẬN, em thấy được không?”",
    ],
    [
      "妻子说:“6和‘流’谐音,流氓、流浪,多难听。我看9这个数不错,你说呢?”",
      "Qīzi shuō: “Liù hé ‘liú’ xiéyīn, liúmáng, liúlàng, duō nántīng. Wǒ kàn jiǔ zhège shù búcuò, nǐ shuō ne?”",
      "Vợ nói: “6 gần âm với ‘lưu’, lưu manh, lưu lạc, nghe khó chịu biết bao. Em thấy số 9 này khá tốt, anh nói xem?”",
    ],
    [
      "李四说:“9好什么?九泉,人一死就说去了九泉。9又和‘救’谐音,救济、救命,都是不吉利的词。还是5吧,你看5怎么样?”",
      "Lǐ Sì shuō: “Jiǔ hǎo shénme? Jiǔquán, rén yì sǐ jiù shuō qù le jiǔquán. Jiǔ yòu hé ‘jiù’ xiéyīn, jiùjì, jiùmìng, dōu shì bù jílì de cí. Háishi wǔ ba, nǐ kàn wǔ zěnmeyàng?”",
      "Lý Tứ nói: “9 tốt chỗ nào? Cửu tuyền, người ta chết là nói xuống cửu tuyền. 9 lại đồng âm với ‘cứu’, cứu tế, cứu mạng, đều là những từ không may mắn. Hay là 5 đi, em thấy 5 thế nào?”",
    ],
    [
      "妻子说:“5更不好了!要是倒数第二位是2、7、8的话,你念念,不就成了‘儿无、妻无、爸无’了吗?另外,5与污染的‘污’谐音,不干净。不能要5,还是7这个数合适。”",
      "Qīzi shuō: “Wǔ gèng bù hǎo le! Yàoshi dàoshǔ dì-èr wèi shì èr, qī, bā de huà, nǐ niànniàn, bú jiù chéng le ‘ér wú, qī wú, bà wú’ le ma? Lìngwài, wǔ yǔ wūrǎn de ‘wū’ xiéyīn, bù gānjìng. Bù néng yào wǔ, háishi qī zhège shù héshì.”",
      "Vợ nói: “5 còn tệ hơn! Nếu chữ số áp chót là 2, 7, 8, anh đọc thử xem, chẳng phải thành ‘không con, không vợ, không bố’ sao? Ngoài ra, 5 đồng âm với ‘ô’ trong ‘ô nhiễm’, không sạch sẽ. Không được lấy 5, vẫn là số 7 hợp hơn.”",
    ],
    [
      "李四说:“7和‘凄惨’的‘凄’同音,也不好。”",
      "Lǐ Sì shuō: “Qī hé ‘qīcǎn’ de ‘qī’ tóngyīn, yě bù hǎo.”",
      "Lý Tứ nói: “7 đồng âm với chữ ‘thê’ trong ‘thê thảm’, cũng không hay.”",
    ],
    [
      "妻子说:“选3行不行?”",
      "Qīzi shuō: “Xuǎn sān xíng bu xíng?”",
      "Vợ nói: “Chọn 3 được không?”",
    ],
    [
      "李四摇摇{3|头}说:“3就是散,就是离婚,多不吉利呀!你想想2可以不可以?”",
      "Lǐ Sì yáoyao tóu shuō: “Sān jiù shì sàn, jiù shì líhūn, duō bù jílì ya! Nǐ xiǎngxiang èr kěyǐ bu kěyǐ?”",
      "Lý Tứ lắc đầu nói: “3 là tan, là ly hôn, xui xẻo biết bao! Em nghĩ xem 2 có được không?”",
    ],
    [
      "妻子分析说:“二流子、二百五,都和2有关。2和‘儿’谐音,当儿子有低人一等的感觉。不行,不行。”",
      "Qīzi fēnxī shuō: “Èrliúzi, èrbǎiwǔ, dōu hé èr yǒuguān. Èr hé ‘ér’ xiéyīn, dāng érzi yǒu dī rén yì děng de gǎnjué. Bù xíng, bù xíng.”",
      "Vợ phân tích: “Nhị lưu tử, nhị bách ngũ, đều liên quan đến 2. 2 đồng âm với ‘nhi’, làm con trai thì có cảm giác thấp kém hơn người. Không được, không được.”",
    ],
    [
      "李四说:“那就选1吧。”",
      "Lǐ Sì shuō: “Nà jiù xuǎn yī ba.”",
      "Lý Tứ nói: “Vậy thì chọn 1 đi.”",
    ],
    [
      "妻子说:“你怎么糊涂了?1是什么好数字呀?一团糟、一场空,1的贬义词太多。”",
      "Qīzi shuō: “Nǐ zěnme hútu le? Yī shì shénme hǎo shùzì ya? Yì tuán zāo, yì chǎng kōng, yī de biǎnyìcí tài duō.”",
      "Vợ nói: “Sao anh hồ đồ thế? 1 là con số tốt gì chứ? Một mớ hỗn độn, công cốc, từ mang nghĩa xấu của 1 nhiều quá.”",
    ],
    [
      "李四说:“没关系,在车牌号中人们不说一,说幺(yāo)。”",
      "Lǐ Sì shuō: “Méi guānxi, zài chēpáihào zhōng rénmen bù shuō yī, shuō yāo.”",
      "Lý Tứ nói: “Không sao, trong biển số xe người ta không đọc ‘yī’, mà đọc ‘yāo’.”",
    ],
    [
      "妻子说:“那就更不好了,‘幺’和‘夭’同音,夭折不就是死了吗?这个更不行了。”",
      "Qīzi shuō: “Nà jiù gèng bù hǎo le, ‘yāo’ hé ‘yāo’ tóngyīn, yāozhé bú jiù shì sǐ le ma? Zhège gèng bù xíng le.”",
      "Vợ nói: “Thế thì càng không tốt, ‘幺’ đồng âm với ‘夭’, yểu chiết chẳng phải là chết sao? Cái này càng không được.”",
    ],
    [
      "李四说:“那就选0吧,0怎么看都是0,永远不会看错。”",
      "Lǐ Sì shuō: “Nà jiù xuǎn líng ba, líng zěnme kàn dōu shì líng, yǒngyuǎn bú huì kàn cuò.”",
      "Lý Tứ nói: “Vậy chọn 0 đi, 0 nhìn kiểu gì cũng là 0, mãi mãi không nhìn nhầm.”",
    ],
    [
      "妻子说:“0和‘灵’同音,灵堂、灵车,都和死人{4|有}关系,最不吉利了。”",
      "Qīzi shuō: “Líng hé ‘líng’ tóngyīn, língtáng, língchē, dōu hé sǐrén yǒu guānxi, zuì bù jílì le.”",
      "Vợ nói: “0 đồng âm với ‘linh’, linh đường, linh xa, đều liên quan đến người chết, bất lợi nhất.”",
    ],
    [
      "李四说:“那就只有4了,我认为这个数字不坏,四季发财,我李四从小到大,平安无事地长这么大,就是和‘4’有关系。”",
      "Lǐ Sì shuō: “Nà jiù zhǐyǒu sì le, wǒ rènwéi zhège shùzì bú huài, sìjì fācái, wǒ Lǐ Sì cóng xiǎo dào dà, píng’ān wú shì de zhǎng zhème dà, jiù shì hé ‘sì’ yǒu guānxi.”",
      "Lý Tứ nói: “Vậy thì chỉ còn 4, tôi cho rằng con số này không tệ, bốn mùa phát tài, Lý Tứ tôi từ nhỏ đến lớn bình an vô sự lớn chừng này, chính là có liên quan đến số ‘4’.”",
    ],
    [
      "妻子说:“别说了,4就是死,谁不知道这是个倒霉的数字?我们要选这个数,人家会笑掉牙的。”",
      "Qīzi shuō: “Bié shuō le, sì jiù shì sǐ, shéi bù zhīdào zhè shì ge dǎoméi de shùzì? Wǒmen yào xuǎn zhège shù, rénjia huì xiào diào yá de.”",
      "Vợ nói: “Đừng nói nữa, 4 chính là chết, ai mà không biết đây là con số xui xẻo? Chúng ta chọn số này, người ta sẽ cười rụng răng mất.”",
    ],
    [
      "李四说:“0到9我们都研究过了,都不行,你说怎么办?”",
      "Lǐ Sì shuō: “Líng dào jiǔ wǒmen dōu yánjiū guo le, dōu bù xíng, nǐ shuō zěnme bàn?”",
      "Lý Tứ nói: “Từ 0 đến 9 chúng ta đều nghiên cứu cả rồi, đều không được, em nói làm sao đây?”",
    ],
    [
      "妻子说:“从0到9,每张纸上各写一个数字,揉成纸团,抓到哪个是{5|哪个}吧。”",
      "Qīzi shuō: “Cóng líng dào jiǔ, měi zhāng zhǐ shàng gè xiě yí ge shùzì, róu chéng zhǐtuán, zhuā dào nǎge shì nǎge ba.”",
      "Vợ nói: “Từ 0 đến 9, mỗi tờ giấy viết một con số, vo thành viên giấy, bốc được cái nào thì là cái đó.”",
    ],
    [
      "李四说:“这个办法不错。”妻子写好10个数字,{6|把}纸团放在一起,随便抓了一个,打开一看……",
      "Lǐ Sì shuō: “Zhège bànfǎ búcuò.” Qīzi xiě hǎo shí ge shùzì, bǎ zhǐtuán fàng zài yìqǐ, suíbiàn zhuā le yí ge, dǎkāi yí kàn……",
      "Lý Tứ nói: 'Cách này khá tốt.' Vợ anh viết xong 10 con số, vò thành những viên giấy nhỏ và gom chúng lại với nhau, rồi tùy ý bốc một viên, mở ra xem thì…",
    ],
    ["妻子伤心地哭{7|了}。", "Qīzi shāngxīn de kū le.", "Vợ buồn bã khóc."],
  ],
  [
    [
      "李四又来到办牌照的窗口前,把纸上的数字给工作人员看了一下儿,说:“就要这个数。”",
      "Lǐ Sì yòu láidào bàn páizhào de chuāngkǒu qián, bǎ zhǐ shàng de shùzì gěi gōngzuò rényuán kàn le yíxiàr, shuō: “Jiù yào zhège shù.”",
      "Lý Tứ lại đến trước quầy làm biển số, đưa con số trên tờ giấy cho nhân viên xem, nói: “Lấy số này.”",
    ],
    [
      "工作人员办完手续后又把100块钱还{8|给}了李四。",
      "Gōngzuò rényuán bàn wán shǒuxù hòu yòu bǎ yìbǎi kuài qián huán gěi le Lǐ Sì.",
      "Nhân viên làm xong thủ tục lại trả 100 tệ cho Lý Tứ.",
    ],
    [
      "李四问:“这100块钱怎么又还给我了?”",
      "Lǐ Sì wèn: “Zhè yìbǎi kuài qián zěnme yòu huán gěi wǒ le?”",
      "Lý Tứ hỏi: “100 tệ này sao lại trả cho tôi?”",
    ],
    [
      "工作人员说:“你选的这个数不加钱。”",
      "Gōngzuò rényuán shuō: “Nǐ xuǎn de zhège shù bù jiā qián.”",
      "Nhân viên nói: “Con số ông chọn không tính thêm tiền.” (Ngầm hiểu: ông bốc trúng số 4, số không nằm trong danh sách được chọn có trả phí.)",
    ],
  ],
];

const ANS = ["对", "了", "头", "有", "哪个", "把", "了", "给"];

// Ghi chú đáp án khác (footer): [số câu, đáp án sách, đáp án khác hoặc "—", ghi chú]
const NOTES = [
  [
    1,
    "对",
    "跟",
    "对他说 và 跟他说 đều đúng (跟 khẩu ngữ hơn); 向他说 ít dùng hơn. Không dùng 告诉 vì phía sau còn 他说.",
  ],
  [
    5,
    "哪个",
    "哪张",
    "抓到哪个是哪个 là cách nói thông dụng; 抓到哪张是哪张 cũng đúng vì mỗi số viết trên một tờ giấy (张).",
  ],
  [
    6,
    "把",
    "将",
    "把纸团放在一起 là khẩu ngữ; 将 là cách nói văn viết, trang trọng, cũng đúng.",
  ],
  [
    7,
    "了",
    "起来",
    "哭了 (đã khóc) hoặc 哭起来 (bật khóc) đều đúng; sách chọn 了.",
  ],
  [3, "头", "—", "摇头 (lắc đầu) là cụm cố định, không có đáp án thay thế."],
  [
    4,
    "有",
    "—",
    "和…有关系 (có liên quan đến…); không dùng 没 vì ý là đều liên quan đến người chết.",
  ],
];

// Hội thoại: [tiêu đề phần, [[người nói, hán, pinyin, việt], ...]]
const C = [
  [
    "(1) 敬酒 Proposing a toast · Mời rượu",
    [
      [
        "A",
        "来,我敬您一杯。",
        "Lái, wǒ jìng nín yì bēi.",
        "Nào, tôi xin mời ông một ly.",
      ],
      ["B", "谢谢!", "Xièxie!", "Cảm ơn!"],
      [
        "A",
        "祝您健康快乐!干杯!",
        "Zhù nín jiànkāng kuàilè! Gānbēi!",
        "Chúc ông mạnh khỏe, vui vẻ! Cạn ly!",
      ],
      ["B", "干杯!", "Gānbēi!", "Cạn ly!"],
    ],
  ],
  [
    "(2) 责备 Blaming · Trách móc ①",
    [
      [
        "A",
        "你怎么能这样说话?",
        "Nǐ zěnme néng zhèyàng shuōhuà?",
        "Sao cậu có thể nói chuyện như vậy?",
      ],
      [
        "B",
        "对不起,我说错了。",
        "Duìbuqǐ, wǒ shuō cuò le.",
        "Xin lỗi, tôi nói sai rồi.",
      ],
    ],
  ],
  [
    "(2) 责备 Blaming · Trách móc ②",
    [
      [
        "A",
        "这件事儿你为什么不告诉我?我们不是好朋友吗?",
        "Zhè jiàn shìr nǐ wèishénme bú gàosu wǒ? Wǒmen bú shì hǎo péngyou ma?",
        "Chuyện này sao cậu không nói với tôi? Chúng ta chẳng phải là bạn tốt sao?",
      ],
      [
        "B",
        "我不想让你知道。",
        "Wǒ bù xiǎng ràng nǐ zhīdào.",
        "Tôi không muốn để cậu biết.",
      ],
      ["A", "你不相信我吗?", "Nǐ bù xiāngxìn wǒ ma?", "Cậu không tin tôi sao?"],
      ["B", "不是。", "Bú shì.", "Không phải."],
    ],
  ],
];

// [no, word, pinyin, pos, hán việt, meaning, usage, ex zh, ex py, ex vi, synonyms, related]
const V = [
  [
    1,
    "牌照",
    "páizhào",
    "名",
    "BÀI CHIẾU",
    "biển số, giấy phép xe · license plate",
    "办理 / 申请 / 挂 + 牌照 · 汽车牌照",
    "他去交通局办理汽车牌照。",
    "Tā qù jiāotōngjú bànlǐ qìchē páizhào.",
    "Anh ấy đến cục giao thông làm biển số xe.",
    "车牌 chēpái: biển số xe (khẩu ngữ) · 执照 zhízhào: giấy phép (kinh doanh, lái xe)",
    "号码 hàomǎ: con số, mã số · 车牌号 chēpáihào: số biển xe",
  ],
  [
    2,
    "伤疤",
    "shāngbā",
    "名",
    "THƯƠNG BA",
    "vết sẹo · scar",
    "Lượng từ: 块 / 道 · 留下 / 有 + 伤疤",
    "他手上有一块伤疤。",
    "Tā shǒu shàng yǒu yí kuài shāngbā.",
    "Trên tay anh ấy có một vết sẹo.",
    "疤痕 bāhén: vết sẹo (trang trọng hơn) · 疤 bā: sẹo (nói tắt)",
    "伤口 shāngkǒu: vết thương · 伤 shāng: bị thương",
  ],
  [
    3,
    "流氓",
    "liúmáng",
    "名",
    "LƯU MANH",
    "lưu manh, côn đồ · rogue; hooligan",
    "Lượng từ: 个 / 群 · 耍流氓 (có hành vi lưu manh) · Sắc thái chê mạnh",
    "那几个流氓在街上打人。",
    "Nà jǐ ge liúmáng zài jiē shàng dǎ rén.",
    "Mấy tên côn đồ đó đánh người trên phố.",
    "无赖 wúlài: vô lại, mặt dày · 恶棍 ègùn: ác côn, kẻ xấu xa · 混混 hùnhùn: du côn (khẩu ngữ)",
    "流 liú: trôi, lưu · 氓 máng: dân du thủ du thực",
  ],
  [
    4,
    "流浪",
    "liúlàng",
    "动",
    "LƯU LÃNG",
    "lang thang, sống phiêu bạt · to lead a vagrant life",
    "在 + nơi + 流浪 · 流浪 + thời gian · 流浪的 + N",
    "他在外面流浪了很多年。",
    "Tā zài wàimiàn liúlàng le hěn duō nián.",
    "Anh ấy lang thang bên ngoài rất nhiều năm.",
    "漂泊 piāobó: phiêu bạt (văn viết) · 流落 liúluò: lưu lạc, sa cơ nơi đất khách",
    "流浪汉 liúlànghàn: người lang thang · 流浪猫 liúlàngmāo: mèo hoang",
  ],
  [
    5,
    "九泉",
    "jiǔquán",
    "名",
    "CỬU TUYỀN",
    "chín suối, cõi âm · netherworld",
    "Văn viết, hay dùng: 九泉之下 (nơi chín suối)",
    "愿他在九泉之下安息。",
    "Yuàn tā zài jiǔquán zhī xià ānxī.",
    "Mong ông yên nghỉ nơi chín suối.",
    "黄泉 huángquán: hoàng tuyền · 阴间 yīnjiān: cõi âm",
    "泉 quán: suối · 九 jiǔ: chín (số nhiều, sâu thẳm)",
  ],
  [
    6,
    "死",
    "sǐ",
    "动",
    "TỬ",
    "chết · to die",
    "Động từ: 死了 · Bổ ngữ mức độ: 累死了, 高兴死了 · Tránh nói trực tiếp, hay thay bằng 去世",
    "他的小狗昨天死了。",
    "Tā de xiǎogǒu zuótiān sǐ le.",
    "Chú chó nhỏ của anh ấy hôm qua đã chết.",
    "去世 qùshì / 逝世 shìshì: qua đời (trang trọng, tôn trọng) · 牺牲 xīshēng: hy sinh · 过世 guòshì: mất",
    "死人 sǐrén: người chết · 死亡 sǐwáng: tử vong",
  ],
  [
    7,
    "救济",
    "jiùjì",
    "动",
    "CỨU TẾ",
    "cứu tế, giúp đỡ tiền của · to relieve; to give financial help to",
    "救济 + người / vùng gặp khó khăn · 救济金 / 救济粮",
    "政府救济灾区的人民。",
    "Zhèngfǔ jiùjì zāiqū de rénmín.",
    "Chính phủ cứu trợ người dân vùng thiên tai.",
    "救助 jiùzhù: cứu giúp · 援助 yuánzhù: viện trợ · 接济 jiējì: giúp đỡ tiền bạc cho người túng thiếu",
    "灾区 zāiqū: vùng thiên tai · 救灾 jiùzāi: cứu thiên tai",
  ],
  [
    8,
    "救命",
    "jiù mìng",
    "动 (离合词)",
    "CỨU MẠNG",
    "cứu mạng · to save sb.’s life",
    "Li hợp: 救了他一命 / 救他的命 · 救命恩人 · Kêu cứu: 救命啊!",
    "医生救了他的命。",
    "Yīshēng jiù le tā de mìng.",
    "Bác sĩ đã cứu mạng anh ấy.",
    "救人 jiù rén: cứu người · 抢救 qiǎngjiù: cấp cứu, cứu chữa khẩn cấp",
    "救命恩人 jiùmìng ēnrén: ân nhân cứu mạng",
  ],
  [
    9,
    "污染",
    "wūrǎn",
    "动 / 名",
    "Ô NHIỄM",
    "làm ô nhiễm; sự ô nhiễm · to pollute",
    "污染 + 河水 / 空气 / 环境 · 环境污染 · 受到污染",
    "工厂污染了河水。",
    "Gōngchǎng wūrǎn le héshuǐ.",
    "Nhà máy làm ô nhiễm nước sông.",
    "玷污 diànwū: làm ô uế (nghĩa bóng, danh dự) · 沾染 zhānrǎn: nhiễm (thói xấu, bệnh)  · (trái nghĩa) 净化 jìnghuà: làm sạch",
    "污 wū: bẩn · 染 rǎn: nhuộm, nhiễm",
  ],
  [
    10,
    "凄惨",
    "qīcǎn",
    "形",
    "THÊ THẢM",
    "thê thảm, đau thương · wretched; miserable",
    "很凄惨 · 凄惨的 + N (生活 / 声音 / 下场) · 过得凄惨",
    "他的晚年生活很凄惨。",
    "Tā de wǎnnián shēnghuó hěn qīcǎn.",
    "Cuộc sống tuổi già của ông ấy rất thê thảm.",
    "悲惨 bēicǎn: bi thảm (nhấn vào bất hạnh) · 凄凉 qīliáng: hiu quạnh, lạnh lẽo buồn (cảnh, tâm trạng)",
    "凄 qī: lạnh lẽo, buồn · 惨 cǎn: thảm",
  ],
  [
    11,
    "散",
    "sàn",
    "动",
    "TÁN",
    "tan, chia tay, giải tán · to separate",
    "Đọc sàn: tan, rời nhau (会散了, 人都散了) · Đọc sǎn: rời rạc, lỏng lẻo (散装, 松散)",
    "会开完了,大家都散了。",
    "Huì kāi wán le, dàjiā dōu sàn le.",
    "Họp xong, mọi người đều giải tán.",
    "分开 fēnkāi: tách ra · 解散 jiěsàn: giải tán · 离散 lísàn: ly tán (người thân)",
    "散步 sànbù: đi dạo · 散心 sànxīn: giải khuây",
  ],
  [
    12,
    "二流子",
    "èrliúzi",
    "名",
    "NHỊ LƯU TỬ",
    "kẻ lêu lổng, du thủ du thực · loafer; idler",
    "Khẩu ngữ, chê; chỉ người lười, không làm việc đàng hoàng",
    "别跟那个二流子在一起。",
    "Bié gēn nàge èrliúzi zài yìqǐ.",
    "Đừng chơi với thằng lêu lổng đó.",
    "混混 hùnhùn: du côn, lăng nhăng · 游手好闲的人 yóushǒu-hàoxián de rén: kẻ rảnh rỗi lêu lổng · 流氓 liúmáng (nặng hơn)",
    "二流 èrliú: hạng hai, loại kém",
  ],
  [
    13,
    "二百五",
    "èrbǎiwǔ",
    "名",
    "NHỊ BÁCH NGŨ",
    "người ngốc nghếch, hay làm bậy · stupid person",
    "Khẩu ngữ, mang tính chê; dùng để mắng người hơi dở, làm việc thiếu suy nghĩ",
    "他真是个二百五,什么都不懂就乱说。",
    "Tā zhēn shì ge èrbǎiwǔ, shénme dōu bù dǒng jiù luàn shuō.",
    "Anh ta đúng là đồ ngố, chẳng hiểu gì mà nói bừa.",
    "傻瓜 shǎguā: đồ ngốc · 笨蛋 bèndàn: đồ ngu · 半吊子 bàndiàozi: nửa vời, làm gì cũng dở dang",
    "二百五 là số 250, nghĩa chê ngốc là cách nói ví von dân gian",
  ],
  [
    14,
    "低人一等",
    "dī rén yì děng",
    "成语",
    "ĐÊ NHÂN NHẤT ĐẲNG",
    "thấp kém hơn người một bậc · inferior to others",
    "觉得 / 感到 + 低人一等 · Trái nghĩa: 高人一等",
    "不要觉得自己低人一等。",
    "Bú yào juéde zìjǐ dī rén yì děng.",
    "Đừng nghĩ mình thấp kém hơn người.",
    "矮人一截 ǎi rén yì jié: thấp hơn người một khúc · 自愧不如 zìkuì bùrú: tự thấy không bằng",
    "高人一等 gāo rén yì děng: cao hơn người một bậc",
  ],
  [
    15,
    "糊涂",
    "hútu",
    "形",
    "HỒ ĐỒ",
    "hồ đồ, lú lẫn · muddled; silly",
    "很糊涂 · 糊涂 + 了 · 装糊涂 (giả vờ không hiểu) · Trái nghĩa: 清楚, 明白",
    "他老了,有点儿糊涂了。",
    "Tā lǎo le, yǒudiǎnr hútu le.",
    "Ông ấy già rồi, hơi lú lẫn.",
    "迷糊 míhu: mơ màng, lơ mơ · 昏庸 hūnyōng: hôn dung, ngu muội (văn viết)",
    "糊 hú: làm nhão, trát · 涂 tú: bôi, trát",
  ],
  [
    16,
    "一团糟",
    "yì tuán zāo",
    "熟语",
    "NHẤT ĐOÀN TAO",
    "một mớ hỗn độn · complete mess; chaos",
    "Làm vị ngữ / bổ ngữ: 乱得一团糟 · 弄得一团糟",
    "他的房间乱得一团糟。",
    "Tā de fángjiān luàn de yì tuán zāo.",
    "Phòng anh ấy bừa bộn rối tung.",
    "乱七八糟 luànqībāzāo: lộn xộn · 一塌糊涂 yìtāhútu: rối tung rối mù",
    "糟 zāo: hỏng, bã · 团 tuán: nhóm, cục",
  ],
  [
    17,
    "一场空",
    "yì chǎng kōng",
    "熟语",
    "NHẤT TRƯỜNG KHÔNG",
    "công cốc, hóa thành không · all in vain",
    "结果 / 到头来 + 一场空 · Lượng từ 场 cho việc đã xảy ra rồi mất",
    "他努力了半年,结果一场空。",
    "Tā nǔlì le bànnián, jiéguǒ yì chǎng kōng.",
    "Anh ấy cố gắng nửa năm, kết quả công cốc.",
    "白费 báifèi: uổng công · 落空 luòkōng: hụt, không thành · 竹篮打水一场空 zhúlán dǎ shuǐ yì chǎng kōng (thành ngữ)",
    "空 kōng: trống rỗng",
  ],
  [
    18,
    "贬义词",
    "biǎnyìcí",
    "名",
    "BIẾM NGHĨA TỪ",
    "từ mang nghĩa chê, xấu · derogatory term",
    "Đối lập: 褒义词 (từ khen), 中性词 (từ trung tính) · 是 + 贬义词",
    "“自私”是贬义词。",
    "“Zìsī” shì biǎnyìcí.",
    "“Ích kỷ” là từ mang nghĩa chê.",
    "Không có từ đồng nghĩa; đối nghĩa: 褒义词 bāoyìcí (từ mang nghĩa khen)",
    "贬 biǎn: chê, hạ thấp · 义 yì: nghĩa",
  ],
  [
    19,
    "夭折",
    "yāozhé",
    "动",
    "YỂU CHIẾT",
    "chết yểu; (nghĩa bóng) thất bại giữa chừng · to die young",
    "Chỉ người còn trẻ / trẻ em · Nghĩa bóng: 计划夭折",
    "这个孩子因病夭折了。",
    "Zhège háizi yīn bìng yāozhé le.",
    "Đứa trẻ này chết yểu vì bệnh.",
    "早逝 zǎoshì: mất sớm · 短命 duǎnmìng: đoản mệnh (khẩu ngữ, hơi nặng)",
    "夭 yāo: chết non",
  ],
  [
    20,
    "灵堂",
    "língtáng",
    "名",
    "LINH ĐƯỜNG",
    "linh đường · mourning hall",
    "设灵堂 / 布置灵堂 · 在灵堂里 + V",
    "灵堂里摆着他的照片。",
    "Língtáng lǐ bǎi zhe tā de zhàopiàn.",
    "Trong linh đường bày ảnh của ông ấy.",
    "灵棚 língpéng: rạp tang (dựng tạm) · Gần nghĩa: 殡仪馆 bìnyíguǎn: nhà tang lễ",
    "灵 líng: linh, vong linh · 追悼会 zhuīdàohuì: lễ truy điệu",
  ],
  [
    21,
    "灵车",
    "língchē",
    "名",
    "LINH XA",
    "xe tang · hearse",
    "Lượng từ: 辆 · 一辆灵车",
    "灵车缓缓地开过来。",
    "Língchē huǎnhuǎn de kāi guòlái.",
    "Xe tang chậm rãi chạy tới.",
    "殡仪车 bìnyíchē: xe tang (cách gọi chính thức)",
    "灵 líng: linh · 车 chē: xe",
  ],
  [
    22,
    "牙",
    "yá",
    "名",
    "NHA",
    "răng · tooth",
    "Lượng từ: 颗 / 个 / 排 · 刷牙 · 牙疼 · Trong bài: 笑掉牙 (cười rụng răng, ý bị người ta chê cười)",
    "他每天早晚都刷牙。",
    "Tā měitiān zǎowǎn dōu shuāyá.",
    "Mỗi sáng tối anh ấy đều đánh răng.",
    "牙齿 yáchǐ: răng (trang trọng hơn, dùng trong y học, văn viết)",
    "牙膏 yágāo: kem đánh răng · 牙医 yáyī: nha sĩ",
  ],
  [
    23,
    "揉",
    "róu",
    "动",
    "NHU",
    "vo, xoa, nhào, dụi · to rub; to crumple up",
    "Tân ngữ: 眼睛 / 面 / 纸 · 揉成 + 团 · 揉一揉",
    "她把纸揉成一团。",
    "Tā bǎ zhǐ róu chéng yì tuán.",
    "Cô ấy vo tờ giấy thành một cục.",
    "搓 cuō: xoa, vò bằng hai tay · 捏 niē: nặn, véo",
    "揉面 róumiàn: nhào bột · 揉眼睛 róu yǎnjing: dụi mắt",
  ],
  [
    24,
    "抓",
    "zhuā",
    "动",
    "TRẢO",
    "bắt, chộp, nắm, bốc · to catch; to grab",
    "Tân ngữ: 小偷 / 一把糖 / 机会 · 抓住 / 抓到 / 抓紧",
    "他抓了一把糖。",
    "Tā zhuā le yì bǎ táng.",
    "Anh ấy bốc một nắm kẹo.",
    "捉 zhuō: bắt (con vật, kẻ trốn) · 握 wò: nắm (chặt tay) · 抓 còn nghĩa là: gãi, cào",
    "抓紧 zhuājǐn: nắm chặt, tranh thủ · 抓住 zhuāzhù: nắm được",
  ],
  [
    25,
    "窗口",
    "chuāngkǒu",
    "名",
    "SONG KHẨU",
    "cửa sổ; quầy giao dịch · window",
    "Lượng từ: 个 · Trong bài: quầy làm thủ tục · 售票窗口 (quầy bán vé)",
    "请到三号窗口办手续。",
    "Qǐng dào sān hào chuāngkǒu bàn shǒuxù.",
    "Mời đến quầy số 3 làm thủ tục.",
    "柜台 guìtái: quầy hàng · Phân biệt: 窗户 chuānghu: cửa sổ (của nhà, xe)",
    "窗 chuāng: cửa sổ · 口 kǒu: miệng, cửa",
  ],
];

// Bài dịch Việt – Trung: lấy câu từ 课文 (P) và 交际会话 (C); bỏ ký hiệu ô trống {n|đáp án}
const stripBlank = (s) => s.replace(/\{\d+\|([^}]*)\}/g, "$1");
const QUIZ_LESSON = {
  id: "gthnq4-lesson25-supplementary",
  title: "",
  items: [
    ...P.flat().map(([zh, pinyin, vietnamese]) => ({
      zh: stripBlank(zh),
      pinyin,
      vietnamese,
    })),
    ...C.map(([speaker, zh, pinyin, vietnamese]) => ({
      speaker,
      zh,
      pinyin,
      vietnamese,
    })),
  ],
};

function Zh({ s }) {
  return s.split(/(\{[^}]+\})/).map((p, i) => {
    const m = p.match(/^\{(\d+)\|(.+)\}$/);
    if (!m) return <span key={i}>{p}</span>;
    return (
      <mark
        key={i}
        className="ztai__zh mx-0.5 rounded bg-yellow-50 px-1 text-sky-700"
      >
        <sup className="mr-0.5 text-[10px] text-gray-500">{m[1]}</sup>
        {m[2]}
      </mark>
    );
  });
}

function Sent({ zh, py, vi, all, who }) {
  const [o, setO] = useState(false);
  const show = all || o;
  return (
    <div
      onClick={() => setO(!o)}
      className={
        "cursor-pointer rounded-lg px-3 py-1 transition " +
        (show ? "bg-stone-50" : "hover:bg-gray-100")
      }
    >
      <div className="ztai__zh text-2xl leading-9 text-gray-900">
        {who && <span className="mr-2 text-stone-600">{who}:</span>}
        <Zh s={zh} />
      </div>
      {show && (
        <div className="mt-1 text-sm">
          <div className="text-gray-500">{py}</div>
          <div className="text-gray-900">{vi}</div>
        </div>
      )}
    </div>
  );
}

function Toggle({ all, setAll }) {
  return (
    <button
      onClick={() => setAll(!all)}
      className="mb-3 cursor-pointer rounded-full border border-sky-300 px-3 py-1 text-sm text-sky-700 hover:bg-sky-50"
    >
      {all ? "Ẩn pinyin + dịch" : "Hiện tất cả pinyin + dịch"}
    </button>
  );
}

export default function Lesson25BaiKhoaPhu() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = ["课文", "生词", "交际会话", "Dịch Việt – Trung"];
  return (
    <div className="mx-auto p-4">
      <h1 className="ztai__zh mb-1 text-2xl">
        第二十五课 吉利的数字 · 补充课文
      </h1>
      <p className="mb-4 text-sm text-stone-500">
        汉语教程 (第3版) 第二册 下 · Bài khoá phụ
      </p>
      <div className="mb-4 flex gap-2 overflow-x-auto border-b border-stone-200 pb-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={
              "shrink-0 rounded-lg px-4 py-1.5 text-sm transition-colors " +
              (tab === i
                ? "bg-stone-800 text-white"
                : "text-stone-600 hover:bg-stone-200")
            }
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 0 && (
        <div>
          <h2 className="mb-1 text-lg font-bold">综合填空 (đã điền đáp án)</h2>
          <div className="mb-3 flex flex-wrap gap-2">
            {ANS.map((a, i) => (
              <span
                key={i}
                className="ztai__zh rounded bg-yellow-50 px-2 py-0.5 text-2xl text-sky-700"
              >
                <sup className="mr-0.5 text-gray-500">{i + 1}</sup>
                {a}
              </span>
            ))}
          </div>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          <Toggle all={all} setAll={setAll} />
          <div className="ztai__zh mb-3 text-center text-2xl">
            哪个数字最吉利
          </div>
          {P.map((para, i) => (
            <div key={i}>
              {para.map((s, j) => (
                <Sent key={j} zh={s[0]} py={s[1]} vi={s[2]} all={all} />
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === 1 && (
        <div>
          <h2 className="mb-3 text-lg font-bold">
            补充生词 · Supplementary words
          </h2>
          <div className="space-y-4">
            {V.map((v) => (
              <div
                key={v[0]}
                className="overflow-hidden rounded-sm border border-stone-300"
              >
                <div className="flex items-center gap-4 bg-gray-50 px-4 py-3">
                  <span className="w-5 text-sm text-gray-400">{v[0]}</span>
                  <div className="text-center">
                    <div className="text-xs text-gray-500">{v[2]}</div>
                    <div className="ztai__zh text-5xl">{v[1]}</div>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">({v[3]})</span>{" "}
                    <span className="font-bold text-red-700">{v[4]}</span>
                    <div className="text-gray-800">{v[5]}</div>
                  </div>
                </div>
                <div className="space-y-2 px-4 py-3 text-sm">
                  <div>
                    <span className="font-semibold">Cách dùng:</span> {v[6]}
                  </div>
                  <div className="rounded-lg bg-sky-50 p-2">
                    <div className="text-lg">{v[7]}</div>
                    <div className="italic text-gray-500">{v[8]}</div>
                    <div className="text-blue-700">{v[9]}</div>
                  </div>
                  <div>
                    <span className="font-semibold">
                      Đồng nghĩa / gần nghĩa:
                    </span>{" "}
                    {v[10]}
                  </div>
                  <div className="text-gray-600">
                    <span className="font-semibold">Mở rộng:</span> {v[11]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 2 && (
        <div>
          <h2 className="ztai__zh mb-1 text-2xl">交际会话 · Communication</h2>
          <p className="mb-2 text-xs text-gray-500">
            Bấm vào từng câu để xem pinyin + tiếng Việt.
          </p>
          <Toggle all={all} setAll={setAll} />
          {C.map((sec, i) => (
            <div key={i} className="mb-4">
              <div className="mb-1 mt-3 border-l-4 border-stone-400 pl-2 font-semibold text-gray-700">
                {sec[0]}
              </div>
              {sec[1].map((c, j) => (
                <Sent
                  key={j}
                  who={c[0]}
                  zh={c[1]}
                  py={c[2]}
                  vi={c[3]}
                  all={all}
                />
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === 3 && <TranslationQuiz lesson={QUIZ_LESSON} />}

      <footer className="mt-8 border-t pt-3 text-sm text-gray-600">
        <div className="mb-1 font-semibold">Ghi chú đáp án khác</div>
        <ul className="list-disc space-y-1 pl-5">
          {NOTES.map((n, i) => (
            <li key={i}>
              ({n[0]}) <b>{n[1]}</b>
              {n[2] !== "—" && (
                <>
                  {" "}
                  hoặc <b>{n[2]}</b>
                </>
              )}
              : {n[3]}
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
