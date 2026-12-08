/* Từ đồng nghĩa / gần nghĩa (Đơn nguyên 2 + 3).
   - U(...) = từ trong danh sách của bạn; A(...) = từ mình thêm hoặc điền vào chỗ bạn để trống.
   - Mỗi nhóm = các từ đồng nghĩa hoặc gần nghĩa với nhau; `note` giải thích sắc thái khác nhau.
   Muốn thêm nhóm mới: thêm một { terms: [...], note?: "..." } vào đúng danh sách. */

export type Term = {
  zh: string;
  py: string;
  hv: string;
  vi: string;
  mine?: boolean;
};
export type Group = { terms: Term[]; note?: string };

const U = (zh: string, py: string, hv: string, vi: string): Term => ({
  zh,
  py,
  hv,
  vi,
});
const A = (zh: string, py: string, hv: string, vi: string): Term => ({
  zh,
  py,
  hv,
  vi,
  mine: true,
});

/* ===== Danh sách của bạn (mình điền thêm chỗ bạn để trống) ===== */
export const LIST_USER: Group[] = [
  {
    terms: [
      U("幼儿", "yòu'ér", "ấu nhi", "trẻ nhỏ (tuổi mẫu giáo)"),
      U("孩子", "háizi", "hài tử", "con; trẻ con"),
      A("小孩", "xiǎohái", "tiểu hài", "trẻ con"),
    ],
    note: "幼儿 trang trọng, chỉ trẻ còn nhỏ; 孩子 dùng rộng, còn có nghĩa “con cái”.",
  },
  {
    terms: [
      U(
        "整理房间",
        "zhěnglǐ fángjiān",
        "chỉnh lý phòng gian",
        "dọn dẹp, sắp xếp phòng",
      ),
      U("打扫房间", "dǎsǎo fángjiān", "đả tảo phòng gian", "quét dọn phòng"),
      U("收拾房间", "shōushi fángjiān", "thu thập phòng gian", "dọn dẹp phòng"),
    ],
    note: "整理 = sắp xếp cho gọn gàng; 打扫 = quét dọn bụi bẩn; 收拾 = thu dọn tổng thể.",
  },
  {
    terms: [
      U("一大早", "yí dàzǎo", "nhất đại tảo", "sáng sớm tinh mơ"),
      U("很早", "hěn zǎo", "ngận tảo", "rất sớm"),
      A("清早", "qīngzǎo", "thanh tảo", "sáng sớm"),
    ],
  },
  {
    terms: [
      U("岳父", "yuèfù", "nhạc phụ", "bố vợ"),
      A("丈人", "zhàngren", "trượng nhân", "bố vợ (khẩu ngữ)"),
      A("老丈人", "lǎozhàngren", "lão trượng nhân", "bố vợ (thân mật)"),
    ],
    note: "Danh sách của bạn ghi 岳父 – 老外, nhưng 老外 nghĩa là “người nước ngoài” nên không đồng nghĩa với 岳父. Mình thay bằng 丈人 / 老丈人; 老外 được xếp thành nhóm riêng ngay bên dưới.",
  },
  {
    terms: [
      U("老外", "lǎowài", "lão ngoại", "người nước ngoài (khẩu ngữ)"),
      A("外国人", "wàiguórén", "ngoại quốc nhân", "người nước ngoài"),
    ],
  },
  {
    terms: [
      U("丈夫", "zhàngfu", "trượng phu", "chồng"),
      U("老公", "lǎogōng", "lão công", "chồng (thân mật)"),
      A("爱人", "àiren", "ái nhân", "chồng hoặc vợ (cách gọi ở đại lục)"),
    ],
    note: "丈夫 trung tính, dùng được ở mọi hoàn cảnh; 老公 thân mật, dùng trong khẩu ngữ.",
  },
  {
    terms: [
      U("媳妇", "xífù", "tức phụ", "vợ (khẩu ngữ); cũng có nghĩa con dâu"),
      U("妻子", "qīzi", "thê tử", "vợ"),
      A("老婆", "lǎopo", "lão bà", "vợ (thân mật, khẩu ngữ)"),
      A("太太", "tàitai", "thái thái", "vợ, bà nhà (cách gọi lịch sự)"),
    ],
    note: "妻子 trung tính, dùng ở mọi hoàn cảnh; 媳妇 và 老婆 là khẩu ngữ (媳妇 còn có nghĩa “con dâu”); 太太 lịch sự, hay dùng khi nói về vợ người khác hoặc 我太太.",
  },
  {
    terms: [
      U("团圆饭", "tuányuánfàn", "đoàn viên phạn", "bữa cơm đoàn viên"),
      U("年夜饭", "niányèfàn", "niên dạ phạn", "bữa cơm tất niên"),
    ],
  },
  {
    terms: [
      U("大年三十", "dànián sānshí", "đại niên tam thập", "ngày 30 Tết"),
      U("除夕", "chúxī", "trừ tịch", "đêm giao thừa"),
      A("大年夜", "dàniányè", "đại niên dạ", "đêm giao thừa"),
    ],
  },
  {
    terms: [
      U("家务", "jiāwù", "gia vụ", "việc nhà"),
      U(
        "家里的活儿",
        "jiālǐ de huór",
        "gia lý đích hoạt nhi",
        "việc trong nhà",
      ),
      A("家务事", "jiāwùshì", "gia vụ sự", "việc nhà"),
    ],
  },
  {
    terms: [
      U("称呼", "chēnghu", "xưng hô", "xưng hô, cách gọi"),
      U("叫", "jiào", "khiếu", "gọi"),
    ],
  },
  {
    terms: [
      U(
        "活儿",
        "huór",
        "hoạt nhi",
        "việc, công việc (thiên về lao động chân tay)",
      ),
      U("工作", "gōngzuò", "công tác", "công việc"),
      U("事", "shì", "sự", "việc"),
    ],
  },
  {
    terms: [
      U("老家", "lǎojiā", "lão gia", "quê nhà, quê gốc"),
      U("故乡", "gùxiāng", "cố hương", "quê hương"),
      U("家乡", "jiāxiāng", "gia hương", "quê nhà"),
    ],
  },
  {
    terms: [
      U("拜访", "bàifǎng", "bái phỏng", "đến thăm (lịch sự, trang trọng)"),
      A("看望", "kànwàng", "khán vọng", "thăm hỏi, thăm nom"),
      A("探望", "tànwàng", "thám vọng", "đến thăm (người thân, người bệnh)"),
      A("走亲戚", "zǒu qīnqi", "tẩu thân thích", "đi thăm họ hàng"),
      A("走访", "zǒufǎng", "tẩu phỏng", "đến thăm hỏi"),
    ],
    note: "拜访 lịch sự, dùng với người không thân; 看望 / 探望 dùng với người thân, bề trên hoặc người bệnh; 走亲戚 chuyên cho họ hàng.",
  },
  {
    terms: [
      U("列", "liè", "liệt", "liệt kê"),
      A("列举", "lièjǔ", "liệt cử", "nêu ra, liệt kê"),
      A("罗列", "luóliè", "la liệt", "bày ra, liệt kê"),
    ],
  },
  {
    terms: [
      U("走动", "zǒudong", "tẩu động", "qua lại thăm hỏi"),
      A("来往", "láiwǎng", "lai vãng", "qua lại"),
      A("往来", "wǎnglái", "vãng lai", "qua lại, giao thiệp"),
    ],
  },
  {
    terms: [
      U("显示", "xiǎnshì", "hiển thị", "thể hiện, cho thấy"),
      U("表现", "biǎoxiàn", "biểu hiện", "thể hiện"),
      A("体现", "tǐxiàn", "thể hiện", "thể hiện, phản ánh"),
    ],
  },
  {
    terms: [
      U("收入", "shōurù", "thu nhập", "thu nhập"),
      U("收益", "shōuyì", "thu ích", "lợi nhuận, khoản thu lợi"),
      U("进项", "jìnxiàng", "tiến hạng", "khoản thu vào"),
    ],
  },
  {
    terms: [
      U("承担", "chéngdān", "thừa đảm", "đảm nhận, gánh vác"),
      U("负责", "fùzé", "phụ trách", "chịu trách nhiệm"),
      A("担负", "dānfù", "đảm phụ", "gánh vác"),
    ],
  },
  {
    terms: [
      U("观念", "guānniàn", "quan niệm", "quan niệm"),
      U("思想", "sīxiǎng", "tư tưởng", "tư tưởng, suy nghĩ"),
      A("想法", "xiǎngfǎ", "tưởng pháp", "cách nghĩ"),
    ],
  },
  {
    terms: [
      U("带孩子", "dài háizi", "đái hài tử", "trông con, chăm con"),
      U("照顾孩子", "zhàogù háizi", "chiếu cố hài tử", "chăm sóc con"),
      A("看孩子", "kān háizi", "khán hài tử", "trông con (khẩu ngữ)"),
    ],
  },
  {
    terms: [
      U("造就", "zàojiù", "tạo tựu", "tạo nên, đào tạo ra"),
      U("培养出", "péiyǎng chū", "bồi dưỡng xuất", "nuôi dưỡng, đào tạo ra"),
    ],
  },
  {
    terms: [
      U("风气", "fēngqì", "phong khí", "phong khí, xu hướng xã hội"),
      A(
        "风尚",
        "fēngshàng",
        "phong thượng",
        "xu hướng, thời thượng (nghĩa tốt)",
      ),
      A("习气", "xíqì", "tập khí", "thói quen xấu"),
    ],
    note: "风气 trung tính; 风尚 thiên về nghĩa tốt, được ưa chuộng; 习气 thường chỉ thói xấu.",
  },
  {
    terms: [
      U("如今", "rújīn", "như kim", "hiện nay"),
      U("现在", "xiànzài", "hiện tại", "bây giờ"),
      U("目前", "mùqián", "mục tiền", "hiện nay, trước mắt"),
    ],
  },
  {
    terms: [
      U(
        "用人家庭",
        "yòngrén jiātíng",
        "dụng nhân gia đình",
        "gia đình thuê người giúp việc",
      ),
      U("雇主家庭", "gùzhǔ jiātíng", "cố chủ gia đình", "gia đình chủ thuê"),
    ],
  },
  {
    terms: [
      U("城郊", "chéngjiāo", "thành giao", "vùng ven thành phố"),
      U("郊区", "jiāoqū", "giao khu", "vùng ngoại thành"),
    ],
  },
  {
    terms: [
      U("迫切", "pòqiè", "bách thiết", "cấp thiết"),
      U("急切", "jíqiè", "cấp thiết", "gấp gáp, tha thiết"),
      U("急需", "jíxū", "cấp nhu", "cần gấp"),
    ],
  },
  {
    terms: [
      U("烦恼", "fánnǎo", "phiền não", "phiền não, điều phiền muộn"),
      U("麻烦", "máfan", "ma phiền", "phiền phức"),
      A("苦恼", "kǔnǎo", "khổ não", "khổ não, buồn phiền"),
    ],
  },
  {
    terms: [
      U("事事", "shìshì", "sự sự", "mọi việc"),
      U("每一件事", "měi yí jiàn shì", "mỗi nhất kiện sự", "từng việc một"),
    ],
  },
  {
    terms: [
      U("操心", "cāoxīn", "thao tâm", "lo liệu, bận lòng"),
      A("费心", "fèixīn", "phí tâm", "tốn công lo liệu"),
      A("担心", "dānxīn", "đảm tâm", "lo lắng"),
    ],
    note: "操心 nghiêng về lo liệu, bận tâm công việc; 担心 nghiêng về lo sợ điều xấu.",
  },
  {
    terms: [
      U("到底", "dàodǐ", "đáo để", "rốt cuộc"),
      U("最后", "zuìhòu", "tối hậu", "cuối cùng"),
      A("终究", "zhōngjiū", "chung cứu", "rốt cuộc, suy cho cùng"),
      A("终于", "zhōngyú", "chung vu", "cuối cùng (điều mong đợi đã xảy ra)"),
    ],
  },
  {
    terms: [
      U("仪式", "yíshì", "nghi thức", "nghi thức, buổi lễ"),
      U("形式", "xíngshì", "hình thức", "hình thức"),
    ],
    note: "Trong bài tập của sách, 仪式 được giải nghĩa là 形式.",
  },
  {
    terms: [
      U("一致", "yízhì", "nhất trí", "thống nhất, giống nhau"),
      U("一样", "yíyàng", "nhất dạng", "giống nhau"),
      A("相同", "xiāngtóng", "tương đồng", "giống nhau"),
    ],
  },
  {
    terms: [
      U("极力", "jílì", "cực lực", "hết sức"),
      U(
        "用尽一切力量",
        "yòngjìn yíqiè lìliang",
        "dụng tận nhất thiết lực lượng",
        "dùng hết mọi sức lực",
      ),
      A("竭力", "jiélì", "kiệt lực", "dốc hết sức"),
      A("尽力", "jìnlì", "tận lực", "cố hết sức"),
    ],
    note: "Danh sách của bạn ghi “用仅一切力量”; mình sửa thành 用尽一切力量 (dùng hết mọi sức lực).",
  },
  {
    terms: [
      U("日益", "rìyì", "nhật ích", "ngày càng"),
      U("越来越", "yuèláiyuè", "việt lai việt", "càng ngày càng"),
      U(
        "一天比一天",
        "yì tiān bǐ yì tiān",
        "nhất thiên tỉ nhất thiên",
        "ngày này hơn ngày trước",
      ),
    ],
  },
  {
    terms: [
      U("艰难", "jiānnán", "gian nan", "khó khăn, gian nan"),
      A("困难", "kùnnan", "khốn nan", "khó khăn"),
      A("艰苦", "jiānkǔ", "gian khổ", "gian khổ"),
    ],
  },
  {
    terms: [
      U("狠心", "hěnxīn", "ngận tâm", "quyết tâm cứng rắn; nhẫn tâm"),
      U("坚决", "jiānjué", "kiên quyết", "kiên quyết"),
    ],
  },
  {
    terms: [
      U("长相", "zhǎngxiàng", "trưởng tướng", "diện mạo"),
      A("相貌", "xiàngmào", "tướng mạo", "tướng mạo, diện mạo"),
      A("模样", "múyàng", "mô dạng", "dáng vẻ"),
    ],
  },
  {
    terms: [
      U("伤心", "shāngxīn", "thương tâm", "đau lòng, buồn"),
      U("难过", "nánguò", "nan quá", "buồn, khó chịu"),
      A("悲伤", "bēishāng", "bi thương", "bi thương"),
    ],
  },
  {
    terms: [
      U("散伙", "sànhuǒ", "tán hỏa", "chia tay, giải tán"),
      U("分开", "fēnkāi", "phân khai", "tách ra, chia xa"),
      A("分手", "fēnshǒu", "phân thủ", "chia tay"),
    ],
  },
  {
    terms: [
      U(
        "容不下",
        "róng bu xià",
        "dung bất hạ",
        "không dung nổi, không chịu nổi",
      ),
      A(
        "容忍不了",
        "róngrěn bù liǎo",
        "dung nhẫn bất liễu",
        "không nhẫn nại nổi",
      ),
      A("受不了", "shòu bu liǎo", "thụ bất liễu", "không chịu nổi"),
    ],
  },
  {
    terms: [
      U("张罗", "zhāngluo", "trương la", "lo liệu, sắp xếp"),
      U("准备", "zhǔnbèi", "chuẩn bị", "chuẩn bị"),
      A("筹备", "chóubèi", "trù bị", "trù bị, chuẩn bị"),
      A("操办", "cāobàn", "thao biện", "lo liệu (tiệc tùng, việc lớn)"),
    ],
  },
  {
    terms: [
      U(
        "世世代代",
        "shìshì dàidài",
        "thế thế đại đại",
        "đời đời, nhiều thế hệ",
      ),
      U(
        "一代又一代",
        "yí dài yòu yí dài",
        "nhất đại hựu nhất đại",
        "thế hệ này tiếp thế hệ khác",
      ),
    ],
  },
  {
    terms: [
      U("层面", "céngmiàn", "tằng diện", "bình diện"),
      U("方面", "fāngmiàn", "phương diện", "phương diện"),
      U("范围", "fànwéi", "phạm vi", "phạm vi"),
    ],
  },
  {
    terms: [
      U("坚定", "jiāndìng", "kiên định", "kiên định, vững vàng"),
      U("坚决", "jiānjué", "kiên quyết", "kiên quyết"),
    ],
    note: "坚定 thiên về vững vàng, không lay chuyển; 坚决 thiên về quyết tâm làm cho bằng được.",
  },
  {
    terms: [
      U("指导", "zhǐdǎo", "chỉ đạo", "hướng dẫn"),
      U("引导", "yǐndǎo", "dẫn đạo", "dẫn dắt"),
      A("教导", "jiàodǎo", "giáo đạo", "dạy bảo"),
    ],
  },
  {
    terms: [
      U("健忘", "jiànwàng", "kiện vong", "hay quên"),
      A("忘性大", "wàngxìng dà", "vong tính đại", "hay quên (khẩu ngữ)"),
      A("容易忘记", "róngyì wàngjì", "dung dị vong ký", "dễ quên"),
    ],
  },
  {
    terms: [
      U("依依不舍", "yīyī bù shě", "y y bất xả", "lưu luyến không rời"),
      U(
        "恋恋不舍",
        "liànliàn bù shě",
        "luyến luyến bất xả",
        "luyến tiếc không rời",
      ),
      U("难舍难分", "nán shě nán fēn", "nan xả nan phân", "khó rời khó chia"),
    ],
  },
  {
    terms: [
      U("计算时间", "jìsuàn shíjiān", "kế toán thời gian", "tính thời gian"),
      U("计时", "jìshí", "kế thời", "tính giờ, bấm giờ"),
    ],
  },
  {
    terms: [
      U("过日子", "guò rìzi", "quá nhật tử", "sống qua ngày, sinh sống"),
      U("过生活", "guò shēnghuó", "quá sinh hoạt", "sống, sinh sống"),
    ],
    note: "过日子 là khẩu ngữ rất thường dùng (còn hàm ý biết vun vén, tính toán chi tiêu trong nhà); 过生活 ít đứng một mình, thường dùng dạng 过……的生活, ví dụ 过幸福的生活.",
  },
];

