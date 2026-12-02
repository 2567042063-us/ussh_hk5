export type Sentence = { zh: string; py: string; vi: string };

export type Turn = {
  speaker: { zh: string; vi: string };
  sentences: Sentence[];
};

export type Dialogue = {
  title: Sentence;
  intro: Sentence;
  turns: Turn[];
};

type Raw = [string, string, string];

const MARY = { zh: "玛丽", vi: "Mary" };
const YAMAMOTO = { zh: "山本", vi: "Yamamoto" };
// Bài (二) là bài đọc (văn xuôi), không có người nói: để speaker rỗng, mỗi đoạn văn là một turn
const NARRATOR = { zh: "", vi: "" };

const s = ([zh, py, vi]: Raw): Sentence => ({ zh, py, vi });
const turn = (speaker: Turn["speaker"], lines: Raw[]): Turn => ({
  speaker,
  sentences: lines.map(s),
});

export const dialogue1: Dialogue = {
  title: s([
    "（一）我看得懂，但是听不懂",
    "(Yī) Wǒ kàn de dǒng, dànshì tīng bu dǒng",
    "(1) Mình xem hiểu được, nhưng nghe không hiểu",
  ]),
  // Bài khóa (一) trong sách không có câu dẫn nhập
  intro: s(["", "", ""]),
  turns: [
    turn(MARY, [
      [
        "你看过京剧吗？",
        "Nǐ kànguo jīngjù ma?",
        "Bạn đã xem kinh kịch bao giờ chưa?",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "看过一次。",
        "Kànguo yí cì.",
        "Xem một lần rồi.",
      ],
    ]),
    turn(MARY, [
      [
        "看得懂吗？",
        "Kàn de dǒng ma?",
        "Xem có hiểu không?",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "看得懂，但是听不懂。",
        "Kàn de dǒng, dànshì tīng bu dǒng.",
        "Xem thì hiểu, nhưng nghe không hiểu.",
      ],
      [
        "看了演出能猜出大概的意思。",
        "Kànle yǎnchū néng cāichū dàgài de yìsi.",
        "Xem biểu diễn thì có thể đoán ra ý đại khái.",
      ],
    ]),
    turn(MARY, [
      [
        "我也是，一点儿也听不懂演员唱的是什么，只是觉得很热闹。",
        "Wǒ yě shì, yìdiǎnr yě tīng bu dǒng yǎnyuán chàng de shì shénme, zhǐshì juéde hěn rènao.",
        "Mình cũng vậy, hoàn toàn không nghe hiểu diễn viên hát gì, chỉ thấy rất náo nhiệt.",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "我觉得京剧唱得特别好听，武打动作也很精彩。",
        "Wǒ juéde jīngjù chàng de tèbié hǎotīng, wǔdǎ dòngzuò yě hěn jīngcǎi.",
        "Mình thấy kinh kịch hát đặc biệt hay, động tác võ đả cũng rất đặc sắc.",
      ],
      [
        "我还喜欢京剧的脸谱，京剧用各种脸谱来表现人物的社会地位和性格，十分有趣。",
        "Wǒ hái xǐhuan jīngjù de liǎnpǔ, jīngjù yòng gè zhǒng liǎnpǔ lái biǎoxiàn rénwù de shèhuì dìwèi hé xìnggé, shífēn yǒuqù.",
        "Mình còn thích kiểu vẽ mặt (kiểm phổ) của kinh kịch, kinh kịch dùng các loại kiểu vẽ mặt để thể hiện địa vị xã hội và tính cách nhân vật, vô cùng thú vị.",
      ],
    ]),
    turn(MARY, [
      [
        "京剧的服装也很美，我想买一套带回国去。",
        "Jīngjù de fúzhuāng yě hěn měi, wǒ xiǎng mǎi yí tào dài huí guó qù.",
        "Trang phục kinh kịch cũng rất đẹp, mình muốn mua một bộ mang về nước.",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "你怎么这么喜欢京剧呢？",
        "Nǐ zěnme zhème xǐhuan jīngjù ne?",
        "Sao bạn lại thích kinh kịch đến vậy?",
      ],
    ]),
    turn(MARY, [
      [
        "我是受中文老师的影响，他可是一个京剧迷。",
        "Wǒ shì shòu Zhōngwén lǎoshī de yǐngxiǎng, tā kěshì yí ge jīngjùmí.",
        "Mình bị ảnh hưởng bởi thầy giáo tiếng Trung, thầy ấy là một người mê kinh kịch đấy.",
      ],
      [
        "我想，京剧是中国的传统艺术，要把汉语学好，也应该多了解一些中国文化。",
        "Wǒ xiǎng, jīngjù shì Zhōngguó de chuántǒng yìshù, yào bǎ Hànyǔ xuéhǎo, yě yīnggāi duō liǎojiě yìxiē Zhōngguó wénhuà.",
        "Mình nghĩ, kinh kịch là nghệ thuật truyền thống của Trung Quốc, muốn học tốt tiếng Hán thì cũng nên tìm hiểu thêm một chút về văn hóa Trung Quốc.",
      ],
    ]),
    turn(YAMAMOTO, [
      [
        "要是有时间的话，咱们一起去看一次，好吗？",
        "Yàoshi yǒu shíjiān de huà, zánmen yìqǐ qù kàn yí cì, hǎo ma?",
        "Nếu có thời gian, chúng ta cùng đi xem một lần nhé?",
      ],
    ]),
    turn(MARY, [["好啊。", "Hǎo a.", "Được chứ."]]),
  ],
};

