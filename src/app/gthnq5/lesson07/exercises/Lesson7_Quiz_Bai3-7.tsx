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

// ===== Bài 3 – 7 (第七课 成语故事) =====
const TAB3_A: Tab = {
  "id": "3A",
  "label": "3A",
  "sub": "Chọn từ trong khung điền vào chỗ trống (mỗi từ dùng một lần)",
  "options": [
    {
      "zh": "可笑",
      "py": "kěxiào"
    },
    {
      "zh": "一齐",
      "py": "yìqí"
    },
    {
      "zh": "矛盾",
      "py": "máodùn"
    },
    {
      "zh": "入迷",
      "py": "rùmí"
    },
    {
      "zh": "优美",
      "py": "yōuměi"
    },
    {
      "zh": "偷偷儿",
      "py": "tōutōur"
    },
    {
      "zh": "既然",
      "py": "jìrán"
    },
    {
      "zh": "其中",
      "py": "qízhōng"
    },
    {
      "zh": "不管",
      "py": "bùguǎn"
    },
    {
      "zh": "根本",
      "py": "gēnběn"
    }
  ],
  "items": [
    {
      "q": "请同学们{}跟我读课文。",
      "a": [
        "一齐"
      ],
      "py": "Qǐng tóngxuémen yìqí gēn wǒ dú kèwén.",
      "vi": "Mời các bạn cùng nhau đọc bài khóa theo tôi.",
      "note": "一齐 = cùng lúc, đồng loạt (nhiều người cùng làm một việc ở cùng thời điểm). Đứng trước động từ."
    },
    {
      "q": "这优美的音乐让我听得{}。",
      "a": [
        "入迷"
      ],
      "py": "Zhè yōuměi de yīnyuè ràng wǒ tīng de rùmí.",
      "vi": "Bản nhạc tuyệt đẹp này khiến tôi nghe đến mê mẩn.",
      "note": "入迷 = say mê, bị cuốn hút. Cấu trúc V得入迷: 听得入迷, 看得入迷, 学得入迷."
    },
    {
      "q": "她来中国以前{}没有学过汉语，你看她现在说得多好啊！",
      "a": [
        "根本"
      ],
      "py": "Tā lái Zhōngguó yǐqián gēnběn méiyǒu xué guo Hànyǔ, nǐ kàn tā xiànzài shuō de duō hǎo a!",
      "vi": "Trước khi đến Trung Quốc cô ấy hoàn toàn chưa học tiếng Hán, bạn xem bây giờ cô ấy nói giỏi biết bao!",
      "note": "根本 (phó từ) = hoàn toàn, vốn dĩ; thường đi với phủ định: 根本没有, 根本不, 根本不可能."
    },
    {
      "q": "{}遇到什么困难都不要怕。",
      "a": [
        "不管"
      ],
      "py": "Bùguǎn yùdào shénme kùnnan dōu búyào pà.",
      "vi": "Dù gặp khó khăn gì cũng đừng sợ.",
      "note": "不管 + từ nghi vấn / lựa chọn… + 都/也…: bất kể, dù. Vế sau thường có 都 hoặc 也."
    },
    {
      "q": "她的话前后{}，不知道应该相信哪一句。",
      "a": [
        "矛盾"
      ],
      "py": "Tā de huà qiánhòu máodùn, bù zhīdào yīnggāi xiāngxìn nǎ yí jù.",
      "vi": "Lời cô ấy nói trước sau mâu thuẫn, không biết nên tin câu nào.",
      "note": "矛盾 = mâu thuẫn. 前后矛盾: trước sau không khớp. Gần với thành ngữ 自相矛盾."
    },
    {
      "q": "我怕父母不同意，正{}办着出国手续呢。",
      "a": [
        "偷偷儿"
      ],
      "py": "Wǒ pà fùmǔ bù tóngyì, zhèng tōutōur bànzhe chūguó shǒuxù ne.",
      "vi": "Tôi sợ bố mẹ không đồng ý nên đang lén làm thủ tục ra nước ngoài.",
      "note": "偷偷儿 (tōutōur) = lén lút, âm thầm; làm trạng ngữ trước động từ: 偷偷儿办, 偷偷儿来."
    },
    {
      "q": "我从来没有见过这么{}的人。",
      "a": [
        "可笑"
      ],
      "py": "Wǒ cónglái méiyǒu jiàn guo zhème kěxiào de rén.",
      "vi": "Tôi chưa từng thấy người nào nực cười như vậy.",
      "note": "可笑 = buồn cười, nực cười (thường hàm ý chê). 这么可笑的人: người nực cười đến thế."
    },
    {
      "q": "我有两个照相机，{}一个是朋友送给我的。",
      "a": [
        "其中"
      ],
      "py": "Wǒ yǒu liǎng ge zhàoxiàngjī, qízhōng yí ge shì péngyou sòng gěi wǒ de.",
      "vi": "Tôi có hai cái máy ảnh, trong đó một cái là bạn tặng.",
      "note": "其中 = trong số đó (chỉ một phần trong tổng thể vừa nhắc đến). Đứng đầu vế sau."
    },
    {
      "q": "{}你喜欢这张画儿，就送给你吧。",
      "a": [
        "既然"
      ],
      "py": "Jìrán nǐ xǐhuan zhè zhāng huàr, jiù sòng gěi nǐ ba.",
      "vi": "Đã bạn thích bức tranh này thì tặng bạn nhé.",
      "note": "既然…就…: đã… thì… (dựa trên một tiền đề đã rõ, vế sau là đề nghị, kết luận)."
    },
    {
      "q": "这首民歌真是太{}了！",
      "a": [
        "优美"
      ],
      "py": "Zhè shǒu míngē zhēn shì tài yōuměi le!",
      "vi": "Bài dân ca này thật là quá hay!",
      "note": "优美 = đẹp, thanh nhã (âm nhạc, cảnh sắc, giọng hát). 太…了: quá…"
    }
  ]
};

