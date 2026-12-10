import type {
  Gthnq5QuizFillItem as Fill,
  Gthnq5QuizCorrection as Fix,
  Gthnq5QuizParagraph as Para,
  Gthnq5QuizSayItemWithOptionalWord as Say,
  Gthnq5QuizSituation as Sit,
  Gthnq5QuizTab as Tab,
} from "@shared/types/gthnq5";

export const TAB3: Tab = {
  id: "3",
  label: "3",
  sub: "Chọn từ trong khung điền vào chỗ trống",
  options: [
    {
      zh: "课外",
      py: "kèwài",
    },
    {
      zh: "发",
      py: "fā",
    },
    {
      zh: "优美",
      py: "yōuměi",
    },
    {
      zh: "表示",
      py: "biǎoshì",
    },
    {
      zh: "柔和",
      py: "róuhé",
    },
    {
      zh: "放心",
      py: "fàngxīn",
    },
    {
      zh: "适应",
      py: "shìyìng",
    },
    {
      zh: "首",
      py: "shǒu",
    },
    {
      zh: "作用",
      py: "zuòyòng",
    },
    {
      zh: "预防",
      py: "yùfáng",
    },
    {
      zh: "分别",
      py: "fēnbié",
    },
    {
      zh: "好玩儿",
      py: "hǎowánr",
    },
  ],
  items: [
    {
      q: "我在这里一切都很好，请爸爸妈妈{}。",
      a: ["放心"],
      py: "Wǒ zài zhèlǐ yíqiè dōu hěn hǎo, qǐng bàba māma fàngxīn.",
      vi: "Ở đây mọi thứ của con đều tốt, xin bố mẹ cứ yên tâm.",
      note: "放心 = yên tâm. Cấu trúc 请 + người + 放心 dùng để trấn an người khác. 放心 là động từ ly hợp (放 + 心).",
    },
    {
      q: "我给你们{}过去了几张照片，是我在长城、颐和园照的。",
      a: ["发"],
      py: "Wǒ gěi nǐmen fā guòqù le jǐ zhāng zhàopiàn, shì wǒ zài Chángchéng, Yíhéyuán zhào de.",
      vi: "Con gửi cho bố mẹ mấy tấm ảnh, là ảnh con chụp ở Trường Thành và Di Hòa Viên.",
      note: "发 (gửi đi) + 过去 (bổ ngữ xu hướng): gửi đến chỗ người nhận (thư, ảnh, tin nhắn). 是…的 nhấn mạnh địa điểm chụp ảnh.",
    },
    {
      q: "我们班的学生，{}来自七个国家。",
      a: ["分别"],
      py: "Wǒmen bān de xuésheng, fēnbié láizì qī ge guójiā.",
      vi: "Học sinh lớp chúng tôi lần lượt đến từ bảy nước.",
      note: "分别 (phó từ) = lần lượt, mỗi người mỗi nơi. Đứng trước động từ: 分别来自…",
    },
    {
      q: "她不太喜欢参加这些{}活动。",
      a: ["课外"],
      py: "Tā bú tài xǐhuan cānjiā zhèxiē kèwài huódòng.",
      vi: "Cô ấy không thích tham gia những hoạt động ngoại khóa này.",
      note: "课外 = ngoài giờ học, làm định ngữ đứng trước danh từ: 课外活动 (hoạt động ngoại khóa), 课外书.",
    },
    {
      q: "她说话的声音很{}，很好听。",
      a: ["柔和"],
      py: "Tā shuōhuà de shēngyīn hěn róuhé, hěn hǎotīng.",
      vi: "Giọng nói của cô ấy rất dịu nhẹ, rất dễ nghe.",
      note: "柔和 = mềm mại, dịu nhẹ, dùng cho âm thanh, ánh sáng, động tác. 优美 thiên về vẻ đẹp thanh nhã của cảnh vật, tư thế.",
    },
    {
      q: "我们学校就在风景{}的西山下。",
      a: ["优美"],
      py: "Wǒmen xuéxiào jiù zài fēngjǐng yōuměi de Xīshān xià.",
      vi: "Trường chúng tôi nằm ngay dưới chân Tây Sơn có phong cảnh tuyệt đẹp.",
      note: "优美 = đẹp, thanh nhã. 风景优美 là cụm chủ vị làm định ngữ, thêm 的 để bổ nghĩa cho 西山.",
    },
    {
      q: "打太极拳可以锻炼身体，增强体质，{}疾病。",
      a: ["预防"],
      py: "Dǎ tàijíquán kěyǐ duànliàn shēntǐ, zēngqiáng tǐzhì, yùfáng jíbìng.",
      vi: "Tập thái cực quyền có thể rèn luyện cơ thể, tăng cường thể chất, phòng ngừa bệnh tật.",
      note: "预防 + danh từ (疾病, 感冒): phòng ngừa trước khi bệnh xảy ra.",
    },
    {
      q: "针灸和按摩对于这些慢性病有很好的治疗{}。",
      a: ["作用"],
      py: "Zhēnjiǔ hé ànmó duìyú zhèxiē mànxìngbìng yǒu hěn hǎo de zhìliáo zuòyòng.",
      vi: "Châm cứu và xoa bóp có tác dụng chữa trị rất tốt đối với những bệnh mạn tính này.",
      note: "作用 là danh từ (tác dụng): 有作用 / 没有作用 / 治疗作用.",
    },
    {
      q: "这是一{}非常有名的唐诗。",
      a: ["首"],
      py: "Zhè shì yì shǒu fēicháng yǒumíng de Tángshī.",
      vi: "Đây là một bài thơ Đường rất nổi tiếng.",
      note: "首 là lượng từ dùng cho thơ, bài hát: 一首诗, 一首歌.",
    },
    {
      q: "他一次又一次向我{}他喜欢我，可是我已经有男朋友了。",
      a: ["表示"],
      py: "Tā yí cì yòu yí cì xiàng wǒ biǎoshì tā xǐhuan wǒ, kěshì wǒ yǐjīng yǒu nánpéngyou le.",
      vi: "Anh ấy hết lần này đến lần khác bày tỏ với tôi là anh thích tôi, nhưng tôi đã có bạn trai rồi.",
      note: "向 + người + 表示 + nội dung: bày tỏ (tình cảm, thái độ, lòng cảm ơn) với ai.",
    },
    {
      q: "那是一个非常{}的地方，这个星期我们去那儿玩儿玩儿吧。",
      a: ["好玩儿"],
      py: "Nà shì yí ge fēicháng hǎowánr de dìfang, zhège xīngqī wǒmen qù nàr wánrwanr ba.",
      vi: "Đó là một nơi rất vui, tuần này chúng ta đến đó chơi nhé.",
      note: "好玩儿 = vui, thú vị (tính từ), đứng trước 的 để bổ nghĩa cho 地方.",
    },
    {
      q: "我还不{}这里的气候，冬天太冷，夏天太热。",
      a: ["适应"],
      py: "Wǒ hái bú shìyìng zhèlǐ de qìhòu, dōngtiān tài lěng, xiàtiān tài rè.",
      vi: "Tôi vẫn chưa thích nghi với khí hậu ở đây, mùa đông quá lạnh, mùa hè quá nóng.",
      note: "适应 + khí hậu, hoàn cảnh, cuộc sống: thích nghi, quen với. Phủ định: 不适应, 还不太适应.",
    },
  ],
};

