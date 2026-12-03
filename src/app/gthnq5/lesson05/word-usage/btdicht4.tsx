import React, { useState } from "react";
import Link from "next/link";

interface ExerciseItem {
  id: string;
  question: string;
  answer: string;
  pinyin: string;
  explanation: string;
}

interface ExerciseSection {
  title: string;
  items: ExerciseItem[];
}

const EXERCISE_DATA: ExerciseSection[] = [
  {
    title: "其实 / 罢了",
    items: [
      {
        id: "bt1-1",
        question:
          "1. Thật tình tôi không hề muốn chuyện này xảy ra, nhưng việc gì đến cũng đã đến rồi, bây giờ nói gì cũng đã muộn.",
        answer:
          "其实我并不希望这件事发生，但该来的都来了，现在说什么都来不及了。",
        pinyin:
          "Qíshí wǒ bìng bù xīwàng zhè jiàn shì fāshēng, dàn gāi lái de dōu lái le, xiànzài shuō shénme dōu láibují le.",
        explanation:
          "并不 + động từ: nhấn mạnh phủ định (không hề); 该来的都来了: việc gì đến cũng đã đến; 来不及: không kịp, muộn rồi.",
      },
      {
        id: "bt1-2",
        question:
          "2. Chúng tôi là bạn tốt nhiều năm rồi, ai cũng nghĩ chúng tôi rất hợp tính nhau, nhưng kỳ thực chúng tôi có rất nhiều quan điểm khác biệt, cũng từng nảy sinh hiểu lầm và cãi vã với nhau.",
        answer:
          "我们是多年的好友，谁都认为我们情投意合，其实我们之间也存在着许多不同的观点，也曾经发生过误会和争吵。",
        pinyin:
          "Wǒmen shì duōnián de hǎoyǒu, shéi dōu rènwéi wǒmen qíngtóuyìhé, qíshí wǒmen zhījiān yě cúnzàizhe xǔduō bùtóng de guāndiǎn, yě céngjīng fāshēngguò wùhuì hé zhēngchǎo.",
        explanation:
          "情投意合: tâm đầu ý hợp, hợp tính nhau; 存在着 + tân ngữ: tồn tại điều gì đó; 曾经 + động từ + 过: đã từng làm gì.",
      },
      {
        id: "bt1-3",
        question:
          "3. Học sinh luôn nghĩ rằng làm như thế giáo viên không hề hay biết, nhưng thật ra các giáo viên chỉ là mắt nhắm mắt mở cho qua mà thôi.",
        answer:
          "学生都以为这样做老师就一无所知，其实老师们只是睁一只眼，闭一只眼而已。",
        pinyin:
          "Xuéshēng dōu yǐwéi zhèyàng zuò lǎoshī jiù yīwúsuǒzhī, qíshí lǎoshīmen zhǐshì zhēng yī zhī yǎn, bì yī zhī yǎn éryǐ.",
        explanation:
          "以为: tưởng rằng (trái với thực tế); 一无所知: không hề hay biết; 睁一只眼，闭一只眼: mắt nhắm mắt mở; 只是...而已: chỉ là... mà thôi.",
      },
      {
        id: "bt1-4",
        question:
          "4. Cô ấy ngoài miệng nói không để bụng, nhưng thật ra thì vẫn luôn suy nghĩ về việc đó, cứ như thế mà khiến tâm trạng suy sụp.",
        answer:
          "她嘴上说不放在心上 / 不在意，其实还是一直想起那件事来，就这样使她心情低落。",
        pinyin:
          "Tā zuǐshàng shuō bù fàng zài xīnshàng / bù zàiyì, qíshí háishì yīzhí xiǎngqǐ nà jiàn shì lái, jiù zhèyàng shǐ tā xīnqíng dīluò.",
        explanation:
          "嘴上说: ngoài miệng nói; 放在心上: để trong lòng, để bụng; 使 + tân ngữ + tính từ (心情低落): khiến ai đó rơi vào trạng thái gì.",
      },
    ],
  },
  {
    title: "再说",
    items: [
      {
        id: "bt2-1",
        question:
          "1. Họ yêu nhau đã lâu, hơn nữa hai bên gia đình đều ủng hộ nên sắp tới họ sẽ tính đến chuyện cưới hỏi.",
        answer:
          "他们恋爱已久，再说又得到了双方家庭的支持，所以他们在准备谈婚论嫁。",
        pinyin:
          "Tāmen liàn'ài yǐ jiǔ, zàishuō yòu dédào le shuāngfāng jiātíng de zhīchí, suǒyǐ tāmen zài zhǔnbèi tánhūnlùnjià.",
        explanation:
          "再说: hơn nữa, vả lại (bổ sung nguyên nhân); 得到...的支持: nhận được sự ủng hộ của...; 谈婚论嫁: bàn chuyện cưới xin.",
      },
      {
        id: "bt2-2",
        question:
          "2. Cô ấy kiếm ra tiền, hơn nữa gia đình lại rất giàu có, nên cô ấy thường xuyên làm từ thiện mà không cần đắn đo gì.",
        answer:
          "她很会赚钱 / 她能赚钱，再说她的家庭条件很富有，所以她经常毫无顾虑地参加慈善活动。",
        pinyin:
          "Tā hěn huì zhuànqián / Tā néng zhuànqián, zàishuō tā de jiātíng tiáojiàn hěn fùyǒu, suǒyǐ tā jīngcháng háowú gùlǜ de cānjiā císhàn huódòng.",
        explanation:
          "毫无顾虑 + 地 + động từ: không chút đắn đo, lo ngại; 参加慈善活动: tham gia hoạt động từ thiện.",
      },
      {
        id: "bt2-3",
        question:
          "3. Chúng tôi vốn rất hợp nhau, nay còn là đồng nghiệp, nên tôi chọn anh ấy là cộng sự với mình trong nhiệm vụ lần này.",
        answer:
          "我们很合得来 / 情投意合，再说现在又是同事，所以这次任务，我选择他当做自己的搭档。",
        pinyin:
          "Wǒmen hěn hédelái / qíngtóuyìhé, zàishuō xiànzài yòu shì tóngshì, suǒyǐ zhè cì rènwu, wǒ xuǎnzé tā dàngzuò zìjǐ de dādàng.",
        explanation:
          "合得来: hợp tính nhau; 选择 + A + 当做 + B: chọn A làm B; 搭档: cộng sự, bạn đồng hành.",
      },
      {
        id: "bt2-4",
        question:
          "4. Mẹ tôi vốn không được khỏe, dạo này thời tiết lại khắc nghiệt, nên rất dễ cảm lạnh.",
        answer: "我母亲身体本来就不好，再说最近天气恶劣，所以容易着凉。",
        pinyin:
          "Wǒ mǔqīn shēntǐ běnlái jiù bù hǎo, zàishuō zuìjìn tiānqì èliè, suǒyǐ róngyì zháoliáng.",
        explanation:
          "本来就...: vốn dĩ đã...; 天气恶劣: thời tiết khắc nghiệt; 着凉: nhiễm lạnh, cảm lạnh.",
      },
    ],
  },
  {
    title: "至于",
    items: [
      {
        id: "bt3-1",
        question:
          "1. Anh ấy ngày nào chẳng bận quay cuồng, còn bận việc gì thì anh ấy không nói.",
        answer:
          "他哪天不忙呀？/ 天天都忙得不可开交 / 忙得团团转，至于忙什么事，他就不说了。",
        pinyin:
          "Tā nǎ tiān bù máng ya? / Tiāntiān dōu máng de bùkě kāijiāo / máng de tuántuánzhuàn, zhìyú máng shénme shì, tā jiù bù shuō le.",
        explanation:
          "哪天不... (câu hỏi tu từ): ngày nào mà chẳng...; 忙得不可开交 / 忙得团团转: bận quay cuồng; 至于: còn về (chuyển sang đề cập khía cạnh khác).",
      },
      {
        id: "bt3-2",
        question:
          "2. Họ nói đã có kết quả cuối cùng, về việc kết quả này có lợi cho chúng ta hay không thì chưa dám khẳng định.",
        answer:
          "他们说已经有最后的结果了，至于此结果是否利于我们 / 有没有利于我们还不一定 / 还不好说。",
        pinyin:
          "Tāmen shuō yǐjīng yǒu zuìhòu de jiéguǒ le, zhìyú cǐ jiéguǒ shìfǒu lìyú wǒmen / yǒu méiyǒu lìyú wǒmen hái bù yīdìng / hái bù hǎoshuō.",
        explanation:
          "至于 + cụm chủ vị: về việc...; 是否 / 有没有: có hay không; 利于: có lợi cho; 不一定 / 不好说: chưa chắc, khó nói trước.",
      },
      {
        id: "bt3-3",
        question:
          "3. Kế hoạch thực hiện dự án đã trình lên cấp trên, còn khi nào được cấp tiền để thực hiện thì chúng tôi chưa rõ.",
        answer:
          "项目计划方案已向上级上报，至于什么时候 / 何时提供经费还不清楚。",
        pinyin:
          "Xiàngmù jìhuà fāng'àn yǐ xiàng shàngjí shàngbào, zhìyú shénme shíhou / héshí tígōng jīngfèi hái bù qīngchu.",
        explanation:
          "向上级上报: trình báo lên cấp trên; 何时 (= 什么时候): khi nào; 提供经费: cấp kinh phí.",
      },
      {
        id: "bt3-4",
        question:
          "4. Tôi đã dành dụm được một số tiền để mua nhà, chỉ là sẽ mua một căn nhà như thế nào thì tôi chưa quyết định.",
        answer:
          "买房的钱我攒够了 / 我攒够了一笔买房子的钱，至于买什么样的房子还没决定 / 做出决定。",
        pinyin:
          "Mǎifáng de qián wǒ zǎn gòu le / Wǒ zǎn gòu le yī bǐ mǎi fángzi de qián, zhìyú mǎi shénme yàng de fángzi hái méi juédìng / zuòchū juédìng.",
        explanation:
          "攒够: tích góp đủ; 一笔钱: một khoản tiền; 做出决定: đưa ra quyết định.",
      },
    ],
  },
];

