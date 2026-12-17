/* =====================================================================
   TỪ VỰNG GTHN 5 (汉语教程 第三册 上) — BÀI 6: 吃葡萄
   Đặt file này tại:  _data/lesson06/vocab.ts
   Từ mới: file PDF (bai6__dragged__2.pdf, 37 từ)
   Ví dụ / phân biệt: file pptx của giáo viên (không gắn nhãn);
   ví dụ mình tự thêm gắn  added: true  -> hiện nhãn "+ thêm".
   ---------------------------------------------------------------------
   HIGHLIGHT: thêm vào mảng của câu đó
     hl:   ["不料"]   -> tô trong câu tiếng Trung
     hlPy: ["búliào"] -> tô trong pinyin
     hlVi: ["không ngờ"] -> tô trong tiếng Việt
   ===================================================================== */

import type {
  Gthnq5VocabEntry as Entry,
  Gthnq5VocabSection as Section,
} from "@shared/types/gthnq5";

export const POS_LABEL: Record<string, string> = {
  名: "danh từ",
  动: "động từ",
  形: "tính từ",
  副: "phó từ",
  连: "liên từ",
  介: "giới từ",
  量: "lượng từ",
  数: "số từ",
  助: "trợ từ",
  成语: "thành ngữ",
  动宾: "cụm động tân",
  专名: "tên riêng",
  谚语: "tục ngữ",
  代: "đại từ",
};