export const EX4: Fill[] = [
  {
    q: "我刚来中国时，觉得{}。",
    word: {
      zh: "一切",
      py: "yíqiè",
    },
    a: "一切都不习惯",
    py: "Wǒ gāng lái Zhōngguó shí, juéde yíqiè dōu bù xíguàn.",
    vi: "Lúc mới đến Trung Quốc, tôi thấy cái gì cũng không quen.",
    note: "一切 (tất cả, mọi thứ) thường làm chủ ngữ và đi với 都: 一切都…",
    alt: ["一切都很不习惯"],
  },
  {
    q: "我们{}，也许能找到。",
    word: {
      zh: "分别",
      py: "fēnbié",
    },
    a: "分别找",
    py: "Wǒmen fēnbié zhǎo, yěxǔ néng zhǎodào.",
    vi: "Chúng ta chia nhau ra tìm, có lẽ sẽ tìm thấy.",
    note: "分别 + động từ: mỗi người một hướng, làm riêng ra. Ở đây là chia nhau đi tìm.",
  },
  {
    q: "{}，我才找到这个地方。",
    word: {
      zh: "靠",
      py: "kào",
    },
    a: "靠他指的路",
    py: "Kào tā zhǐ de lù, wǒ cái zhǎodào zhège dìfang.",
    vi: "Nhờ con đường anh ấy chỉ, tôi mới tìm được nơi này.",
    note: "靠 = dựa vào, nhờ vào. 靠 + danh từ/cụm từ đứng đầu câu nêu phương tiện, nguồn giúp đỡ. 才 nhấn mạnh phải nhờ đó mới được.",
    alt: ["靠他指的路我才找到"],
  },
  {
    q: "这个暑假我一定{}。",
    word: {
      zh: "各",
      py: "gè",
    },
    a: "会参加各种课外活动",
    py: "Zhège shǔjià wǒ yídìng huì cānjiā gèzhǒng kèwài huódòng.",
    vi: "Kỳ nghỉ hè này tôi nhất định sẽ tham gia đủ loại hoạt động ngoại khóa.",
    note: "各 + lượng từ/danh từ (各种, 各国, 各个): mỗi, các, đủ loại. 各种课外活动 = các loại hoạt động ngoại khóa.",
    alt: ["参加各种课外活动", "我一定会参加各种课外活动"],
  },
  {
    q: "{}打太极拳。",
    word: {
      zh: "每",
      py: "měi",
    },
    a: "每天他都去",
    py: "Měi tiān tā dōu qù dǎ tàijíquán.",
    vi: "Ngày nào anh ấy cũng đi tập thái cực quyền.",
    note: "每 + lượng từ/danh từ chỉ thời gian: 每天, 每个星期. Thường đi kèm 都 để nhấn mạnh ai cũng/lần nào cũng như vậy.",
    alt: ["他每天都去"],
  },
  {
    q: "他对我的帮助很大，我真应该{}。",
    word: {
      zh: "表示",
      py: "biǎoshì",
    },
    a: "表示感谢",
    py: "Tā duì wǒ de bāngzhù hěn dà, wǒ zhēn yīnggāi biǎoshì gǎnxiè.",
    vi: "Sự giúp đỡ của anh ấy đối với tôi rất lớn, tôi thật sự nên bày tỏ lòng cảm ơn.",
    note: "表示 + 感谢/满意/欢迎: bày tỏ thái độ, tình cảm. Có thể nói rõ đối tượng: 向他表示感谢.",
    alt: ["向他表示感谢", "表示感谢他"],
  },
];

