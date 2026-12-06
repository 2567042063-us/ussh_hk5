/* Từ vựng về gia đình & quan hệ, lấy từ Đơn nguyên 2 và 3.
   - Từ trong bài: src ghi rõ nơi xuất hiện (ĐN = đơn nguyên, B = bài).
   - Từ mở rộng (ext: true): không có trong bài, thêm vào để đủ hệ thống xưng hô.
   Muốn thêm từ: thêm một dòng [chữ Hán, pinyin, nghĩa, nguồn, ví dụ HTML?] vào đúng nhóm. */

export type Word = {
  zh: string;
  py: string;
  vi: string;
  cat: string;
  src: string;
  ext?: boolean;
  example?: string;
};

export const CATEGORIES = [
  "Vợ chồng",
  "Cha mẹ & con cái",
  "Giai đoạn lớn lên",
  "Anh chị em",
  "Họ hàng",
  "Ông bà & cháu",
  "Bên chồng / bên vợ",
  "Gia đình & sum họp",
  "Hôn nhân & tình yêu",
  "Nam – nữ",
] as const;

type Row = [zh: string, py: string, vi: string, src?: string, example?: string];
const mk = (cat: string, rows: Row[], ext = false): Word[] =>
  rows.map(([zh, py, vi, src, example]) => ({
    zh,
    py,
    vi,
    cat,
    src: ext ? "Mở rộng" : (src ?? ""),
    ext,
    example,
  }));

