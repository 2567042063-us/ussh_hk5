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
type Multi = {
  q: string;
  a: string[];
  alt?: string[][];
  word?: string;
  py: string;
  vi: string;
  note: string;
  warn?: string;
};
type FixCfg = {
  empty?: boolean; // ô nhập bắt đầu trống (thay vì có sẵn câu đề)
  lenient?: boolean; // bỏ qua chủ ngữ đầu câu và 了/吧 cuối câu khi chấm
  neutral?: boolean; // khung đề màu trung tính (không phải câu sai)
  wrongLabel?: string;
  mineLabel?: string;
  placeholder?: string;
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

// ===== Bài 3 – 8 (第十七课 把“福”字倒着贴在门上) =====
const TAB3: Tab = {
  "id": "3",
  "label": "3",
  "sub": "Chọn từ thích hợp điền vào chỗ trống",
  "options": [
    {
      "zh": "对联儿",
      "py": "duìliánr"
    },
    {
      "zh": "品尝",
      "py": "pǐncháng"
    },
    {
      "zh": "摆",
      "py": "bǎi"
    },
    {
      "zh": "倒",
      "py": "dào"
    },
    {
      "zh": "幅",
      "py": "fú"
    },
    {
      "zh": "最好",
      "py": "zuìhǎo"
    },
    {
      "zh": "打扫",
      "py": "dǎsǎo"
    },
    {
      "zh": "亲手",
      "py": "qīnshǒu"
    }
  ],
  "items": [
    {
      "q": "这是我亲手做的家乡菜，请您{}一下儿。",
      "a": [
        "品尝"
      ],
      "py": "Zhè shì wǒ qīnshǒu zuò de jiāxiāng cài, qǐng nín pǐncháng yíxiàr.",
      "vi": "Đây là món quê hương do chính tay tôi nấu, mời ngài nếm thử một chút.",
      "note": "品尝 = nếm, thưởng thức (đồ ăn, thức uống), trang trọng hơn 尝. 请您品尝一下儿: lời mời lịch sự."
    },
    {
      "q": "上课以前{}把课文和生词都预习一下儿。",
      "a": [
        "最好"
      ],
      "py": "Shàngkè yǐqián zuìhǎo bǎ kèwén hé shēngcí dōu yùxí yíxiàr.",
      "vi": "Trước khi vào học, tốt nhất là xem trước bài khóa và từ mới một chút.",
      "note": "最好 = tốt nhất là (đưa ra đề nghị, lời khuyên). Đứng trước 把 hoặc động từ."
    },
    {
      "q": "我们把房间{}一下儿吧。",
      "a": [
        "打扫"
      ],
      "py": "Wǒmen bǎ fángjiān dǎsǎo yíxiàr ba.",
      "vi": "Chúng ta dọn dẹp phòng một chút nhé.",
      "note": "把 + tân ngữ + động từ + 一下儿. 打扫 = quét dọn, dọn dẹp (phòng, nhà)."
    },
    {
      "q": "把“福”字{}着贴，我觉得很有意思。",
      "a": [
        "倒"
      ],
      "py": "Bǎ “fú” zì dàozhe tiē, wǒ juéde hěn yǒu yìsi.",
      "vi": "Dán chữ “Phúc” ngược lại, tôi thấy rất thú vị.",
      "note": "倒 đọc dào = ngược, lộn ngược. 倒着贴 = dán ngược. Chú ý: 倒 đọc dǎo là ngã, đổ."
    },
    {
      "q": "这件棉袄是妈妈{}给我做的，不是买的。",
      "a": [
        "亲手"
      ],
      "py": "Zhè jiàn mián'ǎo shì māma qīnshǒu gěi wǒ zuò de, bú shì mǎi de.",
      "vi": "Chiếc áo bông này là mẹ tự tay làm cho tôi, không phải mua.",
      "note": "亲手 = tự tay, đích thân. Làm trạng ngữ trước động từ: 亲手做, 亲手给…做."
    },
    {
      "q": "把这瓶花儿{}到客厅里吧。",
      "a": [
        "摆"
      ],
      "py": "Bǎ zhè píng huār bǎi dào kètīng li ba.",
      "vi": "Đặt bình hoa này vào phòng khách nhé.",
      "note": "摆 = bày, đặt (cho ngay ngắn). 把…摆到…: 到 chỉ nơi đưa đến."
    },
    {
      "q": "把这{}画儿挂在那边的墙上。",
      "a": [
        "幅"
      ],
      "py": "Bǎ zhè fú huàr guà zài nàbiān de qiáng shang.",
      "vi": "Treo bức tranh này lên bức tường phía bên kia.",
      "note": "幅 là lượng từ cho tranh, vải, bản đồ: 一幅画儿."
    },
    {
      "q": "把买来的{}贴在大门两边吧。",
      "a": [
        "对联儿"
      ],
      "py": "Bǎ mǎi lái de duìliánr tiē zài dàmén liǎngbiān ba.",
      "vi": "Dán đôi câu đối mua về ở hai bên cổng nhé.",
      "note": "对联儿 = câu đối, thường dán hai bên cửa vào dịp Tết. 把…贴在…: dán ở đâu."
    }
  ]
};

const TAB4: Tab = {
  "id": "4",
  "label": "4",
  "sub": "Chọn 在, 到, 给 hoặc 成 điền vào chỗ trống. 在: nơi chốn; 到: đích đến; 给: người nhận; 成: biến thành.",
  "options": [
    {
      "zh": "在",
      "py": "zài"
    },
    {
      "zh": "到",
      "py": "dào"
    },
    {
      "zh": "给",
      "py": "gěi"
    },
    {
      "zh": "成",
      "py": "chéng"
    }
  ],
  "items": [
    {
      "q": "请帮我把这封（fēng, a measure word for letters, etc.）信翻译{}英文，好吗？",
      "a": [
        "成"
      ],
      "py": "Qǐng bāng wǒ bǎ zhè fēng xìn fānyì chéng Yīngwén, hǎo ma?",
      "vi": "Xin giúp tôi dịch bức thư này sang tiếng Anh được không?",
      "note": "翻译成 = dịch thành, dịch sang. 成 chỉ sự biến đổi từ ngôn ngữ này sang ngôn ngữ khác."
    },
    {
      "q": "我要把这张画儿送{}朋友作生日礼物。",
      "a": [
        "给"
      ],
      "py": "Wǒ yào bǎ zhè zhāng huàr sòng gěi péngyou zuò shēngrì lǐwù.",
      "vi": "Tôi muốn tặng bức tranh này cho bạn làm quà sinh nhật.",
      "note": "送给 + người nhận: tặng cho ai."
    },
    {
      "q": "我把她送{}车站就回来了。",
      "a": [
        "到"
      ],
      "py": "Wǒ bǎ tā sòng dào chēzhàn jiù huílái le.",
      "vi": "Tôi tiễn cô ấy đến ga xe rồi quay về ngay.",
      "note": "送到 + nơi chốn: đưa đến đích."
    },
    {
      "q": "把这幅画儿挂{}那儿不太好。",
      "a": [
        "在"
      ],
      "py": "Bǎ zhè fú huàr guà zài nàr bú tài hǎo.",
      "vi": "Treo bức tranh này ở đằng kia không được tốt lắm.",
      "note": "挂在 + nơi chốn: treo ở đâu. 在 chỉ vị trí mà vật ở lại sau hành động."
    },
    {
      "q": "把这张桌子搬{}外屋去吧。",
      "a": [
        "到"
      ],
      "py": "Bǎ zhè zhāng zhuōzi bān dào wàiwū qù ba.",
      "vi": "Khuân cái bàn này sang phòng ngoài đi.",
      "note": "搬到 + nơi chốn (+ 去/来): chuyển đến đâu. 到 chỉ đích đến của sự di chuyển."
    },
    {
      "q": "你把钥匙放{}哪儿了？",
      "a": [
        "在"
      ],
      "py": "Nǐ bǎ yàoshi fàng zài nǎr le?",
      "vi": "Bạn để chìa khóa ở đâu rồi?",
      "note": "放在 + nơi chốn: đặt, để ở đâu."
    },
    {
      "q": "“眼睛”的“睛”左边是“目”，你把它写{}“日”了。",
      "a": [
        "成"
      ],
      "py": "“Yǎnjing” de “jīng” zuǒbian shì “mù”, nǐ bǎ tā xiě chéng “rì” le.",
      "vi": "Bên trái chữ “睛” trong “眼睛” là “目”, bạn viết nó thành “日” rồi.",
      "note": "写成 = viết thành (viết nhầm thành chữ khác). 成 chỉ kết quả biến đổi."
    },
    {
      "q": "我的发音还不太好，常常把“是不是”说{}“四不四”。",
      "a": [
        "成"
      ],
      "py": "Wǒ de fāyīn hái bú tài hǎo, chángcháng bǎ “shì bu shì” shuō chéng “sì bu sì”.",
      "vi": "Phát âm của tôi chưa tốt lắm, thường nói “是不是” thành “四不四”.",
      "note": "说成 = nói thành (nói nhầm). Cùng nghĩa biến thành như 写成."
    }
  ]
};

const EX5: Fix[] = [
  {
    "wrong": "我把钥匙放在【大衣口袋里】了。",
    "a": "你把钥匙放在哪儿了？",
    "py": "Nǐ bǎ yàoshi fàng zài nǎr le?",
    "vi": "Bạn để chìa khóa ở đâu rồi?",
    "note": "Hỏi nơi chốn dùng 哪儿 hoặc 什么地方. Giữ nguyên cấu trúc 把…放在…了, đổi 我 thành 你 khi hỏi người khác.",
    "alt": [
      "你把钥匙放在什么地方了？"
    ]
  },
  {
    "wrong": "我把那本书借给【玛丽】了。",
    "a": "你把那本书借给谁了？",
    "py": "Nǐ bǎ nà běn shū jiè gěi shéi le?",
    "vi": "Bạn cho ai mượn quyển sách đó rồi?",
    "note": "谁 hỏi người nhận (玛丽). Đại từ nghi vấn thay đúng vị trí phần gạch dưới."
  },
  {
    "wrong": "她已经把礼物寄给【男朋友】了。",
    "a": "她已经把礼物寄给谁了？",
    "py": "Tā yǐjīng bǎ lǐwù jì gěi shéi le?",
    "vi": "Cô ấy đã gửi quà cho ai rồi?",
    "note": "谁 hỏi người nhận (男朋友). Các thành phần còn lại giữ nguyên."
  },
  {
    "wrong": "她打算把买来的画儿挂在【宿舍的墙上】。",
    "a": "她打算把买来的画儿挂在哪儿？",
    "py": "Tā dǎsuàn bǎ mǎi lái de huàr guà zài nǎr?",
    "vi": "Cô ấy định treo bức tranh mua về ở đâu?",
    "note": "哪儿 / 什么地方 hỏi nơi chốn (宿舍的墙上).",
    "alt": [
      "她打算把买来的画儿挂在什么地方？"
    ]
  },
  {
    "wrong": "麦克把这封信翻译成了【英文】。",
    "a": "麦克把这封信翻译成了什么文？",
    "py": "Màikè bǎ zhè fēng xìn fānyì chéng le shénme wén?",
    "vi": "Mike đã dịch bức thư này sang thứ tiếng gì?",
    "note": "什么文 hỏi ngôn ngữ (英文). Có thể bỏ 了 nếu muốn: 翻译成什么文.",
    "alt": [
      "麦克把这封信翻译成什么文了？"
    ]
  },
  {
    "wrong": "把你的手机号【写在这儿】吧。",
    "a": "把我的手机号写在哪儿？",
    "py": "Bǎ wǒ de shǒujīhào xiě zài nǎr?",
    "vi": "Viết số điện thoại của tôi ở đâu?",
    "note": "Phần gạch dưới là 写在这儿: thay 这儿 bằng 哪儿. Người hỏi đổi 你的 thành 我的 (số của mình).",
    "alt": [
      "把我的手机号写在什么地方？",
      "把你的手机号写在哪儿？"
    ]
  },
  {
    "wrong": "我想把【这些书】送给她。",
    "a": "我想把什么送给她？",
    "py": "Wǒ xiǎng bǎ shénme sòng gěi tā?",
    "vi": "Tôi muốn tặng gì cho cô ấy?",
    "note": "什么 hỏi vật (这些书). Câu gốc của sách giữ nguyên ngôi 我; khi hỏi người khác thì nói 你想把什么送给她.",
    "alt": [
      "你想把什么送给她？"
    ]
  },
  {
    "wrong": "咱们把【这棵树】种在院子里吧。",
    "a": "咱们把哪棵树种在院子里？",
    "py": "Zánmen bǎ nǎ kē shù zhòng zài yuànzi li?",
    "vi": "Chúng ta trồng cây nào trong sân?",
    "note": "哪 + lượng từ + danh từ hỏi chọn lựa cái nào (这棵树 → 哪棵树). Bỏ 吧 khi chuyển thành câu hỏi.",
    "alt": [
      "咱们把哪棵树种在院子里吧？"
    ]
  }
];

const EX6: Fix[] = [
  {
    "wrong": "他把那幅画儿挂在大厅里了。",
    "a": "他没把那幅画儿挂在大厅里。",
    "py": "Tā méi bǎ nà fú huàr guà zài dàtīng li.",
    "vi": "Anh ấy không treo bức tranh đó ở đại sảnh.",
    "note": "Phủ định câu chữ 把: đặt 没(有) ngay trước 把 và bỏ 了 ở cuối câu."
  },
  {
    "wrong": "我把那本词典放在书架上了。",
    "a": "我没把那本词典放在书架上。",
    "py": "Wǒ méi bǎ nà běn cídiǎn fàng zài shūjià shang.",
    "vi": "Tôi không để quyển từ điển đó lên giá sách.",
    "note": "没 + 把…, bỏ 了."
  },
  {
    "wrong": "他把新买的电脑放在书桌上了。",
    "a": "他没把新买的电脑放在书桌上。",
    "py": "Tā méi bǎ xīn mǎi de diànnǎo fàng zài shūzhuō shang.",
    "vi": "Anh ấy không để cái máy tính mới mua lên bàn học.",
    "note": "没 + 把…, bỏ 了."
  },
  {
    "wrong": "玛丽把自行车放在楼前边了。",
    "a": "玛丽没把自行车放在楼前边。",
    "py": "Mǎlì méi bǎ zìxíngchē fàng zài lóu qiánbian.",
    "vi": "Mary không để xe đạp ở trước tòa nhà.",
    "note": "没 + 把…, bỏ 了."
  },
  {
    "wrong": "我已经把作业交给老师了。",
    "a": "我还没把作业交给老师。",
    "py": "Wǒ hái méi bǎ zuòyè jiāo gěi lǎoshī.",
    "vi": "Tôi vẫn chưa nộp bài tập cho thầy.",
    "note": "已经…了 chuyển thành 还没…: chưa làm (sẽ làm). 还没把 + … là dạng phủ định phổ biến của câu chữ 把 khi nhấn mạnh chưa xảy ra.",
    "alt": [
      "我没把作业交给老师。"
    ]
  },
  {
    "wrong": "我想把这些钱借给他。",
    "a": "我没想把这些钱借给他。",
    "py": "Wǒ méi xiǎng bǎ zhèxiē qián jiè gěi tā.",
    "vi": "Tôi không định cho anh ấy mượn số tiền này.",
    "note": "Với động từ năng nguyện/ý định như 想, 要: phủ định đặt trước chúng (没想把…). 不想把… cũng nói được.",
    "alt": [
      "我不想把这些钱借给他。"
    ]
  },
  {
    "wrong": "他要把这篇文章翻译成中文。",
    "a": "他没要把这篇文章翻译成中文。",
    "py": "Tā méi yào bǎ zhè piān wénzhāng fānyì chéng Zhōngwén.",
    "vi": "Anh ấy không định dịch bài văn này sang tiếng Trung.",
    "note": "要 ở đây là ý định (định, muốn), phủ định đặt trước 要 theo đáp án sách. 他不想把… hoặc 他不要把… cũng tự nhiên.",
    "alt": [
      "他不要把这篇文章翻译成中文。",
      "他不想把这篇文章翻译成中文。"
    ]
  },
  {
    "wrong": "我把那些日元都换成人民币了。",
    "a": "我没把那些日元都换成人民币。",
    "py": "Wǒ méi bǎ nàxiē rìyuán dōu huàn chéng rénmínbì.",
    "vi": "Tôi không đổi hết số yên Nhật đó sang nhân dân tệ.",
    "note": "没 + 把…, bỏ 了. 都 vẫn đứng sau tân ngữ của 把."
  }
];

const EX7: Fix[] = [
  {
    "wrong": "书 / 放 / 书架上",
    "a": "把书放在书架上。",
    "py": "Bǎ shū fàng zài shūjià shang.",
    "vi": "Để sách lên giá sách.",
    "note": "把 + tân ngữ + động từ + 在 + nơi chốn: 放在 chỉ vị trí vật được đặt. Có thể thêm chủ ngữ phía trước (我把书放在书架上).",
    "warn": "Đáp án sách in là 把书房在书架上, có lẽ gõ nhầm 放 thành 房. Đáp án đúng là 把书放在书架上."
  },
  {
    "wrong": "椅子 / 搬 / 楼上",
    "a": "把椅子搬到楼上。",
    "py": "Bǎ yǐzi bān dào lóu shàng.",
    "vi": "Khuân ghế lên lầu.",
    "note": "搬到 + nơi chốn: chuyển đến đâu. Dùng 到 vì nơi chốn là đích đến."
  },
  {
    "wrong": "车 / 停 / 家门口",
    "a": "把车停在家门口。",
    "py": "Bǎ chē tíng zài jiā ménkǒu.",
    "vi": "Đỗ xe ở trước cửa nhà.",
    "note": "停在 + nơi chốn: đỗ ở đâu (vị trí xe ở lại)."
  },
  {
    "wrong": "画儿 / 挂 / 墙上",
    "a": "把画儿挂在墙上。",
    "py": "Bǎ huàr guà zài qiáng shang.",
    "vi": "Treo tranh lên tường.",
    "note": "挂在 + nơi chốn: treo ở đâu."
  },
  {
    "wrong": "作业 / 交 / 老师",
    "a": "把作业交给老师。",
    "py": "Bǎ zuòyè jiāo gěi lǎoshī.",
    "vi": "Nộp bài tập cho thầy giáo.",
    "note": "交给 + người nhận: giao, nộp cho ai."
  },
  {
    "wrong": "礼物 / 送 / 安娜",
    "a": "把礼物送给安娜。",
    "py": "Bǎ lǐwù sòng gěi Ānnà.",
    "vi": "Tặng quà cho Anna.",
    "note": "送给 + người nhận: tặng cho ai."
  },
  {
    "wrong": "词典 / 寄 / 朋友",
    "a": "把词典寄给朋友。",
    "py": "Bǎ cídiǎn jì gěi péngyou.",
    "vi": "Gửi từ điển cho bạn.",
    "note": "寄给 + người nhận: gửi cho ai."
  },
  {
    "wrong": "这个句子 / 翻译 / 汉语",
    "a": "把这个句子翻译成汉语。",
    "py": "Bǎ zhège jùzi fānyì chéng Hànyǔ.",
    "vi": "Dịch câu này sang tiếng Hán.",
    "note": "翻译成 + ngôn ngữ: dịch sang. 成 chỉ kết quả biến đổi."
  },
  {
    "wrong": "美元 / 换 / 人民币",
    "a": "把美元换成人民币。",
    "py": "Bǎ měiyuán huàn chéng rénmínbì.",
    "vi": "Đổi đô la Mỹ thành nhân dân tệ.",
    "note": "换成 + tiền tệ: đổi thành. 成 chỉ kết quả biến đổi."
  }
];

const EX8: Fix[] = [
  {
    "wrong": "我在书包里把词典放了。",
    "a": "我把词典放在书包里了。",
    "py": "Wǒ bǎ cídiǎn fàng zài shūbāo li le.",
    "vi": "Tôi để từ điển trong cặp rồi.",
    "note": "Nơi chốn của vật sau hành động phải đi với 放在. Dùng 把 + tân ngữ + 放在 + nơi chốn + 了, không đặt 在书包里 trước 把."
  },
  {
    "wrong": "我应该送这个礼物给她。",
    "a": "我应该把这个礼物送给她。",
    "py": "Wǒ yīnggāi bǎ zhège lǐwù sòng gěi tā.",
    "vi": "Tôi nên tặng món quà này cho cô ấy.",
    "note": "Tân ngữ xác định (这个礼物) + động từ + 给 + người nhận cần dùng câu chữ 把. Năng nguyện 应该 đứng trước 把."
  },
  {
    "wrong": "我用了两天的时间翻译这篇小说儿成英文。",
    "a": "我用了两天的时间把这篇小说儿翻译成了英文。",
    "py": "Wǒ yòng le liǎng tiān de shíjiān bǎ zhè piān xiǎoshuōr fānyì chéng le Yīngwén.",
    "vi": "Tôi mất hai ngày để dịch cuốn tiểu thuyết này sang tiếng Anh.",
    "note": "翻译成 (kết quả biến đổi) đi với tân ngữ xác định: dùng 把这篇小说儿翻译成了英文, không đặt tân ngữ giữa 翻译 và 成."
  },
  {
    "wrong": "我常常把晚饭吃在饭店里。",
    "a": "我常常在饭店里吃晚饭。",
    "py": "Wǒ chángcháng zài fàndiàn li chī wǎnfàn.",
    "vi": "Tôi thường ăn tối ở nhà hàng.",
    "note": "吃晚饭 không làm vật thay đổi vị trí nên không dùng 把…在. Nơi chốn của hành động đặt trước động từ: 在饭店里吃晚饭."
  },
  {
    "wrong": "我挂新买的画儿在宿舍的墙上。",
    "a": "我把新买的画儿挂在宿舍的墙上。",
    "py": "Wǒ bǎ xīn mǎi de huàr guà zài sùshè de qiáng shang.",
    "vi": "Tôi treo bức tranh mới mua lên tường ký túc xá.",
    "note": "Tân ngữ xác định (新买的画儿) + 挂在 + nơi chốn dùng câu chữ 把."
  },
  {
    "wrong": "我已经发那些照片给妈妈了。",
    "a": "我已经把那些照片发给妈妈了。",
    "py": "Wǒ yǐjīng bǎ nàxiē zhàopiàn fā gěi māma le.",
    "vi": "Tôi đã gửi những bức ảnh đó cho mẹ rồi.",
    "note": "Tân ngữ xác định (那些照片) + 发给 + người nhận: dùng câu chữ 把."
  }
];

const norm = (s: string) =>
  s.replace(/[（(][^）)]*[）)]/g, "").replace(/[^\p{L}\p{N}]/gu, "");

