"use client";

import { JSX, useMemo, useState } from "react";

// ===== DỮ LIỆU =====
type E = { id: string; sec: string; h: string; p: string; v: string };
// h: {từ khoá} = highlight · "/" = ranh giới cụm · # = bài đặt từ · * = câu sai · ~ = chỉ hiện ở tab 词语用法
const SEC: { k: string; t: string; e: string }[] = [
  {
    k: "na",
    t: "拿 ná (介)",
    e: "拿 (giới từ) dùng để dẫn ra đối tượng: cấu trúc “拿 + danh từ + 来 + động từ” biểu thị nêu chủ đề từ một phương diện nào đó. Động từ chỉ giới hạn ở 说、看、讲 hoặc 比、比较、分析…",
  },
  {
    k: "xia",
    t: "动词 + 下",
    e: "动词 + 下 có hai nghĩa thường dùng: (1) biểu thị động tác hoàn thành và có ý tách rời, cởi ra; (2) biểu thị người hoặc vật theo động tác từ chỗ cao xuống chỗ thấp, hoặc rời khỏi chỗ cao, đến chỗ thấp.",
  },
  {
    k: "shang",
    t: "动词 + 上",
    e: "动词 + 上 có hai nghĩa thường dùng: (1) biểu thị động tác có kết quả, đôi khi có nghĩa khép lại, hợp lại; (2) biểu thị người hoặc vật theo động tác từ chỗ thấp lên chỗ cao, hoặc đạt được mục đích nhất định.",
  },
  {
    k: "dm",
    t: "多么 duōme (副)",
    e: "多么 (phó từ) biết bao, nhường nào: thường dùng trong câu cảm thán, biểu thị mức độ rất cao; cách dùng cơ bản giống phó từ 多 (nên “多么 / 多” đều nói được).",
  },
  {
    k: "yx",
    t: "也许 yěxǔ (副)",
    e: "也许 (phó từ) có lẽ, có thể: biểu thị phỏng đoán hoặc không chắc chắn; thường đặt trước động từ, tính từ hoặc chủ ngữ làm trạng ngữ.",
  },
];
const S: E[] = [
  {
    id: "na1",
    sec: "na",
    h: "中国的大部分地区,/一年都有/春、夏、秋、冬/四个季节。/就/{拿}/首都北京/来说吧,/就和/全国大部分地区/一样,/有/春、夏、秋、冬/四个季节。",
    p: "Zhōngguó de dà bùfen dìqū, yì nián dōu yǒu chūn, xià, qiū, dōng sì ge jìjié. Jiù ná shǒudū Běijīng lái shuō ba, jiù hé quánguó dà bùfen dìqū yíyàng, yǒu chūn, xià, qiū, dōng sì ge jìjié.",
    v: "Phần lớn các vùng của Trung Quốc một năm đều có bốn mùa xuân, hạ, thu, đông. Cứ lấy thủ đô Bắc Kinh mà nói, giống như phần lớn các vùng trong cả nước, có bốn mùa xuân, hạ, thu, đông.",
  },
  {
    id: "na2",
    sec: "na",
    h: "汉语的一些语法/对于/外国学习者/是/比较难的,/{拿}/“了”和“把”字句的用法/来说,/很多人/虽然学了,/但是/还是/不知道/怎么用。",
    p: "Hànyǔ de yìxiē yǔfǎ duìyú wàiguó xuéxízhě shì bǐjiào nán de, ná “le” hé “bǎ” zì jù de yòngfǎ lái shuō, hěn duō rén suīrán xué le, dànshì hái shì bù zhīdào zěnme yòng.",
    v: "Một số ngữ pháp tiếng Hán khá khó đối với người nước ngoài học; lấy cách dùng của “了” và câu chữ “把” mà nói, nhiều người tuy đã học nhưng vẫn không biết dùng thế nào.",
  },
  {
    id: "na3",
    sec: "na",
    h: "#中国这些年发展很快,/{拿}/人们的生活水平/来说,/比过去/有很大的提高。",
    p: "Zhōngguó zhèxiē nián fāzhǎn hěn kuài, ná rénmen de shēnghuó shuǐpíng lái shuō, bǐ guòqù yǒu hěn dà de tígāo.",
    v: "Mấy năm nay Trung Quốc phát triển rất nhanh, lấy mức sống của người dân mà nói, so với trước đây đã được nâng cao rất nhiều.",
  },
  {
    id: "xia1",
    sec: "xia",
    h: "一到春天,/人们都/{脱下}/冬衣,/换上/春装。",
    p: "Yí dào chūntiān, rénmen dōu tuōxià dōngyī, huànshàng chūnzhuāng.",
    v: "Hễ đến mùa xuân, mọi người đều cởi áo mùa đông, thay sang quần áo mùa xuân.",
  },
  {
    id: "xia2",
    sec: "xia",
    h: "她/一进屋/就/{脱下}/皮鞋,/换上/拖鞋。",
    p: "Tā yí jìn wū jiù tuōxià píxié, huànshàng tuōxié.",
    v: "Cô ấy vừa vào nhà là cởi giày da ra, thay dép lê.",
  },
  {
    id: "xia3",
    sec: "xia",
    h: "请/同学们/快/{坐下},/我们/上课了。",
    p: "Qǐng tóngxuémen kuài zuòxià, wǒmen shàngkè le.",
    v: "Mời các bạn học mau ngồi xuống, chúng ta vào học rồi.",
  },
  {
    id: "xia4",
    sec: "xia",
    h: "她/感动得/{流下}了/眼泪。",
    p: "Tā gǎndòng de liúxià le yǎnlèi.",
    v: "Cô ấy cảm động đến rơi nước mắt.",
  },
  {
    id: "xia5",
    sec: "xia",
    h: "我们/从这里/{走下}/山去/吧。",
    p: "Wǒmen cóng zhèlǐ zǒuxià shān qù ba.",
    v: "Chúng ta từ đây đi xuống núi nhé.",
  },
  {
    id: "xia6",
    sec: "xia",
    h: "他/{跳下}/水去/把孩子/救了/上来。",
    p: "Tā tiàoxià shuǐ qù bǎ háizi jiù le shànglái.",
    v: "Anh ấy nhảy xuống nước cứu đứa trẻ lên.",
  },
  {
    id: "su1",
    sec: "shang",
    h: "一到春天,/人们都/脱下/冬衣,/{换上}/春装。",
    p: "Yí dào chūntiān, rénmen dōu tuōxià dōngyī, huànshàng chūnzhuāng.",
    v: "Hễ đến mùa xuân, mọi người đều cởi áo mùa đông, thay sang quần áo mùa xuân.",
  },
  {
    id: "su2",
    sec: "shang",
    h: "刚来时/不习惯,/一年后/她已经/{爱上}了/这个地方,/不愿意/离开了。",
    p: "Gāng lái shí bù xíguàn, yì nián hòu tā yǐjīng àishàng le zhège dìfang, bú yuànyì líkāi le.",
    v: "Lúc mới đến chưa quen, một năm sau cô ấy đã yêu nơi này, không muốn rời đi nữa.",
  },
  {
    id: "su3",
    sec: "shang",
    h: "我/把窗户/{关上},/锁上门,/咱们/就走。",
    p: "Wǒ bǎ chuānghu guānshàng, suǒshàng mén, zánmen jiù zǒu.",
    v: "Tôi đóng cửa sổ, khóa cửa lại, rồi chúng ta đi.",
  },
  {
    id: "su4",
    sec: "shang",
    h: "他/提着书/{爬上}了/十楼。",
    p: "Tā tí zhe shū páshàng le shí lóu.",
    v: "Anh ấy xách sách leo lên tầng mười.",
  },
  {
    id: "su5",
    sec: "shang",
    h: "我看见/他/{骑上}/自行车/出去了。",
    p: "Wǒ kànjiàn tā qíshàng zìxíngchē chūqù le.",
    v: "Tôi thấy anh ấy lên xe đạp đi ra ngoài rồi.",
  },
  {
    id: "su6",
    sec: "shang",
    h: "她/今年/终于/{考上}了/大学。",
    p: "Tā jīnnián zhōngyú kǎoshàng le dàxué.",
    v: "Năm nay cô ấy cuối cùng đã thi đỗ đại học.",
  },
  {
    id: "dm1",
    sec: "dm",
    h: "要是/你/能到/天安门广场/去看看,/就会知道,/这个古老的国家/如今/显得/{多么}/年轻。",
    p: "Yàoshi nǐ néng dào Tiān’ānmén Guǎngchǎng qù kànkan, jiù huì zhīdào, zhège gǔlǎo de guójiā rújīn xiǎnde duōme niánqīng.",
    v: "Nếu bạn có thể đến quảng trường Thiên An Môn xem thử, sẽ biết đất nước cổ xưa này ngày nay trông trẻ trung biết bao.",
  },
  {
    id: "dm2",
    sec: "dm",
    h: "#你去了就会知道,/那里的风景/有/{多么}/美。",
    p: "Nǐ qù le jiù huì zhīdào, nàlǐ de fēngjǐng yǒu duōme měi.",
    v: "Bạn đến đó sẽ biết, phong cảnh ở đó đẹp biết bao.",
  },
  {
    id: "dm2b",
    sec: "dm",
    h: "~你去了就会知道,那里的风景有{多}美。",
    p: "Nǐ qù le jiù huì zhīdào, nàlǐ de fēngjǐng yǒu duō měi.",
    v: "Cách nói khác của câu trên: dùng 多 thay cho 多么.",
  },
  {
    id: "dm3",
    sec: "dm",
    h: "{多么}/有意思/啊!",
    p: "Duōme yǒu yìsi a!",
    v: "Thú vị biết bao!",
  },
  {
    id: "dm3b",
    sec: "dm",
    h: "~{多}有意思啊!",
    p: "Duō yǒu yìsi a!",
    v: "Cách nói khác của câu trên: dùng 多 thay cho 多么.",
  },
  {
    id: "dm4",
    sec: "dm",
    h: "#能出国学习/{多么}/不容易啊!",
    p: "Néng chūguó xuéxí duōme bù róngyì a!",
    v: "Được ra nước ngoài học tập thật là không dễ dàng biết bao!",
  },
  {
    id: "dm4b",
    sec: "dm",
    h: "~能出国学习{多}不容易啊!",
    p: "Néng chūguó xuéxí duō bù róngyì a!",
    v: "Cách nói khác của câu trên: dùng 多 thay cho 多么.",
  },
  {
    id: "yx1",
    sec: "yx",
    h: "#来了以后,/{也许}/你会爱上这个美丽的城市,/爱上这些热情友好的人们。",
    p: "Lái le yǐhòu, yěxǔ nǐ huì àishàng zhège měilì de chéngshì, àishàng zhèxiē rèqíng yǒuhǎo de rénmen.",
    v: "Sau khi đến, có lẽ bạn sẽ yêu thành phố xinh đẹp này, yêu những con người nhiệt tình thân thiện này.",
  },
  {
    id: "yx2",
    sec: "yx",
    h: "#别着急,/再好好儿找找,/{也许}/能找到。",
    p: "Bié zháojí, zài hǎohāor zhǎozhao, yěxǔ néng zhǎodào.",
    v: "Đừng vội, tìm kỹ thêm lần nữa, có lẽ sẽ tìm thấy.",
  },
  {
    id: "yx3",
    sec: "yx",
    h: "#喝了吧,/把这些中药喝了,/你的病/{也许}/就好了。",
    p: "Hē le ba, bǎ zhèxiē zhōngyào hē le, nǐ de bìng yěxǔ jiù hǎo le.",
    v: "Uống đi, uống hết số thuốc bắc này, có lẽ bệnh của bạn sẽ khỏi.",
  },
  {
    id: "yx4",
    sec: "yx",
    h: "#到现在他还没来,/{也许}/就不来了,/我们不要等他了。",
    p: "Dào xiànzài tā hái méi lái, yěxǔ jiù bù lái le, wǒmen bú yào děng tā le.",
    v: "Đến giờ anh ấy vẫn chưa đến, có lẽ không đến nữa, chúng ta đừng đợi anh ấy nữa.",
  },
];
const MC: ([string, string] | [string, string, string, string])[] = [
  ["na1", "把|被|也许"],
  ["na2", "把|被|也许"],
  ["na3", "把|被|多么"],
  ["xia1", "脱上|脱出|脱进"],
  ["xia2", "脱上|脱出|脱进"],
  ["xia3", "坐出|坐进|坐开"],
  ["xia4", "流上|流进|流开"],
  ["xia5", "走出|走开|走住"],
  ["xia6", "跳上|跳开|跳住"],
  ["su1", "换出|换进|换开"],
  ["su2", "爱下|爱出|爱开"],
  ["su3", "关下|关出|关开"],
  ["su4", "爬出|爬开|爬住"],
  ["su5", "骑下|骑开|骑住"],
  ["su6", "考下|考出|考开"],
  ["dm1", "也许|拿|被"],
  ["dm2", "也许|拿|被"],
  ["dm3", "拿|被|把"],
  ["dm4", "拿|被|把"],
  ["yx1", "多么|拿|被"],
  ["yx2", "多么|拿|被"],
  ["yx3", "多么|拿|被"],
  ["yx4", "多么|拿|被"],
];
const FIX: [string, string, string, string?][] = [
  [
    "中国的大部分地区,一年都有春、夏、秋、冬四个季节。就首都北京拿来说吧,就和全国大部分地区一样,有春、夏、秋、冬四个季节。",
    "Cấu trúc đúng là “拿 + danh từ + 来说”: 拿首都北京来说.",
    "na1",
  ],
  [
    "汉语的一些语法对于外国学习者是比较难的,“了”和“把”字句的用法拿来说,很多人虽然学了,但是还是不知道怎么用。",
    "“拿” đứng trước danh từ rồi mới đến 来说: 拿“了”和“把”字句的用法来说.",
    "na2",
  ],
  [
    "中国这些年发展很快,人们的生活水平拿来说,比过去有很大的提高。",
    "“拿” đứng trước danh từ: 拿人们的生活水平来说.",
    "na3",
  ],
  [
    "一到春天,人们都下脱冬衣,换上春装。",
    "“下” là bổ ngữ xu hướng, đứng sau động từ: 脱下.",
    "xia1",
  ],
  ["她一进屋就下脱皮鞋,换上拖鞋。", "“下” đứng sau động từ: 脱下皮鞋.", "xia2"],
  ["请同学们快下坐,我们上课了。", "“下” đứng sau động từ: 坐下.", "xia3"],
  ["她感动得下流了眼泪。", "“下” đứng sau động từ: 流下了眼泪.", "xia4"],
  ["我们从这里下走山去吧。", "“下” đứng sau động từ: 走下山去.", "xia5"],
  ["他下跳水去把孩子救了上来。", "“下” đứng sau động từ: 跳下水去.", "xia6"],
  [
    "一到春天,人们都脱下冬衣,上换春装。",
    "“上” đứng sau động từ: 换上春装.",
    "su1",
  ],
  [
    "刚来时不习惯,一年后她已经上爱了这个地方,不愿意离开了。",
    "“上” đứng sau động từ: 爱上了这个地方.",
    "su2",
  ],
  ["我把窗户上关,锁上门,咱们就走。", "“上” đứng sau động từ: 关上.", "su3"],
  ["他提着书上爬了十楼。", "“上” đứng sau động từ: 爬上了十楼.", "su4"],
  ["我看见他上骑自行车出去了。", "“上” đứng sau động từ: 骑上自行车.", "su5"],
  ["她今年终于上考了大学。", "“上” đứng sau động từ: 考上了大学.", "su6"],
  [
    "要是你能到天安门广场去看看,就会知道,这个古老的国家如今显得年轻多么。",
    "“多么” đứng trước tính từ: 多么年轻.",
    "dm1",
  ],
  [
    "你去了就会知道,那里的风景有美多么。",
    "“多么” đứng trước tính từ: 有多么美 (hoặc 有多美).",
    "dm2",
    "你去了就会知道,那里的风景有多么美。|你去了就会知道,那里的风景有多美。",
  ],
  [
    "有意思多么啊!",
    "“多么” đứng trước tính từ: 多么有意思啊! (hoặc 多有意思啊!)",
    "dm3",
    "多么有意思啊!|多有意思啊!",
  ],
  [
    "能出国学习不容易多么啊!",
    "“多么” đứng trước tính từ: 多么不容易啊! (hoặc 多不容易啊!)",
    "dm4",
    "能出国学习多么不容易啊!|能出国学习多不容易啊!",
  ],
  [
    "来了以后,你会爱上也许这个美丽的城市,爱上这些热情友好的人们。",
    "“也许” đứng trước động từ, tính từ hoặc chủ ngữ làm trạng ngữ: 也许你会爱上…",
    "yx1",
  ],
  [
    "别着急,再好好儿找找,能找到也许。",
    "“也许” đứng trước vị ngữ: 也许能找到.",
    "yx2",
  ],
  [
    "喝了吧,把这些中药喝了,你的病就好了也许。",
    "“也许” đứng trước vị ngữ: 你的病也许就好了.",
    "yx3",
  ],
  [
    "到现在他还没来,就不来了也许,我们不要等他了。",
    "“也许” đứng trước vị ngữ: 也许就不来了.",
    "yx4",
  ],
];