const TAB3_B: Tab = {
  "id": "3B",
  "label": "3B",
  "sub": "Chọn bổ ngữ xu hướng thích hợp (A, B, C, D)",
  "items": [
    {
      "q": "这种乐器吹{}的声音特别好听。",
      "a": [
        "出来"
      ],
      "py": "Zhè zhǒng yuèqì chuī chūlái de shēngyīn tèbié hǎotīng.",
      "vi": "Âm thanh thổi ra từ loại nhạc cụ này đặc biệt hay.",
      "note": "出来 chỉ sự xuất hiện, tạo ra (âm thanh) từ bên trong ra: 吹出来的声音.",
      "choices": [
        {
          "zh": "出去",
          "py": "chūqù"
        },
        {
          "zh": "上去",
          "py": "shàngqù"
        },
        {
          "zh": "出来",
          "py": "chūlái"
        },
        {
          "zh": "起来",
          "py": "qǐlái"
        }
      ]
    },
    {
      "q": "她已经病了一个多月了，要是再病{}，可能就得回国了。",
      "a": [
        "下去"
      ],
      "py": "Tā yǐjīng bìng le yí ge duō yuè le, yàoshi zài bìng xiàqù, kěnéng jiù děi huíguó le.",
      "vi": "Cô ấy đã bệnh hơn một tháng rồi, nếu còn bệnh tiếp thì có lẽ phải về nước.",
      "note": "V + 下去 = tiếp tục (hành động hoặc trạng thái đang diễn ra sẽ kéo dài thêm).",
      "choices": [
        {
          "zh": "过去",
          "py": "guòqù"
        },
        {
          "zh": "下去",
          "py": "xiàqù"
        },
        {
          "zh": "过来",
          "py": "guòlái"
        },
        {
          "zh": "起来",
          "py": "qǐlái"
        }
      ]
    },
    {
      "q": "我想给他发邮件，但是写了半天，连一句话也没写{}。",
      "a": [
        "出来"
      ],
      "py": "Wǒ xiǎng gěi tā fā yóujiàn, dànshì xiě le bàntiān, lián yí jù huà yě méi xiě chūlái.",
      "vi": "Tôi muốn gửi email cho anh ấy, nhưng viết mãi, ngay cả một câu cũng không viết ra được.",
      "note": "V + 出来 = làm ra, nghĩ ra, viết ra được kết quả: 写出来, 想出来.",
      "choices": [
        {
          "zh": "上来",
          "py": "shànglái"
        },
        {
          "zh": "出来",
          "py": "chūlái"
        },
        {
          "zh": "下来",
          "py": "xiàlái"
        },
        {
          "zh": "出去",
          "py": "chūqù"
        }
      ]
    },
    {
      "q": "老师问：“谁愿意到黑板前边来听写？”我站{}说：“老师，我来吧。”",
      "a": [
        "起来"
      ],
      "py": "Lǎoshī wèn: “Shéi yuànyì dào hēibǎn qiánbian lái tīngxiě?” Wǒ zhàn qǐlái shuō: “Lǎoshī, wǒ lái ba.”",
      "vi": "Thầy hỏi: “Ai muốn lên trước bảng để chép chính tả?” Tôi đứng dậy nói: “Thưa thầy, để em ạ.”",
      "note": "站起来 = đứng dậy. 起来 chỉ hướng từ thấp lên cao (từ ngồi sang đứng).",
      "choices": [
        {
          "zh": "出来",
          "py": "chūlái"
        },
        {
          "zh": "起来",
          "py": "qǐlái"
        },
        {
          "zh": "过去",
          "py": "guòqù"
        },
        {
          "zh": "上来",
          "py": "shànglái"
        }
      ]
    },
    {
      "q": "她难过得说{}了。",
      "a": [
        "不下去"
      ],
      "py": "Tā nánguò de shuō bu xiàqù le.",
      "vi": "Cô ấy buồn đến mức không nói tiếp được nữa.",
      "note": "说不下去 = không thể nói tiếp (bổ ngữ khả năng phủ định với 下去 = tiếp tục).",
      "choices": [
        {
          "zh": "不下来",
          "py": "bu xiàlái"
        },
        {
          "zh": "不出来",
          "py": "bu chūlái"
        },
        {
          "zh": "不下去",
          "py": "bu xiàqù"
        },
        {
          "zh": "不起来",
          "py": "bu qǐlái"
        }
      ]
    }
  ]
};

