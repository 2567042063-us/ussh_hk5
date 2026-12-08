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
type Fill = {
  q: string;
  word: Opt;
  chk?: string;
  a: string;
  alt?: string[];
  py: string;
  vi: string;
  note: string;
  warn?: string;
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
type Sit = { s: string; py: string; vi: string; hint: string };
type Say = {
  q: string;
  qpy: string;
  qvi: string;
  word?: Opt;
  sample: string;
  py: string;
  vi: string;
  note: string;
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

// ===== Dữ liệu bài 3 – 8 (第三课 北京的四季) =====
const TAB3: Tab = {
  id: "3",
  label: "3",
  sub: "Chọn từ trong khung điền vào chỗ trống",
  options: [
    {
      zh: "热爱",
      py: "rè'ài",
    },
    {
      zh: "向往",
      py: "xiàngwǎng",
    },
    {
      zh: "脱",
      py: "tuō",
    },
    {
      zh: "多么",
      py: "duōme",
    },
    {
      zh: "数",
      py: "shǔ",
    },
    {
      zh: "也许",
      py: "yěxǔ",
    },
    {
      zh: "团圆",
      py: "tuányuán",
    },
    {
      zh: "划船",
      py: "huáchuán",
    },
    {
      zh: "冻",
      py: "dòng",
    },
    {
      zh: "充满",
      py: "chōngmǎn",
    },
  ],
  items: [
    {
      q: "进屋要{}鞋，觉得特麻烦。",
      a: ["脱"],
      py: "Jìn wū yào tuō xié, juéde tè máfan.",
      vi: "Vào nhà phải cởi giày, thấy rất phiền.",
      note: "脱 = cởi (giày, áo, mũ). Trái nghĩa với 穿 (mặc, xỏ) hoặc 戴 (đeo).",
    },
    {
      q: "星期天我们去公园{}吧。",
      a: ["划船"],
      py: "Xīngqītiān wǒmen qù gōngyuán huáchuán ba.",
      vi: "Chủ nhật chúng ta ra công viên chèo thuyền nhé.",
      note: "划船 = chèo thuyền (động từ ly hợp 划 + 船). 去公园划船 là cấu trúc liên động: đi đến đâu để làm gì.",
    },
    {
      q: "她对自己的未来{}信心。",
      a: ["充满"],
      py: "Tā duì zìjǐ de wèilái chōngmǎn xìnxīn.",
      vi: "Cô ấy tràn đầy niềm tin vào tương lai của mình.",
      note: "充满 + danh từ trừu tượng (信心, 希望, 欢乐, 感情) = tràn đầy, đầy ắp. 对…充满信心: tràn đầy tin tưởng vào…",
    },
    {
      q: "那是个让世界各国的人都十分{}的地方。",
      a: ["向往"],
      py: "Nà shì ge ràng shìjiè gè guó de rén dōu shífēn xiàngwǎng de dìfang.",
      vi: "Đó là nơi khiến người dân các nước trên thế giới đều vô cùng hướng tới.",
      note: "向往 = khao khát hướng tới (nơi chốn, cuộc sống tốt đẹp), thường là điều chưa đạt được. 十分向往的地方 = nơi rất được mong đến.",
    },
    {
      q: "我的手已经{}得没有感觉了。",
      a: ["冻"],
      py: "Wǒ de shǒu yǐjīng dòng de méiyǒu gǎnjué le.",
      vi: "Tay tôi đã lạnh cóng đến mức không còn cảm giác.",
      note: "冻 = lạnh cóng, đóng băng. V得 + bổ ngữ trình độ: 冻得没有感觉了 (lạnh đến mức…).",
    },
    {
      q: "要说个子高，张东还{}不上，他只是中等个子。",
      a: ["数"],
      py: "Yào shuō gèzi gāo, Zhāng Dōng hái shǔ bu shàng, tā zhǐshì zhōngděng gèzi.",
      vi: "Nói về chiều cao thì Trương Đông còn chưa xếp vào hàng được, anh ấy chỉ cao trung bình.",
      note: "数 (đọc shǔ) = tính vào hàng, xếp vào (người nổi bật). 数得上 = xếp được vào hàng; 数不上 = chưa xếp được, chưa tới mức đó.",
    },
    {
      q: "没有去过云南的人，就不会知道那是一个{}美丽的地方。",
      a: ["多么"],
      py: "Méiyǒu qù guo Yúnnán de rén, jiù bú huì zhīdào nà shì yí ge duōme měilì de dìfang.",
      vi: "Người chưa từng đến Vân Nam thì sẽ không biết đó là một nơi đẹp biết bao.",
      note: "多么 + tính từ: biết bao, thật là (cảm thán, mức độ rất cao).",
    },
    {
      q: "我们的人民{}和平，希望和世界各国人民友好相处。",
      a: ["热爱"],
      py: "Wǒmen de rénmín rè'ài hépíng, xīwàng hé shìjiè gè guó rénmín yǒuhǎo xiāngchǔ.",
      vi: "Nhân dân chúng tôi yêu chuộng hòa bình, mong muốn chung sống hữu nghị với nhân dân các nước trên thế giới.",
      note: "热爱 = yêu tha thiết. Thường dùng với đối tượng lớn lao, trừu tượng: 热爱和平, 热爱祖国, 热爱工作.",
    },
    {
      q: "刚去时当然会感到寂寞，会想家。但是，如果你语言通了，再交一些好朋友，{}你就不想回来了。",
      a: ["也许"],
      py: "Gāng qù shí dāngrán huì gǎndào jìmò, huì xiǎng jiā. Dànshì, rúguǒ nǐ yǔyán tōng le, zài jiāo yìxiē hǎo péngyou, yěxǔ nǐ jiù bù xiǎng huílái le.",
      vi: "Mới đến chắc chắn sẽ thấy cô đơn, nhớ nhà. Nhưng nếu ngôn ngữ của bạn thông thạo, lại kết thêm vài người bạn tốt thì có lẽ bạn sẽ không muốn quay về nữa.",
      note: "也许 = có lẽ (phỏng đoán, không chắc chắn). Đứng trước chủ ngữ hoặc động từ: 也许你就不想回来了.",
    },
    {
      q: "中国的春节跟我们的圣诞节一样，也是一个全家{}的节日。",
      a: ["团圆"],
      py: "Zhōngguó de Chūnjié gēn wǒmen de Shèngdànjié yíyàng, yě shì yí ge quánjiā tuányuán de jiérì.",
      vi: "Tết Xuân của Trung Quốc giống Giáng sinh của chúng tôi, cũng là ngày lễ cả nhà đoàn tụ.",
      note: "团圆 = đoàn viên, sum họp. 全家团圆 = cả nhà sum họp.",
    },
  ],
};

const EX4: Fill[] = [
  {
    q: "{}来说吧，刚来中国时，也特别想家。",
    word: {
      zh: "拿",
      py: "ná",
    },
    a: "拿他",
    py: "Ná tā lái shuō ba, gāng lái Zhōngguó shí, yě tèbié xiǎng jiā.",
    vi: "Lấy anh ấy làm ví dụ nhé, lúc mới đến Trung Quốc anh ấy cũng đặc biệt nhớ nhà.",
    note: "拿…来说 = lấy… làm ví dụ mà nói, nêu một trường hợp cụ thể để minh họa. Chủ thể có thể là 他, 我, 她…",
    alt: ["拿我", "拿她", "拿我自己"],
    warn: "Đáp án sách in là 那他 (có vẻ gõ nhầm 那 thay cho 拿). Cấu trúc đúng là 拿他来说吧, theo gợi ý (拿) ở cuối câu.",
  },
  {
    q: "晚会上{}，同学们玩儿得非常高兴。",
    word: {
      zh: "充满",
      py: "chōngmǎn",
    },
    a: "充满活动",
    py: "Wǎnhuì shang chōngmǎn huódòng, tóngxuémen wánr de fēicháng gāoxìng.",
    vi: "Buổi tiệc đầy ắp các hoạt động, các bạn chơi rất vui.",
    note: "充满 + danh từ: đầy ắp, tràn đầy. Có thể nói 充满活动, hoặc tự nhiên hơn 充满欢乐.",
    alt: ["充满欢乐", "充满了欢乐", "充满了活动", "充满了各种活动"],
  },
  {
    q: "把大衣{}吧，我给您挂在这里。",
    word: {
      zh: "动词 + 下",
      py: "dòngcí + xià",
    },
    a: "给我",
    py: "Bǎ dàyī gěi wǒ ba, wǒ gěi nín guà zài zhèlǐ.",
    vi: "Đưa áo khoác cho tôi đi, tôi treo giúp ngài ở đây.",
    note: "把 + tân ngữ + 给我 = đưa cho tôi. Gợi ý 动词 + 下 hợp với 脱下来 (cởi áo xuống), nên quiz chấp nhận cả hai cách.",
    alt: ["脱下", "脱下来"],
    warn: "Đáp án sách ghi 给我, trong khi gợi ý trong ngoặc là (động từ + 下), hợp với 脱下(来). Mình chấp nhận cả hai.",
    chk: "下",
  },
  {
    q: "你是不是{}了？要不为什么常常去找她？",
    word: {
      zh: "动词 + 上",
      py: "dòngcí + shàng",
    },
    a: "喜欢上她",
    py: "Nǐ shì bu shì xǐhuan shàng tā le? Yàobù wèi shénme chángcháng qù zhǎo tā?",
    vi: "Có phải bạn đã thích cô ấy rồi không? Nếu không thì sao lại thường xuyên đi tìm cô ấy?",
    note: "V + 上: bắt đầu một trạng thái mới. 喜欢上 = (bắt đầu) thích, phải lòng. 要不 = nếu không thì.",
    alt: ["爱上她"],
    chk: "上",
  },
  {
    q: "我弟弟今年{}北京大学了。",
    word: {
      zh: "动词 + 上",
      py: "dòngcí + shàng",
    },
    a: "考上",
    py: "Wǒ dìdi jīnnián kǎoshàng Běijīng Dàxué le.",
    vi: "Năm nay em trai tôi đã thi đỗ Đại học Bắc Kinh.",
    note: "考上 = thi đỗ. 上 làm bổ ngữ kết quả, chỉ đạt được mục tiêu.",
    chk: "上",
  },
  {
    q: "你不知道，我爸爸妈妈听到这个消息是{}。",
    word: {
      zh: "多么",
      py: "duōme",
    },
    a: "多么高兴",
    py: "Nǐ bù zhīdào, wǒ bàba māma tīngdào zhège xiāoxi shì duōme gāoxìng.",
    vi: "Bạn không biết đâu, bố mẹ tôi nghe tin này vui biết bao.",
    note: "多么 + tính từ: biết bao, thật là. Cuối câu có thể thêm 啊.",
    alt: ["多么高兴啊", "多么的高兴"],
  },
  {
    q: "他们个子都很高，{}最高。",
    word: {
      zh: "数",
      py: "shǔ",
    },
    a: "数他",
    py: "Tāmen gèzi dōu hěn gāo, shǔ tā zuì gāo.",
    vi: "Họ đều rất cao, tính ra thì anh ấy cao nhất.",
    note: "数 + người + 最 + tính từ: xét ra ai là nhất. 数 đọc shǔ.",
    alt: ["数张东", "数我", "数他们"],
    warn: "Bản đáp án của sách không có đáp án cho câu (7): dòng (7) trong sách (也许他快到了) thật ra là đáp án của câu (8). Đáp án câu này do mình soạn dựa trên cụm 数他最高 ở phần luyện từ đầu bài.",
  },
  {
    q: "我们再等他一会儿吧，{}。",
    word: {
      zh: "也许",
      py: "yěxǔ",
    },
    a: "也许他快到了",
    py: "Wǒmen zài děng tā yíhuìr ba, yěxǔ tā kuài dào le.",
    vi: "Chúng ta đợi anh ấy thêm một lát nhé, có lẽ anh ấy sắp đến rồi.",
    note: "也许 + câu phỏng đoán. 快…了 = sắp…",
    alt: ["也许他快来了", "也许他马上就到了", "也许他马上就到"],
  },
];

const EX5: Fill[] = [
  {
    q: "A：他学习怎么样？\nB：{}。",
    word: {
      zh: "数",
      py: "shǔ",
    },
    a: "在班里数一数二",
    py: "A: Tā xuéxí zěnmeyàng? B: Zài bān li shǔ yī shǔ èr.",
    vi: "A: Anh ấy học thế nào? B: Trong lớp anh ấy thuộc hàng nhất nhì.",
    note: "数一数二 = đứng nhất nhì, xuất sắc. 在班里数一数二: trong lớp thuộc top đầu.",
    alt: ["他在班里数一数二", "在班里他数一数二", "他数一数二"],
  },
  {
    q: "A：那是个什么样的地方？\nB：{}。",
    word: {
      zh: "向往",
      py: "xiàngwǎng",
    },
    a: "那是一个人人都向往的地方",
    py: "A: Nà shì ge shénme yàng de dìfang? B: Nà shì yí ge rénrén dōu xiàngwǎng de dìfang.",
    vi: "A: Đó là nơi như thế nào? B: Đó là nơi ai ai cũng hướng tới.",
    note: "人人 = mọi người. 人人都向往的地方: cụm có 的 làm định ngữ cho 地方.",
  },
  {
    q: "A：不知道为什么，他已经三天没来上课了。\nB：{}。",
    word: {
      zh: "也许",
      py: "yěxǔ",
    },
    a: "也许他生病了",
    py: "A: Bù zhīdào wèi shénme, tā yǐjīng sān tiān méi lái shàngkè le. B: Yěxǔ tā shēngbìng le.",
    vi: "A: Không biết vì sao, anh ấy đã ba ngày không đến lớp. B: Có lẽ anh ấy bị bệnh rồi.",
    note: "也许 + câu: đưa ra phỏng đoán về nguyên nhân.",
    alt: ["也许他病了"],
  },
  {
    q: "A：你们班这次考试考得怎么样？\nB：{}。",
    word: {
      zh: "大部分",
      py: "dàbùfen",
    },
    a: "大部分考的都很好",
    py: "A: Nǐmen bān zhè cì kǎoshì kǎo de zěnmeyàng? B: Dàbùfen kǎo de dōu hěn hǎo.",
    vi: "A: Kỳ thi lần này lớp bạn thi thế nào? B: Phần lớn đều thi rất tốt.",
    note: "大部分 = phần lớn. 大部分 + (人/…) + 都 + … Bổ ngữ trình độ dùng 得: 考得很好.",
    alt: [
      "大部分考得都很好",
      "大部分同学考得都很好",
      "大部分都考得很好",
      "大部分人考得都很好",
    ],
    warn: "Sách viết 考的, còn chuẩn là 考得 (V得 + bổ ngữ trình độ). Quiz chấp nhận cả hai cách viết.",
  },
  {
    q: "A：你现在对这里的生活习惯了吗？\nB：早习惯了，我{}。",
    word: {
      zh: "动词 + 上",
      py: "dòngcí + shàng",
    },
    a: "爱上了这个地方",
    py: "A: Nǐ xiànzài duì zhèlǐ de shēnghuó xíguàn le ma? B: Zǎo xíguàn le, wǒ àishàng le zhège dìfang.",
    vi: "A: Bây giờ bạn đã quen cuộc sống ở đây chưa? B: Quen từ lâu rồi, tôi còn yêu nơi này nữa.",
    note: "爱上 = phải lòng, bắt đầu yêu. 上 chỉ trạng thái mới bắt đầu. Có thể thêm 了 sau 爱上.",
    alt: ["爱上这个地方"],
    chk: "上",
  },
  {
    q: "A：这个电影怎么样？你看了吗？\nB：看了，非常好。很多人感动得{}。",
    word: {
      zh: "动词 + 下",
      py: "dòngcí + xià",
    },
    a: "流下了眼泪",
    py: "A: Zhège diànyǐng zěnmeyàng? Nǐ kàn le ma? B: Kàn le, fēicháng hǎo. Hěn duō rén gǎndòng de liúxià le yǎnlèi.",
    vi: "A: Bộ phim này thế nào? Bạn xem chưa? B: Xem rồi, rất hay. Nhiều người cảm động đến rơi nước mắt.",
    note: "V得 + bổ ngữ trình độ: 感动得流下了眼泪 (cảm động đến mức rơi nước mắt). 流下 = rơi xuống; 下 chỉ hướng đi xuống.",
    alt: ["流下眼泪", "流下了泪"],
    chk: "下",
  },
];

const EX6: Para[] = [
  {
    sents: [
      {
        k: "A",
        t: "让你感到既新奇又有点儿担心",
      },
      {
        k: "B",
        t: "我们这些老外一到北京就会看到很多很多电动车",
      },
      {
        k: "C",
        t: "那么多的电动车在小汽车、公共汽车和行人中间穿来穿去，来来往往",
      },
      {
        k: "D",
        t: "特别是上下班的时候",
      },
    ],
    a: "BDCA",
    full: "我们这些老外一到北京就会看到很多很多电动车，特别是上下班的时候，那么多的电动车在小汽车、公共汽车和行人中间穿来穿去，来来往往，让你感到既新奇又有点儿担心。",
    py: "Wǒmen zhèxiē lǎowài yí dào Běijīng jiù huì kàndào hěn duō hěn duō diàndòngchē, tèbié shì shàngxiàbān de shíhou, nàme duō de diàndòngchē zài xiǎoqìchē, gōnggòng qìchē hé xíngrén zhōngjiān chuān lái chuān qù, láilái wǎngwǎng, ràng nǐ gǎndào jì xīnqí yòu yǒudiǎnr dānxīn.",
    vi: "Những người nước ngoài như chúng tôi hễ đến Bắc Kinh là sẽ thấy rất nhiều xe điện, nhất là vào giờ đi làm và tan làm, nhiều xe điện như vậy len lỏi qua lại giữa ô tô con, xe buýt và người đi bộ, khiến bạn vừa thấy mới lạ vừa hơi lo.",
    note: "B nêu bối cảnh chung (一到北京就会看到…). D thu hẹp thời điểm (特别是…). C mô tả cảnh tượng cụ thể. A nêu cảm giác (让你感到…) nên đứng cuối vì cần có sự việc ở trước làm nguyên nhân.",
  },
  {
    sents: [
      {
        k: "A",
        t: "而是那些随处可见、满街跑的出租车",
      },
      {
        k: "B",
        t: "但我要说的是，最吸引我的还不是这些电动车",
      },
      {
        k: "C",
        t: "因为我下边要讲的这个故事跟这出租车有关系",
      },
      {
        k: "D",
        t: "虽然那满大街的电动车能把我吓了一跳",
      },
    ],
    a: "DBAC",
    full: "虽然那满大街的电动车能把我吓了一跳，但我要说的是，最吸引我的还不是这些电动车，而是那些随处可见、满街跑的出租车，因为我下边要讲的这个故事跟这出租车有关系。",
    py: "Suīrán nà mǎn dàjiē de diàndòngchē néng bǎ wǒ xià le yí tiào, dàn wǒ yào shuō de shì, zuì xīyǐn wǒ de hái bú shì zhèxiē diàndòngchē, érshì nàxiē suíchù kějiàn, mǎn jiē pǎo de chūzūchē, yīnwèi wǒ xiàbian yào jiǎng de zhège gùshi gēn zhè chūzūchē yǒu guānxi.",
    vi: "Tuy cả đường đầy xe điện cũng đủ làm tôi giật mình, nhưng điều tôi muốn nói là, thứ thu hút tôi nhất vẫn không phải những chiếc xe điện này, mà là những chiếc taxi thấy ở khắp nơi, chạy đầy phố, vì câu chuyện tôi sắp kể liên quan đến taxi.",
    note: "Cặp 虽然…但…: D (虽然) → B (但…最吸引我的还不是…). Vế B có 不是 nên A (而是…) nối tiếp ngay theo kiểu 不是…而是…. C (因为) giải thích lý do, đứng cuối.",
  },
];

const EX7: Fix[] = [
  {
    wrong: "我很喜欢北京，大街上有很多树，很绿色。",
    a: "我很喜欢北京，大街上有很多树，很绿。",
    py: "Wǒ hěn xǐhuan Běijīng, dàjiē shang yǒu hěn duō shù, hěn lǜ.",
    vi: "Tôi rất thích Bắc Kinh, trên đường có rất nhiều cây, rất xanh.",
    note: "绿色 là danh từ (màu xanh lục), không đi với 很. Tính từ là 绿: 很绿. Cũng có thể nói 绿色的.",
  },
  {
    wrong: "中国的大街上到处充满了电动车。",
    a: "中国的大街上充满了电动车。",
    py: "Zhōngguó de dàjiē shang chōngmǎn le diàndòngchē.",
    vi: "Trên các đường phố Trung Quốc đầy ắp xe điện.",
    note: "充满 đã mang nghĩa đầy ắp khắp nơi, nên 到处 là thừa (lặp nghĩa). Bỏ 到处.",
  },
  {
    wrong: "我把房间干净了。",
    a: "我把房间打扫干净了。",
    py: "Wǒ bǎ fángjiān dǎsǎo gānjìng le.",
    vi: "Tôi đã dọn sạch phòng rồi.",
    note: "Câu chữ 把 cần có động từ: 把 + tân ngữ + động từ + bổ ngữ kết quả. 打扫 là động từ, 干净 làm bổ ngữ kết quả: 打扫干净.",
  },
  {
    wrong: "她毛病了，可是她不要去医院打打针。",
    a: "她病了，可是她不要去医院打打针。",
    py: "Tā bìng le, kěshì tā bú yào qù yīyuàn dǎdǎ zhēn.",
    vi: "Cô ấy bị bệnh rồi, nhưng cô ấy không muốn đến bệnh viện tiêm.",
    note: "毛病 là danh từ (bệnh, trục trặc), không dùng làm động từ. Động từ là 病 (bị bệnh). Bỏ 毛.",
  },
  {
    wrong: "这个星期末你想不想去旅行？",
    a: "这个周末你想不想去旅行？",
    py: "Zhège zhōumò nǐ xiǎng bu xiǎng qù lǚxíng?",
    vi: "Cuối tuần này bạn có muốn đi du lịch không?",
    note: "Tiếng Trung nói 周末 (cuối tuần), không nói 星期末. Đổi 星期末 thành 周末.",
  },
  {
    wrong: "我非常热爱我的女朋友。",
    a: "我非常爱我的女朋友。",
    py: "Wǒ fēicháng ài wǒ de nǚpéngyou.",
    vi: "Tôi rất yêu bạn gái tôi.",
    note: "热爱 dùng với đối tượng lớn lao, trừu tượng (祖国, 和平, 工作, 人民), không dùng cho người yêu. Với người thì nói 爱. Bỏ 热.",
  },
];

const EX8A: Sit[] = [
  {
    s: "我们热爱和平。",
    py: "Wǒmen rè'ài hépíng.",
    vi: "Chúng tôi yêu chuộng hòa bình.",
    hint: "Khi nói về chiến tranh và hòa bình, hoặc giới thiệu quan điểm của nhân dân nước mình trong buổi giao lưu với bạn bè quốc tế.",
  },
  {
    s: "真是“瑞雪兆丰年”啊！",
    py: "Zhēn shì “ruìxuě zhào fēngnián” a!",
    vi: "Đúng là “tuyết lành báo hiệu năm được mùa” nhỉ!",
    hint: "Khi thấy tuyết rơi đầu mùa đông (như ở Bắc Kinh) và mọi người vui mừng, hy vọng năm sau được mùa. Đây là câu nói quen thuộc về tuyết, liên quan đến bài khóa về bốn mùa.",
  },
  {
    s: "我真羡慕他。",
    py: "Wǒ zhēn xiànmù tā.",
    vi: "Tôi thật ngưỡng mộ anh ấy.",
    hint: "Khi thấy người khác có điều mình mong muốn (học giỏi, được đi du học, đi nhiều nơi, gia đình hạnh phúc) và mình bày tỏ sự ngưỡng mộ.",
  },
];

const EX8B: Say[] = [
  {
    q: "你和他/她在一个班学习了半年多，非常喜欢他/她。",
    qpy: "Nǐ hé tā zài yí ge bān xuéxí le bàn nián duō, fēicháng xǐhuan tā.",
    qvi: "Bạn và anh ấy/cô ấy học cùng lớp hơn nửa năm, rất thích anh ấy/cô ấy.",
    word: {
      zh: "爱上",
      py: "àishàng",
    },
    sample: "我和他在一个班学习了半年多，我爱上他了。",
    py: "Wǒ hé tā zài yí ge bān xuéxí le bàn nián duō, wǒ àishàng tā le.",
    vi: "Tôi và anh ấy học cùng lớp hơn nửa năm, tôi đã phải lòng anh ấy.",
    note: "爱上 + người = phải lòng, bắt đầu yêu ai. 上 chỉ trạng thái mới bắt đầu.",
  },
  {
    q: "你很喜欢一个地方/一份工作/一个学校。",
    qpy: "Nǐ hěn xǐhuan yí ge dìfang / yí fèn gōngzuò / yí ge xuéxiào.",
    qvi: "Bạn rất thích một nơi chốn / một công việc / một ngôi trường.",
    word: {
      zh: "向往",
      py: "xiàngwǎng",
    },
    sample: "我很向往北京的大学，希望将来能去那里学习。",
    py: "Wǒ hěn xiàngwǎng Běijīng de dàxué, xīwàng jiānglái néng qù nàlǐ xuéxí.",
    vi: "Tôi rất hướng tới các trường đại học ở Bắc Kinh, hy vọng sau này có thể đến đó học.",
    note: "向往 + nơi chốn / cuộc sống / công việc: khao khát hướng tới điều tốt đẹp mà mình chưa có.",
  },
];

const norm = (s: string) =>
  s.replace(/[（(][^）)]*[）)]/g, "").replace(/[^\p{L}\p{N}]/gu, "");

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
  "8": {
    t: "8. 情景表达",
    s: "Ngôn ngữ và tình huống (bài mở, sách không có đáp án, phần gợi ý do mình soạn)",
  },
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

// ===== Bài 3 (A, B, C) =====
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
                              "mx-1 min-w-[4.5rem] cursor-pointer appearance-none rounded px-2 py-0.5 text-center text-base focus:outline-none focus:ring-2 focus:ring-sky-300 " +
                              (!checked
                                ? "bg-sky-50 text-slate-900 hover:bg-sky-100"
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

// ===== Bài 5 =====
type Stat = "exact" | "word" | "none";

function FillInTab({ EX5 }: { EX5: Fill[] }) {
  const [txt, setTxt] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const statOf = (it: Fill, v: string): Stat => {
    const n = norm(v);
    if ([it.a, ...(it.alt ?? [])].some((x) => norm(x) === n)) return "exact";
    if (n.includes(norm(it.chk ?? it.word.zh))) return "word";
    return "none";
  };
  const stats = EX5.map((it, i) => statOf(it, txt[i] ?? ""));
  const exact = stats.filter((s) => s === "exact").length;
  const word = stats.filter((s) => s === "word").length;

  return (
    <div>
      <div className="space-y-3">
        {EX5.map((it, i) => {
          const parts = it.q.split("{}");
          const st = stats[i];
          return (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-sm text-slate-500">
                    Từ cần dùng:{" "}
                    <span className="rounded bg-sky-50 px-2 py-0.5 font-serif text-base text-sky-800">
                      {it.word.zh}
                    </span>{" "}
                    {it.word.py}
                  </p>
                  <p className="whitespace-pre-line font-serif text-lg leading-10 text-slate-900">
                    {parts[0]}
                    <input
                      value={txt[i] ?? ""}
                      readOnly={checked}
                      onChange={(e) => setTxt({ ...txt, [i]: e.target.value })}
                      placeholder="gõ câu trả lời"
                      className={
                        "mx-1 w-60 max-w-full border-0 border-b-2 bg-transparent px-1 text-center font-serif text-lg focus:outline-none " +
                        (!checked
                          ? "border-slate-300 focus:border-sky-500"
                          : st === "exact"
                            ? "border-emerald-500 text-emerald-800"
                            : st === "word"
                              ? "border-amber-400 text-amber-800"
                              : "border-rose-400 text-rose-800")
                      }
                    />
                    {parts[1]}
                  </p>
                  {checked && (
                    <div className="mt-3">
                      {st === "exact" && (
                        <p className="font-semibold text-emerald-700">
                          Khớp đáp án sách.
                        </p>
                      )}
                      {st === "word" && (
                        <p className="font-semibold text-amber-700">
                          Bạn đã dùng đúng từ nhưng câu khác đáp án sách.{" "}
                          <span className="font-normal text-slate-700">
                            Câu của bạn có thể vẫn đúng, hãy so với đáp án bên
                            dưới.
                          </span>
                        </p>
                      )}
                      {st === "none" && (
                        <p className="font-semibold text-rose-700">
                          Chưa đúng.{" "}
                          <span className="font-normal text-slate-700">
                            Câu cần có từ{" "}
                            <span className="font-serif">{it.word.zh}</span>.
                          </span>
                        </p>
                      )}
                      <p className="mt-1 text-slate-700">
                        Đáp án sách:{" "}
                        <span className="whitespace-pre-line font-serif text-lg text-slate-900">
                          {parts[0]}
                          <span className="font-bold text-sky-700">{it.a}</span>
                          {parts[1]}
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
        summary={`Khớp đáp án ${exact}/${EX5.length} câu${word > 0 ? ` · ${word} câu dùng đúng từ nhưng khác đáp án` : ""}`}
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

// ===== Bài 7 (từng câu một) =====
function FixTab({ EX7 }: { EX7: Fix[] }) {
  const n = EX7.length;
  const [order, setOrder] = useState<number[]>(EX7.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [texts, setTexts] = useState<Record<number, string>>({});
  const [status, setStatus] = useState<Record<number, "right" | "wrong">>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});

  const cur = order[pos];
  const it = EX7[cur];
  const text = texts[cur] ?? it.wrong;
  const right = Object.values(status).filter((s) => s === "right").length;
  const attempted = Object.keys(status).length;
  const showExplain = status[cur] === "right" || shown[cur];

  const check = () => {
    const ok = [it.a, ...(it.alt ?? [])].some((x) => norm(x) === norm(text));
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

        <p className="mb-1 text-sm font-medium text-slate-600">Câu sai</p>
        <p className="mb-4 rounded-md bg-rose-50 px-3 py-2 font-serif text-lg text-rose-900">
          {it.wrong}
        </p>

        <p className="mb-1 text-sm font-medium text-slate-600">
          Câu của bạn (sửa trực tiếp ở đây)
        </p>
        <input
          value={text}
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
            {norm(text) === norm(it.wrong)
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

// ===== Bài 8 (bài mở, bấm để xem đáp án mẫu) =====
function OpenTab({ EX8A, EX8B }: { EX8A: Sit[]; EX8B: Say[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const keys = [...EX8A.map((_, i) => `a${i}`), ...EX8B.map((_, i) => `b${i}`)];
  const allOpen = keys.every((k) => open[k]);
  const toggle = (k: string) => setOpen({ ...open, [k]: !open[k] });
  const setAll = (v: boolean) =>
    setOpen(Object.fromEntries(keys.map((k) => [k, v])));

  return (
    <div>
      <p className="mb-4 text-sm text-slate-600">
        Bài mở, không có đáp án cố định. Bấm vào từng câu để xem pinyin, bản
        dịch, đáp án mẫu và giải thích.
      </p>
      <button
        onClick={() => setAll(!allOpen)}
        className="mb-5 rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-600 hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400"
      >
        {allOpen ? "Ẩn tất cả" : "Hiện tất cả"}
      </button>

      <h3 className="mb-1 font-serif text-lg font-bold">
        1. 下列句子什么情景下说？
      </h3>
      <p className="mb-3 text-sm text-slate-600">
        Câu sau được nói trong tình huống nào?
      </p>
      <div className="space-y-3">
        {EX8A.map((it, i) => {
          const k = `a${i}`;
          return (
            <div
              key={k}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <button
                    onClick={() => toggle(k)}
                    className="w-full rounded text-left font-serif text-lg text-slate-900 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  >
                    {it.s}
                  </button>
                  {open[k] && (
                    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[15px] leading-7">
                      <p className="text-slate-500">{it.py}</p>
                      <p className="text-slate-700">{it.vi}</p>
                      <p className="rounded-md bg-sky-50 p-3 text-slate-800">
                        <span className="font-semibold">
                          Đáp án mẫu (tình huống):{" "}
                        </span>
                        {it.hint}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <h3 className="mb-1 mt-8 font-serif text-lg font-bold">
        2. 下列情景怎么说？
      </h3>
      <p className="mb-3 text-sm text-slate-600">
        Trong tình huống sau, bạn nói thế nào? Dùng từ trong ngoặc.
      </p>
      <div className="space-y-3">
        {EX8B.map((it, i) => {
          const k = `b${i}`;
          return (
            <div
              key={k}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <button
                    onClick={() => toggle(k)}
                    className="w-full rounded text-left font-serif text-lg text-slate-900 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  >
                    {it.q}
                    {it.word && (
                      <span className="ml-2 rounded bg-sky-50 px-2 py-0.5 text-base text-sky-800">
                        （{it.word.zh}）
                      </span>
                    )}
                  </button>
                  {open[k] && (
                    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[15px] leading-7">
                      <p className="text-slate-500">
                        {it.qpy}{" "}
                        {it.word && (
                          <span className="text-slate-400">({it.word.py})</span>
                        )}
                      </p>
                      <p className="text-slate-700">{it.qvi}</p>
                      <div className="rounded-md bg-sky-50 p-3">
                        <p className="text-slate-800">
                          <span className="font-semibold">Đáp án mẫu: </span>
                          <span className="font-serif text-lg font-bold text-sky-800">
                            {it.sample}
                          </span>
                        </p>
                        <p className="text-slate-500">{it.py}</p>
                        <p className="text-slate-700">{it.vi}</p>
                      </div>
                      <p className="rounded-md bg-slate-50 p-3 text-slate-800">
                        <span className="font-semibold">Giải thích: </span>
                        {it.note}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ===== Trang chính =====
const KEYS = ["3", "4", "5", "6", "7", "8"];

export default function Lesson3Quiz() {
  const [tab, setTab] = useState("3");

  const render = (k: string) => {
    if (k === "3") return <FillTab tab={TAB3} />;
    if (k === "4") return <FillInTab EX5={EX4} />;
    if (k === "5") return <FillInTab EX5={EX5} />;
    if (k === "6") return <ParaTab EX6={EX6} />;
    if (k === "7") return <FixTab EX7={EX7} />;
    return <OpenTab EX8A={EX8A} EX8B={EX8B} />;
  };

  return (
    <div className="min-h-screen px-4 text-slate-900">
      {/* <header className="mb-2">
        <p className="text-sm text-slate-500">
          汉语教程（第3版）第三册 上 · 第三课 北京的四季
        </p>
        <h1 className="mt-1 font-serif text-2xl font-bold">
          Bài tập 3 – 8 · Quiz
        </h1>
      </header>

      <div className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-200">
        {KEYS.map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={
              "-mb-px shrink-0 rounded-t-md border-b-2 px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 " +
              (k === tab
                ? "border-sky-600 bg-sky-50 text-sky-700"
                : "border-transparent text-slate-500 hover:text-slate-800")
            }
          >
            Bài {k}
          </button>
        ))}
      </div> */}
      <p className="mb-2 text-sm text-slate-500">
        汉语教程（第3版）第三册 上 · 第三课 北京的四季
      </p>

      <div className="mb-4 flex flex-wrap gap-2 bg-stone-50 py-3">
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
