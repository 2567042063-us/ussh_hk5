"use client";

import { useState } from "react";

import TranslationQuiz from "@shared/components/quizdich/TranslationQuiz";

const translationLesson: Lesson = {
  id: "gthnq4-dich-thu",
  title: "Luyện dịch Việt → Trung (37 câu)",
  items: [
    {
      vietnamese: "1. Ước mơ của tôi cuối cùng đã thực hiện được.",
      zh: "我的梦想终于实现了。",
      pinyin: "Wǒ de mèngxiǎng zhōngyú shíxiàn le.",
    },
    {
      vietnamese: "2. Không ngờ tôi lại không nhớ ra được tên anh ấy.",
      zh: "没想到我竟然想不起他的名字了。",
      pinyin: "Méi xiǎngdào wǒ jìngrán xiǎngbuqǐ tā de míngzi le.",
    },
    {
      vietnamese: "3. Anh ấy nhảy xuống nước cứu đứa bé lên.",
      zh: "他跳下水把孩子救了上来。",
      pinyin: "Tā tiào xià shuǐ bǎ háizi jiùle shànglái.",
    },
    {
      vietnamese: "4. Uống hết số thuốc này có lẽ bạn sẽ khỏi bệnh.",
      zh: "吃完这些药，也许你的病就会好了。",
      pinyin: "Chīwán zhèxiē yào, yěxǔ nǐ de bìng jiù huì hǎo le.",
    },
    {
      vietnamese:
        "5. Anh ấy không uống thuốc suốt cả tuần nay rồi, bệnh tình của anh ấy ngày càng nghiêm trọng.",
      zh: "他整整一个星期没吃药了，病情越来越严重。",
      pinyin:
        "Tā zhěngzhěng yí ge xīngqī méi chī yào le, bìngqíng yuèláiyuè yánzhòng.",
    },
    {
      vietnamese:
        "6. Nghe mọi người nói anh ấy đã về nước, thực ra anh vẫn còn ở Trung Quốc.",
      zh: "听大家说他已经回国了，其实他还在中国呢。",
      pinyin:
        "Tīng dàjiā shuō tā yǐjīng huíguó le, qíshí tā hái zài Zhōngguó ne.",
    },
    {
      vietnamese:
        "7. Thầy giáo tỏ ra rất vui trước thành tích học tập của cô ấy.",
      zh: "老师对她的学习成绩感到非常高兴。",
      pinyin: "Lǎoshī duì tā de xuéxí chéngjì gǎndào fēicháng gāoxìng.",
    },
    {
      vietnamese:
        "8. Hôm qua tôi nghe nói Mary bị bệnh, hôm nay quả nhiên cô ấy không đi học.",
      zh: "昨天我听说玛丽生病了，今天她果然没来上课。",
      pinyin:
        "Zuótiān wǒ tīngshuō Mǎlì shēngbìng le, jīntiān tā guǒrán méi lái shàngkè.",
    },
    {
      vietnamese:
        "9. Được như thế đương nhiên là tốt quá, nhưng không biết anh ấy có làm được không.",
      zh: "要是能那样当然太好了，不过不知道他能不能做到。",
      pinyin:
        "Yàoshi néng nàyàng dāngrán tài hǎo le, búguò bù zhīdào tā néng bu néng zuòdào.",
    },
    {
      vietnamese:
        "10. Họ không biết tiếng Trung, tôi đành phải làm phiên dịch cho họ.",
      zh: "他们不懂汉语，我只好给他们当翻译。",
      pinyin: "Tāmen bù dǒng Hànyǔ, wǒ zhǐhǎo gěi tāmen dāng fānyì.",
    },
    {
      vietnamese: "11. Tôi quên rút chìa khoá trên xe đạp ở dưới lầu.",
      zh: "我忘了把楼下自行车上的钥匙拔下来了。",
      pinyin: "Wǒ wàngle bǎ lóuxià zìxíngchē shàng de yàoshi bá xiàlái le.",
    },
    {
      vietnamese:
        "12. Trong phòng có treo lồng đèn màu đỏ, trên tường có treo chữ hỷ rất lớn màu đỏ.",
      zh: "房间里挂着红灯笼，墙上挂着一个很大的红“喜”字。",
      pinyin:
        "Fángjiān lǐ guàzhe hóng dēnglong, qiáng shàng guàzhe yí ge hěn dà de hóng “xǐ” zì.",
    },
    {
      vietnamese:
        "13. Lớp trưởng yêu cầu chúng tôi mang theo món ăn mình tự tay làm đến buổi tiệc tối.",
      zh: "班长要求我们带着自己亲手做的菜去参加晚会。",
      pinyin:
        "Bānzhǎng yāoqiú wǒmen dàizhe zìjǐ qīnshǒu zuò de cài qù cānjiā wǎnhuì.",
    },
    {
      vietnamese:
        "14. Tôi nhìn thấy cô ấy liền hỏi đường đến thư viện đi làm sao?",
      zh: "我看见她，就问她去图书馆怎么走。",
      pinyin: "Wǒ kànjiàn tā, jiù wèn tā qù túshūguǎn zěnme zǒu.",
    },
    {
      vietnamese:
        "15. Đừng tưởng còn trẻ muốn làm gì thì làm, mỗi quyết định hôm nay sẽ ảnh hưởng đến cuộc sống của bạn trong tương lai.",
      zh: "别以为年轻就可以想干什么就干什么，今天的每一个决定都会影响你未来的生活。",
      pinyin:
        "Bié yǐwéi niánqīng jiù kěyǐ xiǎng gàn shénme jiù gàn shénme, jīntiān de měi yí ge juédìng dōu huì yǐngxiǎng nǐ wèilái de shēnghuó.",
    },
    {
      vietnamese:
        "16. Tôi cảm thấy kinh kịch hát rất hay, động tác võ thuật cũng rất đặc sắc.",
      zh: "我觉得京剧唱得很好听，武术动作也很精彩。",
      pinyin:
        "Wǒ juéde Jīngjù chàng de hěn hǎotīng, wǔshù dòngzuò yě hěn jīngcǎi.",
    },
    {
      vietnamese:
        "17. Hành lý còn để ở sảnh lễ tân dưới lầu, tôi đã quên mang lên rồi.",
      zh: "行李还放在楼下前台大厅呢，我忘了拿上来了。",
      pinyin:
        "Xíngli hái fàng zài lóuxià qiántái dàtīng ne, wǒ wàngle ná shànglái le.",
    },
    {
      vietnamese:
        "18. Tôi trông thấy phía trước có một người đi qua, bèn bước qua hỏi cô ấy đến trạm xe lửa đi như thế nào.",
      zh: "我看见前面有个人经过，便走过去问她去火车站怎么走。",
      pinyin:
        "Wǒ kànjiàn qiánmiàn yǒu ge rén jīngguò, biàn zǒu guòqù wèn tā qù huǒchēzhàn zěnme zǒu.",
    },
    {
      vietnamese:
        "19. Trên bàn bày rất nhiều sách và tạp chí, còn có một tấm bản đồ thế giới dán trên tường nữa.",
      zh: "桌子上摆着很多书和杂志，墙上还贴着一张世界地图。",
      pinyin:
        "Zhuōzi shàng bǎizhe hěn duō shū hé zázhì, qiáng shàng hái tiēzhe yì zhāng shìjiè dìtú.",
    },
    {
      vietnamese:
        "20. Lớp trưởng yêu cầu các bạn mang theo món quà tự tay mình làm đến buổi tiệc Giáng sinh.",
      zh: "班长要求大家带着自己亲手做的礼物去参加圣诞晚会。",
      pinyin:
        "Bānzhǎng yāoqiú dàjiā dàizhe zìjǐ qīnshǒu zuò de lǐwù qù cānjiā Shèngdàn wǎnhuì.",
    },
    {
      vietnamese:
        "21. Tôi thấy quyển sách này viết rất đặc sắc, thiết kế bìa sách cũng rất đẹp.",
      zh: "我觉得这本书写得很精彩，封面设计也很漂亮。",
      pinyin:
        "Wǒ juéde zhè běn shū xiě de hěn jīngcǎi, fēngmiàn shèjì yě hěn piàoliang.",
    },
    {
      vietnamese:
        "22. Các nhà giáo dục học kiến nghị rằng, cha mẹ nên cho trẻ từ 3 đến 6 tuổi làm quen với tiền bạc, nhận thức được tác dụng của tiền bạc, dạy cho trẻ từ 6-10 tuổi về cách quản lý tiền bạc của chính mình, và tầm quan trọng của việc tiết kiệm tiền.",
      zh: "教育学家建议，父母应该让三到六岁的孩子接触钱，认识钱的作用；教六到十岁的孩子如何管理自己的钱，以及节约用钱的重要性。",
      pinyin:
        "Jiàoyùxuéjiā jiànyì, fùmǔ yīnggāi ràng sān dào liù suì de háizi jiēchù qián, rènshi qián de zuòyòng; jiāo liù dào shí suì de háizi rúhé guǎnlǐ zìjǐ de qián, yǐjí jiéyuē yòng qián de zhòngyàoxìng.",
    },
    {
      vietnamese:
        "23. Muốn học tốt tiếng Hoa, toàn dựa vào việc chịu khó ghi nhớ và luyện tập nhiều lần, không còn cách nào khác.",
      zh: "要想学好汉语，全靠刻苦记忆和反复练习，没有别的办法。",
      pinyin:
        "Yào xiǎng xuéhǎo Hànyǔ, quán kào kèkǔ jìyì hé fǎnfù liànxí, méiyǒu biéde bànfǎ.",
    },
    {
      vietnamese:
        "24. Cậu ấy thực sự không nỡ rời khỏi công việc mà cậu ấy yêu thích này.",
      zh: "他实在舍不得离开这份自己喜欢的工作。",
      pinyin: "Tā shízài shěbude líkāi zhè fèn zìjǐ xǐhuan de gōngzuò.",
    },
    {
      vietnamese: "25. Cô ấy từ nhỏ đã nhận được sự giáo dục rất tốt.",
      zh: "她从小就受到过很好的教育。",
      pinyin: "Tā cóngxiǎo jiù shòudàoguo hěn hǎo de jiàoyù.",
    },
    {
      vietnamese:
        "26. Cô ấy không nỡ làm cho mọi người mất hứng, càng không nỡ làm cho bạn cô ấy xấu mặt.",
      zh: "她不忍心让大家扫兴，更不忍心让她的朋友丢面子。",
      pinyin:
        "Tā bù rěnxīn ràng dàjiā sǎoxìng, gèng bù rěnxīn ràng tā de péngyou diū miànzi.",
    },
    {
      vietnamese:
        "27. Em ấy trước giờ là một học sinh ngoan và chăm chỉ học hành.",
      zh: "他一向是个听话又努力学习的好学生。",
      pinyin: "Tā yíxiàng shì ge tīnghuà yòu nǔlì xuéxí de hǎo xuésheng.",
    },
    {
      vietnamese:
        "28. May mà tôi mang theo dù, nếu không nhất định sẽ bị “ướt như chuột lột”.",
      zh: "幸亏我带了伞，要不然一定会被淋成“落汤鸡”。",
      pinyin:
        "Xìngkuī wǒ dàile sǎn, yàobùrán yídìng huì bèi lín chéng “luòtāngjī”.",
    },
    {
      vietnamese:
        "29. Tôi vốn dĩ cũng không phải quý tộc gì, hà tất phải giả vờ làm ra vẻ quý tộc chứ?",
      zh: "我本来也不是什么贵族，何必装出一副贵族的样子呢？",
      pinyin:
        "Wǒ běnlái yě bú shì shénme guìzú, hébì zhuāngchū yí fù guìzú de yàngzi ne?",
    },
    {
      vietnamese:
        "30. Tôi là muốn để em tha hồ phản đối lý luận của tôi dưới sự ủng hộ của tôi.",
      zh: "我就是要让你在我的支持下，尽情地反对我的理论。",
      pinyin:
        "Wǒ jiùshì yào ràng nǐ zài wǒ de zhīchí xià, jìnqíng de fǎnduì wǒ de lǐlùn.",
    },
    {
      vietnamese:
        "31. May mà tôi mang theo dù, nếu không chắc chắn sẽ bị ướt như “chuột lột”.",
      zh: "幸亏我带着伞呢，不然肯定会淋成“落汤鸡”的。",
      pinyin:
        "Xìngkuī wǒ dàizhe sǎn ne, bùrán kěndìng huì lín chéng “luòtāngjī” de.",
    },
    {
      vietnamese: "32. Thôi rồi, hai xe tông vào nhau rồi.",
      zh: "糟糕，两辆车撞在一起了。",
      pinyin: "Zāogāo, liǎng liàng chē zhuàng zài yìqǐ le.",
    },
    {
      vietnamese:
        "33. Con người đối với vai diễn mà mình đã diễn quen rồi, nếu như có một ngày đột nhiên xảy ra sự thay đổi, thường thì hoặc ít hoặc nhiều không thích ứng.",
      zh: "人对自己演惯了的角色，如果有一天突然发生变化，往往会多少有些不适应。",
      pinyin:
        "Rén duì zìjǐ yǎn guàn le de juésè, rúguǒ yǒu yì tiān tūrán fāshēng biànhuà, wǎngwǎng huì duōshǎo yǒuxiē bú shìyìng.",
    },
    {
      vietnamese:
        "34. Thà nhân lúc còn chưa muộn tự mình tìm đường lui, còn hơn bị thành trò cười.",
      zh: "与其沦为笑柄，不如趁着还不晚自己找条退路。",
      pinyin:
        "Yǔqí lúnwéi xiàobǐng, bùrú chènzhe hái bù wǎn zìjǐ zhǎo tiáo tuìlù.",
    },
    {
      vietnamese:
        "35. Bạn phải nỗ lực học tập, nếu không thì không tốt nghiệp được.",
      zh: "你必须努力学习，否则就毕不了业。",
      pinyin: "Nǐ bìxū nǔlì xuéxí, fǒuzé jiù bìbuliǎo yè.",
    },
    {
      vietnamese:
        "36. Tôi thích sự chân thành và thẳng thắn của em, cũng thích tinh thần can đảm của em. Tôi muốn em làm nghiên cứu sinh của tôi, như vậy dưới sự ủng hộ của tôi, em tha hồ phản đối lý luận của tôi.",
      zh: "我喜欢你的真诚和坦率，也喜欢你的勇气。我想让你做我的研究生，这样在我的支持下，你就可以尽情地反对我的理论了。",
      pinyin:
        "Wǒ xǐhuan nǐ de zhēnchéng hé tǎnshuài, yě xǐhuan nǐ de yǒngqì. Wǒ xiǎng ràng nǐ zuò wǒ de yánjiūshēng, zhèyàng zài wǒ de zhīchí xià, nǐ jiù kěyǐ jìnqíng de fǎnduì wǒ de lǐlùn le.",
    },
    {
      vietnamese:
        "37. “Thế thì về phương diện khoa học, làm trái với suy nghĩ tán thành lý luận mà bản thân cho rằng là sai lầm, như thế rất khó. Nếu như bạn lừa dối trong tình yêu, người bị lừa dối chỉ có một người, nhưng lừa dối trong khoa học, chỉ vì tiền mà không giữ vững quan điểm chính xác, người bị hại sẽ là hàng ngàn hàng vạn người bệnh. Tôi nghĩ rằng nếu như tôi làm như vậy, cả đời tôi sẽ bị lương tâm cắn rứt.”",
      zh: "“那么在科学方面，违背自己的想法去赞成自己认为是错误的理论，那样很难。如果你在爱情上欺骗，受骗的只有一个人；但在科学上欺骗，只为了钱而不坚持正确的观点，受害的将是成千上万的病人。我想如果我这样做，一辈子都会受到良心的谴责。”",
      pinyin:
        "“Nàme zài kēxué fāngmiàn, wéibèi zìjǐ de xiǎngfǎ qù zànchéng zìjǐ rènwéi shì cuòwù de lǐlùn, nàyàng hěn nán. Rúguǒ nǐ zài àiqíng shàng qīpiàn, shòupiàn de zhǐ yǒu yí ge rén; dàn zài kēxué shàng qīpiàn, zhǐ wèile qián ér bù jiānchí zhèngquè de guāndiǎn, shòuhài de jiāng shì chéngqiān-shàngwàn de bìngrén. Wǒ xiǎng rúguǒ wǒ zhèyàng zuò, yíbèizi dōu huì shòudào liángxīn de qiǎnzé.”",
    },
  ],
};

