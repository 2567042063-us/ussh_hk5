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

/* HSK 5 – Mô phỏng đề 4 – Đọc, Phần 3 (câu 71–90) */
const PASSAGES: Passage[] = [
  {
    id: "chuot",
    title: "佛塔里的小老鼠",
    titleVi: "Chú chuột nhỏ trong tháp Phật",
    range: "71–74",
    paragraphs: [
      [
        s(
          "一只四处漂泊的小老鼠在佛塔顶上安了家，小老鼠觉得佛塔里的生活实在是幸福极了，",
          "Yī zhī sìchù piāobó de xiǎo lǎoshǔ zài fótǎ dǐng shàng ān le jiā, xiǎo lǎoshǔ juéde fótǎ lǐ de shēnghuó shízài shì xìngfú jí le,",
          "Một chú chuột nhỏ lang thang khắp nơi làm tổ trên đỉnh tháp Phật, chuột thấy cuộc sống trong tháp thật sự quá hạnh phúc,",
        ),
        s(
          "它既可以在各层之间随意穿梭，又可以享受到丰富的供品，它甚至还享有别人所无法想象的特权，",
          "tā jì kěyǐ zài gè céng zhījiān suíyì chuānsuō, yòu kěyǐ xiǎngshòu dào fēngfù de gòngpǐn, tā shènzhì hái xiǎngyǒu biérén suǒ wúfǎ xiǎngxiàng de tèquán,",
          "nó vừa có thể tự do chui lượn giữa các tầng, lại được hưởng cúng phẩm phong phú, thậm chí còn có đặc quyền mà người khác không thể tưởng tượng,",
        ),
        s(
          "那些不为人知的秘籍，它可以随意咀嚼，人们不敢正视的佛像，它可以自由徜徉，兴起之时，甚至还可以在佛像头上留些排泄物。",
          "nàxiē bù wéi rén zhī de mìjí, tā kěyǐ suíyì jǔjué, rénmen bù gǎn zhèngshì de fóxiàng, tā kěyǐ zìyóu chángyáng, xìngqǐ zhī shí, shènzhì hái kěyǐ zài fóxiàng tóu shàng liú xiē páixièwù.",
          "những bí kíp ít người biết, nó có thể tùy ý gặm nhai, những tượng Phật người ta không dám nhìn thẳng, nó có thể tự do dạo bước, lúc hứng lên thậm chí còn có thể để lại chút chất thải trên đầu tượng Phật.",
        ),
        s(
          "每当善男信女们烧香叩头时，这只小老鼠总是看着那令人陶醉的烟雾慢慢升起，它猛抽着鼻子，心中暗笑：“可笑的人类，膝盖竟然这样软，说跪就跪下了！”",
          "Měi dāng shànnán-xìnnǚmen shāoxiāng kòutóu shí, zhè zhī xiǎo lǎoshǔ zǒngshì kànzhe nà lìng rén táozuì de yānwù mànmàn shēngqǐ, tā měng chōuzhe bízi, xīnzhōng ànxiào: “Kěxiào de rénlèi, xīgài jìngrán zhèyàng ruǎn, shuō guì jiù guì xià le!”",
          "Mỗi khi các thiện nam tín nữ thắp hương dập đầu, chú chuột nhỏ luôn nhìn làn khói khiến người ta say mê từ từ bốc lên, nó hít hít mũi, thầm cười trong bụng: “Loài người đáng cười, đầu gối mềm thế, nói quỳ là quỳ xuống!”",
        ),
      ],
      [
        s(
          "有一天，一只饿极了的野猫闯了进来，它一把将小老鼠抓住。",
          "Yǒu yī tiān, yī zhī è jí le de yěmāo chuǎng le jìnlái, tā yī bǎ jiāng xiǎo lǎoshǔ zhuāzhù.",
          "Một hôm, một con mèo hoang đói lả xông vào, một chộp bắt lấy chú chuột nhỏ.",
        ),
        s(
          "“你太过分了，你不能吃我！你应该向我跪拜，我代表着佛！”这位“高贵”的俘虏抗议道。",
          "“Nǐ tài guòfèn le, nǐ bù néng chī wǒ! Nǐ yīnggāi xiàng wǒ guìbài, wǒ dàibiǎozhe fó!” Zhè wèi “gāoguì” de fúlǔ kàngyì dào.",
          "“Ngươi quá đáng rồi, ngươi không được ăn ta! Ngươi phải quỳ lạy ta, ta đại diện cho Phật!” Tên tù binh “cao quý” này phản đối.",
        ),
        s(
          "“你太自不量力了，人们向你跪拜，只是因为你所占的位置，不是因为你！”野猫讥讽道。",
          "“Nǐ tài zì bù liàng lì le, rénmen xiàng nǐ guìbài, zhǐshì yīnwèi nǐ suǒ zhàn de wèizhi, bú shì yīnwèi nǐ!” Yěmāo jīfěng dào.",
          "“Ngươi quá không biết tự lượng sức, người ta quỳ lạy ngươi chỉ vì vị trí ngươi đang chiếm, chứ không phải vì ngươi!” Mèo hoang châm biếm.",
        ),
        s(
          "说话的同时，就将小老鼠撕成了两半。",
          "Shuōhuà de tóngshí, jiù jiāng xiǎo lǎoshǔ sī chéng le liǎng bàn.",
          "Vừa nói, nó vừa xé chú chuột nhỏ thành hai nửa.",
        ),
      ],
    ],
  },
  {
    id: "da-cuoi",
    title: "鹅卵石变钻石",
    titleVi: "Đá cuội hóa kim cương",
    range: "75–78",
    paragraphs: [
      [
        s(
          "一天晚上，一群游牧部落的牧民正准备安营扎寨休息，忽然被一束耀眼的光芒所笼罩。",
          "Yī tiān wǎnshang, yī qún yóumù bùluò de mùmín zhèng zhǔnbèi ānyíng-zhāzhài xiūxi, hūrán bèi yī shù yàoyǎn de guāngmáng suǒ lǒngzhào.",
          "Một buổi tối, một nhóm mục dân thuộc bộ lạc du mục đang chuẩn bị đóng trại nghỉ ngơi thì bỗng bị một chùm ánh sáng chói lóa bao phủ.",
        ),
        s(
          "他们知道神就要出现了。",
          "Tāmen zhīdào shén jiù yào chūxiàn le.",
          "Họ biết thần sắp xuất hiện.",
        ),
        s(
          "因此，他们殷切地期盼着，恭候着来自上苍的重要旨意。",
          "Yīncǐ, tāmen yīnqiè de qīpànzhe, gōnghòuzhe láizì shàngcāng de zhòngyào zhǐyì.",
          "Vì vậy, họ tha thiết mong đợi, kính cẩn chờ đón ý chỉ quan trọng từ trời cao.",
        ),
      ],
      [
        s(
          "最后，神终于说话了：“你们要沿路多捡一些鹅卵石，把它们放在你们的马褡子里。明天晚上，你们会非常快乐，但也会非常懊悔。”",
          "Zuìhòu, shén zhōngyú shuōhuà le: “Nǐmen yào yánlù duō jiǎn yīxiē éluǎnshí, bǎ tāmen fàng zài nǐmen de mǎdāzi lǐ. Míngtiān wǎnshang, nǐmen huì fēicháng kuàilè, dàn yě huì fēicháng àohuǐ.”",
          "Cuối cùng, thần cũng lên tiếng: “Các ngươi hãy nhặt thật nhiều đá cuội dọc đường, bỏ vào túi yên ngựa của các ngươi. Tối mai, các ngươi sẽ rất vui, nhưng cũng sẽ rất hối hận.”",
        ),
      ],
      [
        s(
          "说完，神就消失了。",
          "Shuō wán, shén jiù xiāoshī le.",
          "Nói xong, thần biến mất.",
        ),
        s(
          "牧民们热切的面孔冷了下来，因为他们原本期盼神能够给他们带来无尽的财富和健康，但没想到神却吩咐他们去做这件毫无意义的事。",
          "Mùmínmen rèqiè de miànkǒng lěng le xiàlái, yīnwèi tāmen yuánběn qīpàn shén nénggòu gěi tāmen dàilái wújìn de cáifù hé jiànkāng, dàn méi xiǎngdào shén què fēnfù tāmen qù zuò zhè jiàn háo wú yìyì de shì.",
          "Gương mặt háo hức của các mục dân nguội đi, vì vốn dĩ họ mong thần mang đến cho họ của cải và sức khỏe vô tận, không ngờ thần lại dặn họ đi làm việc vô nghĩa này.",
        ),
        s(
          "但是不管怎样，那毕竟是神的旨意，他们虽然心情低落，但是仍旧各自捡拾了一些鹅卵石，放在他们的马褡子里。",
          "Dànshì bùguǎn zěnyàng, nà bìjìng shì shén de zhǐyì, tāmen suīrán xīnqíng dīluò, dànshì réngjiù gèzì jiǎnshí le yīxiē éluǎnshí, fàng zài tāmen de mǎdāzi lǐ.",
          "Nhưng dù sao đó cũng là ý chỉ của thần, họ tuy tâm trạng chán nản, vẫn mỗi người nhặt một ít đá cuội bỏ vào túi yên ngựa.",
        ),
      ],
      [
        s(
          "就这样，他们又走了一天，当夜幕降临，他们开始安营扎寨时，忽然发现他们昨天放进马褡子里的每一颗鹅卵石都变成了钻石。",
          "Jiù zhèyàng, tāmen yòu zǒu le yī tiān, dāng yèmù jiànglín, tāmen kāishǐ ānyíng-zhāzhài shí, hūrán fāxiàn tāmen zuótiān fàng jìn mǎdāzi lǐ de měi yī kē éluǎnshí dōu biànchéng le zuànshí.",
          "Cứ thế, họ đi thêm một ngày, khi màn đêm buông xuống, họ bắt đầu đóng trại thì bỗng phát hiện từng viên đá cuội họ bỏ vào túi yên ngựa hôm qua đều biến thành kim cương.",
        ),
        s(
          "他们高兴极了，同时也懊悔极了，后悔没有捡拾更多的鹅卵石。",
          "Tāmen gāoxìng jí le, tóngshí yě àohuǐ jí le, hòuhuǐ méiyǒu jiǎnshí gèng duō de éluǎnshí.",
          "Họ vui mừng khôn xiết, đồng thời cũng hối hận khôn cùng, hối vì đã không nhặt nhiều đá cuội hơn.",
        ),
      ],
      [
        s(
          "其实，在我们的日常生活、工作、学习中又何尝不是这样呢？我们要珍惜现在所拥有的。",
          "Qíshí, zài wǒmen de rìcháng shēnghuó, gōngzuò, xuéxí zhōng yòu hécháng bú shì zhèyàng ne? Wǒmen yào zhēnxī xiànzài suǒ yōngyǒu de.",
          "Thật ra, trong đời sống, công việc, học tập hằng ngày của chúng ta, há chẳng phải cũng như vậy sao? Chúng ta phải trân trọng những gì mình đang có.",
        ),
        s(
          "眼前有许多鹅卵石一样的东西被我们如敝屣般地丢弃了，然而，忽然有一天，当我们需要它的时候，它就变成了钻石，而我们却不得不为以前丢弃了它而懊悔不迭。",
          "Yǎnqián yǒu xǔduō éluǎnshí yīyàng de dōngxi bèi wǒmen rú bìxǐ bān de diūqì le, rán’ér, hūrán yǒu yī tiān, dāng wǒmen xūyào tā de shíhou, tā jiù biànchéng le zuànshí, ér wǒmen què bùdébù wèi yǐqián diūqì le tā ér àohuǐ-bùdié.",
          "Trước mắt có nhiều thứ như đá cuội bị chúng ta vứt bỏ như giày rách, nhưng đột nhiên một ngày, khi chúng ta cần đến, nó lại biến thành kim cương, và chúng ta đành hối tiếc không thôi vì trước kia đã vứt bỏ nó.",
        ),
      ],
    ],
  },
  {
    id: "nhay-viec",
    title: "跳槽",
    titleVi: "Nhảy việc",
    range: "79–82",
    paragraphs: [
      [
        s(
          "工作不顺心如意，很多年轻人都会选择跳槽。",
          "Gōngzuò bù shùnxīn rúyì, hěn duō niánqīngrén dōu huì xuǎnzé tiàocáo.",
          "Công việc không thuận tâm như ý, nhiều người trẻ sẽ chọn nhảy việc (跳槽).",
        ),
        s(
          "我并不反对跳槽，但跳槽决不是解决问题的办法。",
          "Wǒ bìng bù fǎnduì tiàocáo, dàn tiàocáo juébù shì jiějué wèntí de bànfǎ.",
          "Tôi không phản đối nhảy việc, nhưng nhảy việc tuyệt đối không phải cách giải quyết vấn đề.",
        ),
        s(
          "很多人跳槽是因为这样或那样的不开心，但这种不开心在现在这个公司不能解决，那么在下一个公司多半也解决不掉。",
          "Hěn duō rén tiàocáo shì yīnwèi zhèyàng huò nàyàng de bù kāixīn, dàn zhè zhǒng bù kāixīn zài xiànzài zhège gōngsī bù néng jiějué, nàme zài xià yī gè gōngsī duōbàn yě jiějué bù diào.",
          "Nhiều người nhảy việc vì những điều không vui thế này thế kia, nhưng nỗi không vui ấy nếu ở công ty hiện tại không giải quyết được thì ở công ty tiếp theo phần lớn cũng không giải quyết được.",
        ),
        s(
          "还有人就是单纯地想换个环境，换个环境你都不知道会碰到什么问题，与其如此，不如就在当下把问题解决掉。",
          "Hái yǒu rén jiùshì dānchún de xiǎng huàn gè huánjìng, huàn gè huánjìng nǐ dōu bù zhīdào huì pèngdào shénme wèntí, yǔqí rúcǐ, bùrú jiù zài dāngxià bǎ wèntí jiějué diào.",
          "Cũng có người chỉ đơn thuần muốn đổi môi trường, mà đổi môi trường bạn cũng chẳng biết sẽ gặp vấn đề gì; thay vì vậy, chi bằng giải quyết vấn đề ngay lúc này.",
        ),
      ],
      [
        s(
          "人生的曲线应该是渐进的，偶尔会遇到低谷，但大趋势总归是曲折向上，而不是像脉冲波一样每每回到起点。",
          "Rénshēng de qūxiàn yīnggāi shì jiànjìn de, ǒu’ěr huì yùdào dīgǔ, dàn dà qūshì zǒngguī shì qūzhé xiàng shàng, ér bú shì xiàng màichōngbō yīyàng měiměi huídào qǐdiǎn.",
          "Đường cong cuộc đời nên là tiến dần dần, thỉnh thoảng gặp đáy thấp, nhưng xu thế lớn rốt cuộc là quanh co đi lên, chứ không phải như sóng xung, lần nào cũng quay về điểm xuất phát.",
        ),
        s(
          "我见过不少面试者，30多岁了，四五份工作经历，每次多则3年，少则1年。",
          "Wǒ jiànguo bù shǎo miànshìzhě, sānshí duō suì le, sì wǔ fèn gōngzuò jīnglì, měi cì duō zé sān nián, shǎo zé yī nián.",
          "Tôi đã gặp không ít ứng viên, ngoài 30 tuổi, có bốn năm công việc, mỗi lần nhiều thì 3 năm, ít thì 1 năm.",
        ),
        s(
          "30多岁时回到起点，从一个初级职位干起，拿初级的薪水，和20多岁的年轻人一起竞争，不觉得有点儿辛苦吗？这种日子好过吗？",
          "Sānshí duō suì shí huídào qǐdiǎn, cóng yī gè chūjí zhíwèi gànqǐ, ná chūjí de xīnshuǐ, hé èrshí duō suì de niánqīngrén yīqǐ jìngzhēng, bù juéde yǒudiǎnr xīnkǔ ma? Zhè zhǒng rìzi hǎoguò ma?",
          "Ngoài 30 tuổi quay về điểm xuất phát, bắt đầu từ vị trí sơ cấp, nhận lương sơ cấp, cạnh tranh cùng những người trẻ ngoài 20 tuổi, chẳng phải hơi vất vả sao? Ngày tháng như thế có dễ sống không?",
        ),
      ],
      [
        s(
          "我觉得，有些人并不懂得，并不是你的每一份努力都会得到回报，并不是你的每一次坚持都会有人看到……人总是会遇到挫折，总是会有低潮，总是有要低声下气的时候，这恰恰是人生最关键的时候。",
          "Wǒ juéde, yǒuxiē rén bìng bù dǒngde, bìng bú shì nǐ de měi yī fèn nǔlì dōu huì dédào huíbào, bìng bú shì nǐ de měi yī cì jiānchí dōu huì yǒu rén kàndào…… rén zǒngshì huì yùdào cuòzhé, zǒngshì huì yǒu dīcháo, zǒngshì yǒu yào dīshēng-xiàqì de shíhou, zhè qiàqià shì rénshēng zuì guānjiàn de shíhou.",
          "Tôi thấy, có người không hiểu rằng không phải mỗi nỗ lực của bạn đều được đền đáp, không phải mỗi lần bạn kiên trì đều có người nhìn thấy… Con người luôn gặp trắc trở, luôn có lúc xuống thấp, luôn có lúc phải nhún nhường cúi đầu, và đó chính là thời khắc then chốt nhất của đời người.",
        ),
        s(
          "逆境，是上帝帮你淘汰竞争者的地方。",
          "Nìjìng, shì shàngdì bāng nǐ táotài jìngzhēngzhě de dìfang.",
          "Nghịch cảnh là nơi Thượng đế giúp bạn loại bỏ đối thủ cạnh tranh.",
        ),
        s(
          "要知道，你不好受，别人也不好受，你坚持不下去了，别人也一样。",
          "Yào zhīdào, nǐ bù hǎoshòu, biérén yě bù hǎoshòu, nǐ jiānchí bù xiàqù le, biérén yě yīyàng.",
          "Phải biết rằng, bạn khó chịu thì người khác cũng khó chịu, bạn không trụ nổi nữa thì người khác cũng vậy.",
        ),
        s(
          "千万不要告诉别人你坚持不住了，那只能让别人获得坚持的信心；要让竞争者看着你微笑的面孔，失去信心，退出比赛。",
          "Qiānwàn bùyào gàosu biérén nǐ jiānchí bú zhù le, nà zhǐ néng ràng biérén huòdé jiānchí de xìnxīn; yào ràng jìngzhēngzhě kànzhe nǐ wēixiào de miànkǒng, shīqù xìnxīn, tuìchū bǐsài.",
          "Tuyệt đối đừng nói với người khác rằng bạn sắp không chịu nổi, vì điều đó chỉ khiến người khác có thêm niềm tin để kiên trì; hãy để đối thủ nhìn gương mặt mỉm cười của bạn mà mất niềm tin, rút khỏi cuộc đua.",
        ),
        s(
          "胜利属于那些有耐心的人。",
          "Shènglì shǔyú nàxiē yǒu nàixīn de rén.",
          "Chiến thắng thuộc về những người có kiên nhẫn.",
        ),
      ],
    ],
  },
  {
    id: "tang-cach-cach",
    title: "桑格格",
    titleVi: "Tang Cách Cách",
    range: "83–86",
    paragraphs: [
      [
        s(
          "桑格格是一位畅销书作家，很多人都看过她的那本自传体小说《小时候》。",
          "Sāng Gégé shì yī wèi chàngxiāo shū zuòjiā, hěn duō rén dōu kànguo tā de nà běn zìzhuàntǐ xiǎoshuō 《Xiǎoshíhou》.",
          "Tang Cách Cách (桑格格) là một nhà văn có sách bán chạy, nhiều người đã đọc cuốn tiểu thuyết tự truyện 《Thuở nhỏ》 (小时候) của cô.",
        ),
        s(
          "但是桑格格很不愿意把自己的身份定位在作家这一角色上面，她说，我还想做很多事情呢。",
          "Dànshì Sāng Gégé hěn bù yuànyì bǎ zìjǐ de shēnfèn dìngwèi zài zuòjiā zhè yī juésè shàngmiàn, tā shuō, wǒ hái xiǎng zuò hěn duō shìqing ne.",
          "Nhưng Tang Cách Cách rất không muốn xác định thân phận mình chỉ ở vai trò nhà văn, cô nói: tôi còn muốn làm rất nhiều việc nữa.",
        ),
      ],
      [
        s(
          "的确，在桑格格过往的人生中，她做过演员、电台的节目主持人、广告模特等。",
          "Díquè, zài Sāng Gégé guòwǎng de rénshēng zhōng, tā zuòguo yǎnyuán, diàntái de jiémù zhǔchírén, guǎnggào mótè děng.",
          "Quả thật, trong cuộc đời đã qua của Tang Cách Cách, cô từng làm diễn viên, người dẫn chương trình đài phát thanh, người mẫu quảng cáo…",
        ),
        s(
          "有人问她：你怎么能做这么多事情呢？她回答：很简单，去做就可以啦。",
          "Yǒu rén wèn tā: nǐ zěnme néng zuò zhème duō shìqing ne? Tā huídá: hěn jiǎndān, qù zuò jiù kěyǐ la.",
          "Có người hỏi cô: sao cô làm được nhiều việc như vậy? Cô đáp: rất đơn giản, cứ đi làm là được.",
        ),
      ],
      [
        s(
          "拿桑格格当演员来说，那年她12岁，很想当演员，有一天她躺在床上问自己，哪里需要演员呢？答案是电影厂。",
          "Ná Sāng Gégé dāng yǎnyuán lái shuō, nà nián tā shí’èr suì, hěn xiǎng dāng yǎnyuán, yǒu yī tiān tā tǎng zài chuáng shàng wèn zìjǐ, nǎlǐ xūyào yǎnyuán ne? Dá’àn shì diànyǐngchǎng.",
          "Lấy chuyện cô làm diễn viên mà nói, năm đó cô 12 tuổi, rất muốn làm diễn viên, một hôm nằm trên giường tự hỏi: nơi nào cần diễn viên? Đáp án là xưởng phim.",
        ),
        s(
          "于是，她起床，洗了一个澡，梳了一个自以为很时髦的发型，就跑到峨眉电影制片厂，问人家：你们这里需要演员吗？",
          "Yúshì, tā qǐchuáng, xǐ le yī gè zǎo, shū le yī gè zì yǐwéi hěn shímáo de fàxíng, jiù pǎo dào Éméi Diànyǐng Zhìpiànchǎng, wèn rénjia: nǐmen zhèlǐ xūyào yǎnyuán ma?",
          "Thế là cô ngồi dậy, tắm một cái, chải một kiểu tóc tự cho là rất mốt, rồi chạy đến Xưởng phim Nga Mi, hỏi người ta: ở đây các anh có cần diễn viên không?",
        ),
        s(
          "就这么巧，当时峨眉厂正准备投拍一部《独龙纹面女》的电影，正缺一位与她年龄相仿的小演员，于是，她获得了这个机会。",
          "Jiù zhème qiǎo, dāngshí Éméi chǎng zhèng zhǔnbèi tóupāi yī bù 《Dúlóng Wénmiàn Nǚ》 de diànyǐng, zhèng quē yī wèi yǔ tā niánlíng xiāngfǎng de xiǎo yǎnyuán, yúshì, tā huòdé le zhège jīhuì.",
          "Trùng hợp thay, lúc đó Xưởng Nga Mi đang chuẩn bị quay bộ phim 《Cô gái xăm mặt Độc Long》, đang thiếu một diễn viên nhí tuổi xấp xỉ cô, thế là cô có được cơ hội này.",
        ),
        s(
          "她当主持人的经历也是如此。",
          "Tā dāng zhǔchírén de jīnglì yě shì rúcǐ.",
          "Kinh nghiệm làm người dẫn chương trình của cô cũng như vậy.",
        ),
        s(
          "她自己录了一盘主持节目的磁带，走进电台，告诉人家：我想做节目主持人。",
          "Tā zìjǐ lù le yī pán zhǔchí jiémù de cídài, zǒu jìn diàntái, gàosu rénjia: wǒ xiǎng zuò jiémù zhǔchírén.",
          "Cô tự thu một cuộn băng dẫn chương trình, bước vào đài phát thanh, nói với người ta: tôi muốn làm người dẫn chương trình.",
        ),
        s(
          "人家听了她的磁带，就让她来做主持人。",
          "Rénjia tīng le tā de cídài, jiù ràng tā lái zuò zhǔchírén.",
          "Người ta nghe băng của cô rồi cho cô làm người dẫn chương trình.",
        ),
        s(
          "后来她写《小时候》，也是想写就写了，根本不知道是不是能够出版。",
          "Hòulái tā xiě 《Xiǎoshíhou》, yě shì xiǎng xiě jiù xiě le, gēnběn bù zhīdào shì bu shì nénggòu chūbǎn.",
          "Sau này cô viết 《Thuở nhỏ》 cũng là muốn viết là viết, hoàn toàn không biết có xuất bản được không.",
        ),
        s(
          "写完了，放到网上，没想到很多人喜欢看，出版社主动找上门来，她水到渠成地出了书，成了畅销书作家。",
          "Xiě wán le, fàng dào wǎng shàng, méi xiǎngdào hěn duō rén xǐhuan kàn, chūbǎnshè zhǔdòng zhǎo shàng mén lái, tā shuǐ dào qú chéng de chū le shū, chéng le chàngxiāo shū zuòjiā.",
          "Viết xong, đăng lên mạng, không ngờ nhiều người thích đọc, nhà xuất bản chủ động tìm đến, cô xuất bản sách một cách thuận lợi tự nhiên, trở thành nhà văn có sách bán chạy.",
        ),
      ],
      [
        s(
          "演员、节目主持人、作家，这些都是在平常人看来可望而不可即的工作，换作我们，在做之前一定会想很多：我没什么背景，谁会理我啊？我一点儿都不熟悉这个行业，也不认识这行业里的人，谁能带我入行呢？即使有人带我入行，我有这个能力吗？同事们看得上我吗？会排挤我、孤立我吗？如果做不好会不会被人笑话啊？等等。",
          "Yǎnyuán, jiémù zhǔchírén, zuòjiā, zhèxiē dōu shì zài píngcháng rén kànlái kě wàng ér bù kě jí de gōngzuò, huànzuò wǒmen, zài zuò zhīqián yīdìng huì xiǎng hěn duō: wǒ méi shénme bèijǐng, shéi huì lǐ wǒ a? Wǒ yīdiǎnr dōu bù shúxī zhège hángyè, yě bú rènshi zhè hángyè lǐ de rén, shéi néng dài wǒ rù háng ne? Jíshǐ yǒu rén dài wǒ rù háng, wǒ yǒu zhège nénglì ma? Tóngshìmen kàn de shàng wǒ ma? Huì páijǐ wǒ, gūlì wǒ ma? Rúguǒ zuò bù hǎo huì bu huì bèi rén xiàohua a? Děngděng.",
          "Diễn viên, người dẫn chương trình, nhà văn, những công việc này trong mắt người bình thường là thứ có thể nhìn mà không với tới; nếu là chúng ta, trước khi làm chắc chắn sẽ nghĩ rất nhiều: tôi không có hậu thuẫn gì, ai thèm để ý tôi? Tôi chẳng quen ngành này chút nào, cũng không biết ai trong ngành, ai dẫn tôi vào nghề? Dù có người dẫn tôi vào nghề, tôi có năng lực đó không? Đồng nghiệp có coi trọng tôi không? Có bị gạt ra rìa, cô lập không? Nếu làm không tốt có bị người ta cười không? Vân vân.",
        ),
        s(
          "可是桑格格说：没那么复杂，你想做什么事情，就直接朝着目标走，不要朝两边看，直直地走，就行了。",
          "Kěshì Sāng Gégé shuō: méi nàme fùzá, nǐ xiǎng zuò shénme shìqing, jiù zhíjiē cháozhe mùbiāo zǒu, bùyào cháo liǎng biān kàn, zhízhí de zǒu, jiù xíng le.",
          "Nhưng Tang Cách Cách nói: không phức tạp thế đâu, bạn muốn làm việc gì thì cứ đi thẳng về phía mục tiêu, đừng nhìn hai bên, cứ đi thẳng là được.",
        ),
        s(
          "你只需记住：当你真正想做一件事情时，全世界都会帮你的！",
          "Nǐ zhǐ xū jìzhù: dāng nǐ zhēnzhèng xiǎng zuò yī jiàn shìqing shí, quán shìjiè dōu huì bāng nǐ de!",
          "Bạn chỉ cần nhớ: khi bạn thật sự muốn làm một việc, cả thế giới sẽ giúp bạn!",
        ),
      ],
    ],
  },
  {
    id: "dem-nguoc",
    title: "生命倒计时",
    titleVi: "Đếm ngược cuộc sống",
    range: "87–90",
    paragraphs: [
      [
        s(
          "非洲有一个民族，婴儿刚生下来就获得60岁的寿命，以后逐年递减，直到零岁。",
          "Fēizhōu yǒu yī gè mínzú, yīng’ér gāng shēng xiàlái jiù huòdé liùshí suì de shòumìng, yǐhòu zhúnián dìjiǎn, zhídào líng suì.",
          "Ở châu Phi có một dân tộc, trẻ sơ sinh vừa chào đời đã được 60 tuổi thọ, về sau giảm dần theo năm, cho đến 0 tuổi.",
        ),
        s(
          "人生大事都得在这60年内完成，此后的岁月便颐养天年了。",
          "Rénshēng dàshì dōu děi zài zhè liùshí nián nèi wánchéng, cǐhòu de suìyuè biàn yíyǎng tiānnián le.",
          "Những việc lớn của đời người đều phải hoàn thành trong 60 năm này, những năm tháng sau đó là để an dưỡng tuổi già.",
        ),
      ],
      [
        s(
          "有人不禁感慨：“这真是个绝妙的计岁方法！”因为从某种意义上说，人生不过是我们从上苍手中借来的一段岁月而已，过一年还一岁，直至生命终止。",
          "Yǒu rén bùjīn gǎnkǎi: “Zhè zhēn shì gè juémiào de jìsuì fāngfǎ!” Yīnwèi cóng mǒu zhǒng yìyì shàng shuō, rénshēng búguò shì wǒmen cóng shàngcāng shǒu zhōng jiè lái de yī duàn suìyuè éryǐ, guò yī nián huán yī suì, zhízhì shēngmìng zhōngzhǐ.",
          "Có người không khỏi cảm thán: “Đây thật là cách tính tuổi tuyệt diệu!” Vì xét theo một nghĩa nào đó, đời người chẳng qua là quãng thời gian chúng ta mượn từ tay trời cao, qua một năm trả một tuổi, cho đến khi sự sống chấm dứt.",
        ),
        s(
          "可惜我们常会产生这样一种错觉：日子长着呢！于是，我们懒惰，我们懈怠……无论做错什么，我们都可以原谅自己，因为来日方长，不管什么事，放到明天再说也不迟。",
          "Kěxī wǒmen cháng huì chǎnshēng zhèyàng yī zhǒng cuòjué: rìzi chángzhe ne! Yúshì, wǒmen lǎnduò, wǒmen xièdài…… wúlùn zuòcuò shénme, wǒmen dōu kěyǐ yuánliàng zìjǐ, yīnwèi láirì-fāngcháng, bùguǎn shénme shì, fàng dào míngtiān zàishuō yě bù chí.",
          "Tiếc rằng chúng ta thường có ảo giác: ngày tháng còn dài! Thế là chúng ta lười biếng, chúng ta trễ nải… dù làm sai gì cũng có thể tha thứ cho mình, vì ngày tháng còn dài, việc gì để đến mai nói cũng không muộn.",
        ),
      ],
      [
        s(
          "生命倒计时，这是一个多么有必要的提醒。",
          "Shēngmìng dàojìshí, zhè shì yī gè duōme yǒu bìyào de tíxǐng.",
          "Đếm ngược cuộc sống, đây là một lời nhắc cần thiết biết bao.",
        ),
        s(
          "面对有限的时光，我们理应善加利用。",
          "Miànduì yǒuxiàn de shíguāng, wǒmen lǐyīng shàn jiā lìyòng.",
          "Đối mặt với thời gian có hạn, chúng ta nên biết tận dụng.",
        ),
        s(
          "于是，我们将手中事务打理清楚，分出轻重缓急，再一一安排妥当。",
          "Yúshì, wǒmen jiāng shǒu zhōng shìwù dǎlǐ qīngchu, fēn chū qīngzhòng-huǎnjí, zài yīyī ānpái tuǒdàng.",
          "Thế là chúng ta sắp xếp rõ ràng công việc trong tay, phân biệt nặng nhẹ nhanh chậm, rồi lần lượt sắp xếp ổn thỏa.",
        ),
        s(
          "当我们的生命只剩下短短几年、几个月甚至几天时，有谁舍得将时光浪费在鸡毛蒜皮上？有谁舍得将精力花在流言蜚语上？如此宝贵的时光，只能用在重要的事情上。",
          "Dāng wǒmen de shēngmìng zhǐ shèng xià duǎnduǎn jǐ nián, jǐ gè yuè shènzhì jǐ tiān shí, yǒu shéi shěde jiāng shíguāng làngfèi zài jīmáo-suànpí shàng? Yǒu shéi shěde jiāng jīnglì huā zài liúyán-fēiyǔ shàng? Rúcǐ bǎoguì de shíguāng, zhǐ néng yòng zài zhòngyào de shìqing shàng.",
          "Khi cuộc sống của chúng ta chỉ còn vài năm, vài tháng, thậm chí vài ngày, ai nỡ lãng phí thời gian vào chuyện vụn vặt? Ai nỡ tiêu tốn tinh lực vào lời đồn thổi? Thời gian quý giá như vậy chỉ nên dùng cho những việc quan trọng.",
        ),
        s(
          "这样当预定的终点到达时，心中才不会有太多遗憾。",
          "Zhèyàng dāng yùdìng de zhōngdiǎn dàodá shí, xīnzhōng cái bú huì yǒu tài duō yíhàn.",
          "Như vậy khi đến điểm cuối đã định, trong lòng mới không có quá nhiều tiếc nuối.",
        ),
      ],
      [
        s(
          "生命倒计时常让我想起电话磁卡。",
          "Shēngmìng dàojìshí cháng ràng wǒ xiǎngqǐ diànhuà cíkǎ.",
          "Đếm ngược cuộc sống thường khiến tôi nhớ đến thẻ từ điện thoại.",
        ),
        s(
          "当我们将磁卡插入话机时，显示器立刻显示出卡中数值，随着通话时间的延长，卡中数值不断减少。",
          "Dāng wǒmen jiāng cíkǎ chārù huàjī shí, xiǎnshìqì lìkè xiǎnshì chū kǎ zhōng shùzhí, suízhe tōnghuà shíjiān de yáncháng, kǎ zhōng shùzhí búduàn jiǎnshǎo.",
          "Khi ta cắm thẻ từ vào máy, màn hình lập tức hiện số dư trong thẻ, theo thời gian gọi kéo dài, số dư trong thẻ không ngừng giảm.",
        ),
        s(
          "面对不断缩小的数字，下意识地，你会提醒自己：长话短说，别浪费钱。",
          "Miànduì búduàn suōxiǎo de shùzì, xiàyìshí de, nǐ huì tíxǐng zìjǐ: chánghuà-duǎnshuō, bié làngfèi qián.",
          "Đối mặt với con số không ngừng nhỏ đi, theo bản năng bạn sẽ tự nhắc mình: nói ngắn gọn thôi, đừng lãng phí tiền.",
        ),
      ],
      [
        s(
          "生命不也如同一张小小的磁卡吗？",
          "Shēngmìng bù yě rútóng yī zhāng xiǎoxiǎo de cíkǎ ma?",
          "Cuộc sống chẳng phải cũng giống một tấm thẻ từ nhỏ bé sao?",
        ),
        s(
          "当生命倒着计时，那年年减少的数字，便会提醒我们来日不多，要做重要的事情，该做的事情得赶紧去做。",
          "Dāng shēngmìng dào zhe jìshí, nà niánnián jiǎnshǎo de shùzì, biàn huì tíxǐng wǒmen láirì bù duō, yào zuò zhòngyào de shìqing, gāi zuò de shìqing děi gǎnjǐn qù zuò.",
          "Khi cuộc sống đếm ngược, con số giảm đi từng năm sẽ nhắc chúng ta ngày tháng còn lại không nhiều, phải làm những việc quan trọng, việc cần làm thì phải mau chóng làm.",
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

export default function HskReading4() {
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
