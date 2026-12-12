"use client";

import { useState } from "react";

// ===== Kiểu dữ liệu =====
type Opt = { zh: string; py: string };
type Q = {
  q: string; // "{}" = chỗ trống
  a: string[]; // đáp án từng chỗ trống
  choices?: Opt[];
  alt?: string[][];
  pair?: boolean;
  starts?: string; // chấp nhận mọi câu trả lời bắt đầu bằng chuỗi này
  has?: string; // câu trả lời phải chứa các từ này ("a|b" = chứa cả a và b)
  py: string;
  vi: string;
  note: string;
  warn?: string;
};
type Tab = {
  id: string;
  label: string;
  sub: string;
  options?: Opt[];
  items: Q[];
};
// type Multi = {
//   q: string;
//   a: string[];
//   alt?: string[][];
//   word?: string;
//   py: string;
//   vi: string;
//   note: string;
//   warn?: string;
// };
type FixCfg = {
  empty?: boolean; // ô nhập bắt đầu trống (thay vì có sẵn câu đề)
  lenient?: boolean; // bỏ qua chủ ngữ đầu câu và 了/吧 cuối câu khi chấm
  neutral?: boolean; // khung đề màu trung tính (không phải câu sai)
  wrongLabel?: string;
  mineLabel?: string;
  placeholder?: string;
};
type Para = {
  sents: { k: string; t: string }[];
  a: string;
  full: string;
  py: string;
  vi: string;
  note: string;
};
type Fix = {
  wrong: string;
  a: string;
  alt?: string[];
  py: string;
  vi: string;
  note: string;
  warn?: string;
};

// ===== Hàm chấm =====
function grade(item: Q, vals: string[]): boolean[] {
  const res = item.a.map((ans, j) =>
    (item.alt?.[j] ?? [ans]).includes(vals[j]),
  );
  if (item.pair) {
    const same = vals[0] === vals[1];
    res[0] = res[0] && same;
    res[1] = res[1] && same;
  }
  return res;
}

// ===== Bài 3 – 7 (第六课 吃葡萄) =====
const TAB3: Tab = {
  id: "3",
  label: "3",
  sub: "Chọn từ trong khung điền vào chỗ trống (mỗi từ dùng một lần)",
  options: [
    {
      zh: "高兴",
      py: "gāoxìng",
    },
    {
      zh: "许多",
      py: "xǔduō",
    },
    {
      zh: "意外",
      py: "yìwài",
    },
    {
      zh: "不料",
      py: "búliào",
    },
    {
      zh: "尴尬",
      py: "gāngà",
    },
    {
      zh: "真正",
      py: "zhēnzhèng",
    },
    {
      zh: "注视",
      py: "zhùshì",
    },
    {
      zh: "传",
      py: "chuán",
    },
    {
      zh: "分享",
      py: "fēnxiǎng",
    },
    {
      zh: "竟然",
      py: "jìngrán",
    },
    {
      zh: "半死不活",
      py: "bànsǐbùhuó",
    },
  ],
  items: [
    {
      q: "我不会养花儿，我家的花儿都让我养得{}的。",
      a: ["半死不活"],
      py: "Wǒ bú huì yǎng huār, wǒ jiā de huār dōu ràng wǒ yǎng de bànsǐbùhuó de.",
      vi: "Tôi không biết trồng hoa, hoa nhà tôi đều bị tôi trồng đến mức sống dở chết dở.",
      note: "半死不活 = nửa sống nửa chết, thoi thóp. V得 + 半死不活的: trồng/làm đến mức nửa sống nửa chết.",
    },
    {
      q: "我们出门时天气还很好，{}走到半路突然下起雨来了。",
      a: ["不料"],
      py: "Wǒmen chūmén shí tiānqì hái hěn hǎo, búliào zǒu dào bànlù tūrán xià qǐ yǔ lái le.",
      vi: "Lúc ra khỏi nhà trời còn đẹp, không ngờ đi đến nửa đường thì đột nhiên mưa.",
      note: "不料 = không ngờ, ai ngờ (sự việc xảy ra trái với dự đoán). Đứng đầu vế sau, trước chủ ngữ hoặc động từ.",
    },
    {
      q: "他刚学了半年汉语，{}能说得这么好。",
      a: ["竟然"],
      py: "Tā gāng xué le bàn nián Hànyǔ, jìngrán néng shuō de zhème hǎo.",
      vi: "Anh ấy mới học nửa năm tiếng Hán mà lại nói được tốt như vậy.",
      note: "竟然 = lại, thế mà (ngạc nhiên vì ngoài dự đoán). Đứng sau chủ ngữ, trước động từ. Khác 不料: 不料 mở đầu một vế câu.",
    },
    {
      q: "来中国后我交了{}朋友。",
      a: ["许多"],
      py: "Lái Zhōngguó hòu wǒ jiāo le xǔduō péngyou.",
      vi: "Sau khi đến Trung Quốc tôi đã kết bạn với rất nhiều người.",
      note: "许多 = rất nhiều, đứng trước danh từ và không cần 的: 许多朋友.",
    },
    {
      q: "我愿意和朋友{}快乐。",
      a: ["分享"],
      py: "Wǒ yuànyì hé péngyou fēnxiǎng kuàilè.",
      vi: "Tôi muốn chia sẻ niềm vui với bạn bè.",
      note: "分享 = chia sẻ (niềm vui, thành quả, kinh nghiệm), dùng cho điều tốt đẹp: 分享快乐, 分享喜悦.",
    },
    {
      q: "拿到毕业证时，我的心里有说不出的{}。",
      a: ["高兴"],
      py: "Ná dào bìyèzhèng shí, wǒ de xīn li yǒu shuō bu chū de gāoxìng.",
      vi: "Khi nhận bằng tốt nghiệp, trong lòng tôi có niềm vui không nói nên lời.",
      note: "说不出的 + cảm xúc: không nói nên lời (cảm xúc mạnh). 高兴 làm danh từ hóa trạng thái vui mừng.",
    },
    {
      q: "这件事让我感到很{}。",
      a: ["意外"],
      py: "Zhè jiàn shì ràng wǒ gǎndào hěn yìwài.",
      vi: "Chuyện này khiến tôi cảm thấy rất bất ngờ.",
      note: "意外 (tính từ) = bất ngờ, ngoài dự đoán: 感到意外. Câu này và câu (8) có thể hoán đổi 意外/尴尬, nên mình chấp nhận cả hai.",
      alt: [["意外", "尴尬"]],
      warn: "Bản đáp án của sách không kèm theo. Hai câu (7) và (8) có thể đổi chỗ 意外 và 尴尬. Đáp án gợi ý: (7) 意外, (8) 尴尬.",
    },
    {
      q: "他的表情很{}。",
      a: ["尴尬"],
      py: "Tā de biǎoqíng hěn gāngà.",
      vi: "Vẻ mặt anh ấy rất ngượng ngùng.",
      note: "尴尬 = ngượng ngùng, khó xử, lúng túng. 表情很尴尬: vẻ mặt lúng túng. 意外 cũng có thể dùng (vẻ mặt ngạc nhiên).",
      alt: [["尴尬", "意外"]],
    },
    {
      q: "他们两个是{}的朋友。",
      a: ["真正"],
      py: "Tāmen liǎng ge shì zhēnzhèng de péngyou.",
      vi: "Hai người họ là bạn bè thật sự.",
      note: "真正 = thật sự, chân chính (tính từ, đứng trước 的 + danh từ): 真正的朋友.",
    },
    {
      q: "这个消息是怎么{}到你耳朵里去的？",
      a: ["传"],
      py: "Zhège xiāoxi shì zěnme chuán dào nǐ ěrduo li qù de?",
      vi: "Tin này làm sao truyền đến tai bạn vậy?",
      note: "传 = truyền, lan truyền (tin tức). 是…的 nhấn mạnh cách thức: 是怎么传到你耳朵里去的.",
    },
    {
      q: "上课时，同学们都{}着黑板。",
      a: ["注视"],
      py: "Shàngkè shí, tóngxuémen dōu zhùshìzhe hēibǎn.",
      vi: "Khi lên lớp, các bạn đều chăm chú nhìn bảng.",
      note: "注视 = nhìn chăm chú, nhìn đăm đăm. 注视着 + tân ngữ.",
    },
  ],
};