export const dialogue2: Dialogue = {
  title: s([
    "（二）她有事，去不了",
    "(Èr) Tā yǒu shì, qù bu liǎo",
    "(2) Cô ấy có việc, không đi được",
  ]),
  // Bài khóa (二) trong sách không có câu dẫn nhập
  intro: s(["", "", ""]),
  turns: [
    turn(NARRATOR, [
      [
        "昨天我给山本打电话，约她晚上一起去看京剧。",
        "Zuótiān wǒ gěi Shānběn dǎ diànhuà, yuē tā wǎnshang yìqǐ qù kàn jīngjù.",
        "Hôm qua mình gọi điện cho Yamamoto, hẹn cô ấy tối cùng đi xem kinh kịch.",
      ],
      [
        "但是她说晚上有事，去不了。",
        "Dànshì tā shuō wǎnshang yǒu shì, qù bu liǎo.",
        "Nhưng cô ấy nói tối có việc, không đi được.",
      ],
      [
        "所以我们就决定今天晚上去。",
        "Suǒyǐ wǒmen jiù juédìng jīntiān wǎnshang qù.",
        "Vì vậy chúng mình quyết định tối nay đi.",
      ],
    ]),
    turn(NARRATOR, [
      [
        "我们是下午五点半出发的。",
        "Wǒmen shì xiàwǔ wǔ diǎn bàn chūfā de.",
        "Chúng mình xuất phát lúc năm giờ rưỡi chiều.",
      ],
      [
        "正是下班时间，路上人多车也多。",
        "Zhèng shì xiàbān shíjiān, lùshang rén duō chē yě duō.",
        "Đúng vào giờ tan tầm, trên đường người đông xe cũng đông.",
      ],
      [
        "公共汽车上不去，我们只好打的。",
        "Gōnggòng qìchē shàng bu qù, wǒmen zhǐhǎo dǎdī.",
        "Không lên được xe buýt, chúng mình đành đi taxi.",
      ],
      [
        "我担心买不到票，但是山本说，票好买，肯定买得到。",
        "Wǒ dānxīn mǎi bu dào piào, dànshì Shānběn shuō, piào hǎo mǎi, kěndìng mǎi de dào.",
        "Mình lo không mua được vé, nhưng Yamamoto nói, vé dễ mua, chắc chắn mua được.",
      ],
    ]),
    turn(NARRATOR, [
      [
        "到了剧场，山本说要买前十排的，因为她的眼睛不太好，坐得太远看不清楚。",
        "Dào le jùchǎng, Shānběn shuō yào mǎi qián shí pái de, yīnwèi tā de yǎnjing bú tài hǎo, zuò de tài yuǎn kàn bu qīngchu.",
        "Đến nhà hát, Yamamoto nói muốn mua vé mười hàng đầu, vì mắt cô ấy không tốt lắm, ngồi xa quá nhìn không rõ.",
      ],
      [
        "但是，前十排的票都卖完了，没买到，我们买的是十二排的。",
        "Dànshì, qián shí pái de piào dōu màiwán le, méi mǎidào, wǒmen mǎi de shì shí'èr pái de.",
        "Nhưng vé mười hàng đầu đều đã bán hết, không mua được, chúng mình mua vé hàng mười hai.",
      ],
    ]),
    turn(NARRATOR, [
      [
        "这个剧场不大，估计坐不下一千人。",
        "Zhège jùchǎng bú dà, gūjì zuò bu xià yì qiān rén.",
        "Nhà hát này không lớn, ước chừng không chứa nổi một nghìn người.",
      ],
      [
        "离开演还有十多分钟，人差不多都坐满了。",
        "Lí kāiyǎn hái yǒu shí duō fēnzhōng, rén chàbuduō dōu zuòmǎn le.",
        "Còn hơn mười phút nữa là bắt đầu diễn, người gần như đã ngồi kín.",
      ],
    ]),
    turn(NARRATOR, [
      [
        "我拿了一张节目单。",
        "Wǒ ná le yì zhāng jiémùdān.",
        "Mình lấy một tờ chương trình.",
      ],
      [
        "上面全是中文，没有英文，我看不懂。",
        "Shàngmian quán shì Zhōngwén, méiyǒu Yīngwén, wǒ kàn bu dǒng.",
        "Bên trên toàn tiếng Trung, không có tiếng Anh, mình đọc không hiểu.",
      ],
      [
        "山本看了看说：“这是一个古代神话故事。说的是天上一个仙女，很羡慕人间的生活，就偷偷儿来到人间，跟一个小伙子结了婚。后边的内容我也看不懂。不过，不用担心，看不懂节目单，一定看得懂表演。”",
        "Shānběn kànlekàn shuō: “Zhè shì yí ge gǔdài shénhuà gùshi. Shuō de shì tiānshang yí ge xiānnǚ, hěn xiànmù rénjiān de shēnghuó, jiù tōutōur láidào rénjiān, gēn yí ge xiǎohuǒzi jiéle hūn. Hòubian de nèiróng wǒ yě kàn bu dǒng. Búguò, búyòng dānxīn, kàn bu dǒng jiémùdān, yídìng kàn de dǒng biǎoyǎn.”",
        "Yamamoto xem qua rồi nói: “Đây là một câu chuyện thần thoại cổ đại. Kể về một nàng tiên trên trời, rất ngưỡng mộ cuộc sống nhân gian, bèn lén xuống nhân gian, kết hôn với một chàng trai. Nội dung phía sau mình cũng đọc không hiểu. Có điều, không cần lo, xem không hiểu chương trình thì chắc chắn xem hiểu được buổi diễn.”",
      ],
    ]),
    turn(NARRATOR, [
      [
        "看完以后，我大概看懂了这个故事。",
        "Kànwán yǐhòu, wǒ dàgài kàndǒng le zhège gùshi.",
        "Xem xong, mình đại khái đã xem hiểu câu chuyện này.",
      ],
      [
        "我对山本说，以后周末，我们还来看吧，京剧真有意思。",
        "Wǒ duì Shānběn shuō, yǐhòu zhōumò, wǒmen hái lái kàn ba, jīngjù zhēn yǒu yìsi.",
        "Mình nói với Yamamoto, sau này cuối tuần chúng ta lại đến xem nhé, kinh kịch thật thú vị.",
      ],
    ]),
  ],
};