const EX4: Q[] = [
  {
    "q": "我爸爸也喜欢听音乐，{}。",
    "a": [
      "不过他喜欢听独奏"
    ],
    "py": "Wǒ bàba yě xǐhuan tīng yīnyuè, búguò tā xǐhuan tīng dúzòu.",
    "vi": "Bố tôi cũng thích nghe nhạc, có điều ông thích nghe độc tấu.",
    "note": "不过 = nhưng, có điều (chuyển ý nhẹ). Vế sau nêu điểm khác với vế trước.",
    "starts": "不过"
  },
  {
    "q": "我看这个小伙子很实在，{}。",
    "a": [
      "就收了他"
    ],
    "py": "Wǒ kàn zhège xiǎohuǒzi hěn shízài, jiù shōu le tā.",
    "vi": "Tôi thấy chàng trai này rất thật thà, nên nhận cậu ấy.",
    "note": "就 nối từ lý do đến kết quả: thấy thật thà → liền nhận. 收 = nhận (học trò, nhân viên).",
    "starts": "就"
  },
  {
    "q": "我住在三层，昨天晚上我喝多了，回到宿舍，掏出钥匙开门，可怎么也开不开，{}。",
    "a": [
      "原来掏出来的不是钥匙"
    ],
    "py": "Wǒ zhù zài sān céng, zuótiān wǎnshang wǒ hē duō le, huídào sùshè, tāo chū yàoshi kāimén, kě zěnme yě kāi bu kāi, yuánlái tāo chūlái de bú shì yàoshi.",
    "vi": "Tôi ở tầng ba, tối qua tôi uống nhiều, về ký túc xá, móc chìa khóa ra mở cửa nhưng mở mãi không được, hóa ra thứ móc ra không phải chìa khóa.",
    "note": "原来 = hóa ra (phát hiện sự thật mà trước đó không biết).",
    "starts": "原来"
  },
  {
    "q": "既然你还想再学一年，{}。",
    "a": [
      "就留下来"
    ],
    "py": "Jìrán nǐ hái xiǎng zài xué yì nián, jiù liú xiàlái.",
    "vi": "Đã bạn còn muốn học thêm một năm thì ở lại đi.",
    "note": "既然…就…: đã… thì… 留下来 = ở lại (下来 chỉ trạng thái cố định lại).",
    "starts": "就"
  },
  {
    "q": "他是一个非常热情的人，{}，他都愿意帮忙。",
    "a": [
      "不管做什么事"
    ],
    "py": "Tā shì yí ge fēicháng rèqíng de rén, bùguǎn zuò shénme shì, tā dōu yuànyì bāngmáng.",
    "vi": "Anh ấy là người rất nhiệt tình, dù làm việc gì anh ấy cũng sẵn lòng giúp.",
    "note": "不管 + từ nghi vấn (什么事) + 都: bất kể.",
    "starts": "不管"
  },
  {
    "q": "{}，我都会坚持下去的。",
    "a": [
      "不管有多难"
    ],
    "py": "Bùguǎn yǒu duō nán, wǒ dōu huì jiānchí xiàqù de.",
    "vi": "Dù khó đến đâu, tôi cũng sẽ kiên trì tiếp tục.",
    "note": "不管 + 有多 + tính từ: dù… đến đâu. 坚持下去 = kiên trì tiếp tục (下去).",
    "starts": "不管"
  },
  {
    "q": "{}，她没有告诉朋友。",
    "a": [
      "为了遵守承诺"
    ],
    "py": "Wèile zūnshǒu chéngnuò, tā méiyǒu gàosu péngyou.",
    "vi": "Để giữ lời hứa, cô ấy đã không nói với bạn.",
    "note": "为了 + mục đích, đứng đầu câu: để… 遵守承诺 = giữ lời hứa.",
    "starts": "为了"
  },
  {
    "q": "{}，他每天都起得很早。",
    "a": [
      "为了跟老师学太极拳"
    ],
    "py": "Wèile gēn lǎoshī xué tàijíquán, tā měitiān dōu qǐ de hěn zǎo.",
    "vi": "Để học thái cực quyền với thầy, ngày nào anh ấy cũng dậy rất sớm.",
    "note": "为了 + mục đích. Vế sau nêu việc làm để đạt mục đích đó.",
    "starts": "为了"
  }
];

