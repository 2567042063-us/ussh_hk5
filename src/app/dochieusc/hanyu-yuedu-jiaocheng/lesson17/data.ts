import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});
export const LESSON_TITLE_VI = "Lesson 17 · Bài 17";

/* 汉语阅读教程（第3版）第二册 – 第十七课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "布置房间",
    titleVi: "Bài trí phòng",
    paragraphs: [
      [
        s(
          "这个周末，我们班的同学要在我的房间举行一个晚会。",
          "Zhège zhōumò, wǒmen bān de tóngxué yào zài wǒ de fángjiān jǔxíng yī gè wǎnhuì.",
          "Cuối tuần này, các bạn trong lớp chúng tôi sẽ tổ chức một buổi liên hoan ở phòng tôi.",
        ),
        s(
          "我得把我的房间好好儿布置一下。",
          "Wǒ děi bǎ wǒ de fángjiān hǎohāor bùzhì yīxià.",
          "Tôi phải bài trí phòng của mình thật tốt.",
        ),
      ],
      [
        s(
          "我住在学校的学生宿舍里。",
          "Wǒ zhù zài xuéxiào de xuésheng sùshè lǐ.",
          "Tôi ở trong ký túc xá sinh viên của trường.",
        ),
        s(
          "房间不太大，有十四五平米。",
          "Fángjiān bú tài dà, yǒu shísì wǔ píngmǐ.",
          "Phòng không lớn lắm, khoảng mười bốn, mười lăm mét vuông.",
        ),
        s(
          "房间不大，东西可不少，有衣柜、床、写字台、书架，还有电视、音响、电脑。",
          "Fángjiān bú dà, dōngxi kě bù shǎo, yǒu yīguì, chuáng, xiězìtái, shūjià, hái yǒu diànshì, yīnxiǎng, diànnǎo.",
          "Phòng không lớn, đồ đạc lại không ít, có tủ quần áo, giường, bàn viết, giá sách, còn có tivi, dàn âm thanh, máy tính.",
        ),
        s(
          "平时，我不太注意收拾，所以房间里有点儿乱。",
          "Píngshí, wǒ bú tài zhùyì shōushi, suǒyǐ fángjiān lǐ yǒudiǎnr luàn.",
          "Bình thường tôi không chú ý dọn dẹp lắm nên trong phòng hơi bừa bộn.",
        ),
        s(
          "书架上有书，写字台上有书，床上也有书。",
          "Shūjià shàng yǒu shū, xiězìtái shàng yǒu shū, chuáng shàng yě yǒu shū.",
          "Trên giá sách có sách, trên bàn viết có sách, trên giường cũng có sách.",
        ),
        s(
          "真得好好儿收拾收拾了，我得给同学们留个好印象。",
          "Zhēn děi hǎohāor shōushi shōushi le, wǒ děi gěi tóngxuémen liú gè hǎo yìnxiàng.",
          "Thật sự phải dọn dẹp cho kỹ rồi, tôi phải để lại ấn tượng tốt cho các bạn.",
        ),
      ],
      [
        s(
          "怎么收拾呢？我想先把家具重新摆一下。",
          "Zěnme shōushi ne? Wǒ xiǎng xiān bǎ jiājù chóngxīn bǎi yīxià.",
          "Dọn thế nào đây? Tôi định trước hết sắp xếp lại đồ đạc.",
        ),
        s(
          "把写字台放到窗户前边，床放在写字台左边，书架放在写字台右边。",
          "Bǎ xiězìtái fàng dào chuānghu qiánbian, chuáng fàng zài xiězìtái zuǒbian, shūjià fàng zài xiězìtái yòubian.",
          "Đặt bàn viết trước cửa sổ, giường đặt bên trái bàn viết, giá sách đặt bên phải bàn viết.",
        ),
        s(
          "把衣柜放在门后边。",
          "Bǎ yīguì fàng zài mén hòubian.",
          "Đặt tủ quần áo sau cánh cửa.",
        ),
        s(
          "再买一小块地毯，铺在地上。",
          "Zài mǎi yī xiǎo kuài dìtǎn, pū zài dì shàng.",
          "Mua thêm một tấm thảm nhỏ, trải trên sàn.",
        ),
        s(
          "另外，我还要买一个电视柜，上面放电视，下面放音响。",
          "Lìngwài, wǒ hái yào mǎi yī gè diànshìguì, shàngmiàn fàng diànshì, xiàmiàn fàng yīnxiǎng.",
          "Ngoài ra, tôi còn muốn mua một cái tủ tivi, bên trên đặt tivi, bên dưới đặt dàn âm thanh.",
        ),
        s(
          "电脑还放在写字台上，那样，用的时候很方便。",
          "Diànnǎo hái fàng zài xiězìtái shàng, nàyàng, yòng de shíhou hěn fāngbiàn.",
          "Máy tính vẫn đặt trên bàn viết, như vậy khi dùng rất tiện.",
        ),
        s(
          "我喜欢中国书法，所以我想买一幅字挂在墙上。",
          "Wǒ xǐhuan Zhōngguó shūfǎ, suǒyǐ wǒ xiǎng mǎi yī fú zì guà zài qiáng shàng.",
          "Tôi thích thư pháp Trung Quốc nên tôi muốn mua một bức chữ treo lên tường.",
        ),
        s(
          "上次我去老师家的时候，看到老师家的墙上就有一幅很漂亮的字。",
          "Shàng cì wǒ qù lǎoshī jiā de shíhou, kàndào lǎoshī jiā de qiáng shàng jiù yǒu yī fú hěn piàoliang de zì.",
          "Lần trước khi tôi đến nhà thầy giáo, thấy trên tường nhà thầy có một bức chữ rất đẹp.",
        ),
        s(
          "我想，这样一布置我的房间一定会又整齐又干净。",
          "Wǒ xiǎng, zhèyàng yī bùzhì wǒ de fángjiān yīdìng huì yòu zhěngqí yòu gānjìng.",
          "Tôi nghĩ, bài trí như vậy phòng của tôi nhất định sẽ vừa gọn gàng vừa sạch sẽ.",
        ),
        s(
          "周末同学们来的时候，一定会夸奖我的房间布置得不错。",
          "Zhōumò tóngxuémen lái de shíhou, yīdìng huì kuājiǎng wǒ de fángjiān bùzhì de búcuò.",
          "Cuối tuần khi các bạn đến, nhất định sẽ khen phòng tôi bài trí không tệ.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "对联",
    titleVi: "Câu đối",
    paragraphs: [
      [
        s(
          "对联是一种文学形式，它在中国有上千年的历史了。",
          "Duìlián shì yī zhǒng wénxué xíngshì, tā zài Zhōngguó yǒu shàng qiān nián de lìshǐ le.",
          "Câu đối là một hình thức văn học, ở Trung Quốc nó đã có lịch sử hàng nghìn năm.",
        ),
        s(
          "直到今天，在春节时，在结婚时，或在商店、饭馆儿开张时，人们还贴对联表示喜庆。",
          "Zhídào jīntiān, zài Chūnjié shí, zài jiéhūn shí, huò zài shāngdiàn, fànguǎnr kāizhāng shí, rénmen hái tiē duìlián biǎoshì xǐqìng.",
          "Cho đến ngày nay, vào dịp Tết Xuân, khi kết hôn, hoặc khi cửa hàng, nhà hàng khai trương, người ta vẫn dán câu đối để thể hiện niềm vui.",
        ),
        s(
          "对联分为上联和下联，其特点是对称。",
          "Duìlián fēnwéi shànglián hé xiàlián, qí tèdiǎn shì duìchèn.",
          "Câu đối chia thành vế trên và vế dưới, đặc điểm của nó là đối xứng.",
        ),
        s(
          "上联和下联在字音、字数、字义、内容等方面都要求对称。",
          "Shànglián hé xiàlián zài zìyīn, zìshù, zìyì, nèiróng děng fāngmiàn dōu yāoqiú duìchèn.",
          "Vế trên và vế dưới đều yêu cầu đối xứng về âm chữ, số chữ, nghĩa chữ, nội dung…",
        ),
        s(
          "从对联所用的词语上看，基本上是名词对名词，动词对动词，形容词对形容词。",
          "Cóng duìlián suǒ yòng de cíyǔ shàng kàn, jīběn shàng shì míngcí duì míngcí, dòngcí duì dòngcí, xíngróngcí duì xíngróngcí.",
          "Xét về từ ngữ dùng trong câu đối, về cơ bản là danh từ đối danh từ, động từ đối động từ, tính từ đối tính từ.",
        ),
        s(
          "从对联的字数上看，最少的只有两个字，最多的据说是一副上联、下联各二百字，全联共四百字的对联。",
          "Cóng duìlián de zìshù shàng kàn, zuì shǎo de zhǐyǒu liǎng gè zì, zuì duō de jùshuō shì yī fù shànglián, xiàlián gè èrbǎi zì, quán lián gòng sìbǎi zì de duìlián.",
          "Xét về số chữ, ít nhất chỉ có hai chữ, nhiều nhất nghe nói là một cặp câu đối mỗi vế hai trăm chữ, cả câu đối tổng cộng bốn trăm chữ.",
        ),
        s(
          "从对联的内容上看，有写美丽景色的，有记录历史事件的，有抒发作者情感的，也有讽刺不良社会现象的。",
          "Cóng duìlián de nèiróng shàng kàn, yǒu xiě měilì jǐngsè de, yǒu jìlù lìshǐ shìjiàn de, yǒu shūfā zuòzhě qínggǎn de, yě yǒu fěngcì bùliáng shèhuì xiànxiàng de.",
          "Xét về nội dung, có câu đối tả cảnh đẹp, có câu đối ghi lại sự kiện lịch sử, có câu đối bộc lộ tình cảm của tác giả, cũng có câu đối châm biếm hiện tượng xã hội xấu.",
        ),
        s(
          "这里介绍一些对联给大家欣赏。",
          "Zhèlǐ jièshào yīxiē duìlián gěi dàjiā xīnshǎng.",
          "Ở đây giới thiệu một số câu đối để mọi người thưởng thức.",
        ),
      ],
      [
        s(
          "一元复始　万象更新",
          "Yī yuán fù shǐ  wànxiàng gēngxīn",
          "Một nguyên khởi lại, vạn vật đổi mới (năm mới bắt đầu, mọi thứ đổi mới)",
        ),
        s(
          "书山有路勤为径　学海无涯苦作舟",
          "Shū shān yǒu lù qín wéi jìng  xué hǎi wú yá kǔ zuò zhōu",
          "Núi sách có đường, chăm chỉ là lối đi; biển học vô bờ, khổ luyện là con thuyền",
        ),
      ],
    ],
  },
];
