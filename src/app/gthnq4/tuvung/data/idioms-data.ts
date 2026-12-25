// Mỗi `example` có thể gồm nhiều ví dụ. Mỗi ví dụ gồm 3 dòng: chữ Hán / pinyin / tiếng Việt.
// Các ví dụ cách nhau bằng một dòng trống ("\n\n"). Khi hiển thị nhớ dùng whitespace-pre-line.
export const idiomsList = [
  // --- TỪ FILE PPT GỐC ---
  {
    id: "ba-ngay-danh-ca",
    title: "三天打鱼，两天晒网",
    pinyin: "Sān tiān dǎ yú, liǎng tiān shài wǎng",
    meaning:
      "Nghĩa đen: 3 ngày đi đánh cá, 2 ngày lại nghỉ phơi lưới. <br />↳ Làm việc không kiên trì, bữa đực bữa cái.",
    image: "/images/idioms/buaducbuacai.jpg",
    example: "",
  },
  {
    id: "do-khoc-do-cuoi",
    title: "哭笑不得",
    pinyin: "Kū xiào bù dé",
    meaning: "Dở khóc dở cười .",
    image: "/images/idioms/dokhocdocuoi.webp",
    example:
      "他帮了倒忙，弄得我哭笑不得。\nTā bāng le dào máng, nòng de wǒ kūxiào bùdé.\nAnh ấy giúp càng thêm rối, làm tôi dở khóc dở cười. (giúp lợn lành thành lợn què)",
  },
  {
    id: "diu-san-la-si",
    title: "丢三落四",
    pinyin: "Diū sān là sì",
    meaning: "Hay quên, hậu đậu, nhớ trước quên sau.",
    image: "/images/idioms/diu-san-la-si.jpeg",
    example:
      "他经常**丢三落四**，上课总是忘带书。\nTā jīngcháng **diū sān là sì**, shàngkè zǒng shì wàng dài shū.\nAnh ấy hay quên lắm, đi học lúc nào cũng quên mang sách.\n\n" +
      "他总是**丢三落四**的，经常忘记带钥匙。\nTā zǒng shì **diū sān là sì** de, jīngcháng wàngjì dài yàoshi.\nAnh ấy lúc nào cũng hậu đậu, hay quên mang chìa khóa.\n\n" +
      "她太忙了，所以经常**丢三落四**。\nTā tài máng le, suǒyǐ jīngcháng **diū sān là sì**.\nCô ấy bận quá nên thường xuyên nhớ trước quên sau.",
  },
  {
    id: "luo-tang-ji",
    title: "落汤鸡",
    pinyin: "Luò tāng jī",
    meaning:
      "Nghĩa đen: Con gà rơi vào nồi canh. <br /> Nghĩa: Người ướt sũng như chuột lột.",
    image: "/images/idioms/luotangji.jpeg",
    example:
      "我淋成落汤鸡了！\nWǒ lín chéng luò tāng jī le!\nTôi bị ướt như chuột lột rồi!\n\n" +
      "他没带伞，回来的时候浑身湿透了，像只落汤鸡。\nTā méi dài sǎn, huílái de shíhou húnshēn shītòu le, xiàng zhī luò tāng jī.\nAnh ấy không mang ô, lúc trở về thì cả người ướt sũng, trông chẳng khác nào chuột lột.\n\n" +
      "外面雨太大了，我淋成了落汤鸡。\nWàimiàn yǔ tài dà le, wǒ lín chéng le luò tāng jī.\nBên ngoài mưa lớn quá, tôi bị ướt sũng hết cả người.\n\n" +
      "他没带伞，被**淋得像落汤鸡**似的。\nTā méi dài sǎn, bèi **lín de xiàng luò tāng jī** shì de.\nAnh ấy không mang ô, bị mưa làm ướt sũng như chuột lột.",
  },
  {
    id: "tie-thep",
    title: "贴",
    pinyin: "Tiē",
    meaning:
      "(v) ［ THIẾP ］ Dán; thếp. <br />朱红贴金 /zhū hóng tiē jīn/ Sơn son thếp vàng.",
    image: "/images/idioms/tie.webp",
    example: "",
  },
  {
    id: "tieu-tam-gian-tu",
    title: "挑三拣四",
    pinyin: "Tiāo sān jiǎn sì",
    meaning:
      "Kén cá chọn canh, chọn đi chọn lại, kén chọn.<br />" +
      `<span class="ztai__zh  text-2xl">挑</span> (tiāo): nhặt; lựa, chọn… theo ý chủ quan.<br />` +
      `<span class="ztai__zh  text-2xl">选</span> (xuǎn): chọn lựa có mục đích, tiêu chuẩn rõ ràng…<br />` +
      `<span class="ztai__zh  text-2xl">捡</span> (jiǎn): nhặt lấy (tiện tay nhặt lên, nhặt không cần lựa chọn).<br />` +
      `~ 挑肥拣瘦 · Tiāo féi jiǎn shòu · nghĩa đen: chọn thịt béo, lựa thịt nạc`,
    example:
      "他在市场上**挑水果**。\nTā zài shìchǎng shang **tiāo shuǐguǒ**.\nAnh ấy **chọn hoa quả** ở chợ.\n\n" +
      "夏天大家都喜欢**挑西瓜**。\nXiàtiān dàjiā dōu xǐhuan **tiāo xīguā**.\nMùa hè mọi người đều thích **chọn dưa hấu**.\n\n" +
      "她花了很长时间**挑衣服**。\nTā huā le hěn cháng shíjiān **tiāo yīfu**.\nCô ấy mất rất nhiều thời gian để **chọn quần áo**.",
  },
  {
    id: "cac-loai-khac-nhau",
    title: "各种各样",
    pinyin: "Gè zhǒng gè yàng",
    meaning:
      "Đủ mọi loại, nhiều kiểu khác nhau (tập trung vào chủng loại nói chung, sắc thái trung tính).",
    image: "/images/idioms/ge-zhong-ge-yang.webp",
    example:
      "DIY商店里有**各种各样**的工具。\nDIY shāngdiàn lǐ yǒu **gèzhǒng gèyàng** de gōngjù.\nTrong cửa hàng DIY có đủ các loại dụng cụ/đồ nghề.",
  },
  {
    id: "nam-mau-sac",
    title: "五颜六色",
    pinyin: "Wǔ yán liù sè",
    meaning:
      "Đủ mọi màu sắc, sặc sỡ, rực rỡ, muôn màu muôn vẻ (tập trung vào màu sắc thị giác).",
    image: "/images/idioms/wu-yan-liu-se.jpeg",
    example: "",
  },
  {
    id: "mot-cent-mot-hang",
    title: "一分钱一分货",
    pinyin: "Yī fēn qián yī fēn huò",
    meaning: "一分钱一分货  ．Tiền nào của nấy.",
    image: "/images/idioms/yi-fen-qian-yi-fen-huo.webp",
    example: "",
  },

  // --- DANH SÁCH BỔ SUNG ---

  {
    id: "nhat-lam-chung-son-tieu",
    title: "一览众山小",
    pinyin: "Yī lǎn zhòng shān xiǎo",
    meaning: "Muôn dặm nước non thu cả vào trong tầm mắt. Trích từ thơ Đỗ Phủ.",
    example: "",
  },
  {
    id: "nam-vien-bac-triet",
    title: "南辕北辙",
    pinyin: "Nán yuán běi zhé",
    meaning:
      "Muốn đi về hướng Nam nhưng lại cho xe đi về hướng Bắc. <br />Nghĩ một đằng, làm một nẻo / Trống đánh xuôi, kèn thổi ngược.",
    example: "",
    image: "/images/idioms/noimotdang-lammotneo.jpg",
  },
  {
    id: "than-cuong-luc-trang",
    title: "身强力壮",
    pinyin: "Shēn qiáng lì zhuàng",
    meaning:
      "THÂN CƯỜNG LỰC TRÁNG<br /> Sức dài vai rộng<br />Thân thể khỏe mạnh, sức lực dồi dào.",
    example: "",
  },
  {
    id: "kien-tri-dao-cung",
    title: "坚持到底",
    pinyin: "Jiān chí dào dǐ",
    meaning: "Kiên trì đến cùng.",
    image: "/images/idioms/jianchidaodi.jpeg",
    example: "",
  },
  {
    id: "tue-han-tam-huu",
    title: "岁寒三友",
    pinyin: "Suì hán sān yǒu",
    meaning:
      "Ba người bạn của mùa đông giá rét (Tùng, Trúc, Mai). <br />Chỉ tình bạn bền vững.",
    image: "/images/idioms/tungtrucmai.jpeg",
    example: "",
  },
  {
    id: "hoa-xa-them-chan",
    title: "画蛇添足",
    pinyin: "Huà shé tiān zú",
    meaning:
      "Vẽ rắn thêm chân. <br />Ý nói làm việc thừa thãi, không cần thiết, phản tác dụng.",
    image: "/images/idioms/veranthemchan.jpeg",
    example: "",
  },
  {
    id: "thien-duong-to-hang",
    title: "上有天堂，下有苏杭",
    pinyin: "Shàng yǒu tiān táng, xià yǒu Sū Háng",
    meaning: "Trên có thiên đường, dưới có Tô Hàng (Tô Châu, Hàng Châu). ",
    image: "/images/idioms/tohang.jpg",
    example: "",
  },
  {
    id: "quoc-lam-son-thuy",
    title: "桂林山水甲天下",
    pinyin: "Guì lín shān shuǐ jiǎ tiān xià",
    meaning: "Phong cảnh núi sông Quế Lâm đẹp nhất thiên hạ.",
    image: "/images/idioms/quelam.jpg",
    example: "",
  },
  {
    id: "de-nguoi-mot-bac",
    title: "低人一等",
    pinyin: "Dī rén yī děng",
    meaning: "Thấp kém hơn người khác một bậc.",
    example: "",
  },
  {
    id: "mot-truong-khong",
    title: "一场空",
    pinyin: "Yī chǎng kōng",
    meaning: "công cốc; công dã tràng.",
    example: "",
  },
  {
    id: "mot-doan-not",
    title: "一团糟",
    pinyin: "Yī tuán zāo",
    meaning: "Một mớ hỗn độn, rối tung rối mù.",
    example: "",
  },
  {
    id: "er-bai-wu",
    title: "二百五",
    pinyin: "Èr bǎi wǔ",
    meaning: "người ngốc nghếch",
    example: "",
  },
  {
    id: "er-liu-zi",
    title: "二流子",
    pinyin: "Èr liú zi",
    meaning:
      "Kẻ lông bông lêu lổng, vô công rỗi nghề; dân anh chị / du côn (cách nói suồng sã, mang ý chê bai).",
    example: "",
  },
  {
    id: "tram-hang-tram-nghe",
    title: "百行百业",
    pinyin: "Bǎi háng bǎi yè",
    meaning: "Trăm ngành trăm nghề (mọi ngành nghề trong xã hội).",
    example: "",
  },
  {
    id: "tram-hang-tram-nghe-hung-vuong",
    title: "百行百业兴旺",
    pinyin: "Bǎi háng bǎi yè xīng wàng",
    meaning: "Trăm ngành trăm nghề đều hưng thịnh, phát triển.",
    example: "",
  },
  {
    id: "tinh-cam-co-tra-nhu-ruou",
    title: "感情有，茶当酒",
    pinyin: "Gǎn qíng yǒu, chá dāng jiǔ",
    meaning:
      "Có tình cảm thì trà cũng như rượu (tình cảm quan trọng hơn vật chất). <br /> Lấy trà thay rượu",
    example: "",
  },
  {
    id: "cuoi-mot-cai-muoi-nam-tre",
    title: "笑一笑，十年少",
    pinyin: "Xiào yī xiào, shí nián shào",
    meaning: "Cười một cái, trẻ ra mười năm.",
    example: "",
  },
  {
    id: "luc-luc-dai-thuan",
    title: "六六大顺",
    pinyin: "Liù liù dà shùn",
    meaning:
      "LỤC LỤC ĐẠI THUẬN (Lời chúc mọi việc thuận lợi, suôn sẻ).  <br /> 六 (liù) gần âm 流 (liú - trôi chảy); 大顺 là rất thuận lợi",
    image: "/images/idioms/luclucdaithuan.jpg",
    example: "",
  },
  {
    id: "kao_pengyou",
    title: "在家靠父母,出门靠朋友",
    pinyin: "zài jiā kào fùmǔ, chū mén kào péngyou",
    meaning:
      "在家靠父母,出门靠朋友 <br />Ở nhà nhờ cha mẹ, ra ngoài nhờ bạn bè.",
    example: "",
  },
];