const EX5: Q[] = [
  {
    "q": "A：这次汉语节目表演你演得真不错！\nB：哪里，{}。",
    "a": [
      "只是滥竽充数"
    ],
    "py": "A: Zhè cì Hànyǔ jiémù biǎoyǎn nǐ yǎn de zhēn búcuò! B: Nǎlǐ, zhǐshì lànyúchōngshù.",
    "vi": "A: Tiết mục tiếng Hán lần này bạn diễn thật không tồi! B: Đâu có, chỉ là cho đủ số thôi.",
    "note": "滥竽充数 = (nói khiêm tốn) bản thân không có tài thật, chỉ có mặt cho đủ số. 哪里 là cách đáp khiêm tốn trước lời khen.",
    "has": "滥竽充数"
  },
  {
    "q": "A：听说你妈妈住院了，你要不要回家去看看？\nB：我{}，我很想回家去看看，可是马上要考试了。",
    "a": [
      "正为这事矛盾"
    ],
    "py": "A: Tīngshuō nǐ māma zhùyuàn le, nǐ yào bu yào huí jiā qù kànkan? B: Wǒ zhèng wèi zhè shì máodùn, wǒ hěn xiǎng huí jiā qù kànkan, kěshì mǎshàng yào kǎoshì le.",
    "vi": "A: Nghe nói mẹ bạn nhập viện, bạn có muốn về thăm không? B: Tôi đang mâu thuẫn vì chuyện này, rất muốn về thăm nhưng sắp thi rồi.",
    "note": "矛盾 (tính từ) = mâu thuẫn, giằng xé trong lòng. 正为这事矛盾: đang phân vân vì việc này.",
    "has": "矛盾"
  },
  {
    "q": "A：他说一次能喝五瓶啤酒，你信不信？\nB：{}。",
    "a": [
      "他一定是在吹牛"
    ],
    "py": "A: Tā shuō yí cì néng hē wǔ píng píjiǔ, nǐ xìn bu xìn? B: Tā yídìng shì zài chuīniú.",
    "vi": "A: Anh ấy nói một lần uống được năm chai bia, bạn có tin không? B: Anh ấy chắc chắn đang nói khoác.",
    "note": "吹牛 = nói khoác, khoác lác (động từ ly hợp). 在吹牛: đang nói phét.",
    "has": "吹牛"
  },
  {
    "q": "A：你昨天不是跟他一起去的吗？\nB：没有啊，{}。",
    "a": [
      "我根本就没有去"
    ],
    "py": "A: Nǐ zuótiān bú shì gēn tā yìqǐ qù de ma? B: Méiyǒu a, wǒ gēnběn jiù méiyǒu qù.",
    "vi": "A: Hôm qua bạn chẳng phải đi cùng anh ấy sao? B: Đâu có, tôi hoàn toàn không đi.",
    "note": "根本 + 没(有)/不 = hoàn toàn không. 就 làm câu nói mạnh hơn.",
    "has": "根本"
  },
  {
    "q": "A：你们不是好朋友吗？\nB：谁说的？{}。",
    "a": [
      "我根本不认识他"
    ],
    "py": "A: Nǐmen bú shì hǎo péngyou ma? B: Shéi shuō de? Wǒ gēnběn bú rènshi tā.",
    "vi": "A: Các bạn chẳng phải bạn tốt sao? B: Ai nói thế? Tôi hoàn toàn không quen anh ấy.",
    "note": "根本不认识 = hoàn toàn không quen biết. 谁说的? là câu hỏi phản bác.",
    "has": "根本"
  },
  {
    "q": "A：星期一就要考试了。\nB：{}，我们星期日晚上一定要回到学校。",
    "a": [
      "不管发生什么事"
    ],
    "py": "A: Xīngqīyī jiù yào kǎoshì le. B: Bùguǎn fāshēng shénme shì, wǒmen xīngqīrì wǎnshang yídìng yào huídào xuéxiào.",
    "vi": "A: Thứ hai là thi rồi. B: Dù xảy ra chuyện gì, tối chủ nhật chúng ta nhất định phải về trường.",
    "note": "不管 + từ nghi vấn (什么事) + 都/一定: bất kể.",
    "has": "不管"
  },
  {
    "q": "A：你到这儿来，你父母知道吗？\nB：他们不知道，{}。",
    "a": [
      "我偷偷儿来的"
    ],
    "py": "A: Nǐ dào zhèr lái, nǐ fùmǔ zhīdào ma? B: Tāmen bù zhīdào, wǒ tōutōur lái de.",
    "vi": "A: Bạn đến đây, bố mẹ bạn có biết không? B: Họ không biết, tôi lén đến.",
    "note": "偷偷儿 + động từ. 我偷偷儿来的 (bỏ 是): nhấn mạnh cách thức đến.",
    "has": "偷偷"
  },
  {
    "q": "A：他说他看了昨天的比赛，可是我问他比赛的结果，他又说不知道。\nB：{}。",
    "a": [
      "那不是自相矛盾吗"
    ],
    "py": "A: Tā shuō tā kàn le zuótiān de bǐsài, kěshì wǒ wèn tā bǐsài de jiéguǒ, tā yòu shuō bù zhīdào. B: Nà bú shì zìxiāng máodùn ma?",
    "vi": "A: Anh ấy nói đã xem trận đấu hôm qua, nhưng tôi hỏi kết quả thì lại nói không biết. B: Thế chẳng phải tự mâu thuẫn sao?",
    "note": "自相矛盾 = tự mâu thuẫn (lời nói trước sau không khớp). 不是…吗: câu hỏi tu từ nhấn mạnh.",
    "has": "自相矛盾"
  }
];

