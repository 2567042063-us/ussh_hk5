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

const LESSON_TITLE_VI = "Lesson 1 · Bài 1";

/* 汉语阅读教程（第3版）第二册 – 第一课 */
const PASSAGES: Passage[] = [
  {
    id: "huihua",
    kind: "会话",
    title: "打电话",
    titleVi: "Gọi điện thoại",
    paragraphs: [
      [
        s(
          "（张丽正在打电话。）",
          "(Zhāng Lì zhèngzài dǎ diànhuà.)",
          "(Trương Lệ đang gọi điện thoại.)",
        ),
        s(
          "张丽：喂，你好！是玛丽吗？",
          "Zhāng Lì: Wèi, nǐ hǎo! Shì Mǎlì ma?",
          "Trương Lệ: A lô, chào bạn! Có phải Mary không?",
        ),
        s(
          "安娜：不是，我是安娜。",
          "Ānnà: Bú shì, wǒ shì Ānnà.",
          "Anna: Không phải, mình là Anna.",
        ),
        s(
          "张丽：对不起！安娜，玛丽在吗？",
          "Zhāng Lì: Duìbuqǐ! Ānnà, Mǎlì zài ma?",
          "Trương Lệ: Xin lỗi! Anna, Mary có ở đó không?",
        ),
        s(
          "安娜：她不在，出去了。你打她的手机吧。",
          "Ānnà: Tā bú zài, chūqù le. Nǐ dǎ tā de shǒujī ba.",
          "Anna: Cô ấy không có ở đây, ra ngoài rồi. Bạn gọi vào điện thoại di động của cô ấy đi.",
        ),
        s(
          "张丽：我刚才打了，她关机了。",
          "Zhāng Lì: Wǒ gāngcái dǎ le, tā guānjī le.",
          "Trương Lệ: Vừa nãy mình gọi rồi, cô ấy tắt máy.",
        ),
        s(
          "安娜：可能是她的手机没电了。有什么事？我可以转告她。",
          "Ānnà: Kěnéng shì tā de shǒujī méi diàn le. Yǒu shénme shì? Wǒ kěyǐ zhuǎngào tā.",
          "Anna: Có thể điện thoại của cô ấy hết pin. Có việc gì không? Mình có thể nhắn lại cho cô ấy.",
        ),
        s(
          "张丽：谢谢你，我一会儿再打吧。再见！",
          "Zhāng Lì: Xièxie nǐ, wǒ yīhuìr zài dǎ ba. Zàijiàn!",
          "Trương Lệ: Cảm ơn bạn, lát nữa mình gọi lại. Tạm biệt!",
        ),
        s("安娜：再见！", "Ānnà: Zàijiàn!", "Anna: Tạm biệt!"),
      ],
    ],
  },
  {
    id: "duanwen",
    kind: "短文",
    title: "去见朋友",
    titleVi: "Đi gặp bạn",
    paragraphs: [
      [
        s(
          "今天下午我要去见一个朋友，他是我中学时的同学。",
          "Jīntiān xiàwǔ wǒ yào qù jiàn yī gè péngyou, tā shì wǒ zhōngxué shí de tóngxué.",
          "Chiều nay tôi sẽ đi gặp một người bạn, cậu ấy là bạn học hồi cấp hai của tôi.",
        ),
        s(
          "上星期我们踢了一场足球，结果我们赢了，他们输了。",
          "Shàng xīngqī wǒmen tī le yī chǎng zúqiú, jiéguǒ wǒmen yíng le, tāmen shū le.",
          "Tuần trước chúng tôi đá một trận bóng, kết quả chúng tôi thắng, họ thua.",
        ),
      ],
      [
        s(
          "我这个朋友去年8月来北京，现在在北京大学学习。",
          "Wǒ zhège péngyou qùnián bā yuè lái Běijīng, xiànzài zài Běijīng Dàxué xuéxí.",
          "Người bạn này của tôi tháng 8 năm ngoái đến Bắc Kinh, hiện đang học ở Đại học Bắc Kinh.",
        ),
        s(
          "他对中国历史很感兴趣，准备明年读北大中国历史专业。",
          "Tā duì Zhōngguó lìshǐ hěn gǎn xìngqù, zhǔnbèi míngnián dú Běidà Zhōngguó lìshǐ zhuānyè.",
          "Cậu ấy rất hứng thú với lịch sử Trung Quốc, dự định năm sau học chuyên ngành lịch sử Trung Quốc ở Bắc Đại.",
        ),
      ],
      [
        s(
          "我喜欢学习经济，对中国经济特别有兴趣，我打算明年报考北大的经济学专业。",
          "Wǒ xǐhuan xuéxí jīngjì, duì Zhōngguó jīngjì tèbié yǒu xìngqù, wǒ dǎsuàn míngnián bàokǎo Běidà de jīngjìxué zhuānyè.",
          "Tôi thích học kinh tế, đặc biệt hứng thú với kinh tế Trung Quốc, tôi định năm sau thi vào chuyên ngành kinh tế học của Bắc Đại.",
        ),
      ],
      [
        s(
          "我想向他了解一些北大的情况，做好准备，争取明年当他的同学。",
          "Wǒ xiǎng xiàng tā liǎojiě yīxiē Běidà de qíngkuàng, zuò hǎo zhǔnbèi, zhēngqǔ míngnián dāng tā de tóngxué.",
          "Tôi muốn tìm hiểu từ cậu ấy một số tình hình của Bắc Đại, chuẩn bị tốt, cố gắng năm sau trở thành bạn học của cậu ấy.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "朋友要来北京",
    titleVi: "Bạn sắp đến Bắc Kinh",
    paragraphs: [
      [
        s(
          "今天中午，我刚回到宿舍，就接到一个电话。",
          "Jīntiān zhōngwǔ, wǒ gāng huí dào sùshè, jiù jiē dào yī gè diànhuà.",
          "Trưa nay, tôi vừa về đến ký túc xá thì nhận được một cuộc điện thoại.",
        ),
        s(
          "电话是一个朋友从上海打来的，她说要来北京旅行。",
          "Diànhuà shì yī gè péngyou cóng Shànghǎi dǎ lái de, tā shuō yào lái Běijīng lǚxíng.",
          "Cuộc điện thoại là của một người bạn gọi từ Thượng Hải, cô ấy nói sẽ đến Bắc Kinh du lịch.",
        ),
        s(
          "她坐火车来，星期六早上到北京，让我去车站接她。",
          "Tā zuò huǒchē lái, xīngqīliù zǎoshang dào Běijīng, ràng wǒ qù chēzhàn jiē tā.",
          "Cô ấy đi tàu hỏa đến, sáng thứ Bảy tới Bắc Kinh, bảo tôi ra ga đón cô ấy.",
        ),
        s(
          "我星期六、星期天没课，可以陪她在北京好好儿玩儿玩儿。",
          "Wǒ xīngqīliù, xīngqītiān méi kè, kěyǐ péi tā zài Běijīng hǎohāor wánr wánr.",
          "Thứ Bảy, Chủ nhật tôi không có tiết, có thể cùng cô ấy chơi thật vui ở Bắc Kinh.",
        ),
      ],
      [
        s(
          "朋友在电话里说，她这次来北京想看看北京的名胜古迹，还想了解一些北京的风土人情。",
          "Péngyou zài diànhuà lǐ shuō, tā zhè cì lái Běijīng xiǎng kànkan Běijīng de míngshèng gǔjì, hái xiǎng liǎojiě yīxiē Běijīng de fēngtǔ rénqíng.",
          "Bạn nói trong điện thoại rằng lần này cô ấy đến Bắc Kinh muốn xem danh lam thắng cảnh, di tích cổ của Bắc Kinh, còn muốn tìm hiểu phong thổ nhân tình Bắc Kinh.",
        ),
        s(
          "我打算陪她去颐和园、故宫，还要去长城。",
          "Wǒ dǎsuàn péi tā qù Yíhéyuán, Gùgōng, hái yào qù Chángchéng.",
          "Tôi định cùng cô ấy đi Di Hòa Viên, Cố Cung, còn đi cả Vạn Lý Trường Thành.",
        ),
        s(
          "再带她去老舍茶馆儿坐坐，逛逛北京的胡同、四合院。",
          "Zài dài tā qù Lǎoshě Cháguǎnr zuòzuo, guàngguang Běijīng de hútòng, sìhéyuàn.",
          "Lại đưa cô ấy đến quán trà Lão Xá ngồi chơi, dạo quanh các ngõ hẻm (hồ đồng), tứ hợp viện của Bắc Kinh.",
        ),
        s(
          "她对京剧很感兴趣，有时间我们再去看场京剧。",
          "Tā duì jīngjù hěn gǎn xìngqù, yǒu shíjiān wǒmen zài qù kàn chǎng jīngjù.",
          "Cô ấy rất hứng thú với kinh kịch, có thời gian chúng tôi lại đi xem một buổi kinh kịch.",
        ),
        s(
          "北京还有很多好吃的东西，当然也要让她尝尝了。",
          "Běijīng hái yǒu hěn duō hǎochī de dōngxi, dāngrán yě yào ràng tā chángchang le.",
          "Bắc Kinh còn có rất nhiều món ngon, đương nhiên cũng phải để cô ấy nếm thử.",
        ),
      ],
    ],
  },
];

export default function Lesson01() {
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
