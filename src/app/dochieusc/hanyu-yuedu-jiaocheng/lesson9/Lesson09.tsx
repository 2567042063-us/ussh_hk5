'use client';

import { useState } from 'react';
import { Eye } from 'lucide-react';

import ToggleButton from '../../ToggleButton';

type Sentence = { zh: string; py: string; vi: string };

type Passage = {
  id: string;
  kind: string; // 会话 / 短文 / 阅读短文
  title: string;
  titleVi: string;
  paragraphs: Sentence[][];
};

const s = (zh: string, py: string, vi: string): Sentence => ({ zh, py, vi });

const LESSON_TITLE_VI = 'Lesson 9 · Bài 9';

/* 汉语阅读教程（第3版）第二册 – 第九课 */
const PASSAGES: Passage[] = [
  {
    id: 'ketext',
    kind: '课文',
    title: '汉字比赛',
    titleVi: 'Cuộc thi chữ Hán',
    paragraphs: [
      [
        s(
          '上星期我们学校举行了一次留学生汉字比赛，还展览了得奖的作品。',
          'Shàng xīngqī wǒmen xuéxiào jǔxíng le yī cì liúxuéshēng Hànzì bǐsài, hái zhǎnlǎn le dé jiǎng de zuòpǐn.',
          'Tuần trước trường chúng tôi tổ chức một cuộc thi chữ Hán dành cho lưu học sinh, còn triển lãm các tác phẩm đoạt giải.'
        ),
        s(
          '我也参加了这次比赛，得了二等奖，我的作品也展览了。',
          'Wǒ yě cānjiā le zhè cì bǐsài, dé le èr děng jiǎng, wǒ de zuòpǐn yě zhǎnlǎn le.',
          'Tôi cũng tham gia cuộc thi này, đoạt giải nhì, tác phẩm của tôi cũng được triển lãm.'
        ),
      ],
      [
        s(
          '我们学汉语的时间不太长，只有三个多月，可是我们的进步真不小。',
          'Wǒmen xué Hànyǔ de shíjiān bú tài cháng, zhǐyǒu sān gè duō yuè, kěshì wǒmen de jìnbù zhēn bù xiǎo.',
          'Thời gian chúng tôi học tiếng Hán không dài, chỉ hơn ba tháng, nhưng tiến bộ thật không nhỏ.'
        ),
        s(
          '记得刚开始学汉语的时候，我们大部分人都不认识汉字，看汉字就像看画儿；也不知道汉字怎么写，有时候少一笔，有时候又多一笔。',
          'Jìde gāng kāishǐ xué Hànyǔ de shíhou, wǒmen dàbùfen rén dōu bú rènshi Hànzì, kàn Hànzì jiù xiàng kàn huàr; yě bù zhīdào Hànzì zěnme xiě, yǒu shíhou shǎo yī bǐ, yǒu shíhou yòu duō yī bǐ.',
          'Nhớ lúc mới bắt đầu học tiếng Hán, phần lớn chúng tôi không biết chữ Hán, nhìn chữ Hán như nhìn tranh vẽ; cũng không biết chữ Hán viết thế nào, lúc thì thiếu một nét, lúc lại thừa một nét.'
        ),
        s(
          '可是现在我们已经学会几百个汉字了。',
          'Kěshì xiànzài wǒmen yǐjīng xuéhuì jǐ bǎi gè Hànzì le.',
          'Nhưng bây giờ chúng tôi đã học được vài trăm chữ Hán.'
        ),
        s(
          '你看，这些得奖作品中的汉字写得多好看。',
          'Nǐ kàn, zhèxiē dé jiǎng zuòpǐn zhōng de Hànzì xiě de duō hǎokàn.',
          'Bạn xem, chữ Hán trong các tác phẩm đoạt giải này viết đẹp biết bao.'
        ),
      ],
      [
        s(
          '这次汉字比赛要求比较高，要在规定的时间内写完，而且要整齐、清楚，不能有错字。',
          'Zhè cì Hànzì bǐsài yāoqiú bǐjiào gāo, yào zài guīdìng de shíjiān nèi xiě wán, érqiě yào zhěngqí, qīngchu, bù néng yǒu cuòzì.',
          'Cuộc thi chữ Hán lần này yêu cầu khá cao, phải viết xong trong thời gian quy định, hơn nữa phải gọn gàng, rõ ràng, không được có chữ sai.'
        ),
        s(
          '我平时写汉字非常认真。',
          'Wǒ píngshí xiě Hànzì fēicháng rènzhēn.',
          'Bình thường tôi viết chữ Hán rất nghiêm túc.'
        ),
        s(
          '如果哪个字写错了，我就不怕麻烦，写十遍。',
          'Rúguǒ nǎ gè zì xiě cuò le, wǒ jiù bú pà máfan, xiě shí biàn.',
          'Nếu chữ nào viết sai, tôi không ngại phiền, viết mười lần.'
        ),
        s(
          '这样做辛苦一些，可是错字改对了，记住了，以后就不会忘了。',
          'Zhèyàng zuò xīnkǔ yīxiē, kěshì cuòzì gǎi duì le, jìzhù le, yǐhòu jiù bú huì wàng le.',
          'Làm vậy vất vả hơn một chút, nhưng chữ sai sửa đúng rồi, nhớ được rồi thì sau này sẽ không quên.'
        ),
      ],
      [
        s(
          '我得到的奖品是一支毛笔和一本字帖。',
          'Wǒ dédào de jiǎngpǐn shì yī zhī máobǐ hé yī běn zìtiè.',
          'Phần thưởng tôi nhận được là một cây bút lông và một cuốn mẫu chữ.'
        ),
        s(
          '我想今后我要更加努力，汉字要写得更好，更漂亮。',
          'Wǒ xiǎng jīnhòu wǒ yào gèngjiā nǔlì, Hànzì yào xiě de gèng hǎo, gèng piàoliang.',
          'Tôi nghĩ từ nay mình phải cố gắng hơn, chữ Hán phải viết tốt hơn, đẹp hơn.'
        ),
        s(
          '我还想参加书法班，学习书法。',
          'Wǒ hái xiǎng cānjiā shūfǎ bān, xuéxí shūfǎ.',
          'Tôi còn muốn tham gia lớp thư pháp, học thư pháp.'
        ),
        s(
          '我很喜欢书法。',
          'Wǒ hěn xǐhuan shūfǎ.',
          'Tôi rất thích thư pháp.'
        ),
        s(
          '下一次汉字比赛我要得一等奖。',
          'Xià yī cì Hànzì bǐsài wǒ yào dé yī děng jiǎng.',
          'Cuộc thi chữ Hán lần sau tôi phải đoạt giải nhất.'
        ),
      ],
    ],
  },
  {
    id: 'yuedu',
    kind: '阅读短文',
    title: '“师傅”',
    titleVi: '“Sư phụ” (师傅)',
    paragraphs: [
      [
        s(
          '“师傅”翻译成英语是master，可是这两个词的意思却不完全一样。',
          '“Shīfu” fānyì chéng Yīngyǔ shì master, kěshì zhè liǎng gè cí de yìsi què bù wánquán yīyàng.',
          '“师傅” dịch sang tiếng Anh là master, nhưng nghĩa của hai từ này không hoàn toàn giống nhau.'
        ),
        s(
          '我听到很多人称呼别人“师傅”，我觉得那些人不应该是师傅。',
          'Wǒ tīngdào hěn duō rén chēnghu biérén “shīfu”, wǒ juéde nàxiē rén bù yīnggāi shì shīfu.',
          'Tôi nghe nhiều người gọi người khác là “师傅”, tôi thấy những người đó không nên là “sư phụ”.'
        ),
        s(
          '比如，有一次，我去看一个展览。',
          'Bǐrú, yǒu yī cì, wǒ qù kàn yī gè zhǎnlǎn.',
          'Ví dụ, có một lần, tôi đi xem một cuộc triển lãm.'
        ),
        s(
          '那天看展览的人很多，我一边走一边看。',
          'Nà tiān kàn zhǎnlǎn de rén hěn duō, wǒ yībiān zǒu yībiān kàn.',
          'Hôm đó người xem triển lãm rất đông, tôi vừa đi vừa xem.'
        ),
        s(
          '忽然听到后面有人喊了一声：“师傅，请让一下！”',
          'Hūrán tīngdào hòumiàn yǒu rén hǎn le yī shēng: “Shīfu, qǐng ràng yīxià!”',
          'Bỗng nghe phía sau có người gọi một tiếng: “Sư phụ, xin nhường đường một chút!”'
        ),
        s(
          '我不知道他在叫我，继续向前走。',
          'Wǒ bù zhīdào tā zài jiào wǒ, jìxù xiàng qián zǒu.',
          'Tôi không biết người ấy đang gọi tôi, tiếp tục đi về phía trước.'
        ),
        s(
          '这时，后边的喊声更大了：“师傅，让一下，让一下！”',
          'Zhè shí, hòubian de hǎnshēng gèng dà le: “Shīfu, ràng yīxià, ràng yīxià!”',
          'Lúc này, tiếng gọi phía sau càng lớn: “Sư phụ, nhường một chút, nhường một chút!”'
        ),
        s(
          '我回头一看，后边一辆装满了东西的小车过来了，我挡住了它的路。',
          'Wǒ huítóu yī kàn, hòubian yī liàng zhuāng mǎn le dōngxi de xiǎochē guòlái le, wǒ dǎng zhù le tā de lù.',
          'Tôi quay đầu lại nhìn, phía sau một chiếc xe đẩy chất đầy đồ đang tới, tôi đã chắn đường của nó.'
        ),
        s(
          '我赶快说：“对不起，我不知道你们在说我。”“没事儿。”说完他们就过去了。',
          'Wǒ gǎnkuài shuō: “Duìbuqǐ, wǒ bù zhīdào nǐmen zài shuō wǒ.” “Méishìr.” Shuō wán tāmen jiù guòqù le.',
          'Tôi vội nói: “Xin lỗi, tôi không biết các anh đang nói tôi.” “Không sao.” Nói xong họ đi qua.'
        ),
        s(
          '我觉得奇怪，他们不知道我是谁，为什么叫我“师傅”呢？',
          'Wǒ juéde qíguài, tāmen bù zhīdào wǒ shì shéi, wèishénme jiào wǒ “shīfu” ne?',
          'Tôi thấy lạ, họ không biết tôi là ai, sao lại gọi tôi là “sư phụ”?'
        ),
        s(
          '还有一次，我坐出租汽车。',
          'Hái yǒu yī cì, wǒ zuò chūzū qìchē.',
          'Còn một lần khác, tôi đi taxi.'
        ),
        s(
          '司机问我：“去哪儿，师傅？”我说：“北京大学。”',
          'Sījī wèn wǒ: “Qù nǎr, shīfu?” Wǒ shuō: “Běijīng Dàxué.”',
          'Tài xế hỏi tôi: “Đi đâu, sư phụ?” Tôi nói: “Đại học Bắc Kinh.”'
        ),
        s(
          '司机看了看我，说：“你是留学生吧？”我说：“对。”然后，我们就聊了起来。',
          'Sījī kàn le kàn wǒ, shuō: “Nǐ shì liúxuéshēng ba?” Wǒ shuō: “Duì.” Ránhòu, wǒmen jiù liáo le qǐlái.',
          'Tài xế nhìn tôi, nói: “Anh là lưu học sinh phải không?” Tôi nói: “Vâng.” Sau đó, chúng tôi trò chuyện.'
        ),
        s(
          '我问他刚才为什么叫我“师傅”，他说他没看出来我是留学生。',
          'Wǒ wèn tā gāngcái wèishénme jiào wǒ “shīfu”, tā shuō tā méi kàn chūlái wǒ shì liúxuéshēng.',
          'Tôi hỏi sao lúc nãy anh gọi tôi là “sư phụ”, anh nói anh không nhận ra tôi là lưu học sinh.'
        ),
        s(
          '我又问他，中国人为什么常常称呼陌生人“师傅”，他说，“师傅”在汉语中是一个敬称，也就是尊敬他人的称呼。',
          'Wǒ yòu wèn tā, Zhōngguórén wèishénme chángcháng chēnghu mòshēngrén “shīfu”, tā shuō, “shīfu” zài Hànyǔ zhōng shì yī gè jìngchēng, yě jiùshì zūnjìng tārén de chēnghu.',
          'Tôi lại hỏi vì sao người Trung Quốc thường gọi người lạ là “sư phụ”, anh nói, “师傅” trong tiếng Hán là một kính xưng, tức là cách xưng hô thể hiện sự tôn trọng người khác.'
        ),
        s(
          '我明白了，我说：“谢谢你，师傅。你教会了我‘师傅’这个词，现在我会用了。”',
          'Wǒ míngbai le, wǒ shuō: “Xièxie nǐ, shīfu. Nǐ jiāohuì le wǒ ‘shīfu’ zhège cí, xiànzài wǒ huì yòng le.”',
          'Tôi hiểu rồi, tôi nói: “Cảm ơn anh, sư phụ. Anh đã dạy tôi từ ‘师傅’, giờ tôi biết dùng rồi.”'
        ),
      ],
    ],
  },
];

export default function Lesson09() {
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
                aria-current={active ? 'true' : undefined}
                onClick={() => setActiveId(p.id)}
                className={
                  'rounded-lg border px-3 py-1.5 text-sm transition-colors ' +
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 ' +
                  (active
                    ? 'border-stone-700 bg-stone-700 text-white'
                    : 'border-stone-300 bg-white text-stone-600 hover:bg-stone-50')
                }
              >
                <span className="ztai__zh text-md">
                  {p.kind}
                </span>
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
                  />{' '}
                </span>
                Pinyin
              </ToggleButton>
              <ToggleButton
                pressed={showVi}
                onClick={() => setShowVi((v) => !v)}
              >
                <span aria-hidden="true">🇻🇳 </span>
                Tiếng Việt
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
                      <p className="mt-1 text-base leading-snug text-stone-500">{sen.py}</p>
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