/* ===== Bổ sung từ Đơn nguyên 2 + 3 ===== */
export const LIST_ADD: Group[] = [
  {
    terms: [
      A("团聚", "tuánjù", "đoàn tụ", "sum họp"),
      A("团圆", "tuányuán", "đoàn viên", "đoàn viên"),
    ],
  },
  {
    terms: [
      A("抱怨", "bàoyuàn", "bão oán", "oán trách, than phiền"),
      A("埋怨", "mányuàn", "mai oán", "trách móc"),
      A("不满", "bùmǎn", "bất mãn", "bất mãn"),
    ],
  },
  {
    terms: [
      A("惊叹", "jīngtàn", "kinh thán", "kinh ngạc thốt lên"),
      A("赞叹", "zàntàn", "tán thán", "khen ngợi thán phục"),
      A("吃惊", "chījīng", "cật kinh", "ngạc nhiên"),
    ],
  },
  {
    terms: [
      A("开销", "kāixiao", "khai tiêu", "chi phí, khoản chi"),
      A("花费", "huāfèi", "hoa phí", "tiêu tốn"),
      A("开支", "kāizhī", "khai chi", "chi tiêu"),
    ],
  },
  {
    terms: [
      A("支付", "zhīfù", "chi phó", "chi trả"),
      A("付款", "fùkuǎn", "phó khoản", "trả tiền"),
      A("付", "fù", "phó", "trả"),
    ],
  },
  {
    terms: [
      A("骄傲", "jiāo'ào", "kiêu ngạo", "tự hào (trong bài); kiêu ngạo"),
      A("自豪", "zìháo", "tự hào", "tự hào"),
    ],
  },
  {
    terms: [
      A("继承", "jìchéng", "kế thừa", "thừa hưởng"),
      A("遗传", "yíchuán", "di truyền", "di truyền (thừa hưởng từ cha mẹ)"),
    ],
  },
  {
    terms: [
      A("白皙", "báixī", "bạch tích", "trắng trẻo"),
      A("白净", "báijing", "bạch tịnh", "trắng trẻo, sạch sẽ"),
    ],
  },
  {
    terms: [
      A("表情", "biǎoqíng", "biểu tình", "nét mặt, biểu cảm"),
      A("神情", "shénqíng", "thần tình", "vẻ mặt"),
      A("神态", "shéntài", "thần thái", "thần thái, dáng vẻ"),
    ],
  },
  {
    terms: [
      A("唠叨", "láodao", "lao thao", "cằn nhằn"),
      A("啰唆", "luōsuo", "la toa", "dài dòng, lải nhải"),
      A("絮叨", "xùdao", "nhự thao", "lải nhải"),
    ],
  },
  {
    terms: [
      A(
        "杂乱无章",
        "záluàn wú zhāng",
        "tạp loạn vô chương",
        "bừa bộn, thiếu trật tự",
      ),
      A("乱七八糟", "luànqībāzāo", "loạn thất bát tao", "lộn xộn, bừa bãi"),
    ],
  },
  {
    terms: [
      A("免得", "miǎnde", "miễn đắc", "để khỏi, kẻo"),
      A("以免", "yǐmiǎn", "dĩ miễn", "để tránh"),
      A("省得", "shěngde", "tỉnh đắc", "để khỏi phải"),
    ],
  },
  {
    terms: [
      A("狭小", "xiáxiǎo", "hiệp tiểu", "chật hẹp"),
      A("窄小", "zhǎixiǎo", "trách tiểu", "nhỏ hẹp"),
    ],
  },
  {
    terms: [
      A("熟悉", "shúxī", "thục tất", "quen thuộc"),
      A("了解", "liǎojiě", "liễu giải", "hiểu rõ"),
    ],
  },
  {
    terms: [
      A("经历", "jīnglì", "kinh lịch", "trải nghiệm, từng trải"),
      A("经验", "jīngyàn", "kinh nghiệm", "kinh nghiệm"),
      A("阅历", "yuèlì", "duyệt lịch", "sự từng trải"),
    ],
    note: "经历 là điều đã trải qua; 经验 là điều học được từ việc đã trải qua.",
  },
  {
    terms: [
      A("养育", "yǎngyù", "dưỡng dục", "nuôi dạy"),
      A("抚养", "fǔyǎng", "phủ dưỡng", "nuôi nấng"),
      A("培养", "péiyǎng", "bồi dưỡng", "bồi dưỡng, nuôi dạy"),
    ],
  },
  {
    terms: [
      A("激起", "jīqǐ", "kích khởi", "khơi dậy"),
      A("引起", "yǐnqǐ", "dẫn khởi", "gây ra"),
      A("激发", "jīfā", "kích phát", "kích thích"),
    ],
  },
  {
    terms: [
      A("迷惑", "míhuò", "mê hoặc", "bối rối, khó hiểu"),
      A("困惑", "kùnhuò", "khốn hoặc", "băn khoăn, khó hiểu"),
      A("糊涂", "hútu", "hồ đồ", "mơ hồ, không rõ"),
    ],
  },
  {
    terms: [
      A("差距", "chājù", "sai cự", "khoảng chênh lệch"),
      A("距离", "jùlí", "cự li", "khoảng cách"),
      A("差别", "chābié", "sai biệt", "sự khác biệt"),
    ],
  },
  {
    terms: [
      A("普遍", "pǔbiàn", "phổ biến", "phổ biến"),
      A("广泛", "guǎngfàn", "quảng phiếm", "rộng rãi"),
    ],
  },
  {
    terms: [
      A("模范", "mófàn", "mô phạm", "mẫu mực"),
      A("榜样", "bǎngyàng", "bảng dạng", "tấm gương"),
    ],
  },
  {
    terms: [
      A("分担", "fēndān", "phân đảm", "chia nhau gánh vác"),
      A("分摊", "fēntān", "phân than", "chia nhau (chi phí, việc)"),
    ],
  },
  {
    terms: [
      A("打破", "dǎpò", "đả phá", "phá vỡ"),
      A("突破", "tūpò", "đột phá", "đột phá, vượt qua"),
    ],
  },
  {
    terms: [
      A("主张", "zhǔzhāng", "chủ trương", "chủ trương"),
      A("提倡", "tíchàng", "đề xướng", "đề xướng, cổ vũ"),
    ],
  },
  {
    terms: [
      A("笑话", "xiàohua", "tiếu thoại", "cười chê"),
      A("嘲笑", "cháoxiào", "trào tiếu", "chế giễu"),
      A("看不起", "kànbuqǐ", "khán bất khởi", "coi thường"),
    ],
  },
  {
    terms: [
      A("实惠", "shíhuì", "thực huệ", "thiết thực, có lợi thực tế"),
      A("实用", "shíyòng", "thực dụng", "hữu dụng"),
      A("实际", "shíjì", "thực tế", "thực tế"),
    ],
  },
  {
    terms: [
      A("拖", "tuō", "tha", "kéo dài, trì hoãn"),
      A("拖延", "tuōyán", "tha diên", "trì hoãn"),
      A("推迟", "tuīchí", "thôi trì", "lùi lại"),
    ],
  },
  {
    terms: [
      A("钟点工", "zhōngdiǎngōng", "chung điểm công", "người làm theo giờ"),
      A("小时工", "xiǎoshígōng", "tiểu thời công", "người làm theo giờ"),
    ],
  },
  {
    terms: [
      A("下岗", "xiàgǎng", "hạ cương", "nghỉ việc (do cắt giảm)"),
      A("失业", "shīyè", "thất nghiệp", "thất nghiệp"),
    ],
  },
  {
    terms: [
      A("亲戚", "qīnqi", "thân thích", "họ hàng"),
      A("亲属", "qīnshǔ", "thân thuộc", "thân thuộc, người thân"),
    ],
  },
  {
    terms: [
      A("婶婶", "shěnshen", "thẩm thẩm", "thím"),
      A("婶母", "shěnmǔ", "thẩm mẫu", "thím (trang trọng)"),
      A("婶子", "shěnzi", "thẩm tử", "thím (khẩu ngữ)"),
    ],
  },
  {
    terms: [
      A("搞不清楚", "gǎo bu qīngchu", "cảo bất thanh sở", "làm mãi không rõ"),
      A("弄不明白", "nòng bu míngbai", "lộng bất minh bạch", "không hiểu nổi"),
    ],
  },
  {
    terms: [
      A(
        "亲亲热热",
        "qīnqīn rèrè",
        "thân thân nhiệt nhiệt",
        "thân mật, nồng hậu",
      ),
      A("亲热", "qīnrè", "thân nhiệt", "thân mật"),
      A("热情", "rèqíng", "nhiệt tình", "nhiệt tình"),
    ],
  },
];

export const ALL_GROUPS: Group[] = [...LIST_USER, ...LIST_ADD];