export const EX5: Fill[] = [
  {
    q: "A：我只对新的东西感兴趣。你呢？\nB：我对这里的{}。",
    word: {
      zh: "一切",
      py: "yíqiè",
    },
    a: "一切都感兴趣",
    py: "A: Wǒ zhǐ duì xīn de dōngxi gǎn xìngqù. Nǐ ne? B: Wǒ duì zhèlǐ de yíqiè dōu gǎn xìngqù.",
    vi: "A: Tôi chỉ hứng thú với những thứ mới. Còn bạn? B: Tôi hứng thú với tất cả mọi thứ ở đây.",
    note: "对…感兴趣: hứng thú với… 一切 làm tân ngữ của 对 (这里的一切), sau đó 都 đứng trước 感兴趣.",
  },
  {
    q: "A：你们班的学生来自多少个国家？\nB：我们班的同学{}。",
    word: {
      zh: "分别",
      py: "fēnbié",
    },
    a: "分别来自七个国家",
    py: "A: Nǐmen bān de xuésheng láizì duōshao ge guójiā? B: Wǒmen bān de tóngxué fēnbié láizì qī ge guójiā.",
    vi: "A: Học sinh lớp bạn đến từ bao nhiêu nước? B: Các bạn lớp chúng tôi lần lượt đến từ bảy nước.",
    note: "分别来自…: mỗi bạn đến từ một nước khác nhau. Trả lời đúng trọng tâm câu hỏi: nêu số nước (七个国家).",
  },
  {
    q: "A：你觉得{}？\nB：很好。他讲得又清楚又有意思。",
    word: {
      zh: "讲课",
      py: "jiǎngkè",
    },
    a: "他讲课讲得好吗",
    py: "A: Nǐ juéde tā jiǎngkè jiǎng de hǎo ma? B: Hěn hǎo. Tā jiǎng de yòu qīngchu yòu yǒu yìsi.",
    vi: "A: Bạn thấy anh ấy giảng bài có hay không? B: Rất hay. Anh ấy giảng vừa rõ ràng vừa thú vị.",
    note: "讲课 là động từ ly hợp, khi có bổ ngữ trình độ phải lặp động từ: 讲课讲得好. Câu trả lời B (他讲得…) cũng gợi ý đúng cấu trúc này.",
    alt: ["他讲课讲得怎么样"],
  },
  {
    q: "A：中药{}？\nB：当然有作用。我的病就是喝中药以后才好的。",
    word: {
      zh: "作用",
      py: "zuòyòng",
    },
    a: "有作用吗",
    py: "A: Zhōngyào yǒu zuòyòng ma? B: Dāngrán yǒu zuòyòng. Wǒ de bìng jiùshì hē zhōngyào yǐhòu cái hǎo de.",
    vi: "A: Thuốc Đông y có tác dụng không? B: Đương nhiên có tác dụng. Bệnh của tôi chính là uống thuốc Đông y xong mới khỏi.",
    note: "有作用吗: hỏi có tác dụng hay không. Câu trả lời B nhắc lại 有作用 nên đáp án khớp: 中药有作用吗?",
    alt: ["有没有作用"],
  },
  {
    q: "A：出国以后才知道，还是在家好。\nB：可是，一个人不能{}。",
    word: {
      zh: "靠",
      py: "kào",
    },
    a: "一直靠父母",
    py: "A: Chūguó yǐhòu cái zhīdào, háishi zàijiā hǎo. B: Kěshì, yí ge rén bù néng yìzhí kào fùmǔ.",
    vi: "A: Ra nước ngoài rồi mới biết ở nhà vẫn tốt hơn. B: Nhưng mà, một người không thể mãi dựa vào bố mẹ.",
    note: "靠 + người = dựa dẫm vào ai. 一直 = luôn luôn, mãi. 不能一直靠父母 là lời khuyên phải tự lập.",
  },
  {
    q: "A：你把礼物送给她以后，{}？\nB：她很高兴，向我表示了感谢。",
    word: {
      zh: "表示",
      py: "biǎoshì",
    },
    a: "表示感谢了吗",
    py: "A: Nǐ bǎ lǐwù sòng gěi tā yǐhòu, biǎoshì gǎnxiè le ma? B: Tā hěn gāoxìng, xiàng wǒ biǎoshì le gǎnxiè.",
    vi: "A: Sau khi bạn tặng quà cho cô ấy, cô ấy có bày tỏ lời cảm ơn không? B: Cô ấy rất vui, đã bày tỏ lời cảm ơn với tôi.",
    note: "Hỏi dạng 表示感谢了吗 (có… chưa?). Câu B trả lời bằng 向我表示了感谢. Chủ ngữ 她 được lược vì ngữ cảnh đã rõ.",
    alt: ["她表示感谢了吗"],
  },
];