export const WORDS: Word[] = [
  /* ---- Vợ chồng ---- */
  ...mk("Vợ chồng", [
    ["夫妻", "fūqī", "vợ chồng", "ĐN2·B3; ĐN3·B3, B4"],
    ["丈夫", "zhàngfu", "chồng", "ĐN2·B1, B3; ĐN3·B2"],
    ["妻子", "qīzi", "vợ", "ĐN2·B3; ĐN3·B3"],
    ["媳妇", "xífù", "vợ (khẩu ngữ); cũng có nghĩa con dâu", "ĐN2·B2"],
    ["夫妻关系", "fūqī guānxi", "quan hệ vợ chồng", "ĐN2·B3"],
    ["模范丈夫", "mófàn zhàngfu", "người chồng mẫu mực", "ĐN2·B3"],
    ["家庭妇男", "jiātíng fùnán", "đàn ông nội trợ", "ĐN2·B3"],
    [
      "甩手大爷",
      "shuǎishǒu dàye",
      "ông chủ phủi tay (chồng chẳng đụng tay vào việc nhà)",
      "ĐN2·B3",
    ],
    ["男朋友", "nánpéngyou", "bạn trai", "ĐN2·B3 (bài tập)"],
  ]),
  ...mk(
    "Vợ chồng",
    [
      ["老公", "lǎogōng", "chồng (cách gọi thân mật)"],
      ["老婆", "lǎopo", "vợ (cách gọi thân mật)"],
      [
        "那口子",
        "nà kǒu zi",
        "nhà tôi, ông xã, bà xã (khẩu ngữ chỉ vợ hoặc chồng)",
        "",
        "Ví dụ: 他们两口子感情真好。(Hai vợ chồng họ tình cảm thật tốt.)",
      ],
      ["家庭主妇", "jiātíng zhǔfù", "bà nội trợ"],
    ],
    true,
  ),

  /* ---- Cha mẹ & con cái ---- */
  ...mk("Cha mẹ & con cái", [
    ["爸爸", "bàba", "bố, ba", "ĐN2·B1; ĐN3·B1 (chú thích)"],
    ["妈妈", "māma", "mẹ", "ĐN2·B1"],
    ["父母", "fùmǔ", "cha mẹ", "ĐN2·B1; ĐN3·B2, B4"],
    ["父亲", "fùqin", "cha, người cha", "ĐN3·B4"],
    ["母亲", "mǔqin", "mẹ, người mẹ", "ĐN2·B2 (chú thích); ĐN3·B4"],
    ["儿子", "érzi", "con trai", "ĐN3·B1, B2"],
    ["独生子", "dúshēngzǐ", "con trai một", "ĐN3·B1"],
    ["孩子", "háizi", "con; trẻ con", "ĐN2·B1, B4; ĐN3·B2, B4"],
    ["子女", "zǐnǚ", "con cái (con trai và con gái)", "ĐN3·B4"],
  ]),
  ...mk(
    "Cha mẹ & con cái",
    [
      ["女儿", "nǚ'ér", "con gái"],
      ["独生女", "dúshēngnǚ", "con gái một"],
    ],
    true,
  ),

  /* ---- Giai đoạn lớn lên ---- */
  ...mk("Giai đoạn lớn lên", [
    ["婴儿", "yīng'ér", "trẻ sơ sinh", "ĐN3·B4"],
    [
      "幼儿",
      "yòu'ér",
      "trẻ nhỏ (tuổi mẫu giáo)",
      "ĐN2·B4; ĐN3·B4",
      `<p><span>幼</span> <span class="text-gray-400 mx-2">[yòu][ẤU]</span>  __ nhỏ tuổi có sức lực (力) yếu (幺)</p> <p>幼儿园: nhà trẻ; trường mẫu giáo</p>`,
    ],
    ["学龄", "xuélíng", "tuổi đi học", "ĐN3·B4"],
    ["青少年", "qīngshàonián", "thanh thiếu niên", "ĐN3·B4"],
    ["青年", "qīngnián", "thanh niên", "ĐN3·B4"],
    ["成年", "chéngnián", "trưởng thành", "ĐN3·B4"],
    ["老人", "lǎorén", "người già", "ĐN2·B4"],
  ]),

  /* ---- Anh chị em ---- */
  ...mk("Anh chị em", [
    ["兄弟", "xiōngdì", "anh em trai", "ĐN2·B2 (chú thích)"],
    ["哥哥", "gēge", "anh trai", "ĐN3·B1 (chú thích)"],
    ["弟弟", "dìdi", "em trai", "ĐN3·B1 (chú thích)"],
    ["姐姐", "jiějie", "chị gái", "ĐN2·B2"],
    ["妹妹", "mèimei", "em gái", "ĐN2·B2 (chú thích)"],
  ]),
  ...mk(
    "Anh chị em",
    [
      ["姐妹", "jiěmèi", "chị em gái"],
      ["兄弟姐妹", "xiōngdì jiěmèi", "anh chị em ruột"],
    ],
    true,
  ),

  /* ---- Họ hàng ---- */
  ...mk("Họ hàng", [
    ["亲戚", "qīnqi", "họ hàng, bà con", "ĐN2·B2"],
    [
      "堂弟",
      "tángdì",
      "em họ nội (con của anh/em trai bố, nhỏ tuổi hơn mình)",
      "ĐN3·B1",
    ],
    ["婶婶", "shěnshen", "thím (vợ của em trai bố)", "ĐN3·B1"],
    ["弟媳", "dìxí", "em dâu (vợ của em trai)", "ĐN3·B1"],
    [
      "舅舅",
      "jiùjiu",
      "cậu (anh/em trai của mẹ); chú thích viết tắt là 舅",
      "ĐN2·B2",
    ],
    ["二舅", "èrjiù", "cậu hai", "ĐN2·B2"],
    ["外甥", "wàisheng", "cháu ngoại (con của chị/em gái)", "ĐN2·B2"],
  ]),
  ...mk(
    "Họ hàng",
    [
      ["叔叔", "shūshu", "chú (em trai của bố)"],
      ["伯父", "bófù", "bác (anh trai của bố)"],
      ["伯母", "bómǔ", "bác gái (vợ của bác)"],
      ["姑姑", "gūgu", "cô (chị/em gái của bố)"],
      ["姑父", "gūfu", "dượng (chồng của cô)"],
      ["舅妈", "jiùmā", "mợ (vợ của cậu)"],
      ["阿姨", "āyí", "dì (chị/em gái của mẹ)"],
      ["姨夫", "yífu", "dượng (chồng của dì)"],
      ["堂哥", "tánggē", "anh họ nội (con của anh/em trai bố)"],
      ["表弟", "biǎodì", "em họ bên ngoại (con của cô, cậu, dì)"],
      ["表哥", "biǎogē", "anh họ bên ngoại (con của cô, cậu, dì)"],
      ["外甥女", "wàishengnǚ", "cháu gái ngoại (con gái của chị/em gái)"],
      ["侄子", "zhízi", "cháu trai (con của anh/em trai mình)"],
      ["嫂子", "sǎozi", "chị dâu (vợ của anh trai)"],
    ],
    true,
  ),

  /* ---- Ông bà & cháu ---- */
  ...mk("Ông bà & cháu", [["爷爷", "yéye", "ông nội", "ĐN2·B1 (bài tập)"]]),
  ...mk(
    "Ông bà & cháu",
    [
      ["奶奶", "nǎinai", "bà nội"],
      ["外公", "wàigōng", "ông ngoại"],
      ["外婆", "wàipó", "bà ngoại"],
      ["孙子", "sūnzi", "cháu nội trai"],
      ["外孙", "wàisūn", "cháu ngoại (con của con gái)"],
    ],
    true,
  ),

  /* ---- Bên chồng / bên vợ ---- */
  ...mk("Bên chồng / bên vợ", [
    ["公婆", "gōngpó", "bố mẹ chồng", "ĐN2·B1"],
    ["婆家", "pójiā", "nhà chồng (nhà bố mẹ chồng)", "ĐN2·B1"],
    ["丈母娘", "zhàngmuniáng", "mẹ vợ", "ĐN2·B2"],
  ]),
  ...mk(
    "Bên chồng / bên vợ",
    [
      ["公公", "gōnggong", "bố chồng"],
      ["婆婆", "pópo", "mẹ chồng"],
      ["岳父", "yuèfù", "bố vợ"],
      ["岳母", "yuèmǔ", "mẹ vợ (cách nói trang trọng)"],
      ["儿媳", "érxí", "con dâu"],
      ["女婿", "nǚxu", "con rể"],
      ["娘家", "niángjia", "nhà mẹ đẻ (của người vợ)"],
    ],
    true,
  ),

  /* ---- Gia đình & sum họp ---- */
  ...mk("Gia đình & sum họp", [
    ["家庭", "jiātíng", "gia đình", "ĐN2·B3, B4; ĐN3·B2, B4"],
    ["家人", "jiārén", "người nhà", "ĐN2·B1"],
    ["一家人", "yì jiā rén", "cả nhà", "ĐN2·B1; ĐN3·B2"],
    ["一家三口", "yì jiā sān kǒu", "gia đình ba người", "ĐN2·B1"],
    ["老少三代", "lǎo shào sān dài", "già trẻ ba thế hệ", "ĐN2·B1"],
    ["世世代代", "shìshì dàidài", "đời đời, nhiều thế hệ", "ĐN3·B4"],
    ["跨国家庭", "kuàguó jiātíng", "gia đình đa quốc tịch", "ĐN3·B2"],
    [
      "双职工家庭",
      "shuāngzhígōng jiātíng",
      "gia đình hai vợ chồng cùng đi làm",
      "ĐN2·B4",
    ],
    ["用人家庭", "yòngrén jiātíng", "gia đình thuê người giúp việc", "ĐN2·B4"],
    ["团聚", "tuánjù", "sum họp, đoàn tụ", "ĐN2·B1; ĐN3·B2"],
    ["团圆饭", "tuányuánfàn", "bữa cơm đoàn viên", "ĐN2·B1"],
    ["年夜饭", "niányèfàn", "bữa cơm tất niên", "ĐN2·B1"],
    ["老家", "lǎojiā", "quê nhà, quê gốc", "ĐN2·B2"],
  ]),
  ...mk(
    "Gia đình & sum họp",
    [
      ["大家庭", "dàjiātíng", "đại gia đình"],
      ["小家庭", "xiǎojiātíng", "gia đình nhỏ (hai vợ chồng và con)"],
      [
        "全家福",
        "quánjiāfú",
        "ảnh cả nhà (bức ảnh cả nhà sum vầy hạnh phúc)",
        "",
        `过年的时候，我们全家人拍了一张全家福。(Guònián de shíhou, wǒmen quánjiārén pāile yī zhāng quánjiāfú.)→ Vào dịp Tết, cả nhà chúng tôi đã chụp một tấm ảnh gia đình.`,
      ],
    ],
    true,
  ),

  /* ---- Hôn nhân & tình yêu ---- */
  ...mk("Hôn nhân & tình yêu", [
    ["婚姻", "hūnyīn", "hôn nhân", "ĐN3·B3, B4"],
    ["结婚", "jiéhūn", "kết hôn", "ĐN3·B1"],
    ["离婚", "líhūn", "ly hôn", "ĐN3·B3"],
    ["婚礼", "hūnlǐ", "đám cưới, lễ cưới", "ĐN3·B1"],
    ["登记", "dēngjì", "đăng ký (kết hôn)", "ĐN3·B1"],
    ["未婚", "wèihūn", "chưa kết hôn", "ĐN2·B3"],
    ["爱情", "àiqíng", "tình yêu (nam nữ)", "ĐN3·B4"],
    ["跨国恋", "kuàguó liàn", "tình yêu xuyên quốc gia", "ĐN3·B2"],
  ]),
  ...mk(
    "Hôn nhân & tình yêu",
    [
      ["恋爱", "liàn'ài", "yêu đương"],
      ["订婚", "dìnghūn", "đính hôn"],
      ["新郎", "xīnláng", "chú rể"],
      ["新娘", "xīnniáng", "cô dâu"],
      ["单身", "dānshēn", "độc thân"],
    ],
    true,
  ),

  /* ---- Nam – nữ ---- */
  ...mk("Nam – nữ", [
    ["妇女", "fùnǚ", "phụ nữ", "ĐN2·B3"],
    ["男子", "nánzǐ", "nam giới, đàn ông", "ĐN2·B3"],
    ["男人", "nánrén", "đàn ông", "ĐN2·B3"],
    ["女青年", "nǚ qīngnián", "thanh nữ", "ĐN2·B3"],
    ["小伙子", "xiǎohuǒzi", "chàng trai", "ĐN2·B3; ĐN3·B2"],
    ["姑娘", "gūniang", "cô gái", "ĐN2·B3"],
  ]),
];