type TabKey = "quiz" | "answer";
const TABS: { key: TabKey; label: string }[] = [
  {
    key: "quiz",
    label: "Quiz Dịch Việt → Trung",
  },
  {
    key: "answer",
    label: "Đáp án",
  },
];

export default function InterrogativeTranslation() {
  const [tab, setTab] = useState<TabKey>("quiz");
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const allOpen =
    translationLesson.items.length > 0 &&
    translationLesson.items.every((_, idx) => openIndices[idx]);

  const toggleAll = () => {
    const nextState = !allOpen;
    const updated: Record<number, boolean> = {};
    translationLesson.items.forEach((_, idx) => {
      updated[idx] = nextState;
    });
    setOpenIndices(updated);
  };

  const toggleOne = (index: number) => {
    setOpenIndices((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="mx-auto min-h-screen bg-white px-4 py-8 font-sans text-stone-900">
      <p className="mb-5 text-sm text-stone-500">Luyện dịch</p>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-1 rounded-sm bg-stone-200/80 p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`cursor-pointer rounded-sm px-3 py-3 text-sm font-medium transition sm:text-base ${
              tab === t.key
                ? "bg-white text-stone-900 shadow"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "quiz" && <TranslationQuiz lesson={translationLesson} />}

      {tab === "answer" && (
        <div className="mt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-stone-500">
              Tổng cộng {translationLesson.items.length} câu — Nhấn vào từng câu
              để xem đáp án tiếng Trung &amp; Pinyin
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="cursor-pointer rounded-sm border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
            >
              {allOpen ? "Ẩn ≖⩊≖" : "Hiện ≖⩊≖"}
            </button>
          </div>

          <ul className="space-y-2.5">
            {translationLesson.items.map((item, idx) => {
              const isOpen = Boolean(openIndices[idx]);
              return (
                <li
                  key={idx}
                  className="rounded-sm border border-stone-200 bg-white transition-colors hover:border-stone-300"
                >
                  <button
                    type="button"
                    onClick={() => toggleOne(idx)}
                    className="flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="text-sm leading-relaxed text-stone-800 sm:text-base">
                      {item.vietnamese}
                    </span>
                    <span className="mt-0.5 shrink-0 text-xs font-medium text-stone-400">
                      {isOpen ? "Ẩn" : "Xem đáp án"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-stone-100 bg-stone-50/70 px-4 py-3">
                      <p className="ztai__zh text-lg leading-relaxed text-stone-900 sm:text-2xl">
                        {item.zh}
                      </p>
                      <p className="mt-1 text-sm text-sky-700">{item.pinyin}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