const EX6: Para[] = [
  {
    "sents": [
      {
        "k": "A",
        "t": "这时，就听他们开始聊起我来了"
      },
      {
        "k": "B",
        "t": "因为旅行太累了，实在没有精神跟身边的中国人聊天儿了"
      },
      {
        "k": "C",
        "t": "有一次我坐在回北京的火车上"
      },
      {
        "k": "D",
        "t": "就装出一句汉语也不懂的样子，把眼睛一闭，靠在椅子上"
      }
    ],
    "a": "CBDA",
    "full": "有一次我坐在回北京的火车上，因为旅行太累了，实在没有精神跟身边的中国人聊天儿了，就装出一句汉语也不懂的样子，把眼睛一闭，靠在椅子上。这时，就听他们开始聊起我来了。",
    "py": "Yǒu yí cì wǒ zuò zài huí Běijīng de huǒchē shang, yīnwèi lǚxíng tài lèi le, shízài méiyǒu jīngshen gēn shēnbiān de Zhōngguórén liáotiānr le, jiù zhuāng chū yí jù Hànyǔ yě bù dǒng de yàngzi, bǎ yǎnjing yí bì, kào zài yǐzi shang. Zhè shí, jiù tīng tāmen kāishǐ liáo qǐ wǒ lái le.",
    "vi": "Có lần tôi ngồi trên chuyến tàu về Bắc Kinh, vì chuyến đi quá mệt, thật sự không còn sức trò chuyện với những người Trung Quốc ngồi cạnh, nên giả vờ như không hiểu một câu tiếng Hán nào, nhắm mắt lại, dựa vào ghế. Lúc này, tôi nghe thấy họ bắt đầu nói chuyện về tôi.",
    "note": "C nêu thời gian và địa điểm. B nêu lý do (因为…). D là hành động kết quả của B (就装出…). A (这时…) nối tiếp diễn biến sau hành động đó."
  },
  {
    "sents": [
      {
        "k": "A",
        "t": "这个说，他可能是美国人；那个说，他一定是德国人"
      },
      {
        "k": "B",
        "t": "为了继续听下去，我好容易才让自己没笑出来"
      },
      {
        "k": "C",
        "t": "他们的话说得特有意思"
      },
      {
        "k": "D",
        "t": "有的说，他穿着一条旧裤子，是个穷留学生；有的说，他也许是个记者"
      }
    ],
    "a": "CADB",
    "full": "他们的话说得特有意思。这个说，他可能是美国人；那个说，他一定是德国人。有的说，他穿着一条旧裤子，是个穷留学生；有的说，他也许是个记者。为了继续听下去，我好容易才让自己没笑出来。",
    "py": "Tāmen de huà shuō de tè yǒu yìsi. Zhège shuō, tā kěnéng shì Měiguórén; nàge shuō, tā yídìng shì Déguórén. Yǒude shuō, tā chuān zhe yì tiáo jiù kùzi, shì ge qióng liúxuéshēng; yǒude shuō, tā yěxǔ shì ge jìzhě. Wèile jìxù tīng xiàqù, wǒ hǎoróngyì cái ràng zìjǐ méi xiào chūlái.",
    "vi": "Lời họ nói thật thú vị. Người này nói anh ta có thể là người Mỹ; người kia nói anh ta chắc chắn là người Đức. Có người nói anh ta mặc chiếc quần cũ, là du học sinh nghèo; có người nói biết đâu anh ta là nhà báo. Để tiếp tục nghe, tôi phải khó khăn lắm mới nhịn được không bật cười.",
    "note": "C là câu mở (nhận xét chung). A rồi D liệt kê các suy đoán (这个说/那个说 → 有的说…有的说…). B (为了继续听下去) là phản ứng của người kể, đứng cuối."
  }
];