export const EX6: Para[] = [
  {
    sents: [
      {
        k: "A",
        t: "我们每个人的照片都记录了自己人生历程的一段时光，留下了生活的欢乐",
      },
      {
        k: "B",
        t: "一边看，一边回想照片上的那些人和事，回忆那过去的美好时光",
      },
      {
        k: "C",
        t: "因此，翻相册、看照片成了我生活中的一大乐趣",
      },
      {
        k: "D",
        t: "一拿起相册就要翻来翻去看半天",
      },
    ],
    a: "ACDB",
    full: "我们每个人的照片都记录了自己人生历程的一段时光，留下了生活的欢乐。因此，翻相册、看照片成了我生活中的一大乐趣。一拿起相册就要翻来翻去看半天。一边看，一边回想照片上的那些人和事，回忆那过去的美好时光。",
    py: "Wǒmen měi ge rén de zhàopiàn dōu jìlù le zìjǐ rénshēng lìchéng de yí duàn shíguāng, liúxià le shēnghuó de huānlè. Yīncǐ, fān xiàngcè, kàn zhàopiàn chéng le wǒ shēnghuó zhōng de yí dà lèqù. Yì náqǐ xiàngcè jiù yào fān lái fān qù kàn bàntiān. Yìbiān kàn, yìbiān huíxiǎng zhàopiàn shang de nàxiē rén hé shì, huíyì nà guòqù de měihǎo shíguāng.",
    vi: "Ảnh của mỗi chúng ta đều ghi lại một đoạn thời gian của hành trình cuộc đời, lưu giữ niềm vui cuộc sống. Vì vậy, lật album, xem ảnh trở thành một niềm vui lớn trong cuộc sống của tôi. Cứ cầm album lên là lật đi lật lại xem rất lâu. Vừa xem vừa nhớ lại những người và việc trong ảnh, hồi tưởng khoảng thời gian tươi đẹp đã qua.",
    note: "A nêu nhận định chung về ảnh. C có 因此 (vì vậy) nên là kết luận rút ra từ A. D (一拿起…就…) mô tả biểu hiện cụ thể của niềm vui đó. B (一边看，一边回想) nối tiếp hành động xem ảnh ở D.",
  },
  {
    sents: [
      {
        k: "A",
        t: "所以说语言是社会交际的工具",
      },
      {
        k: "B",
        t: "没有社会生活就不会有语言",
      },
      {
        k: "C",
        t: "语言是在社会生活中产生的",
      },
      {
        k: "D",
        t: "人在社会生活中跟别人交往需要语言",
      },
      {
        k: "E",
        t: "你要想把一种语言学好，就要勇敢地去用语言跟别人交际",
      },
    ],
    a: "CBDAE",
    full: "语言是在社会生活中产生的。没有社会生活就不会有语言。人在社会生活中跟别人交往需要语言。所以说语言是社会交际的工具。你要想把一种语言学好，就要勇敢地去用语言跟别人交际。",
    py: "Yǔyán shì zài shèhuì shēnghuó zhōng chǎnshēng de. Méiyǒu shèhuì shēnghuó jiù bú huì yǒu yǔyán. Rén zài shèhuì shēnghuó zhōng gēn biérén jiāowǎng xūyào yǔyán. Suǒyǐ shuō yǔyán shì shèhuì jiāojì de gōngjù. Nǐ yào xiǎng bǎ yì zhǒng yǔyán xuéhǎo, jiù yào yǒnggǎn de qù yòng yǔyán gēn biérén jiāojì.",
    vi: "Ngôn ngữ được sinh ra trong đời sống xã hội. Không có đời sống xã hội thì sẽ không có ngôn ngữ. Con người giao tiếp với người khác trong đời sống xã hội cần có ngôn ngữ. Cho nên nói ngôn ngữ là công cụ giao tiếp xã hội. Nếu bạn muốn học tốt một ngôn ngữ thì phải mạnh dạn dùng ngôn ngữ để giao tiếp với người khác.",
    note: "C nêu luận điểm về nguồn gốc ngôn ngữ, B nói lại từ mặt phủ định, D nêu nhu cầu của con người. A có 所以说 là kết luận rút ra từ các câu trước. E là lời khuyên cho người học, đặt cuối cùng.",
  },
];

