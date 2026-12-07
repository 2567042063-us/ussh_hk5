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

const LESSON_TITLE_VI = 'Lesson 12 · Bài 12';

/* 汉语阅读教程（第3版）第二册 – 第十二课 */
const PASSAGES: Passage[] = [
  {
    id: 'ketext',
    kind: '课文',
    title: '听讲座',
    titleVi: 'Nghe giảng',
    paragraphs: [
      [
        s(
          '上周王华教授给我们做了一个讲座，是讲汉语学习的。',
          'Shàng zhōu Wáng Huá jiàoshòu gěi wǒmen zuò le yī gè jiǎngzuò, shì jiǎng Hànyǔ xuéxí de.',
          'Tuần trước giáo sư Vương Hoa giảng cho chúng tôi một buổi giảng, nói về việc học tiếng Hán.'
        ),
        s(
          '王教授教了20多年汉语了。',
          'Wáng jiàoshòu jiāo le èrshí duō nián Hànyǔ le.',
          'Giáo sư Vương đã dạy tiếng Hán hơn 20 năm.'
        ),
      ],
      [
        s(
          '王教授说，学习汉语，没有一些人说的那么难，也不像有人说的那么容易。',
          'Wáng jiàoshòu shuō, xuéxí Hànyǔ, méiyǒu yīxiē rén shuō de nàme nán, yě bú xiàng yǒu rén shuō de nàme róngyì.',
          'Giáo sư Vương nói, học tiếng Hán không khó như một số người nói, cũng không dễ như có người nói.'
        ),
        s(
          '不过，想学好汉语，一定要努力。',
          'Búguò, xiǎng xuéhǎo Hànyǔ, yīdìng yào nǔlì.',
          'Có điều, muốn học tốt tiếng Hán, nhất định phải nỗ lực.'
        ),
        s(
          '对大部分留学生来说，汉字难写，难认，难记，需要用比较多的时间。',
          'Duì dà bùfen liúxuéshēng lái shuō, Hànzì nán xiě, nán rèn, nán jì, xūyào yòng bǐjiào duō de shíjiān.',
          'Với phần lớn lưu học sinh, chữ Hán khó viết, khó nhận, khó nhớ, cần dùng khá nhiều thời gian.'
        ),
        s(
          '很多留学生认为，那么多汉字怎么能记住呢？',
          'Hěn duō liúxuéshēng rènwéi, nàme duō Hànzì zěnme néng jìzhù ne?',
          'Nhiều lưu học sinh cho rằng, nhiều chữ Hán như vậy làm sao nhớ nổi?'
        ),
        s(
          '其实，常用汉字只有2500多个，一般人掌握这2500多个汉字就够了。',
          'Qíshí, chángyòng Hànzì zhǐyǒu liǎngqiān wǔbǎi duō gè, yībān rén zhǎngwò zhè liǎngqiān wǔbǎi duō gè Hànzì jiù gòu le.',
          'Thật ra, chữ Hán thường dùng chỉ có hơn 2500 chữ, người bình thường nắm được hơn 2500 chữ này là đủ.'
        ),
        s(
          '汉语的词是由一个个汉字组成的。',
          'Hànyǔ de cí shì yóu yī gè gè Hànzì zǔchéng de.',
          'Từ trong tiếng Hán được tạo thành từ từng chữ Hán một.'
        ),
        s(
          '知道了每一个字的意思，那么由它们组成的词的意思也就很容易理解了。',
          'Zhīdào le měi yī gè zì de yìsi, nàme yóu tāmen zǔchéng de cí de yìsi yě jiù hěn róngyì lǐjiě le.',
          'Biết nghĩa của từng chữ, thì nghĩa của từ do chúng ghép thành cũng rất dễ hiểu.'
        ),
        s(
          '但是，这还不够。',
          'Dànshì, zhè hái bú gòu.',
          'Nhưng như vậy vẫn chưa đủ.'
        ),
        s(
          '汉语的词汇很丰富，有些词不能只从字面上去理解，还需要了解中国的历史、文化和社会习俗，等等。',
          'Hànyǔ de cíhuì hěn fēngfù, yǒuxiē cí bù néng zhǐ cóng zìmiàn shàng qù lǐjiě, hái xūyào liǎojiě Zhōngguó de lìshǐ, wénhuà hé shèhuì xísú, děngděng.',
          'Vốn từ tiếng Hán rất phong phú, có một số từ không thể chỉ hiểu theo mặt chữ, còn cần hiểu lịch sử, văn hóa và phong tục xã hội của Trung Quốc, vân vân.'
        ),
        s(
          '比如，“马”“虎”这两个字大家都认识，但是在“你太马虎了”中，“马虎”的意思却不是“马”和“虎”，而是“不认真”。',
          'Bǐrú, “mǎ” “hǔ” zhè liǎng gè zì dàjiā dōu rènshi, dànshì zài “nǐ tài mǎhu le” zhōng, “mǎhu” de yìsi què bú shì “mǎ” hé “hǔ”, ér shì “bú rènzhēn”.',
          'Ví dụ, hai chữ “马” (ngựa), “虎” (hổ) ai cũng biết, nhưng trong câu “你太马虎了”, nghĩa của “马虎” lại không phải “ngựa” và “hổ”, mà là “không nghiêm túc, cẩu thả”.'
        ),
      ],
      [
        s(
          '王教授说，学习语言，特别是外语，会有不少困难。',
          'Wáng jiàoshòu shuō, xuéxí yǔyán, tèbié shì wàiyǔ, huì yǒu bù shǎo kùnnan.',
          'Giáo sư Vương nói, học ngôn ngữ, đặc biệt là ngoại ngữ, sẽ có không ít khó khăn.'
        ),
        s(
          '困难是暂时的，只要多听，多说，多看，多写，一定能学好。',
          'Kùnnan shì zànshí de, zhǐyào duō tīng, duō shuō, duō kàn, duō xiě, yīdìng néng xuéhǎo.',
          'Khó khăn chỉ là tạm thời, chỉ cần nghe nhiều, nói nhiều, đọc nhiều, viết nhiều, nhất định sẽ học tốt.'
        ),
        s(
          '王教授还说，我们在中国学习汉语，语言环境很好，我们应该好好儿利用这个环境。',
          'Wáng jiàoshòu hái shuō, wǒmen zài Zhōngguó xuéxí Hànyǔ, yǔyán huánjìng hěn hǎo, wǒmen yīnggāi hǎohāor lìyòng zhège huánjìng.',
          'Giáo sư Vương còn nói, chúng ta học tiếng Hán ở Trung Quốc, môi trường ngôn ngữ rất tốt, chúng ta nên tận dụng tốt môi trường này.'
        ),
      ],
      [
        s(
          '我觉得王教授讲得很好。',
          'Wǒ juéde Wáng jiàoshòu jiǎng de hěn hǎo.',
          'Tôi thấy giáo sư Vương giảng rất hay.'
        ),
        s(
          '我要好好儿利用这一年的学习时间，多学一些汉字，多掌握一些词汇，多说汉语，争取一年以后汉语水平能有比较大的提高。',
          'Wǒ yào hǎohāor lìyòng zhè yī nián de xuéxí shíjiān, duō xué yīxiē Hànzì, duō zhǎngwò yīxiē cíhuì, duō shuō Hànyǔ, zhēngqǔ yī nián yǐhòu Hànyǔ shuǐpíng néng yǒu bǐjiào dà de tígāo.',
          'Tôi sẽ tận dụng tốt một năm học này, học thêm nhiều chữ Hán, nắm thêm nhiều từ vựng, nói nhiều tiếng Hán, cố gắng một năm sau trình độ tiếng Hán có thể tiến bộ khá lớn.'
        ),
      ],
    ],
  },
  {
    id: 'yuedu',
    kind: '阅读短文',
    title: '汉字的笔画',
    titleVi: 'Các nét của chữ Hán',
    paragraphs: [
      [
        s(
          '汉字的基本笔画有点、横、竖、撇、捺。',
          'Hànzì de jīběn bǐhuà yǒu diǎn, héng, shù, piě, nà.',
          'Các nét cơ bản của chữ Hán có chấm, ngang, sổ, phẩy, mác.'
        ),
        s(
          '从汉字最初的结构看，这些笔画大多数是一些形象有趣的表示意义的符号。',
          'Cóng Hànzì zuìchū de jiégòu kàn, zhèxiē bǐhuà dàduōshù shì yīxiē xíngxiàng yǒuqù de biǎoshì yìyì de fúhào.',
          'Xét từ cấu trúc ban đầu của chữ Hán, phần lớn các nét này là những ký hiệu hình tượng thú vị dùng để biểu thị ý nghĩa.'
        ),
      ],
      [
        s(
          '（1）点（、）',
          '(1) Diǎn (、)',
          '(1) Nét chấm (、)'
        ),
        s(
          '“鸟”字中的一点表示鸟的眼睛；“立”字上的一点表示人的头；“冷”“凉”“冻”等字的两点表示冰；“羊”字上的两点表示羊角；“江”“海”等字的三点表示水；“燕”字底下的四点表示鸟的尾巴；“热”“煮”等字底下的四点表示火。',
          '“Niǎo” zì zhōng de yī diǎn biǎoshì niǎo de yǎnjing; “lì” zì shàng de yī diǎn biǎoshì rén de tóu; “lěng” “liáng” “dòng” děng zì de liǎng diǎn biǎoshì bīng; “yáng” zì shàng de liǎng diǎn biǎoshì yángjiǎo; “jiāng” “hǎi” děng zì de sān diǎn biǎoshì shuǐ; “yàn” zì dǐxia de sì diǎn biǎoshì niǎo de wěiba; “rè” “zhǔ” děng zì dǐxia de sì diǎn biǎoshì huǒ.',
          'Chấm trong chữ “鸟” biểu thị mắt con chim; chấm trên chữ “立” biểu thị cái đầu người; hai chấm trong các chữ “冷”, “凉”, “冻” biểu thị băng; hai chấm trên chữ “羊” biểu thị sừng dê; ba chấm trong các chữ “江”, “海” biểu thị nước; bốn chấm dưới chữ “燕” biểu thị đuôi chim; bốn chấm dưới các chữ “热”, “煮” biểu thị lửa.'
        ),
        s(
          '（2）横（一）',
          '(2) Héng (一)',
          '(2) Nét ngang (一)'
        ),
        s(
          '“旦”字下的一横表示地面，太阳离开地面刚升起的时候就是“旦”；“雨”字上的一横表示天，水滴从天降下，这就是“雨”；“元”字最上面的一横表示人的头，人体头为首，“第一、开始”就是“元”；“册”字中的一横表示绳子，竹简写上字再用绳子穿起来就是“册”，这就是古代的书。',
          '“Dàn” zì xià de yī héng biǎoshì dìmiàn, tàiyáng líkāi dìmiàn gāng shēngqǐ de shíhou jiùshì “dàn”; “yǔ” zì shàng de yī héng biǎoshì tiān, shuǐdī cóng tiān jiàngxià, zhè jiùshì “yǔ”; “yuán” zì zuì shàngmiàn de yī héng biǎoshì rén de tóu, réntǐ tóu wéi shǒu, “dì yī, kāishǐ” jiùshì “yuán”; “cè” zì zhōng de yī héng biǎoshì shéngzi, zhújiǎn xiě shàng zì zài yòng shéngzi chuān qǐlái jiùshì “cè”, zhè jiùshì gǔdài de shū.',
          'Nét ngang dưới chữ “旦” biểu thị mặt đất, lúc mặt trời vừa rời khỏi mặt đất mọc lên chính là “旦”; nét ngang trên chữ “雨” biểu thị bầu trời, giọt nước từ trời rơi xuống chính là “雨”; nét ngang trên cùng của chữ “元” biểu thị đầu người, cơ thể người lấy đầu làm đầu tiên, “thứ nhất, bắt đầu” chính là “元”; nét ngang trong chữ “册” biểu thị sợi dây, viết chữ lên thẻ tre rồi dùng dây xâu lại chính là “册”, đó là sách thời cổ.'
        ),
        s(
          '（3）竖（丨）',
          '(3) Shù (丨)',
          '(3) Nét sổ (丨)'
        ),
        s(
          '“木”字中的一竖表示树干；“网”字两边的两竖表示网两端的木棒。',
          '“Mù” zì zhōng de yī shù biǎoshì shùgàn; “wǎng” zì liǎngbiān de liǎng shù biǎoshì wǎng liǎng duān de mùbàng.',
          'Nét sổ trong chữ “木” biểu thị thân cây; hai nét sổ hai bên chữ “网” biểu thị hai cây gậy gỗ ở hai đầu tấm lưới.'
        ),
        s(
          '（4）撇（丿）',
          '(4) Piě (丿)',
          '(4) Nét phẩy (丿)'
        ),
        s(
          '“右”中的一撇表示右手臂；“须”字左边的三撇表示胡须；“彪”字右边的三撇表示老虎的花纹。',
          '“Yòu” zhōng de yī piě biǎoshì yòu shǒubì; “xū” zì zuǒbian de sān piě biǎoshì húxū; “biāo” zì yòubian de sān piě biǎoshì lǎohǔ de huāwén.',
          'Nét phẩy trong chữ “右” biểu thị cánh tay phải; ba nét phẩy bên trái chữ “须” biểu thị râu; ba nét phẩy bên phải chữ “彪” biểu thị vằn của con hổ.'
        ),
        s(
          '（5）捺（乀）',
          '(5) Nà (乀)',
          '(5) Nét mác (乀)'
        ),
        s(
          '“又”字的一捺表示手臂；“人”字的一捺表示人的躯干。',
          '“Yòu” zì de yī nà biǎoshì shǒubì; “rén” zì de yī nà biǎoshì rén de qūgàn.',
          'Nét mác trong chữ “又” biểu thị cánh tay; nét mác trong chữ “人” biểu thị thân mình con người.'
        ),
      ],
      [
        s(
          '了解这些笔画所表示的意义，对理解汉字的意义、掌握汉字会有一些帮助。',
          'Liǎojiě zhèxiē bǐhuà suǒ biǎoshì de yìyì, duì lǐjiě Hànzì de yìyì, zhǎngwò Hànzì huì yǒu yīxiē bāngzhù.',
          'Hiểu ý nghĩa mà các nét này biểu thị sẽ có chút giúp ích cho việc hiểu nghĩa và nắm vững chữ Hán.'
        ),
      ],
    ],
  },
];

export default function Lesson12() {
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