const EX7: Fix[] = [
  {
    "wrong": "她已经偷偷儿病了好几天了，我们都不知道。",
    "a": "她已经病了好几天了，我们都不知道。",
    "py": "Tā yǐjīng bìng le hǎo jǐ tiān le, wǒmen dōu bù zhīdào.",
    "vi": "Cô ấy đã bệnh mấy ngày rồi mà chúng tôi đều không biết.",
    "note": "偷偷儿 mô tả hành động cố ý làm lén (偷偷儿来, 偷偷儿说). Bị bệnh không phải hành động có chủ ý nên không dùng. Bỏ 偷偷儿."
  },
  {
    "wrong": "既然你病了，就不想去上课。",
    "a": "既然你病了，就别去上课。",
    "py": "Jìrán nǐ bìng le, jiù bié qù shàngkè.",
    "vi": "Đã bị bệnh rồi thì đừng đi học.",
    "note": "既然…就…: vế sau thường là đề nghị, khuyên bảo dựa trên tiền đề đã rõ (别, 不要, 应该…). Không dùng 不想 (ý muốn của chủ ngữ).",
    "alt": [
      "既然你病了，就不要去上课。"
    ]
  },
  {
    "wrong": "既然这些是我学过的生词，所以我记住了。",
    "a": "因为这些是我学过的生词，所以我记住了。",
    "py": "Yīnwèi zhèxiē shì wǒ xué guo de shēngcí, suǒyǐ wǒ jì zhù le.",
    "vi": "Vì những từ này là từ mới tôi đã học nên tôi nhớ được.",
    "note": "既然 đi với 就, không đi với 所以. Câu này nêu nguyên nhân – kết quả nên dùng 因为…所以….",
    "alt": [
      "既然这些是我学过的生词，我就记住了。"
    ]
  },
  {
    "wrong": "不管天气不好，我们也得去上课。",
    "a": "不管天气好不好，我们也得去上课。",
    "py": "Bùguǎn tiānqì hǎo bu hǎo, wǒmen yě děi qù shàngkè.",
    "vi": "Dù thời tiết tốt hay không, chúng tôi cũng phải đi học.",
    "note": "不管 phải đi với hình thức nghi vấn hoặc lựa chọn (好不好, 什么, 多…, 还是…), không đi với một vế khẳng định/phủ định đơn.",
    "alt": [
      "不管天气好不好，我们都得去上课。"
    ]
  },
  {
    "wrong": "不管这个问题非常难，我们都把它要解决（jiějué, to solve）。",
    "a": "不管这个问题难不难，我们都把它要解决。",
    "py": "Bùguǎn zhège wèntí nán bu nán, wǒmen dōu bǎ tā yào jiějué.",
    "vi": "Dù vấn đề này khó hay không, chúng tôi cũng phải giải quyết nó.",
    "note": "不管 + 难不难 (hình thức nghi vấn). Sách chỉ yêu cầu sửa 非常难 thành 难不难.",
    "alt": [
      "不管这个问题难不难，我们都要把它解决。",
      "不管这个问题难不难，我们都要解决它。"
    ],
    "warn": "Câu gốc còn lỗi vị trí: 要 phải đứng trước 把 (都要把它解决). Đáp án sách chỉ sửa 难不难, quiz chấp nhận cả bản sách và bản đã sửa thêm."
  },
  {
    "wrong": "不管下大雨，我们也不怕。",
    "a": "不管下不下雨，我们也不怕。",
    "py": "Bùguǎn xià bu xià yǔ, wǒmen yě bú pà.",
    "vi": "Dù có mưa hay không, chúng tôi cũng không sợ.",
    "note": "不管 + hình thức nghi vấn (下不下雨). Sách sửa 下大 thành 下不下.",
    "alt": [
      "不管下不下大雨，我们也不怕。",
      "不管下不下雨，我们都不怕。"
    ]
  },
  {
    "wrong": "不但他不上课，而且去玩儿。",
    "a": "他不但不上课，而却去玩儿。",
    "py": "Tā búdàn bú shàngkè, ér què qù wánr.",
    "vi": "Anh ấy không những không đi học mà ngược lại còn đi chơi.",
    "note": "Cùng một chủ ngữ (他) thì 不但 đứng sau chủ ngữ: 他不但不上课. Vế sau mang nghĩa ngược lại nên dùng 反而/却, không dùng 而且.",
    "alt": [
      "他不但不上课，反而去玩儿。",
      "他不但不上课，却去玩儿。",
      "他不但不上课，反而去玩儿了。"
    ],
    "warn": "Đáp án sách ghi 而却, cách nói không thường gặp. Thường dùng 反而 hoặc 却, quiz chấp nhận cả hai."
  },
  {
    "wrong": "老师的问题，我不但不会回答，她也不会回答。",
    "a": "老师的问题，不但我不会回答，他也不会回答。",
    "py": "Lǎoshī de wèntí, búdàn wǒ bú huì huídá, tā yě bú huì huídá.",
    "vi": "Câu hỏi của thầy, không những tôi không trả lời được, anh ấy cũng không trả lời được.",
    "note": "Hai vế có chủ ngữ khác nhau (我 / 他) thì 不但 đứng trước chủ ngữ thứ nhất: 不但我不会回答，他也不会回答.",
    "alt": [
      "老师的问题，不但我不会回答，她也不会回答。"
    ]
  }
];