export const EX7: Fix[] = [
  {
    wrong: "一切的困难我都不怕。",
    a: "一切困难我都不怕。",
    py: "Yíqiè kùnnan wǒ dōu bú pà.",
    vi: "Mọi khó khăn tôi đều không sợ.",
    note: "一切 làm định ngữ thì đứng thẳng trước danh từ, không thêm 的: 一切困难, 一切问题. Bỏ 的.",
  },
  {
    wrong: "我昨天表示她别去，可是今天她还是去了。",
    a: "我昨天叫她别去，可是今天她还是去了。",
    py: "Wǒ zuótiān jiào tā bié qù, kěshì jīntiān tā háishi qù le.",
    vi: "Hôm qua tôi bảo cô ấy đừng đi, nhưng hôm nay cô ấy vẫn đi.",
    note: "表示 là bày tỏ thái độ, tình cảm, ý kiến, không dùng với nghĩa bảo ai làm gì. Muốn bảo/khuyên ai thì dùng 叫/让 + người + động từ.",
    alt: ["我昨天让她别去，可是今天她还是去了。"],
  },
  {
    wrong: "他每天早上在公园里打太极拳和气功。",
    a: "他每天早上在公园里打太极拳和练气功。",
    py: "Tā měi tiān zǎoshang zài gōngyuán li dǎ tàijíquán hé liàn qìgōng.",
    vi: "Mỗi sáng anh ấy tập thái cực quyền và khí công ở công viên.",
    note: "Động từ phải hợp với tân ngữ: 打太极拳 nhưng 练气功 (không nói 打气功). Nối hai cụm động tân bằng 和 thì mỗi cụm cần động từ riêng.",
  },
  {
    wrong: "各个国都有不同的习惯和想法。",
    a: "各个国家的人都有不同的习惯和想法。",
    py: "Gè ge guójiā de rén dōu yǒu bùtóng de xíguàn hé xiǎngfǎ.",
    vi: "Người ở mỗi nước đều có thói quen và suy nghĩ khác nhau.",
    note: "Hai lỗi: 国 không đứng một mình mà phải là 国家; và 习惯, 想法 là của con người nên chủ ngữ phải là 各个国家的人.",
  },
  {
    wrong: "我躺在床上翻来倒去不睡着。",
    a: "我躺在床上翻来覆去睡不着。",
    py: "Wǒ tǎng zài chuáng shang fān lái fù qù shuì bu zháo.",
    vi: "Tôi nằm trên giường trằn trọc không ngủ được.",
    note: "翻来覆去 là thành ngữ cố định (trằn trọc, lật qua lật lại), không phải 翻来倒去. Phủ định khả năng là 睡不着, không nói 不睡着.",
  },
  {
    wrong: "我把这里的美景拍照了下来。",
    a: "我把这里的美景拍了下来。",
    py: "Wǒ bǎ zhèlǐ de měijǐng pāi le xiàlái.",
    vi: "Tôi đã chụp lại cảnh đẹp ở đây.",
    note: "拍下来 (chụp lại) đã đủ nghĩa. 拍照 là động từ ly hợp, không thể đi cùng 把 + tân ngữ và bổ ngữ 下来. Bỏ 照.",
    alt: ["我把这里的美景拍下来了。"],
  },
];

