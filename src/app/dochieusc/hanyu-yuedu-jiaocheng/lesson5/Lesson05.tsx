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

const LESSON_TITLE_VI = "Lesson 5 · Bài 5";

/* 汉语阅读教程（第3版）第二册 – 第五课 */
const PASSAGES: Passage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "练气功",
    titleVi: "Luyện khí công",
    paragraphs: [
      [
        s(
          "气功是一种独特的治病健身的好方法。",
          "Qìgōng shì yī zhǒng dútè de zhìbìng jiànshēn de hǎo fāngfǎ.",
          "Khí công là một phương pháp tốt độc đáo để chữa bệnh và rèn luyện sức khỏe.",
        ),
        s(
          "在中国，不少人都会气功，学气功、练气功的人很多，不少外国人也对气功很感兴趣。",
          "Zài Zhōngguó, bù shǎo rén dōu huì qìgōng, xué qìgōng, liàn qìgōng de rén hěn duō, bù shǎo wàiguórén yě duì qìgōng hěn gǎn xìngqù.",
          "Ở Trung Quốc, không ít người biết khí công, người học và luyện khí công rất nhiều, không ít người nước ngoài cũng rất hứng thú với khí công.",
        ),
      ],
      [
        s(
          "来中国以前，田中就听说过关于气功的介绍，也看过一些文章。",
          "Lái Zhōngguó yǐqián, Tiánzhōng jiù tīngshuō guo guānyú qìgōng de jièshào, yě kàn guo yīxiē wénzhāng.",
          "Trước khi đến Trung Quốc, Điền Trung đã nghe giới thiệu về khí công, cũng đã đọc một số bài viết.",
        ),
        s(
          "到中国后，他听朋友说，学校每天早上都有一些人在操场上练气功。",
          "Dào Zhōngguó hòu, tā tīng péngyou shuō, xuéxiào měitiān zǎoshang dōu yǒu yīxiē rén zài cāochǎng shàng liàn qìgōng.",
          "Sau khi đến Trung Quốc, anh nghe bạn nói, mỗi sáng ở trường đều có một số người luyện khí công trên sân vận động.",
        ),
        s(
          "一天早上，他来到操场，看见操场上有三四十个人在一个老人的指导下练气功。",
          "Yī tiān zǎoshang, tā láidào cāochǎng, kànjiàn cāochǎng shàng yǒu sān sìshí gè rén zài yī gè lǎorén de zhǐdǎo xià liàn qìgōng.",
          "Một sáng nọ, anh đến sân vận động, thấy có ba bốn chục người đang luyện khí công dưới sự hướng dẫn của một cụ già.",
        ),
        s(
          "他想，这个人一定就是老师了。",
          "Tā xiǎng, zhège rén yīdìng jiùshì lǎoshī le.",
          "Anh nghĩ, người này chắc chắn là thầy giáo.",
        ),
        s(
          "田中在旁边认真地看。",
          "Tiánzhōng zài pángbiān rènzhēn de kàn.",
          "Điền Trung đứng bên cạnh chăm chú xem.",
        ),
        s(
          "四十多分钟后，大家练完了。",
          "Sìshí duō fēnzhōng hòu, dàjiā liàn wán le.",
          "Hơn bốn mươi phút sau, mọi người luyện xong.",
        ),
        s(
          "田中走到老师面前说：“您好！老师。我是日本人，叫田中。我很喜欢中国的气功，想跟您学习。您看可以吗？”",
          "Tiánzhōng zǒu dào lǎoshī miànqián shuō: “Nín hǎo! Lǎoshī. Wǒ shì Rìběnrén, jiào Tiánzhōng. Wǒ hěn xǐhuan Zhōngguó de qìgōng, xiǎng gēn nín xuéxí. Nín kàn kěyǐ ma?”",
          "Điền Trung bước đến trước mặt thầy nói: “Chào thầy! Em là người Nhật, tên là Điền Trung. Em rất thích khí công của Trung Quốc, muốn học theo thầy. Thầy thấy có được không ạ?”",
        ),
      ],
      [
        s(
          "老师看看他，说：“练气功必须心静，要慢慢儿来，不能急。而且一定要坚持，不能‘三天打鱼，两天晒网’。你能做到吗？”",
          "Lǎoshī kànkan tā, shuō: “Liàn qìgōng bìxū xīnjìng, yào mànmānr lái, bù néng jí. Érqiě yīdìng yào jiānchí, bù néng ‘sān tiān dǎ yú, liǎng tiān shài wǎng’. Nǐ néng zuòdào ma?”",
          "Thầy nhìn anh, nói: “Luyện khí công phải tĩnh tâm, phải từ từ, không được vội. Hơn nữa nhất định phải kiên trì, không được ‘ba ngày đánh cá, hai ngày phơi lưới’ (bữa đực bữa cái). Em làm được không?”",
        ),
        s("“能做到。”", "“Néng zuòdào.”", "“Em làm được.”"),
        s(
          "“好！那从明天开始，每天早上六点一刻到这儿来，跟大家一起练。不会的地方，我教你。记住，每天都要来。”",
          "“Hǎo! Nà cóng míngtiān kāishǐ, měitiān zǎoshang liù diǎn yī kè dào zhèr lái, gēn dàjiā yīqǐ liàn. Bú huì de dìfang, wǒ jiāo nǐ. Jìzhù, měitiān dōu yào lái.”",
          "“Tốt! Vậy từ ngày mai, mỗi sáng sáu giờ mười lăm đến đây, cùng mọi người luyện. Chỗ nào chưa biết, tôi dạy em. Nhớ kỹ, ngày nào cũng phải đến.”",
        ),
        s(
          "“是，老师。我一定每天都准时来。”",
          "“Shì, lǎoshī. Wǒ yīdìng měitiān dōu zhǔnshí lái.”",
          "“Vâng, thưa thầy. Em nhất định ngày nào cũng đến đúng giờ.”",
        ),
      ],
      [
        s(
          "从那天开始，每天早上都能看到田中在操场上认真地练气功。",
          "Cóng nà tiān kāishǐ, měitiān zǎoshang dōu néng kàndào Tiánzhōng zài cāochǎng shàng rènzhēn de liàn qìgōng.",
          "Từ hôm đó, mỗi sáng đều thấy Điền Trung nghiêm túc luyện khí công trên sân vận động.",
        ),
        s(
          "现在他已经练得不错了。",
          "Xiànzài tā yǐjīng liàn de búcuò le.",
          "Bây giờ anh đã luyện khá tốt.",
        ),
        s(
          "他说：“我练气功，原来只是感兴趣。后来我才感到气功的确能健身、防病、治病。到现在我已经练了一年多了。我回国后还要继续练。我也想当老师，教别人练气功。”",
          "Tā shuō: “Wǒ liàn qìgōng, yuánlái zhǐshì gǎn xìngqù. Hòulái wǒ cái gǎndào qìgōng díquè néng jiànshēn, fángbìng, zhìbìng. Dào xiànzài wǒ yǐjīng liàn le yī nián duō le. Wǒ huíguó hòu hái yào jìxù liàn. Wǒ yě xiǎng dāng lǎoshī, jiāo biérén liàn qìgōng.”",
          "Anh nói: “Em luyện khí công, ban đầu chỉ là hứng thú. Sau này em mới cảm thấy khí công đúng là có thể rèn luyện sức khỏe, phòng bệnh, chữa bệnh. Đến giờ em đã luyện hơn một năm. Về nước em còn tiếp tục luyện. Em cũng muốn làm thầy, dạy người khác luyện khí công.”",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "游泳、健美、健康",
    titleVi: "Bơi lội, thể hình đẹp, sức khỏe",
    paragraphs: [
      [
        s(
          "经常游泳能使人身体健康，体形健美。",
          "Jīngcháng yóuyǒng néng shǐ rén shēntǐ jiànkāng, tǐxíng jiànměi.",
          "Thường xuyên bơi lội có thể giúp cơ thể khỏe mạnh, dáng người cân đối đẹp.",
        ),
        s(
          "这是因为人在游泳的时候，全身肌肉都在活动，长时间的锻炼会使肌肉变得柔软而有弹性。",
          "Zhè shì yīnwèi rén zài yóuyǒng de shíhou, quánshēn jīròu dōu zài huódòng, cháng shíjiān de duànliàn huì shǐ jīròu biàn de róuruǎn ér yǒu tánxìng.",
          "Đó là vì khi bơi, cơ bắp toàn thân đều hoạt động, luyện tập lâu dài sẽ làm cơ trở nên mềm mại và có tính đàn hồi.",
        ),
        s(
          "游泳时，人消耗的能量比在陆地上多。",
          "Yóuyǒng shí, rén xiāohào de néngliàng bǐ zài lùdì shàng duō.",
          "Khi bơi, năng lượng con người tiêu hao nhiều hơn trên cạn.",
        ),
        s(
          "经常游泳，可以慢慢去掉身体内多余的脂肪，这样，如果适当控制饮食，胖人就会变瘦。",
          "Jīngcháng yóuyǒng, kěyǐ mànmàn qùdiào shēntǐ nèi duōyú de zhīfáng, zhèyàng, rúguǒ shìdàng kòngzhì yǐnshí, pàng rén jiù huì biàn shòu.",
          "Thường xuyên bơi có thể dần loại bỏ mỡ thừa trong cơ thể, như vậy, nếu kiểm soát ăn uống hợp lý, người béo sẽ gầy đi.",
        ),
        s(
          "对比较瘦的人来说，由于运动增加了食欲，时间长了，瘦人也会健壮起来。",
          "Duì bǐjiào shòu de rén lái shuō, yóuyú yùndòng zēngjiā le shíyù, shíjiān cháng le, shòu rén yě huì jiànzhuàng qǐlái.",
          "Đối với người khá gầy, do vận động làm tăng cảm giác thèm ăn, lâu dần người gầy cũng sẽ khỏe mạnh lên.",
        ),
        s(
          "经常在低温下游泳，能使皮肤的血液循环加快，这样皮肤会更红润、更健康。",
          "Jīngcháng zài dīwēn xià yóuyǒng, néng shǐ pífū de xuèyè xúnhuán jiākuài, zhèyàng pífū huì gèng hóngrùn, gèng jiànkāng.",
          "Thường xuyên bơi trong nhiệt độ thấp có thể làm máu huyết tuần hoàn ở da nhanh hơn, như vậy da sẽ hồng hào, khỏe mạnh hơn.",
        ),
        s(
          "游泳时，水对皮肤不停地进行按摩，可以使皮肤变得有弹性、有光泽。",
          "Yóuyǒng shí, shuǐ duì pífū bù tíng de jìnxíng ànmó, kěyǐ shǐ pífū biàn de yǒu tánxìng, yǒu guāngzé.",
          "Khi bơi, nước liên tục massage da, có thể làm da trở nên đàn hồi và có độ bóng.",
        ),
        s(
          "另外，室外游泳，还可以进行“日光浴”，晒晒太阳，对骨头的生长也有好处。",
          "Lìngwài, shìwài yóuyǒng, hái kěyǐ jìnxíng “rìguāngyù”, shàishai tàiyáng, duì gǔtou de shēngzhǎng yě yǒu hǎochù.",
          "Ngoài ra, bơi ngoài trời còn có thể tắm nắng, phơi nắng cũng có lợi cho sự phát triển của xương.",
        ),
      ],
      [
        s(
          "游泳对于治疗慢性病也是一项非常好的运动。",
          "Yóuyǒng duìyú zhìliáo mànxìngbìng yě shì yī xiàng fēicháng hǎo de yùndòng.",
          "Bơi lội cũng là một môn vận động rất tốt để điều trị các bệnh mạn tính.",
        ),
        s(
          "听说，有一所大学开办了一家“游泳医院”，这家医院对失眠、健忘等病有很好的治疗效果。",
          "Tīngshuō, yǒu yī suǒ dàxué kāibàn le yī jiā “yóuyǒng yīyuàn”, zhè jiā yīyuàn duì shīmián, jiànwàng děng bìng yǒu hěn hǎo de zhìliáo xiàoguǒ.",
          "Nghe nói, có một trường đại học mở một “bệnh viện bơi lội”, bệnh viện này có hiệu quả điều trị rất tốt với các bệnh như mất ngủ, hay quên.",
        ),
      ],
    ],
  },
];

export default function Lesson05() {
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