const norm = (s: string) =>
  s.replace(/[（(][^）)]*[）)]/g, "").replace(/[^\p{L}\p{N}]/gu, "");

// Chấm "dễ tính" (FixTab, khi bật cfg.lenient)
const lenient = (s: string) =>
  norm(s)
    .replace(/^(我们|你们|他们|她们|咱们|我|你|他|她)/, "")
    .replace(/[了吧]$/, "");

const TITLES: Record<string, { t: string; s: string }> = {
  "3A": { t: "3A. 选词填空", s: "Chọn từ trong khung điền vào chỗ trống (có từ dùng hai lần)" },
  "3B": { t: "3B. 选词填空", s: "Chọn từ đúng trong hai từ gần nghĩa" },
  "4": { t: "4. 用括号里的词语完成句子", s: "Gõ phần còn thiếu của câu, dùng từ trong ngoặc" },
  "5": { t: "5. 用括号里的词语完成会话", s: "Gõ phần còn thiếu của hội thoại, dùng từ trong ngoặc" },
  "6": { t: "6. 连句成段", s: "Bấm vào các câu theo thứ tự đúng để thành đoạn văn" },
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

// ===== FillTab (Dùng cho bài 3A, 3B) =====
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
                            ? "Đã dùng đúng từ yêu cầu (câu mở, hãy so với đáp án sách bên dưới)."
                            : it.starts
                              ? "Đúng cấu trúc, câu bắt đầu bằng từ yêu cầu. Hãy so với đáp án sách bên dưới."
                              : "Khớp đáp án."}
                        </p>
                      ) : (
                        <p className="font-semibold text-rose-700">
                          Chưa đúng.
                        </p>
                      )}
                      <p className="mt-1 text-slate-700">
                        Đáp án:{" "}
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
            <div key={i} className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex gap-3">
                <Num n={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-sm text-slate-500">
                    Bấm các câu theo thứ tự đúng (đã chọn {cur.length}/{it.sents.length}).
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
                            setOrd({ ...ord, [i]: idx >= 0 ? cur.filter((x) => x !== s.k) : [...cur, s.k] })
                          }
                          className={
                            "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left font-serif text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300 " +
                            cls
                          }
                        >
                          <span className="w-5 shrink-0 font-sans text-sm text-slate-400">{s.k}.</span>
                          <span className="flex-1">{s.t}</span>
                          <span
                            className={
                              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-sans text-xs " +
                              (idx >= 0 ? "bg-sky-600 text-white" : "bg-slate-200 text-transparent")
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
                      <p className="mt-1 font-serif text-lg leading-8 text-slate-900">{it.full}</p>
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
const KEYS = ["3A", "3B", "4", "5", "6", "7"];

export default function Lesson5Quiz() {
  const [tab, setTab] = useState("3A");

  const render = (k: string) => {
    if (k === "3A") return <FillTab tab={TAB3_A} />;
    if (k === "3B") return <FillTab tab={TAB3_B} />;
    if (k === "4") return <MultiFillTab items={EX4} />;
    if (k === "5") return <MultiFillTab items={EX5} />;
    if (k === "6") return <ParaTab EX6={EX6} />;
    return <FixTab EX7={EX7} />;
  };

  return (
    <div className="mx-auto">
      <p className="mb-2 text-sm text-slate-500">
        汉语教程（第3版）第三册 上 · 第七课 成语故事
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