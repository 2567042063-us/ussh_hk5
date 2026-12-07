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

const LESSON_TITLE_VI = 'Lesson 11 · Bài 11';

/* 汉语阅读教程（第3版）第二册 – 第十一课 */
const PASSAGES: Passage[] = [
  {
    id: 'ketext',
    kind: '课文',
    title: '我的课余生活',
    titleVi: 'Đời sống ngoài giờ học của tôi',
    paragraphs: [
      [
        s(
          '从星期一到星期五，我们每天上午都有四节课。',
          'Cóng xīngqīyī dào xīngqīwǔ, wǒmen měitiān shàngwǔ dōu yǒu sì jié kè.',
          'Từ thứ Hai đến thứ Sáu, mỗi buổi sáng chúng tôi đều có bốn tiết học.'
        ),
        s(
          '星期二和星期四下午也有课。',
          'Xīngqī’èr hé xīngqīsì xiàwǔ yě yǒu kè.',
          'Chiều thứ Ba và thứ Năm cũng có tiết.'
        ),
        s(
          '我们的学习比较紧张。',
          'Wǒmen de xuéxí bǐjiào jǐnzhāng.',
          'Việc học của chúng tôi khá căng thẳng.'
        ),
      ],
      [
        s(
          '除了上课，我还参加了其他一些活动，比如书法班、太极拳班。',
          'Chúle shàngkè, wǒ hái cānjiā le qítā yīxiē huódòng, bǐrú shūfǎ bān, tàijíquán bān.',
          'Ngoài giờ học, tôi còn tham gia một số hoạt động khác, ví dụ lớp thư pháp, lớp thái cực quyền.'
        ),
        s(
          '我喜欢书法，每天我都要练习一个小时。',
          'Wǒ xǐhuan shūfǎ, měitiān wǒ dōu yào liànxí yī gè xiǎoshí.',
          'Tôi thích thư pháp, mỗi ngày tôi đều luyện một tiếng.'
        ),
        s(
          '我的书法作品参加了学校组织的留学生书法展。',
          'Wǒ de shūfǎ zuòpǐn cānjiā le xuéxiào zǔzhī de liúxuéshēng shūfǎ zhǎn.',
          'Tác phẩm thư pháp của tôi đã tham gia triển lãm thư pháp lưu học sinh do trường tổ chức.'
        ),
        s(
          '我也喜欢打太极拳，这是一种很好的健身运动。',
          'Wǒ yě xǐhuan dǎ tàijíquán, zhè shì yī zhǒng hěn hǎo de jiànshēn yùndòng.',
          'Tôi cũng thích tập thái cực quyền, đây là một môn vận động rèn luyện sức khỏe rất tốt.'
        ),
        s(
          '每星期一和星期四下午五点，我去学校的太极拳辅导班学习。',
          'Měi xīngqīyī hé xīngqīsì xiàwǔ wǔ diǎn, wǒ qù xuéxiào de tàijíquán fǔdǎobān xuéxí.',
          'Mỗi thứ Hai và thứ Năm lúc năm giờ chiều, tôi đến lớp phụ đạo thái cực quyền của trường để học.'
        ),
        s(
          '我打得还不太好，还需要多多练习。',
          'Wǒ dǎ de hái bú tài hǎo, hái xūyào duōduō liànxí.',
          'Tôi tập còn chưa giỏi lắm, còn cần luyện tập nhiều hơn.'
        ),
      ],
      [
        s(
          '我还喜欢看书，特别是介绍中国历史和中国社会的书。',
          'Wǒ hái xǐhuan kànshū, tèbié shì jièshào Zhōngguó lìshǐ hé Zhōngguó shèhuì de shū.',
          'Tôi còn thích đọc sách, đặc biệt là sách giới thiệu lịch sử và xã hội Trung Quốc.'
        ),
        s(
          '下午没课的时候，我常常去学校的图书馆借书，看书。',
          'Xiàwǔ méi kè de shíhou, wǒ chángcháng qù xuéxiào de túshūguǎn jiè shū, kàn shū.',
          'Buổi chiều không có tiết, tôi thường đến thư viện trường mượn sách, đọc sách.'
        ),
        s(
          '我也买了不少介绍中国历史和中国社会的书。',
          'Wǒ yě mǎi le bù shǎo jièshào Zhōngguó lìshǐ hé Zhōngguó shèhuì de shū.',
          'Tôi cũng mua không ít sách giới thiệu lịch sử và xã hội Trung Quốc.'
        ),
        s(
          '到了周末，我还会出去走走，我想更多地了解中国当今社会各方面的情况。',
          'Dào le zhōumò, wǒ hái huì chūqù zǒuzou, wǒ xiǎng gèng duō de liǎojiě Zhōngguó dāngjīn shèhuì gè fāngmiàn de qíngkuàng.',
          'Đến cuối tuần, tôi còn ra ngoài đi dạo, tôi muốn tìm hiểu nhiều hơn tình hình các mặt của xã hội Trung Quốc ngày nay.'
        ),
      ],
      [
        s(
          '假期的时候，我常和朋友去中国各地旅行。',
          'Jiàqī de shíhou, wǒ cháng hé péngyou qù Zhōngguó gèdì lǚxíng.',
          'Vào kỳ nghỉ, tôi thường cùng bạn đi du lịch khắp nơi ở Trung Quốc.'
        ),
        s(
          '我参观过不少名胜古迹，也到过一些有名的城市。',
          'Wǒ cānguān guo bù shǎo míngshèng gǔjì, yě dào guo yīxiē yǒumíng de chéngshì.',
          'Tôi đã tham quan không ít danh lam thắng cảnh, di tích cổ, cũng đã đến một số thành phố nổi tiếng.'
        ),
        s(
          '旅行使我看到了很多美丽的山川，了解了中国各地的民俗文化，也使我亲身感受到了中国的发展变化。',
          'Lǚxíng shǐ wǒ kàndào le hěn duō měilì de shānchuān, liǎojiě le Zhōngguó gèdì de mínsú wénhuà, yě shǐ wǒ qīnshēn gǎnshòu dào le Zhōngguó de fāzhǎn biànhuà.',
          'Du lịch giúp tôi thấy nhiều núi sông tươi đẹp, hiểu được văn hóa phong tục các nơi ở Trung Quốc, cũng giúp tôi tự mình cảm nhận sự phát triển và thay đổi của Trung Quốc.'
        ),
      ],
      [
        s(
          '我觉得我的课余生活很丰富。',
          'Wǒ juéde wǒ de kèyú shēnghuó hěn fēngfù.',
          'Tôi thấy đời sống ngoài giờ học của mình rất phong phú.'
        ),
      ],
    ],
  },
  {
    id: 'yuedu',
    kind: '阅读短文',
    title: '汉语的声调',
    titleVi: 'Thanh điệu của tiếng Hán',
    paragraphs: [
      [
        s(
          '汉语是有声调的语言。',
          'Hànyǔ shì yǒu shēngdiào de yǔyán.',
          'Tiếng Hán là ngôn ngữ có thanh điệu.'
        ),
        s(
          '现代汉语的声调有一声、二声、三声、四声和轻声。',
          'Xiàndài Hànyǔ de shēngdiào yǒu yī shēng, èr shēng, sān shēng, sì shēng hé qīngshēng.',
          'Thanh điệu của tiếng Hán hiện đại có thanh một, thanh hai, thanh ba, thanh bốn và thanh nhẹ.'
        ),
        s(
          '汉语的声调有区别意义的作用，妈（mā）、麻（má）、马（mǎ）、骂（mà）、吗（ma），五个字声调不同，意义也完全不同。',
          'Hànyǔ de shēngdiào yǒu qūbié yìyì de zuòyòng, mā (mā), má (má), mǎ (mǎ), mà (mà), ma (ma), wǔ gè zì shēngdiào bù tóng, yìyì yě wánquán bù tóng.',
          'Thanh điệu tiếng Hán có tác dụng phân biệt nghĩa: 妈 (mā), 麻 (má), 马 (mǎ), 骂 (mà), 吗 (ma), năm chữ này thanh điệu khác nhau, nghĩa cũng hoàn toàn khác nhau.'
        ),
      ],
      [
        s(
          '声调表现在音高的变化上。',
          'Shēngdiào biǎoxiàn zài yīngāo de biànhuà shàng.',
          'Thanh điệu thể hiện ở sự thay đổi cao độ của âm.'
        ),
        s(
          '如果用1、2、3、4、5表示声音的高低，汉语的一声是一个高平调，也就是55；四声是由最高降到最低，也就是51；二声是个中升调，由音高居中的3升至最高的5，也就是35；三声是先降后升，在音高的变化上是214。',
          'Rúguǒ yòng yī, èr, sān, sì, wǔ biǎoshì shēngyīn de gāodī, Hànyǔ de yī shēng shì yī gè gāo píng diào, yě jiùshì wǔ wǔ; sì shēng shì yóu zuì gāo jiàng dào zuì dī, yě jiùshì wǔ yī; èr shēng shì gè zhōng shēng diào, yóu yīngāo jūzhōng de sān shēng zhì zuì gāo de wǔ, yě jiùshì sān wǔ; sān shēng shì xiān jiàng hòu shēng, zài yīngāo de biànhuà shàng shì èr yī sì.',
          'Nếu dùng 1, 2, 3, 4, 5 để biểu thị độ cao thấp của âm, thanh một của tiếng Hán là thanh bằng cao, tức 55; thanh bốn là từ cao nhất giảm xuống thấp nhất, tức 51; thanh hai là thanh lên trung bình, từ cao độ giữa là 3 lên đến cao nhất là 5, tức 35; thanh ba là xuống trước rồi lên, về mặt biến đổi cao độ là 214.'
        ),
      ],
      [
        s(
          '声调中的音高是相对的，男士和女士、成年人和儿童，发一声时音高会有一些不同。',
          'Shēngdiào zhōng de yīngāo shì xiāngduì de, nánshì hé nǚshì, chéngniánrén hé értóng, fā yī shēng shí yīngāo huì yǒu yīxiē bù tóng.',
          'Cao độ trong thanh điệu mang tính tương đối, nam và nữ, người lớn và trẻ em, khi phát thanh một thì cao độ sẽ hơi khác nhau.'
        ),
        s(
          '声调的高低升降变化是滑动的，不是跳跃式的。',
          'Shēngdiào de gāodī shēngjiàng biànhuà shì huádòng de, bú shì tiàoyuè shì de.',
          'Sự lên xuống cao thấp của thanh điệu là trượt liên tục, không phải nhảy cách quãng.'
        ),
        s(
          '汉语中每一个字都有声调。',
          'Hànyǔ zhōng měi yī gè zì dōu yǒu shēngdiào.',
          'Trong tiếng Hán mỗi chữ đều có thanh điệu.'
        ),
      ],
      [
        s(
          '现代汉语中“一（yī）”“不（bù）”后接其他词语或在句子中会发生变调。',
          'Xiàndài Hànyǔ zhōng “yī (yī)” “bù (bù)” hòu jiē qítā cíyǔ huò zài jùzi zhōng huì fāshēng biàndiào.',
          'Trong tiếng Hán hiện đại, “一 (yī)”, “不 (bù)” khi đứng trước từ ngữ khác hoặc trong câu sẽ xảy ra biến điệu.'
        ),
        s(
          '此外，现代汉语中的三声音节在语流中也会发生变调。',
          'Cǐwài, xiàndài Hànyǔ zhōng de sān shēng yīnjié zài yǔliú zhōng yě huì fāshēng biàndiào.',
          'Ngoài ra, âm tiết thanh ba trong tiếng Hán hiện đại khi nói liền cũng sẽ biến điệu.'
        ),
      ],
    ],
  },
];

export default function Lesson11() {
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
