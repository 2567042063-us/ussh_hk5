import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 19 · Bài 19";

/* 汉语阅读教程（第3版）第二册 – 第十九课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "儿子帮爸爸戒烟",
    titleVi: "Con trai giúp bố bỏ thuốc",
    paragraphs: [
      [
        s(
          "我有个朋友，抽烟有十多年了。",
          "Wǒ yǒu gè péngyou, chōuyān yǒu shí duō nián le.",
          "Tôi có một người bạn, hút thuốc đã hơn mười năm.",
        ),
        s(
          "为了戒烟，父母和弟弟、妹妹没少做他工作，他也戒过几次，可是戒了又抽，抽了再戒，一直没有成功。",
          "Wèile jièyān, fùmǔ hé dìdi, mèimei méi shǎo zuò tā gōngzuò, tā yě jiè guo jǐ cì, kěshì jiè le yòu chōu, chōu le zài jiè, yīzhí méiyǒu chénggōng.",
          "Để bỏ thuốc, bố mẹ, em trai, em gái đã khuyên nhủ anh không ít, anh cũng đã bỏ mấy lần, nhưng bỏ rồi lại hút, hút rồi lại bỏ, mãi vẫn chưa thành công.",
        ),
      ],
      [
        s(
          "后来他找了个女朋友，女朋友反对他抽烟。",
          "Hòulái tā zhǎo le gè nǚpéngyou, nǚpéngyou fǎnduì tā chōuyān.",
          "Sau đó anh có bạn gái, bạn gái phản đối anh hút thuốc.",
        ),
        s(
          "没办法，他只好答应戒烟。",
          "Méi bànfǎ, tā zhǐhǎo dāying jièyān.",
          "Hết cách, anh đành hứa bỏ thuốc.",
        ),
        s(
          "可是，女朋友的爸爸也抽烟，这样，在女朋友家里，特别是跟未来的岳父在一起的时候，他就又开始抽了。",
          "Kěshì, nǚpéngyou de bàba yě chōuyān, zhèyàng, zài nǚpéngyou jiālǐ, tèbié shì gēn wèilái de yuèfù zài yīqǐ de shíhou, tā jiù yòu kāishǐ chōu le.",
          "Nhưng bố của bạn gái cũng hút thuốc, như vậy, ở nhà bạn gái, nhất là khi ở cùng bố vợ tương lai, anh lại bắt đầu hút.",
        ),
      ],
      [
        s(
          "结婚后，妻子劝他：“戒烟吧，不然会影响我们未来的孩子的。”",
          "Jiéhūn hòu, qīzi quàn tā: “Jièyān ba, bùrán huì yǐngxiǎng wǒmen wèilái de háizi de.”",
          "Sau khi kết hôn, vợ khuyên anh: “Bỏ thuốc đi, không thì sẽ ảnh hưởng đến đứa con tương lai của chúng ta.”",
        ),
        s(
          "为了孩子，他又决定戒烟，但是还是没有成功。",
          "Wèile háizi, tā yòu juédìng jièyān, dànshì háishi méiyǒu chénggōng.",
          "Vì đứa con, anh lại quyết định bỏ thuốc, nhưng vẫn chưa thành công.",
        ),
      ],
      [
        s(
          "儿子出生了，慢慢长大了。",
          "Érzi chūshēng le, mànmàn zhǎngdà le.",
          "Con trai chào đời, dần dần lớn lên.",
        ),
        s(
          "儿子对他抽烟非常反感。",
          "Érzi duì tā chōuyān fēicháng fǎngǎn.",
          "Con trai rất ghét việc anh hút thuốc.",
        ),
        s(
          "有一次，儿子做错了一件事，他批评了儿子。",
          "Yǒu yī cì, érzi zuòcuò le yī jiàn shì, tā pīpíng le érzi.",
          "Có một lần, con trai làm sai một việc, anh phê bình con.",
        ),
        s(
          "儿子说以后一定改。",
          "Érzi shuō yǐhòu yīdìng gǎi.",
          "Con nói sau này nhất định sẽ sửa.",
        ),
        s(
          "儿子问他：“爸爸，是不是做了不好的事都要改？”他说：“当然！”",
          "Érzi wèn tā: “Bàba, shì bu shì zuò le bù hǎo de shì dōu yào gǎi?” Tā shuō: “Dāngrán!”",
          "Con hỏi anh: “Bố ơi, có phải làm việc không tốt thì đều phải sửa không?” Anh nói: “Đương nhiên!”",
        ),
        s(
          "儿子又说：“那抽烟是好事吗？”他没有话说了。",
          "Érzi yòu shuō: “Nà chōuyān shì hǎoshì ma?” Tā méiyǒu huà shuō le.",
          "Con lại nói: “Vậy hút thuốc là việc tốt sao?” Anh không còn gì để nói.",
        ),
      ],
      [
        s(
          "有一段时间，儿子咳嗽得很厉害，当他抽烟时，儿子对他说：“爸爸，请您注意自己的身体，也别损害别人的健康。”",
          "Yǒu yī duàn shíjiān, érzi késou de hěn lìhai, dāng tā chōuyān shí, érzi duì tā shuō: “Bàba, qǐng nín zhùyì zìjǐ de shēntǐ, yě bié sǔnhài biérén de jiànkāng.”",
          "Có một dạo, con trai ho rất dữ, khi anh hút thuốc, con nói với anh: “Bố ơi, xin bố chú ý sức khỏe của mình, cũng đừng làm hại sức khỏe người khác.”",
        ),
        s(
          "过了几天，他过生日，儿子送给他一封信，说是生日礼物。",
          "Guò le jǐ tiān, tā guò shēngrì, érzi sòng gěi tā yī fēng xìn, shuō shì shēngrì lǐwù.",
          "Mấy ngày sau, đến sinh nhật anh, con trai tặng anh một bức thư, nói là quà sinh nhật.",
        ),
        s(
          "他很高兴，打开信一看，上面写着：“爸爸，为了您和家人的健康，请戒烟吧。”",
          "Tā hěn gāoxìng, dǎkāi xìn yī kàn, shàngmiàn xiězhe: “Bàba, wèile nín hé jiārén de jiànkāng, qǐng jièyān ba.”",
          "Anh rất vui, mở thư ra xem, trên đó viết: “Bố ơi, vì sức khỏe của bố và người nhà, xin bố hãy bỏ thuốc.”",
        ),
        s(
          "儿子才6岁，字写得不怎么好看，可是他知道，儿子是在努力想办法让他戒烟。",
          "Érzi cái liù suì, zì xiě de bù zěnme hǎokàn, kěshì tā zhīdào, érzi shì zài nǔlì xiǎng bànfǎ ràng tā jièyān.",
          "Con mới 6 tuổi, chữ viết không đẹp lắm, nhưng anh biết, con đang cố gắng nghĩ cách để anh bỏ thuốc.",
        ),
        s(
          "他说：“好的，孩子。爸爸答应你和妈妈，从今天开始，爸爸戒烟。”",
          "Tā shuō: “Hǎo de, háizi. Bàba dāying nǐ hé māma, cóng jīntiān kāishǐ, bàba jièyān.”",
          "Anh nói: “Được rồi, con. Bố hứa với con và mẹ, từ hôm nay, bố bỏ thuốc.”",
        ),
        s(
          "儿子和妻子非常高兴。",
          "Érzi hé qīzi fēicháng gāoxìng.",
          "Con trai và vợ vô cùng vui mừng.",
        ),
      ],
      [
        s(
          "从那天开始，他真的戒烟了。",
          "Cóng nà tiān kāishǐ, tā zhēn de jièyān le.",
          "Từ hôm đó, anh thật sự đã bỏ thuốc.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "五日戒烟法",
    titleVi: "Phương pháp bỏ thuốc trong năm ngày",
    paragraphs: [
      [
        s(
          "第一日：准备阶段",
          "Dì yī rì: zhǔnbèi jiēduàn",
          "Ngày thứ nhất: giai đoạn chuẩn bị",
        ),
        s(
          "要充分认识吸烟的危害，要有戒烟的决心。",
          "Yào chōngfèn rènshi xīyān de wēihài, yào yǒu jièyān de juéxīn.",
          "Phải nhận thức đầy đủ tác hại của hút thuốc, phải có quyết tâm bỏ thuốc.",
        ),
        s(
          "尽可能不跟吸烟的人在一起。",
          "Jǐn kěnéng bù gēn xīyān de rén zài yīqǐ.",
          "Cố gắng hết mức không ở cùng người hút thuốc.",
        ),
        s(
          "以水果或果汁为主食，少吃肉、鱼等。",
          "Yǐ shuǐguǒ huò guǒzhī wéi zhǔshí, shǎo chī ròu, yú děng.",
          "Lấy trái cây hoặc nước ép làm thức ăn chính, ăn ít thịt, cá…",
        ),
        s(
          "不要喝咖啡，也不要喝酒。",
          "Bú yào hē kāfēi, yě bú yào hē jiǔ.",
          "Không uống cà phê, cũng không uống rượu.",
        ),
        s(
          "睡觉前散散步，比平时早一点儿上床休息。",
          "Shuìjiào qián sànsan bù, bǐ píngshí zǎo yīdiǎnr shàng chuáng xiūxi.",
          "Trước khi ngủ đi dạo một chút, lên giường nghỉ sớm hơn bình thường một chút.",
        ),
        s(
          "想吸烟的时候就做做深呼吸。",
          "Xiǎng xīyān de shíhou jiù zuòzuo shēnhūxī.",
          "Khi thèm thuốc thì hít thở sâu.",
        ),
      ],
      [
        s(
          "第二日：开始戒烟",
          "Dì èr rì: kāishǐ jièyān",
          "Ngày thứ hai: bắt đầu bỏ thuốc",
        ),
        s(
          "睡醒后的第一件事就是对自己再次强调“我今天不抽烟”。",
          "Shuìxǐng hòu de dì yī jiàn shì jiùshì duì zìjǐ zàicì qiángdiào “wǒ jīntiān bù chōuyān”.",
          "Việc đầu tiên sau khi thức dậy là tự nhắc lại với bản thân “hôm nay tôi không hút thuốc”.",
        ),
        s(
          "在早餐前喝一大杯水并洗一个澡，保持头脑清醒。",
          "Zài zǎocān qián hē yī dà bēi shuǐ bìng xǐ yī gè zǎo, bǎochí tóunǎo qīngxǐng.",
          "Trước bữa sáng uống một cốc nước lớn và tắm một cái, giữ đầu óc tỉnh táo.",
        ),
        s(
          "饮食仍以水果为主，不吃油炸和肉类食品，饭后不要在饭桌边闲坐。",
          "Yǐnshí réng yǐ shuǐguǒ wéi zhǔ, bù chī yóuzhá hé ròulèi shípǐn, fàn hòu bú yào zài fànzhuō biān xiánzuò.",
          "Ăn uống vẫn lấy trái cây là chính, không ăn đồ chiên rán và thịt, sau bữa ăn không ngồi nhàn rỗi bên bàn ăn.",
        ),
      ],
      [
        s(
          "第三日：应对症状",
          "Dì sān rì: yìngduì zhèngzhuàng",
          "Ngày thứ ba: đối phó với các triệu chứng",
        ),
        s(
          "两天没有吸烟，可能有些人会有头痛、口干、咳嗽、心烦等不适应的反应。",
          "Liǎng tiān méiyǒu xīyān, kěnéng yǒuxiē rén huì yǒu tóutòng, kǒugān, késou, xīnfán děng bú shìyìng de fǎnyìng.",
          "Hai ngày không hút thuốc, có thể một số người sẽ có các phản ứng khó thích nghi như đau đầu, khô miệng, ho, bứt rứt.",
        ),
        s(
          "这时，一定要坚持住。",
          "Zhè shí, yīdìng yào jiānchí zhù.",
          "Lúc này, nhất định phải kiên trì.",
        ),
        s(
          "可以做一些自己喜欢的运动。",
          "Kěyǐ zuò yīxiē zìjǐ xǐhuan de yùndòng.",
          "Có thể chơi một số môn thể thao mình thích.",
        ),
        s(
          "另外，洗洗热水澡，让自己放松放松。",
          "Lìngwài, xǐxi rèshuǐ zǎo, ràng zìjǐ fàngsōng fàngsōng.",
          "Ngoài ra, tắm nước nóng để thư giãn bản thân.",
        ),
      ],
      [
        s(
          "第四日：对付“尼古丁”",
          "Dì sì rì: duìfu “nígǔdīng”",
          "Ngày thứ tư: đối phó với “nicotine”",
        ),
        s(
          "烟中含有“尼古丁”，就是它让人吸烟上瘾。",
          "Yān zhōng hán yǒu “nígǔdīng”, jiùshì tā ràng rén xīyān shàngyǐn.",
          "Trong thuốc lá có “nicotine”, chính nó khiến người ta nghiện hút thuốc.",
        ),
        s(
          "可以用饮料和茶水来淡化它，菊花茶和茉莉花茶都是很好的选择。",
          "Kěyǐ yòng yǐnliào hé cháshuǐ lái dànhuà tā, júhuā chá hé mòlìhuā chá dōu shì hěn hǎo de xuǎnzé.",
          "Có thể dùng đồ uống và nước trà để làm loãng nó, trà hoa cúc và trà hoa nhài đều là lựa chọn rất tốt.",
        ),
        s(
          "同时要进行适当的锻炼，可以选择走路、骑自行车等方式，放松自己并增加能量消耗。",
          "Tóngshí yào jìnxíng shìdàng de duànliàn, kěyǐ xuǎnzé zǒulù, qí zìxíngchē děng fāngshì, fàngsōng zìjǐ bìng zēngjiā néngliàng xiāohào.",
          "Đồng thời phải tập luyện vừa phải, có thể chọn đi bộ, đạp xe…, thư giãn bản thân và tăng tiêu hao năng lượng.",
        ),
        s(
          "特别想吸烟的时候，要及时进行深呼吸。",
          "Tèbié xiǎng xīyān de shíhou, yào jíshí jìnxíng shēnhūxī.",
          "Khi đặc biệt thèm thuốc, phải kịp thời hít thở sâu.",
        ),
      ],
      [
        s(
          "第五日：防止复吸",
          "Dì wǔ rì: fángzhǐ fùxī",
          "Ngày thứ năm: phòng tái nghiện",
        ),
        s(
          "这时，最关键的是要为自己选择戒烟而感到骄傲，要有意识地远离吸烟人群。",
          "Zhè shí, zuì guānjiàn de shì yào wèi zìjǐ xuǎnzé jièyān ér gǎndào jiāo’ào, yào yǒu yìshí de yuǎnlí xīyān rénqún.",
          "Lúc này, điều then chốt nhất là phải tự hào vì mình đã chọn bỏ thuốc, phải có ý thức tránh xa nhóm người hút thuốc.",
        ),
        s(
          "如果遇到有人让你吸烟，可以告诉他：“我已经戒烟了，不会再吸，一口也不吸。”",
          "Rúguǒ yùdào yǒu rén ràng nǐ xīyān, kěyǐ gàosu tā: “Wǒ yǐjīng jièyān le, bú huì zài xī, yī kǒu yě bù xī.”",
          "Nếu gặp người mời bạn hút thuốc, có thể nói với họ: “Tôi đã bỏ thuốc rồi, sẽ không hút nữa, một hơi cũng không hút.”",
        ),
        s(
          "同时丰富自己的业余生活，多参加娱乐活动，看看电影，运动运动，等等。",
          "Tóngshí fēngfù zìjǐ de yèyú shēnghuó, duō cānjiā yúlè huódòng, kànkan diànyǐng, yùndòng yùndòng, děngděng.",
          "Đồng thời làm phong phú đời sống ngoài giờ, tham gia nhiều hoạt động giải trí, xem phim, vận động…, v.v.",
        ),
      ],
      [
        s(
          "怎么样，朋友？",
          "Zěnmeyàng, péngyou?",
          "Thế nào, bạn thân mến?",
        ),
        s(
          "如果你想戒烟的话，那就按照上面说的试一试吧。",
          "Rúguǒ nǐ xiǎng jièyān de huà, nà jiù ànzhào shàngmiàn shuō de shì yī shì ba.",
          "Nếu bạn muốn bỏ thuốc, thì hãy làm thử theo những gì nói ở trên.",
        ),
        s(
          "只要你有决心、能坚持——一定要坚持——你就能够把烟戒掉。",
          "Zhǐyào nǐ yǒu juéxīn, néng jiānchí — yīdìng yào jiānchí — nǐ jiù nénggòu bǎ yān jièdiào.",
          "Chỉ cần bạn có quyết tâm, biết kiên trì — nhất định phải kiên trì — bạn sẽ có thể bỏ được thuốc.",
        ),
      ],
    ],
  },
];