export default function TranslationExercises() {
  // Mặc định mở sẵn đáp án giống mẫu; đổi thành {} nếu muốn mặc định ẩn hết
  const [visibleAnswers, setVisibleAnswers] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      EXERCISE_DATA.forEach((section) => {
        section.items.forEach((item) => {
          initial[item.id] = true;
        });
      });
      return initial;
    },
  );

  const toggleAnswer = (id: string) => {
    setVisibleAnswers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="mx-auto p-4">
      {EXERCISE_DATA.map((section, idx) => (
        <div key={idx} className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-sky-800">
            {idx + 1}. {section.title}
          </h2>

          {section.items.map((item) => {
            const isOpen = !visibleAnswers[item.id];
            return (
              <div
                key={item.id}
                className="mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50"
              >
                <div className="text-stone-800">{item.question}</div>
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => toggleAnswer(item.id)}
                    className="ml-auto mt-2 text-sm text-sky-700 hover:underline"
                  >
                    {isOpen ? "Ẩn đáp án" : "Xem đáp án"}
                  </button>
                </div>
                {isOpen && (
                  <div className="mt-1">
                    <div className="ztai__zh text-2xl text-stone-800">
                      {item.answer}
                    </div>
                    <div className="text-sm text-stone-500">{item.pinyin}</div>
                    <div className="mt-2 rounded-lg bg-sky-50 p-2 text-sm text-sky-800">
                      {item.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}

      <Link
        href="https://drive.google.com/file/d/1ogN02QdObecxaQovpN1_g2s2woqCBJaE/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        Đối chiếu với file đáp án gốc PDF
      </Link>
    </div>
  );
}
