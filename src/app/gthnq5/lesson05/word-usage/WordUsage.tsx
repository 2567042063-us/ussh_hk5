"use client";

import { JSX, useMemo, useState } from "react";

import BaiTapShiZaiDiQue from "./BaiTap_ShiZai_DiQue";
import BaiTapYongBuZhao from "./BaiTap_YongBuZhao";
import BtDichT4 from "./btdicht4";

// ===== DỮ LIỆU =====
type E = {
  id: string;
  sec: string;
  h: string;
  p: string;
  v: string;
  n: string;
};
// h: {từ khoá} = highlight · "/" = ranh giới cụm · # = bài đặt từ · n = phân tích từ trong điểm ngữ pháp
const SEC: { k: string; t: string; e: string }[] = [
  {
    k: "ls",
    t: "临了儿 línliǎor",
    e: "临了儿: “了” đọc là liǎo, nghĩa là “kết thúc”. 临了儿 chỉ lúc sắp kết thúc, cuối cùng (in the end).",
  },
  {
    k: "tq",
    t: "提起 tíqǐ",
    e: "提起 = 谈到、说到 (nhắc đến, nói đến). Ví dụ trong sách: 一提起这件事我就生气。",
  },
  {
    k: "zg",
    t: "左顾右盼 zuǒgù-yòupàn",
    e: "左顾右盼: nhìn sang trái, sang phải hoặc nhìn ngó xung quanh (to look around).",
  },
  {
    k: "qs",
    t: "其实 qíshí (副)",
    e: "其实 (phó từ) thực ra: biểu thị điều được nói ra là sự thật, có tác dụng đính chính, giải thích hoặc bổ sung cho điều nói trước (hoặc điều đã giả định); thường đứng trước chủ ngữ.",
  },
  {
    k: "zs",
    t: "再说 zàishuō (动)",
    e: "再说 (động từ) để sau hãy nói/tính: đợi đến khi có thời gian, điều kiện, cơ hội rồi mới suy nghĩ hoặc giải quyết; đôi khi dùng để từ chối, đẩy lùi yêu cầu của người khác một cách khéo léo. (Lưu ý: 再说 còn có nghĩa “hơn nữa”, gần 而且/况且 — nhưng các câu trong bài này đều là nghĩa “để sau hãy nói”.)",
  },
  {
    k: "sz",
    t: "实在 shízài (形、副)",
    e: "实在: (1) tính từ (đọc shízai) thật thà, chân thật, không giả dối; (2) phó từ (đọc shízài) quả thật, thực sự (= 的确、真的).",
  },
  {
    k: "yd",
    t: "用得着 yòng de zháo",
    e: "用得着: nghĩa là “cần, có ích”. Dạng phủ định là 用不着: không cần, không phải dùng.",
  },
  {
    k: "zy",
    t: "至于 zhìyú (介)",
    e: "至于 (giới từ) còn về, đến như: dùng ở đầu câu hoặc phân câu, đưa ra một đề tài khác. Danh từ, động từ… theo sau 至于 chính là đề tài mới.",
  },
];
const S: E[] = [
  {
    id: "ls1",
    sec: "ls",
    h: "{临了儿},/他/还/送我/好多书。",
    p: "Línliǎor, tā hái sòng wǒ hǎo duō shū.",
    v: "Cuối cùng, anh ấy còn tặng tôi rất nhiều sách.",
    n: "临了儿 (了 đọc liǎo) làm trạng ngữ chỉ thời điểm, đứng đầu câu; trong khẩu ngữ gần nghĩa 最后 (cuối cùng, rốt cuộc).",
  },
  {
    id: "tq1",
    sec: "tq",
    h: "之后/我/多次/{提起}/给他书钱的事。",
    p: "Zhīhòu wǒ duō cì tíqǐ gěi tā shū qián de shì.",
    v: "Sau đó tôi nhiều lần nhắc đến chuyện trả tiền sách cho anh ấy.",
    n: "提起 + tân ngữ (给他书钱的事): nhắc đến, nói đến; có thể thay bằng 谈到/说到. 多次 đứng trước động từ làm trạng ngữ.",
  },
  {
    id: "tq2",
    sec: "tq",
    h: "#一/{提起}/这件事我就生气。",
    p: "Yì tíqǐ zhè jiàn shì wǒ jiù shēngqì.",
    v: "Hễ nhắc đến chuyện này là tôi tức giận.",
    n: "一…就… (hễ… là…) + 提起 (nhắc đến); có thể thay bằng 谈到/说到.",
  },
  {
    id: "zg1",
    sec: "zg",
    h: "正在/我/{左顾右盼}/的时候",
    p: "Zhèngzài wǒ zuǒgù-yòupàn de shíhou",
    v: "Đúng lúc tôi đang nhìn ngó xung quanh",
    n: "左顾右盼 là thành ngữ cố định (không đảo thành 顾左盼右); làm vị ngữ trong cụm “我…的时候”, 正在 nhấn mạnh động tác đang diễn ra.",
  },
  {
    id: "qs1",
    sec: "qs",
    h: "{其实},/北京人/最爱说的/一句话/是/“回头再说”。",
    p: "Qíshí, Běijīngrén zuì ài shuō de yí jù huà shì “huítóu zàishuō”.",
    v: "Thực ra, câu mà người Bắc Kinh thích nói nhất là “để lát nữa hãy nói”.",
    n: "其实 đứng đầu câu, trước chủ ngữ (北京人), dẫn ra điều thật sự; có thể thay bằng 实际上 (trên thực tế). Không thay bằng 实在 (thật sự, nhấn mạnh mức độ).",
  },
  {
    id: "qs2",
    sec: "qs",
    h: "你/以为/他/回国了,/{其实}/他/去云南/旅行了。",
    p: "Nǐ yǐwéi tā huíguó le, qíshí tā qù Yúnnán lǚxíng le.",
    v: "Bạn tưởng anh ấy về nước rồi, thực ra anh ấy đi Vân Nam du lịch.",
    n: "其实 đính chính điều “你以为…” ở vế trước, đứng trước chủ ngữ 他; có thể thay bằng 实际上. Không thay bằng 实在.",
  },
  {
    id: "qs3",
    sec: "qs",
    h: "看/她的样子/只有/三十多岁,/{其实}/她/都/四十多了。",
    p: "Kàn tā de yàngzi zhǐyǒu sānshí duō suì, qíshí tā dōu sìshí duō le.",
    v: "Nhìn dáng vẻ cô ấy chỉ khoảng hơn ba mươi tuổi, thực ra cô ấy đã hơn bốn mươi rồi.",
    n: "其实 đính chính ấn tượng ở vế trước (只有三十多岁); 都…了 nhấn mạnh đã quá (bốn mươi). Có thể thay bằng 实际上.",
  },
  {
    id: "qs4",
    sec: "qs",
    h: "{其实}/早上/你/不用/叫他,/他/自己/能醒。",
    p: "Qíshí zǎoshang nǐ búyòng jiào tā, tā zìjǐ néng xǐng.",
    v: "Thực ra buổi sáng bạn không cần gọi anh ấy, tự anh ấy có thể thức dậy.",
    n: "其实 đứng đầu câu, giải thích/bổ sung cho lý do không cần gọi. 醒 đọc xǐng (thức dậy). Có thể thay bằng 实际上.",
  },
  {
    id: "zs1",
    sec: "zs",
    h: "其实,/北京人/最爱说的/一句话/是/“回头{再说}”。",
    p: "Qíshí, Běijīngrén zuì ài shuō de yí jù huà shì “huítóu zàishuō”.",
    v: "Thực ra, câu mà người Bắc Kinh thích nói nhất là “để lát nữa hãy nói”.",
    n: "回头 (lát nữa, sau này) + 再说 = để sau hãy nói, đẩy việc sang sau. Đây là nghĩa “để sau”, KHÔNG thể thay bằng 而且 (hơn nữa).",
  },
  {
    id: "zs2",
    sec: "zs",
    h: "#这件事/以后/{再说}/吧。",
    p: "Zhè jiàn shì yǐhòu zàishuō ba.",
    v: "Chuyện này để sau hãy nói nhé.",
    n: "以后再说吧: hoãn lại, thường dùng như cách từ chối/đẩy sang sau nhẹ nhàng. KHÔNG thể thay bằng 而且.",
  },
  {
    id: "zs3",
    sec: "zs",
    h: "A:你不是/想买/一本/《现代汉语词典》/吗?/ B:我/今天/没有带钱,/以后/{再说}/吧。",
    p: "A: Nǐ bú shì xiǎng mǎi yì běn 《Xiàndài Hànyǔ Cídiǎn》 ma? B: Wǒ jīntiān méiyǒu dài qián, yǐhòu zàishuō ba.",
    v: "A: Chẳng phải bạn muốn mua một cuốn 《Từ điển Hán ngữ hiện đại》 sao? B: Hôm nay tôi không mang tiền, để sau hãy nói nhé.",
    n: "B dùng 以后再说吧 để hoãn việc mua (lý do: không mang tiền) = “để sau hãy tính”. 你不是…吗? là câu hỏi phản vấn nhắc lại điều đã biết. KHÔNG thể thay 再说 bằng 而且.",
  },
  {
    id: "zs4",
    sec: "zs",
    h: "A:我们/明天/去/颐和园/吧。/ B:明天/我/还有/别的事,/以后/有空儿/{再说}/吧。",
    p: "A: Wǒmen míngtiān qù Yíhéyuán ba. B: Míngtiān wǒ hái yǒu bié de shì, yǐhòu yǒu kòngr zàishuō ba.",
    v: "A: Ngày mai chúng ta đi Di Hòa Viên nhé. B: Ngày mai tôi còn có việc khác, sau này rảnh rồi hãy nói nhé.",
    n: "B từ chối khéo lời rủ của A: 有空儿 (khi rảnh) là điều kiện, 再说 = “lúc đó hãy tính”. KHÔNG thể thay bằng 而且.",
  },
  {
    id: "sz1",
    sec: "sz",
    h: "我/开始/想,/不是说/有空儿/就让我去吗?/怎么会/这样/不{实在}?",
    p: "Wǒ kāishǐ xiǎng, bú shì shuō yǒu kòngr jiù ràng wǒ qù ma? Zěnme huì zhèyàng bù shízai?",
    v: "Lúc đầu tôi nghĩ, chẳng phải đã nói hễ rảnh là cho tôi đi sao? Sao lại không thật thà như thế?",
    n: "不实在: tính từ 实在 (shízai) = thật thà, đáng tin; có thể thay bằng 老实/诚实 (thật thà). Phản vấn 不是…吗? / 怎么会…?",
  },
  {
    id: "sz2",
    sec: "sz",
    h: "跟/这个/小伙子/没/交谈/几句,/就/觉得/他/挺/{实在}。",
    p: "Gēn zhège xiǎohuǒzi méi jiāotán jǐ jù, jiù juéde tā tǐng shízai.",
    v: "Nói chuyện với chàng trai này chưa được mấy câu, đã thấy anh ta khá thật thà.",
    n: "实在 (shízai) là tính từ làm vị ngữ sau 挺: thật thà, chân thật; có thể thay bằng 老实/诚实. Khác với phó từ 实在 (shízài, thực sự) ở các câu 4–6.",
  },
  {
    id: "sz3",
    sec: "sz",
    h: "如果/没有/{实实在在}的/本领,/你/就/很难/在比赛中/取胜。",
    p: "Rúguǒ méiyǒu shíshízàizài de běnlǐng, nǐ jiù hěn nán zài bǐsài zhōng qǔshèng.",
    v: "Nếu không có bản lĩnh thật sự, bạn sẽ rất khó giành chiến thắng trong thi đấu.",
    n: "实实在在 là dạng lặp AABB của tính từ 实在, nhấn mạnh “thật sự, chắc chắn”, làm định ngữ trước 的; có thể thay bằng 真正的 (thật sự).",
  },
  {
    id: "sz4",
    sec: "sz",
    h: "要/把/汉语/说得/跟中国人/一样好,/{实在}/不容易。",
    p: "Yào bǎ Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo, shízài bù róngyì.",
    v: "Muốn nói tiếng Hán giỏi như người Trung Quốc thì thật sự không dễ.",
    n: "实在 (shízài) là phó từ = 的确/真的, nhấn mạnh trước 不容易; có thể thay bằng 真/的确/确实. Không thay bằng 其实 (thực ra, mang nghĩa đính chính).",
  },
  {
    id: "sz5",
    sec: "sz",
    h: "#这件事你去问她自己吧,/我/{实在}/不知道。",
    p: "Zhè jiàn shì nǐ qù wèn tā zìjǐ ba, wǒ shízài bù zhīdào.",
    v: "Chuyện này bạn đi hỏi chính cô ấy đi, tôi thật sự không biết.",
    n: "实在 (phó từ) trước 不知道: nhấn mạnh “thật sự không biết”; có thể thay bằng 确实/真. Nếu dùng 其实 sẽ thành “thực ra tôi không biết” — nghĩa khác.",
  },
  {
    id: "sz6",
    sec: "sz",
    h: "#我/{实在}/爬不动了,/这山太高了。",
    p: "Wǒ shízài pábudòng le, zhè shān tài gāo le.",
    v: "Tôi thật sự không leo nổi nữa, ngọn núi này cao quá.",
    n: "实在 (phó từ) + 爬不动了 (bổ ngữ khả năng phủ định): thật sự không leo nổi; có thể thay bằng 真/确实.",
  },
  {
    id: "yd1",
    sec: "yd",
    h: "他/平淡地说:/“这些书/都是/你/{用得着}的,/至于钱,/回头再说吧。”",
    p: "Tā píngdàn de shuō: “Zhèxiē shū dōu shì nǐ yòng de zháo de, zhìyú qián, huítóu zàishuō ba.”",
    v: "Anh ấy bình thản nói: “Những cuốn sách này đều là thứ bạn cần dùng, còn tiền thì lát nữa hãy nói.”",
    n: "用得着 (yòng de zháo) = cần, có ích; làm định ngữ có 的 (你用得着的). Phủ định: 用不着. Trong câu còn có 至于 (còn về) và 回头再说 (để lát nữa nói).",
  },
  {
    id: "yd2",
    sec: "yd",
    h: "这台/电脑/我/已经/{用不着}了,/如果/你/用得着/的话/就/送给你吧。",
    p: "Zhè tái diànnǎo wǒ yǐjīng yòng bu zháo le, rúguǒ nǐ yòng de zháo de huà jiù sòng gěi nǐ ba.",
    v: "Chiếc máy tính này tôi không cần dùng nữa, nếu bạn cần thì tặng bạn.",
    n: "用不着 (không cần) ↔ 用得着 (cần). 如果…的话 = nếu…; 用得着 ở vế điều kiện. Hai dạng đối lập trong cùng một câu.",
  },
  {
    id: "yd3",
    sec: "yd",
    h: "家里/太乱了,/{用不着}的/东西/就/卖了吧。",
    p: "Jiālǐ tài luàn le, yòng bu zháo de dōngxi jiù mài le ba.",
    v: "Trong nhà bừa bộn quá, đồ không dùng đến thì bán đi.",
    n: "用不着的东西 = đồ không cần dùng đến; 用不着 làm định ngữ trước 的.",
  },
  {
    id: "yd4",
    sec: "yd",
    h: "#有什么意见你就好好儿说,/{用不着}/生这么大气。",
    p: "Yǒu shénme yìjiàn nǐ jiù hǎohāor shuō, yòng bu zháo shēng zhème dà qì.",
    v: "Có ý kiến gì thì bạn cứ nói cho tử tế, không cần phải giận lớn như vậy.",
    n: "用不着 + động từ = không cần/không đáng …; có thể thay bằng 不用/不必 (用不着 khẩu ngữ hơn).",
  },
  {
    id: "zy1",
    sec: "zy",
    h: "他/平淡地说:/“这些书/都是/你/用得着的,/{至于}/钱,/回头再说吧。”",
    p: "Tā píngdàn de shuō: “Zhèxiē shū dōu shì nǐ yòng de zháo de, zhìyú qián, huítóu zàishuō ba.”",
    v: "Anh ấy bình thản nói: “Những cuốn sách này đều là thứ bạn cần dùng, còn tiền thì lát nữa hãy nói.”",
    n: "至于 + 钱 (danh từ): chuyển sang đề tài mới “còn về tiền”, đứng đầu phân câu sau. Không đổi bằng 关于 vì 至于 mang nghĩa chuyển đề tài (còn về…).",
  },
  {
    id: "zy2",
    sec: "zy",
    h: "#我知道/这是/四川菜,/{至于}/怎么做的,/我就不知道了。",
    p: "Wǒ zhīdào zhè shì Sìchuān cài, zhìyú zěnme zuò de, wǒ jiù bù zhīdào le.",
    v: "Tôi biết đây là món Tứ Xuyên, còn làm thế nào thì tôi không biết.",
    n: "至于 + 怎么做的 (cụm động từ/nghi vấn) làm đề tài mới, thường mang ý “phần này thì tôi không biết/không quan tâm”. Không thay bằng 对于 (对于 chỉ đối tượng, không chuyển đề tài).",
  },
  {
    id: "zy3",
    sec: "zy",
    h: "这/只是/我的/一点儿/意见,/{至于}/你们/赞成/不赞成,/那/我/就/不管了。",
    p: "Zhè zhǐshì wǒ de yìdiǎnr yìjiàn, zhìyú nǐmen zànchéng bu zànchéng, nà wǒ jiù bù guǎn le.",
    v: "Đây chỉ là chút ý kiến của tôi, còn các bạn tán thành hay không thì tôi không quản.",
    n: "至于 + cả mệnh đề (你们赞成不赞成) làm đề tài mới; vế sau có 那 nối ý (“vậy thì…”).",
  },
  {
    id: "zy4",
    sec: "zy",
    h: "听说/山本/病了,/{至于}/什么病,/可能/玛丽/清楚,/你/去问问/玛丽吧。",
    p: "Tīngshuō Shānběn bìng le, zhìyú shénme bìng, kěnéng Mǎlì qīngchu, nǐ qù wènwen Mǎlì ba.",
    v: "Nghe nói Yamamoto bị bệnh, còn bệnh gì thì có lẽ Mary rõ, bạn đi hỏi Mary đi.",
    n: "至于 + 什么病 (cụm nghi vấn) làm đề tài mới “còn về bệnh gì”; 可能 (có lẽ) chỉ khả năng, gần nghĩa 也许.",
  },
];
const MC: ([string, string] | [string, string, string, string])[] = [
  ["ls1", "至于|提起|用得着"],
  ["tq1", "其实|至于|用得着"],
  ["tq2", "至于|实在|用得着"],
  ["zg1", "至于|其实|用得着"],
  ["qs1", "至于|提起|用得着"],
  ["qs2", "至于|提起|用得着"],
  ["qs3", "提起|用得着|至于"],
  ["qs4", "提起|用得着|左顾右盼"],
  ["zs1", "其实|至于|提起"],
  ["zs2", "至于|其实|实在"],
  ["zs3", "至于|其实|实在"],
  ["zs4", "至于|其实|实在"],
  ["sz1", "其实|至于|再说"],
  ["sz2", "其实|至于|临了儿"],
  ["sz3", "其实|至于|再说"],
  ["sz4", "至于|提起|用得着"],
  ["sz5", "至于|提起|用得着"],
  ["sz6", "至于|提起|用得着"],
  ["yd1", "其实|提起|左顾右盼"],
  ["yd2", "用得着|至于|提起"],
  ["yd3", "至于|其实|提起"],
  ["yd4", "提起|左顾右盼|临了儿"],
  ["zy1", "其实|临了儿|左顾右盼"],
  ["zy2", "临了儿|左顾右盼|用得着"],
  ["zy3", "临了儿|左顾右盼|用不着"],
  ["zy4", "临了儿|左顾右盼|用不着"],
];
const FIX: [string, string, string, string?][] = [
  [
    "他还送我好多书,临了儿。",
    "“临了儿” làm trạng ngữ chỉ thời điểm, đứng đầu câu: 临了儿,他还送我好多书.",
    "ls1",
  ],
  [
    "之后我多次给他书钱的事提起。",
    "“提起” là động từ, đứng trước tân ngữ: 提起给他书钱的事.",
    "tq1",
  ],
  [
    "一这件事提起我就生气。",
    "“提起” đứng trước tân ngữ: 一提起这件事我就生气.",
    "tq2",
  ],
  [
    "正在我顾左盼右的时候",
    "Thành ngữ cố định là 左顾右盼, không đảo thứ tự.",
    "zg1",
  ],
  [
    "北京人最爱说的一句话是“回头再说”,其实。",
    "“其实” đứng đầu câu, trước chủ ngữ: 其实,北京人最爱说的一句话是…",
    "qs1",
  ],
  [
    "你以为他回国了,他去云南旅行了其实。",
    "“其实” đứng trước chủ ngữ/vị ngữ của vế sau: 其实他去云南旅行了.",
    "qs2",
  ],
  [
    "看她的样子只有三十多岁,她都四十多了其实。",
    "“其实” không đứng cuối câu; đặt trước chủ ngữ: 其实她都四十多了.",
    "qs3",
  ],
  [
    "早上你不用叫他其实,他自己能醒。",
    "“其实” đứng đầu câu: 其实早上你不用叫他…",
    "qs4",
  ],
  [
    "其实,北京人最爱说的一句话是“再说回头”。",
    "Cố định là 回头再说: 回头 đứng trước 再说.",
    "zs1",
  ],
  ["这件事再说以后吧。", "Cố định là 以后再说: 以后 đứng trước 再说.", "zs2"],
  [
    "A:你不是想买一本《现代汉语词典》吗? B:我今天没有带钱,再说以后吧。",
    "Cố định là 以后再说吧.",
    "zs3",
  ],
  [
    "A:我们明天去颐和园吧。 B:明天我还有别的事,再说有空儿以后吧。",
    "Thứ tự đúng: 以后有空儿再说吧 (điều kiện 有空儿 đứng trước 再说).",
    "zs4",
  ],
  [
    "我开始想,不是说有空儿就让我去吗?怎么会这样实在不?",
    "“不” đứng trước tính từ: 不实在.",
    "sz1",
  ],
  [
    "跟这个小伙子没交谈几句,就觉得他实在挺。",
    "“挺” đứng trước tính từ: 挺实在.",
    "sz2",
  ],
  [
    "如果没有实在实在的本领,你就很难在比赛中取胜。",
    "Dạng lặp của 实在 là 实实在在 (AABB), không phải 实在实在.",
    "sz3",
  ],
  [
    "要把汉语说得跟中国人一样好,不容易实在。",
    "“实在” (phó từ) đứng trước tính từ: 实在不容易.",
    "sz4",
  ],
  [
    "这件事你去问她自己吧,我不知道实在。",
    "“实在” đứng trước động từ: 我实在不知道.",
    "sz5",
  ],
  [
    "我爬不动了实在,这山太高了。",
    "“实在” đứng trước vị ngữ: 我实在爬不动了.",
    "sz6",
  ],
  [
    "他平淡地说:“这些书都是你着用得的,至于钱,回头再说吧。”",
    "Cố định là 用得着 (用 + 得 + 着), không đảo thứ tự.",
    "yd1",
  ],
  [
    "这台电脑我已经用着不了,如果你用得着的话就送给你吧。",
    "Dạng phủ định cố định là 用不着.",
    "yd2",
  ],
  [
    "家里太乱了,用着不的东西就卖了吧。",
    "Dạng phủ định cố định là 用不着.",
    "yd3",
  ],
  [
    "有什么意见你就好好儿说,用着不生这么大气。",
    "Dạng phủ định cố định là 用不着.",
    "yd4",
  ],
  [
    "他平淡地说:“这些书都是你用得着的,钱至于,回头再说吧。”",
    "“至于” đứng trước đề tài mới: 至于钱.",
    "zy1",
  ],
  [
    "我知道这是四川菜,怎么做的至于,我就不知道了。",
    "“至于” đứng trước đề tài mới: 至于怎么做的.",
    "zy2",
  ],
  [
    "这只是我的一点儿意见,你们赞成不赞成至于,那我就不管了。",
    "“至于” đứng trước đề tài mới: 至于你们赞成不赞成.",
    "zy3",
  ],
  [
    "听说山本病了,什么病至于,可能玛丽清楚,你去问问玛丽吧。",
    "“至于” đứng trước đề tài mới: 至于什么病.",
    "zy4",
  ],
];

