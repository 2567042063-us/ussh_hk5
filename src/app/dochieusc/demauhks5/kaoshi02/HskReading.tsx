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

/* HSK 5 – Mô phỏng đề 1 – Đọc, Phần 3 (câu 71–90) */
const PASSAGES: Passage[] = [
  {
    id: "ba-lao-nhan",
    title: "三位老人",
    titleVi: "Ba cụ già",
    range: "71–74",
    paragraphs: [
      [
        s(
          "一妇人发现三位老人坐在她家门前，就请他们进屋休息。",
          "Yī fùrén fāxiàn sān wèi lǎorén zuò zài tā jiā ménqián, jiù qǐng tāmen jìn wū xiūxi.",
          "Một người phụ nữ thấy ba cụ già ngồi trước cửa nhà mình, bèn mời họ vào nhà nghỉ ngơi.",
        ),
        s(
          "一位老人说：“我们三人分别叫财富、成功和爱，我们不能同时进入您的屋子，您最好问问您的家人喜欢让谁进去。”",
          "Yī wèi lǎorén shuō: “Wǒmen sān rén fēnbié jiào cáifù, chénggōng hé ài, wǒmen bùnéng tóngshí jìnrù nín de wūzi, nín zuìhǎo wènwen nín de jiārén xǐhuan ràng shéi jìnqù.”",
          "Một cụ nói: “Ba chúng tôi tên lần lượt là Giàu có, Thành công và Tình yêu, chúng tôi không thể cùng lúc vào nhà bà, tốt nhất bà hỏi người nhà xem họ thích mời ai vào.”",
        ),
        s(
          "妇人进屋告诉了丈夫。",
          "Fùrén jìn wū gàosu le zhàngfu.",
          "Người phụ nữ vào nhà kể lại cho chồng.",
        ),
        s(
          "丈夫说：“那就请财富进来吧，让我们家充满财富。”",
          "Zhàngfu shuō: “Nà jiù qǐng cáifù jìnlái ba, ràng wǒmen jiā chōngmǎn cáifù.”",
          "Người chồng nói: “Vậy thì mời Giàu có vào đi, để nhà ta tràn đầy của cải.”",
        ),
        s(
          "妇人反对，说：“为什么不请成功进来呢？”",
          "Fùrén fǎnduì, shuō: “Wèishénme bù qǐng chénggōng jìnlái ne?”",
          "Người vợ phản đối, nói: “Sao không mời Thành công vào?”",
        ),
        s(
          "这时一旁的女儿说话了：“还是请爱进来吧，让我们家充满爱！”",
          "Zhè shí yīpáng de nǚ’ér shuōhuà le: “Háishi qǐng ài jìnlái ba, ràng wǒmen jiā chōngmǎn ài!”",
          "Lúc này cô con gái đứng bên cạnh lên tiếng: “Hay là mời Tình yêu vào đi, để nhà ta tràn đầy tình yêu thương!”",
        ),
        s(
          "夫妇俩都觉得女儿的意见最好。",
          "Fūfù liǎ dōu juéde nǚ’ér de yìjiàn zuì hǎo.",
          "Hai vợ chồng đều thấy ý kiến của con gái là hay nhất.",
        ),
        s(
          "于是妇人出来说：“你们谁叫爱？请跟我进屋。”",
          "Yúshì fùrén chūlái shuō: “Nǐmen shéi jiào ài? Qǐng gēn wǒ jìn wū.”",
          "Thế là người phụ nữ ra nói: “Trong các cụ ai tên là Tình yêu? Xin theo tôi vào nhà.”",
        ),
        s(
          "名字叫“爱”的老人站起来向屋里走，其他两位老人也站起来跟着向屋里走。",
          "Míngzi jiào “ài” de lǎorén zhàn qǐlái xiàng wū lǐ zǒu, qítā liǎng wèi lǎorén yě zhàn qǐlái gēnzhe xiàng wū lǐ zǒu.",
          "Cụ tên “Tình yêu” đứng dậy đi vào nhà, hai cụ còn lại cũng đứng dậy đi theo vào.",
        ),
        s(
          "妇人惊讶地说：“我只请‘爱’进屋，你们怎么也跟着？”",
          "Fùrén jīngyà de shuō: “Wǒ zhǐ qǐng ‘ài’ jìn wū, nǐmen zěnme yě gēnzhe?”",
          "Người phụ nữ ngạc nhiên nói: “Tôi chỉ mời ‘Tình yêu’ vào nhà, sao các cụ cũng đi theo?”",
        ),
        s(
          "这两位老人说：“如果您请我们两位中的一位，其余的就不进去，可你请的是‘爱’，他去哪儿，我们就去哪儿。”",
          "Zhè liǎng wèi lǎorén shuō: “Rúguǒ nín qǐng wǒmen liǎng wèi zhōng de yī wèi, qíyú de jiù bù jìnqù, kě nǐ qǐng de shì ‘ài’, tā qù nǎr, wǒmen jiù qù nǎr.”",
          "Hai cụ này nói: “Nếu bà mời một trong hai chúng tôi thì những người còn lại sẽ không vào, nhưng bà mời là ‘Tình yêu’, ông ấy đi đâu thì chúng tôi đi đó.”",
        ),
        s(
          "看来，哪里有爱，哪里就有财富和成功。",
          "Kànlái, nǎlǐ yǒu ài, nǎlǐ jiù yǒu cáifù hé chénggōng.",
          "Xem ra, nơi nào có tình yêu, nơi đó có của cải và thành công.",
        ),
      ],
    ],
  },
  {
    id: "ngu-vuong",
    title: "渔王",
    titleVi: "Vua đánh cá",
    range: "75–78",
    paragraphs: [
      [
        s(
          "从前，有个渔夫有着一流的捕鱼技术，被人们称作“渔王”。",
          "Cóngqián, yǒu gè yúfū yǒuzhe yīliú de bǔyú jìshù, bèi rénmen chēngzuò “yúwáng”.",
          "Ngày xưa, có một ngư dân có kỹ thuật đánh cá hạng nhất, được người ta gọi là “Ngư Vương” (vua đánh cá).",
        ),
        s(
          "然而，渔王年老的时候却经常抱怨三个儿子。",
          "Rán’ér, yúwáng niánlǎo de shíhou què jīngcháng bàoyuàn sān gè érzi.",
          "Thế nhưng, khi về già Ngư Vương lại thường oán trách ba người con trai.",
        ),
        s(
          "因为他把最重要的捕鱼诀窍都毫无保留地教给儿子们，但是三个儿子的捕鱼技术却连一般渔夫的水平都达不到。",
          "Yīnwèi tā bǎ zuì zhòngyào de bǔyú juéqiào dōu háowú bǎoliú de jiāo gěi érzimen, dànshì sān gè érzi de bǔyú jìshù què lián yībān yúfū de shuǐpíng dōu dá bù dào.",
          "Vì ông đã truyền hết, không giữ lại, những bí quyết đánh cá quan trọng nhất cho các con, nhưng kỹ thuật đánh cá của ba người con lại không đạt nổi trình độ của một ngư dân bình thường.",
        ),
        s(
          "于是他经常向人诉说：“我真不明白，我捕鱼的技术这么好，我的儿子们为什么这么差？”",
          "Yúshì tā jīngcháng xiàng rén sùshuō: “Wǒ zhēn bù míngbai, wǒ bǔyú de jìshù zhème hǎo, wǒ de érzimen wèishénme zhème chà?”",
          "Thế là ông thường than thở với người khác: “Tôi thật không hiểu, kỹ thuật đánh cá của tôi giỏi như vậy, sao các con tôi lại kém đến thế?”",
        ),
      ],
      [
        s(
          "后来，来了一位哲人，问渔王：“你的三个儿子，什么时候开始跟你捕鱼的？”",
          "Hòulái, lái le yī wèi zhérén, wèn yúwáng: “Nǐ de sān gè érzi, shénme shíhou kāishǐ gēn nǐ bǔyú de?”",
          "Sau đó, có một vị triết nhân đến, hỏi Ngư Vương: “Ba người con của ông bắt đầu theo ông đánh cá từ khi nào?”",
        ),
        s(
          "渔王答道：“他们从小就是在渔船上长大的。”",
          "Yúwáng dádào: “Tāmen cóngxiǎo jiùshì zài yúchuán shàng zhǎngdà de.”",
          "Ngư Vương đáp: “Chúng lớn lên trên thuyền đánh cá từ nhỏ.”",
        ),
        s(
          "哲人又问：“孩子们都是跟你学习的捕鱼技术吗？”",
          "Zhérén yòu wèn: “Háizimen dōu shì gēn nǐ xuéxí de bǔyú jìshù ma?”",
          "Triết nhân lại hỏi: “Các con đều học kỹ thuật đánh cá từ ông sao?”",
        ),
        s(
          "渔王说：“当然，我是手把手教给他们的，一丁点儿闪失都没有。”",
          "Yúwáng shuō: “Dāngrán, wǒ shì shǒu bǎ shǒu jiāo gěi tāmen de, yī dīngdiǎnr shǎnshī dōu méiyǒu.”",
          "Ngư Vương nói: “Dĩ nhiên, tôi cầm tay chỉ việc dạy chúng, không để sai sót một chút nào.”",
        ),
        s(
          "哲人问：“孩子们自己捕鱼的时候都在哪里？”",
          "Zhérén wèn: “Háizimen zìjǐ bǔyú de shíhou dōu zài nǎlǐ?”",
          "Triết nhân hỏi: “Khi các con tự đánh cá thì ở đâu?”",
        ),
        s(
          "渔王答：“当然在我的船上。因为有我给他们把关，他们就不可能有闪失。我总告诉他们，哪种征兆会有大鱼，怎么样起网会有最好的收获。”",
          "Yúwáng dá: “Dāngrán zài wǒ de chuán shàng. Yīnwèi yǒu wǒ gěi tāmen bǎguān, tāmen jiù bù kěnéng yǒu shǎnshī. Wǒ zǒng gàosu tāmen, nǎ zhǒng zhēngzhào huì yǒu dàyú, zěnmeyàng qǐ wǎng huì yǒu zuì hǎo de shōuhuò.”",
          "Ngư Vương đáp: “Dĩ nhiên là trên thuyền của tôi. Vì có tôi kiểm soát giúp chúng nên chúng không thể có sai sót. Tôi luôn dặn chúng, dấu hiệu nào thì có cá lớn, kéo lưới thế nào sẽ thu hoạch tốt nhất.”",
        ),
      ],
      [
        s(
          "问完这些问题，哲人告诉渔王：“你将儿子们的一切都安排好了。他们得到了你的宝贵经验，但他们缺少的是自己捕鱼的教训。没有教训和没有经验一样，都不能使人成功。”",
          "Wèn wán zhèxiē wèntí, zhérén gàosu yúwáng: “Nǐ jiāng érzimen de yīqiè dōu ānpái hǎo le. Tāmen dédào le nǐ de bǎoguì jīngyàn, dàn tāmen quēshǎo de shì zìjǐ bǔyú de jiàoxùn. Méiyǒu jiàoxùn hé méiyǒu jīngyàn yīyàng, dōu bùnéng shǐ rén chénggōng.”",
          "Hỏi xong những câu này, triết nhân nói với Ngư Vương: “Ông đã sắp xếp mọi thứ cho các con. Chúng nhận được kinh nghiệm quý báu của ông, nhưng thứ chúng thiếu là bài học tự mình đánh cá. Không có bài học cũng như không có kinh nghiệm, đều không thể giúp người ta thành công.”",
        ),
      ],
    ],
  },
  {
    id: "cong-thuc-cuoi",
    title: "完美笑话公式",
    titleVi: "Công thức câu chuyện cười hoàn hảo",
    range: "79–82",
    paragraphs: [
      [
        s(
          "对于大部分人来说，笑话只是逗人一乐，过后便不再思量。",
          "Duìyú dà bùfen rén lái shuō, xiàohua zhǐshì dòu rén yī lè, guòhòu biàn bù zài sīliang.",
          "Với đa số mọi người, chuyện cười chỉ để mua vui, qua rồi thì không nghĩ lại nữa.",
        ),
        s(
          "但是最近，美国科学家煞有介事地总结出了一个完美笑话的数学公式：x = (fl + no)/po。",
          "Dànshì zuìjìn, Měiguó kēxuéjiā shàyǒujièshì de zǒngjié chū le yī gè wánměi xiàohua de shùxué gōngshì: x = (fl + no)/po.",
          "Nhưng gần đây, các nhà khoa học Mỹ đã nghiêm túc tổng kết ra một công thức toán học cho câu chuyện cười hoàn hảo: x = (fl + no)/po.",
        ),
        s(
          "其中，x表示笑话的完美程度，f表示笑话的有趣程度，l表示笑话的长度，n表示听笑话者笑得前仰后合的次数，o表示引起的尴尬的程度，p表示双关语的数量。",
          "Qízhōng, x biǎoshì xiàohua de wánměi chéngdù, f biǎoshì xiàohua de yǒuqù chéngdù, l biǎoshì xiàohua de chángdù, n biǎoshì tīng xiàohua zhě xiào de qiányǎng-hòuhé de cìshù, o biǎoshì yǐnqǐ de gāngà de chéngdù, p biǎoshì shuāngguānyǔ de shùliàng.",
          "Trong đó, x biểu thị mức độ hoàn hảo của câu chuyện cười, f là mức độ thú vị, l là độ dài, n là số lần người nghe cười nghiêng ngả, o là mức độ gây ngượng ngùng, p là số lượng từ chơi chữ (từ hai nghĩa).",
        ),
        s(
          "x的值在0到200之间，200分的笑话就是最完美的笑话。",
          "x de zhí zài líng dào èrbǎi zhījiān, èrbǎi fēn de xiàohua jiùshì zuì wánměi de xiàohua.",
          "Giá trị của x nằm trong khoảng từ 0 đến 200, câu chuyện cười 200 điểm chính là câu chuyện cười hoàn hảo nhất.",
        ),
      ],
      [
        s(
          "根据上述公式，科学家将完美笑话的内涵定义为：能在语句简练的叙述中，通过具有喜剧因素的妙语让人笑得前仰后合，但又不会引起社交场合的尴尬。",
          "Gēnjù shàngshù gōngshì, kēxuéjiā jiāng wánměi xiàohua de nèihán dìngyì wéi: néng zài yǔjù jiǎnliàn de xùshù zhōng, tōngguò jùyǒu xǐjù yīnsù de miàoyǔ ràng rén xiào de qiányǎng-hòuhé, dàn yòu bù huì yǐnqǐ shèjiāo chǎnghé de gāngà.",
          "Dựa vào công thức trên, các nhà khoa học định nghĩa nội hàm của câu chuyện cười hoàn hảo là: trong một lời kể ngắn gọn, bằng những câu tinh tế có yếu tố hài hước khiến người ta cười nghiêng ngả, nhưng lại không gây ngượng ngùng ở nơi giao tiếp xã hội.",
        ),
        s(
          "科学家认为，笑话成功的关键在于具备让人乐不可支的妙语。",
          "Kēxuéjiā rènwéi, xiàohua chénggōng de guānjiàn zàiyú jùbèi ràng rén lèbùkězhī de miàoyǔ.",
          "Các nhà khoa học cho rằng chìa khóa thành công của câu chuyện cười là có những câu tinh tế khiến người ta vui sướng không thôi.",
        ),
        s(
          "同时，笑话的长度也很有讲究，不能太短也不应太长。",
          "Tóngshí, xiàohua de chángdù yě hěn yǒu jiǎngjiu, bù néng tài duǎn yě bù yīng tài cháng.",
          "Đồng thời, độ dài của câu chuyện cười cũng rất có quy tắc, không thể quá ngắn cũng không nên quá dài.",
        ),
        s(
          "科学家公布的这个笑话公式，对以往强调的双关语因素嗤之以鼻，凡是过多使用双关语的笑话，都被科学家判定为“构思平庸”。",
          "Kēxuéjiā gōngbù de zhège xiàohua gōngshì, duì yǐwǎng qiángdiào de shuāngguānyǔ yīnsù chīzhīyǐbí, fánshì guò duō shǐyòng shuāngguānyǔ de xiàohua, dōu bèi kēxuéjiā pàndìng wéi “gòusī píngyōng”.",
          "Công thức do các nhà khoa học công bố này tỏ ra khinh thường yếu tố chơi chữ từng được nhấn mạnh trước đây; những câu chuyện cười dùng quá nhiều từ hai nghĩa đều bị họ đánh giá là “ý tưởng tầm thường”.",
        ),
      ],
      [
        s(
          "这一笑话公式是由一些心理学家和喜剧表演艺术家切磋后得出的。",
          "Zhè yī xiàohua gōngshì shì yóu yīxiē xīnlǐxuéjiā hé xǐjù biǎoyǎn yìshùjiā qiēcuō hòu déchū de.",
          "Công thức câu chuyện cười này do một số nhà tâm lý học và nghệ sĩ hài cùng trao đổi mà ra.",
        ),
        s(
          "据说，他们进行这项研究的动机是想证明“看似严肃的科学家其实也很有幽默感”。",
          "Jùshuō, tāmen jìnxíng zhè xiàng yánjiū de dòngjī shì xiǎng zhèngmíng “kàn sì yánsù de kēxuéjiā qíshí yě hěn yǒu yōumògǎn”.",
          "Nghe nói, động cơ của họ khi làm nghiên cứu này là muốn chứng minh “những nhà khoa học trông có vẻ nghiêm túc thực ra cũng rất hài hước”.",
        ),
      ],
    ],
  },
  {
    id: "tim-viec",
    title: "找工作之前",
    titleVi: "Trước khi tìm việc",
    range: "83–86",
    paragraphs: [
      [
        s(
          "找工作之前，你要想清楚，你要的是什么？",
          "Zhǎo gōngzuò zhīqián, nǐ yào xiǎng qīngchu, nǐ yào de shì shénme?",
          "Trước khi tìm việc, bạn phải nghĩ cho rõ: bạn muốn gì?",
        ),
        s(
          "大多数人唯一的想法只是——我想要一份工作。",
          "Dà duōshù rén wéiyī de xiǎngfǎ zhǐshì — wǒ xiǎng yào yī fèn gōngzuò.",
          "Suy nghĩ duy nhất của đa số mọi người chỉ là — tôi muốn có một công việc.",
        ),
        s(
          "越是焦急，越饥不择食，越想不清楚，越容易失败，你的经历也越来越差，下一份工作的雇主看着你的简历就皱眉头。",
          "Yuè shì jiāojí, yuè jī bù zé shí, yuè xiǎng bù qīngchu, yuè róngyì shībài, nǐ de jīnglì yě yuè lái yuè chà, xià yī fèn gōngzuò de gùzhǔ kànzhe nǐ de jiǎnlì jiù zhòu méitóu.",
          "Càng nóng vội thì càng “đói không chọn món”, càng không nghĩ rõ, càng dễ thất bại, kinh nghiệm của bạn cũng ngày càng tệ, nhà tuyển dụng của công việc tiếp theo nhìn hồ sơ của bạn là nhăn mày.",
        ),
        s(
          "于是你陷入恶性循环。",
          "Yúshì nǐ xiànrù èxìng xúnhuán.",
          "Thế là bạn rơi vào vòng luẩn quẩn xấu.",
        ),
      ],
      [
        s(
          "我们要处理的事可以分为“重要”和“紧急”，如果不做重要的事，就会常常去做紧急的事。",
          "Wǒmen yào chǔlǐ de shì kěyǐ fēnwéi “zhòngyào” hé “jǐnjí”, rúguǒ bù zuò zhòngyào de shì, jiù huì chángcháng qù zuò jǐnjí de shì.",
          "Những việc chúng ta phải xử lý có thể chia thành “quan trọng” và “khẩn cấp”; nếu không làm việc quan trọng thì sẽ thường xuyên phải làm việc khẩn cấp.",
        ),
        s(
          "比如，锻炼身体保持健康是重要的事，看病则是紧急的事，如果不锻炼身体保持健康，就会常常因为病痛而烦恼。",
          "Bǐrú, duànliàn shēntǐ bǎochí jiànkāng shì zhòngyào de shì, kànbìng zé shì jǐnjí de shì, rúguǒ bù duànliàn shēntǐ bǎochí jiànkāng, jiù huì chángcháng yīnwèi bìngtòng ér fánnǎo.",
          "Ví dụ, tập thể dục giữ gìn sức khỏe là việc quan trọng, còn đi khám bệnh là việc khẩn cấp; nếu không tập thể dục giữ sức khỏe thì sẽ thường xuyên phiền não vì bệnh tật.",
        ),
        s(
          "找工作也是如此，想好自己究竟要什么是重要的事，找工作是紧急的事，想不好，就会常常要找工作。",
          "Zhǎo gōngzuò yě shì rúcǐ, xiǎng hǎo zìjǐ jiūjìng yào shénme shì zhòngyào de shì, zhǎo gōngzuò shì jǐnjí de shì, xiǎng bù hǎo, jiù huì chángcháng yào zhǎo gōngzuò.",
          "Tìm việc cũng vậy: nghĩ cho kỹ rốt cuộc mình muốn gì là việc quan trọng, còn tìm việc là việc khẩn cấp; nghĩ không kỹ thì sẽ thường xuyên phải đi tìm việc.",
        ),
      ],
      [
        s(
          "随之而来的问题是，你的目标应该有多大？",
          "Suí zhī ér lái de wèntí shì, nǐ de mùbiāo yīnggāi yǒu duō dà?",
          "Vấn đề kéo theo là: mục tiêu của bạn nên lớn đến đâu?",
        ),
        s(
          "有两种不同的励志：一种是鼓励人立下大志愿，另一种是鼓励人勇敢面对现实生活，面对普通人的困境。",
          "Yǒu liǎng zhǒng bùtóng de lìzhì: yī zhǒng shì gǔlì rén lìxià dà zhìyuàn, lìng yī zhǒng shì gǔlì rén yǒnggǎn miànduì xiànshí shēnghuó, miànduì pǔtōngrén de kùnjìng.",
          "Có hai loại truyền cảm hứng khác nhau: một loại khuyến khích người ta lập chí lớn, loại kia khuyến khích người ta dũng cảm đối mặt với cuộc sống thực tế, đối mặt với khó khăn của người bình thường.",
        ),
        s(
          "我们都是普通人，不会买彩票中500万元，不会成为比尔·盖茨或者李嘉诚，不会坐飞机掉下来，我们当中很少一部分人会创业成功，大部分人会活过65岁。",
          "Wǒmen dōu shì pǔtōngrén, bù huì mǎi cǎipiào zhòng wǔbǎi wàn yuán, bù huì chéngwéi Bǐ’ěr·Gàicí huòzhě Lǐ Jiāchéng, bù huì zuò fēijī diào xiàlái, wǒmen dāngzhōng hěn shǎo yī bùfen rén huì chuàngyè chénggōng, dà bùfen rén huì huó guò liùshíwǔ suì.",
          "Chúng ta đều là người bình thường, sẽ không trúng xổ số 5 triệu tệ, không trở thành Bill Gates hay Lý Gia Thành, cũng không gặp tai nạn máy bay; trong chúng ta chỉ rất ít người khởi nghiệp thành công, đa số sẽ sống qua 65 tuổi.",
        ),
      ],
      [
        s(
          "所以请你在想自己要什么的时候，“现实”一点。",
          "Suǒyǐ qǐng nǐ zài xiǎng zìjǐ yào shénme de shíhou, “xiànshí” yīdiǎn.",
          "Vì vậy khi nghĩ xem mình muốn gì, hãy “thực tế” một chút.",
        ),
        s(
          "目标定得高些，对于喜欢挑战的人来说有好处，但对于大多数普通人来说，反而比较容易灰心沮丧。",
          "Mùbiāo dìng de gāo xiē, duìyú xǐhuan tiǎozhàn de rén lái shuō yǒu hǎochù, dàn duìyú dàduōshù pǔtōngrén lái shuō, fǎn’ér bǐjiào róngyì huīxīn-jǔsàng.",
          "Đặt mục tiêu cao một chút thì có lợi với người thích thử thách, nhưng với đa số người bình thường thì ngược lại dễ nản lòng, chán nản.",
        ),
      ],
      [
        s(
          "正常人大概要工作35年，就像一场马拉松长跑比赛。",
          "Zhèngcháng rén dàgài yào gōngzuò sānshíwǔ nián, jiù xiàng yī chǎng mǎlāsōng chángpǎo bǐsài.",
          "Người bình thường đại khái phải làm việc 35 năm, giống như một cuộc chạy marathon.",
        ),
        s(
          "要知道，大多数人最后是走到终点的，只有少数人跑过终点。",
          "Yào zhīdào, dàduōshù rén zuìhòu shì zǒu dào zhōngdiǎn de, zhǐyǒu shǎoshù rén pǎo guò zhōngdiǎn.",
          "Phải biết rằng, đa số người cuối cùng là đi bộ đến đích, chỉ có rất ít người chạy qua vạch đích.",
        ),
        s(
          "因此，在刚入职时就去抢领先的位置，并没有太大的意义，还不如找到一个适合自己的位置，慢慢地提升自己，积累经验，为下一步的升职做好准备。",
          "Yīncǐ, zài gāng rùzhí shí jiù qù qiǎng lǐngxiān de wèizhi, bìng méiyǒu tài dà de yìyì, hái bùrú zhǎodào yī gè shìhé zìjǐ de wèizhi, mànmàn de tíshēng zìjǐ, jīlěi jīngyàn, wèi xià yī bù de shēngzhí zuò hǎo zhǔnbèi.",
          "Vì vậy, vừa vào làm đã đi tranh vị trí dẫn đầu thì không có ý nghĩa lớn, chi bằng tìm một vị trí phù hợp với mình, từ từ nâng cao bản thân, tích lũy kinh nghiệm, chuẩn bị tốt cho bước thăng chức tiếp theo.",
        ),
      ],
    ],
  },
  {
    id: "nguoi-noi-tieng",
    title: "名人效应",
    titleVi: "Hiệu ứng người nổi tiếng",
    range: "87–90",
    paragraphs: [
      [
        s(
          "在一个小镇上，有一家格调高雅的餐厅。",
          "Zài yī gè xiǎozhèn shàng, yǒu yī jiā gédiào gāoyǎ de cāntīng.",
          "Ở một thị trấn nhỏ, có một nhà hàng phong cách thanh nhã.",
        ),
        s(
          "店主人察觉到每星期二的生意总是格外冷清，门可罗雀。",
          "Diànzhǔrén chájué dào měi xīngqī’èr de shēngyi zǒngshì géwài lěngqīng, mén kě luó què.",
          "Chủ quán nhận thấy việc làm ăn vào thứ Ba hằng tuần luôn đặc biệt vắng vẻ, ế ẩm (cửa vắng đến mức chim sẻ đậu được).",
        ),
      ],
      [
        s(
          "一个星期二的傍晚，店主人闲来无事，随便翻阅了当地的电话簿，他发现当地竟有一个叫约翰·韦恩的人，与美国当时的一位名人同名同姓。",
          "Yī gè xīngqī’èr de bàngwǎn, diànzhǔrén xiánlái wúshì, suíbiàn fānyuè le dāngdì de diànhuàbù, tā fāxiàn dāngdì jìng yǒu yī gè jiào Yuēhàn·Wéi’ēn de rén, yǔ Měiguó dāngshí de yī wèi míngrén tóngmíng tóngxìng.",
          "Một chiều thứ Ba, chủ quán rảnh rỗi, tiện tay lật danh bạ điện thoại địa phương, phát hiện trong vùng có một người tên John Wayne (约翰·韦恩), trùng họ tên với một người nổi tiếng của Mỹ lúc bấy giờ.",
        ),
        s(
          "这个偶然的发现，使他计上心来。",
          "Zhège ǒurán de fāxiàn, shǐ tā jì shàng xīn lái.",
          "Phát hiện tình cờ này khiến ông nảy ra một kế.",
        ),
        s(
          "他当即打电话给这位约翰·韦恩，说他的名字是随机抽样选出来的，他可以免费获得该餐厅的双份晚餐，时间是下星期二晚上8点，韦恩欣然应邀。",
          "Tā dāngjí dǎ diànhuà gěi zhè wèi Yuēhàn·Wéi’ēn, shuō tā de míngzi shì suíjī chōuyàng xuǎn chūlái de, tā kěyǐ miǎnfèi huòdé gāi cāntīng de shuāngfèn wǎncān, shíjiān shì xià xīngqī’èr wǎnshang bā diǎn, Wéi’ēn xīnrán yìngyāo.",
          "Ông lập tức gọi điện cho ông John Wayne này, nói tên ông được chọn ngẫu nhiên, có thể được tặng miễn phí hai suất ăn tối ở nhà hàng, thời gian là 8 giờ tối thứ Ba tuần sau; Wayne vui vẻ nhận lời.",
        ),
      ],
      [
        s(
          "第二天，这家餐厅门口贴出了一幅巨型海报，上面写着：欢迎约翰·韦恩下星期二光临本餐厅。",
          "Dì èr tiān, zhè jiā cāntīng ménkǒu tiē chū le yī fú jùxíng hǎibào, shàngmiàn xiězhe: huānyíng Yuēhàn·Wéi’ēn xià xīngqī’èr guānglín běn cāntīng.",
          "Hôm sau, cửa nhà hàng dán lên một tấm áp phích khổng lồ, trên đó viết: Chào mừng John Wayne đến nhà hàng vào thứ Ba tuần sau.",
        ),
        s(
          "这引起了当地居民的瞩目与骚动。",
          "Zhè yǐnqǐ le dāngdì jūmín de zhǔmù yǔ sāodòng.",
          "Điều này gây sự chú ý và xôn xao trong dân địa phương.",
        ),
        s(
          "到了星期二，来客大增，创造了该餐厅有史以来的最高纪录，大家都要看看约翰·韦恩这位巨星的风采。",
          "Dào le xīngqī’èr, láikè dà zēng, chuàngzào le gāi cāntīng yǒushǐ yǐlái de zuì gāo jìlù, dàjiā dōu yào kànkan Yuēhàn·Wéi’ēn zhè wèi jùxīng de fēngcǎi.",
          "Đến thứ Ba, khách tăng vọt, lập kỷ lục cao nhất từ trước đến nay của nhà hàng, ai cũng muốn xem phong thái của siêu sao John Wayne.",
        ),
      ],
      [
        s(
          "到了晚上8点，店里开始广播：“约翰·韦恩光临本店，让我们一起欢迎他和他的夫人！”",
          "Dào le wǎnshang bā diǎn, diànlǐ kāishǐ guǎngbō: “Yuēhàn·Wéi’ēn guānglín běn diàn, ràng wǒmen yīqǐ huānyíng tā hé tā de fūrén!”",
          "Đến 8 giờ tối, nhà hàng bắt đầu phát loa: “John Wayne đã đến quán, chúng ta cùng chào đón ông và phu nhân!”",
        ),
        s(
          "霎时，众人目光一齐投向大门，谁知那儿竟站着一位典型的肯塔基州老农民，他的身旁站着一位同他一样不起眼的妇人。",
          "Shàshí, zhòngrén mùguāng yīqí tóu xiàng dàmén, shéi zhī nàr jìng zhànzhe yī wèi diǎnxíng de Kěntǎjī Zhōu lǎo nóngmín, tā de shēnpáng zhànzhe yī wèi tóng tā yīyàng bù qǐyǎn de fùrén.",
          "Chớp mắt, ánh mắt mọi người cùng đổ về phía cửa lớn, ai ngờ ở đó là một lão nông điển hình của bang Kentucky, bên cạnh ông là một người phụ nữ cũng bình thường, không nổi bật như ông.",
        ),
      ],
      [
        s(
          "人们开始一愣，当明白了这是怎么一回事之后，便迸发出了欢笑声。",
          "Rénmen kāishǐ yī lèng, dāng míngbai le zhè shì zěnme yī huí shì zhīhòu, biàn bèngfā chū le huānxiàoshēng.",
          "Mọi người thoạt đầu ngẩn ra, đến khi hiểu chuyện gì xảy ra thì bật cười vang.",
        ),
        s(
          "此后，店主人又继续从电话簿上寻找那些与名人同名的人，请他们星期二来用餐，并出示海报，普告乡亲。",
          "Cǐhòu, diànzhǔrén yòu jìxù cóng diànhuàbù shàng xúnzhǎo nàxiē yǔ míngrén tóngmíng de rén, qǐng tāmen xīngqī’èr lái yòngcān, bìng chūshì hǎibào, pǔgào xiāngqīn.",
          "Sau đó, chủ quán tiếp tục tìm trong danh bạ những người trùng tên với người nổi tiếng, mời họ đến ăn vào thứ Ba, đồng thời dán áp phích, thông báo cho bà con.",
        ),
        s(
          "这竟为生意清淡的星期二带来了高潮。",
          "Zhè jìng wèi shēngyi qīngdàn de xīngqī’èr dàilái le gāocháo.",
          "Điều này lại mang đến cao trào cho ngày thứ Ba vốn ế ẩm.",
        ),
      ],
      [
        s(
          "店主人没花一分钱，他大胆地运用了“名人效应”为自己牟利。",
          "Diànzhǔrén méi huā yī fēn qián, tā dàdǎn de yùnyòng le “míngrén xiàoyìng” wèi zìjǐ móulì.",
          "Chủ quán không tốn một xu, ông đã mạnh dạn vận dụng “hiệu ứng người nổi tiếng” để kiếm lời cho mình.",
        ),
        s(
          "名人为世人所熟悉、喜爱，更能引起人们的好感、关注。",
          "Míngrén wèi shìrén suǒ shúxī, xǐ’ài, gèng néng yǐnqǐ rénmen de hǎogǎn, guānzhù.",
          "Người nổi tiếng được người đời quen thuộc, yêu mến, càng dễ gây thiện cảm và sự chú ý.",
        ),
        s(
          "所以名人的许多举动更容易受到人们的追捧、效仿。",
          "Suǒyǐ míngrén de xǔduō jǔdòng gèng róngyì shòudào rénmen de zhuīpěng, xiàofǎng.",
          "Vì vậy nhiều hành động của người nổi tiếng càng dễ được người ta hâm mộ, bắt chước.",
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

export default function HskReading2() {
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