// ===== DANH SÁCH TAB DỊCH (dùng cho code cũ) — mỗi nhóm = 1 điểm ngữ pháp =====
export const P: [string, string, string][][] = [
  [
    [
      "中国的大部分地区,一年都有春、夏、秋、冬四个季节。就{1|拿}首都北京来说吧,就和全国大部分地区一样,有春、夏、秋、冬四个季节。",
      "Zhōngguó de dà bùfen dìqū, yì nián dōu yǒu chūn, xià, qiū, dōng sì ge jìjié. Jiù ná shǒudū Běijīng lái shuō ba, jiù hé quánguó dà bùfen dìqū yíyàng, yǒu chūn, xià, qiū, dōng sì ge jìjié.",
      "Phần lớn các vùng của Trung Quốc một năm đều có bốn mùa xuân, hạ, thu, đông. Cứ lấy thủ đô Bắc Kinh mà nói, giống như phần lớn các vùng trong cả nước, có bốn mùa xuân, hạ, thu, đông.",
    ],
    [
      "汉语的一些语法对于外国学习者是比较难的,{1|拿}“了”和“把”字句的用法来说,很多人虽然学了,但是还是不知道怎么用。",
      "Hànyǔ de yìxiē yǔfǎ duìyú wàiguó xuéxízhě shì bǐjiào nán de, ná “le” hé “bǎ” zì jù de yòngfǎ lái shuō, hěn duō rén suīrán xué le, dànshì hái shì bù zhīdào zěnme yòng.",
      "Một số ngữ pháp tiếng Hán khá khó đối với người nước ngoài học; lấy cách dùng của “了” và câu chữ “把” mà nói, nhiều người tuy đã học nhưng vẫn không biết dùng thế nào.",
    ],
    [
      "中国这些年发展很快,{1|拿}人们的生活水平来说,比过去有很大的提高。",
      "Zhōngguó zhèxiē nián fāzhǎn hěn kuài, ná rénmen de shēnghuó shuǐpíng lái shuō, bǐ guòqù yǒu hěn dà de tígāo.",
      "Mấy năm nay Trung Quốc phát triển rất nhanh, lấy mức sống của người dân mà nói, so với trước đây đã được nâng cao rất nhiều.",
    ],
  ],
  [
    [
      "一到春天,人们都{1|脱下}冬衣,换上春装。",
      "Yí dào chūntiān, rénmen dōu tuōxià dōngyī, huànshàng chūnzhuāng.",
      "Hễ đến mùa xuân, mọi người đều cởi áo mùa đông, thay sang quần áo mùa xuân.",
    ],
    [
      "她一进屋就{1|脱下}皮鞋,换上拖鞋。",
      "Tā yí jìn wū jiù tuōxià píxié, huànshàng tuōxié.",
      "Cô ấy vừa vào nhà là cởi giày da ra, thay dép lê.",
    ],
    [
      "请同学们快{1|坐下},我们上课了。",
      "Qǐng tóngxuémen kuài zuòxià, wǒmen shàngkè le.",
      "Mời các bạn học mau ngồi xuống, chúng ta vào học rồi.",
    ],
    [
      "她感动得{1|流下}了眼泪。",
      "Tā gǎndòng de liúxià le yǎnlèi.",
      "Cô ấy cảm động đến rơi nước mắt.",
    ],
    [
      "我们从这里{1|走下}山去吧。",
      "Wǒmen cóng zhèlǐ zǒuxià shān qù ba.",
      "Chúng ta từ đây đi xuống núi nhé.",
    ],
    [
      "他{1|跳下}水去把孩子救了上来。",
      "Tā tiàoxià shuǐ qù bǎ háizi jiù le shànglái.",
      "Anh ấy nhảy xuống nước cứu đứa trẻ lên.",
    ],
  ],
  [
    [
      "一到春天,人们都脱下冬衣,{1|换上}春装。",
      "Yí dào chūntiān, rénmen dōu tuōxià dōngyī, huànshàng chūnzhuāng.",
      "Hễ đến mùa xuân, mọi người đều cởi áo mùa đông, thay sang quần áo mùa xuân.",
    ],
    [
      "刚来时不习惯,一年后她已经{1|爱上}了这个地方,不愿意离开了。",
      "Gāng lái shí bù xíguàn, yì nián hòu tā yǐjīng àishàng le zhège dìfang, bú yuànyì líkāi le.",
      "Lúc mới đến chưa quen, một năm sau cô ấy đã yêu nơi này, không muốn rời đi nữa.",
    ],
    [
      "我把窗户{1|关上},锁上门,咱们就走。",
      "Wǒ bǎ chuānghu guānshàng, suǒshàng mén, zánmen jiù zǒu.",
      "Tôi đóng cửa sổ, khóa cửa lại, rồi chúng ta đi.",
    ],
    [
      "他提着书{1|爬上}了十楼。",
      "Tā tí zhe shū páshàng le shí lóu.",
      "Anh ấy xách sách leo lên tầng mười.",
    ],
    [
      "我看见他{1|骑上}自行车出去了。",
      "Wǒ kànjiàn tā qíshàng zìxíngchē chūqù le.",
      "Tôi thấy anh ấy lên xe đạp đi ra ngoài rồi.",
    ],
    [
      "她今年终于{1|考上}了大学。",
      "Tā jīnnián zhōngyú kǎoshàng le dàxué.",
      "Năm nay cô ấy cuối cùng đã thi đỗ đại học.",
    ],
  ],
  [
    [
      "要是你能到天安门广场去看看,就会知道,这个古老的国家如今显得{1|多么}年轻。",
      "Yàoshi nǐ néng dào Tiān’ānmén Guǎngchǎng qù kànkan, jiù huì zhīdào, zhège gǔlǎo de guójiā rújīn xiǎnde duōme niánqīng.",
      "Nếu bạn có thể đến quảng trường Thiên An Môn xem thử, sẽ biết đất nước cổ xưa này ngày nay trông trẻ trung biết bao.",
    ],
    [
      "你去了就会知道,那里的风景有{1|多么}美。",
      "Nǐ qù le jiù huì zhīdào, nàlǐ de fēngjǐng yǒu duōme měi.",
      "Bạn đến đó sẽ biết, phong cảnh ở đó đẹp biết bao.",
    ],
    ["{1|多么}有意思啊!", "Duōme yǒu yìsi a!", "Thú vị biết bao!"],
    [
      "能出国学习{1|多么}不容易啊!",
      "Néng chūguó xuéxí duōme bù róngyì a!",
      "Được ra nước ngoài học tập thật là không dễ dàng biết bao!",
    ],
  ],
  [
    [
      "来了以后,{1|也许}你会爱上这个美丽的城市,爱上这些热情友好的人们。",
      "Lái le yǐhòu, yěxǔ nǐ huì àishàng zhège měilì de chéngshì, àishàng zhèxiē rèqíng yǒuhǎo de rénmen.",
      "Sau khi đến, có lẽ bạn sẽ yêu thành phố xinh đẹp này, yêu những con người nhiệt tình thân thiện này.",
    ],
    [
      "别着急,再好好儿找找,{1|也许}能找到。",
      "Bié zháojí, zài hǎohāor zhǎozhao, yěxǔ néng zhǎodào.",
      "Đừng vội, tìm kỹ thêm lần nữa, có lẽ sẽ tìm thấy.",
    ],
    [
      "喝了吧,把这些中药喝了,你的病{1|也许}就好了。",
      "Hē le ba, bǎ zhèxiē zhōngyào hē le, nǐ de bìng yěxǔ jiù hǎo le.",
      "Uống đi, uống hết số thuốc bắc này, có lẽ bệnh của bạn sẽ khỏi.",
    ],
    [
      "到现在他还没来,{1|也许}就不来了,我们不要等他了。",
      "Dào xiànzài tā hái méi lái, yěxǔ jiù bù lái le, wǒmen bú yào děng tā le.",
      "Đến giờ anh ấy vẫn chưa đến, có lẽ không đến nữa, chúng ta đừng đợi anh ấy nữa.",
    ],
  ],
];
// ===== HẾT DỮ LIỆU =====

