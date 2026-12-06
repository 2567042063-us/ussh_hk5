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

const LESSON_TITLE_VI = "Lesson 6 · Bài 6";

/* 汉语阅读教程（第3版）第二册 – 第六课 */
const PASSAGES: Passage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "张华的爱好",
    titleVi: "Sở thích của Trương Hoa",
    paragraphs: [
      [
        s(
          "张华爱好音乐，会弹钢琴，会弹吉他。",
          "Zhāng Huá àihào yīnyuè, huì tán gāngqín, huì tán jítā.",
          "Trương Hoa yêu thích âm nhạc, biết chơi piano, biết chơi guitar.",
        ),
        s(
          "他还是一个歌迷，喜欢听歌，也喜欢唱歌。",
          "Tā hái shì yī gè gēmí, xǐhuan tīng gē, yě xǐhuan chàng gē.",
          "Anh còn là một người mê ca nhạc, thích nghe hát, cũng thích hát.",
        ),
      ],
      [
        s(
          "他喜欢西方的古典音乐，贝多芬、莫扎特、肖邦等音乐家的名曲CD他家里都有。",
          "Tā xǐhuan xīfāng de gǔdiǎn yīnyuè, Bèiduōfēn, Mòzhātè, Xiāobāng děng yīnyuèjiā de míngqǔ CD tā jiālǐ dōu yǒu.",
          "Anh thích âm nhạc cổ điển phương Tây, đĩa CD các bản nhạc nổi tiếng của các nhạc sĩ như Beethoven, Mozart, Chopin nhà anh đều có.",
        ),
        s(
          "他也很喜欢中国的民族音乐，《春江花月夜》《二泉映月》等他都非常喜欢。",
          "Tā yě hěn xǐhuan Zhōngguó de mínzú yīnyuè, 《Chūnjiāng Huā Yuè Yè》《Èrquán Yìng Yuè》 děng tā dōu fēicháng xǐhuan.",
          "Anh cũng rất thích âm nhạc dân tộc Trung Quốc, như 《Xuân giang hoa nguyệt dạ》, 《Nhị tuyền ánh nguyệt》 anh đều rất thích.",
        ),
        s(
          "他说音乐是没有国界的，东方人能听懂西方的音乐，西方人也同样能听懂东方的音乐。",
          "Tā shuō yīnyuè shì méiyǒu guójiè de, dōngfāngrén néng tīngdǒng xīfāng de yīnyuè, xīfāngrén yě tóngyàng néng tīngdǒng dōngfāng de yīnyuè.",
          "Anh nói âm nhạc không có biên giới quốc gia, người phương Đông nghe hiểu được nhạc phương Tây, người phương Tây cũng nghe hiểu được nhạc phương Đông.",
        ),
      ],
      [
        s(
          "他喜欢唱民歌，也喜欢唱流行歌曲。",
          "Tā xǐhuan chàng míngē, yě xǐhuan chàng liúxíng gēqǔ.",
          "Anh thích hát dân ca, cũng thích hát nhạc pop.",
        ),
        s(
          "他周末经常跟一些朋友去唱歌。",
          "Tā zhōumò jīngcháng gēn yīxiē péngyou qù chànggē.",
          "Cuối tuần anh thường cùng một số bạn đi hát.",
        ),
        s(
          "他唱得还真不错。",
          "Tā chàng de hái zhēn búcuò.",
          "Anh hát thật sự khá hay.",
        ),
        s(
          "朋友们也都说他唱得很好，一点儿不比歌星们差，有机会参加个比赛，一定能得奖。",
          "Péngyoumen yě dōu shuō tā chàng de hěn hǎo, yīdiǎnr bù bǐ gēxīngmen chà, yǒu jīhuì cānjiā gè bǐsài, yīdìng néng dé jiǎng.",
          "Bạn bè cũng đều nói anh hát rất hay, không thua kém ca sĩ chút nào, có cơ hội tham gia cuộc thi nhất định sẽ đoạt giải.",
        ),
        s(
          "张华说：“我喜欢听音乐，喜欢唱歌。我觉得音乐和歌曲可以增进人与人之间的感情交流，可以加深相互间的了解，在这一点上，它比任何语言的力量都强大。”",
          "Zhāng Huá shuō: “Wǒ xǐhuan tīng yīnyuè, xǐhuan chànggē. Wǒ juéde yīnyuè hé gēqǔ kěyǐ zēngjìn rén yǔ rén zhījiān de gǎnqíng jiāoliú, kěyǐ jiāshēn xiānghù jiān de liǎojiě, zài zhè yī diǎn shàng, tā bǐ rènhé yǔyán de lìliang dōu qiángdà.”",
          "Trương Hoa nói: “Tôi thích nghe nhạc, thích hát. Tôi thấy âm nhạc và ca khúc có thể tăng cường giao lưu tình cảm giữa người với người, làm sâu sắc thêm sự hiểu biết lẫn nhau, về điểm này, nó mạnh hơn sức mạnh của bất kỳ ngôn ngữ nào.”",
        ),
        s(
          "（接着，张华引用了歌曲《爱的奉献》中的歌词，此处从略。）",
          "(Jiēzhe, Zhāng Huá yǐnyòng le gēqǔ 《Ài de Fèngxiàn》 zhōng de gēcí, cǐchù cónglüè.)",
          "(Sau đó Trương Hoa trích lời bài hát 《Cống hiến của tình yêu》; vì là lời bài hát có bản quyền nên bỏ qua ở đây.)",
        ),
      ],
    ],
  },
];

export default function Lesson06() {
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
