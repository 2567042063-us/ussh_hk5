"use client";

import { useState } from "react";
import { Eye } from "lucide-react";

import ToggleButton from "../../ToggleButton";

type Sentence = { zh: string; py: string; vi: string };

type Passage = {
  id: string;
  kind: string; // 会话 / 短文 / 阅读短文
  title: string;
  titleVi: string;
  paragraphs: Sentence[][];
};

const s = (zh: string, py: string, vi: string): Sentence => ({ zh, py, vi });

const LESSON_TITLE_VI = "Lesson 7 · Bài 7";

/* 汉语阅读教程（第3版）第二册 – 第七课 */
const PASSAGES: Passage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "北京的四季",
    titleVi: "Bốn mùa ở Bắc Kinh",
    paragraphs: [
      [
        s(
          "北京是中国的首都，她是中国北方的一个大城市。",
          "Běijīng shì Zhōngguó de shǒudū, tā shì Zhōngguó běifāng de yī gè dà chéngshì.",
          "Bắc Kinh là thủ đô của Trung Quốc, là một thành phố lớn ở miền Bắc Trung Quốc.",
        ),
      ],
      [
        s(
          "北京四季分明。",
          "Běijīng sìjì fēnmíng.",
          "Bắc Kinh có bốn mùa rõ rệt.",
        ),
        s(
          "3月到5月是春季，6月到8月是夏季，9月、10月是秋季，11月到第二年的3月初是冬季。",
          "Sān yuè dào wǔ yuè shì chūnjì, liù yuè dào bā yuè shì xiàjì, jiǔ yuè, shí yuè shì qiūjì, shíyī yuè dào dì èr nián de sān yuè chū shì dōngjì.",
          "Tháng 3 đến tháng 5 là mùa xuân, tháng 6 đến tháng 8 là mùa hè, tháng 9, tháng 10 là mùa thu, tháng 11 đến đầu tháng 3 năm sau là mùa đông.",
        ),
      ],
      [
        s(
          "北京的春天常常刮风，气候干燥，很少下雨。",
          "Běijīng de chūntiān chángcháng guā fēng, qìhòu gānzào, hěn shǎo xià yǔ.",
          "Mùa xuân ở Bắc Kinh thường có gió, khí hậu khô, ít mưa.",
        ),
        s(
          "四、五月份是花儿的季节，到处都可以看到鲜花，红的、黄的、白的、粉的，非常好看。",
          "Sì, wǔ yuèfèn shì huār de jìjié, dàochù dōu kěyǐ kàndào xiānhuā, hóng de, huáng de, bái de, fěn de, fēicháng hǎokàn.",
          "Tháng 4, tháng 5 là mùa hoa, đâu đâu cũng thấy hoa tươi, đỏ, vàng, trắng, hồng, rất đẹp.",
        ),
        s(
          "北京的春天是美丽的。",
          "Běijīng de chūntiān shì měilì de.",
          "Mùa xuân Bắc Kinh thật đẹp.",
        ),
      ],
      [
        s(
          "北京的夏天比较热，7月下旬到8月上旬最热，日平均气温一般在二十五六度，8月平均最高温度将近30度。",
          "Běijīng de xiàtiān bǐjiào rè, qī yuè xiàxún dào bā yuè shàngxún zuì rè, rì píngjūn qìwēn yībān zài èrshíwǔ liù dù, bā yuè píngjūn zuìgāo wēndù jiāngjìn sānshí dù.",
          "Mùa hè ở Bắc Kinh khá nóng, nóng nhất từ hạ tuần tháng 7 đến thượng tuần tháng 8, nhiệt độ trung bình ngày thường khoảng 25, 26 độ, nhiệt độ cao nhất trung bình tháng 8 gần 30 độ.",
        ),
      ],
      [
        s(
          "北京的秋天天气很好，不冷不热，很少刮风，也很少下雨。",
          "Běijīng de qiūtiān tiānqì hěn hǎo, bù lěng bú rè, hěn shǎo guā fēng, yě hěn shǎo xià yǔ.",
          "Mùa thu ở Bắc Kinh thời tiết rất đẹp, không lạnh không nóng, ít gió, cũng ít mưa.",
        ),
        s(
          "这时候常常能看到蓝蓝的天上飘着白白的云，空气也很清新。",
          "Zhè shíhou chángcháng néng kàndào lánlán de tiān shàng piāozhe báibái de yún, kōngqì yě hěn qīngxīn.",
          "Lúc này thường thấy trên bầu trời xanh biếc có những đám mây trắng bay, không khí cũng rất trong lành.",
        ),
        s(
          "秋天是北京最好的季节。",
          "Qiūtiān shì Běijīng zuì hǎo de jìjié.",
          "Mùa thu là mùa đẹp nhất của Bắc Kinh.",
        ),
      ],
      [
        s(
          "北京的冬天很冷，气候很干燥，常常刮西北风，有时候会下雪。",
          "Běijīng de dōngtiān hěn lěng, qìhòu hěn gānzào, chángcháng guā xīběifēng, yǒu shíhou huì xià xuě.",
          "Mùa đông ở Bắc Kinh rất lạnh, khí hậu rất khô, thường có gió tây bắc, đôi khi có tuyết rơi.",
        ),
        s(
          "下雪的时候，人们特别高兴，在雪地里照相，堆雪人，打雪仗。",
          "Xià xuě de shíhou, rénmen tèbié gāoxìng, zài xuědì lǐ zhàoxiàng, duī xuěrén, dǎ xuězhàng.",
          "Khi tuyết rơi, mọi người đặc biệt vui, chụp ảnh trên nền tuyết, đắp người tuyết, ném tuyết.",
        ),
      ],
      [
        s(
          "北京的四季各有特点。",
          "Běijīng de sìjì gè yǒu tèdiǎn.",
          "Bốn mùa ở Bắc Kinh mỗi mùa có đặc điểm riêng.",
        ),
        s(
          "生活在北京，能感受到冷、暖、热、凉四种气候。",
          "Shēnghuó zài Běijīng, néng gǎnshòu dào lěng, nuǎn, rè, liáng sì zhǒng qìhòu.",
          "Sống ở Bắc Kinh, có thể cảm nhận bốn kiểu khí hậu lạnh, ấm, nóng, mát.",
        ),
        s(
          "你最喜欢北京的哪个季节呢？",
          "Nǐ zuì xǐhuan Běijīng de nǎ gè jìjié ne?",
          "Bạn thích mùa nào nhất ở Bắc Kinh?",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "二十四节气",
    titleVi: "Hai mươi bốn tiết khí",
    paragraphs: [
      [
        s(
          "二十四节气是古代中国人在农业生产实践中逐渐创立的。",
          "Èrshísì jiéqi shì gǔdài Zhōngguórén zài nóngyè shēngchǎn shíjiàn zhōng zhújiàn chuànglì de.",
          "Hai mươi bốn tiết khí do người Trung Quốc cổ đại dần dần lập ra trong thực tiễn sản xuất nông nghiệp.",
        ),
        s(
          "开始的时候一年只分为春、秋两季，后来又分为春、夏、秋、冬四季，以后又不断补充、完善。",
          "Kāishǐ de shíhou yī nián zhǐ fēnwéi chūn, qiū liǎng jì, hòulái yòu fēnwéi chūn, xià, qiū, dōng sì jì, yǐhòu yòu búduàn bǔchōng, wánshàn.",
          "Lúc đầu một năm chỉ chia thành hai mùa xuân, thu, sau đó lại chia thành bốn mùa xuân, hạ, thu, đông, về sau lại không ngừng bổ sung, hoàn thiện.",
        ),
        s(
          "到了公元前200年左右，就有了像现在这样的二十四个节气了。",
          "Dào le gōngyuán qián èrbǎi nián zuǒyòu, jiù yǒu le xiàng xiànzài zhèyàng de èrshísì gè jiéqi le.",
          "Đến khoảng năm 200 trước Công nguyên, đã có hai mươi bốn tiết khí như hiện nay.",
        ),
      ],
      [
        s(
          "二十四节气在公历中的日期变化不大：一般上半年在每个月的6号、21号，下半年在每个月的8号、23号，有时候日期会差一两天。",
          "Èrshísì jiéqi zài gōnglì zhōng de rìqī biànhuà bú dà: yībān shàng bànnián zài měi gè yuè de liù hào, èrshíyī hào, xià bànnián zài měi gè yuè de bā hào, èrshísān hào, yǒu shíhou rìqī huì chà yī liǎng tiān.",
          "Ngày của hai mươi bốn tiết khí trong dương lịch thay đổi không nhiều: nửa đầu năm thường vào ngày 6, 21 mỗi tháng, nửa cuối năm vào ngày 8, 23 mỗi tháng, đôi khi lệch một hai ngày.",
        ),
      ],
      [
        s(
          "二十四节气的名称很有意思，从节气的名称上人们可以知道是什么季节，大概会是什么样的天气。",
          "Èrshísì jiéqi de míngchēng hěn yǒu yìsi, cóng jiéqi de míngchēng shàng rénmen kěyǐ zhīdào shì shénme jìjié, dàgài huì shì shénmeyàng de tiānqì.",
          "Tên các tiết khí rất thú vị, từ tên tiết khí người ta có thể biết là mùa nào, đại khái thời tiết ra sao.",
        ),
        s(
          "比如立春、立夏、立秋、立冬，“立”是即将开始的意思，所以这四个节气分别表示春天、夏天、秋天和冬天就要开始了。",
          "Bǐrú Lìchūn, Lìxià, Lìqiū, Lìdōng, “lì” shì jíjiāng kāishǐ de yìsi, suǒyǐ zhè sì gè jiéqi fēnbié biǎoshì chūntiān, xiàtiān, qiūtiān hé dōngtiān jiù yào kāishǐ le.",
          "Ví dụ Lập Xuân, Lập Hạ, Lập Thu, Lập Đông, “lập” có nghĩa là sắp bắt đầu, nên bốn tiết khí này lần lượt cho biết mùa xuân, hạ, thu, đông sắp bắt đầu.",
        ),
        s(
          "又如春分、秋分，“分”有平分的意思，在这两天，白天、黑夜正好一样长。",
          "Yòu rú Chūnfēn, Qiūfēn, “fēn” yǒu píngfēn de yìsi, zài zhè liǎng tiān, báitiān, hēiyè zhènghǎo yīyàng cháng.",
          "Lại như Xuân Phân, Thu Phân, “phân” có nghĩa là chia đều, vào hai ngày này, ban ngày và ban đêm dài bằng nhau.",
        ),
        s(
          "“暑”的意思是热，所以“小暑”“大暑”告诉人们一年中最热的时候到了。",
          "“Shǔ” de yìsi shì rè, suǒyǐ “Xiǎoshǔ” “Dàshǔ” gàosu rénmen yī nián zhōng zuì rè de shíhou dào le.",
          "“Thử” nghĩa là nóng, nên “Tiểu Thử”, “Đại Thử” báo cho mọi người biết lúc nóng nhất trong năm đã đến.",
        ),
        s(
          "“寒”的意思是冷，“小寒”“大寒”告诉人们一年中最冷的时候来了。",
          "“Hán” de yìsi shì lěng, “Xiǎohán” “Dàhán” gàosu rénmen yī nián zhōng zuì lěng de shíhou lái le.",
          "“Hàn” nghĩa là lạnh, “Tiểu Hàn”, “Đại Hàn” báo cho mọi người biết lúc lạnh nhất trong năm đã tới.",
        ),
        s(
          "此外，当“雨水”“霜降”“小雪”“大雪”等节气到来时，人们也就知道可能会出现什么样的天气了。",
          "Cǐwài, dāng “Yǔshuǐ” “Shuāngjiàng” “Xiǎoxuě” “Dàxuě” děng jiéqi dàolái shí, rénmen yě jiù zhīdào kěnéng huì chūxiàn shénmeyàng de tiānqì le.",
          "Ngoài ra, khi các tiết khí như “Vũ Thủy”, “Sương Giáng”, “Tiểu Tuyết”, “Đại Tuyết” đến, người ta cũng biết có thể xuất hiện thời tiết thế nào.",
        ),
      ],
      [
        s(
          "怎么样，想知道二十四节气都是什么吗？告诉你吧，它们是：",
          "Zěnmeyàng, xiǎng zhīdào èrshísì jiéqi dōu shì shénme ma? Gàosu nǐ ba, tāmen shì:",
          "Thế nào, bạn muốn biết hai mươi bốn tiết khí là những gì không? Nói cho bạn biết, đó là:",
        ),
        s(
          "立春　雨水　惊蛰　春分　清明　谷雨",
          "Lìchūn  Yǔshuǐ  Jīngzhé  Chūnfēn  Qīngmíng  Gǔyǔ",
          "Lập Xuân, Vũ Thủy, Kinh Trập, Xuân Phân, Thanh Minh, Cốc Vũ",
        ),
        s(
          "立夏　小满　芒种　夏至　小暑　大暑",
          "Lìxià  Xiǎomǎn  Mángzhòng  Xiàzhì  Xiǎoshǔ  Dàshǔ",
          "Lập Hạ, Tiểu Mãn, Mang Chủng, Hạ Chí, Tiểu Thử, Đại Thử",
        ),
        s(
          "立秋　处暑　白露　秋分　寒露　霜降",
          "Lìqiū  Chǔshǔ  Báilù  Qiūfēn  Hánlù  Shuāngjiàng",
          "Lập Thu, Xử Thử, Bạch Lộ, Thu Phân, Hàn Lộ, Sương Giáng",
        ),
        s(
          "立冬　小雪　大雪　冬至　小寒　大寒",
          "Lìdōng  Xiǎoxuě  Dàxuě  Dōngzhì  Xiǎohán  Dàhán",
          "Lập Đông, Tiểu Tuyết, Đại Tuyết, Đông Chí, Tiểu Hàn, Đại Hàn",
        ),
      ],
    ],
  },
];

export default function Lesson07() {
  const [activeId, setActiveId] = useState<string>(PASSAGES[0].id);
  const [showPinyin, setShowPinyin] = useState(false);
  const [showVi, setShowVi] = useState(false);

  const passage = PASSAGES.find((p) => p.id === activeId) ?? PASSAGES[0];

  return (
    <main className="min-h-screen px-4">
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
                <span className="ztai__zh text-md">{p.kind}</span>
                <span className="ml-2 text-xs opacity-70">{p.titleVi}</span>
              </button>
            );
          })}
        </nav>

        <section>
          <header className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-200 pb-4">
            <h2 className="flex items-center text-2xl text-stone-700 sm:text-3xl">
              <span aria-hidden="true">📖 </span>
              <span className="ztai__zh ml-2 text-3xl">{passage.title}</span>
              <span className="ml-3 font-sans text-sm font-normal text-stone-500">
                {LESSON_TITLE_VI} · {passage.kind} · {passage.titleVi}
              </span>
            </h2>
            <div className="flex gap-3">
              <ToggleButton
                pressed={showPinyin}
                onClick={() => setShowPinyin((v) => !v)}
              >
                <span aria-hidden="true">
                  <Eye
                    strokeWidth={2.5}
                    className="inline h-4 w-4 text-gray-500"
                  />{" "}
                </span>
                Pinyin
              </ToggleButton>
              <ToggleButton
                pressed={showVi}
                onClick={() => setShowVi((v) => !v)}
              >
                <span aria-hidden="true">🇻🇳 </span>Tiếng Việt
              </ToggleButton>
            </div>
          </header>

          <div className="space-y-3">
            {passage.paragraphs.map((para, pi) => (
              <div key={pi} className="space-y-3">
                {para.map((sen, si) => (
                  <div key={si}>
                    <p
                      lang="zh-CN"
                      className="ztai__zh text-2xl leading-relaxed text-stone-900 sm:text-2xl sm:leading-relaxed"
                    >
                      {sen.zh}
                    </p>
                    {showPinyin && (
                      <p className="mt-1 text-base leading-snug text-stone-500">
                        {sen.py}
                      </p>
                    )}
                    {showVi && (
                      <p className="mt-1 text-base leading-snug text-slate-600">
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