const M: Record<string, E> = Object.fromEntries(S.map((s) => [s.id, s]));
const clean = (h: string) => h.replace(/[{}*&#~]/g, "");
const plain = (h: string) => clean(h).replace(/\//g, "");
const keyOf = (h: string) => h.match(/\{(.+?)\}/)?.[1] ?? "";
const norm = (s: string) => s.replace(/[\s，。,.？?！!“”":：、；;—\-]/g, "");
const shuffle = <T,>(a: T[]) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const blank = (h: string) =>
  h.replace(/[*&#~/]/g, "").replace(/\{.+?\}/g, "＿＿＿＿");

const Hl = ({ h }: { h: string }) => (
  <>
    {h
      .replace(/[*&#~/]/g, "")
      .split(/(\{.+?\})/)
      .map((t, i) =>
        t[0] === "{" ? (
          <span
            key={i}
            className="rounded bg-sky-100 px-0.5 font-semibold text-sky-700"
          >
            {t.slice(1, -1)}
          </span>
        ) : (
          t
        ),
      )}
  </>
);

const Info = ({ s }: { s: E }) => (
  <div className="mt-2 space-y-0.5 text-sm">
    <div className="text-stone-500">{s.p}</div>
    <div className="text-stone-700">{s.v}</div>
  </div>
);

const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="border-1 mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
    {children}
  </div>
);
const Btn = ({
  onClick,
  children,
  kind = "main",
}: {
  onClick: () => void;
  children: React.ReactNode;
  kind?: "main" | "ghost";
}) => (
  <button
    onClick={onClick}
    className={
      "rounded-lg px-3 py-1.5 text-sm font-medium transition " +
      (kind === "main"
        ? "bg-stone-800 text-white hover:bg-stone-700"
        : "border border-stone-300 text-stone-600 hover:bg-stone-100")
    }
  >
    {children}
  </button>
);
const Verdict = ({
  ok,
  children,
}: {
  ok: boolean;
  children: React.ReactNode;
}) => (
  <div
    className={
      "mt-3 rounded-lg border p-3 text-sm " +
      (ok
        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
        : "border-rose-200 bg-rose-50 text-rose-800")
    }
  >
    {children}
  </div>
);

// ===== 1. TRẮC NGHIỆM (có đáp án ngay trên từng câu) =====
function MCTab() {
  const [seed, setSeed] = useState(0);
  const qs = useMemo(
    () =>
      MC.map((it) => {
        if (it.length === 4) {
          const [stem, k, d, ex] = it;
          return {
            stem,
            k,
            ex,
            s: null as E | null,
            opts: shuffle([k, ...d.split("|")]),
          };
        }
        const s = M[it[0]];
        const k = keyOf(s.h);
        return {
          stem: blank(s.h),
          k,
          ex: "",
          s: s as E | null,
          opts: shuffle([k, ...it[1].split("|")]),
        };
      }),
    [seed],
  );
  const [ans, setAns] = useState<Record<number, string>>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const done = (i: number) => shown[i] || ans[i] !== undefined;
  const answered = Object.keys(ans).length;
  const score = qs.filter((q, i) => ans[i] === q.k).length;
  return (
    <>
      <div className="mb-3 text-sm text-stone-600">
        Đúng {score}/{answered} câu đã làm · tổng {qs.length} câu
      </div>
      {qs.map((q, i) => (
        <Card key={i + "-" + seed}>
          <div className="text-lg text-stone-800">
            {i + 1}. {q.stem}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {q.opts.map((o) => {
              let cls = "border-stone-300 text-stone-700 hover:bg-stone-100";
              if (done(i)) {
                if (o === q.k)
                  cls = "border-emerald-400 bg-emerald-50 text-emerald-800";
                else if (ans[i] === o)
                  cls = "border-rose-400 bg-rose-50 text-rose-800";
                else cls = "border-stone-200 text-stone-400";
              }
              return (
                <button
                  key={o}
                  disabled={done(i)}
                  onClick={() => setAns({ ...ans, [i]: o })}
                  className={"rounded-lg border px-4 py-1.5 text-base " + cls}
                >
                  {o}
                </button>
              );
            })}
          </div>
          {!done(i) && (
            <button
              onClick={() => setShown({ ...shown, [i]: true })}
              className="mt-2 text-sm text-sky-700 hover:underline"
            >
              Xem đáp án
            </button>
          )}
          {done(i) && (
            <div className="mt-3 text-lg text-stone-800">
              {ans[i] !== undefined && (
                <div
                  className={
                    "mb-1 text-sm " +
                    (ans[i] === q.k ? "text-emerald-700" : "text-rose-700")
                  }
                >
                  {ans[i] === q.k ? "Đúng!" : `Chưa đúng. Đáp án: ${q.k}`}
                </div>
              )}
              {q.s ? (
                <>
                  <Hl h={q.s.h} />
                  <Info s={q.s} />
                </>
              ) : (
                <div className="text-base text-stone-700">{q.ex}</div>
              )}
            </div>
          )}
        </Card>
      ))}
      <Btn
        kind="ghost"
        onClick={() => {
          setAns({});
          setShown({});
          setSeed(seed + 1);
        }}
      >
        Làm lại
      </Btn>
    </>
  );
}

// ===== 2. SẮP XẾP CÂU =====
function Ord({ s, n }: { s: E; n: number }) {
  const ch = useMemo(() => clean(s.h).split("/"), [s]);
  const init = () => shuffle(ch.map((_, i) => i));
  const [pool, setPool] = useState<number[]>(init);
  const [ans, setAns] = useState<number[]>([]);
  const [chk, setChk] = useState(false);
  const ok = ans.map((i) => ch[i]).join("") === ch.join("");
  const chip = "rounded-lg border px-3 py-1 text-base ";
  return (
    <Card>
      <div className="text-sm text-stone-500">
        {n}. {s.v}
      </div>
      <div className="mt-3 flex min-h-[2.75rem] flex-wrap gap-2 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-2">
        {ans.map((i) => (
          <button
            key={i}
            onClick={() => {
              setAns(ans.filter((x) => x !== i));
              setPool([...pool, i]);
              setChk(false);
            }}
            className={chip + "border-sky-300 bg-sky-50 text-sky-800"}
          >
            {ch[i]}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {pool.map((i) => (
          <button
            key={i}
            onClick={() => {
              setPool(pool.filter((x) => x !== i));
              setAns([...ans, i]);
              setChk(false);
            }}
            className={
              chip +
              "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            }
          >
            {ch[i]}
          </button>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <Btn onClick={() => setChk(true)}>Kiểm tra</Btn>
        <Btn
          kind="ghost"
          onClick={() => {
            setPool(init());
            setAns([]);
            setChk(false);
          }}
        >
          Làm lại
        </Btn>
      </div>
      {chk && (
        <Verdict ok={ok}>
          {ok ? "Đúng!" : "Chưa đúng. Đáp án:"}
          <div className="mt-1 text-lg text-stone-800">
            <Hl h={s.h} />
          </div>
          <div className="text-stone-500">{s.p}</div>
        </Verdict>
      )}
    </Card>
  );
}
const OrdTab = () => (
  <>
    {S.filter((s) => !"*~".includes(s.h[0])).map((s, i) => (
      <Ord key={s.id} s={s} n={i + 1} />
    ))}
  </>
);

// ===== 3. SỬA CÂU SAI =====
function Fix({
  item,
  n,
}: {
  item: [string, string, string, string?];
  n: number;
}) {
  const [w, why, id, alt] = item;
  const s = M[id];
  const rights = alt ? alt.split("|") : [plain(s.h)];
  const [val, setVal] = useState(w);
  const [r, setR] = useState<"" | "ok" | "no" | "show">("");
  return (
    <Card>
      <div className="text-sm text-stone-500">{n}. Sửa câu sai</div>
      <input
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          setR("");
        }}
        className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-lg text-stone-800 focus:border-sky-400 focus:outline-none"
      />
      <div className="mt-3 flex gap-2">
        <Btn
          onClick={() =>
            setR(rights.some((x) => norm(x) === norm(val)) ? "ok" : "no")
          }
        >
          Kiểm tra
        </Btn>
        <Btn
          kind="ghost"
          onClick={() => {
            setVal(w);
            setR("");
          }}
        >
          Làm lại
        </Btn>
        <Btn kind="ghost" onClick={() => setR("show")}>
          Xem đáp án
        </Btn>
      </div>
      {r && (
        <Verdict ok={r === "ok"}>
          {r === "ok" ? "Đúng!" : r === "no" ? "Chưa đúng. Đáp án:" : "Đáp án:"}
          <div className="mt-1 text-lg text-stone-800">
            {alt ? rights.join("  /  ") : <Hl h={s.h} />}
          </div>
          <div className="text-stone-500">{s.p}</div>
          <div className="mt-1 text-stone-700">{why}</div>
        </Verdict>
      )}
    </Card>
  );
}
const FixTab = () => (
  <>
    {FIX.map((f, i) => (
      <Fix key={i} item={f} n={i + 1} />
    ))}
  </>
);

// ===== 4. ĐẶT TỪ ĐÚNG VỊ TRÍ =====
function Place({ s, n }: { s: E; n: number }) {
  const raw = s.h.slice(1).split("/");
  const ix = raw.findIndex((x) => x.includes("{"));
  const rest = raw
    .filter((_, j) => j !== ix)
    .map((x) => x.replace(/[{}]/g, ""));
  const [pick, setPick] = useState<number | null>(null);
  return (
    <Card>
      <div className="text-sm text-stone-500">
        {n}. Đặt{" "}
        <span className="rounded bg-sky-100 px-1 font-semibold text-sky-700">
          {keyOf(s.h)}
        </span>{" "}
        vào vị trí thích hợp — {s.v}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-y-2 text-lg text-stone-800">
        {Array.from({ length: rest.length + 1 }, (_, i) => (
          <span key={i} className="flex items-center">
            <button
              disabled={pick !== null}
              onClick={() => setPick(i)}
              className={
                "mx-1 h-7 w-7 rounded-full border text-sm " +
                (pick === null
                  ? "border-stone-300 text-stone-500 hover:bg-sky-50"
                  : i === ix
                    ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                    : pick === i
                      ? "border-rose-400 bg-rose-50 text-rose-800"
                      : "border-stone-200 text-stone-300")
              }
            >
              {"ABCDEFGHI"[i]}
            </button>
            {rest[i]}
          </span>
        ))}
      </div>
      {pick !== null && (
        <Verdict ok={pick === ix}>
          {pick === ix ? "Đúng!" : `Chưa đúng. Đáp án: ${"ABCDEFGHI"[ix]}`}
          <div className="mt-1 text-lg text-stone-800">
            <Hl h={s.h} />
          </div>
          <div className="text-stone-500">{s.p}</div>
          <Btn kind="ghost" onClick={() => setPick(null)}>
            Làm lại
          </Btn>
        </Verdict>
      )}
    </Card>
  );
}
const PlaceTab = () => (
  <>
    {S.filter((s) => s.h[0] === "#").map((s, i) => (
      <Place key={s.id} s={s} n={i + 1} />
    ))}
  </>
);

// ===== 5. DỊCH (placeholder — thay bằng code cũ, dùng dữ liệu P ở đầu file) =====
function TrTab() {
  const flat = P.flat();
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <>
      {flat.map(([h, p, v], i) => (
        <Card key={i}>
          <div className="text-stone-800">
            {i + 1}. {v}
          </div>
          <button
            onClick={() => setOpen({ ...open, [i]: !open[i] })}
            className="mt-2 text-sm text-sky-700 hover:underline"
          >
            {open[i] ? "Ẩn đáp án" : "Xem đáp án"}
          </button>
          {open[i] && (
            <div className="mt-1">
              <div className="text-lg text-stone-800">
                {h.replace(/\{1\|(.+?)\}/g, "$1")}
              </div>
              <div className="text-sm text-stone-500">{p}</div>
            </div>
          )}
        </Card>
      ))}
    </>
  );
}

// ===== 6. DANH SÁCH CÂU =====
function ListTab() {
  return (
    <>
      {SEC.map((sc, index) => (
        <div key={sc.k} className="mb-6">
          <h2 className="text-sky-800">
            <span className="mr-2 text-xl font-semibold text-gray-400">
              {index + 1}.
            </span>
            <span className="ztai__zh text-3xl">{sc.t}</span>
          </h2>
          <p className="mb-2 text-sm text-stone-600">{sc.e}</p>
          {S.filter((s) => s.sec === sc.k).map((s) => {
            const bad = s.h[0] === "*";
            return (
              <details
                key={s.id}
                className="group mb-1.5 rounded-sm border border-stone-200 bg-white px-3 py-2"
              >
                <summary className="ztai__zh cursor-pointer list-none text-2xl text-stone-800">
                  {bad && (
                    <span className="mr-1 font-semibold text-rose-600">
                      ✗ *
                    </span>
                  )}
                  <Hl h={s.h} />
                </summary>
                <Info s={s} />
              </details>
            );
          })}
        </div>
      ))}
    </>
  );
}

// ===== APP =====
const TABS: [string, () => JSX.Element][] = [
  ["词语用法", ListTab],
  ["Trắc nghiệm", MCTab],
  ["Sắp xếp câu", OrdTab],
  ["Sửa câu sai", FixTab],
  ["Đặt từ", PlaceTab],
  ["Dịch", TrTab],
];

export default function App() {
  const [t, setT] = useState(0);
  const Cur = TABS[t][1];
  return (
    <div className="min-h-screen text-stone-800">
      <div className="mx-auto">
        <h1 className="text-xl font-semibold">
          汉语教程 第三册上 · 第三课 词语用法
        </h1>
        <p className="mb-4 text-sm text-stone-500">
          Luyện tập từ các câu ví dụ ở phần 词语用法
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {TABS.map(([name], i) => (
            <button
              key={name}
              onClick={() => setT(i)}
              className={
                "rounded-lg px-3 py-1.5 text-sm font-medium " +
                (t === i
                  ? "bg-stone-800 text-white"
                  : "bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-100")
              }
            >
              {name}
            </button>
          ))}
        </div>
        <Cur key={t} />
      </div>
    </div>
  );
}