// ===== DANH SÁCH TAB DỊCH (dùng cho code cũ) — mỗi nhóm = 1 điểm ngữ pháp; phần tử thứ 4 = phân tích từ =====
export const P: [string, string, string, string][][] = [
  [
    [
      "{1|临了儿},他还送我好多书。",
      "Línliǎor, tā hái sòng wǒ hǎo duō shū.",
      "Cuối cùng, anh ấy còn tặng tôi rất nhiều sách.",
      "临了儿 (了 đọc liǎo) làm trạng ngữ chỉ thời điểm, đứng đầu câu; trong khẩu ngữ gần nghĩa 最后 (cuối cùng, rốt cuộc).",
    ],
  ],
  [
    [
      "之后我多次{1|提起}给他书钱的事。",
      "Zhīhòu wǒ duō cì tíqǐ gěi tā shū qián de shì.",
      "Sau đó tôi nhiều lần nhắc đến chuyện trả tiền sách cho anh ấy.",
      "提起 + tân ngữ (给他书钱的事): nhắc đến, nói đến; có thể thay bằng 谈到/说到. 多次 đứng trước động từ làm trạng ngữ.",
    ],
    [
      "一{1|提起}这件事我就生气。",
      "Yì tíqǐ zhè jiàn shì wǒ jiù shēngqì.",
      "Hễ nhắc đến chuyện này là tôi tức giận.",
      "一…就… (hễ… là…) + 提起 (nhắc đến); có thể thay bằng 谈到/说到.",
    ],
  ],
  [
    [
      "正在我{1|左顾右盼}的时候",
      "Zhèngzài wǒ zuǒgù-yòupàn de shíhou",
      "Đúng lúc tôi đang nhìn ngó xung quanh",
      "左顾右盼 là thành ngữ cố định (không đảo thành 顾左盼右); làm vị ngữ trong cụm “我…的时候”, 正在 nhấn mạnh động tác đang diễn ra.",
    ],
  ],
  [
    [
      "{1|其实},北京人最爱说的一句话是“回头再说”。",
      "Qíshí, Běijīngrén zuì ài shuō de yí jù huà shì “huítóu zàishuō”.",
      "Thực ra, câu mà người Bắc Kinh thích nói nhất là “để lát nữa hãy nói”.",
      "其实 đứng đầu câu, trước chủ ngữ (北京人), dẫn ra điều thật sự; có thể thay bằng 实际上 (trên thực tế). Không thay bằng 实在 (thật sự, nhấn mạnh mức độ).",
    ],
    [
      "你以为他回国了,{1|其实}他去云南旅行了。",
      "Nǐ yǐwéi tā huíguó le, qíshí tā qù Yúnnán lǚxíng le.",
      "Bạn tưởng anh ấy về nước rồi, thực ra anh ấy đi Vân Nam du lịch.",
      "其实 đính chính điều “你以为…” ở vế trước, đứng trước chủ ngữ 他; có thể thay bằng 实际上. Không thay bằng 实在.",
    ],
    [
      "看她的样子只有三十多岁,{1|其实}她都四十多了。",
      "Kàn tā de yàngzi zhǐyǒu sānshí duō suì, qíshí tā dōu sìshí duō le.",
      "Nhìn dáng vẻ cô ấy chỉ khoảng hơn ba mươi tuổi, thực ra cô ấy đã hơn bốn mươi rồi.",
      "其实 đính chính ấn tượng ở vế trước (只有三十多岁); 都…了 nhấn mạnh đã quá (bốn mươi). Có thể thay bằng 实际上.",
    ],
    [
      "{1|其实}早上你不用叫他,他自己能醒。",
      "Qíshí zǎoshang nǐ búyòng jiào tā, tā zìjǐ néng xǐng.",
      "Thực ra buổi sáng bạn không cần gọi anh ấy, tự anh ấy có thể thức dậy.",
      "其实 đứng đầu câu, giải thích/bổ sung cho lý do không cần gọi. 醒 đọc xǐng (thức dậy). Có thể thay bằng 实际上.",
    ],
  ],
  [
    [
      "其实,北京人最爱说的一句话是“回头{1|再说}”。",
      "Qíshí, Běijīngrén zuì ài shuō de yí jù huà shì “huítóu zàishuō”.",
      "Thực ra, câu mà người Bắc Kinh thích nói nhất là “để lát nữa hãy nói”.",
      "回头 (lát nữa, sau này) + 再说 = để sau hãy nói, đẩy việc sang sau. Đây là nghĩa “để sau”, KHÔNG thể thay bằng 而且 (hơn nữa).",
    ],
    [
      "这件事以后{1|再说}吧。",
      "Zhè jiàn shì yǐhòu zàishuō ba.",
      "Chuyện này để sau hãy nói nhé.",
      "以后再说吧: hoãn lại, thường dùng như cách từ chối/đẩy sang sau nhẹ nhàng. KHÔNG thể thay bằng 而且.",
    ],
    [
      "A:你不是想买一本《现代汉语词典》吗? B:我今天没有带钱,以后{1|再说}吧。",
      "A: Nǐ bú shì xiǎng mǎi yì běn 《Xiàndài Hànyǔ Cídiǎn》 ma? B: Wǒ jīntiān méiyǒu dài qián, yǐhòu zàishuō ba.",
      "A: Chẳng phải bạn muốn mua một cuốn 《Từ điển Hán ngữ hiện đại》 sao? B: Hôm nay tôi không mang tiền, để sau hãy nói nhé.",
      "B dùng 以后再说吧 để hoãn việc mua (lý do: không mang tiền) = “để sau hãy tính”. 你不是…吗? là câu hỏi phản vấn nhắc lại điều đã biết. KHÔNG thể thay 再说 bằng 而且.",
    ],
    [
      "A:我们明天去颐和园吧。 B:明天我还有别的事,以后有空儿{1|再说}吧。",
      "A: Wǒmen míngtiān qù Yíhéyuán ba. B: Míngtiān wǒ hái yǒu bié de shì, yǐhòu yǒu kòngr zàishuō ba.",
      "A: Ngày mai chúng ta đi Di Hòa Viên nhé. B: Ngày mai tôi còn có việc khác, sau này rảnh rồi hãy nói nhé.",
      "B từ chối khéo lời rủ của A: 有空儿 (khi rảnh) là điều kiện, 再说 = “lúc đó hãy tính”. KHÔNG thể thay bằng 而且.",
    ],
  ],
  [
    [
      "我开始想,不是说有空儿就让我去吗?怎么会这样不{1|实在}?",
      "Wǒ kāishǐ xiǎng, bú shì shuō yǒu kòngr jiù ràng wǒ qù ma? Zěnme huì zhèyàng bù shízai?",
      "Lúc đầu tôi nghĩ, chẳng phải đã nói hễ rảnh là cho tôi đi sao? Sao lại không thật thà như thế?",
      "不实在: tính từ 实在 (shízai) = thật thà, đáng tin; có thể thay bằng 老实/诚实 (thật thà). Phản vấn 不是…吗? / 怎么会…?",
    ],
    [
      "跟这个小伙子没交谈几句,就觉得他挺{1|实在}。",
      "Gēn zhège xiǎohuǒzi méi jiāotán jǐ jù, jiù juéde tā tǐng shízai.",
      "Nói chuyện với chàng trai này chưa được mấy câu, đã thấy anh ta khá thật thà.",
      "实在 (shízai) là tính từ làm vị ngữ sau 挺: thật thà, chân thật; có thể thay bằng 老实/诚实. Khác với phó từ 实在 (shízài, thực sự) ở các câu 4–6.",
    ],
    [
      "如果没有{1|实实在在}的本领,你就很难在比赛中取胜。",
      "Rúguǒ méiyǒu shíshízàizài de běnlǐng, nǐ jiù hěn nán zài bǐsài zhōng qǔshèng.",
      "Nếu không có bản lĩnh thật sự, bạn sẽ rất khó giành chiến thắng trong thi đấu.",
      "实实在在 là dạng lặp AABB của tính từ 实在, nhấn mạnh “thật sự, chắc chắn”, làm định ngữ trước 的; có thể thay bằng 真正的 (thật sự).",
    ],
    [
      "要把汉语说得跟中国人一样好,{1|实在}不容易。",
      "Yào bǎ Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo, shízài bù róngyì.",
      "Muốn nói tiếng Hán giỏi như người Trung Quốc thì thật sự không dễ.",
      "实在 (shízài) là phó từ = 的确/真的, nhấn mạnh trước 不容易; có thể thay bằng 真/的确/确实. Không thay bằng 其实 (thực ra, mang nghĩa đính chính).",
    ],
    [
      "这件事你去问她自己吧,我{1|实在}不知道。",
      "Zhè jiàn shì nǐ qù wèn tā zìjǐ ba, wǒ shízài bù zhīdào.",
      "Chuyện này bạn đi hỏi chính cô ấy đi, tôi thật sự không biết.",
      "实在 (phó từ) trước 不知道: nhấn mạnh “thật sự không biết”; có thể thay bằng 确实/真. Nếu dùng 其实 sẽ thành “thực ra tôi không biết” — nghĩa khác.",
    ],
    [
      "我{1|实在}爬不动了,这山太高了。",
      "Wǒ shízài pábudòng le, zhè shān tài gāo le.",
      "Tôi thật sự không leo nổi nữa, ngọn núi này cao quá.",
      "实在 (phó từ) + 爬不动了 (bổ ngữ khả năng phủ định): thật sự không leo nổi; có thể thay bằng 真/确实.",
    ],
  ],
  [
    [
      "他平淡地说:“这些书都是你{1|用得着}的,至于钱,回头再说吧。”",
      "Tā píngdàn de shuō: “Zhèxiē shū dōu shì nǐ yòng de zháo de, zhìyú qián, huítóu zàishuō ba.”",
      "Anh ấy bình thản nói: “Những cuốn sách này đều là thứ bạn cần dùng, còn tiền thì lát nữa hãy nói.”",
      "用得着 (yòng de zháo) = cần, có ích; làm định ngữ có 的 (你用得着的). Phủ định: 用不着. Trong câu còn có 至于 (còn về) và 回头再说 (để lát nữa nói).",
    ],
    [
      "这台电脑我已经{1|用不着}了,如果你用得着的话就送给你吧。",
      "Zhè tái diànnǎo wǒ yǐjīng yòng bu zháo le, rúguǒ nǐ yòng de zháo de huà jiù sòng gěi nǐ ba.",
      "Chiếc máy tính này tôi không cần dùng nữa, nếu bạn cần thì tặng bạn.",
      "用不着 (không cần) ↔ 用得着 (cần). 如果…的话 = nếu…; 用得着 ở vế điều kiện. Hai dạng đối lập trong cùng một câu.",
    ],
    [
      "家里太乱了,{1|用不着}的东西就卖了吧。",
      "Jiālǐ tài luàn le, yòng bu zháo de dōngxi jiù mài le ba.",
      "Trong nhà bừa bộn quá, đồ không dùng đến thì bán đi.",
      "用不着的东西 = đồ không cần dùng đến; 用不着 làm định ngữ trước 的.",
    ],
    [
      "有什么意见你就好好儿说,{1|用不着}生这么大气。",
      "Yǒu shénme yìjiàn nǐ jiù hǎohāor shuō, yòng bu zháo shēng zhème dà qì.",
      "Có ý kiến gì thì bạn cứ nói cho tử tế, không cần phải giận lớn như vậy.",
      "用不着 + động từ = không cần/không đáng …; có thể thay bằng 不用/不必 (用不着 khẩu ngữ hơn).",
    ],
  ],
  [
    [
      "他平淡地说:“这些书都是你用得着的,{1|至于}钱,回头再说吧。”",
      "Tā píngdàn de shuō: “Zhèxiē shū dōu shì nǐ yòng de zháo de, zhìyú qián, huítóu zàishuō ba.”",
      "Anh ấy bình thản nói: “Những cuốn sách này đều là thứ bạn cần dùng, còn tiền thì lát nữa hãy nói.”",
      "至于 + 钱 (danh từ): chuyển sang đề tài mới “còn về tiền”, đứng đầu phân câu sau. Không đổi bằng 关于 vì 至于 mang nghĩa chuyển đề tài (còn về…).",
    ],
    [
      "我知道这是四川菜,{1|至于}怎么做的,我就不知道了。",
      "Wǒ zhīdào zhè shì Sìchuān cài, zhìyú zěnme zuò de, wǒ jiù bù zhīdào le.",
      "Tôi biết đây là món Tứ Xuyên, còn làm thế nào thì tôi không biết.",
      "至于 + 怎么做的 (cụm động từ/nghi vấn) làm đề tài mới, thường mang ý “phần này thì tôi không biết/không quan tâm”. Không thay bằng 对于 (对于 chỉ đối tượng, không chuyển đề tài).",
    ],
    [
      "这只是我的一点儿意见,{1|至于}你们赞成不赞成,那我就不管了。",
      "Zhè zhǐshì wǒ de yìdiǎnr yìjiàn, zhìyú nǐmen zànchéng bu zànchéng, nà wǒ jiù bù guǎn le.",
      "Đây chỉ là chút ý kiến của tôi, còn các bạn tán thành hay không thì tôi không quản.",
      "至于 + cả mệnh đề (你们赞成不赞成) làm đề tài mới; vế sau có 那 nối ý (“vậy thì…”).",
    ],
    [
      "听说山本病了,{1|至于}什么病,可能玛丽清楚,你去问问玛丽吧。",
      "Tīngshuō Shānběn bìng le, zhìyú shénme bìng, kěnéng Mǎlì qīngchu, nǐ qù wènwen Mǎlì ba.",
      "Nghe nói Yamamoto bị bệnh, còn bệnh gì thì có lẽ Mary rõ, bạn đi hỏi Mary đi.",
      "至于 + 什么病 (cụm nghi vấn) làm đề tài mới “còn về bệnh gì”; 可能 (có lẽ) chỉ khả năng, gần nghĩa 也许.",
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
            <div className="text-right">
              <button
                onClick={() => setShown({ ...shown, [i]: true })}
                className="mt-2 text-sm text-sky-700 hover:underline"
              >
                Xem đáp án
              </button>
            </div>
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
      {flat.map(([h, p, v, n], i) => (
        <Card key={i}>
          <div className="text-stone-800">
            {i + 1}. {v}
          </div>
          <div className="text-right">
            <button
              onClick={() => setOpen({ ...open, [i]: !open[i] })}
              className="mt-2 text-sm text-sky-700 hover:underline"
            >
              {open[i] ? "Ẩn đáp án" : "Xem đáp án"}
            </button>
          </div>
          {open[i] && (
            <div className="mt-1">
              <div className="text-lg text-stone-800">
                {h.replace(/\{1\|(.+?)\}/g, "$1")}
              </div>
              <div className="text-sm text-stone-500">{p}</div>
              {n && (
                <div className="mt-2 rounded-lg bg-sky-50 p-2 text-sm text-sky-800">
                  {n}
                </div>
              )}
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
                {s.n && (
                  <div className="mt-2 rounded-lg bg-sky-50 p-2 text-sm text-sky-800">
                    {s.n}
                  </div>
                )}
              </details>
            );
          })}
        </div>
      ))}
    </>
  );
}