// Chấm "dễ tính" cho bài 7: bỏ chủ ngữ đầu câu (我/你/他…) và 了/吧 cuối câu
const lenient = (s: string) =>
  norm(s)
    .replace(/^(我们|你们|他们|她们|咱们|我|你|他|她)/, "")
    .replace(/[了吧]$/, "");

const TITLES: Record<string, { t: string; s: string }> = {
  "3": { t: "3. 选词填空", s: "Chọn từ thích hợp điền vào chỗ trống" },
  "4": { t: "4. 用“在、到、给、成”填空", s: "Chọn 在, 到, 给 hoặc 成 điền vào chỗ trống" },
  "5": { t: "5. 根据画线部分用疑问代词提问", s: "Dùng đại từ nghi vấn đặt câu hỏi cho phần gạch dưới" },
  "6": { t: "6. 把下列肯定句改成否定句", s: "Đổi câu khẳng định thành câu phủ định" },
  "7": { t: "7. 造“把”字句", s: "Dùng các từ cho sẵn để đặt câu chữ 把" },
  "8": { t: "8. 改错句", s: "Sửa câu sai" },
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

// ===== FillTab (Dùng cho bài 3, 4) =====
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

// ===== FixTab (từng câu một, dùng cho bài 5, 6, 7, 8) =====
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
            (cfg?.neutral ? "bg-stone-100 text-slate-900" : "bg-rose-50 text-rose-900")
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
const KEYS = ["3", "4", "5", "6", "7", "8"];

export default function Lesson17Quiz() {
  const [tab, setTab] = useState("3");

  const render = (k: string) => {
    if (k === "3") return <FillTab tab={TAB3} />;
    if (k === "4") return <FillTab tab={TAB4} />;
    if (k === "5")
      return (
        <FixTab
          EX7={EX5}
          cfg={{
            empty: true,
            neutral: true,
            wrongLabel: "Câu gốc (phần gạch dưới cần hỏi)",
            mineLabel: "Câu hỏi của bạn",
            placeholder: "gõ câu hỏi…",
          }}
        />
      );
    if (k === "6")
      return (
        <FixTab
          EX7={EX6}
          cfg={{
            neutral: true,
            wrongLabel: "Câu khẳng định",
            mineLabel: "Câu phủ định của bạn (sửa trực tiếp ở đây)",
          }}
        />
      );
    if (k === "7")
      return (
        <FixTab
          EX7={EX7}
          cfg={{
            empty: true,
            lenient: true,
            neutral: true,
            wrongLabel: "Từ cho sẵn",
            mineLabel: "Câu chữ 把 của bạn",
            placeholder: "gõ câu chữ 把…",
          }}
        />
      );
    return <FixTab EX7={EX8} />;
  };

  return (
    <div className="mx-auto">
      <p className="mb-2 text-sm text-slate-500">
        汉语教程（第3版）第二册 下 · 第十七课 把“福”字倒着贴在门上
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