const MAIN: Entry[] = [
  {
    id: 1,
    zh: "葡萄",
    py: "pútao",
    pos: ["名"],
    hanViet: "BỒ ĐÀO",
    vi: "nho",
    en: "grape",
    usage: [
      {
        label: "Lượng từ",
        items: [
          { zh: "一颗葡萄", py: "yì kē pútao", vi: "một quả nho" },
          { zh: "一串葡萄", py: "yí chuàn pútao", vi: "một chùm nho" },
        ],
      },
      {
        label: "Động từ đi kèm",
        items: [
          { zh: "吃葡萄", py: "chī pútao", vi: "ăn nho" },
          { zh: "摘葡萄", py: "zhāi pútao", vi: "hái nho" },
          { zh: "种葡萄", py: "zhòng pútao", vi: "trồng nho" },
        ],
      },
    ],
    examples: [
      {
        zh: "葡萄熟了。",
        py: "Pútao shú le.",
        vi: "Nho chín rồi.",
        hl: ["葡萄"],
      },
      {
        zh: "这串葡萄又大又甜。",
        py: "Zhè chuàn pútao yòu dà yòu tián.",
        vi: "Chùm nho này vừa to vừa ngọt.",
        hl: ["这串葡萄"],
        added: true,
      },
    ],
    related: [
      {
        label: "葡萄干",
        pos: ["名"],
        zh: "葡萄干",
        py: "pútaogān",
        hanViet: "BỒ ĐÀO CAN",
        vi: "nho khô",
        examples: [
          {
            zh: "我喜欢吃葡萄干。",
            py: "Wǒ xǐhuan chī pútaogān.",
            vi: "Tôi thích ăn nho khô.",
            hl: ["葡萄干"],
            added: true,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    zh: "来",
    py: "lái",
    pos: ["名"],
    hanViet: "LAI",
    vi: "(thời gian) nay, từ trước đến nay",
    en: "up to the present",
    usage: [
      {
        label: "Kết hợp hay gặp (khoảng thời gian tính đến lúc nói)",
        items: [
          {
            zh: "一段时间来",
            py: "yí duàn shíjiān lái",
            vi: "khoảng thời gian vừa rồi",
          },
          { zh: "以来", py: "yǐlái", vi: "từ… đến nay" },
          { zh: "几天来", py: "jǐ tiān lái", vi: "mấy ngày nay" },
          { zh: "三个月来", py: "sān ge yuè lái", vi: "ba tháng nay" },
        ],
      },
    ],
    examples: [
      {
        zh: "我们认识以来，这还是第一次吵架。",
        py: "Wǒmen rènshi yǐlái, zhè háishì dì-yī cì chǎojià.",
        vi: "Từ khi tụi mình quen nhau đến nay, đây là lần đầu tiên cãi nhau.",
        hl: ["以来"],
      },
      {
        zh: "长期以来，他都保持着早起的习惯。",
        py: "Chángqī yǐlái, tā dōu bǎochí zhe zǎoqǐ de xíguàn.",
        vi: "Lâu nay, anh ấy vẫn luôn duy trì thói quen dậy sớm.",
        hl: ["长期以来"],
      },
      {
        zh: "我很久以来就想学中文了。",
        py: "Wǒ hěn jiǔ yǐlái jiù xiǎng xué Zhōngwén le.",
        vi: "Tôi từ rất lâu đã muốn học tiếng Trung rồi.",
        hl: ["以来"],
      },
      {
        zh: "经过几个月来的努力，大家终于取得了令人满意的成绩。",
        py: "Jīngguò jǐ ge yuè lái de nǔlì, dàjiā zhōngyú qǔdé le lìng rén mǎnyì de chéngjì.",
        vi: "Qua nỗ lực mấy tháng nay, mọi người cuối cùng đã đạt được thành tích đáng hài lòng.",
        hl: ["几个月来"],
      },
      {
        zh: "这个问题，多少年来都没有得到解决。",
        py: "Zhège wèntí, duōshao nián lái dōu méiyǒu dédào jiějué.",
        vi: "Vấn đề này, bao nhiêu năm nay vẫn chưa được giải quyết.",
        hl: ["多少年来"],
      },
      {
        zh: "几年来，他一直在国外工作。",
        py: "Jǐ nián lái, tā yìzhí zài guówài gōngzuò.",
        vi: "Mấy năm nay, anh ấy luôn làm việc ở nước ngoài.",
        hl: ["几年来"],
        added: true,
      },
    ],
    notes: [
      "来 ở đây biểu thị khoảng thời gian từ một lúc nào đó trong quá khứ cho đến khi nói. Đứng sau cụm chỉ thời gian: 几年来、三个月来.",
    ],
  },
  {
    id: 3,
    zh: "半死不活",
    py: "bànsǐ-bùhuó",
    pos: ["成语"],
    hanViet: "BÁN TỬ BẤT HOẠT",
    vi: "dở sống dở chết, lờ đờ, không ra sống cũng không ra chết, chết dần chết mòn, sống thoi thóp, còi cọc, héo hắt, èo uột, lụi dần",
    en: "half dead",
    usage: [
      {
        label:
          "Mẫu 半A不B (A, B nghĩa giống hoặc trái nhau; động từ hoặc tính từ)",
        items: [
          { zh: "半懂不懂", py: "bàn dǒng bù dǒng", vi: "hiểu nửa vời, lơ mơ" },
          {
            zh: "半生不熟",
            py: "bàn shēng bù shú",
            vi: "nửa sống nửa chín, sống sượng",
          },
          { zh: "半新不旧", py: "bàn xīn bù jiù", vi: "không mới không cũ" },
          { zh: "半死不活", py: "bàn sǐ bù huó", vi: "dở sống dở chết" },
          { zh: "半上不下", py: "bàn shàng bù xià", vi: "lưng chừng, lửng lơ" },
        ],
      },
    ],
    examples: [
      {
        zh: "今天的饭半生不熟的，一点都不好吃。",
        py: "Jīntiān de fàn bàn shēng bù shú de, yìdiǎn dōu bù hǎochī.",
        vi: "Cơm hôm nay sống sống sượng sượng, ăn chẳng ra gì cả.",
        hl: ["半生不熟"],
        hlVi: ["sống sống sượng sượng"],
      },
      {
        zh: "他半懂不懂地点了点头。",
        py: "Tā bàn dǒng bù dǒng de diǎn le diǎn tóu.",
        vi: "Anh ấy gật đầu một cách nửa hiểu nửa không.",
        hl: ["半懂不懂"],
        added: true,
      },
    ],
    related: [
      {
        label: "半生不熟的熟",
        pos: ["形", "动"],
        zh: "熟",
        py: "shú / shóu",
        hanViet: "THỤC",
        vi: "chín; quen thuộc",
        usage: [
          {
            label: "Kết hợp hay gặp",
            items: [
              { zh: "葡萄熟了", py: "pútao shú le", vi: "nho chín rồi" },
              { zh: "饭熟了", py: "fàn shú le", vi: "cơm chín rồi" },
            ],
          },
        ],
        examples: [
          {
            zh: "葡萄熟了。",
            py: "Pútao shú le.",
            vi: "Nho chín rồi.",
            hl: ["熟"],
          },
          {
            zh: "饭熟了。",
            py: "Fàn shú le.",
            vi: "Cơm chín rồi.",
            hl: ["熟"],
          },
        ],
      },
    ],
    notes: [
      "半A不B diễn tả hai tình trạng đối lập cùng tồn tại, thường mang sắc thái không hài lòng, không thích (theo phần Chú thích 1 trong sách).",
    ],
  },
  {
    id: 4,
    zh: "不料",
    py: "búliào",
    pos: ["连"],
    hanViet: "BẤT LIỆU",
    vi: "không ngờ, nào ngờ (chuyển ý)",
    en: "unexpectedly; to one’s surprise",
    usage: [
      {
        label: "Cấu trúc đi kèm (đầu vế sau, thường kèm phó từ)",
        items: [
          { zh: "不料……却……", py: "búliào… què…", vi: "không ngờ… lại…" },
          { zh: "不料……竟……", py: "búliào… jìng…", vi: "không ngờ… lại…" },
          {
            zh: "不料……还 / 仍 / 倒……",
            py: "búliào… hái / réng / dào…",
            vi: "không ngờ… vẫn / lại…",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "本来打算去动物园，不料来了位朋友，没去成。",
        py: "Běnlái dǎsuàn qù dòngwùyuán, búliào lái le wèi péngyou, méi qù chéng.",
        vi: "Vốn định đi sở thú, nào ngờ có người bạn đến nên không đi được.",
        hl: ["不料"],
        hlVi: ["nào ngờ"],
      },
      {
        zh: "总以为他要反对的，不料他竟同意了。",
        py: "Zǒng yǐwéi tā yào fǎnduì de, búliào tā jìng tóngyì le.",
        vi: "Cứ tưởng anh ấy sẽ phản đối, không ngờ anh ấy lại đồng ý.",
        hl: ["不料", "竟"],
        hlVi: ["không ngờ"],
      },
      {
        zh: "我想她不愿意跟我一起去，不料她说很高兴和我一起走。",
        py: "Wǒ xiǎng tā bú yuànyì gēn wǒ yìqǐ qù, búliào tā shuō hěn gāoxìng hé wǒ yìqǐ zǒu.",
        vi: "Tôi nghĩ cô ấy không muốn đi cùng tôi, không ngờ cô ấy nói rất vui được đi cùng tôi.",
        hl: ["不料"],
      },
    ],
    compare: [
      {
        title: "不料 vs 没想到",
        points: [
          {
            zh: "不料",
            py: "búliào",
            desc: "Liên từ, thiên văn viết; chỉ đứng ĐẦU vế sau để chuyển ý. Vế trước nêu tình huống hoặc dự định ban đầu.",
          },
          {
            zh: "没想到",
            py: "méi xiǎngdào",
            desc: "Khẩu ngữ, linh hoạt hơn: đứng đầu câu hoặc đầu vế, có thể đứng riêng như một cảm thán (没想到!).",
            eg: [
              {
                zh: "没想到他同意了。",
                py: "Méi xiǎngdào tā tóngyì le.",
                vi: "Không ngờ anh ấy đồng ý.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    zh: "竟然",
    py: "jìngrán",
    pos: ["副"],
    hanViet: "CẢNH NHIÊN",
    vi: "không ngờ, vậy mà (ngoài dự đoán)",
    en: "unexpectedly; to one’s surprise",
    usage: [
      {
        label: "竟然 + động từ",
        items: [
          { zh: "竟然忘了", py: "jìngrán wàng le", vi: "vậy mà quên" },
          { zh: "竟然答应了", py: "jìngrán dāying le", vi: "vậy mà đồng ý" },
        ],
      },
      {
        label: "竟然 + tính từ",
        items: [
          {
            zh: "竟然如此简单",
            py: "jìngrán rúcǐ jiǎndān",
            vi: "vậy mà đơn giản đến thế",
          },
          {
            zh: "竟然这么快",
            py: "jìngrán zhème kuài",
            vi: "vậy mà nhanh thế này",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他真大意，竟然忘了地址。",
        py: "Tā zhēn dàyi, jìngrán wàng le dìzhǐ.",
        vi: "Anh ấy thật sơ ý, vậy mà quên cả địa chỉ.",
        hl: ["竟然忘了"],
        hlVi: ["vậy mà"],
      },
      {
        zh: "找你半天，竟然在这儿碰上了。",
        py: "Zhǎo nǐ bàntiān, jìngrán zài zhèr pèngshang le.",
        vi: "Tìm bạn nãy giờ, không ngờ lại gặp ở đây.",
        hl: ["竟然"],
      },
      {
        zh: "没想到老刘竟然答应了。",
        py: "Méi xiǎngdào Lǎo Liú jìngrán dāying le.",
        vi: "Không ngờ ông Lưu lại đồng ý.",
        hl: ["竟然"],
      },
      {
        zh: "速度竟然这么快。",
        py: "Sùdù jìngrán zhème kuài.",
        vi: "Tốc độ vậy mà nhanh thế này.",
        hl: ["竟然这么快"],
      },
    ],
    compare: [
      {
        title: "竟然 vs 居然 vs 不料 vs 果然",
        points: [
          {
            zh: "竟然",
            py: "jìngrán",
            desc: "Phó từ: kết quả NGOÀI DỰ ĐOÁN; đứng trước động từ / tính từ trong cùng vế.",
          },
          {
            zh: "居然",
            py: "jūrán",
            desc: "Gần như 竟然, hơi khẩu ngữ, sắc thái bất ngờ mạnh.",
          },
          {
            zh: "不料",
            py: "búliào",
            desc: "Liên từ, mở đầu VẾ SAU để chuyển ý (xem mục 4).",
          },
          {
            zh: "果然",
            py: "guǒrán",
            desc: "Kết quả ĐÚNG NHƯ DỰ ĐOÁN (trái với 竟然).",
          },
        ],
      },
    ],
  },
  {
    id: 6,
    zh: "许多",
    py: "xǔduō",
    pos: ["数"],
    hanViet: "HỨA ĐA",
    vi: "nhiều, rất nhiều",
    en: "many",
    usage: [
      {
        label: "许多 + danh từ",
        items: [
          { zh: "许多人", py: "xǔduō rén", vi: "nhiều người" },
          { zh: "许多城市", py: "xǔduō chéngshì", vi: "nhiều thành phố" },
          { zh: "许多车辆", py: "xǔduō chēliàng", vi: "nhiều xe cộ" },
        ],
      },
      {
        label: "许多 + lượng từ / thời gian (số lần, số năm)",
        items: [
          { zh: "许多次", py: "xǔduō cì", vi: "nhiều lần" },
          { zh: "许多年", py: "xǔduō nián", vi: "nhiều năm" },
          { zh: "许许多多", py: "xǔxǔ-duōduō", vi: "vô vàn (nhấn mạnh)" },
        ],
      },
    ],
    examples: [
      {
        zh: "去了许多次。",
        py: "Qù le xǔduō cì.",
        vi: "Đã đi rất nhiều lần.",
        hl: ["许多次"],
      },
      {
        zh: "这件事已过去了许多年。",
        py: "Zhè jiàn shì yǐ guòqù le xǔduō nián.",
        vi: "Chuyện này đã qua nhiều năm rồi.",
        hl: ["许多年"],
      },
      {
        zh: "许多人说了许多遍。",
        py: "Xǔduō rén shuō le xǔduō biàn.",
        vi: "Nhiều người đã nói rất nhiều lần.",
        hl: ["许多"],
      },
      {
        zh: "这样好的电影我看过许许多多。",
        py: "Zhèyàng hǎo de diànyǐng wǒ kànguo xǔxǔ-duōduō.",
        vi: "Phim hay như thế này tôi đã xem vô vàn.",
        hl: ["许许多多"],
      },
      {
        zh: "许许多多的人都围在那里看。",
        py: "Xǔxǔ-duōduō de rén dōu wéi zài nàlǐ kàn.",
        vi: "Vô số người đều vây quanh ở đó xem.",
        hl: ["许许多多的人"],
      },
    ],
    compare: [
      {
        title: "许多 vs 很多 vs 好多 vs 不少",
        points: [
          {
            zh: "许多",
            py: "xǔduō",
            desc: "Thiên văn viết, làm định ngữ trước danh từ (许多人); không làm vị ngữ trực tiếp (không nói 人许多).",
          },
          {
            zh: "很多",
            py: "hěn duō",
            desc: "Khẩu ngữ, dùng được cả làm vị ngữ (人很多) và định ngữ.",
          },
          {
            zh: "好多",
            py: "hǎoduō",
            desc: "Khẩu ngữ, thân mật, nhấn mạnh “nhiều lắm”.",
          },
          {
            zh: "不少",
            py: "bù shǎo",
            desc: "“Không ít”: nhiều (cách nói giảm nhẹ).",
          },
        ],
      },
    ],
  },
  {
    id: 7,
    zh: "叶子",
    py: "yèzi",
    pos: ["名"],
    hanViet: "DIỆP TỬ",
    vi: "lá cây",
    en: "leaf",
    usage: [
      {
        label: "Lượng từ",
        items: [{ zh: "一片叶子", py: "yí piàn yèzi", vi: "một chiếc lá" }],
      },
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "树叶", py: "shùyè", vi: "lá cây" },
          { zh: "落叶", py: "luòyè", vi: "lá rụng" },
          { zh: "红叶", py: "hóngyè", vi: "lá đỏ" },
        ],
      },
    ],
    examples: [
      {
        zh: "A：秋天到了，有的树木都落叶了，我们会看到地面上有什么啊？",
        py: "A: Qiūtiān dào le, yǒu de shùmù dōu luòyè le, wǒmen huì kàndào dìmiàn shang yǒu shénme a?",
        vi: "A: Mùa thu đến rồi, có những cây đã rụng lá, chúng ta sẽ thấy trên mặt đất có gì?",
        hl: ["落叶"],
      },
      {
        zh: "B：我们可以看到许多的落叶。",
        py: "B: Wǒmen kěyǐ kàndào xǔduō de luòyè.",
        vi: "B: Chúng ta có thể thấy rất nhiều lá rụng.",
        hl: ["许多的落叶"],
      },
      {
        zh: "秋天，叶子一片一片地落下来。",
        py: "Qiūtiān, yèzi yí piàn yí piàn de luò xiàlái.",
        vi: "Mùa thu, lá rơi xuống từng chiếc từng chiếc.",
        hl: ["叶子"],
        added: true,
      },
    ],
  },
  {
    id: 8,
    zh: "当",
    py: "dāng",
    pos: ["介"],
    hanViet: "ĐƯƠNG",
    vi: "khi, lúc (thời điểm sự việc xảy ra)",
    en: "just at (a time or place)",
    usage: [
      {
        label: "Cấu trúc đi kèm",
        items: [
          { zh: "当……的时候", py: "dāng… de shíhou", vi: "khi… (thì)" },
          { zh: "当时", py: "dāngshí", vi: "lúc đó, khi ấy" },
        ],
      },
    ],
    examples: [
      {
        zh: "当我回来的时候，他已经睡了。",
        py: "Dāng wǒ huílái de shíhou, tā yǐjīng shuì le.",
        vi: "Khi tôi quay về thì anh ấy đã ngủ rồi.",
        hl: ["当", "的时候"],
        hlVi: ["Khi"],
      },
      {
        zh: "当我毕业那一年，哥哥从外地回来了。",
        py: "Dāng wǒ bìyè nà yì nián, gēge cóng wàidì huílái le.",
        vi: "Năm tôi tốt nghiệp, anh trai từ nơi khác trở về.",
        hl: ["当"],
      },
      {
        zh: "当他走的那天上午，我还看见他的。",
        py: "Dāng tā zǒu de nà tiān shàngwǔ, wǒ hái kànjiàn tā de.",
        vi: "Buổi sáng hôm anh ấy đi, tôi vẫn còn nhìn thấy anh ấy.",
        hl: ["当"],
      },
    ],
    related: [
      {
        label: "当时",
        pos: ["名"],
        zh: "当时",
        py: "dāngshí",
        hanViet: "ĐƯƠNG THỜI",
        vi: "lúc đó, khi ấy",
        examples: [
          {
            zh: "当时我还不知道这件事。",
            py: "Dāngshí wǒ hái bù zhīdào zhè jiàn shì.",
            vi: "Lúc đó tôi vẫn chưa biết chuyện này.",
            hl: ["当时"],
            added: true,
          },
        ],
      },
    ],
    notes: [
      "当 (dāng, giới từ chỉ thời điểm) khác 当 (dàng, “coi là”) và 当 (dāng, “làm” trong 当老师).",
    ],
  },
  {
    id: 9,
    zh: "串",
    py: "chuàn",
    pos: ["量"],
    hanViet: "XUYẾN",
    vi: "chuỗi, chùm, xâu",
    en: "(a measure word for a string of things) string; bunch",
    usage: [
      {
        label: "Danh từ đi kèm",
        items: [
          {
            zh: "一串紫红色的葡萄",
            py: "yí chuàn zǐhóngsè de pútao",
            vi: "một chùm nho đỏ tím",
          },
          { zh: "一串钥匙", py: "yí chuàn yàoshi", vi: "một chùm chìa khóa" },
          { zh: "一串珍珠", py: "yì chuàn zhēnzhū", vi: "một chuỗi ngọc trai" },
          {
            zh: "一连串的事儿",
            py: "yìliánchuàn de shìr",
            vi: "một loạt sự việc",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "我丢了一串钥匙。",
        py: "Wǒ diū le yí chuàn yàoshi.",
        vi: "Tôi đã làm mất một chùm chìa khóa.",
        hl: ["一串钥匙"],
      },
      {
        zh: "这一连串的事儿使他很有压力。",
        py: "Zhè yìliánchuàn de shìr shǐ tā hěn yǒu yālì.",
        vi: "Hàng loạt sự việc này khiến anh ấy rất áp lực.",
        hl: ["一连串"],
      },
    ],
  },
  {
    id: 10,
    zh: "紫",
    py: "zǐ",
    pos: ["形"],
    hanViet: "TỬ",
    vi: "tím",
    en: "purple",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "紫色", py: "zǐsè", vi: "màu tím" },
          { zh: "紫红色", py: "zǐhóngsè", vi: "màu tím đỏ" },
          { zh: "紫葡萄", py: "zǐ pútao", vi: "nho tím" },
        ],
      },
    ],
    examples: [
      {
        zh: "桌子上放着一串紫红色的葡萄。",
        py: "Zhuōzi shang fàngzhe yí chuàn zǐhóngsè de pútao.",
        vi: "Trên bàn có đặt một chùm nho đỏ tím.",
        hl: ["紫红色"],
        added: true,
      },
      {
        zh: "她喜欢紫色。",
        py: "Tā xǐhuan zǐsè.",
        vi: "Cô ấy thích màu tím.",
        hl: ["紫色"],
        added: true,
      },
    ],
  },
  {
    id: 11,
    zh: "摘",
    py: "zhāi",
    pos: ["动"],
    hanViet: "TRÍCH",
    vi: "hái, ngắt; tháo (mũ, kính)",
    en: "to pick; to pluck",
    usage: [
      {
        label: "Tân ngữ đi kèm",
        items: [
          { zh: "摘花", py: "zhāi huā", vi: "hái hoa" },
          { zh: "摘葡萄", py: "zhāi pútao", vi: "hái nho" },
          { zh: "摘草莓", py: "zhāi cǎoméi", vi: "hái dâu tây" },
          { zh: "摘苹果", py: "zhāi píngguǒ", vi: "hái táo" },
        ],
      },
    ],
    examples: [
      {
        zh: "孩子们在果园里摘苹果。",
        py: "Háizimen zài guǒyuán lǐ zhāi píngguǒ.",
        vi: "Bọn trẻ đang hái táo trong vườn cây ăn quả.",
        hl: ["摘苹果"],
        added: true,
      },
      {
        zh: "请不要摘花。",
        py: "Qǐng bú yào zhāi huā.",
        vi: "Xin đừng hái hoa.",
        hl: ["摘花"],
        added: true,
      },
    ],
    compare: [
      {
        title: "摘 vs 脱 vs 采",
        points: [
          {
            zh: "摘",
            py: "zhāi",
            desc: "Hái, ngắt từ cây; hoặc tháo vật nhỏ đang đeo (摘眼镜、摘帽子).",
          },
          {
            zh: "脱",
            py: "tuō",
            desc: "Cởi quần áo, giày (xem Bài 3).",
            eg: [{ zh: "脱衣服", py: "tuō yīfu", vi: "cởi quần áo" }],
          },
          {
            zh: "采",
            py: "cǎi",
            desc: "Hái (hoa, lá trà, thảo dược…), văn viết hơn.",
            eg: [{ zh: "采茶", py: "cǎi chá", vi: "hái trà" }],
          },
        ],
      },
    ],
  },
  {
    id: 12,
    zh: "分享",
    py: "fēnxiǎng",
    pos: ["动"],
    hanViet: "PHÂN HƯỞNG",
    vi: "chia sẻ (niềm vui, hạnh phúc, lợi ích)",
    en: "to share",
    usage: [
      {
        label: "Tân ngữ đi kèm",
        items: [
          { zh: "分享美食", py: "fēnxiǎng měishí", vi: "chia sẻ món ngon" },
          {
            zh: "分享欢乐 / 喜悦",
            py: "fēnxiǎng huānlè / xǐyuè",
            vi: "chia sẻ niềm vui",
          },
          { zh: "分享经验", py: "fēnxiǎng jīngyàn", vi: "chia sẻ kinh nghiệm" },
        ],
      },
      {
        label: "Trạng ngữ đi kèm",
        items: [{ zh: "和……分享", py: "hé… fēnxiǎng", vi: "chia sẻ với…" }],
      },
    ],
    examples: [
      {
        zh: "晚会上老师也分享着孩子们的欢乐。",
        py: "Wǎnhuì shang lǎoshī yě fēnxiǎngzhe háizimen de huānlè.",
        vi: "Trong buổi tiệc, thầy cô cũng chia sẻ niềm vui cùng bọn trẻ.",
        hl: ["分享着"],
      },
      {
        zh: "请大家来参加我们的婚礼，分享我们结婚的喜悦。",
        py: "Qǐng dàjiā lái cānjiā wǒmen de hūnlǐ, fēnxiǎng wǒmen jiéhūn de xǐyuè.",
        vi: "Mời mọi người đến dự đám cưới của chúng tôi, cùng chia sẻ niềm vui kết hôn.",
        hl: ["分享", "喜悦"],
      },
    ],
    compare: [
      {
        title: "分享 vs 分担 vs 共享",
        points: [
          {
            zh: "分享",
            py: "fēnxiǎng",
            desc: "Chia sẻ điều TỐT (niềm vui, hạnh phúc, kinh nghiệm).",
          },
          {
            zh: "分担",
            py: "fēndān",
            desc: "Chia nhau gánh điều nặng nề (trách nhiệm, lo âu).",
            eg: [
              {
                zh: "分担责任",
                py: "fēndān zérèn",
                vi: "chia nhau trách nhiệm",
              },
            ],
          },
          {
            zh: "共享",
            py: "gòngxiǎng",
            desc: "Cùng hưởng chung (tài nguyên, thành quả).",
            eg: [
              {
                zh: "资源共享",
                py: "zīyuán gòngxiǎng",
                vi: "chia sẻ tài nguyên",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 13,
    zh: "收获",
    py: "shōuhuò",
    pos: ["名", "动"],
    hanViet: "THU HOẠCH",
    vi: "thu hoạch; thành quả, điều thu được",
    en: "harvest; to harvest",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "收获的季节", py: "shōuhuò de jìjié", vi: "mùa thu hoạch" },
          { zh: "有收获", py: "yǒu shōuhuò", vi: "có thu hoạch" },
          { zh: "收获很大", py: "shōuhuò hěn dà", vi: "thu hoạch rất lớn" },
        ],
      },
    ],
    examples: [
      {
        zh: "秋天是收获的季节。",
        py: "Qiūtiān shì shōuhuò de jìjié.",
        vi: "Mùa thu là mùa thu hoạch.",
        hl: ["收获"],
      },
      {
        zh: "参加这次活动让我收获了很多。",
        py: "Cānjiā zhè cì huódòng ràng wǒ shōuhuò le hěn duō.",
        vi: "Tham gia hoạt động lần này khiến tôi thu hoạch được rất nhiều.",
        hl: ["收获了很多"],
        hlVi: ["thu hoạch được rất nhiều"],
      },
    ],
    notes: ["Xem thêm so sánh 收成 vs 收获 ở Bài 3."],
  },
  {
    id: 14,
    zh: "喜悦",
    py: "xǐyuè",
    pos: ["形"],
    hanViet: "HỈ DUYỆT",
    vi: "vui mừng, hân hoan",
    en: "joyous; happy",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "喜悦的心情",
            py: "xǐyuè de xīnqíng",
            vi: "tâm trạng vui mừng",
          },
          {
            zh: "成功的喜悦",
            py: "chénggōng de xǐyuè",
            vi: "niềm vui thành công",
          },
          { zh: "充满喜悦", py: "chōngmǎn xǐyuè", vi: "tràn đầy niềm vui" },
        ],
      },
    ],
    examples: [
      {
        zh: "收到录取通知书，他心里充满了喜悦。",
        py: "Shōudào lùqǔ tōngzhīshū, tā xīnlǐ chōngmǎn le xǐyuè.",
        vi: "Nhận được giấy báo trúng tuyển, trong lòng anh ấy tràn đầy niềm vui.",
        hl: ["喜悦"],
        added: true,
      },
      {
        zh: "我们一起分享成功的喜悦。",
        py: "Wǒmen yìqǐ fēnxiǎng chénggōng de xǐyuè.",
        vi: "Chúng ta cùng chia sẻ niềm vui thành công.",
        hl: ["成功的喜悦"],
        added: true,
      },
    ],
    notes: ["喜悦 thiên văn viết, trang trọng; 高兴 khẩu ngữ; 快乐 chung."],
  },
  {
    id: 15,
    zh: "生意",
    py: "shēngyi",
    pos: ["名"],
    hanViet: "SINH Ý",
    vi: "buôn bán, kinh doanh, việc làm ăn",
    en: "business",
    usage: [
      {
        label: "Lượng từ",
        items: [
          { zh: "一笔生意", py: "yì bǐ shēngyi", vi: "một phi vụ làm ăn" },
        ],
      },
      {
        label: "Động từ / danh từ đi kèm",
        items: [
          { zh: "做生意", py: "zuò shēngyi", vi: "buôn bán" },
          { zh: "生意人", py: "shēngyirén", vi: "người buôn bán" },
          { zh: "服装生意", py: "fúzhuāng shēngyi", vi: "kinh doanh quần áo" },
          {
            zh: "生意好 / 不好",
            py: "shēngyi hǎo / bù hǎo",
            vi: "làm ăn tốt / không tốt",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "最近生意不好，他有点着急。",
        py: "Zuìjìn shēngyi bù hǎo, tā yǒudiǎn zháojí.",
        vi: "Dạo này làm ăn không tốt, anh ấy hơi sốt ruột.",
        hl: ["生意不好"],
      },
      {
        zh: "他在北京做服装生意。",
        py: "Tā zài Běijīng zuò fúzhuāng shēngyi.",
        vi: "Anh ấy kinh doanh quần áo ở Bắc Kinh.",
        hl: ["做服装生意"],
        added: true,
      },
    ],
  },
  {
    id: 16,
    zh: "手指",
    py: "shǒuzhǐ",
    pos: ["名"],
    hanViet: "THỦ CHỈ",
    vi: "ngón tay",
    en: "finger",
    usage: [
      {
        label: "Lượng từ",
        items: [{ zh: "一根手指", py: "yì gēn shǒuzhǐ", vi: "một ngón tay" }],
      },
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "用手指", py: "yòng shǒuzhǐ", vi: "dùng ngón tay" },
          { zh: "手指头", py: "shǒuzhǐtou", vi: "ngón tay (khẩu ngữ)" },
          { zh: "大拇指", py: "dàmǔzhǐ", vi: "ngón cái" },
        ],
      },
    ],
    examples: [
      {
        zh: "他接过去，用两个手指捏了一颗葡萄送进嘴里。",
        py: "Tā jiē guòqù, yòng liǎng ge shǒuzhǐ niē le yì kē pútao sòngjìn zuǐ lǐ.",
        vi: "Anh ấy đón lấy, dùng hai ngón tay nhón một quả nho cho vào miệng.",
        hl: ["手指"],
        hlVi: ["hai ngón tay"],
      },
      {
        zh: "她伸出一根手指。",
        py: "Tā shēnchū yì gēn shǒuzhǐ.",
        vi: "Cô ấy giơ ra một ngón tay.",
        hl: ["一根手指"],
        added: true,
      },
    ],
  },
  {
    id: 17,
    zh: "捏",
    py: "niē",
    pos: ["动"],
    hanViet: "NIẾT",
    vi: "nhón, véo, bóp, nặn (bằng ngón tay)",
    en: "to hold between the finger and thumb; to pinch",
    usage: [
      {
        label: "Tân ngữ đi kèm",
        items: [
          { zh: "捏葡萄", py: "niē pútao", vi: "nhón quả nho" },
          { zh: "捏鼻子", py: "niē bízi", vi: "bịt mũi" },
          { zh: "捏饺子", py: "niē jiǎozi", vi: "nặn / gói sủi cảo" },
          { zh: "捏脸", py: "niē liǎn", vi: "véo má" },
        ],
      },
    ],
    examples: [
      {
        zh: "他接过去，用两个手指捏了一颗葡萄送进嘴里。",
        py: "Tā jiē guòqù, yòng liǎng ge shǒuzhǐ niē le yì kē pútao sòngjìn zuǐ lǐ.",
        vi: "Anh ấy đón lấy, dùng hai ngón tay nhón một quả nho cho vào miệng.",
        hl: ["捏了一颗葡萄"],
        hlVi: ["nhón"],
      },
      {
        zh: "妈妈在厨房里捏饺子。",
        py: "Māma zài chúfáng lǐ niē jiǎozi.",
        vi: "Mẹ đang gói sủi cảo trong bếp.",
        hl: ["捏饺子"],
        added: true,
      },
      {
        zh: "他捏着鼻子喝了药。",
        py: "Tā niēzhe bízi hē le yào.",
        vi: "Anh ấy bịt mũi uống thuốc.",
        hl: ["捏着鼻子"],
        added: true,
      },
    ],
  },
  {
    id: 18,
    zh: "颗",
    py: "kē",
    pos: ["量"],
    hanViet: "KHỎA",
    vi: "lượng từ cho vật nhỏ, tròn (hạt, quả, viên)",
    en: "a measure word for small and round things",
    usage: [
      {
        label: "Danh từ đi kèm",
        items: [
          { zh: "一颗葡萄", py: "yì kē pútao", vi: "một quả nho" },
          { zh: "一颗毒药", py: "yì kē dúyào", vi: "một viên thuốc độc" },
          { zh: "一颗珍珠", py: "yì kē zhēnzhū", vi: "một hạt ngọc trai" },
          { zh: "一颗星星", py: "yì kē xīngxing", vi: "một ngôi sao" },
          { zh: "一颗沙子", py: "yì kē shāzi", vi: "một hạt cát" },
          { zh: "一颗心", py: "yì kē xīn", vi: "một trái tim" },
          { zh: "一颗牙齿", py: "yì kē yáchǐ", vi: "một chiếc răng" },
          {
            zh: "一颗瓜子",
            py: "yì kē guāzǐ",
            vi: "một hạt hướng dương / hạt dưa",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "天上有很多颗星星。",
        py: "Tiān shang yǒu hěn duō kē xīngxing.",
        vi: "Trên trời có rất nhiều vì sao.",
        hl: ["颗星星"],
        added: true,
      },
      {
        zh: "她有一颗善良的心。",
        py: "Tā yǒu yì kē shànliáng de xīn.",
        vi: "Cô ấy có một trái tim lương thiện.",
        hl: ["一颗善良的心"],
        added: true,
      },
    ],
    compare: [
      {
        title: "颗 vs 串 vs 粒",
        points: [
          {
            zh: "颗",
            py: "kē",
            desc: "Vật nhỏ, tròn, tính từng cái riêng lẻ (quả, hạt, viên, sao).",
          },
          {
            zh: "串",
            py: "chuàn",
            desc: "Nhiều cái nối liền nhau thành chuỗi / chùm / xâu.",
            eg: [{ zh: "一串葡萄", py: "yí chuàn pútao", vi: "một chùm nho" }],
          },
          {
            zh: "粒",
            py: "lì",
            desc: "Hạt rất nhỏ (gạo, cát, thuốc nhỏ).",
            eg: [{ zh: "一粒米", py: "yí lì mǐ", vi: "một hạt gạo" }],
          },
        ],
      },
    ],
  },
  {
    id: 19,
    zh: "嘴",
    py: "zuǐ",
    pos: ["名"],
    hanViet: "CHỦY",
    vi: "miệng",
    en: "mouth",
    usage: [
      {
        label: "Lượng từ",
        items: [{ zh: "一张嘴", py: "yì zhāng zuǐ", vi: "một cái miệng" }],
      },
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "送进嘴里", py: "sòngjìn zuǐ lǐ", vi: "đưa vào miệng" },
          { zh: "张嘴", py: "zhāng zuǐ", vi: "há miệng" },
          { zh: "闭嘴", py: "bì zuǐ", vi: "ngậm miệng" },
        ],
      },
    ],
    examples: [
      {
        zh: "他接过去，用两个手指捏了一颗葡萄送进嘴里。",
        py: "Tā jiē guòqù, yòng liǎng ge shǒuzhǐ niē le yì kē pútao sòngjìn zuǐ lǐ.",
        vi: "Anh ấy đón lấy, dùng hai ngón tay nhón một quả nho cho vào miệng.",
        hl: ["嘴里"],
        hlVi: ["miệng"],
      },
      {
        zh: "请张开嘴。",
        py: "Qǐng zhāngkāi zuǐ.",
        vi: "Xin hãy há miệng ra.",
        hl: ["张开嘴"],
        added: true,
      },
    ],
    related: [
      {
        label: "嘴巴",
        pos: ["名"],
        zh: "嘴巴",
        py: "zuǐba",
        hanViet: "CHỦY BA",
        vi: "miệng (khẩu ngữ, thân mật)",
        examples: [
          {
            zh: "宝宝张着小嘴巴。",
            py: "Bǎobao zhāngzhe xiǎo zuǐba.",
            vi: "Em bé đang há cái miệng nhỏ.",
            hl: ["嘴巴"],
            added: true,
          },
        ],
      },
      {
        label: "嘴唇",
        pos: ["名"],
        zh: "嘴唇",
        py: "zuǐchún",
        hanViet: "CHỦY THẦN",
        vi: "môi",
        examples: [
          {
            zh: "天太冷了，我的嘴唇都干了。",
            py: "Tiān tài lěng le, wǒ de zuǐchún dōu gān le.",
            vi: "Trời lạnh quá, môi tôi khô hết cả.",
            hl: ["嘴唇"],
            added: true,
          },
        ],
      },
    ],
  },
  {
    id: 20,
    zh: "白",
    py: "bái",
    pos: ["副"],
    hanViet: "BẠCH",
    vi: "công cốc, vô ích; miễn phí, không mất tiền",
    en: "free of charge; in vain; for nothing",
    usage: [
      {
        label: "白 + động từ (vô ích)",
        items: [
          { zh: "白等", py: "bái děng", vi: "chờ công cốc" },
          {
            zh: "白跑一趟",
            py: "bái pǎo yí tàng",
            vi: "đi một chuyến công cốc",
          },
          { zh: "白说", py: "bái shuō", vi: "nói uổng công" },
        ],
      },
      {
        label: "白 + 吃 / 喝 / 看 (không phải trả tiền)",
        items: [
          { zh: "白吃", py: "bái chī", vi: "ăn không" },
          { zh: "白喝", py: "bái hē", vi: "uống không" },
          { zh: "白看", py: "bái kàn", vi: "xem miễn phí" },
        ],
      },
    ],
    examples: [
      {
        zh: "白等了他两个小时。",
        py: "Bái děng le tā liǎng ge xiǎoshí.",
        vi: "Chờ anh ta hai tiếng đồng hồ công cốc.",
        hl: ["白等"],
        hlVi: ["công cốc"],
      },
      {
        zh: "白跑一趟。",
        py: "Bái pǎo yí tàng.",
        vi: "Chạy một chuyến công cốc.",
        hl: ["白跑"],
      },
      {
        zh: "他白吃白喝，一分钱也不付。",
        py: "Tā bái chī bái hē, yì fēn qián yě bú fù.",
        vi: "Anh ta ăn uống không, một xu cũng không trả.",
        hl: ["白吃白喝"],
        added: true,
      },
    ],
    notes: [
      "白 (phó từ) đặt trước động từ, có hai nghĩa: “không có hiệu quả” và “không phải trả tiền”. Ngoài ra 白 còn là tính từ “trắng”.",
    ],
  },
  {
    id: 21,
    zh: "注视",
    py: "zhùshì",
    pos: ["动"],
    hanViet: "CHÚ THỊ",
    vi: "nhìn chăm chú",
    en: "to gaze at",
    usage: [
      {
        label: "Tân ngữ đi kèm",
        items: [
          {
            zh: "注视着窗外",
            py: "zhùshìzhe chuāngwài",
            vi: "nhìn chăm chú ra ngoài cửa sổ",
          },
          { zh: "注视着他", py: "zhùshìzhe tā", vi: "nhìn chăm chú anh ấy" },
        ],
      },
      {
        label: "Trạng ngữ đi kèm",
        items: [
          {
            zh: "目不转睛地注视",
            py: "mùbùzhuǎnjīng de zhùshì",
            vi: "nhìn không chớp mắt",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他目不转睛地注视着窗外。",
        py: "Tā mùbùzhuǎnjīng de zhùshìzhe chuāngwài.",
        vi: "Anh ấy nhìn không chớp mắt ra ngoài cửa sổ.",
        hl: ["注视着"],
        hlVi: ["nhìn không chớp mắt"],
      },
      {
        zh: "大家都注视着台上的老师。",
        py: "Dàjiā dōu zhùshìzhe tái shang de lǎoshī.",
        vi: "Mọi người đều chăm chú nhìn thầy giáo trên sân khấu.",
        hl: ["注视着"],
        added: true,
      },
    ],
    compare: [
      {
        title: "注视 vs 看 vs 望 vs 盯",
        points: [
          {
            zh: "注视",
            py: "zhùshì",
            desc: "Nhìn chăm chú, tập trung (trang trọng, văn viết).",
          },
          { zh: "看", py: "kàn", desc: "Nhìn, xem: nghĩa chung nhất." },
          { zh: "望", py: "wàng", desc: "Nhìn ra xa (xem Bài 1)." },
          {
            zh: "盯",
            py: "dīng",
            desc: "Nhìn chằm chằm, dán mắt vào (khẩu ngữ).",
            eg: [
              {
                zh: "盯着手机",
                py: "dīngzhe shǒujī",
                vi: "dán mắt vào điện thoại",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 22,
    zh: "低声",
    py: "dī shēng",
    pos: ["副"],
    hanViet: "ĐÊ THANH",
    vi: "nói khẽ, hạ giọng",
    en: "in a low voice",
    usage: [
      {
        label: "低声 + động từ nói",
        items: [
          { zh: "低声说", py: "dī shēng shuō", vi: "nói khẽ" },
          { zh: "低声问", py: "dī shēng wèn", vi: "hỏi khẽ" },
          {
            zh: "低声说话",
            py: "dī shēng shuōhuà",
            vi: "nói chuyện nhỏ tiếng",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他低声问：“你有什么事情要办吗？”",
        py: "Tā dī shēng wèn: “Nǐ yǒu shénme shìqing yào bàn ma?”",
        vi: "Anh ấy hỏi khẽ: “Bạn có việc gì cần làm không?”",
        hl: ["低声问"],
        hlVi: ["hỏi khẽ"],
      },
    ],
    related: [
      {
        label: "低",
        pos: ["形"],
        zh: "低",
        py: "dī",
        hanViet: "ĐÊ",
        vi: "thấp",
        usage: [
          {
            label: "Kết hợp hay gặp",
            items: [
              { zh: "低头", py: "dī tóu", vi: "cúi đầu" },
              { zh: "声音很低", py: "shēngyīn hěn dī", vi: "giọng rất nhỏ" },
            ],
          },
        ],
        examples: [
          {
            zh: "他低着头，不说话。",
            py: "Tā dīzhe tóu, bù shuōhuà.",
            vi: "Anh ấy cúi đầu, không nói gì.",
            hl: ["低着头"],
            added: true,
          },
        ],
      },
      {
        label: "高声",
        pos: [],
        zh: "高声",
        py: "gāo shēng",
        hanViet: "CAO THANH",
        vi: "to tiếng, lớn tiếng",
        usage: [
          {
            label: "高声 + động từ",
            items: [
              { zh: "高声说", py: "gāo shēng shuō", vi: "nói lớn tiếng" },
              { zh: "高声喊", py: "gāo shēng hǎn", vi: "hét to" },
            ],
          },
        ],
        examples: [
          {
            zh: "请不要在图书馆里高声说话。",
            py: "Qǐng bú yào zài túshūguǎn lǐ gāo shēng shuōhuà.",
            vi: "Xin đừng nói lớn tiếng trong thư viện.",
            hl: ["高声说话"],
            added: true,
          },
        ],
      },
    ],
    notes: [
      "Người thấp nói 矮 (Bài 2); 低 dùng cho mức độ, vị trí, âm thanh: 低声、声音低.",
    ],
  },
  {
    id: 23,
    zh: "表情",
    py: "biǎoqíng",
    pos: ["名"],
    hanViet: "BIỂU TÌNH",
    vi: "nét mặt, biểu cảm (tình cảm hiện trên mặt)",
    en: "facial expression; look",
    usage: [
      {
        label: "Tính từ / động từ đi kèm",
        items: [
          { zh: "表情严肃", py: "biǎoqíng yánsù", vi: "nét mặt nghiêm túc" },
          { zh: "表情尴尬", py: "biǎoqíng gāngà", vi: "nét mặt lúng túng" },
          {
            zh: "流露出……的表情",
            py: "liúlù chū… de biǎoqíng",
            vi: "lộ ra vẻ… trên mặt",
          },
          {
            zh: "丰富的表情",
            py: "fēngfù de biǎoqíng",
            vi: "biểu cảm phong phú",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他的表情很严肃。",
        py: "Tā de biǎoqíng hěn yánsù.",
        vi: "Nét mặt anh ấy rất nghiêm túc.",
        hl: ["表情很严肃"],
      },
      {
        zh: "脸上流露出兴奋的表情。",
        py: "Liǎn shang liúlù chū xīngfèn de biǎoqíng.",
        vi: "Trên mặt lộ ra vẻ hưng phấn.",
        hl: ["表情"],
      },
    ],
    notes: [
      "表情 (danh từ) là biểu cảm hiện trên KHUÔN MẶT. 表示 (danh từ, Bài 2) là biểu hiện qua lời nói, hành động, thái độ.",
    ],
  },
  {
    id: 24,
    zh: "并",
    py: "bìng",
    pos: ["副"],
    hanViet: "TÍNH",
    vi: "hề, thật ra (nhấn mạnh phủ định); đồng thời (nối hai việc)",
    en: "(used before a negative to reinforce it) actually; definitely",
    usage: [
      {
        label: "并 + phủ định (phó từ)",
        items: [
          { zh: "并不", py: "bìng bù", vi: "hề không" },
          { zh: "并没有", py: "bìng méiyǒu", vi: "hề chưa / không có" },
          { zh: "并非", py: "bìng fēi", vi: "hoàn toàn không phải" },
        ],
      },
      {
        label: "并 + động từ (hai việc cùng tiến hành)",
        items: [
          {
            zh: "讨论并通过",
            py: "tǎolùn bìng tōngguò",
            vi: "thảo luận và thông qua",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "对我来说，这件事并不难。",
        py: "Duì wǒ lái shuō, zhè jiàn shì bìng bù nán.",
        vi: "Đối với tôi, việc này hề không khó.",
        hl: ["并不"],
        hlVi: ["hề không"],
      },
      {
        zh: "会议讨论并通过了今年的工作计划。",
        py: "Huìyì tǎolùn bìng tōngguò le jīnnián de gōngzuò jìhuà.",
        vi: "Hội nghị đã thảo luận và thông qua kế hoạch công tác năm nay.",
        hl: ["并"],
        hlVi: ["và"],
      },
      {
        zh: "我并没有生气。",
        py: "Wǒ bìng méiyǒu shēngqì.",
        vi: "Tôi hề không có giận.",
        hl: ["并没有"],
        added: true,
      },
    ],
    notes: [
      "并 dùng để nhấn mạnh phủ định, hay phản bác điều người khác nghĩ: đứng ngay trước 不 / 没(有) / 非. Dạng “nối hai hành động cùng lúc” thiên văn viết.",
    ],
  },
  {
    id: 25,
    zh: "邻居",
    py: "línjū",
    pos: ["名"],
    hanViet: "LÂN CƯ",
    vi: "hàng xóm",
    en: "neighbor",
    usage: [
      {
        label: "Lượng từ",
        items: [
          { zh: "一位邻居", py: "yí wèi línjū", vi: "một người hàng xóm" },
        ],
      },
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "女邻居", py: "nǚ línjū", vi: "hàng xóm nữ" },
          { zh: "男邻居", py: "nán línjū", vi: "hàng xóm nam" },
          { zh: "邻国", py: "línguó", vi: "nước láng giềng" },
          { zh: "做邻居", py: "zuò línjū", vi: "làm hàng xóm" },
        ],
      },
    ],
    examples: [
      {
        zh: "我的邻居是一位老教授。",
        py: "Wǒ de línjū shì yí wèi lǎo jiàoshòu.",
        vi: "Hàng xóm của tôi là một vị giáo sư già.",
        hl: ["邻居"],
        added: true,
      },
      {
        zh: "越南和中国是邻国。",
        py: "Yuènán hé Zhōngguó shì línguó.",
        vi: "Việt Nam và Trung Quốc là hai nước láng giềng.",
        hl: ["邻国"],
        added: true,
      },
    ],
  },
  {
    id: 26,
    zh: "意外",
    py: "yìwài",
    pos: ["形", "名"],
    hanViet: "Ý NGOẠI",
    vi: "bất ngờ, ngoài dự tính; điều bất ngờ, tai nạn",
    en: "unexpected; unforeseen; accident",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "很意外", py: "hěn yìwài", vi: "rất bất ngờ" },
          { zh: "太意外了", py: "tài yìwài le", vi: "bất ngờ quá" },
          { zh: "一个意外", py: "yí ge yìwài", vi: "một sự cố bất ngờ" },
          { zh: "发生意外", py: "fāshēng yìwài", vi: "xảy ra sự cố bất ngờ" },
        ],
      },
    ],
    examples: [
      {
        zh: "这只是个意外。",
        py: "Zhè zhǐ shì ge yìwài.",
        vi: "Đây chỉ là một sự cố ngoài ý muốn.",
        hl: ["意外"],
      },
      {
        zh: "大家都很意外。",
        py: "Dàjiā dōu hěn yìwài.",
        vi: "Mọi người đều rất bất ngờ.",
        hl: ["很意外"],
      },
      {
        zh: "这件事太意外了。",
        py: "Zhè jiàn shì tài yìwài le.",
        vi: "Chuyện này bất ngờ quá.",
        hl: ["太意外了"],
      },
    ],
    compare: [
      {
        title: "意外 vs 突然 vs 竟然",
        points: [
          {
            zh: "意外",
            py: "yìwài",
            desc: "Tính từ / danh từ: ngoài dự tính (sự việc, tình huống); còn là “tai nạn, sự cố”.",
          },
          {
            zh: "突然",
            py: "tūrán",
            desc: "Đột ngột (nói về CÁCH sự việc xảy ra, xem Bài 2).",
          },
          {
            zh: "竟然",
            py: "jìngrán",
            desc: "Phó từ chỉ kết quả ngoài dự đoán (xem mục 5).",
          },
        ],
      },
    ],
  },
  {
    id: 27,
    zh: "丈夫",
    py: "zhàngfu",
    pos: ["名"],
    hanViet: "TRƯỢNG PHU",
    vi: "chồng",
    en: "husband",
    usage: [
      {
        label: "Lượng từ",
        items: [
          { zh: "一位丈夫", py: "yí wèi zhàngfu", vi: "một người chồng" },
        ],
      },
    ],
    examples: [
      {
        zh: "她的丈夫是一位医生。",
        py: "Tā de zhàngfu shì yí wèi yīshēng.",
        vi: "Chồng cô ấy là một bác sĩ.",
        hl: ["丈夫"],
        added: true,
      },
      {
        zh: "我老公做的菜很好吃。",
        py: "Wǒ lǎogōng zuò de cài hěn hǎochī.",
        vi: "Món ông xã tôi nấu rất ngon.",
        hl: ["老公"],
        added: true,
      },
    ],
    related: [
      {
        label: "妻子",
        pos: ["名"],
        zh: "妻子",
        py: "qīzi",
        hanViet: "THÊ TỬ",
        vi: "vợ",
        examples: [
          {
            zh: "他的妻子很漂亮。",
            py: "Tā de qīzi hěn piàoliang.",
            vi: "Vợ anh ấy rất xinh.",
            hl: ["妻子"],
            added: true,
          },
        ],
      },
    ],
    compare: [
      {
        title: "丈夫 / 老公 / 爱人 / 先生  ↔  妻子 / 老婆 / 爱人 / 夫人",
        points: [
          {
            zh: "丈夫 / 妻子",
            py: "zhàngfu / qīzi",
            desc: "Chồng / vợ: cách nói trung tính, dùng được cả nói và viết.",
          },
          {
            zh: "老公 / 老婆",
            py: "lǎogōng / lǎopo",
            desc: "Ông xã / bà xã: khẩu ngữ, thân mật.",
          },
          {
            zh: "爱人",
            py: "àiren",
            desc: "Dùng cho cả chồng lẫn vợ (cách nói quen thuộc ở Trung Quốc đại lục); cũng có nghĩa “người yêu”.",
          },
          {
            zh: "先生",
            py: "xiānsheng",
            desc: "Ông, ngài; cũng dùng để chỉ chồng khi nói với người khác (我先生).",
          },
          {
            zh: "夫人",
            py: "fūren",
            desc: "Phu nhân: cách gọi vợ người khác, kính trọng, trang trọng.",
          },
        ],
      },
    ],
  },
  {
    id: 28,
    zh: "警惕",
    py: "jǐngtì",
    pos: ["动"],
    vi: "cảnh giác, đề phòng",
    en: "to be on guard against",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "提高警惕", py: "tígāo jǐngtì", vi: "nâng cao cảnh giác" },
          { zh: "保持警惕", py: "bǎochí jǐngtì", vi: "giữ cảnh giác" },
          { zh: "警惕起来", py: "jǐngtì qǐlái", vi: "trở nên cảnh giác" },
          { zh: "一脸警惕", py: "yì liǎn jǐngtì", vi: "vẻ mặt đầy cảnh giác" },
        ],
      },
    ],
    examples: [
      {
        zh: "这一连串的事儿让他警惕起来，白天晚上都很小心。",
        py: "Zhè yìliánchuàn de shìr ràng tā jǐngtì qǐlái, báitiān wǎnshang dōu hěn xiǎoxīn.",
        vi: "Hàng loạt sự việc này khiến anh ấy cảnh giác hẳn lên, ngày đêm đều rất cẩn thận.",
        hl: ["警惕起来"],
        hlVi: ["cảnh giác hẳn lên"],
      },
      {
        zh: "听说我要借钱，他一脸警惕。",
        py: "Tīngshuō wǒ yào jiè qián, tā yì liǎn jǐngtì.",
        vi: "Nghe nói tôi muốn vay tiền, anh ta mặt đầy vẻ cảnh giác.",
        hl: ["一脸警惕"],
      },
    ],
  },
  {
    id: 29,
    zh: "尴尬",
    py: "gāngà",
    pos: ["形"],
    hanViet: "GIAM GIỚI",
    vi: "lúng túng, khó xử, ngượng ngùng",
    en: "awkward; unnatural; embarrassed",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "表情尴尬", py: "biǎoqíng gāngà", vi: "nét mặt lúng túng" },
          {
            zh: "很尴尬 / 太尴尬",
            py: "hěn gāngà / tài gāngà",
            vi: "rất khó xử",
          },
          { zh: "觉得尴尬", py: "juéde gāngà", vi: "cảm thấy ngượng" },
          { zh: "尴尬的局面", py: "gāngà de júmiàn", vi: "tình thế khó xử" },
        ],
      },
    ],
    examples: [
      {
        zh: "他自己说了半天，也没有人答理他，非常尴尬。",
        py: "Tā zìjǐ shuō le bàntiān, yě méiyǒu rén dāli tā, fēicháng gāngà.",
        vi: "Anh ấy nói nãy giờ mà chẳng ai để ý, vô cùng ngượng ngùng.",
        hl: ["尴尬"],
      },
      {
        zh: "他觉得去也不好，不去也不好，实在尴尬。",
        py: "Tā juéde qù yě bù hǎo, bú qù yě bù hǎo, shízài gāngà.",
        vi: "Anh ấy thấy đi cũng không hay, không đi cũng không hay, thật là khó xử.",
        hl: ["尴尬"],
      },
      {
        zh: "你别把话说得那么绝对，还是留有余地，万一事情办不成，你不至于太尴尬。",
        py: "Nǐ bié bǎ huà shuō de nàme juéduì, háishi liú yǒu yúdì, wànyī shìqing bàn bu chéng, nǐ bú zhìyú tài gāngà.",
        vi: "Bạn đừng nói quá tuyệt đối, hãy chừa đường lui, lỡ việc không thành thì bạn cũng không đến nỗi quá ngượng.",
        hl: ["尴尬"],
      },
    ],
    notes: ["尴尬 trái nghĩa với 自然 (tự nhiên)."],
    compare: [
      {
        title: "尴尬 vs 难堪 vs 为难",
        points: [
          {
            zh: "尴尬",
            py: "gāngà",
            desc: "Lúng túng, khó xử vì tình huống không tự nhiên, không biết xử trí.",
          },
          {
            zh: "难堪",
            py: "nánkān",
            desc: "Khó chịu đựng nổi vì mất mặt, bị bẽ mặt.",
          },
          {
            zh: "为难",
            py: "wéinán",
            desc: "Bị đặt vào thế khó, khó quyết định hoặc khó thực hiện.",
            eg: [
              { zh: "感到为难", py: "gǎndào wéinán", vi: "cảm thấy khó xử" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 30,
    zh: "毒药",
    py: "dúyào",
    pos: ["名"],
    hanViet: "ĐỘC DƯỢC",
    vi: "thuốc độc",
    en: "poison",
    usage: [
      {
        label: "Lượng từ",
        items: [
          { zh: "一颗毒药", py: "yì kē dúyào", vi: "một viên thuốc độc" },
        ],
      },
      {
        label: "Động từ đi kèm",
        items: [
          { zh: "吃毒药", py: "chī dúyào", vi: "uống thuốc độc" },
          { zh: "下毒药", py: "xià dúyào", vi: "bỏ thuốc độc" },
        ],
      },
    ],
    examples: [
      {
        zh: "这个人是吃毒药死的。",
        py: "Zhège rén shì chī dúyào sǐ de.",
        vi: "Người này chết vì uống thuốc độc.",
        hl: ["吃毒药"],
      },
      {
        zh: "他在水里下了毒药。",
        py: "Tā zài shuǐ lǐ xià le dúyào.",
        vi: "Hắn đã bỏ thuốc độc vào nước.",
        hl: ["下了毒药"],
        added: true,
      },
    ],
    notes: [
      "毒药 = 有毒的药 (thuốc có độc). 毒 là “độc”; 毒品 dúpǐn là “ma túy”.",
    ],
  },
  {
    id: 31,
    zh: "传",
    py: "chuán",
    pos: ["动"],
    hanViet: "TRUYỀN",
    vi: "truyền, lan, chuyển",
    en: "to convey; to spread",
    usage: [
      {
        label: "Bổ ngữ / tân ngữ đi kèm",
        items: [
          {
            zh: "传过来 / 传过去",
            py: "chuán guòlái / chuán guòqù",
            vi: "truyền sang đây / truyền sang đó",
          },
          { zh: "传来", py: "chuánlái", vi: "vọng đến, truyền đến" },
          { zh: "传遍", py: "chuánbiàn", vi: "lan khắp" },
          { zh: "传消息", py: "chuán xiāoxi", vi: "truyền tin" },
          { zh: "传照片", py: "chuán zhàopiàn", vi: "gửi ảnh" },
        ],
      },
    ],
    examples: [
      {
        zh: "从远方传过来什么声音？",
        py: "Cóng yuǎnfāng chuán guòlái shénme shēngyīn?",
        vi: "Từ phương xa vọng đến âm thanh gì vậy?",
        hl: ["传过来"],
      },
      {
        zh: "这个消息马上就传遍全国。",
        py: "Zhège xiāoxi mǎshàng jiù chuánbiàn quánguó.",
        vi: "Tin này lập tức lan khắp cả nước.",
        hl: ["传遍"],
      },
      {
        zh: "我们把这张照片传过来传过去。",
        py: "Wǒmen bǎ zhè zhāng zhàopiàn chuán guòlái chuán guòqù.",
        vi: "Chúng tôi chuyền tấm ảnh này qua lại.",
        hl: ["传过来传过去"],
      },
      {
        zh: "把消息传过去，然后把这个孩子和答复带给他的母亲。",
        py: "Bǎ xiāoxi chuán guòqù, ránhòu bǎ zhège háizi hé dáfù dàigěi tā de mǔqīn.",
        vi: "Chuyển tin đi, rồi đưa đứa trẻ này cùng lời hồi đáp đến cho mẹ anh ta.",
        hl: ["传过去"],
      },
    ],
  },
  {
    id: 32,
    zh: "吵架",
    py: "chǎo jià",
    pos: ["动宾"],
    hanViet: "SAO GIÁ",
    vi: "cãi nhau (cụm động tân)",
    en: "to quarrel",
    usage: [
      {
        label: "Trạng ngữ đi kèm",
        items: [
          { zh: "跟……吵架", py: "gēn… chǎojià", vi: "cãi nhau với…" },
          {
            zh: "和好朋友吵架",
            py: "hé hǎo péngyou chǎojià",
            vi: "cãi nhau với bạn thân",
          },
        ],
      },
      {
        label: "Tách 吵 và 架 khi thêm thành phần",
        items: [
          { zh: "吵了一架", py: "chǎo le yí jià", vi: "cãi nhau một trận" },
          { zh: "吵架声", py: "chǎojià shēng", vi: "tiếng cãi nhau" },
        ],
      },
    ],
    examples: [
      {
        zh: "那天他们家就传来了吵架声。",
        py: "Nà tiān tāmen jiā jiù chuánlái le chǎojià shēng.",
        vi: "Hôm đó nhà họ vọng ra tiếng cãi nhau.",
        hl: ["吵架声"],
      },
      {
        zh: "前几天我和好朋友吵架了，不过等到我们都意识到是自己错了的时候，又马上能心平气和地和好。",
        py: "Qián jǐ tiān wǒ hé hǎo péngyou chǎojià le, búguò děngdào wǒmen dōu yìshí dào shì zìjǐ cuò le de shíhou, yòu mǎshàng néng xīnpíng-qìhé de héhǎo.",
        vi: "Mấy hôm trước tôi cãi nhau với bạn thân, nhưng đến khi cả hai nhận ra mình sai thì lại lập tức bình tĩnh làm lành.",
        hl: ["吵架", "和好"],
      },
      {
        zh: "他们昨天吵了一架。",
        py: "Tāmen zuótiān chǎo le yí jià.",
        vi: "Hôm qua họ đã cãi nhau một trận.",
        hl: ["吵了一架"],
        added: true,
      },
    ],
    compare: [
      {
        title: "吵架 vs 打架 vs 争论",
        points: [
          {
            zh: "吵架",
            py: "chǎojià",
            desc: "Cãi nhau bằng lời, to tiếng, thường vì mâu thuẫn, tức giận.",
          },
          { zh: "打架", py: "dǎjià", desc: "Đánh nhau (động chân tay)." },
          {
            zh: "争论",
            py: "zhēnglùn",
            desc: "Tranh luận, tranh cãi về quan điểm, vấn đề (không nhất thiết giận dữ).",
          },
        ],
      },
    ],
  },
  {
    id: 33,
    zh: "隔壁",
    py: "gébì",
    pos: ["名"],
    hanViet: "CÁCH BÍCH",
    vi: "nhà bên cạnh, phòng bên cạnh",
    en: "neighbor; next door",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "住在隔壁", py: "zhù zài gébì", vi: "sống ngay bên cạnh" },
          {
            zh: "隔壁(的)邻居",
            py: "gébì de línjū",
            vi: "hàng xóm bên cạnh, sát vách",
          },
          {
            zh: "对面的邻居",
            py: "duìmiàn de línjū",
            vi: "hàng xóm đối diện",
          },
          { zh: "隔壁房间", py: "gébì fángjiān", vi: "phòng bên cạnh" },
        ],
      },
    ],
    examples: [
      {
        zh: "隔壁传来吵架声。",
        py: "Gébì chuánlái chǎojià shēng.",
        vi: "Nhà bên vọng sang tiếng cãi nhau.",
        hl: ["隔壁"],
        added: true,
      },
      {
        zh: "我家隔壁住着一位老太太。",
        py: "Wǒ jiā gébì zhùzhe yí wèi lǎo tàitai.",
        vi: "Nhà bên cạnh nhà tôi có một bà cụ sống.",
        hl: ["隔壁"],
        added: true,
      },
    ],
    compare: [
      {
        title: "隔壁 vs 邻居",
        points: [
          {
            zh: "隔壁",
            py: "gébì",
            desc: "Chỉ VỊ TRÍ: nhà / phòng sát vách; cũng có thể chỉ người ở đó (隔壁老王).",
          },
          {
            zh: "邻居",
            py: "línjū",
            desc: "Chỉ NGƯỜI sống gần, không nhất thiết sát vách.",
          },
        ],
      },
    ],
  },
  {
    id: 34,
    zh: "露",
    py: "lù",
    pos: ["动"],
    hanViet: "LỘ",
    vi: "để lộ, hiện ra, bộc lộ",
    en: "to show",
    usage: [
      {
        label: "Tân ngữ / bổ ngữ đi kèm",
        items: [
          { zh: "露出笑容", py: "lùchū xiàoróng", vi: "nở nụ cười" },
          { zh: "显露", py: "xiǎnlù", vi: "bộc lộ" },
          { zh: "流露", py: "liúlù", vi: "bộc lộ (tình cảm)" },
          { zh: "败露", py: "bàilù", vi: "bại lộ" },
        ],
      },
    ],
    examples: [
      {
        zh: "脸上露出了笑容。",
        py: "Liǎn shang lùchū le xiàoróng.",
        vi: "Trên mặt nở nụ cười.",
        hl: ["露出了笑容"],
      },
      {
        zh: "这次演讲，充分显露了他出众的口才。",
        py: "Zhè cì yǎnjiǎng, chōngfèn xiǎnlù le tā chūzhòng de kǒucái.",
        vi: "Bài diễn thuyết lần này đã bộc lộ đầy đủ tài hùng biện xuất chúng của anh ấy.",
        hl: ["显露"],
      },
      {
        zh: "那件事已经败露了，再也无法隐瞒。",
        py: "Nà jiàn shì yǐjīng bàilù le, zài yě wúfǎ yǐnmán.",
        vi: "Chuyện đó đã bại lộ rồi, không thể che giấu được nữa.",
        hl: ["败露"],
      },
    ],
    notes: [
      "露 có hai âm: lù (văn viết: 显露、败露、暴露) và lòu (khẩu ngữ: 露面 lòumiàn, 露馅儿 lòuxiànr). 露出 có thể đọc lùchū hoặc lòuchū.",
    ],
  },
  {
    id: 35,
    zh: "蹦",
    py: "bèng",
    pos: ["动"],
    vi: "nhảy bật lên, nhảy tưng",
    en: "to leap",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "蹦出", py: "bèngchū", vi: "bật ra" },
          {
            zh: "蹦蹦跳跳",
            py: "bèngbèng-tiàotiào",
            vi: "nhảy nhót tưng bừng",
          },
          { zh: "一蹦一跳", py: "yí bèng yí tiào", vi: "nhảy chân sáo" },
          {
            zh: "一蹦三尺高",
            py: "yí bèng sān chǐ gāo",
            vi: "nhảy cẫng lên (vì tức giận / phấn khích)",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他嘴里不时蹦出一些新词来。",
        py: "Tā zuǐ lǐ bùshí bèngchū yìxiē xīn cí lái.",
        vi: "Thỉnh thoảng trong miệng anh ấy lại bật ra vài từ mới.",
        hl: ["蹦出"],
      },
      {
        zh: "他气得一蹦三尺高。",
        py: "Tā qì de yí bèng sān chǐ gāo.",
        vi: "Anh ấy tức đến nhảy dựng lên.",
        hl: ["一蹦三尺高"],
        hlVi: ["nhảy dựng lên"],
      },
      {
        zh: "小女孩蹦蹦跳跳地高兴地走了。",
        py: "Xiǎo nǚhái bèngbèng-tiàotiào de gāoxìng de zǒu le.",
        vi: "Cô bé nhảy nhót vui vẻ đi mất.",
        hl: ["蹦蹦跳跳"],
      },
      {
        zh: "他一蹦一跳地把葡萄拿走了。",
        py: "Tā yí bèng yí tiào de bǎ pútao názǒu le.",
        vi: "Cậu bé nhảy chân sáo mang nho đi.",
        hl: ["一蹦一跳"],
      },
    ],
    compare: [
      {
        title: "蹦 vs 跳",
        points: [
          {
            zh: "蹦",
            py: "bèng",
            desc: "Nhảy bật lên nhanh, ngắn (khẩu ngữ); cũng nghĩa bóng “bật ra” (蹦出新词).",
          },
          {
            zh: "跳",
            py: "tiào",
            desc: "Nhảy: nghĩa chung, dùng rộng (跳高、跳远、跳舞、心跳).",
          },
        ],
      },
    ],
  },
  {
    id: 36,
    zh: "跳",
    py: "tiào",
    pos: ["动"],
    hanViet: "KHIÊU",
    vi: "nhảy; đập, giật",
    en: "to jump",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "跳高", py: "tiào gāo", vi: "nhảy cao" },
          { zh: "跳远", py: "tiào yuǎn", vi: "nhảy xa" },
          { zh: "连蹦带跳", py: "lián bèng dài tiào", vi: "nhảy chân sáo" },
          {
            zh: "高兴地直跳",
            py: "gāoxìng de zhí tiào",
            vi: "mừng nhảy cẫng lên",
          },
          { zh: "心跳", py: "xīntiào", vi: "tim đập" },
          { zh: "眼跳", py: "yǎn tiào", vi: "mắt giật" },
        ],
      },
    ],
    examples: [
      {
        zh: "他跳得很高。",
        py: "Tā tiào de hěn gāo.",
        vi: "Anh ấy nhảy rất cao.",
        hl: ["跳得很高"],
        added: true,
      },
      {
        zh: "我的心跳得很快。",
        py: "Wǒ de xīn tiào de hěn kuài.",
        vi: "Tim tôi đập rất nhanh.",
        hl: ["心跳"],
        added: true,
      },
      {
        zh: "小孩连蹦带跳地跑过来。",
        py: "Xiǎohái lián bèng dài tiào de pǎo guòlái.",
        vi: "Đứa trẻ vừa nhảy vừa chạy lại.",
        hl: ["连蹦带跳"],
        added: true,
      },
    ],
  },
  {
    id: 37,
    zh: "真正",
    py: "zhēnzhèng",
    pos: ["形"],
    hanViet: "CHÂN CHÍNH",
    vi: "thật sự, chân chính",
    en: "real; genuine",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "真正的朋友",
            py: "zhēnzhèng de péngyou",
            vi: "người bạn chân chính",
          },
          { zh: "真正的 + danh từ", py: "zhēnzhèng de + N", vi: "… thực sự" },
          { zh: "真正了解", py: "zhēnzhèng liǎojiě", vi: "thực sự hiểu" },
        ],
      },
    ],
    examples: [
      {
        zh: "真正的朋友，即使远在天涯海角，也如近在咫尺。",
        py: "Zhēnzhèng de péngyou, jíshǐ yuǎn zài tiānyá-hǎijiǎo, yě rú jìn zài zhǐchǐ.",
        vi: "Bạn bè chân chính, dẫu xa tận chân trời góc biển, cũng như gần trong gang tấc.",
        hl: ["真正的朋友"],
        hlVi: ["Bạn bè chân chính"],
      },
      {
        zh: "除了了解自己的情况，也要清楚对方的实力，这才是真正的知己知彼。",
        py: "Chúle liǎojiě zìjǐ de qíngkuàng, yě yào qīngchu duìfāng de shílì, zhè cái shì zhēnzhèng de zhījǐ zhībǐ.",
        vi: "Ngoài việc hiểu tình hình của mình, còn phải rõ thực lực của đối phương, đó mới là thực sự biết người biết ta.",
        hl: ["真正的"],
      },
    ],
  },
];

export const SECTIONS: Section[] = [
  {
    title: "生词",
    subtitle: "37 từ trong sách (file PDF)",
    entries: MAIN,
    jumpLinks: true,
  },
];
