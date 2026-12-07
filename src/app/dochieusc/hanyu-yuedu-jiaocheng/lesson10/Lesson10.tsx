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

const LESSON_TITLE_VI = 'Lesson 10 · Bài 10';

/* 汉语阅读教程（第3版）第二册 – 第十课 */
const PASSAGES: Passage[] = [
  {
    id: 'ketext',
    kind: '课文',
    title: '针灸',
    titleVi: 'Châm cứu',
    paragraphs: [
      [
        s(
          '针灸是中国医学的宝贵遗产。',
          'Zhēnjiǔ shì Zhōngguó yīxué de bǎoguì yíchǎn.',
          'Châm cứu là di sản quý báu của y học Trung Quốc.'
        ),
        s(
          '针灸治病在中国已经有几千年的历史了。',
          'Zhēnjiǔ zhìbìng zài Zhōngguó yǐjīng yǒu jǐ qiān nián de lìshǐ le.',
          'Chữa bệnh bằng châm cứu ở Trung Quốc đã có lịch sử mấy nghìn năm.'
        ),
        s(
          '它方法简便，效果很好，可以治疗很多种病，不少人都喜欢用针灸治病。',
          'Tā fāngfǎ jiǎnbiàn, xiàoguǒ hěn hǎo, kěyǐ zhìliáo hěn duō zhǒng bìng, bù shǎo rén dōu xǐhuan yòng zhēnjiǔ zhìbìng.',
          'Phương pháp này đơn giản tiện lợi, hiệu quả rất tốt, có thể chữa nhiều loại bệnh, không ít người thích dùng châm cứu để chữa bệnh.'
        ),
      ],
      [
        s(
          '人们常说的针灸疗法主要包括针刺和灸灼两种方法。',
          'Rénmen cháng shuō de zhēnjiǔ liáofǎ zhǔyào bāokuò zhēncì hé jiǔzhuó liǎng zhǒng fāngfǎ.',
          'Liệu pháp châm cứu mà mọi người thường nói chủ yếu gồm hai phương pháp: châm kim và cứu (đốt ngải).'
        ),
        s(
          '针刺疗法是用一根很细的银针，扎在人体的某些穴位上，通过针刺产生的刺激来治病。',
          'Zhēncì liáofǎ shì yòng yī gēn hěn xì de yínzhēn, zhā zài réntǐ de mǒuxiē xuéwèi shàng, tōngguò zhēncì chǎnshēng de cìjī lái zhìbìng.',
          'Liệu pháp châm kim là dùng một cây kim bạc rất nhỏ, châm vào một số huyệt trên cơ thể, thông qua kích thích do châm kim tạo ra để chữa bệnh.'
        ),
        s(
          '针刺疗法可以用来止疼，而且效果不错。',
          'Zhēncì liáofǎ kěyǐ yònglái zhǐténg, érqiě xiàoguǒ búcuò.',
          'Châm kim có thể dùng để giảm đau, hơn nữa hiệu quả khá tốt.'
        ),
        s(
          '它对一般的头疼、牙疼等都有很好的止疼效果。',
          'Tā duì yībān de tóuténg, yáténg děng dōu yǒu hěn hǎo de zhǐténg xiàoguǒ.',
          'Nó có hiệu quả giảm đau rất tốt với các cơn đau thông thường như đau đầu, đau răng.'
        ),
        s(
          '针刺麻醉是一种独特的麻醉技术，现在已经用在多种外科手术中。',
          'Zhēncì mázuì shì yī zhǒng dútè de mázuì jìshù, xiànzài yǐjīng yòng zài duō zhǒng wàikē shǒushù zhōng.',
          'Gây tê bằng châm kim là một kỹ thuật gây tê độc đáo, hiện đã được dùng trong nhiều loại phẫu thuật ngoại khoa.'
        ),
      ],
      [
        s(
          '中国的针灸疗法很早就传到了外国。',
          'Zhōngguó de zhēnjiǔ liáofǎ hěn zǎo jiù chuán dào le wàiguó.',
          'Liệu pháp châm cứu của Trung Quốc rất sớm đã truyền ra nước ngoài.'
        ),
        s(
          '近些年来，不少外国医生对针灸很感兴趣，他们来中国学习针灸，回国后，用针灸给病人治病。',
          'Jìn xiē niánlái, bù shǎo wàiguó yīshēng duì zhēnjiǔ hěn gǎn xìngqù, tāmen lái Zhōngguó xuéxí zhēnjiǔ, huíguó hòu, yòng zhēnjiǔ gěi bìngrén zhìbìng.',
          'Những năm gần đây, không ít bác sĩ nước ngoài rất hứng thú với châm cứu, họ đến Trung Quốc học châm cứu, về nước dùng châm cứu chữa bệnh cho bệnh nhân.'
        ),
        s(
          '现在中国针灸已经传到了一百多个国家，成为世界医学的一部分。',
          'Xiànzài Zhōngguó zhēnjiǔ yǐjīng chuán dào le yī bǎi duō gè guójiā, chéngwéi shìjiè yīxué de yī bùfen.',
          'Hiện nay châm cứu Trung Quốc đã truyền đến hơn một trăm quốc gia, trở thành một phần của y học thế giới.'
        ),
        s(
          '针灸这一古老的中医疗法为世界医学的发展做出了很大贡献。',
          'Zhēnjiǔ zhè yī gǔlǎo de zhōngyī liáofǎ wèi shìjiè yīxué de fāzhǎn zuòchū le hěn dà gòngxiàn.',
          'Châm cứu, liệu pháp Đông y cổ xưa này, đã có đóng góp lớn cho sự phát triển của y học thế giới.'
        ),
      ],
    ],
  },
  {
    id: 'yuedu',
    kind: '阅读短文',
    title: '《梁祝》',
    titleVi: 'Lương Chúc',
    paragraphs: [
      [
        s(
          '《梁祝》是小提琴协奏曲《梁山伯与祝英台》的简称。',
          '《Liáng Zhù》 shì xiǎotíqín xiézòuqǔ 《Liáng Shānbó yǔ Zhù Yīngtái》 de jiǎnchēng.',
          '《Lương Chúc》 là tên gọi tắt của bản concerto violin 《Lương Sơn Bá và Chúc Anh Đài》.'
        ),
        s(
          '这是一部根据中国古代民间故事写成的乐曲，乐曲十分优美动听，它描绘了青年男女梁山伯和祝英台动人的爱情故事。',
          'Zhè shì yī bù gēnjù Zhōngguó gǔdài mínjiān gùshi xiěchéng de yuèqǔ, yuèqǔ shífēn yōuměi dòngtīng, tā miáohuì le qīngnián nánnǚ Liáng Shānbó hé Zhù Yīngtái dòngrén de àiqíng gùshi.',
          'Đây là một bản nhạc được viết dựa trên truyện dân gian cổ đại Trung Quốc, giai điệu rất đẹp và cảm động, nó miêu tả câu chuyện tình cảm động của đôi nam nữ trẻ Lương Sơn Bá và Chúc Anh Đài.'
        ),
      ],
      [
        s(
          '梁山伯和祝英台是同学。',
          'Liáng Shānbó hé Zhù Yīngtái shì tóngxué.',
          'Lương Sơn Bá và Chúc Anh Đài là bạn học.'
        ),
        s(
          '中国古时候，女孩子是不能去学校读书的，所以英台只好女扮男装去上学。',
          'Zhōngguó gǔ shíhou, nǚháizi shì bù néng qù xuéxiào dúshū de, suǒyǐ Yīngtái zhǐhǎo nǚ bàn nán zhuāng qù shàngxué.',
          'Thời cổ Trung Quốc, con gái không được đến trường học, nên Anh Đài đành giả trai đi học.'
        ),
        s(
          '她与山伯一起学习了三年，两个人感情特别好，英台很喜欢山伯。',
          'Tā yǔ Shānbó yīqǐ xuéxí le sān nián, liǎng gè rén gǎnqíng tèbié hǎo, Yīngtái hěn xǐhuan Shānbó.',
          'Nàng học cùng Sơn Bá ba năm, hai người tình cảm đặc biệt tốt, Anh Đài rất thích Sơn Bá.'
        ),
        s(
          '可是山伯并不知道英台是女的。',
          'Kěshì Shānbó bìng bù zhīdào Yīngtái shì nǚ de.',
          'Nhưng Sơn Bá hoàn toàn không biết Anh Đài là nữ.'
        ),
        s(
          '回家之前，英台告诉山伯，她有一个妹妹，可以嫁给他。',
          'Huíjiā zhīqián, Yīngtái gàosu Shānbó, tā yǒu yī gè mèimei, kěyǐ jià gěi tā.',
          'Trước khi về nhà, Anh Đài nói với Sơn Bá rằng nàng có một người em gái, có thể gả cho chàng.'
        ),
        s(
          '分别时两人依依不舍。',
          'Fēnbié shí liǎng rén yīyī-bùshě.',
          'Lúc chia tay hai người lưu luyến không rời.'
        ),
        s(
          '回到家，英台的父母要她嫁给别人，英台不同意，可是又没有办法。',
          'Huí dào jiā, Yīngtái de fùmǔ yào tā jià gěi biérén, Yīngtái bù tóngyì, kěshì yòu méiyǒu bànfǎ.',
          'Về đến nhà, cha mẹ Anh Đài muốn nàng gả cho người khác, Anh Đài không đồng ý, nhưng cũng không còn cách nào.'
        ),
        s(
          '过了一段时间，山伯去英台家求婚，他听说英台要嫁给别人了，这才知道英台原来是个女的。',
          'Guò le yī duàn shíjiān, Shānbó qù Yīngtái jiā qiúhūn, tā tīngshuō Yīngtái yào jià gěi biérén le, zhè cái zhīdào Yīngtái yuánlái shì gè nǚ de.',
          'Một thời gian sau, Sơn Bá đến nhà Anh Đài cầu hôn, chàng nghe nói Anh Đài sắp gả cho người khác, lúc đó mới biết Anh Đài thì ra là nữ.'
        ),
        s(
          '山伯家里很穷，英台的父母不同意英台嫁给山伯。',
          'Shānbó jiālǐ hěn qióng, Yīngtái de fùmǔ bù tóngyì Yīngtái jià gěi Shānbó.',
          'Nhà Sơn Bá rất nghèo, cha mẹ Anh Đài không đồng ý cho Anh Đài gả cho Sơn Bá.'
        ),
        s(
          '山伯非常思念英台，不久就病死了。',
          'Shānbó fēicháng sīniàn Yīngtái, bùjiǔ jiù bìngsǐ le.',
          'Sơn Bá vô cùng nhớ thương Anh Đài, không lâu sau thì bệnh mà chết.'
        ),
        s(
          '英台在出嫁的路上，路过山伯的坟墓。',
          'Yīngtái zài chūjià de lù shàng, lùguò Shānbó de fénmù.',
          'Trên đường xuất giá, Anh Đài đi ngang qua mộ Sơn Bá.'
        ),
        s(
          '她来到墓前，伤心地大哭。',
          'Tā láidào mù qián, shāngxīn de dà kū.',
          'Nàng đến trước mộ, đau lòng khóc lớn.'
        ),
        s(
          '这时，刮起了大风，响起了雷声，下起了大雨。',
          'Zhè shí, guā qǐ le dà fēng, xiǎng qǐ le léishēng, xià qǐ le dà yǔ.',
          'Lúc này, gió lớn nổi lên, sấm vang lên, mưa to đổ xuống.'
        ),
        s(
          '突然一声响，坟墓开了，英台跳了进去，坟墓马上又合上了。',
          'Tūrán yī shēng xiǎng, fénmù kāi le, Yīngtái tiào le jìnqù, fénmù mǎshàng yòu hé shàng le.',
          'Đột nhiên một tiếng nổ, mộ mở ra, Anh Đài nhảy vào, ngôi mộ lập tức đóng lại.'
        ),
        s(
          '风停了，雨也不下了，花开了，一对蝴蝶从坟墓中飞了出来。',
          'Fēng tíng le, yǔ yě bú xià le, huā kāi le, yī duì húdié cóng fénmù zhōng fēi le chūlái.',
          'Gió ngừng, mưa cũng tạnh, hoa nở, một đôi bướm từ trong mộ bay ra.'
        ),
        s(
          '从此以后，人们常常能看到一对对蝴蝶在那儿飞来飞去。',
          'Cóng cǐ yǐhòu, rénmen chángcháng néng kàndào yī duì duì húdié zài nàr fēi lái fēi qù.',
          'Từ đó về sau, người ta thường thấy từng đôi bướm bay lượn qua lại ở đó.'
        ),
        s(
          '人们都说，这些蝴蝶就是梁山伯和祝英台变的。',
          'Rénmen dōu shuō, zhèxiē húdié jiùshì Liáng Shānbó hé Zhù Yīngtái biàn de.',
          'Mọi người đều nói, những con bướm này chính là do Lương Sơn Bá và Chúc Anh Đài hóa thành.'
        ),
      ],
      [
        s(
          '梁山伯和祝英台的爱情故事很美，《梁祝》这首小提琴协奏曲也很动听。',
          'Liáng Shānbó hé Zhù Yīngtái de àiqíng gùshi hěn měi, 《Liáng Zhù》 zhè shǒu xiǎotíqín xiézòuqǔ yě hěn dòngtīng.',
          'Câu chuyện tình của Lương Sơn Bá và Chúc Anh Đài rất đẹp, bản concerto violin 《Lương Chúc》 này cũng rất êm tai.'
        ),
      ],
    ],
  },
];

export default function Lesson10() {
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