const EX4: Q[] = [
  {
    q: "我正要做饭，{}。",
    a: ["不料朋友突然来了"],
    py: "Wǒ zhèng yào zuò fàn, búliào péngyou tūrán lái le.",
    vi: "Tôi đang định nấu cơm thì không ngờ bạn bỗng đến.",
    note: "不料 + sự việc bất ngờ xảy ra trái dự định. Vế sau là điều xảy ra ngoài dự đoán (có thể là bạn đến, mất điện, hết gas…).",
    has: "不料",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "我们已经好多年没见过面了，{}。",
    a: ["竟然在这儿遇到了"],
    py: "Wǒmen yǐjīng hǎo duō nián méi jiàn guo miàn le, jìngrán zài zhèr yùdào le.",
    vi: "Chúng tôi đã nhiều năm không gặp, thế mà lại gặp nhau ở đây.",
    note: "竟然 = thế mà, lại (ngạc nhiên). Đứng trước động từ: 竟然在这儿遇到了.",
    has: "竟然",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "今年，当葡萄熟了的时候，{}。",
    a: ["也许我可以请你来尝尝"],
    py: "Jīnnián, dāng pútao shú le de shíhou, yěxǔ wǒ kěyǐ qǐng nǐ lái chángchang.",
    vi: "Năm nay, khi nho chín, có lẽ tôi có thể mời bạn đến nếm thử.",
    note: "也许 = có lẽ (phỏng đoán, khả năng). Đứng trước chủ ngữ hoặc động từ.",
    has: "也许",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "我和一个中国同学去饭馆儿吃饭，吃完饭，他坚持要替我付钱，{}。",
    a: ["我只好让他付了"],
    py: "Wǒ hé yí ge Zhōngguó tóngxué qù fànguǎnr chīfàn, chī wán fàn, tā jiānchí yào tì wǒ fù qián, wǒ zhǐhǎo ràng tā fù le.",
    vi: "Tôi cùng một bạn học Trung Quốc đi ăn nhà hàng, ăn xong anh ấy nhất quyết trả tiền thay tôi, tôi đành để anh ấy trả.",
    note: "只好 = đành phải (không còn cách nào khác). Đứng trước động từ.",
    has: "只好",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "我跟这位同学不太熟，{}。",
    a: ["只是在课上见过几次面"],
    py: "Wǒ gēn zhè wèi tóngxué bú tài shú, zhǐshì zài kè shang jiàn guo jǐ cì miàn.",
    vi: "Tôi không thân lắm với bạn này, chỉ là gặp vài lần trên lớp.",
    note: "只是 = chỉ là (giới hạn phạm vi). Cũng có thể là 'nhưng' ở nghĩa chuyển ý, tùy ngữ cảnh.",
    has: "只是",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "我对她说的那些话，{}。",
    a: ["她听了觉得很意外"],
    py: "Wǒ duì tā shuō de nàxiē huà, tā tīng le juéde hěn yìwài.",
    vi: "Những lời tôi nói với cô ấy, cô ấy nghe xong thấy rất bất ngờ.",
    note: "意外 = bất ngờ, ngoài dự đoán: 觉得很意外, 感到意外.",
    has: "意外",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
];

const EX5: Q[] = [
  {
    q: "A：这是你养的花儿啊？\nB：是啊。我不太会养花儿，{}。",
    a: ["养的花儿都半死不活的"],
    py: "A: Zhè shì nǐ yǎng de huār a? B: Shì a. Wǒ bú tài huì yǎng huār, yǎng de huār dōu bànsǐbùhuó de.",
    vi: "A: Đây là hoa bạn trồng à? B: Vâng. Tôi không giỏi trồng hoa, hoa trồng ra đều sống dở chết dở.",
    note: "半死不活 mô tả cây yếu, sắp chết: 养得半死不活的, 都半死不活的.",
    has: "半死不活",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "A：我送给你那盆（pén, pot）花儿长得好吗？\nB：开始的时候长得好极了，{}。",
    a: ["不料后来慢慢枯了"],
    py: "A: Wǒ sòng gěi nǐ nà pén huār zhǎng de hǎo ma? B: Kāishǐ de shíhou zhǎng de hǎo jí le, búliào hòulái mànmàn kū le.",
    vi: "A: Chậu hoa tôi tặng bạn mọc có tốt không? B: Lúc đầu mọc tốt lắm, không ngờ sau đó dần dần héo.",
    note: "不料 + điều xảy ra trái với tình trạng trước đó (lúc đầu tốt, sau lại héo).",
    has: "不料",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "A：今天，我多找了一个顾客（gùkè, customer）八十块钱，{}。\nB：是吗？你遇到好人了。",
    a: ["不料他又把钱送回来了"],
    py: "A: Jīntiān, wǒ duō zhǎo le yí ge gùkè bāshí kuài qián, búliào tā yòu bǎ qián sòng huílái le. B: Shì ma? Nǐ yùdào hǎo rén le.",
    vi: "A: Hôm nay tôi thối thừa cho một khách tám mươi tệ, không ngờ anh ấy lại mang tiền trả lại. B: Thế à? Bạn gặp người tốt rồi.",
    note: "不料 + điều bất ngờ xảy ra sau đó. Câu trả lời của B (遇到好人了) gợi ý khách đã trả lại tiền.",
    has: "不料",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "A：你听说了吗？小王跟小马离婚了。\nB：是吗？{}。",
    a: ["这真让我感到意外"],
    py: "A: Nǐ tīngshuō le ma? Xiǎo Wáng gēn Xiǎo Mǎ líhūn le. B: Shì ma? Zhè zhēn ràng wǒ gǎndào yìwài.",
    vi: "A: Bạn nghe nói chưa? Tiểu Vương và Tiểu Mã ly hôn rồi. B: Thế à? Chuyện này thật khiến tôi bất ngờ.",
    note: "意外 = bất ngờ: 让我感到意外, 我很意外.",
    has: "意外",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
  {
    q: "A：他愿意跟我们一起去吗？\nB：他跟我说他愿意，可是{}。",
    a: ["我看得出来他并不想去"],
    py: "A: Tā yuànyì gēn wǒmen yìqǐ qù ma? B: Tā gēn wǒ shuō tā yuànyì, kěshì wǒ kàn de chūlái tā bìng bù xiǎng qù.",
    vi: "A: Anh ấy có muốn đi cùng chúng ta không? B: Anh ấy nói với tôi là muốn, nhưng tôi nhìn ra là anh ấy thật ra không muốn đi.",
    note: "看得出来 = nhìn ra được. 并不 = (thật ra) không, dùng để phủ định mạnh điều ngược với lời nói bên ngoài.",
    has: "看得出来|并不",
    warn: "Sách không kèm đáp án bài này. Câu mẫu do mình soạn. Mọi câu có dùng đúng từ yêu cầu đều được tính là đạt, hãy so với câu mẫu.",
  },
];

const EX6: Para[] = [
  {
    sents: [
      {
        k: "A",
        t: "因此，来中国留学后，我就去音乐学院找了一位老师教我弹琵琶",
      },
      {
        k: "B",
        t: "他留给我最初的印象是太严厉，脸上没有一点儿笑容",
      },
      {
        k: "C",
        t: "来中国以前，我就觉得中国的琵琶非常神奇，也非常有意思",
      },
      {
        k: "D",
        t: "和老师第一次见面时我有点儿不好意思",
      },
    ],
    a: "CADB",
    full: "来中国以前，我就觉得中国的琵琶非常神奇，也非常有意思。因此，来中国留学后，我就去音乐学院找了一位老师教我弹琵琶。和老师第一次见面时我有点儿不好意思，他留给我最初的印象是太严厉，脸上没有一点儿笑容。",
    py: "Lái Zhōngguó yǐqián, wǒ jiù juéde Zhōngguó de pípa fēicháng shénqí, yě fēicháng yǒu yìsi. Yīncǐ, lái Zhōngguó liúxué hòu, wǒ jiù qù yīnyuè xuéyuàn zhǎo le yí wèi lǎoshī jiāo wǒ tán pípa. Hé lǎoshī dì-yī cì jiànmiàn shí wǒ yǒudiǎnr bù hǎoyìsi, tā liú gěi wǒ zuìchū de yìnxiàng shì tài yánlì, liǎn shang méiyǒu yìdiǎnr xiàoróng.",
    vi: "Trước khi đến Trung Quốc, tôi đã thấy đàn tỳ bà của Trung Quốc rất kỳ diệu và rất thú vị. Vì vậy, sau khi đến Trung Quốc du học, tôi đến nhạc viện tìm một thầy dạy tôi đánh tỳ bà. Lần đầu gặp thầy tôi hơi ngại, ấn tượng ban đầu thầy để lại cho tôi là quá nghiêm khắc, trên mặt không có chút nụ cười nào.",
    note: "C nêu lý do ban đầu (来中国以前…). A có 因此 nên là kết quả của C. D (第一次见面) là bước tiếp theo khi bắt đầu học. B (留给我最初的印象) miêu tả ấn tượng lúc gặp, đi sau D. Sách không kèm đáp án, thứ tự này do mình soạn theo logic nội dung.",
  },
  {
    sents: [
      {
        k: "A",
        t: "有着读书人那种“心底无私天地宽”的品格",
      },
      {
        k: "B",
        t: "我的老师都是很好的人，他们的收入虽然远没有国外的高",
      },
      {
        k: "C",
        t: "面对外面花花绿绿的世界，他们的心里却很平静",
      },
      {
        k: "D",
        t: "可他们好像不太在乎这些",
      },
      {
        k: "E",
        t: "因此，我感到很幸运，遇到了这么好的老师，他们的优秀品格将影响我的一生",
      },
    ],
    a: "BDCAE",
    full: "我的老师都是很好的人，他们的收入虽然远没有国外的高，可他们好像不太在乎这些。面对外面花花绿绿的世界，他们的心里却很平静，有着读书人那种“心底无私天地宽”的品格。因此，我感到很幸运，遇到了这么好的老师，他们的优秀品格将影响我的一生。",
    py: "Wǒ de lǎoshī dōu shì hěn hǎo de rén, tāmen de shōurù suīrán yuǎn méiyǒu guówài de gāo, kě tāmen hǎoxiàng bú tài zàihu zhèxiē. Miànduì wàimiàn huāhuālǜlǜ de shìjiè, tāmen de xīn li què hěn píngjìng, yǒuzhe dúshūrén nà zhǒng “xīndǐ wúsī tiāndì kuān” de pǐngé. Yīncǐ, wǒ gǎndào hěn xìngyùn, yùdào le zhème hǎo de lǎoshī, tāmen de yōuxiù pǐngé jiāng yǐngxiǎng wǒ de yìshēng.",
    vi: "Các thầy của tôi đều là người rất tốt, thu nhập của họ tuy kém xa nước ngoài nhưng họ dường như không mấy bận tâm. Đối mặt với thế giới sặc sỡ bên ngoài, lòng họ lại rất bình lặng, có phẩm chất của người đọc sách: “lòng không vị kỷ thì trời đất rộng”. Vì vậy tôi thấy rất may mắn khi gặp được những người thầy tốt như vậy, phẩm chất ưu tú của họ sẽ ảnh hưởng đến cả đời tôi.",
    note: "B nêu nhận định chung và vế 虽然…; D (可…) là vế chuyển ý: họ không để ý. C miêu tả thái độ bình lặng (却). A (有着…品格) là tổng kết phẩm chất, nối với C. E có 因此 nên là kết luận cuối cùng. Sách không kèm đáp án, thứ tự này do mình soạn theo logic nội dung.",
  },
];

const EX7: Fix[] = [
  {
    wrong: "虽然我们两个不久认识，但很快成了好朋友。",
    a: "虽然我们两个认识不久，但很快成了好朋友。",
    py: "Suīrán wǒmen liǎng ge rènshi bù jiǔ, dàn hěn kuài chéng le hǎo péngyou.",
    vi: "Tuy hai chúng tôi quen nhau chưa lâu, nhưng rất nhanh đã thành bạn tốt.",
    note: "不久 là bổ ngữ thời gian, đặt sau động từ: 认识不久 (mới quen chưa lâu). Không đặt trước động từ như 不久认识.",
    alt: ["虽然我们两个认识不久，但是很快成了好朋友。"],
    warn: "Sách không kèm đáp án bài 7. Các đáp án dưới đây do mình soạn.",
  },
  {
    wrong: "今天该上口语课，老师不料没来。",
    a: "今天该上口语课，不料老师没来。",
    py: "Jīntiān gāi shàng kǒuyǔ kè, búliào lǎoshī méi lái.",
    vi: "Hôm nay có tiết khẩu ngữ, không ngờ thầy không đến.",
    note: "不料 đứng đầu vế sau, trước chủ ngữ (老师): 不料老师没来. Không đặt 不料 sau chủ ngữ.",
  },
  {
    wrong: "每次舞会她都不参加，没想到今天竟然她参加。",
    a: "每次舞会她都不参加，没想到今天她竟然参加了。",
    py: "Měi cì wǔhuì tā dōu bù cānjiā, méi xiǎngdào jīntiān tā jìngrán cānjiā le.",
    vi: "Lần nào có dạ hội cô ấy cũng không tham gia, không ngờ hôm nay cô ấy lại tham gia.",
    note: "竟然 là phó từ, đứng sau chủ ngữ và trước động từ: 她竟然参加了. Không đặt trước chủ ngữ.",
    alt: ["每次舞会她都不参加，没想到今天她竟然参加。"],
  },
  {
    wrong: "她是我的老师并是我的朋友。",
    a: "她是我的老师，也是我的朋友。",
    py: "Tā shì wǒ de lǎoshī, yě shì wǒ de péngyou.",
    vi: "Cô ấy là thầy giáo của tôi, cũng là bạn của tôi.",
    note: "并 dùng để nhấn mạnh phủ định (并不, 并没有), không dùng để nối hai vế khẳng định. Muốn nối thì dùng 也, 又, hoặc 并且: 她是我的老师，并且是我的朋友.",
    alt: [
      "她是我的老师，并且是我的朋友。",
      "她是我的老师，又是我的朋友。",
      "她既是我的老师，又是我的朋友。",
      "她既是我的老师，也是我的朋友。",
      "她并不是我的老师，是我的朋友。",
      "她并不是我的老师，而是我的朋友。",
    ],
  },
  {
    wrong: "星期六晚上我都特别睡得晚。",
    a: "星期六晚上我都睡得特别晚。",
    py: "Xīngqīliù wǎnshang wǒ dōu shuì de tèbié wǎn.",
    vi: "Tối thứ bảy tôi đều ngủ đặc biệt muộn.",
    note: "Trong câu có bổ ngữ trình độ (睡得…), 特别 bổ nghĩa cho tính từ 晚 nên đứng sau 得: 睡得特别晚. Không đặt 特别 trước 睡得.",
  },
  {
    wrong: "学校里的花儿开得非常特别好看。",
    a: "学校里的花儿开得特别好看。",
    py: "Xuéxiào li de huār kāi de tèbié hǎokàn.",
    vi: "Hoa trong trường nở đặc biệt đẹp.",
    note: "非常 và 特别 đều là phó từ chỉ mức độ cao, không dùng chồng hai từ lên nhau. Chọn một trong hai.",
    alt: ["学校里的花儿开得非常好看。"],
  },
];

const norm = (s: string) =>
  s.replace(/[（(][^）)]*[）)]/g, "").replace(/[^\p{L}\p{N}]/gu, "");

// Chấm "dễ tính" (FixTab, khi bật cfg.lenient)
const lenient = (s: string) =>
  norm(s)
    .replace(/^(我们|你们|他们|她们|咱们|我|你|他|她)/, "")
    .replace(/[了吧]$/, "");

const TITLES: Record<string, { t: string; s: string }> = {
  "3": { t: "3. 选词填空", s: "Chọn từ trong khung điền vào chỗ trống" },
  "4": {
    t: "4. 用括号里的词语完成句子",
    s: "Gõ phần còn thiếu của câu, dùng từ trong ngoặc",
  },
  "5": {
    t: "5. 用括号里的词语完成会话",
    s: "Gõ phần còn thiếu của hội thoại, dùng từ trong ngoặc",
  },
  "6": {
    t: "6. 连句成段",
    s: "Bấm vào các câu theo thứ tự đúng để thành đoạn văn",
  },
  "7": { t: "7. 改错句", s: "Sửa câu sai" },
};

// ===== Thành phần dùng chung =====
function Explain({
  py,
  vi,
  note,
  warn,
}: {
  py: string;
  vi: string;
  note: string;
  warn?: string;
}) {
  return (
    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[15px] leading-7">
      <p className="text-slate-500">{py}</p>
      <p className="text-slate-700">{vi}</p>
      <p className="rounded-md bg-sky-50 p-3 text-slate-800">
        <span className="font-semibold">Giải thích: </span>
        {note}
      </p>
      {warn && (
        <p className="rounded-md border border-amber-300 bg-amber-50 p-3 text-amber-900">
          <span className="font-semibold">Lưu ý: </span>
          {warn}
        </p>
      )}
    </div>
  );
}

function Verdict({ ok, answer }: { ok: boolean; answer?: string }) {
  return (
    <p
      className={
        ok ? "font-semibold text-emerald-700" : "font-semibold text-rose-700"
      }
    >
      {ok ? "Đúng rồi!" : "Chưa đúng"}
      {!ok && answer && (
        <span className="ml-2 font-normal text-slate-700">
          Đáp án: <span className="font-bold text-sky-700">{answer}</span>
        </span>
      )}
    </p>
  );
}

function CheckBar({
  checked,
  onCheck,
  onReset,
  summary,
}: {
  checked: boolean;
  onCheck: () => void;
  onReset: () => void;
  summary: string;
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4 rounded-lg border border-slate-200 bg-white p-4">
      {!checked ? (
        <button
          onClick={onCheck}
          className="rounded-md bg-sky-600 px-6 py-2 text-sm font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-1"
        >
          Kiểm tra
        </button>
      ) : (
        <button
          onClick={onReset}
          className="rounded-md border border-sky-600 px-6 py-2 text-sm font-medium text-sky-700 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-1"
        >
          Làm lại
        </button>
      )}
      {checked && <span className="font-medium text-slate-700">{summary}</span>}
    </div>
  );
}

function Num({ n }: { n: number }) {
  return (
    <span className="mt-1 w-7 shrink-0 text-right text-sm font-semibold text-slate-400">
      {n}.
    </span>
  );
}

// ===== FillTab (Dùng cho bài 3) =====
function FillTab({ tab }: { tab: Tab }) {
  const [vals, setVals] = useState<Record<number, string[]>>({});
  const [checked, setChecked] = useState(false);
  const results = tab.items.map((it, i) => grade(it, vals[i] ?? []));
  const score = results.filter((r) => r.every(Boolean)).length;

  return (
    <div>
      {tab.options && (
        <div className="mb-4 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-3">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {tab.options.map((w) => (
              <span key={w.zh} className="text-center leading-tight">
                <span className="block text-xs text-slate-500">{w.py}</span>
                <span className="font-serif text-lg">{w.zh}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {tab.items.map((item, i) => {
          const parts = item.q.split("{}");
          const res = results[i];
          return (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="whitespace-pre-line font-serif text-lg leading-10 text-slate-900">
                    {parts.map((p, j) => (
                      <span key={j}>
                        {p}
                        {j < parts.length - 1 && (
                          <select
                            value={vals[i]?.[j] ?? ""}
                            disabled={checked}
                            onChange={(e) => {
                              const cur = [...(vals[i] ?? [])];
                              cur[j] = e.target.value;
                              setVals({ ...vals, [i]: cur });
                            }}
                            className={
                              "min-w-18 mx-1 cursor-pointer appearance-none rounded px-2 py-0.5 text-center text-base focus:outline-none " +
                              (!checked
                                ? "bg-blue-50 text-slate-900 hover:bg-stone-100"
                                : res[j]
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-rose-100 text-rose-800")
                            }
                          >
                            <option value="">…</option>
                            {(item.choices ?? tab.options ?? []).map((op) => (
                              <option key={op.zh} value={op.zh}>
                                {op.zh}
                              </option>
                            ))}
                          </select>
                        )}
                      </span>
                    ))}
                  </p>
                  {checked && (
                    <div className="mt-3">
                      <Verdict
                        ok={res.every(Boolean)}
                        answer={item.a.join(" · ")}
                      />
                      <Explain
                        py={item.py}
                        vi={item.vi}
                        note={item.note}
                        warn={item.warn}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CheckBar
        checked={checked}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setChecked(false);
          setVals({});
        }}
        summary={`Đúng ${score}/${tab.items.length} câu`}
      />
    </div>
  );
}

// ===== MultiFillTab (Dùng cho bài 4, 5) =====
type Stat = "exact" | "word" | "none";

function MultiFillTab({ items }: { items: Q[] }) {
  const [txt, setTxt] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const blank = (it: Q, j: number, v: string): Stat => {
    const n = norm(v);
    if ([it.a[j], ...(it.alt?.[j] ?? [])].some((x) => norm(x) === n))
      return "exact";
    if (
      it.starts &&
      n.startsWith(norm(it.starts)) &&
      n.length > norm(it.starts).length
    )
      return "exact";
    if (
      it.has &&
      it.has.split("|").every((w) => n.includes(norm(w))) &&
      n.length > norm(it.has.split("|")[0]).length
    )
      return "exact";
    return "none";
  };
  const stats = items.map((it, i) =>
    it.a.map((_, j) => blank(it, j, txt[`${i}-${j}`] ?? "")),
  );
  const overall = stats.map((s): Stat =>
    s.every((x) => x === "exact") ? "exact" : "none",
  );
  const exact = overall.filter((s) => s === "exact").length;

  return (
    <div>
      <div className="space-y-3">
        {items.map((it, i) => {
          const parts = it.q.split("{}");
          return (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="whitespace-pre-line font-serif text-lg leading-10 text-slate-900">
                    {parts.map((p, j) => (
                      <span key={j}>
                        {p}
                        {j < parts.length - 1 && (
                          <input
                            value={txt[`${i}-${j}`] ?? ""}
                            readOnly={checked}
                            onChange={(e) =>
                              setTxt({ ...txt, [`${i}-${j}`]: e.target.value })
                            }
                            placeholder="…"
                            style={{
                              width: `${Math.min(Math.max(8, it.a[j].length * 1.5), 30)}rem`,
                              maxWidth: "100%",
                            }}
                            className={
                              "mx-1 w-32 border-0 border-b-2 bg-transparent px-1 text-center font-serif text-lg focus:outline-none " +
                              (!checked
                                ? "border-slate-300 focus:border-sky-500"
                                : stats[i][j] === "exact"
                                  ? "border-emerald-500 text-emerald-800"
                                  : "border-rose-400 text-rose-800")
                            }
                          />
                        )}
                      </span>
                    ))}
                  </p>
                  {checked && (
                    <div className="mt-3">
                      {overall[i] === "exact" ? (
                        <p className="font-semibold text-emerald-700">
                          {it.has
                            ? "Đã dùng đúng từ yêu cầu (câu mở, hãy so với câu mẫu bên dưới)."
                            : "Khớp đáp án."}
                        </p>
                      ) : (
                        <p className="font-semibold text-rose-700">
                          Chưa đúng.
                        </p>
                      )}
                      <p className="mt-1 text-slate-700">
                        {it.has ? "Câu mẫu:" : "Đáp án:"}{" "}
                        <span className="whitespace-pre-line font-serif text-lg text-slate-900">
                          {parts.map((p, j) => (
                            <span key={j}>
                              {p}
                              {j < parts.length - 1 && (
                                <span className="font-bold text-sky-700">
                                  {it.a[j]}
                                </span>
                              )}
                            </span>
                          ))}
                        </span>
                      </p>
                      <Explain
                        py={it.py}
                        vi={it.vi}
                        note={it.note}
                        warn={it.warn}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CheckBar
        checked={checked}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setChecked(false);
          setTxt({});
        }}
        summary={`Đúng ${exact}/${items.length} câu`}
      />
    </div>
  );
}

// ===== Bài 6 =====
function ParaTab({ EX6 }: { EX6: Para[] }) {
  const [ord, setOrd] = useState<Record<number, string[]>>({});
  const [checked, setChecked] = useState(false);
  const score = EX6.filter((it, i) => (ord[i] ?? []).join("") === it.a).length;

  return (
    <div>
      <div className="space-y-3">
        {EX6.map((it, i) => {
          const cur = ord[i] ?? [];
          const ok = cur.join("") === it.a;
          return (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-sm text-slate-500">
                    Bấm các câu theo thứ tự đúng (đã chọn {cur.length}/
                    {it.sents.length}).
                    {!checked && cur.length > 0 && (
                      <button
                        onClick={() => setOrd({ ...ord, [i]: [] })}
                        className="ml-2 text-sky-700 underline hover:text-sky-900"
                      >
                        Chọn lại
                      </button>
                    )}
                  </p>
                  <div className="space-y-2">
                    {it.sents.map((s) => {
                      const idx = cur.indexOf(s.k);
                      const want = it.a.indexOf(s.k);
                      const cls = !checked
                        ? idx >= 0
                          ? "bg-sky-100"
                          : "bg-slate-50 hover:bg-sky-50"
                        : idx === want
                          ? "bg-emerald-100"
                          : "bg-rose-100";
                      return (
                        <button
                          key={s.k}
                          disabled={checked}
                          onClick={() =>
                            setOrd({
                              ...ord,
                              [i]:
                                idx >= 0
                                  ? cur.filter((x) => x !== s.k)
                                  : [...cur, s.k],
                            })
                          }
                          className={
                            "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left font-serif text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300 " +
                            cls
                          }
                        >
                          <span className="w-5 shrink-0 font-sans text-sm text-slate-400">
                            {s.k}.
                          </span>
                          <span className="flex-1">{s.t}</span>
                          <span
                            className={
                              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-sans text-xs " +
                              (idx >= 0
                                ? "bg-sky-600 text-white"
                                : "bg-slate-200 text-transparent")
                            }
                          >
                            {idx >= 0 ? idx + 1 : "·"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {checked && (
                    <div className="mt-3">
                      <Verdict ok={ok} answer={it.a.split("").join(" → ")} />
                      <p className="mt-1 font-serif text-lg leading-8 text-slate-900">
                        {it.full}
                      </p>
                      <Explain py={it.py} vi={it.vi} note={it.note} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CheckBar
        checked={checked}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setChecked(false);
          setOrd({});
        }}
        summary={`Đúng ${score}/${EX6.length} đoạn`}
      />
    </div>
  );
}

// ===== FixTab (từng câu một, dùng cho bài 7) =====
// Hiển thị phần gạch dưới: 【…】 trong câu đề được gạch chân
function markUp(s: string) {
  return s.split(/【([^】]*)】/).map((p, i) =>
    i % 2 === 1 ? (
      <u key={i} className="decoration-sky-500 decoration-2 underline-offset-4">
        {p}
      </u>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}

function FixTab({ EX7, cfg }: { EX7: Fix[]; cfg?: FixCfg }) {
  const n = EX7.length;
  const [order, setOrder] = useState<number[]>(EX7.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [texts, setTexts] = useState<Record<number, string>>({});
  const [status, setStatus] = useState<Record<number, "right" | "wrong">>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});

  const cur = order[pos];
  const it = EX7[cur];
  const text = texts[cur] ?? (cfg?.empty ? "" : it.wrong);
  const right = Object.values(status).filter((s) => s === "right").length;
  const attempted = Object.keys(status).length;
  const showExplain = status[cur] === "right" || shown[cur];

  const check = () => {
    const fx = cfg?.lenient ? lenient : norm;
    const ok = [it.a, ...(it.alt ?? [])].some((x) => fx(x) === fx(text));
    setStatus({ ...status, [cur]: ok ? "right" : "wrong" });
  };
  const reset = () => {
    const t = { ...texts };
    const s = { ...status };
    const h = { ...shown };
    delete t[cur];
    delete s[cur];
    delete h[cur];
    setTexts(t);
    setStatus(s);
    setShown(h);
  };
  const shuffle = () => {
    const a = [...order];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setOrder(a);
    setPos(0);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-slate-700">
          Đúng <span className="font-bold text-sky-700">{right}</span>/
          {attempted}
        </p>
        <button
          onClick={shuffle}
          className="rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          Xáo trộn câu hỏi
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {order.map((q, k) => {
          const st = status[q];
          return (
            <button
              key={q}
              onClick={() => setPos(k)}
              className={
                "h-8 w-8 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 " +
                (k === pos
                  ? "bg-sky-600 text-white"
                  : st === "right"
                    ? "bg-emerald-100 text-emerald-800"
                    : st === "wrong"
                      ? "bg-rose-100 text-rose-800"
                      : "bg-white text-slate-500 hover:bg-sky-50")
              }
            >
              {q + 1}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="mb-3 text-sm text-slate-500">
          Câu {pos + 1}/{n}
        </p>

        <p className="mb-1 text-sm font-medium text-slate-600">
          {cfg?.wrongLabel ?? "Câu sai"}
        </p>
        <p
          className={
            "mb-4 rounded-md px-3 py-2 font-serif text-lg " +
            (cfg?.neutral
              ? "bg-stone-100 text-slate-900"
              : "bg-rose-50 text-rose-900")
          }
        >
          {markUp(it.wrong)}
        </p>

        <p className="mb-1 text-sm font-medium text-slate-600">
          {cfg?.mineLabel ?? "Câu của bạn (sửa trực tiếp ở đây)"}
        </p>
        <input
          value={text}
          placeholder={cfg?.placeholder}
          onChange={(e) => {
            setTexts({ ...texts, [cur]: e.target.value });
            if (status[cur]) {
              const s = { ...status };
              delete s[cur];
              setStatus(s);
            }
          }}
          className="w-full rounded-md bg-sky-50 px-3 py-2 font-serif text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={check}
            className="rounded-md bg-sky-600 px-5 py-1.5 text-sm font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-1"
          >
            Kiểm tra
          </button>
          <button
            onClick={reset}
            className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            Làm lại
          </button>
          <button
            onClick={() => setShown({ ...shown, [cur]: true })}
            className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            Xem đáp án
          </button>
        </div>

        {status[cur] === "right" && (
          <p className="mt-3 font-semibold text-emerald-700">Chính xác!</p>
        )}
        {status[cur] === "wrong" && (
          <p className="mt-3 font-semibold text-rose-700">
            {!cfg?.empty && norm(text) === norm(it.wrong)
              ? "Câu của bạn chưa được sửa."
              : "Chưa đúng."}{" "}
            <span className="font-normal text-slate-700">
              Thử lại hoặc bấm “Xem đáp án”.
            </span>
          </p>
        )}

        {showExplain && (
          <div className="mt-3">
            <p className="text-slate-700">
              Đáp án sách:{" "}
              <span className="font-serif text-lg font-bold text-sky-700">
                {it.a}
              </span>
            </p>
            <Explain py={it.py} vi={it.vi} note={it.note} warn={it.warn} />
          </div>
        )}
      </div>

      <div className="mt-3 flex justify-between">
        <button
          onClick={() => setPos(Math.max(0, pos - 1))}
          disabled={pos === 0}
          className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-40"
        >
          ← Câu trước
        </button>
        <button
          onClick={() => setPos(Math.min(n - 1, pos + 1))}
          disabled={pos === n - 1}
          className="rounded-md border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-40"
        >
          Câu sau →
        </button>
      </div>
    </div>
  );
}

// ===== Trang chính =====
const KEYS = ["3", "4", "5", "6", "7"];

export default function Lesson6Quiz() {
  const [tab, setTab] = useState("3");

  const render = (k: string) => {
    if (k === "3") return <FillTab tab={TAB3} />;
    if (k === "4") return <MultiFillTab items={EX4} />;
    if (k === "5") return <MultiFillTab items={EX5} />;
    if (k === "6") return <ParaTab EX6={EX6} />;
    return <FixTab EX7={EX7} />;
  };

  return (
    <div className="min-h-screen px-4 text-slate-900">
      <p className="mb-2 text-sm text-slate-500">
        汉语教程（第3版）第三册 上 · 第六课 吃葡萄
      </p>

      <div className="mb-2 flex flex-wrap gap-2 bg-stone-50 py-3">
        {KEYS.map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={
              "rounded-lg px-3 py-1.5 text-sm font-medium transition " +
              (k === tab
                ? "bg-stone-800 text-white hover:bg-stone-700"
                : "border border-stone-300 text-stone-600 hover:bg-stone-100")
            }
          >
            Bài {k}
          </button>
        ))}
      </div>

      <h2 className="font-serif text-xl font-bold">{TITLES[tab].t}</h2>
      <p className="mb-4 text-slate-600">{TITLES[tab].s}</p>

      {KEYS.map((k) => (
        <div key={k} className={k === tab ? "" : "hidden"}>
          {render(k)}
        </div>
      ))}
    </div>
  );
}
