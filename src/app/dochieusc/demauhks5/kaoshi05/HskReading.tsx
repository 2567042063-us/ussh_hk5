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

/* HSK 5 – Mô phỏng đề 5 – Đọc, Phần 3 (câu 71–90) */
const PASSAGES: Passage[] = [
  {
    id: "richard",
    title: "赛车手理查",
    titleVi: "Tay đua Richard",
    range: "71–74",
    paragraphs: [
      [
        s(
          "有个叫理查的赛车运动员，当他第一天赛完车后，非常高兴地向母亲报告比赛的结果。",
          "Yǒu gè jiào Lǐchá de sàichē yùndòngyuán, dāng tā dì yī tiān sài wán chē hòu, fēicháng gāoxìng de xiàng mǔqīn bàogào bǐsài de jiéguǒ.",
          "Có một vận động viên đua xe tên Richard (理查), sau ngày đua đầu tiên, anh rất vui mừng báo cho mẹ kết quả cuộc đua.",
        ),
        s(
          "“妈妈！”他冲进家门叫道，“有35辆赛车参加了比赛，我得了第二名！”",
          "“Māma!” Tā chōng jìn jiāmén jiào dào, “yǒu sānshíwǔ liàng sàichē cānjiā le bǐsài, wǒ dé le dì èr míng!”",
          "“Mẹ ơi!” Anh xông vào nhà gọi, “có 35 chiếc xe tham gia cuộc đua, con được hạng nhì!”",
        ),
        s(
          "“你输了！”他的妈妈冷冷地回答道。",
          "“Nǐ shū le!” Tā de māma lěnglěng de huídá dào.",
          "“Con thua rồi!” Mẹ anh lạnh lùng đáp.",
        ),
        s(
          "“妈妈！”理查抗议道，“有这么多的车参加比赛，我第一次跑就得了第二名，这样的成绩难道不是很好吗？”",
          "“Māma!” Lǐchá kàngyì dào, “yǒu zhème duō de chē cānjiā bǐsài, wǒ dì yī cì pǎo jiù dé le dì èr míng, zhèyàng de chéngjì nándào bú shì hěn hǎo ma?”",
          "“Mẹ!” Richard phản đối, “có nhiều xe tham gia như vậy, lần đầu chạy con đã được hạng nhì, thành tích thế này chẳng phải rất tốt sao?”",
        ),
      ],
      [
        s(
          "“理查！”母亲严厉地说道，“相信自己，你不应该跑在任何人的后面！”",
          "“Lǐchá!” Mǔqīn yánlì de shuō dào, “xiāngxìn zìjǐ, nǐ bù yīnggāi pǎo zài rènhé rén de hòumiàn!”",
          "“Richard!” Người mẹ nghiêm khắc nói, “Hãy tin vào bản thân, con không nên chạy sau bất kỳ ai!”",
        ),
      ],
      [
        s(
          "在接下来的20年中，理查一直在努力，终于成为了赛车界的冠军。",
          "Zài jiē xiàlái de èrshí nián zhōng, Lǐchá yīzhí zài nǔlì, zhōngyú chéngwéi le sàichējiè de guànjūn.",
          "Trong 20 năm tiếp theo, Richard luôn nỗ lực, cuối cùng trở thành nhà vô địch làng đua xe.",
        ),
        s(
          "他也成为赛车运动史上赢得奖金最多的赛车手，他创造的多项纪录至今还无人打破。",
          "Tā yě chéngwéi sàichē yùndòngshǐ shàng yíngdé jiǎngjīn zuì duō de sàichēshǒu, tā chuàngzào de duō xiàng jìlù zhìjīn hái wúrén dǎpò.",
          "Anh cũng trở thành tay đua giành nhiều tiền thưởng nhất trong lịch sử đua xe, nhiều kỷ lục anh lập nên đến nay vẫn chưa ai phá được.",
        ),
      ],
      [
        s(
          "“理查，相信自己，你不应该跑在任何人的后面”，这句话一直激励着理查跑在最前面。",
          "“Lǐchá, xiāngxìn zìjǐ, nǐ bù yīnggāi pǎo zài rènhé rén de hòumiàn”, zhè jù huà yīzhí jīlìzhe Lǐchá pǎo zài zuì qiánmiàn.",
          "“Richard, hãy tin vào bản thân, con không nên chạy sau bất kỳ ai”, câu nói này luôn thúc đẩy Richard chạy ở vị trí dẫn đầu.",
        ),
        s(
          "如果你渴望更大的成功，那么就应该相信自己，相信自己是独一无二的，没有什么高不可攀，没有什么不可超越。",
          "Rúguǒ nǐ kěwàng gèng dà de chénggōng, nàme jiù yīnggāi xiāngxìn zìjǐ, xiāngxìn zìjǐ shì dúyī-wú’èr de, méiyǒu shénme gāo bù kě pān, méiyǒu shénme bù kě chāoyuè.",
          "Nếu bạn khao khát thành công lớn hơn, thì nên tin vào bản thân; tin rằng mình là duy nhất, không có gì cao không với tới, không có gì không thể vượt qua.",
        ),
      ],
    ],
  },
  {
    id: "thoi-gian",
    title: "时间就是生命",
    titleVi: "Thời gian là sinh mệnh",
    range: "75–78",
    paragraphs: [
      [
        s(
          "“时间就是生命”，这是我们在生活中经常能够听到的话。",
          "“Shíjiān jiùshì shēngmìng”, zhè shì wǒmen zài shēnghuó zhōng jīngcháng nénggòu tīngdào de huà.",
          "“Thời gian là sinh mệnh”, đây là câu chúng ta thường nghe trong đời sống.",
        ),
        s(
          "在家中，父母经常说；在学校，老师经常说。",
          "Zài jiāzhōng, fùmǔ jīngcháng shuō; zài xuéxiào, lǎoshī jīngcháng shuō.",
          "Ở nhà, cha mẹ thường nói; ở trường, thầy cô thường nói.",
        ),
        s(
          "可是，有多少人能够真正地去重视、去珍惜，像对待生命一样对待时间呢？",
          "Kěshì, yǒu duōshao rén nénggòu zhēnzhèng de qù zhòngshì, qù zhēnxī, xiàng duìdài shēngmìng yīyàng duìdài shíjiān ne?",
          "Nhưng có bao nhiêu người thật sự coi trọng, trân quý, đối xử với thời gian như đối xử với sinh mệnh?",
        ),
      ],
      [
        s(
          "在校园里，一位同学得了感冒，心里非常着急，连课都没上就去医院打针。",
          "Zài xiàoyuán lǐ, yī wèi tóngxué dé le gǎnmào, xīnlǐ fēicháng zháojí, lián kè dōu méi shàng jiù qù yīyuàn dǎzhēn.",
          "Trong khuôn viên trường, một bạn học bị cảm, trong lòng rất lo lắng, chưa kịp lên lớp đã đi bệnh viện tiêm.",
        ),
        s(
          "为什么？因为他很珍惜生命。",
          "Wèishénme? Yīnwèi tā hěn zhēnxī shēngmìng.",
          "Vì sao? Vì bạn ấy rất trân trọng sinh mệnh.",
        ),
        s(
          "可是在身体康复之后，他却在课堂上看小说。这难道是珍惜时间吗？",
          "Kěshì zài shēntǐ kāngfù zhīhòu, tā què zài kètáng shàng kàn xiǎoshuō. Zhè nándào shì zhēnxī shíjiān ma?",
          "Nhưng sau khi cơ thể bình phục, bạn ấy lại đọc tiểu thuyết trong lớp. Chẳng lẽ đó là trân trọng thời gian sao?",
        ),
      ],
      [
        s(
          "一个人要想获得事业上的成功，必须珍惜时间。",
          "Yī gè rén yào xiǎng huòdé shìyè shàng de chénggōng, bìxū zhēnxī shíjiān.",
          "Một người muốn đạt thành công trong sự nghiệp thì phải trân trọng thời gian.",
        ),
        s(
          "只有珍惜时间，才能走向成功。",
          "Zhǐyǒu zhēnxī shíjiān, cái néng zǒuxiàng chénggōng.",
          "Chỉ có trân trọng thời gian mới có thể tiến tới thành công.",
        ),
        s(
          "假如人生以70为限，那么三分之一的时间在睡觉，再除去幼年一段时间，学习工作的时间只有35年左右，也就是一万多天。",
          "Jiǎrú rénshēng yǐ qīshí wéi xiàn, nàme sān fēn zhī yī de shíjiān zài shuìjiào, zài chúqù yòunián yī duàn shíjiān, xuéxí gōngzuò de shíjiān zhǐyǒu sānshíwǔ nián zuǒyòu, yě jiùshì yī wàn duō tiān.",
          "Giả sử đời người giới hạn ở 70 tuổi, thì một phần ba thời gian là để ngủ, trừ đi quãng thời thơ ấu, thời gian học tập làm việc chỉ khoảng 35 năm, tức hơn một vạn ngày.",
        ),
        s(
          "虚度一日就等于浪费生命的万分之一。",
          "Xūdù yī rì jiù děngyú làngfèi shēngmìng de wàn fēn zhī yī.",
          "Lãng phí một ngày bằng lãng phí một phần vạn của sinh mệnh.",
        ),
      ],
      [
        s(
          "聪明的人，利用时间；愚昧的人，等待时间；有志向的人，赢得时间；没有志向的人，放弃时间。",
          "Cōngmíng de rén, lìyòng shíjiān; yúmèi de rén, děngdài shíjiān; yǒu zhìxiàng de rén, yíngdé shíjiān; méiyǒu zhìxiàng de rén, fàngqì shíjiān.",
          "Người thông minh thì tận dụng thời gian; người ngu muội thì chờ đợi thời gian; người có chí hướng thì giành lấy thời gian; người không có chí hướng thì từ bỏ thời gian.",
        ),
        s(
          "愿我们都做一个“聪明的人”“有志向的人”！",
          "Yuàn wǒmen dōu zuò yī gè “cōngmíng de rén” “yǒu zhìxiàng de rén”!",
          "Mong rằng chúng ta đều làm “người thông minh”, “người có chí hướng”!",
        ),
      ],
    ],
  },
  {
    id: "nhiet-ke",
    title: "东东的体温表",
    titleVi: "Nhiệt kế của Đông Đông",
    range: "79–82",
    paragraphs: [
      [
        s(
          "东东有个神奇的体温表，它不仅可以测到体温，还可以测到心情。",
          "Dōngdōng yǒu gè shénqí de tǐwēnbiǎo, tā bùjǐn kěyǐ cèdào tǐwēn, hái kěyǐ cèdào xīnqíng.",
          "Đông Đông có một chiếc nhiệt kế thần kỳ, nó không chỉ đo được nhiệt độ cơ thể mà còn đo được tâm trạng.",
        ),
      ],
      [
        s(
          "东东最怕数学考试，体温表知道他没有准备好不想去参加考试，就把温度升上去很多，东东因此可以请病假而不用去考试了。",
          "Dōngdōng zuì pà shùxué kǎoshì, tǐwēnbiǎo zhīdào tā méiyǒu zhǔnbèi hǎo bù xiǎng qù cānjiā kǎoshì, jiù bǎ wēndù shēng shàngqù hěn duō, Dōngdōng yīncǐ kěyǐ qǐng bìngjià ér bú yòng qù kǎoshì le.",
          "Đông Đông sợ nhất kiểm tra toán, nhiệt kế biết cậu chưa chuẩn bị tốt, không muốn đi thi, bèn nâng nhiệt độ lên rất cao, nhờ vậy Đông Đông xin nghỉ ốm mà không phải đi thi.",
        ),
        s(
          "东东发烧的时候，非常想出去玩儿，体温表得知了他的心情，就把体温的数字降低到正常，东东就高兴地去玩儿了，结果回家后病情更加严重了。",
          "Dōngdōng fāshāo de shíhou, fēicháng xiǎng chūqù wánr, tǐwēnbiǎo dézhī le tā de xīnqíng, jiù bǎ tǐwēn de shùzì jiàngdī dào zhèngcháng, Dōngdōng jiù gāoxìng de qù wánr le, jiéguǒ huí jiā hòu bìngqíng gèngjiā yánzhòng le.",
          "Khi Đông Đông bị sốt, rất muốn ra ngoài chơi, nhiệt kế biết được tâm trạng của cậu, bèn hạ con số nhiệt độ xuống bình thường, Đông Đông vui vẻ đi chơi, kết quả về nhà bệnh nặng thêm.",
        ),
      ],
      [
        s(
          "时间一长，东东发现了是体温表的问题，生气地对它说：“你为什么要自作聪明啊？你就是一个体温表而已，明明白白告诉我事实的真相就好了，你有什么资格随意改变温度？”",
          "Shíjiān yī cháng, Dōngdōng fāxiàn le shì tǐwēnbiǎo de wèntí, shēngqì de duì tā shuō: “Nǐ wèishénme yào zìzuò-cōngmíng a? Nǐ jiùshì yī gè tǐwēnbiǎo éryǐ, míngmíngbáibái gàosu wǒ shìshí de zhēnxiàng jiù hǎo le, nǐ yǒu shénme zīgé suíyì gǎibiàn wēndù?”",
          "Lâu dần, Đông Đông phát hiện ra vấn đề là ở chiếc nhiệt kế, tức giận nói với nó: “Sao mày lại tự cho là thông minh? Mày chỉ là một cái nhiệt kế thôi, cứ nói rõ ràng sự thật cho tao là được, mày có tư cách gì tùy ý thay đổi nhiệt độ?”",
        ),
        s(
          "这时候体温表委屈地说：“我死去的哥哥就是因为每次都告诉了你事实真相，结果就被你给摔碎了啊……”",
          "Zhè shíhou tǐwēnbiǎo wěiqu de shuō: “Wǒ sǐqù de gēge jiùshì yīnwèi měi cì dōu gàosu le nǐ shìshí zhēnxiàng, jiéguǒ jiù bèi nǐ gěi shuāisuì le a……”",
          "Lúc đó nhiệt kế uất ức nói: “Anh trai đã chết của tôi chính là vì lần nào cũng nói cho cậu sự thật, kết quả bị cậu ném vỡ…”",
        ),
      ],
      [
        s(
          "很多人在该做自己的事情的时候，却超越了自己应该负责的职责。",
          "Hěn duō rén zài gāi zuò zìjǐ de shìqing de shíhou, què chāoyuè le zìjǐ yīnggāi fùzé de zhízé.",
          "Rất nhiều người, khi đáng lẽ làm việc của mình thì lại vượt quá chức trách mình phải gánh.",
        ),
        s(
          "本来自己只要做一些小事情就好了，却偏偏想到许多离自己职责很远的事情。",
          "Běnlái zìjǐ zhǐ yào zuò yīxiē xiǎo shìqing jiù hǎo le, què piānpiān xiǎngdào xǔduō lí zìjǐ zhízé hěn yuǎn de shìqing.",
          "Vốn dĩ chỉ cần làm vài việc nhỏ là được, nhưng lại cứ nghĩ đến nhiều việc rất xa chức trách của mình.",
        ),
        s(
          "这样的出发点也许是好的，但具体的工作并不需要每个人都成为政治家。",
          "Zhèyàng de chūfādiǎn yěxǔ shì hǎo de, dàn jùtǐ de gōngzuò bìng bù xūyào měi gè rén dōu chéngwéi zhèngzhìjiā.",
          "Xuất phát điểm như vậy có lẽ là tốt, nhưng công việc cụ thể không cần ai cũng trở thành chính trị gia.",
        ),
        s(
          "如果过了的话，那么每个人实际上都没有把自己应该做的工作做好，那才是最没有职业道德的！",
          "Rúguǒ guò le de huà, nàme měi gè rén shíjìshàng dōu méiyǒu bǎ zìjǐ yīnggāi zuò de gōngzuò zuò hǎo, nà cái shì zuì méiyǒu zhíyè dàodé de!",
          "Nếu làm quá đi, thì thực tế là ai cũng không làm tốt việc mình cần làm, đó mới là thiếu đạo đức nghề nghiệp nhất!",
        ),
      ],
    ],
  },
  {
    id: "truong-hai-dich",
    title: "张海迪",
    titleVi: "Trương Hải Địch",
    range: "83–86",
    paragraphs: [
      [
        s(
          "张海迪出生在济南。",
          "Zhāng Hǎidí chūshēng zài Jǐnán.",
          "Trương Hải Địch (张海迪) sinh ra ở Tế Nam.",
        ),
        s(
          "5岁的时候得了脊髓病，胸部以下全部失去知觉。",
          "Wǔ suì de shíhou dé le jǐsuǐbìng, xiōngbù yǐxià quánbù shīqù zhījué.",
          "Năm 5 tuổi cô bị bệnh tủy sống, từ ngực trở xuống hoàn toàn mất cảm giác.",
        ),
      ],
      [
        s(
          "在残酷的命运面前，张海迪没有沮丧和怨恨，而是以坚强的毅力和恒心与疾病做斗争，经受了严峻的考验。",
          "Zài cánkù de mìngyùn miànqián, Zhāng Hǎidí méiyǒu jǔsàng hé yuànhèn, ér shì yǐ jiānqiáng de yìlì hé héngxīn yǔ jíbìng zuò dòuzhēng, jīngshòu le yánjùn de kǎoyàn.",
          "Trước số phận tàn khốc, Trương Hải Địch không nản lòng hay oán hận, mà dùng nghị lực kiên cường và lòng bền bỉ chiến đấu với bệnh tật, trải qua thử thách nghiệt ngã.",
        ),
        s(
          "她虽然没有机会走进校门，但却发愤学习，学完了小学、中学的全部课程，自学了英语、日语、德语和世界语，并攻读了大学本科和硕士研究生的课程。",
          "Tā suīrán méiyǒu jīhuì zǒu jìn xiàomén, dàn què fāfèn xuéxí, xué wán le xiǎoxué, zhōngxué de quánbù kèchéng, zìxué le Yīngyǔ, Rìyǔ, Déyǔ hé Shìjièyǔ, bìng gōngdú le dàxué běnkē hé shuòshì yánjiūshēng de kèchéng.",
          "Dù không có cơ hội bước vào cổng trường, cô vẫn dốc sức học tập, học xong toàn bộ chương trình tiểu học, trung học, tự học tiếng Anh, tiếng Nhật, tiếng Đức và Esperanto, đồng thời theo học chương trình đại học và thạc sĩ.",
        ),
        s(
          "15岁时，海迪跟随父母，给农村孩子当起了老师。",
          "Shíwǔ suì shí, Hǎidí gēnsuí fùmǔ, gěi nóngcūn háizi dāng qǐ le lǎoshī.",
          "Năm 15 tuổi, Hải Địch theo cha mẹ, làm cô giáo dạy trẻ em nông thôn.",
        ),
      ],
      [
        s(
          "为了对社会做出更大的贡献，她先后自学了十几种医学名著，同时向有经验的医生请教，学会了针灸等医术，为群众免费治疗达1万多次。",
          "Wèile duì shèhuì zuòchū gèng dà de gòngxiàn, tā xiānhòu zìxué le shí jǐ zhǒng yīxué míngzhù, tóngshí xiàng yǒu jīngyàn de yīshēng qǐngjiào, xuéhuì le zhēnjiǔ děng yīshù, wèi qúnzhòng miǎnfèi zhìliáo dá yī wàn duō cì.",
          "Để cống hiến nhiều hơn cho xã hội, cô lần lượt tự học hơn chục bộ y thư nổi tiếng, đồng thời hỏi han các bác sĩ có kinh nghiệm, học được châm cứu và các thuật chữa bệnh khác, chữa bệnh miễn phí cho quần chúng hơn 10.000 lần.",
        ),
      ],
      [
        s(
          "张海迪怀着“活着就要做个对社会有益的人”的信念，勇于把自己的光和热献给人民。",
          "Zhāng Hǎidí huáizhe “huózhe jiù yào zuò gè duì shèhuì yǒuyì de rén” de xìnniàn, yǒngyú bǎ zìjǐ de guāng hé rè xiàn gěi rénmín.",
          "Trương Hải Địch mang niềm tin “sống là phải làm người có ích cho xã hội”, dũng cảm hiến dâng ánh sáng và hơi ấm của mình cho nhân dân.",
        ),
        s(
          "她以自己的言行，为广大青年做出了一个很好的榜样，告诉我们什么样的人生才是无悔的人生。",
          "Tā yǐ zìjǐ de yánxíng, wèi guǎngdà qīngnián zuòchū le yī gè hěn hǎo de bǎngyàng, gàosu wǒmen shénme yàng de rénshēng cái shì wúhuǐ de rénshēng.",
          "Bằng lời nói và hành động của mình, cô đã làm tấm gương tốt cho đông đảo thanh niên, cho chúng ta biết thế nào mới là cuộc đời không hối hận.",
        ),
      ],
    ],
  },
  {
    id: "tin-ban-than",
    title: "相信自己",
    titleVi: "Tin vào bản thân",
    range: "87–90",
    paragraphs: [
      [
        s(
          "只要人能正确地认识自己，能全面地看待他人和自己，就会感觉自己没那么差，只不过有时候可能自己状态不是最佳或自己太在乎他人的看法。",
          "Zhǐyào rén néng zhèngquè de rènshi zìjǐ, néng quánmiàn de kàndài tārén hé zìjǐ, jiù huì gǎnjué zìjǐ méi nàme chà, zhǐ búguò yǒu shíhou kěnéng zìjǐ zhuàngtài bú shì zuì jiā huò zìjǐ tài zàihu tārén de kànfǎ.",
          "Chỉ cần con người nhận thức đúng về bản thân, nhìn nhận toàn diện về người khác và chính mình, sẽ cảm thấy mình không kém đến thế, chẳng qua đôi khi trạng thái của mình không tốt nhất hoặc mình quá để ý cách nhìn của người khác.",
        ),
        s(
          "他人的看法或想法往往存在片面性，会引起你不必要的伤心或哀愁。",
          "Tārén de kànfǎ huò xiǎngfǎ wǎngwǎng cúnzài piànmiànxìng, huì yǐnqǐ nǐ bù bìyào de shāngxīn huò āichóu.",
          "Cách nhìn hay suy nghĩ của người khác thường mang tính phiến diện (片面性), sẽ khiến bạn đau lòng hay buồn sầu không cần thiết.",
        ),
        s(
          "你只要将做不好的事反反复复多做几次，就会慢慢熟悉，事情就能完成得很好。",
          "Nǐ zhǐyào jiāng zuò bù hǎo de shì fǎnfǎn-fùfù duō zuò jǐ cì, jiù huì mànmàn shúxī, shìqing jiù néng wánchéng de hěn hǎo.",
          "Bạn chỉ cần làm đi làm lại nhiều lần việc mình làm chưa tốt, sẽ dần quen thuộc, và việc sẽ hoàn thành rất tốt.",
        ),
        s(
          "要多给自己一些鼓励，要相信自己有这个能力。",
          "Yào duō gěi zìjǐ yīxiē gǔlì, yào xiāngxìn zìjǐ yǒu zhège nénglì.",
          "Hãy tự khích lệ mình nhiều hơn, hãy tin rằng mình có năng lực này.",
        ),
      ],
      [
        s(
          "人不能一遇到困难就退缩，虽然你努力过，但是人的一生中要遇到许多困难，你必须想尽办法去克服这些困难，才能获得胜利。",
          "Rén bù néng yī yùdào kùnnan jiù tuìsuō, suīrán nǐ nǔlì guo, dànshì rén de yīshēng zhōng yào yùdào xǔduō kùnnan, nǐ bìxū xiǎng jìn bànfǎ qù kèfú zhèxiē kùnnan, cái néng huòdé shènglì.",
          "Con người không thể hễ gặp khó khăn là lùi bước; dù bạn đã nỗ lực, nhưng trong đời người sẽ gặp rất nhiều khó khăn, bạn phải nghĩ mọi cách để vượt qua những khó khăn đó thì mới giành được chiến thắng.",
        ),
        s(
          "要多多学习别人的工作经验，学习别人的长处，观察别人的不足。",
          "Yào duōduō xuéxí biérén de gōngzuò jīngyàn, xuéxí biérén de chángchu, guānchá biérén de bùzú.",
          "Hãy học hỏi nhiều kinh nghiệm làm việc của người khác, học điểm mạnh của họ, quan sát điểm thiếu sót của họ.",
        ),
        s(
          "在这方面下功夫，你就能胜过他们。",
          "Zài zhè fāngmiàn xià gōngfu, nǐ jiù néng shèngguò tāmen.",
          "Dốc công sức ở phương diện này, bạn sẽ vượt qua họ.",
        ),
        s(
          "因此，你要打起精神再次努力奋斗，相信自己的能力一定能战胜困难，因为人定胜天！",
          "Yīncǐ, nǐ yào dǎ qǐ jīngshén zàicì nǔlì fèndòu, xiāngxìn zìjǐ de nénglì yīdìng néng zhànshèng kùnnan, yīnwèi rén dìng shèng tiān!",
          "Vì vậy, bạn phải lấy lại tinh thần, nỗ lực phấn đấu lần nữa, tin rằng năng lực của mình nhất định thắng được khó khăn, vì nhân định thắng thiên!",
        ),
        s(
          "多给自己一些鼓励，让大家一起为你鼓劲儿，就能让你振作精神，努力奋斗。",
          "Duō gěi zìjǐ yīxiē gǔlì, ràng dàjiā yīqǐ wèi nǐ gǔjìnr, jiù néng ràng nǐ zhènzuò jīngshén, nǔlì fèndòu.",
          "Hãy tự khích lệ mình nhiều hơn, để mọi người cùng cổ vũ bạn, sẽ giúp bạn phấn chấn tinh thần, nỗ lực phấn đấu.",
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

export default function HskReading5() {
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