// ===== 7-8-9. bt cô ChT =====
const BtDichTab = () => <BtDichT4 />;
const BtShiZaiDiQueTab = () => <BaiTapShiZaiDiQue />;
const BtYongBuZhaoTab = () => <BaiTapYongBuZhao />;

// ===== APP =====
const TABS: [string, () => JSX.Element][] = [
  ["注释 · 词语用法", ListTab],
  ["Trắc nghiệm", MCTab],
  ["Sắp xếp câu", OrdTab],
  ["Sửa câu sai", FixTab],
  ["Đặt từ", PlaceTab],
  ["Dịch", TrTab],
  ["BT dịch (t4)", BtDichTab],
  ["BT điền từ: “实在” 还是 “的确 (t4)", BtShiZaiDiQueTab],
  ["BT điền từ: 用不着 (t4)", BtYongBuZhaoTab],
];

export default function App() {
  const [t, setT] = useState(0);
  const Cur = TABS[t][1];
  return (
    <div className="min-h-screen text-stone-800">
      <div className="mx-auto">
        <h1 className="text-xl font-semibold">
          汉语教程 第三册上 · 第五课 注释 & 词语用法
        </h1>
        <p className="mb-4 text-sm text-stone-500">
          Luyện tập từ các câu ví dụ ở phần 注释 và 词语用法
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
