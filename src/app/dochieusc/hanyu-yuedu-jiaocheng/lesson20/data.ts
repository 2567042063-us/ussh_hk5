import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 20 · Bài 20";

/* 汉语阅读教程（第3版）第二册 – 第二十课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "京剧脸谱",
    titleVi: "Mặt nạ vẽ kinh kịch",
    paragraphs: [
      [
        s(
          "脸谱，是中国传统戏剧中在演员的脸上用各种色彩画的图案。",
          "Liǎnpǔ, shì Zhōngguó chuántǒng xìjù zhōng zài yǎnyuán de liǎn shàng yòng gèzhǒng sècǎi huà de tú’àn.",
          "Kiểu vẽ mặt (脸谱) là những họa tiết được vẽ bằng nhiều màu sắc lên mặt diễn viên trong hí kịch truyền thống Trung Quốc.",
        ),
        s(
          "戏剧中各种人物都有自己特定的脸谱，不同的脸谱表现不同人物的性格。",
          "Xìjù zhōng gèzhǒng rénwù dōu yǒu zìjǐ tèdìng de liǎnpǔ, bùtóng de liǎnpǔ biǎoxiàn bùtóng rénwù de xìnggé.",
          "Các nhân vật trong hí kịch đều có kiểu vẽ mặt riêng, các kiểu vẽ mặt khác nhau thể hiện tính cách khác nhau của nhân vật.",
        ),
      ],
      [
        s(
          "京剧脸谱和京剧表演艺术一样，是和演员的表演一起出现在戏剧舞台上的活的艺术。",
          "Jīngjù liǎnpǔ hé jīngjù biǎoyǎn yìshù yīyàng, shì hé yǎnyuán de biǎoyǎn yīqǐ chūxiàn zài xìjù wǔtái shàng de huó de yìshù.",
          "Mặt vẽ kinh kịch cũng như nghệ thuật biểu diễn kinh kịch, là một nghệ thuật sống xuất hiện trên sân khấu cùng với phần biểu diễn của diễn viên.",
        ),
        s(
          "在色彩上，京剧脸谱有红、紫、黑、白、蓝、绿、黄、金、银等颜色，这些不同的颜色表现人物的不同性格，例如，红色表示忠勇，黑色表示正直，白色表示奸诈，等等。",
          "Zài sècǎi shàng, jīngjù liǎnpǔ yǒu hóng, zǐ, hēi, bái, lán, lǜ, huáng, jīn, yín děng yánsè, zhèxiē bùtóng de yánsè biǎoxiàn rénwù de bùtóng xìnggé, lìrú, hóngsè biǎoshì zhōngyǒng, hēisè biǎoshì zhèngzhí, báisè biǎoshì jiānzhà, děngděng.",
          "Về màu sắc, mặt vẽ kinh kịch có các màu đỏ, tím, đen, trắng, xanh lam, xanh lục, vàng, vàng kim, bạc…, những màu khác nhau này thể hiện tính cách khác nhau của nhân vật, ví dụ màu đỏ biểu thị trung dũng, màu đen biểu thị chính trực, màu trắng biểu thị gian trá, v.v.",
        ),
      ],
      [
        s(
          "京剧脸谱作为一种艺术，不但和京剧表演联系在一起，而且还跟中国传统绘画有十分密切的联系。",
          "Jīngjù liǎnpǔ zuòwéi yī zhǒng yìshù, búdàn hé jīngjù biǎoyǎn liánxì zài yīqǐ, érqiě hái gēn Zhōngguó chuántǒng huìhuà yǒu shífēn mìqiè de liánxì.",
          "Là một loại hình nghệ thuật, mặt vẽ kinh kịch không chỉ gắn liền với biểu diễn kinh kịch mà còn có mối liên hệ rất mật thiết với hội họa truyền thống Trung Quốc.",
        ),
        s(
          "中国画很强调写意。",
          "Zhōngguó huà hěn qiángdiào xiěyì.",
          "Tranh Trung Quốc rất nhấn mạnh lối vẽ tả ý.",
        ),
        s(
          "在中国画中，人们常可以看到，画家只用简单的几个线条就可以表达很深的含义。",
          "Zài Zhōngguó huà zhōng, rénmen cháng kěyǐ kàndào, huàjiā zhǐ yòng jiǎndān de jǐ gè xiàntiáo jiù kěyǐ biǎodá hěn shēn de hányì.",
          "Trong tranh Trung Quốc, người ta thường thấy họa sĩ chỉ dùng vài nét đơn giản đã có thể diễn đạt ý nghĩa rất sâu sắc.",
        ),
        s(
          "这一点也表现在京剧脸谱中。",
          "Zhè yī diǎn yě biǎoxiàn zài jīngjù liǎnpǔ zhōng.",
          "Điểm này cũng thể hiện trong mặt vẽ kinh kịch.",
        ),
        s(
          "京剧脸谱中，人物的眼睛、眉毛、鼻子等部位，用不同色彩和不同线条来画，可以把各种人物的不同性格表现得淋漓尽致。",
          "Jīngjù liǎnpǔ zhōng, rénwù de yǎnjing, méimao, bízi děng bùwèi, yòng bùtóng sècǎi hé bùtóng xiàntiáo lái huà, kěyǐ bǎ gèzhǒng rénwù de bùtóng xìnggé biǎoxiàn de línlí-jìnzhì.",
          "Trong mặt vẽ kinh kịch, các bộ phận như mắt, lông mày, mũi của nhân vật được vẽ bằng màu sắc và đường nét khác nhau, có thể thể hiện tính cách khác nhau của các nhân vật một cách sinh động trọn vẹn.",
        ),
        s(
          "所以，看人物的脸谱，就可以知道这个人是好人还是坏人。",
          "Suǒyǐ, kàn rénwù de liǎnpǔ, jiù kěyǐ zhīdào zhège rén shì hǎorén háishi huàirén.",
          "Vì vậy, xem mặt vẽ của nhân vật là có thể biết người này là người tốt hay người xấu.",
        ),
      ],
      [
        s(
          "作为一种艺术，京剧脸谱不但出现在京剧舞台上，而且在绘画、服装、工艺品中人们都可以见到，还有用京剧脸谱做图案的邮票。",
          "Zuòwéi yī zhǒng yìshù, jīngjù liǎnpǔ búdàn chūxiàn zài jīngjù wǔtái shàng, érqiě zài huìhuà, fúzhuāng, gōngyìpǐn zhōng rénmen dōu kěyǐ jiàndào, hái yǒu yòng jīngjù liǎnpǔ zuò tú’àn de yóupiào.",
          "Là một loại hình nghệ thuật, mặt vẽ kinh kịch không chỉ xuất hiện trên sân khấu kinh kịch mà người ta còn thấy trong tranh vẽ, trang phục, đồ thủ công mỹ nghệ, thậm chí có cả tem lấy mặt vẽ kinh kịch làm họa tiết.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "中国的地方戏",
    titleVi: "Hí kịch địa phương của Trung Quốc",
    paragraphs: [
      [
        s(
          "在中国，除了在全国流行的剧种（如京剧）以外，有些地方还有自己的地方戏，如川剧、越剧、沪剧、豫剧、藏剧等。",
          "Zài Zhōngguó, chúle zài quánguó liúxíng de jùzhǒng (rú jīngjù) yǐwài, yǒuxiē dìfang hái yǒu zìjǐ de dìfāngxì, rú chuānjù, yuèjù, hùjù, yùjù, zàngjù děng.",
          "Ở Trung Quốc, ngoài các thể loại kịch phổ biến toàn quốc (như kinh kịch), một số nơi còn có hí kịch địa phương riêng, như Xuyên kịch, Việt kịch, Hỗ kịch, Dự kịch, Tạng kịch…",
        ),
        s(
          "地方戏一般都带有地方色彩，大多反映当地人民的生活、习俗等。",
          "Dìfāngxì yībān dōu dàiyǒu dìfāng sècǎi, dàduō fǎnyìng dāngdì rénmín de shēnghuó, xísú děng.",
          "Hí kịch địa phương thường mang màu sắc địa phương, phần lớn phản ánh đời sống, phong tục… của người dân nơi đó.",
        ),
        s(
          "地方戏不仅在某个地方流行，有些地方戏在其他地方也有很多观众。",
          "Dìfāngxì bùjǐn zài mǒu gè dìfang liúxíng, yǒuxiē dìfāngxì zài qítā dìfang yě yǒu hěn duō guānzhòng.",
          "Hí kịch địa phương không chỉ phổ biến ở một nơi nào đó, có một số vở còn có rất nhiều khán giả ở nơi khác.",
        ),
        s(
          "地方戏中有不少传统剧目，如越剧《红楼梦》、豫剧《花木兰》、藏剧《文成公主》等，都很有名。",
          "Dìfāngxì zhōng yǒu bù shǎo chuántǒng jùmù, rú yuèjù 《Hónglóu Mèng》, yùjù 《Huā Mùlán》, zàngjù 《Wénchéng Gōngzhǔ》 děng, dōu hěn yǒumíng.",
          "Trong hí kịch địa phương có không ít vở truyền thống, như Việt kịch 《Hồng lâu mộng》, Dự kịch 《Hoa Mộc Lan》, Tạng kịch 《Công chúa Văn Thành》…, đều rất nổi tiếng.",
        ),
      ],
      [
        s(
          "看地方戏要懂地方话，也就是方言。",
          "Kàn dìfāngxì yào dǒng dìfāng huà, yě jiùshì fāngyán.",
          "Xem hí kịch địa phương phải hiểu tiếng địa phương, tức là phương ngữ.",
        ),
        s(
          "因为表演地方戏时，演员大都说方言，比如川剧演员说四川话，沪剧演员说上海话，豫剧演员说河南话，等等。",
          "Yīnwèi biǎoyǎn dìfāngxì shí, yǎnyuán dàdōu shuō fāngyán, bǐrú chuānjù yǎnyuán shuō Sìchuān huà, hùjù yǎnyuán shuō Shànghǎi huà, yùjù yǎnyuán shuō Hénán huà, děngděng.",
          "Vì khi biểu diễn hí kịch địa phương, diễn viên phần lớn nói phương ngữ, ví dụ diễn viên Xuyên kịch nói tiếng Tứ Xuyên, diễn viên Hỗ kịch nói tiếng Thượng Hải, diễn viên Dự kịch nói tiếng Hà Nam, v.v.",
        ),
        s(
          "这对那些不懂方言的听众来说，听懂地方戏比较困难。",
          "Zhè duì nàxiē bù dǒng fāngyán de tīngzhòng lái shuō, tīngdǒng dìfāngxì bǐjiào kùnnan.",
          "Điều này khiến khán giả không hiểu phương ngữ khá khó nghe hiểu hí kịch địa phương.",
        ),
        s(
          "不过，人们还是能够通过对剧情的了解及演员们的表演看懂它。",
          "Búguò, rénmen háishi nénggòu tōngguò duì jùqíng de liǎojiě jí yǎnyuánmen de biǎoyǎn kàndǒng tā.",
          "Tuy nhiên, người ta vẫn có thể xem hiểu thông qua việc nắm cốt truyện và phần biểu diễn của diễn viên.",
        ),
      ],
    ],
  },
];
