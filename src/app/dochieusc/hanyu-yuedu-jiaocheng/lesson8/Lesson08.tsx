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

const LESSON_TITLE_VI = "Lesson 8 · Bài 8";

/* 汉语阅读教程（第3版）第二册 – 第八课 */
const PASSAGES: Passage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "我爱好体育运动",
    titleVi: "Tôi yêu thích thể thao",
    paragraphs: [
      [
        s(
          "我爱好体育运动，游泳、爬山、滑冰、滑雪，这些运动我都喜欢。",
          "Wǒ àihào tǐyù yùndòng, yóuyǒng, páshān, huábīng, huáxuě, zhèxiē yùndòng wǒ dōu xǐhuan.",
          "Tôi yêu thích thể thao, bơi lội, leo núi, trượt băng, trượt tuyết, những môn này tôi đều thích.",
        ),
      ],
      [
        s(
          "我的家乡是一个海滨城市。",
          "Wǒ de jiāxiāng shì yī gè hǎibīn chéngshì.",
          "Quê tôi là một thành phố ven biển.",
        ),
        s(
          "小时候，每年夏天我都要去海边游泳。",
          "Xiǎoshíhou, měi nián xiàtiān wǒ dōu yào qù hǎibiān yóuyǒng.",
          "Hồi nhỏ, mỗi mùa hè tôi đều ra biển bơi.",
        ),
        s(
          "我喜欢在海里游泳。",
          "Wǒ xǐhuan zài hǎi lǐ yóuyǒng.",
          "Tôi thích bơi ở biển.",
        ),
        s(
          "在海里游泳跟在游泳池里不一样。",
          "Zài hǎi lǐ yóuyǒng gēn zài yóuyǒngchí lǐ bù yīyàng.",
          "Bơi ở biển khác với bơi ở hồ bơi.",
        ),
        s(
          "海水浮力大，浪也比游泳池里大。",
          "Hǎishuǐ fúlì dà, làng yě bǐ yóuyǒngchí lǐ dà.",
          "Nước biển có lực nổi lớn, sóng cũng lớn hơn trong hồ bơi.",
        ),
        s(
          "在海边游泳时还能捡到一些漂亮的贝壳。",
          "Zài hǎibiān yóuyǒng shí hái néng jiǎn dào yīxiē piàoliang de bèiké.",
          "Khi bơi ở bờ biển còn có thể nhặt được một số vỏ sò đẹp.",
        ),
      ],
      [
        s(
          "后来，我离开了家乡，到另一个城市去上大学。",
          "Hòulái, wǒ líkāi le jiāxiāng, dào lìng yī gè chéngshì qù shàng dàxué.",
          "Sau này, tôi rời quê, đến một thành phố khác học đại học.",
        ),
        s(
          "离我们学校不远的地方有一座山，我常常跟同学们一起去爬山。",
          "Lí wǒmen xuéxiào bù yuǎn de dìfang yǒu yī zuò shān, wǒ chángcháng gēn tóngxuémen yīqǐ qù páshān.",
          "Cách trường chúng tôi không xa có một ngọn núi, tôi thường cùng các bạn đi leo núi.",
        ),
        s(
          "冬天，我们去山上滑雪；夏天，我们去山上避暑。",
          "Dōngtiān, wǒmen qù shān shàng huáxuě; xiàtiān, wǒmen qù shān shàng bìshǔ.",
          "Mùa đông, chúng tôi lên núi trượt tuyết; mùa hè, chúng tôi lên núi tránh nóng.",
        ),
      ],
      [
        s(
          "来到中国以后，我迷上了中国武术。",
          "Láidào Zhōngguó yǐhòu, wǒ mí shàng le Zhōngguó wǔshù.",
          "Sau khi đến Trung Quốc, tôi mê võ thuật Trung Quốc.",
        ),
        s(
          "我学会了太极拳、太极剑。",
          "Wǒ xuéhuì le tàijíquán, tàijíjiàn.",
          "Tôi đã học được thái cực quyền, thái cực kiếm.",
        ),
        s(
          "每天早上我都要打太极拳、练太极剑。",
          "Měitiān zǎoshang wǒ dōu yào dǎ tàijíquán, liàn tàijíjiàn.",
          "Mỗi sáng tôi đều tập thái cực quyền, luyện thái cực kiếm.",
        ),
        s(
          "我觉得中国武术是很好的体育运动，它能健身，还可以防病治病，所以很多中国人，特别是中老年人每天早上都出来打太极拳、练太极剑。",
          "Wǒ juéde Zhōngguó wǔshù shì hěn hǎo de tǐyù yùndòng, tā néng jiànshēn, hái kěyǐ fángbìng zhìbìng, suǒyǐ hěn duō Zhōngguórén, tèbié shì zhōng lǎonián rén měitiān zǎoshang dōu chūlái dǎ tàijíquán, liàn tàijíjiàn.",
          "Tôi thấy võ thuật Trung Quốc là môn thể thao rất tốt, nó có thể rèn luyện sức khỏe, còn phòng bệnh chữa bệnh, vì vậy rất nhiều người Trung Quốc, đặc biệt là người trung niên và cao tuổi, mỗi sáng đều ra tập thái cực quyền, thái cực kiếm.",
        ),
      ],
      [
        s(
          "我喜欢体育运动，它使我的学习、生活更加丰富多彩。",
          "Wǒ xǐhuan tǐyù yùndòng, tā shǐ wǒ de xuéxí, shēnghuó gèngjiā fēngfù-duōcǎi.",
          "Tôi thích thể thao, nó làm việc học tập, cuộc sống của tôi phong phú đa dạng hơn.",
        ),
        s(
          "运动使我有更好的身体，有更好的精力去学习和工作。",
          "Yùndòng shǐ wǒ yǒu gèng hǎo de shēntǐ, yǒu gèng hǎo de jīnglì qù xuéxí hé gōngzuò.",
          "Vận động giúp tôi có cơ thể tốt hơn, có tinh lực tốt hơn để học tập và làm việc.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "学滑冰",
    titleVi: "Học trượt băng",
    paragraphs: [
      [
        s(
          "来中国以前，安妮不会滑冰，因为她的国家在热带，没有冰。",
          "Lái Zhōngguó yǐqián, Ānnī bú huì huábīng, yīnwèi tā de guójiā zài rèdài, méiyǒu bīng.",
          "Trước khi đến Trung Quốc, Anne không biết trượt băng, vì nước cô ở vùng nhiệt đới, không có băng.",
        ),
        s(
          "来中国以后，她见到了雪，也见到了冰。",
          "Lái Zhōngguó yǐhòu, tā jiàndào le xuě, yě jiàndào le bīng.",
          "Sau khi đến Trung Quốc, cô đã thấy tuyết, cũng thấy băng.",
        ),
        s(
          "一次，她看到几个朋友滑冰滑得很好，很羡慕，也很想学。",
          "Yī cì, tā kàndào jǐ gè péngyou huábīng huá de hěn hǎo, hěn xiànmù, yě hěn xiǎng xué.",
          "Có lần, cô thấy mấy người bạn trượt băng rất giỏi, rất ngưỡng mộ, cũng rất muốn học.",
        ),
      ],
      [
        s(
          "一个周末，安妮约了好朋友琳达和朱蒂一起去冰场。",
          "Yī gè zhōumò, Ānnī yuē le hǎo péngyou Líndá hé Zhūdì yīqǐ qù bīngchǎng.",
          "Một cuối tuần, Anne hẹn hai người bạn thân Linda và Judy cùng đến sân băng.",
        ),
        s(
          "琳达、朱蒂滑得都不错，她们答应教安妮滑冰。",
          "Líndá, Zhūdì huá de dōu búcuò, tāmen dāying jiāo Ānnī huábīng.",
          "Linda, Judy đều trượt khá giỏi, họ nhận lời dạy Anne trượt băng.",
        ),
        s(
          "到了冰场，三个人换上冰鞋，来到冰面上。",
          "Dào le bīngchǎng, sān gè rén huàn shàng bīngxié, láidào bīngmiàn shàng.",
          "Đến sân băng, ba người thay giày trượt băng, bước lên mặt băng.",
        ),
        s(
          "安妮第一次穿冰鞋，站不稳。",
          "Ānnī dì yī cì chuān bīngxié, zhàn bù wěn.",
          "Anne lần đầu đi giày trượt băng, đứng không vững.",
        ),
        s(
          "琳达和朱蒂就左边一个、右边一个扶着她。",
          "Líndá hé Zhūdì jiù zuǒbian yī gè, yòubian yī gè fúzhe tā.",
          "Linda và Judy bèn mỗi người một bên trái phải đỡ lấy cô.",
        ),
        s(
          "练了一会儿，安妮能站稳了，她们又教她滑行。",
          "Liàn le yīhuìr, Ānnī néng zhàn wěn le, tāmen yòu jiāo tā huáxíng.",
          "Luyện một lúc, Anne đứng vững được, họ lại dạy cô trượt đi.",
        ),
        s(
          "刚开始的时候，安妮特别紧张。",
          "Gāng kāishǐ de shíhou, Ānnī tèbié jǐnzhāng.",
          "Lúc mới bắt đầu, Anne đặc biệt căng thẳng.",
        ),
        s(
          "琳达和朱蒂让她别急，慢慢儿来。",
          "Líndá hé Zhūdì ràng tā bié jí, mànmānr lái.",
          "Linda và Judy bảo cô đừng vội, cứ từ từ.",
        ),
        s(
          "她们两个一边鼓励安妮，一边帮她纠正动作。",
          "Tāmen liǎng gè yībiān gǔlì Ānnī, yībiān bāng tā jiūzhèng dòngzuò.",
          "Hai người vừa khích lệ Anne, vừa giúp cô sửa động tác.",
        ),
        s(
          "过了一会儿，安妮能慢慢儿地滑一小段了，她高兴极了。",
          "Guò le yīhuìr, Ānnī néng mànmānr de huá yī xiǎo duàn le, tā gāoxìng jí le.",
          "Một lúc sau, Anne có thể từ từ trượt được một đoạn ngắn, cô vui vô cùng.",
        ),
        s(
          "琳达和朱蒂也很高兴。",
          "Líndá hé Zhūdì yě hěn gāoxìng.",
          "Linda và Judy cũng rất vui.",
        ),
      ],
      [
        s(
          "后来，她们又去了几次冰场。",
          "Hòulái, tāmen yòu qù le jǐ cì bīngchǎng.",
          "Sau đó, họ lại đến sân băng vài lần.",
        ),
        s(
          "安妮进步很快，她已经能滑得很快了。",
          "Ānnī jìnbù hěn kuài, tā yǐjīng néng huá de hěn kuài le.",
          "Anne tiến bộ rất nhanh, cô đã có thể trượt rất nhanh.",
        ),
      ],
      [
        s(
          "又是一个周末，她们又来到了冰场。",
          "Yòu shì yī gè zhōumò, tāmen yòu láidào le bīngchǎng.",
          "Lại một cuối tuần, họ lại đến sân băng.",
        ),
        s(
          "在这儿，安妮碰见了尼娜，她跟安妮来自同一个国家。",
          "Zài zhèr, Ānnī pèngjiàn le Nínà, tā gēn Ānnī láizì tóng yī gè guójiā.",
          "Ở đây, Anne gặp Nina, cô ấy đến từ cùng một nước với Anne.",
        ),
        s(
          "原来，尼娜也要学滑冰。",
          "Yuánlái, Nínà yě yào xué huábīng.",
          "Hóa ra, Nina cũng muốn học trượt băng.",
        ),
        s(
          "安妮告诉尼娜，别着急，慢慢儿来，如果她愿意，自己可以教她。",
          "Ānnī gàosu Nínà, bié zháojí, mànmānr lái, rúguǒ tā yuànyì, zìjǐ kěyǐ jiāo tā.",
          "Anne bảo Nina đừng vội, cứ từ từ, nếu cô ấy muốn, mình có thể dạy cô ấy.",
        ),
        s(
          "尼娜很高兴，安妮也很高兴，因为她现在不但会滑冰了，而且还能当“老师”教别人了。",
          "Nínà hěn gāoxìng, Ānnī yě hěn gāoxìng, yīnwèi tā xiànzài búdàn huì huábīng le, érqiě hái néng dāng “lǎoshī” jiāo biérén le.",
          "Nina rất vui, Anne cũng rất vui, vì giờ cô không chỉ biết trượt băng mà còn có thể làm “cô giáo” dạy người khác.",
        ),
      ],
    ],
  },
];

export default function Lesson08() {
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