export const EX8A: Sit[] = [
  {
    s: "这就是我要告诉你的一切。",
    py: "Zhè jiùshì wǒ yào gàosu nǐ de yíqiè.",
    vi: "Đây chính là tất cả những gì tôi muốn nói với bạn.",
    hint: "Khi bạn vừa kể xong một chuyện dài (một trải nghiệm, một lời giải thích) và muốn nói rằng đó là toàn bộ điều mình định nói, không còn gì giấu thêm.",
  },
  {
    s: "我还不太适应。",
    py: "Wǒ hái bú tài shìyìng.",
    vi: "Tôi vẫn chưa quen lắm.",
    hint: "Khi mới đến một môi trường mới (đến Trung Quốc, đổi nơi ở) và có người hỏi bạn đã quen với khí hậu, đồ ăn, cuộc sống ở đó chưa.",
  },
];

export const EX8B: Say[] = [
  {
    q: "说一下儿太极拳的动作。",
    qpy: "Shuō yíxiàr tàijíquán de dòngzuò.",
    qvi: "Nói qua về các động tác của thái cực quyền.",
    sample: "太极拳的动作柔和、缓慢，很优美，也很舒展。",
    py: "Tàijíquán de dòngzuò róuhé, huǎnmàn, hěn yōuměi, yě hěn shūzhǎn.",
    vi: "Động tác của thái cực quyền mềm mại, chậm rãi, rất đẹp và uyển chuyển.",
    note: "Dùng các cụm trong phần luyện từ đầu bài: 动作柔和, 动作缓慢, 动作优美, 动作舒展.",
  },
  {
    q: "说明打太极拳的作用。",
    qpy: "Shuōmíng dǎ tàijíquán de zuòyòng.",
    qvi: "Nói rõ tác dụng của việc tập thái cực quyền.",
    sample:
      "打太极拳可以锻炼身体，增强体质，预防疾病，对慢性病也有很好的作用。",
    py: "Dǎ tàijíquán kěyǐ duànliàn shēntǐ, zēngqiáng tǐzhì, yùfáng jíbìng, duì mànxìngbìng yě yǒu hěn hǎo de zuòyòng.",
    vi: "Tập thái cực quyền có thể rèn luyện cơ thể, tăng cường thể chất, phòng bệnh, và cũng có tác dụng tốt đối với các bệnh mạn tính.",
    note: "Dùng 预防疾病, 有作用 (từ bài 3) và các cụm 锻炼身体, 增强体质 trong bài khóa.",
  },
];

export const TITLES: Record<string, { t: string; s: string }> = {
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

export const KEYS = ["3", "4", "5", "6", "7", "8"];
