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

const LESSON_TITLE_VI = "Lesson 3 · Bài 3";

/* 汉语阅读教程（第3版）第二册 – 第三课 */
const PASSAGES: Passage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "租房",
    titleVi: "Thuê nhà",
    paragraphs: [
      [
        s(
          "我有一个朋友要租房子，昨天我陪他去看了两套。",
          "Wǒ yǒu yī gè péngyou yào zū fángzi, zuótiān wǒ péi tā qù kàn le liǎng tào.",
          "Tôi có một người bạn muốn thuê nhà, hôm qua tôi cùng cậu ấy đi xem hai căn.",
        ),
        s(
          "这两套房子都不错。",
          "Zhè liǎng tào fángzi dōu búcuò.",
          "Hai căn nhà này đều khá tốt.",
        ),
        s(
          "一套离学校比较近，骑车十分钟就到了，只是房间小了一点儿；另一套离学校比较远，坐车要半个小时，不过房间很大，也很新。",
          "Yī tào lí xuéxiào bǐjiào jìn, qí chē shí fēnzhōng jiù dào le, zhǐshì fángjiān xiǎo le yīdiǎnr; lìng yī tào lí xuéxiào bǐjiào yuǎn, zuò chē yào bàn gè xiǎoshí, búguò fángjiān hěn dà, yě hěn xīn.",
          "Một căn gần trường hơn, đi xe đạp mười phút là tới, chỉ là phòng hơi nhỏ; căn kia xa trường hơn, đi xe phải nửa tiếng, nhưng phòng rất rộng và cũng rất mới.",
        ),
      ],
      [
        s(
          "朋友问我哪一套更好。",
          "Péngyou wèn wǒ nǎ yī tào gèng hǎo.",
          "Bạn hỏi tôi căn nào tốt hơn.",
        ),
        s(
          "我觉得离学校近的那套好一些，因为上下学都很方便。",
          "Wǒ juéde lí xuéxiào jìn de nà tào hǎo yīxiē, yīnwèi shàng xià xué dōu hěn fāngbiàn.",
          "Tôi thấy căn gần trường tốt hơn một chút, vì đi học và tan học đều rất tiện.",
        ),
        s(
          "虽然这套房子小了一点儿，但是卧室、客厅、厨房、卫生间都有，而且租金也不太贵。",
          "Suīrán zhè tào fángzi xiǎo le yīdiǎnr, dànshì wòshì, kètīng, chúfáng, wèishēngjiān dōu yǒu, érqiě zūjīn yě bú tài guì.",
          "Tuy căn này hơi nhỏ, nhưng phòng ngủ, phòng khách, bếp, nhà vệ sinh đều có, hơn nữa tiền thuê cũng không quá đắt.",
        ),
        s(
          "朋友说他也这样想，这里的环境好，买东西方便，银行、邮局都不太远。",
          "Péngyou shuō tā yě zhèyàng xiǎng, zhèlǐ de huánjìng hǎo, mǎi dōngxi fāngbiàn, yínháng, yóujú dōu bú tài yuǎn.",
          "Bạn nói cậu ấy cũng nghĩ vậy, môi trường ở đây tốt, mua đồ tiện, ngân hàng, bưu điện đều không quá xa.",
        ),
        s(
          "另外，这儿的交通也很方便，附近有公共汽车站、地铁站，出租车也不少。",
          "Lìngwài, zhèr de jiāotōng yě hěn fāngbiàn, fùjìn yǒu gōnggòng qìchēzhàn, dìtiězhàn, chūzūchē yě bù shǎo.",
          "Ngoài ra, giao thông ở đây cũng rất thuận tiện, gần đó có trạm xe buýt, ga tàu điện ngầm, taxi cũng không ít.",
        ),
      ],
      [
        s(
          "我问他为什么不在学校里的学生宿舍住，他说学校里留学生太多，大家在一起常常说英语、法语，这样对汉语学习没有好处。",
          "Wǒ wèn tā wèishénme bú zài xuéxiào lǐ de xuésheng sùshè zhù, tā shuō xuéxiào lǐ liúxuéshēng tài duō, dàjiā zài yīqǐ chángcháng shuō Yīngyǔ, Fǎyǔ, zhèyàng duì Hànyǔ xuéxí méiyǒu hǎochù.",
          "Tôi hỏi cậu ấy sao không ở ký túc xá trong trường, cậu ấy nói trong trường lưu học sinh quá nhiều, mọi người ở cùng nhau thường nói tiếng Anh, tiếng Pháp, như vậy không có lợi cho việc học tiếng Hán.",
        ),
        s(
          "在外边自己租房子，周围都是中国人，每天都有机会练习说汉语，这样汉语水平一定能很快提高。",
          "Zài wàibian zìjǐ zū fángzi, zhōuwéi dōu shì Zhōngguórén, měitiān dōu yǒu jīhuì liànxí shuō Hànyǔ, zhèyàng Hànyǔ shuǐpíng yīdìng néng hěn kuài tígāo.",
          "Ra ngoài tự thuê nhà, xung quanh toàn người Trung Quốc, mỗi ngày đều có cơ hội luyện nói tiếng Hán, như vậy trình độ tiếng Hán nhất định sẽ nâng cao rất nhanh.",
        ),
        s(
          "我觉得他说得对，我也想在校外租套房子。",
          "Wǒ juéde tā shuō de duì, wǒ yě xiǎng zài xiàowài zū tào fángzi.",
          "Tôi thấy cậu ấy nói đúng, tôi cũng muốn thuê một căn nhà ngoài trường.",
        ),
      ],
    ],
  },
  {
    id: "yuedu1",
    kind: "阅读短文（一）",
    title: "招租",
    titleVi: "Cho thuê",
    paragraphs: [
      [
        s(
          "北京五洲大酒店是一家五星级饭店，地处亚运村，地理位置极好。",
          "Běijīng Wǔzhōu Dà Jiǔdiàn shì yī jiā wǔ xīngjí fàndiàn, dìchǔ Yàyùncūn, dìlǐ wèizhi jí hǎo.",
          "Khách sạn Ngũ Châu Bắc Kinh là một khách sạn năm sao, nằm ở Làng Á Vận, vị trí địa lý cực tốt.",
        ),
        s(
          "现已有1400多家中外公司租住。",
          "Xiàn yǐ yǒu yīqiān sìbǎi duō jiā zhōngwài gōngsī zūzhù.",
          "Hiện đã có hơn 1400 công ty trong và ngoài nước thuê ở.",
        ),
      ],
      [
        s(
          "酒店东楼二层现有300m²办公区，三、四、五层有标准客房及套房可做办公用房出租或长住。",
          "Jiǔdiàn dōnglóu èr céng xiàn yǒu sānbǎi píngfāngmǐ bàngōngqū, sān, sì, wǔ céng yǒu biāozhǔn kèfáng jí tàofáng kě zuò bàngōng yòngfáng chūzū huò chángzhù.",
          "Tầng 2 tòa nhà phía đông của khách sạn hiện có khu văn phòng 300m², tầng 3, 4, 5 có phòng khách tiêu chuẩn và phòng suite có thể dùng làm văn phòng cho thuê hoặc ở dài hạn.",
        ),
        s("欢迎租用。", "Huānyíng zūyòng.", "Hoan nghênh quý khách thuê."),
      ],
    ],
  },
  {
    id: "yuedu2",
    kind: "阅读短文（二）",
    title: "求租",
    titleVi: "Cần thuê",
    paragraphs: [
      [
        s(
          "本人现为北京大学硕士研究生，需租用二居室（或一居室）楼房一套。",
          "Běnrén xiàn wéi Běijīng Dàxué shuòshì yánjiūshēng, xū zūyòng èr jūshì (huò yī jūshì) lóufáng yī tào.",
          "Tôi hiện là nghiên cứu sinh thạc sĩ Đại học Bắc Kinh, cần thuê một căn hộ hai phòng (hoặc một phòng).",
        ),
        s(
          "有独立的厨房、卫生间的平房也可以考虑。",
          "Yǒu dúlì de chúfáng, wèishēngjiān de píngfáng yě kěyǐ kǎolǜ.",
          "Nhà trệt có bếp, nhà vệ sinh riêng cũng có thể cân nhắc.",
        ),
        s(
          "位置可在中关村、清华园、五道口附近。",
          "Wèizhi kě zài Zhōngguāncūn, Qīnghuáyuán, Wǔdàokǒu fùjìn.",
          "Vị trí có thể ở gần Trung Quan Thôn, Thanh Hoa Viên, Ngũ Đạo Khẩu.",
        ),
        s("租金面谈。", "Zūjīn miàntán.", "Tiền thuê thương lượng trực tiếp."),
        s(
          "联系电话68943017，找王先生。",
          "Liánxì diànhuà liù bā jiǔ sì sān líng yī qī, zhǎo Wáng xiānsheng.",
          "Số điện thoại liên hệ 68943017, tìm ông Vương.",
        ),
      ],
    ],
  },
];

export default function Lesson03() {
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
