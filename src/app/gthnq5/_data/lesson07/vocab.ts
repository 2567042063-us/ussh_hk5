/* =====================================================================
   TỪ VỰNG GTHN 5 (汉语教程 第三册 上) — BÀI 7: 成语故事
   Đặt file này tại:  _data/lesson07/vocab.ts
   Từ mới: file PDF (bai7__dragged__.pdf, 38 từ đánh số + 4 từ tách + 1 tên riêng)
   Đã bổ sung đầy đủ ví dụ từ PDF cô Hoàng Tố Nguyên (tag: "cNg").
   Tách sẵn các từ con đọc nối tiếp trong file nghe (竽, 矛, 盾, 矛盾) vào MAIN
   để khớp 1-1 với UI VocabLesson (Nghe từng từ & Tất cả / Mục lục).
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

export const MAIN: Entry[] = [
  {
    id: 1,
    zh: "成语",
    py: "chéngyǔ",
    pos: ["名"],
    hanViet: "THÀNH NGỮ",
    vi: "thành ngữ",
    en: "idiom",
    usage: [
      {
        label: "Lượng từ",
        items: [
          { zh: "一个成语", py: "yí ge chéngyǔ", vi: "một câu thành ngữ" },
          { zh: "一条成语", py: "yì tiáo chéngyǔ", vi: "một câu thành ngữ" },
        ],
      },
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "成语故事", py: "chéngyǔ gùshi", vi: "câu chuyện thành ngữ" },
          { zh: "成语词典", py: "chéngyǔ cídiǎn", vi: "từ điển thành ngữ" },
          { zh: "使用成语", py: "shǐyòng chéngyǔ", vi: "sử dụng thành ngữ" },
          {
            zh: "讲成语故事",
            py: "jiǎng chéngyǔ gùshi",
            vi: "kể chuyện thành ngữ",
            tag: "cNg",
          },
          {
            zh: "百闻不如一见",
            py: "bǎi wén bù rú yī jiàn",
            vi: "trăm nghe không bằng một thấy",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "今天我们学习两个有趣的成语故事。",
        py: "Jīntiān wǒmen xuéxí liǎng ge yǒuqù de chéngyǔ gùshi.",
        vi: "Hôm nay chúng ta học hai câu chuyện thành ngữ thú vị.",
        hl: ["成语故事"],
        added: true,
      },
      {
        zh: "中国成语大多只有四个字，但意思很深刻。",
        py: "Zhōngguó chéngyǔ dàduō zhǐ yǒu sì ge zì, dàn yìsi hěn shēnkè.",
        vi: "Thành ngữ Trung Quốc phần lớn chỉ có bốn chữ, nhưng ý nghĩa rất sâu sắc.",
        hl: ["成语"],
        added: true,
      },
    ],
  },
  {
    id: 2,
    zh: "滥竽充数",
    py: "lànyú-chōngshù",
    pos: ["成语"],
    hanViet: "LẠM VU SUNG SỐ",
    vi: "lạm vu sung số (người bất tài hoặc hàng kém trà trộn cho đủ số)",
    en: "(of incompetent people or inferior goods) to be there just to make up the number; to mess up the number with sth. inferior",
    usage: [
      {
        label: "Cách dùng hay gặp",
        items: [
          {
            zh: "在乐队里滥竽充数",
            py: "zài yuèduì lǐ lànyú-chōngshù",
            vi: "trà trộn cho đủ số trong dàn nhạc",
          },
          {
            zh: "不能滥竽充数",
            py: "bù néng lànyú-chōngshù",
            vi: "không thể làm qua loa cho đủ số",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "南郭先生根本不会吹竽，只是在乐队里滥竽充数。",
        py: "Nánguō xiānsheng gēnběn bú huì chuī yú, zhǐshì zài yuèduì lǐ lànyú-chōngshù.",
        vi: "Nam Quách tiên sinh vốn chẳng biết thổi sáo vu, chỉ là trà trộn cho đủ số trong dàn nhạc.",
        hl: ["滥竽充数"],
        hlVi: ["trà trộn cho đủ số"],
        added: true,
      },
      {
        zh: "做工作要认真，千万不要拿次品来滥竽充数。",
        py: "Zuò gōngzuò yào rènzhēn, qiānwàn bú yào ná cìpǐn lái lànyú-chōngshù.",
        vi: "Làm việc phải nghiêm túc, tuyệt đối đừng mang hàng kém chất lượng ra chèn vào cho đủ số.",
        hl: ["滥竽充数"],
        added: true,
      },
    ],
    notes: [
      "Nghĩa đen: cầm sáo vu thổi bừa cho đủ số người; nghĩa bóng: người không có thực tài trà trộn vào tập thể hoặc dùng hàng kém để bù cho đủ số.",
    ],
  },
  {
    id: "2.1",
    zh: "竽",
    py: "yú",
    pos: ["名"],
    hanViet: "VU",
    vi: "sáo vu (nhạc cụ thổi hơi cổ đại của Trung Quốc)",
    en: "an ancient wind instrument",
    usage: [
      {
        label: "Lượng từ & động từ đi kèm",
        items: [
          { zh: "一个竽", py: "yí ge yú", vi: "một cây sáo vu" },
          { zh: "吹竽", py: "chuī yú", vi: "thổi sáo vu" },
          { zh: "抱着一个竽", py: "bàozhe yí ge yú", vi: "ôm một cây sáo vu" },
        ],
      },
    ],
    examples: [
      {
        zh: "中国古代有一种乐器，叫作竽。",
        py: "Zhōngguó gǔdài yǒu yì zhǒng yuèqì, jiàozuò yú.",
        vi: "Thời cổ đại ở Trung Quốc có một loại nhạc cụ gọi là sáo vu.",
        hl: ["竽"],
      },
    ],
  },
  {
    id: 3,
    zh: "乐器",
    py: "yuèqì",
    pos: ["名"],
    hanViet: "NHẠC KHÍ",
    vi: "nhạc cụ",
    en: "musical instrument",
    usage: [
      {
        label: "Lượng từ & kết hợp",
        items: [
          { zh: "一种乐器", py: "yì zhǒng yuèqì", vi: "một loại nhạc cụ" },
          { zh: "一件乐器", py: "yí jiàn yuèqì", vi: "một chiếc nhạc cụ" },
          { zh: "演奏乐器", py: "yǎnzòu yuèqì", vi: "biểu diễn nhạc cụ" },
          { zh: "民族乐器", py: "mínzú yuèqì", vi: "nhạc cụ dân tộc" },
        ],
      },
    ],
    examples: [
      {
        zh: "中国古代有一种乐器，叫作竽，吹出来的声音很好听。",
        py: "Zhōngguó gǔdài yǒu yì zhǒng yuèqì, jiàozuò yú, chuī chūlai de shēngyīn hěn hǎotīng.",
        vi: "Thời cổ đại ở Trung Quốc có một loại nhạc cụ gọi là sáo vu, âm thanh thổi ra rất hay.",
        hl: ["乐器"],
      },
      {
        zh: "你会演奏什么乐器？",
        py: "Nǐ huì yǎnzòu shénme yuèqì?",
        vi: "Bạn biết chơi loại nhạc cụ nào?",
        hl: ["乐器"],
        added: true,
      },
    ],
    notes: ["Chữ 乐 ở đây đọc là yuè (音乐, 乐器, 乐队), khác với lè (快乐)."],
  },
  {
    id: 4,
    zh: "吹",
    py: "chuī",
    pos: ["动"],
    hanViet: "XUY",
    vi: "thổi (sáo, gió, bóng…); khoác lác",
    en: "to play (a wind instrument)",
    usage: [
      {
        label: "Tân ngữ đi kèm",
        items: [
          {
            zh: "吹竽 / 吹笛子",
            py: "chuī yú / chuī dízi",
            vi: "thổi sáo vu / thổi sáo",
          },
          {
            zh: "刮风 / 吹风",
            py: "guā fēng / chuī fēng",
            vi: "nổi gió / hóng gió",
          },
          { zh: "吹牛", py: "chuī niú", vi: "khoác lác, nổ" },
          {
            zh: "吹蜡烛",
            py: "chuī làzhú",
            vi: "thổi nến",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "吹出来的声音很好听。",
        py: "Chuī chūlai de shēngyīn hěn hǎotīng.",
        vi: "Âm thanh thổi ra rất hay.",
        hl: ["吹出来"],
      },
      {
        zh: "微风轻轻地吹着。",
        py: "Wēifēng qīngqīng de chuīzhe.",
        vi: "Làn gió nhẹ khẽ thổi.",
        hl: ["吹着"],
        added: true,
      },
    ],
  },
  {
    id: 5,
    zh: "国王",
    py: "guówáng",
    pos: ["名"],
    hanViet: "QUỐC VƯƠNG",
    vi: "quốc vương, nhà vua",
    en: "king",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "一位国王", py: "yí wèi guówáng", vi: "một vị quốc vương" },
          { zh: "当国王", py: "dāng guówáng", vi: "làm vua" },
          { zh: "新国王", py: "xīn guówáng", vi: "vị vua mới" },
        ],
      },
      {
        label: "Từ liên quan",
        tag: "cNg",
        items: [
          { zh: "皇上", py: "huángshang", vi: "hoàng thượng", tag: "cNg" },
          { zh: "王", py: "wáng", vi: "vua, vương", tag: "cNg" },
          { zh: "总统", py: "zǒngtǒng", vi: "tổng thống", tag: "cNg" },
        ],
      },
    ],
    examples: [
      {
        zh: "后来国王死了，他的儿子当了国王。",
        py: "Hòulái guówáng sǐ le, tā de érzi dāng le guówáng.",
        vi: "Sau đó quốc vương qua đời, con trai ông lên làm quốc vương.",
        hl: ["国王"],
      },
    ],
  },
  {
    id: 6,
    zh: "乐队",
    py: "yuèduì",
    pos: ["名"],
    hanViet: "NHẠC ĐỘI",
    vi: "dàn nhạc, ban nhạc",
    en: "orchestra; band",
    usage: [
      {
        label: "Lượng từ & động từ đi kèm",
        items: [
          { zh: "一个乐队", py: "yí ge yuèduì", vi: "một dàn nhạc" },
          { zh: "一支乐队", py: "yì zhī yuèduì", vi: "một ban nhạc" },
          { zh: "在乐队里", py: "zài yuèduì lǐ", vi: "trong dàn nhạc" },
          { zh: "组建乐队", py: "zǔjiàn yuèduì", vi: "thành lập ban nhạc" },
        ],
      },
    ],
    examples: [
      {
        zh: "国王的乐队有三百个吹竽的人。",
        py: "Guówáng de yuèduì yǒu sānbǎi ge chuī yú de rén.",
        vi: "Dàn nhạc của quốc vương có ba trăm người thổi sáo vu.",
        hl: ["乐队"],
      },
      {
        zh: "他大学时跟朋友组建了一支摇滚乐队。",
        py: "Tā dàxué shí gēn péngyou zǔjiàn le yì zhī yáogǔn yuèduì.",
        vi: "Hồi đại học anh ấy cùng bạn thành lập một ban nhạc rock.",
        hl: ["乐队"],
        added: true,
      },
    ],
  },
  {
    id: 7,
    zh: "合奏",
    py: "hézòu",
    pos: ["动"],
    hanViet: "HỢP TẤU",
    vi: "hòa tấu, hợp tấu (nhiều người cùng chơi)",
    en: "to have an instrumental ensemble",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "听合奏", py: "tīng hézòu", vi: "nghe hòa tấu" },
          {
            zh: "钢琴和小提琴合奏",
            py: "gāngqín hé xiǎotíqín hézòu",
            vi: "hòa tấu piano và vĩ cầm",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他喜欢听合奏，总是让这三百人一齐吹竽。",
        py: "Tā xǐhuan tīng hézòu, zǒngshì ràng zhè sānbǎi rén yìqí chuī yú.",
        vi: "Ông ấy thích nghe hòa tấu, luôn bảo cả ba trăm người này cùng lúc thổi sáo vu.",
        hl: ["合奏"],
      },
    ],
    compare: [
      {
        title: "合奏 vs 独奏",
        points: [
          {
            zh: "合奏",
            py: "hézòu",
            desc: "Nhiều người cùng biểu diễn nhạc cụ một lúc (hợp tấu / hòa tấu).",
          },
          {
            zh: "独奏",
            py: "dúzòu",
            desc: "Một người biểu diễn nhạc cụ một mình (độc tấu).",
            eg: [{ zh: "钢琴独奏", py: "gāngqín dúzòu", vi: "độc tấu piano" }],
          },
        ],
      },
    ],
  },
  {
    id: 8,
    zh: "一齐",
    py: "yìqí",
    pos: ["副"],
    hanViet: "NHẤT TỀ",
    vi: "cùng lúc, đồng loạt, nhất tề",
    en: "at the same time; simultaneously; in unison",
    usage: [
      {
        label: "一齐 + động từ",
        items: [
          { zh: "一齐吹竽", py: "yìqí chuī yú", vi: "đồng loạt thổi sáo vu" },
          { zh: "一齐喊", py: "yìqí hǎn", vi: "cùng đồng thanh hô" },
          { zh: "一齐动手", py: "yìqí dòngshǒu", vi: "cùng xắn tay vào làm" },
        ],
      },
    ],
    examples: [
      {
        zh: "大家一齐鼓掌欢迎客人。",
        py: "Dàjiā yìqí gǔzhǎng huānyíng kèrén.",
        vi: "Mọi người đồng loạt vỗ tay chào đón khách.",
        hl: ["一齐"],
        added: true,
      },
    ],
    compare: [
      {
        title: "一齐 vs 一块 vs 一起",
        tag: "cNg",
        points: [
          {
            zh: "一齐",
            py: "yìqí",
            desc: "Nhấn mạnh THỜI ĐIỂM đồng loạt cùng lúc (cùng cất tiếng, cùng khởi hành).",
          },
          {
            zh: "一块",
            py: "yíkuài",
            desc: "Khẩu ngữ (phổ biến ở phương Bắc Trung Quốc), nghĩa gần giống 一起: cùng nhau, ở chung một chỗ.",
            tag: "cNg",
          },
          {
            zh: "一起",
            py: "yìqǐ",
            desc: "Nhấn mạnh CÙNG CHỖ hoặc CÙNG NHAU làm việc gì (一起去, 一起学习).",
          },
        ],
      },
    ],
  },
  {
    id: 9,
    zh: "入迷",
    py: "rù mí",
    pos: ["动"],
    hanViet: "NHẬP MÊ",
    vi: "say mê, mê mẩn, say sưa",
    en: "to be enchanted",
    usage: [
      {
        label: "Cấu trúc hay gặp",
        items: [
          { zh: "听得入迷", py: "tīng de rùmí", vi: "nghe đến mê mẩn" },
          { zh: "看得入迷", py: "kàn de rùmí", vi: "xem đến say mê" },
          { zh: "入迷极了", py: "rùmí jíle", vi: "mê mẩn cực độ" },
        ],
      },
      {
        label: "Từ đồng nghĩa / gần nghĩa",
        tag: "cNg",
        items: [
          { zh: "着迷", py: "zháomí", vi: "mê mẩn, say mê", tag: "cNg" },
          {
            zh: "迷上",
            py: "míshàng",
            vi: "mê, nghiện, say mê (một thứ gì đó)",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "优美的音乐让他听得入迷。",
        py: "Yōuměi de yīnyuè ràng tā tīng de rùmí.",
        vi: "Âm nhạc du dương khiến ông nghe đến mê mẩn.",
        hl: ["入迷"],
      },
      {
        zh: "优美的音乐让人听得入迷。",
        py: "Yōuměi de yīnyuè ràng rén tīng de rùmí.",
        vi: "Âm nhạc du dương khiến người ta nghe đến mê mẩn.",
        hl: ["入迷"],
        tag: "cNg",
      },
      {
        zh: "这个孩子对电脑入了迷。",
        py: "Zhège háizi duì diànnǎo rù le mí.",
        vi: "Đứa bé này mê mẩn máy tính rồi.",
        hl: ["入了迷"],
        tag: "cNg",
      },
      {
        zh: "弟弟看这本小说看得入了迷，连晚饭都忘了吃。",
        py: "Dìdi kàn zhè běn xiǎoshuō kàn de rù le mí, lián wǎnfàn dōu wàng le chī.",
        vi: "Em trai đọc cuốn tiểu thuyết này đến mê mẩn, quên cả ăn cơm tối.",
        hl: ["入了迷"],
        added: true,
      },
    ],
  },
  {
    id: 10,
    zh: "吹牛",
    py: "chuī niú",
    pos: ["动"],
    hanViet: "XUY NGƯU",
    vi: "khoác lác, nói khoác, bốc phét",
    en: "to boast; to brag; to talk big",
    usage: [
      {
        label: "Kết hợp hay gặp (tách được: 动宾)",
        items: [
          { zh: "吹牛说", py: "chuīniú shuō", vi: "khoác lác nói rằng" },
          { zh: "爱吹牛", py: "ài chuīniú", vi: "hay khoác lác" },
          { zh: "别吹牛了", py: "bié chuīniú le", vi: "đừng nổ nữa" },
          { zh: "吹了一顿牛", py: "chuī le yí dùn niú", vi: "nổ một trận" },
        ],
      },
    ],
    examples: [
      {
        zh: "他总是爱吹牛，大家都不太相信他的话。",
        py: "Tā zǒngshì ài chuīniú, dàjiā dōu bú tài xiāngxìn tā de huà.",
        vi: "Anh ta lúc nào cũng thích khoác lác, mọi người đều không tin lời anh ta lắm.",
        hl: ["吹牛"],
        added: true,
      },
    ],
    notes: [
      "Khẩu ngữ rất hay gặp dạng tách hoặc từ phái sinh: 吹牛皮 (nói khoác lác).",
    ],
  },
  {
    id: 11,
    zh: "任何",
    py: "rènhé",
    pos: ["代"],
    hanViet: "NHẬM HÀ",
    vi: "bất kỳ, bất cứ… nào",
    en: "any",
    usage: [
      {
        label: "任何 + danh từ / cụm danh từ",
        items: [
          { zh: "任何一位", py: "rènhé yí wèi", vi: "bất kỳ vị nào" },
          { zh: "任何时候", py: "rènhé shíhou", vi: "bất cứ lúc nào" },
          {
            zh: "没有任何问题",
            py: "méiyǒu rènhé wèntí",
            vi: "không có bất kỳ vấn đề gì",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "而且吹得不比他们中的任何一位差。",
        py: "Érqiě chuī de bù bǐ tāmen zhōng de rènhé yí wèi chà.",
        vi: "Hơn nữa thổi không kém bất kỳ vị nào trong số họ.",
        hl: ["任何一位"],
      },
      {
        zh: "遇到任何困难都不要灰心。",
        py: "Yùdào rènhé kùnnan dōu bú yào huīxīn.",
        vi: "Gặp bất kỳ khó khăn nào cũng đừng nản lòng.",
        hl: ["任何困难"],
        added: true,
      },
    ],
    notes: [
      "任何 đứng trước danh từ (hoặc 一 + lượng từ) và thường phối hợp với 都 / 也 trong câu khẳng định lẫn phủ định.",
    ],
  },
  {
    id: 12,
    zh: "差",
    py: "chà",
    pos: ["形"],
    hanViet: "SAI",
    vi: "kém, tồi; thiếu, chênh lệch",
    en: "bad",
    usage: [
      {
        label: "Nghĩa tính từ & động từ hay gặp",
        items: [
          {
            zh: "很差 / 不差",
            py: "hěn chà / bú chà",
            vi: "rất kém / không kém",
            tag: "cNg",
          },
          { zh: "水平差", py: "shuǐpíng chà", vi: "trình độ kém" },
          {
            zh: "差一点儿",
            py: "chà yìdiǎnr",
            vi: "suýt chút nữa; kém một chút",
          },
          {
            zh: "差五分八点",
            py: "chà wǔ fēn bā diǎn",
            vi: "8 giờ kém 5 phút",
          },
          {
            zh: "差一刻八点",
            py: "chà yíkè bā diǎn",
            vi: "8 giờ kém 15 phút (một khắc)",
            tag: "cNg",
          },
        ],
      },
      {
        label: "Từ đa âm (chāi)",
        tag: "cNg",
        items: [{ zh: "出差", py: "chūchāi", vi: "đi công tác", tag: "cNg" }],
      },
    ],
    examples: [
      {
        zh: "这里的环境条件太差了。",
        py: "Zhèlǐ de huánjìng tiáojiàn tài chà le.",
        vi: "Điều kiện môi trường ở đây kém quá.",
        hl: ["差"],
        added: true,
      },
      {
        zh: "他的汉语水平一点儿也不比别人差。",
        py: "Tā de Hànyǔ shuǐpíng yìdiǎnr yě bù bǐ biérén chà.",
        vi: "Trình độ tiếng Trung của anh ấy không hề kém người khác chút nào.",
        hl: ["差"],
        added: true,
      },
    ],
    notes: [
      "Chữ đa âm: chà (kém, thiếu: 很差, 差一点儿); chā (khác biệt: 差别, 差距); chāi (sai phái: 出差).",
    ],
  },
  {
    id: 13,
    zh: "专",
    py: "zhuān",
    pos: ["副"],
    hanViet: "CHUYÊN",
    vi: "chuyên, chỉ (tập trung vào một thứ)",
    en: "only",
    usage: [
      {
        label: "专 + động từ",
        items: [
          {
            zh: "专要好的吃",
            py: "zhuān yào hǎo de chī",
            vi: "chuyên đòi đồ ngon để ăn",
          },
          {
            zh: "专挑好的穿",
            py: "zhuān tiāo hǎo de chuān",
            vi: "chuyên chọn đồ tốt để mặc",
          },
          { zh: "专心", py: "zhuānxīn", vi: "chuyên tâm", tag: "cNg" },
          {
            zh: "专门",
            py: "zhuānmén",
            vi: "chuyên môn, chuyên dùng",
            tag: "cNg",
          },
        ],
      },
      {
        label: "Từ mở rộng",
        tag: "cNg",
        items: [
          {
            zh: "专卖 = 专门卖",
            py: "zhuānmài = zhuānmén mài",
            vi: "bán chuyên dụng / đại lý độc quyền",
            tag: "cNg",
          },
          {
            zh: "专业",
            py: "zhuānyè",
            vi: "chuyên ngành, chuyên nghiệp",
            tag: "cNg",
          },
          { zh: "行业", py: "hángyè", vi: "ngành nghề", tag: "cNg" },
        ],
      },
    ],
    examples: [
      {
        zh: "他一点儿也不客气，专挑最贵的菜点。",
        py: "Tā yìdiǎnr yě bú kèqi, zhuān tiāo zuì guì de cài diǎn.",
        vi: "Anh ta chẳng khách sáo chút nào, chuyên chọn món đắt nhất để gọi.",
        hl: ["专"],
        added: true,
      },
    ],
    compare: [
      {
        title: "专 vs 传 vs 转",
        tag: "cNg",
        points: [
          {
            zh: "专",
            py: "zhuān",
            desc: "Chuyên, chuyên biệt, tập trung vào một lĩnh vực/mục đích.",
            eg: [{ zh: "专门", py: "zhuānmén", vi: "chuyên môn, chuyên biệt" }],
            tag: "cNg",
          },
          {
            zh: "传",
            py: "chuán",
            desc: "Truyền, chuyển giao, lan truyền (chú ý bộ 亻).",
            eg: [{ zh: "传给", py: "chuángěi", vi: "truyền cho, chuyển cho" }],
            tag: "cNg",
          },
          {
            zh: "转",
            py: "zhuǎn",
            desc: "Xoay, quay, chuyển hướng / chuyển sang (chú ý bộ 车).",
            eg: [{ zh: "转到", py: "zhuǎndào", vi: "chuyển sang, chuyển đến" }],
            tag: "cNg",
          },
        ],
      },
    ],
  },
  {
    id: 14,
    zh: "丢",
    py: "diū",
    pos: ["动"],
    hanViet: "ĐIÊU",
    vi: "vứt sang một bên, đặt qua một bên; làm mất, đánh rơi",
    en: "to put or lay aside",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "丢在一边", py: "diū zài yìbiān", vi: "vứt sang một bên" },
          {
            zh: "丢钥匙 / 丢钱包",
            py: "diū yàoshi / diū qiánbāo",
            vi: "làm mất chìa khóa / ví",
          },
          { zh: "丢脸", py: "diū liǎn", vi: "mất mặt" },
        ],
      },
      {
        label: "Cụm từ & ví dụ bổ sung",
        tag: "cNg",
        items: [
          {
            zh: "丢了钱包",
            py: "diū le qiánbāo",
            vi: "làm mất ví tiền",
            tag: "cNg",
          },
          {
            zh: "弄丢了钱包",
            py: "nòngdiū le qiánbāo",
            vi: "lỡ tay làm mất ví tiền",
            tag: "cNg",
          },
          {
            zh: "走丢了",
            py: "zǒudiū le",
            vi: "đi lạc mất rồi",
            tag: "cNg",
          },
          {
            zh: "把书丢到一边去",
            py: "bǎ shū diū dào yìbiān qù",
            vi: "vứt sách sang một bên",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他把竽丢在一边。",
        py: "Tā bǎ yú diū zài yìbiān.",
        vi: "Ông ta vứt cây sáo vu sang một bên.",
        hl: ["丢在一边"],
      },
      {
        zh: "我不小心把手机丢在出租车上了。",
        py: "Wǒ bù xiǎoxīn bǎ shǒujī diū zài chūzūchē shang le.",
        vi: "Tôi lỡ làm rơi mất điện thoại trên xe taxi rồi.",
        hl: ["丢"],
        added: true,
      },
    ],
  },
  {
    id: 15,
    zh: "根本",
    py: "gēnběn",
    pos: ["副", "名", "形"],
    hanViet: "CĂN BẢN",
    vi: "hoàn toàn (không), vốn dĩ; gốc rễ, căn bản",
    en: "at all; source; fundamental",
    usage: [
      {
        label: "Phó từ (nhấn mạnh phủ định / vốn dĩ)",
        items: [
          { zh: "根本不……", py: "gēnběn bù…", vi: "hoàn toàn không…" },
          {
            zh: "根本没（有）……",
            py: "gēnběn méi(yǒu)…",
            vi: "hoàn toàn chưa / không hề có…",
          },
          {
            zh: "根本不会",
            py: "gēnběn bú huì",
            vi: "vốn dĩ hoàn toàn không biết",
          },
        ],
      },
      {
        label: "Danh từ / Tính từ",
        items: [
          { zh: "根本原因", py: "gēnběn yuányīn", vi: "nguyên nhân gốc rễ" },
          {
            zh: "从根本上解决",
            py: "cóng gēnběn shang jiějué",
            vi: "giải quyết từ gốc rễ",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "原来他根本不会吹竽。",
        py: "Yuánlái tā gēnběn bú huì chuī yú.",
        vi: "Hóa ra ông ta vốn dĩ hoàn toàn không biết thổi sáo vu.",
        hl: ["根本不会"],
      },
      {
        zh: "这件事我根本不知道。",
        py: "Zhè jiàn shì wǒ gēnběn bù zhīdào.",
        vi: "Chuyện này tôi hoàn toàn không biết.",
        hl: ["根本不知道"],
        added: true,
      },
      {
        zh: "要从根本上解决环境问题。",
        py: "Yào cóng gēnběn shàng jiějué huánjìng wèntí.",
        vi: "Phải giải quyết vấn đề môi trường từ gốc rễ.",
        hl: ["从根本上"],
        tag: "cNg",
      },
      {
        zh: "控制人口是发展中国经济的一个根本问题。",
        py: "Kòngzhì rénkǒu shì fāzhǎn Zhōngguó jīngjì de yí ge gēnběn wèntí.",
        vi: "Kiểm soát dân số là một vấn đề căn bản để phát triển kinh tế Trung Quốc.",
        hl: ["根本问题"],
        tag: "cNg",
      },
      {
        zh: "我根本没学过汉语，怎么看得懂中文书呢？",
        py: "Wǒ gēnběn méi xuéguo Hànyǔ, zěnme kàndedǒng Zhōngwén shū ne?",
        vi: "Tôi vốn dĩ chưa từng học tiếng Trung, làm sao đọc hiểu sách tiếng Trung được chứ?",
        hl: ["根本没"],
        tag: "cNg",
      },
    ],
    compare: [
      {
        title: "根本 vs 基本",
        tag: "cNg",
        points: [
          {
            zh: "根本",
            py: "gēnběn",
            desc: "Cốt lõi, gốc rễ; khi làm phó từ mang nghĩa tuyệt đối (hoàn toàn không…).",
            tag: "cNg",
          },
          {
            zh: "基本",
            py: "jīběn",
            desc: "Cơ bản, phần lớn, đại khái (基本完成, 基本同意).",
            tag: "cNg",
          },
        ],
      },
      {
        title: "本来 vs 原来",
        tag: "cNg",
        points: [
          {
            zh: "本来",
            py: "běnlái",
            desc: "Vốn dĩ, lẽ ra (thường nhấn mạnh tình huống ban đầu hoặc điều hiển nhiên).",
            tag: "cNg",
          },
          {
            zh: "原来",
            py: "yuánlái",
            desc: "1) Ban đầu, trước kia; 2) Hóa ra là (mới phát hiện sự thật).",
            eg: [{ zh: "原来如此", py: "yuánlái rúcǐ", vi: "hóa ra là thế" }],
          },
        ],
      },
    ],
  },
  {
    id: 16,
    zh: "副",
    py: "fù",
    pos: ["量"],
    hanViet: "PHÓ",
    vi: "bộ, vẻ (lượng từ cho biểu cảm, nét mặt, kính, bài…)",
    en: "a measure word for facial expressions",
    usage: [
      {
        label: "Danh từ đi kèm",
        items: [
          { zh: "一副……的样子", py: "yí fù… de yàngzi", vi: "một bộ dạng…" },
          {
            zh: "一副眼镜",
            py: "yí fù yǎnjìng",
            vi: "một cặp kính",
            tag: "cNg",
          },
          { zh: "一副手套", py: "yí fù shǒutào", vi: "một đôi găng tay" },
          {
            zh: "一副笑脸",
            py: "yí fù xiàoliǎn",
            vi: "một gương mặt tươi cười",
          },
        ],
      },
      {
        label: "Từ mở rộng",
        tag: "cNg",
        items: [{ zh: "副词", py: "fùcí", vi: "phó từ", tag: "cNg" }],
      },
    ],
    examples: [
      {
        zh: "南郭先生坐在乐队里，做出一副吹竽的样子。",
        py: "Nánguō xiānsheng zuò zài yuèduì lǐ, zuòchū yí fù chuī yú de yàngzi.",
        vi: "Nam Quách tiên sinh ngồi trong dàn nhạc, làm ra bộ dạng đang thổi sáo vu.",
        hl: ["一副"],
      },
      {
        zh: "他买了一副新眼镜。",
        py: "Tā mǎi le yí fù xīn yǎnjìng.",
        vi: "Anh ấy đã mua một chiếc kính mới.",
        hl: ["一副"],
        added: true,
      },
      {
        zh: "他赢了一场比赛，就一副很得意的样子，真让人讨厌。",
        py: "Tā yíngle yì chǎng bǐsài, jiù yí fù hěn déyì de yàngzi, zhēn ràng rén tǎoyàn.",
        vi: "Anh ta thắng một trận đấu đã tỏ ra một bộ dạng rất đắc ý, thật khiến người ta ghét.",
        hl: ["一副"],
        tag: "cNg",
      },
    ],
  },
  {
    id: 17,
    zh: "混",
    py: "hùn",
    pos: ["动"],
    hanViet: "HỖN",
    vi: "trà trộn, lẫn vào; sống tạm, ăn bám qua ngày",
    en: "to mix; to mingle",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "混饭吃",
            py: "hùnfàn chī",
            vi: "ăn bám, làm qua loa kiếm cơm",
            tag: "cNg",
          },
          { zh: "混进乐队", py: "hùn jìn yuèduì", vi: "trà trộn vào dàn nhạc" },
          {
            zh: "混不下去",
            py: "hùn bu xiàqù",
            vi: "không sống nổi / không lừa tiếp được",
          },
          {
            zh: "混在一起",
            py: "hùn zài yìqǐ",
            vi: "trộn lẫn vào nhau / giao du với nhau",
            tag: "cNg",
          },
          {
            zh: "混时间",
            py: "hùn shíjiān",
            vi: "giết thời gian",
            tag: "cNg",
          },
          {
            zh: "混日子",
            py: "hùn rìzi",
            vi: "sống qua ngày",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他就这样一天天地混饭吃。",
        py: "Tā jiù zhèyàng yìtiāntiān de hùnfàn chī.",
        vi: "Ông ta cứ thế ngày qua ngày ăn bám cho qua bữa.",
        hl: ["混饭吃"],
      },
      {
        zh: "他觉得自己再也混不下去了，就偷偷儿地溜走了。",
        py: "Tā juéde zìjǐ zài yě hùn bu xiàqù le, jiù tōutōur de liūzǒu le.",
        vi: "Ông ta thấy mình không thể tiếp tục trà trộn được nữa, liền lén lút chuồn mất.",
        hl: ["混不下去"],
      },
      {
        zh: "他从没认真做什么事，只是整天在公司混时间。",
        py: "Tā cóng méi rènzhēn zuò shénme shì, zhǐshì zhěngtiān zài gōngsī hùn shíjiān.",
        vi: "Anh ta chưa bao giờ nghiêm túc làm việc gì, chỉ cả ngày ở công ty giết thời gian.",
        hl: ["混时间"],
        tag: "cNg",
      },
      {
        zh: "我劝你不要和那种人混在一起。",
        py: "Wǒ quàn nǐ búyào hé nà zhǒng rén hùn zài yìqǐ.",
        vi: "Tôi khuyên bạn đừng giao du/lẫn lộn với loại người đó.",
        hl: ["混在一起"],
        tag: "cNg",
      },
      {
        zh: "我现在混日子的。",
        py: "Wǒ xiànzài hùn rìzi de.",
        vi: "Hiện tại tôi chỉ đang sống qua ngày thôi.",
        hl: ["混日子"],
        tag: "cNg",
      },
      {
        zh: "他靠打工混饭吃。",
        py: "Tā kào dǎgōng hùn fàn chī.",
        vi: "Anh ta dựa vào đi làm thêm để kiếm miếng ăn qua ngày.",
        hl: ["混饭吃"],
        tag: "cNg",
      },
    ],
    notes: [
      "Chú thích (1) trong sách — 骗过国王: Động từ 过 làm bổ ngữ kết quả sau động từ biểu thị vượt qua, đạt được mục đích (che mắt, vượt qua). Ví dụ trong sách: (1) 你出国留学的事，怎么能瞒过父母呢？应该跟他们商量啊。(2) 你真行，这么难的考试竟然考过了八十分。",
    ],
  },
  {
    id: 18,
    zh: "死",
    py: "sǐ",
    pos: ["动", "形"],
    hanViet: "TỬ",
    vi: "chết, qua đời; chết cứng, cố định",
    en: "to die; dead",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "国王死了",
            py: "guówáng sǐ le",
            vi: "quốc vương qua đời rồi",
            tag: "cNg",
          },
          {
            zh: "累死了 / 吓死了",
            py: "lèi sǐ le / xià sǐ le",
            vi: "mệt chết đi được / sợ chết khiếp",
          },
          { zh: "死记硬背", py: "sǐjì-yìngbèi", vi: "học vẹt" },
        ],
      },
      {
        label: "Cụm từ & biểu đạt mở rộng",
        tag: "cNg",
        items: [
          { zh: "死了", py: "sǐ le", vi: "chết rồi", tag: "cNg" },
          { zh: "死去", py: "sǐqù", vi: "chết đi, qua đời", tag: "cNg" },
          {
            zh: "死心了",
            py: "sǐxīn le",
            vi: "tuyệt vọng rồi, dứt bỏ hy vọng rồi",
            tag: "cNg",
          },
          {
            zh: "死机了",
            py: "sǐjī le",
            vi: "treo máy / sập nguồn (máy tính, điện thoại)",
            tag: "cNg",
          },
          {
            zh: "爱死了",
            py: "ài sǐ le",
            vi: "yêu chết đi được",
            tag: "cNg",
          },
          {
            zh: "热死了",
            py: "rè sǐ le",
            vi: "nóng chết đi được",
            tag: "cNg",
          },
          {
            zh: "坏了、完了、完蛋了、糟糕了、糟了、不妙了",
            py: "huài le, wán le, wándàn le, zāogāo le, zāo le, búmiào le",
            vi: "hỏng rồi, tiêu rồi, xong đời rồi, tệ quá rồi, không ổn rồi",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "后来国王死了，他的儿子当了国王。",
        py: "Hòulái guówáng sǐ le, tā de érzi dāng le guówáng.",
        vi: "Sau đó quốc vương qua đời, con trai ông lên làm quốc vương.",
        hl: ["死了"],
      },
      {
        zh: "今天工作太多了，真是累死了。",
        py: "Jīntiān gōngzuò tài duō le, zhēnshì lèi sǐ le.",
        vi: "Hôm nay nhiều việc quá, thật sự mệt chết đi được.",
        hl: ["累死了"],
        added: true,
      },
    ],
  },
  {
    id: 19,
    zh: "儿子",
    py: "érzi",
    pos: ["名"],
    hanViet: "NHI TỬ",
    vi: "con trai",
    en: "son",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "大儿子 / 小儿子",
            py: "dà érzi / xiǎo érzi",
            vi: "con trai cả / con trai út",
          },
          { zh: "女儿", py: "nǚ'ér", vi: "con gái", tag: "cNg" },
          {
            zh: "儿女 = 子女",
            py: "érnǚ = zǐnǚ",
            vi: "con cái (trai gái nói chung)",
            tag: "cNg",
          },
          { zh: "孩子", py: "háizi", vi: "con cái, trẻ con", tag: "cNg" },
        ],
      },
    ],
    examples: [
      {
        zh: "他的儿子今年上大学了。",
        py: "Tā de érzi jīnnián shàng dàxué le.",
        vi: "Con trai của ông ấy năm nay vào đại học rồi.",
        hl: ["儿子"],
        added: true,
      },
    ],
  },
  {
    id: 20,
    zh: "独奏",
    py: "dúzòu",
    pos: ["动"],
    hanViet: "ĐỘC TẤU",
    vi: "độc tấu (một người biểu diễn nhạc cụ)",
    en: "to play a solo",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "听独奏", py: "tīng dúzòu", vi: "nghe độc tấu" },
          { zh: "小提琴独奏", py: "xiǎotíqín dúzòu", vi: "độc tấu vĩ cầm" },
          {
            zh: "独奏音乐会",
            py: "dúzòu yīnyuèhuì",
            vi: "buổi hòa nhạc độc tấu",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "跟父亲不一样的是，新国王爱听独奏。",
        py: "Gēn fùqin bù yíyàng de shì, xīn guówáng ài tīng dúzòu.",
        vi: "Điều khác với cha mình là vị vua mới thích nghe độc tấu.",
        hl: ["独奏"],
      },
    ],
  },
  {
    id: 21,
    zh: "吓",
    py: "xià",
    pos: ["动"],
    hanViet: "HÁCH",
    vi: "dọa, làm hoảng sợ, hết hồn",
    en: "to frighten",
    usage: [
      {
        label: "Bổ ngữ kết quả hay gặp",
        items: [
          { zh: "吓坏了", py: "xiàhuài le", vi: "sợ chết khiếp", tag: "cNg" },
          {
            zh: "吓了一跳",
            py: "xià le yí tiào",
            vi: "giật bắn mình / hết hồn",
            tag: "cNg",
          },
          { zh: "吓唬", py: "xiàhu", vi: "dọa dẫm" },
        ],
      },
    ],
    examples: [
      {
        zh: "这可吓坏了南郭先生。",
        py: "Zhè kě xiàhuài le Nánguō xiānsheng.",
        vi: "Điều này làm Nam Quách tiên sinh sợ hãi tột độ.",
        hl: ["吓坏了"],
      },
      {
        zh: "突然的声音把我吓了一跳。",
        py: "Tūrán de shēngyīn bǎ wǒ xià le yí tiào.",
        vi: "Âm thanh bất ngờ làm tôi giật cả mình.",
        hl: ["吓了一跳"],
        added: true,
        tag: "cNg",
      },
    ],
    notes: [
      "Chữ đa âm: xià (dọa, sợ: 吓坏、吓唬); hè (đe dọa, văn viết: 恐吓 kǒnghè).",
    ],
  },
  {
    id: 22,
    zh: "溜",
    py: "liū",
    pos: ["动"],
    hanViet: "LƯU",
    vi: "lẻn đi, chuồn đi; trượt",
    en: "to sneak (away)",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "溜走了", py: "liūzǒu le", vi: "chuồn mất rồi" },
          { zh: "偷偷儿地溜", py: "tōutōur de liū", vi: "lén lút chuồn đi" },
          { zh: "溜冰", py: "liūbīng", vi: "trượt băng" },
          {
            zh: "偷偷溜走了",
            py: "tōutōu liūzǒu le",
            vi: "lén lút chuồn mất rồi",
            tag: "cNg",
          },
          {
            zh: "偷偷地哭",
            py: "tōutōu de kū",
            vi: "lén lút khóc / khóc thầm",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他趁人不注意，偷偷儿地溜走了。",
        py: "Tā chèn rén bú zhùyì, tōutōur de liūzǒu le.",
        vi: "Anh ta nhân lúc mọi người không chú ý, lén lút chuồn mất.",
        hl: ["溜走了"],
        added: true,
      },
    ],
  },
  {
    id: 23,
    zh: "自相矛盾",
    py: "zìxiāng-máodùn",
    pos: ["成语"],
    hanViet: "TỰ TƯƠNG MÂU THUẪN",
    vi: "tự mâu thuẫn (lời nói và việc làm mâu thuẫn với chính mình)",
    en: "paradoxical; self-contradictory",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "说话自相矛盾",
            py: "shuōhuà zìxiāng-máodùn",
            vi: "nói năng tự mâu thuẫn",
          },
          {
            zh: "前后自相矛盾",
            py: "qiánhòu zìxiāng-máodùn",
            vi: "trước sau bất nhất",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "他刚才说的话前后自相矛盾，让人不知道该相信哪句。",
        py: "Tā gāngcái shuō de huà qiánhòu zìxiāng-máodùn, ràng rén bù zhīdào gāi xiāngxìn nǎ jù.",
        vi: "Lời anh ta vừa nói trước sau tự mâu thuẫn, khiến người ta chẳng biết nên tin câu nào.",
        hl: ["自相矛盾"],
        added: true,
      },
    ],
  },
  {
    id: "23.1",
    zh: "矛",
    py: "máo",
    pos: ["名"],
    hanViet: "MÂU",
    vi: "cái mâu, cái giáo (vũ khí đâm thời cổ)",
    en: "spear",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "锋利的矛", py: "fēnglì de máo", vi: "ngọn mâu sắc bén" },
          { zh: "卖矛", py: "mài máo", vi: "bán mâu" },
        ],
      },
    ],
    examples: [
      {
        zh: "从前，有个卖矛又卖盾的人。",
        py: "Cóngqián, yǒu ge mài máo yòu mài dùn de rén.",
        vi: "Ngày xưa, có một người vừa bán mâu lại vừa bán thuẫn.",
        hl: ["矛"],
      },
    ],
  },
  {
    id: "23.2",
    zh: "盾",
    py: "dùn",
    pos: ["名"],
    hanViet: "THUẪN",
    vi: "cái thuẫn, cái khiên (đồ che đỡ thời cổ)",
    en: "shield",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "坚固的盾", py: "jiāngù de dùn", vi: "chiếc thuẫn kiên cố" },
          { zh: "举起盾", py: "jǔqǐ dùn", vi: "giơ khiên lên" },
        ],
      },
    ],
    examples: [
      {
        zh: "我的盾特别坚固，什么矛都刺不透。",
        py: "Wǒ de dùn tèbié jiāngù, shénme máo dōu cì bu tòu.",
        vi: "Thuẫn của tôi đặc biệt kiên cố, ngọn mâu nào cũng không đâm thủng được.",
        hl: ["盾"],
      },
    ],
  },
  {
    id: "23.3",
    zh: "矛盾",
    py: "máodùn",
    pos: ["动", "形", "名"],
    hanViet: "MÂU THUẪN",
    vi: "mâu thuẫn; có tính mâu thuẫn; sự mâu thuẫn",
    en: "to contradict; contradictory; contradiction",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "发生矛盾", py: "fāshēng máodùn", vi: "nảy sinh mâu thuẫn" },
          { zh: "解决矛盾", py: "jiějué máodùn", vi: "giải quyết mâu thuẫn" },
          { zh: "很矛盾", py: "hěn máodùn", vi: "rất mâu thuẫn (trong lòng)" },
        ],
      },
    ],
    examples: [
      {
        zh: "他的想法很矛盾，既想去留学，又舍不得离开家人。",
        py: "Tā de xiǎngfǎ hěn máodùn, jì xiǎng qù liúxué, yòu shěbude líkāi jiārén.",
        vi: "Suy nghĩ của cậu ấy rất mâu thuẫn, vừa muốn đi du học, lại vừa không nỡ rời xa gia đình.",
        hl: ["很矛盾"],
        added: true,
      },
      {
        zh: "同学之间有了矛盾应该及时沟通。",
        py: "Tóngxué zhījiān yǒu le máodùn yīnggāi jíshí gōutōng.",
        vi: "Giữa bạn học với nhau khi có mâu thuẫn nên kịp thời trao đổi.",
        hl: ["矛盾"],
        added: true,
      },
    ],
  },
  {
    id: 24,
    zh: "从前",
    py: "cóngqián",
    pos: ["名"],
    hanViet: "TÙNG TIỀN",
    vi: "ngày xưa, trước đây (mở đầu truyện cổ)",
    en: "past",
    usage: [
      {
        label: "Vị trí trong câu",
        items: [
          {
            zh: "从前，有个……",
            py: "cóngqián, yǒu ge…",
            vi: "ngày xưa, có một…",
          },
          {
            zh: "跟从前一样",
            py: "gēn cóngqián yíyàng",
            vi: "giống như trước đây",
          },
        ],
      },
      {
        label: "Từ gần nghĩa",
        tag: "cNg",
        items: [
          { zh: "以前", py: "yǐqián", vi: "trước đây", tag: "cNg" },
          {
            zh: "古时候 / 古代的时候",
            py: "gǔshíhou / gǔdài de shíhou",
            vi: "ngày xưa, thời cổ đại",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "从前，有个卖矛又卖盾的人。",
        py: "Cóngqián, yǒu ge mài máo yòu mài dùn de rén.",
        vi: "Ngày xưa, có một người vừa bán mâu lại vừa bán thuẫn.",
        hl: ["从前"],
      },
      {
        zh: "这个地方跟从前完全不一样了。",
        py: "Zhège dìfang gēn cóngqián wánquán bù yíyàng le.",
        vi: "Nơi này hoàn toàn khác với trước đây rồi.",
        hl: ["从前"],
        added: true,
      },
    ],
  },
  {
    id: 25,
    zh: "吸引",
    py: "xīyǐn",
    pos: ["动"],
    hanViet: "HẤP DẪN",
    vi: "thu hút, hấp dẫn, lôi cuốn",
    en: "to attract",
    usage: [
      {
        label: "Tân ngữ đi kèm",
        items: [
          { zh: "吸引顾客", py: "xīyǐn gùkè", vi: "thu hút khách hàng" },
          { zh: "吸引观众", py: "xīyǐn guānzhòng", vi: "thu hút khán giả" },
          { zh: "吸引注意力", py: "xīyǐn zhùyìlì", vi: "thu hút sự chú ý" },
          {
            zh: "吸引住了",
            py: "xīyǐnzhù le",
            vi: "thu hút chặt / lôi cuốn hoàn toàn",
            tag: "cNg",
          },
          {
            zh: "被吸引住了",
            py: "bèi xīyǐnzhù le",
            vi: "bị thu hút rồi",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "为了吸引顾客，他高声叫卖。",
        py: "Wèile xīyǐn gùkè, tā gāoshēng jiàomài.",
        vi: "Để thu hút khách hàng, ông ta lớn tiếng rao bán.",
        hl: ["吸引顾客"],
      },
      {
        zh: "北京的风景吸引了很多外国游客。",
        py: "Běijīng de fēngjǐng xīyǐn le hěn duō wàiguó yóukè.",
        vi: "Phong cảnh Bắc Kinh thu hút rất nhiều du khách nước ngoài.",
        hl: ["吸引"],
        added: true,
      },
    ],
  },
  {
    id: 26,
    zh: "顾客",
    py: "gùkè",
    pos: ["名"],
    hanViet: "CỐ KHÁCH",
    vi: "khách hàng",
    en: "customer",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "一位顾客", py: "yí wèi gùkè", vi: "một vị khách hàng" },
          { zh: "老顾客", py: "lǎo gùkè", vi: "khách quen" },
          { zh: "为顾客服务", py: "wèi gùkè fúwù", vi: "phục vụ khách hàng" },
        ],
      },
      {
        label: "Từ gần nghĩa / phân biệt",
        tag: "cNg",
        items: [
          {
            zh: "客人",
            py: "kèrén",
            vi: "khách (đến chơi nhà, dùng bữa, lưu trú)",
            tag: "cNg",
          },
          {
            zh: "客户",
            py: "kèhù",
            vi: "khách hàng (đối tác, doanh nghiệp, dịch vụ)",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "这家店服务很好，有很多老顾客。",
        py: "Zhè jiā diàn fúwù hěn hǎo, yǒu hěn duō lǎo gùkè.",
        vi: "Cửa hàng này phục vụ rất tốt, có rất nhiều khách quen.",
        hl: ["老顾客"],
        added: true,
      },
    ],
  },
  {
    id: 27,
    zh: "叫卖",
    py: "jiàomài",
    pos: ["动"],
    hanViet: "KHIẾU MẠI",
    vi: "rao bán, rao hàng",
    en: "to cry one’s wares; to peddle",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "高声叫卖", py: "gāoshēng jiàomài", vi: "lớn tiếng rao bán" },
          { zh: "沿街叫卖", py: "yánjiē jiàomài", vi: "rao bán dọc đường" },
          { zh: "叫卖声", py: "jiàomài shēng", vi: "tiếng rao hàng" },
          {
            zh: "在街上叫卖各种货物",
            py: "zài jiē shang jiàomài gèzhǒng huòwù",
            vi: "rao bán đủ loại hàng hóa trên đường phố",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "集市上到处都可以听到小贩的叫卖声。",
        py: "Jíshì shang dàochù dōu kěyǐ tīngdào xiǎofàn de jiàomài shēng.",
        vi: "Ở phiên chợ đâu đâu cũng có thể nghe thấy tiếng rao hàng của người bán rong.",
        hl: ["叫卖声"],
        added: true,
      },
    ],
  },
  {
    id: 28,
    zh: "瞧",
    py: "qiáo",
    pos: ["动"],
    hanViet: "TIỀU",
    vi: "nhìn, xem (khẩu ngữ)",
    en: "to look",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "快来瞧", py: "kuài lái qiáo", vi: "mau lại xem" },
          { zh: "瞧一瞧", py: "qiáo yì qiáo", vi: "xem thử một chút" },
          {
            zh: "瞧不起",
            py: "qiáo bu qǐ",
            vi: "coi thường, khinh thường",
            tag: "cNg",
          },
          {
            zh: "你瞧，…",
            py: "nǐ qiáo, …",
            vi: "bạn nhìn xem, …",
            tag: "cNg",
          },
          {
            zh: "瞧不起 = 看不起 = 轻视 = 小看",
            py: "qiáobuqǐ = kànbuqǐ = qīngshì = xiǎokàn",
            vi: "coi thường, khinh thường",
            tag: "cNg",
          },
          {
            zh: "走着瞧",
            py: "zǒuzhe qiáo",
            vi: "cứ chờ xem / rồi sẽ biết",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "快来看，快来瞧，快来买我的盾和矛！",
        py: "Kuài lái kàn, kuài lái qiáo, kuài lái mǎi wǒ de dùn hé máo!",
        vi: "Mau lại xem, mau lại nhìn, mau lại mua thuẫn và mâu của tôi đi!",
        hl: ["瞧"],
      },
      {
        zh: "走一走，瞧一瞧，刚到的新鲜水果！",
        py: "Zǒu yì zǒu, qiáo yì qiáo, gāng dào de xīnxiān shuǐguǒ!",
        vi: "Đi ngang ghé xem, trái cây tươi mới về đây!",
        hl: ["瞧一瞧"],
        added: true,
      },
    ],
    compare: [
      {
        title: "瞧 vs 看 vs 见",
        tag: "cNg",
        points: [
          {
            zh: "瞧",
            py: "qiáo",
            desc: "Khẩu ngữ (nhất là phương Bắc), nghĩa giống 看; sắc thái gần gũi, suồng sã hơn.",
            tag: "cNg",
          },
          {
            zh: "看",
            py: "kàn",
            desc: "Nhấn mạnh động tác nhìn, xem, đọc (看书, 看电影, 看问题).",
            tag: "cNg",
          },
          {
            zh: "见",
            py: "jiàn",
            desc: "Nhấn mạnh kết quả nhìn thấy / gặp mặt (看见, 见面, 听见).",
            tag: "cNg",
          },
        ],
      },
    ],
  },
  {
    id: 29,
    zh: "举",
    py: "jǔ",
    pos: ["动"],
    hanViet: "CỬ",
    vi: "giơ lên, nhấc lên, nâng lên; nêu (ví dụ)",
    en: "to lift; to raise; to hold up",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "举起", py: "jǔqǐ", vi: "giơ lên" },
          { zh: "举手", py: "jǔshǒu", vi: "giơ tay" },
          { zh: "举例子", py: "jǔ lìzi", vi: "nêu ví dụ" },
          {
            zh: "举起来 / 抬起来",
            py: "jǔ qǐlái / tái qǐlái",
            vi: "giơ lên / khiêng lên, nhấc lên",
            tag: "cNg",
          },
        ],
      },
      {
        label: "Từ ghép mở rộng",
        tag: "cNg",
        items: [
          {
            zh: "举办",
            py: "jǔbàn",
            vi: "tổ chức (sự kiện, lễ hội)",
            tag: "cNg",
          },
          {
            zh: "举行",
            py: "jǔxíng",
            vi: "cử hành (hội nghị, lễ cưới)",
            tag: "cNg",
          },
          { zh: "组织", py: "zǔzhī", vi: "tổ chức, sắp xếp", tag: "cNg" },
        ],
      },
    ],
    examples: [
      {
        zh: "他先举起自己的盾，接着又举起自己的矛。",
        py: "Tā xiān jǔqǐ zìjǐ de dùn, jiēzhe yòu jǔqǐ zìjǐ de máo.",
        vi: "Trước tiên ông ta giơ chiếc thuẫn của mình lên, tiếp đó lại giơ ngọn mâu của mình lên.",
        hl: ["举起"],
      },
      {
        zh: "请举一个例子说明这个语法。",
        py: "Qǐng jǔ yí ge lìzi shuōmíng zhège yǔfǎ.",
        vi: "Xin hãy nêu một ví dụ để giải thích điểm ngữ pháp này.",
        hl: ["举一个例子"],
        added: true,
      },
    ],
  },
  {
    id: 30,
    zh: "坚固",
    py: "jiāngù",
    pos: ["形"],
    hanViet: "KIÊN CỐ",
    vi: "kiên cố, vững chắc, bền chắc",
    en: "strong; solid; firm",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "特别坚固", py: "tèbié jiāngù", vi: "đặc biệt kiên cố" },
          {
            zh: "坚固的城墙 / 房子",
            py: "jiāngù de chéngqiáng / fángzi",
            vi: "bức tường thành / ngôi nhà kiên cố",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "我的盾特别坚固，不管用什么锋利的矛去刺，都刺不透。",
        py: "Wǒ de dùn tèbié jiāngù, bùguǎn yòng shénme fēnglì de máo qù cì, dōu cì bu tòu.",
        vi: "Thuẫn của tôi đặc biệt kiên cố, bất kể dùng ngọn mâu sắc bén thế nào đâm vào, cũng đều không đâm thủng được.",
        hl: ["坚固"],
      },
      {
        zh: "这座桥修得很坚固，能用上百年。",
        py: "Zhè zuò qiáo xiū de hěn jiāngù, néng yòng shàng bǎi nián.",
        vi: "Cây cầu này xây rất vững chắc, có thể dùng hàng trăm năm.",
        hl: ["坚固"],
        added: true,
      },
    ],
    compare: [
      {
        title: "坚固 vs 结实",
        points: [
          {
            zh: "坚固",
            py: "jiāngù",
            desc: "Dùng cho công trình, thành lũy, binh khí (盾, 城墙, 大桥), thiên văn viết.",
          },
          {
            zh: "结实",
            py: "jiēshi",
            desc: "Dùng cho đồ dùng hằng ngày (giày, bàn ghế) hoặc cơ thể con người (chắc khỏe).",
            eg: [
              {
                zh: "身体很结实",
                py: "shēntǐ hěn jiēshi",
                vi: "cơ thể rất rắn chắc",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 31,
    zh: "锋利",
    py: "fēnglì",
    pos: ["形"],
    hanViet: "PHONG LỢI",
    vi: "sắc bén, sắc nhọn",
    en: "sharp",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "锋利的矛 / 刀",
            py: "fēnglì de máo / dāo",
            vi: "ngọn mâu / con dao sắc bén",
          },
          { zh: "锋利无比", py: "fēnglì wúbǐ", vi: "sắc bén vô song" },
        ],
      },
    ],
    examples: [
      {
        zh: "这把刀非常锋利，切东西的时候要小心。",
        py: "Zhè bǎ dāo fēicháng fēnglì, qiē dōngxi de shíhou yào xiǎoxīn.",
        vi: "Con dao này vô cùng sắc bén, lúc thái đồ phải cẩn thận.",
        hl: ["锋利"],
        added: true,
      },
    ],
  },
  {
    id: 32,
    zh: "刺",
    py: "cì",
    pos: ["动"],
    hanViet: "THÍCH",
    vi: "đâm, chọc, thọc",
    en: "to stab; to prick",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "刺得透 / 刺不透",
            py: "cì de tòu / cì bu tòu",
            vi: "đâm thủng được / không đâm thủng",
          },
          { zh: "刺伤", py: "cìshāng", vi: "đâm bị thương" },
          { zh: "刺耳", py: "cì'ěr", vi: "chói tai" },
        ],
      },
    ],
    examples: [
      {
        zh: "用你的矛去刺你的盾，结果会怎么样呢？",
        py: "Yòng nǐ de máo qù cì nǐ de dùn, jiéguǒ huì zěnmeyàng ne?",
        vi: "Dùng mâu của ông đâm vào thuẫn của ông, kết quả sẽ thế nào?",
        hl: ["刺"],
      },
    ],
  },
  {
    id: 33,
    zh: "透",
    py: "tòu",
    pos: ["动"],
    hanViet: "THẤU",
    vi: "xuyên qua, thấu qua, thấm qua",
    en: "to penetrate",
    usage: [
      {
        label: "Làm bổ ngữ kết quả / khả năng",
        items: [
          {
            zh: "刺得透 / 刺不透",
            py: "cì de tòu / cì bu tòu",
            vi: "đâm xuyên qua được / không xuyên qua được",
          },
          { zh: "湿透了", py: "shītòu le", vi: "ướt sũng", tag: "cNg" },
          {
            zh: "看透（了）",
            py: "kàntòu (le)",
            vi: "nhìn thấu (rồi)",
            tag: "cNg",
          },
          { zh: "透明", py: "tòumíng", vi: "trong suốt" },
        ],
      },
    ],
    examples: [
      {
        zh: "外面下着大雨，他的衣服全湿透了。",
        py: "Wàimiàn xiàzhe dàyǔ, tā de yīfu quán shītòu le.",
        vi: "Bên ngoài đang mưa to, quần áo của anh ấy ướt sũng hết cả.",
        hl: ["湿透了"],
        added: true,
      },
      {
        zh: "阳光透过窗户照了进来。",
        py: "Yángguāng tòuguò chuānghu zhàole jìnlái.",
        vi: "Ánh nắng xuyên qua cửa sổ chiếu vào trong.",
        hl: ["透过"],
        tag: "cNg",
      },
    ],
  },
  {
    id: 34,
    zh: "喊",
    py: "hǎn",
    pos: ["动"],
    hanViet: "HÁM",
    vi: "hét, kêu to, gọi to",
    en: "to shout; to cry out",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          { zh: "大声喊", py: "dàshēng hǎn", vi: "hét lớn", tag: "cNg" },
          {
            zh: "高声呼喊",
            py: "gāoshēng hūhǎn",
            vi: "hô to, kêu gọi lớn tiếng",
            tag: "cNg",
          },
          { zh: "喊叫", py: "hǎnjiào", vi: "la hét" },
          { zh: "喊名字", py: "hǎn míngzi", vi: "gọi tên" },
        ],
      },
    ],
    examples: [
      {
        zh: "接着，他又大声喊：“快来瞧，快来看，不锋利不要钱！”",
        py: "Jiēzhe, tā yòu dàshēng hǎn: “Kuài lái qiáo, kuài lái kàn, bù fēnglì bú yào qián!”",
        vi: "Tiếp đó, ông ta lại hét lớn: “Mau lại nhìn, mau lại xem, không sắc bén không lấy tiền!”",
        hl: ["大声喊"],
      },
      {
        zh: "他在楼下喊你的名字呢。",
        py: "Tā zài lóuxià hǎn nǐ de míngzi ne.",
        vi: "Anh ấy đang gọi tên bạn ở dưới lầu kìa.",
        hl: ["喊"],
        added: true,
      },
    ],
  },
  {
    id: 35,
    zh: "无比",
    py: "wúbǐ",
    pos: ["动"],
    hanViet: "VÔ TỈ",
    vi: "vô cùng, khôn sánh, không gì sánh bằng",
    en: "to be incomparable",
    usage: [
      {
        label: "Tính từ + 无比",
        items: [
          { zh: "锋利无比", py: "fēnglì wúbǐ", vi: "sắc bén vô song" },
          { zh: "高兴无比", py: "gāoxìng wúbǐ", vi: "vui sướng khôn xiết" },
          { zh: "幸福无比", py: "xìngfú wúbǐ", vi: "hạnh phúc vô cùng" },
          {
            zh: "无比兴奋",
            py: "wúbǐ xīngfèn",
            vi: "vô cùng phấn khích / hào hứng",
            tag: "cNg",
          },
          {
            zh: "无比难过",
            py: "wúbǐ nánguò",
            vi: "vô cùng đau buồn",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "你们再看看我的矛，它锋利无比。",
        py: "Nǐmen zài kànkan wǒ de máo, tā fēnglì wúbǐ.",
        vi: "Các vị xem tiếp ngọn mâu của tôi đi, nó sắc bén vô cùng.",
        hl: ["锋利无比"],
      },
      {
        zh: "听到这个好消息，她心里激动无比。",
        py: "Tīngdào zhège hǎo xiāoxi, tā xīnlǐ jīdòng wúbǐ.",
        vi: "Nghe được tin vui này, trong lòng cô ấy xúc động khôn xiết.",
        hl: ["激动无比"],
        added: true,
      },
      {
        zh: "我为我的祖国感到无比地骄傲和自豪。",
        py: "Wǒ wèi wǒ de zǔguó gǎndào wúbǐ de jiāo'ào hé zìháo.",
        vi: "Tôi cảm thấy vô cùng kiêu hãnh và tự hào về Tổ quốc của mình.",
        hl: ["无比"],
        tag: "cNg",
      },
    ],
    compare: [
      {
        title: "无比 vs 十分 vs 非常 vs 特别",
        tag: "cNg",
        points: [
          {
            zh: "无比",
            py: "wúbǐ",
            desc: "Vô cùng, không gì sánh bằng; thường mang sắc thái trang trọng/cảm xúc mạnh (无比兴奋, 锋利无比).",
            tag: "cNg",
          },
          {
            zh: "十分",
            py: "shífēn",
            desc: "Hết sức, mười phần; hơi thiên văn viết, đặt trước tính từ hoặc động từ tâm lý.",
            tag: "cNg",
          },
          {
            zh: "非常",
            py: "fēicháng",
            desc: "Rất, vô cùng; dùng phổ biến cả khẩu ngữ lẫn văn viết.",
            tag: "cNg",
          },
          {
            zh: "特别",
            py: "tèbié",
            desc: "Đặc biệt, rất; thường nhấn mạnh tính nổi bật hơn hẳn bình thường.",
            tag: "cNg",
          },
        ],
      },
    ],
  },
  {
    id: 36,
    zh: "不管",
    py: "bùguǎn",
    pos: ["连"],
    hanViet: "BẤT QUẢN",
    vi: "bất kể, cho dù, mặc kệ",
    en: "no matter (what, how, etc.); regardless of",
    usage: [
      {
        label: "Cấu trúc đi kèm",
        items: [
          {
            zh: "不管 + 什么/多么/怎么…，都/也…",
            py: "bùguǎn + shénme/duōme/zěnme…, dōu/yě…",
            vi: "bất kể cái gì/thế nào…, đều/cũng…",
          },
          {
            zh: "不管……还是……，都……",
            py: "bùguǎn… háishi…, dōu…",
            vi: "bất kể… hay là…, đều…",
          },
        ],
      },
      {
        label: "Cụm từ cố định & khẩu ngữ",
        tag: "cNg",
        items: [
          {
            zh: "不管怎么样",
            py: "bùguǎn zěnmeyàng",
            vi: "bất kể thế nào / dù sao đi nữa",
            tag: "cNg",
          },
          {
            zh: "不管不顾",
            py: "bùguǎn bùgù",
            vi: "bất chấp, không màng gì cả",
            tag: "cNg",
          },
          {
            zh: "不管了",
            py: "bù guǎn le",
            vi: "mặc kệ đi / không quản nữa",
            tag: "cNg",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "不管多么坚固的盾，它都刺得透。",
        py: "Bùguǎn duōme jiāngù de dùn, tā dōu cì de tòu.",
        vi: "Bất kể chiếc thuẫn kiên cố đến đâu, nó cũng đều đâm thủng được.",
        hl: ["不管", "都"],
      },
      {
        zh: "不管天气怎么样，我每天都坚持跑步。",
        py: "Bùguǎn tiānqì zěnmeyàng, wǒ měi tiān dōu jiānchí pǎobù.",
        vi: "Bất kể thời tiết thế nào, ngày nào tôi cũng kiên trì chạy bộ.",
        hl: ["不管", "都"],
        added: true,
      },
      {
        zh: "我的盾特别坚固，不管用什么锋利的矛去刺，都刺不透。",
        py: "Wǒ de dùn tèbié jiāngù, bùguǎn yòng shénme fēnglì de máo qù cì, dōu cìbutòu.",
        vi: "Cái khiên của tôi đặc biệt kiên cố, dù dùng ngọn giáo sắc bén cỡ nào để đâm cũng không đâm thủng được.",
        hl: ["不管", "都"],
        tag: "cNg",
      },
      {
        zh: "不管遇到什么情况，她都能坚持上课。",
        py: "Bùguǎn yùdào shénme qíngkuàng, tā dōu néng jiānchí shàngkè.",
        vi: "Bất kể gặp tình huống gì, cô ấy đều có thể kiên trì lên lớp.",
        hl: ["不管", "都"],
        tag: "cNg",
      },
      {
        zh: "不管刮风还是下雨，她从来没有迟到过。",
        py: "Bùguǎn guāfēng háishi xiàyǔ, tā cónglái méiyǒu chídào guo.",
        vi: "Dù trời gió hay mưa, cô ấy chưa bao giờ đi muộn.",
        hl: ["不管", "还是"],
        tag: "cNg",
      },
    ],
    compare: [
      {
        title: "不管 vs 虽然",
        points: [
          {
            zh: "不管",
            py: "bùguǎn",
            desc: "Vế trước nêu điều kiện bất kỳ (có đại từ nghi vấn 什么, 怎么, 多么 hoặc 还是), vế sau dùng 都 / 也.",
          },
          {
            zh: "虽然",
            py: "suīrán",
            desc: "Vế trước nêu sự thật đã xác định (“tuy là…”), vế sau dùng 但是 / 可是.",
          },
        ],
      },
      {
        title: "不管 vs 尽管 vs 不论 vs 无论 vs 即使",
        tag: "cNg",
        points: [
          {
            zh: "不管 / 不论 / 无论",
            py: "bùguǎn / búlùn / wúlùn",
            desc: "Đều nêu điều kiện bất kỳ (dùng kèm 都/也). 不管 thiên khẩu ngữ; 无论 / 不论 trang trọng hơn.",
            tag: "cNg",
          },
          {
            zh: "尽管",
            py: "jǐnguǎn",
            desc: "Sự thật đã xảy ra (“tuy là, mặc dù”), vế sau thường dùng 还是 / 但是.",
            tag: "cNg",
          },
          {
            zh: "即使",
            py: "jíshǐ",
            desc: "Nhượng bộ giả định (“cho dù, ngay cả khi”), vế sau thường dùng 也.",
            tag: "cNg",
          },
        ],
      },
    ],
  },
  {
    id: 37,
    zh: "其中",
    py: "qízhōng",
    pos: ["名"],
    hanViet: "KỲ TRUNG",
    vi: "trong đó, trong số đó",
    en: "among; of; in",
    usage: [
      {
        label: "Kết hợp hay gặp",
        items: [
          {
            zh: "其中一个人",
            py: "qízhōng yí ge rén",
            vi: "một người trong số đó",
            tag: "cNg",
          },
          {
            zh: "其中一个",
            py: "qízhōng yí ge",
            vi: "một trong số đó",
            tag: "cNg",
          },
          {
            zh: "其中之一",
            py: "qízhōng zhī yī",
            vi: "một trong số đó (trang trọng / văn viết)",
            tag: "cNg",
          },
          { zh: "包括其中", py: "bāokuò qízhōng", vi: "bao gồm trong đó" },
          {
            zh: "乐在其中",
            py: "lè zài qízhōng",
            vi: "tìm thấy niềm vui trong đó",
          },
        ],
      },
    ],
    examples: [
      {
        zh: "其中一个人站出来问他问题。",
        py: "Qízhōng yí ge rén zhàn chūlai wèn tā wèntí.",
        vi: "Một người trong số đó bước ra hỏi ông ta một câu.",
        hl: ["其中"],
      },
      {
        zh: "班里有二十名学生，其中有一半来自越南。",
        py: "Bān lǐ yǒu èrshí míng xuésheng, qízhōng yǒu yíbàn láizì Yuènán.",
        vi: "Trong lớp có hai mươi học sinh, trong đó một nửa đến từ Việt Nam.",
        hl: ["其中"],
        added: true,
      },
      {
        zh: "我们班一共十八个学生，其中有五个女学生。",
        py: "Wǒmen bān yígòng shíbā ge xuésheng, qízhōng yǒu wǔ ge nǚ xuésheng.",
        vi: "Lớp chúng tôi có tất cả mười tám học sinh, trong đó có năm nữ sinh.",
        hl: ["其中"],
        tag: "cNg",
      },
    ],
  },
  {
    id: 38,
    zh: "既然",
    py: "jìrán",
    pos: ["连"],
    hanViet: "KÝ NHIÊN",
    vi: "đã, một khi đã (nêu tiền đề đã xác thực)",
    en: "since; now that",
    usage: [
      {
        label: "Cấu trúc đi kèm",
        items: [
          {
            zh: "既然……，那么……",
            py: "jìrán…, nàme…",
            vi: "một khi đã…, vậy thì…",
          },
          { zh: "既然……，就……", py: "jìrán…, jiù…", vi: "đã…, thì…" },
        ],
      },
    ],
    examples: [
      {
        zh: "既然你的盾什么也刺不透，你的矛又什么都刺得透，那么用你的矛去刺你的盾，结果会怎么样呢？",
        py: "Jìrán nǐ de dùn shénme yě cì bu tòu, nǐ de máo yòu shénme dōu cì de tòu, nàme yòng nǐ de máo qù cì nǐ de dùn, jiéguǒ huì zěnmeyàng ne?",
        vi: "Một khi thuẫn của ông thứ gì cũng không đâm thủng, còn mâu của ông thứ gì cũng đâm thủng được, vậy thì dùng mâu đâm thuẫn kết quả sẽ thế nào?",
        hl: ["既然", "那么"],
      },
      {
        zh: "你既然决定了，就好好坚持下去吧。",
        py: "Nǐ jìrán juédìng le, jiù hǎohǎo jiānchí xiàqù ba.",
        vi: "Bạn đã quyết định rồi thì hãy cố gắng kiên trì đi nhé.",
        hl: ["既然", "就"],
        added: true,
      },
      {
        zh: "既然你的盾坚固得什么也刺不透，你的矛又锋利得什么都刺得透，那么，用你的矛去刺你的盾，结果会怎么样呢？",
        py: "Jìrán nǐ de dùn jiāngù de shénme yě cìbutòu, nǐ de máo yòu fēnglì de shénme dōu cìdetòu, nàme, yòng nǐ de máo qù cì nǐ de dùn, jiéguǒ huì zěnmeyàng ne?",
        vi: "Đã nói cái khiên của anh kiên cố đến mức cái gì cũng không đâm thủng được, còn cái giáo của anh lại sắc bén đến mức cái gì cũng đâm thủng được, vậy thì dùng cái giáo của anh đâm cái khiên của anh, kết quả sẽ thế nào?",
        hl: ["既然", "那么"],
        tag: "cNg",
      },
      {
        zh: "我既然要学汉语，就一定坚持学下去。",
        py: "Wǒ jìrán yào xué Hànyǔ, jiù yídìng jiānchí xué xiàqù.",
        vi: "Tôi đã muốn học tiếng Trung rồi thì nhất định sẽ kiên trì học tiếp.",
        hl: ["既然", "就"],
        tag: "cNg",
      },
    ],
    compare: [
      {
        title: "既然 vs 因为",
        points: [
          {
            zh: "既然",
            py: "jìrán",
            desc: "Tiền đề là sự việc HAI BÊN ĐỀU ĐÃ BIẾT / ĐÃ NÓI RA, vế sau suy luận lời khuyên hoặc kết luận (thường dùng với 就, 那么).",
          },
          {
            zh: "因为",
            py: "yīnwèi",
            desc: "Giải thích nguyên nhân khách quan mà người nghe có thể chưa biết (thường dùng với 所以).",
          },
        ],
      },
    ],
  },
];

export const PROPER: Entry[] = [
  {
    id: "P1",
    zh: "南郭先生",
    py: "Nánguō xiānsheng",
    pos: ["专名"],
    hanViet: "NAM QUÁCH TIÊN SINH",
    vi: "ông Nam Quách (nhân vật trong điển tích Lạm vu sung số)",
    en: "Mr. Nanguo",
    examples: [
      {
        zh: "南郭先生抱着一个竽来见国王，吹牛说自己也会吹竽。",
        py: "Nánguō xiānsheng bàozhe yí ge yú lái jiàn guówáng, chuīniú shuō zìjǐ yě huì chuī yú.",
        vi: "Nam Quách tiên sinh ôm một cây sáo vu đến gặp quốc vương, khoác lác nói mình cũng biết thổi.",
        hl: ["南郭先生"],
      },
    ],
  },
];

export const SECTIONS: Section[] = [
  {
    title: "生词",
    subtitle: "38 từ đánh số + 4 từ tách (42 mục trong file PDF)",
    entries: MAIN,
    jumpLinks: true,
  },
  {
    title: "专名 Zhuānmíng · Tên riêng",
    subtitle: "1 tên riêng trong sách",
    entries: PROPER,
  },
];
