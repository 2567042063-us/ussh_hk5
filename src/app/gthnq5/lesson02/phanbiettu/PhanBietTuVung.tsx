type Entry = {
  word: string;
  pinyin: string;
  meaning: string;
  usage: string;
  zh: string;
  zhPinyin: string;
  vi: string;
};

type Group = {
  title: string;
  note?: string;
  entries: Entry[];
  tip: string;
};

const groups: Group[] = [
  {
    title: "收到 và 受到",
    entries: [
      {
        word: "收到",
        pinyin: "shōudào",
        meaning: "Nhận được",
        usage:
          "Nhận một thứ cụ thể: thư, quà, bưu kiện, tiền, tin nhắn, thông báo.",
        zh: "我收到了你寄来的包裹。",
        zhPinyin: "Wǒ shōudào le nǐ jì lái de bāoguǒ.",
        vi: "Tôi đã nhận được bưu kiện bạn gửi.",
      },
      {
        word: "受到",
        pinyin: "shòudào",
        meaning: "Được / bị / chịu",
        usage:
          "Nhận một tác động trừu tượng: ảnh hưởng, giúp đỡ, khen ngợi, chào đón, tổn thương, giáo dục.",
        zh: "他受到了大家的欢迎。",
        zhPinyin: "Tā shòudào le dàjiā de huānyíng.",
        vi: "Anh ấy được mọi người chào đón.",
      },
    ],
    tip: "收 là thu về một vật. 受 là chịu một tác động. Sau 收到 thường là đồ vật, sau 受到 thường là danh từ trừu tượng (影响、帮助、表扬、批评).",
  },
  {
    title: "翻来覆去 và 翻来翻去",
    entries: [
      {
        word: "翻来覆去",
        pinyin: "fān lái fù qù",
        meaning: "〔 người 〕 Trằn trọc; lặp đi lặp lại",
        usage:
          "Thành ngữ cố định. Dùng cho người trằn trọc trên giường, hoặc cho việc nghĩ, nói, làm một điều lặp đi lặp lại.",
        zh: "他一晚上翻来覆去,怎么也睡不着。",
        zhPinyin: "Tā yì wǎnshang fān lái fù qù, zěnme yě shuì bù zháo.",
        vi: "Cả đêm anh ấy trằn trọc, thế nào cũng không ngủ được.",
      },
      {
        word: "翻来翻去",
        pinyin: "fān lái fān qù",
        meaning: "〔 sự vật 〕 Lật qua lật lại; lục tới lục lui",
        usage:
          "Cách nói tự do, tả hành động lật hoặc lục một vật cụ thể (sách, túi, ngăn kéo) để tìm thứ gì đó.",
        zh: "我把书包翻来翻去,还是找不到手机。",
        zhPinyin: "Wǒ bǎ shūbāo fān lái fān qù, háishi zhǎo bú dào shǒujī.",
        vi: "Tôi lục đi lục lại cặp sách mà vẫn không tìm thấy điện thoại.",
      },
    ],
    tip: "Muốn nói “trằn trọc không ngủ” hoặc “nói đi nói lại” thì dùng 翻来覆去. Muốn tả động tác lật, lục đồ vật thì dùng 翻来翻去.",
  },
  {
    title: "时光 và 时间",
    entries: [
      {
        word: "时光",
        pinyin: "shíguāng",
        meaning: "Năm tháng; quãng thời gian",
        usage:
          "Sắc thái văn chương, hoài niệm, gắn với cảm xúc. Hay đi với 美好、快乐、童年、大学.",
        zh: "我们在大学度过了一段美好的时光。",
        zhPinyin: "Wǒmen zài dàxué dùguò le yí duàn měihǎo de shíguāng.",
        vi: "Chúng tôi đã trải qua quãng thời gian đẹp đẽ ở đại học.",
      },
      {
        word: "时间",
        pinyin: "shíjiān",
        meaning: "Thời gian; giờ giấc",
        usage:
          "Trung tính, đo đếm được: có rảnh không, mấy giờ, bao lâu, hạn chót.",
        zh: "你明天有时间吗?",
        zhPinyin: "Nǐ míngtiān yǒu shíjiān ma?",
        vi: "Ngày mai bạn có thời gian không?",
      },
    ],
    tip: "Không nói 你有时光吗. Mọi chuyện về lịch trình, rảnh hay bận đều dùng 时间. 时光 chỉ dùng khi nhìn lại quãng thời gian có cảm xúc.",
  },
  {
    title: "学到 và 学会",
    entries: [
      {
        word: "学到",
        pinyin: "xuédào",
        meaning: "Học được; học đến",
        usage:
          "Nhấn vào thu hoạch: học được kiến thức, kinh nghiệm, bài học. Cũng có nghĩa “học đến (bài, trang) nào”.",
        zh: "我在这次旅行中学到了很多东西。",
        zhPinyin: "Wǒ zài zhè cì lǚxíng zhōng xuédào le hěn duō dōngxi.",
        vi: "Trong chuyến đi này tôi học được rất nhiều điều.",
      },
      {
        word: "学会",
        pinyin: "xuéhuì",
        meaning: "Học xong và biết làm",
        usage:
          "Nhấn vào kết quả: đã thành thạo một kỹ năng, giờ làm được. Hay đi với bơi, lái xe, nấu ăn, nói tiếng nào đó.",
        zh: "她终于学会了骑自行车。",
        zhPinyin: "Tā zhōngyú xuéhuì le qí zìxíngchē.",
        vi: "Cuối cùng cô ấy đã biết đi xe đạp.",
      },
    ],
    tip: "学到 = thu được điều gì đó từ việc học. 学会 = giờ đã làm được. Học bơi xong thì nói 学会游泳; học được nhiều điều bổ ích thì nói 学到很多.",
  },
  {
    title: "基础, 基本 và 初级",
    entries: [
      {
        word: "基础",
        pinyin: "jīchǔ",
        meaning: "Nền tảng, cơ sở",
        usage:
          "Chủ yếu là danh từ: phần nền để xây tiếp lên trên. Hay đi với 打基础、有基础、基础好.",
        zh: "学语言要先打好基础。",
        zhPinyin: "Xué yǔyán yào xiān dǎhǎo jīchǔ.",
        vi: "Học ngôn ngữ phải xây nền tảng cho vững trước.",
      },
      {
        word: "基本",
        pinyin: "jīběn",
        meaning: "Cơ bản; về cơ bản",
        usage:
          "Tính từ hoặc phó từ: chủ yếu, thiết yếu; hoặc “gần như, đại thể” (基本完成、基本同意).",
        zh: "这个问题我基本明白了。",
        zhPinyin: "Zhège wèntí wǒ jīběn míngbai le.",
        vi: "Vấn đề này về cơ bản tôi đã hiểu.",
      },
      {
        word: "初级",
        pinyin: "chūjí",
        meaning: "Sơ cấp",
        usage:
          "Chỉ cấp độ thấp nhất trong thang bậc 初级、中级、高级. Hay đi với 班、课程、汉语.",
        zh: "我报了初级汉语班。",
        zhPinyin: "Wǒ bào le chūjí Hànyǔ bān.",
        vi: "Tôi đã đăng ký lớp tiếng Trung sơ cấp.",
      },
    ],
    tip: "基础 là cái nền. 基本 là mức độ “cơ bản, gần như”. 初级 là tên của một cấp độ. Trình độ “nền tảng chưa vững” là 基础不好, còn lớp dành cho người mới học là 初级班.",
  },
  {
    title: "跟别人交际 và 跟别人交往",
    note: "Hai cụm này dùng thay nhau được trong hầu hết trường hợp",
    entries: [
      {
        word: "交际",
        pinyin: "jiāojì",
        meaning: "Giao tiếp, xã giao",
        usage:
          "Thiên về kỹ năng ứng xử, giao thiệp trong xã hội. Hay gặp ở 善于交际、交际能力、社交.",
        zh: "他很会跟别人交际。",
        zhPinyin: "Tā hěn huì gēn biéren jiāojì.",
        vi: "Anh ấy rất biết giao tiếp với người khác.",
      },
      {
        word: "交往",
        pinyin: "jiāowǎng",
        meaning: "Qua lại, kết giao",
        usage:
          "Thiên về mối quan hệ qua lại, lâu dài giữa người với người. Còn có nghĩa “hẹn hò” khi nói về đôi nam nữ.",
        zh: "她不太愿意跟别人交往。",
        zhPinyin: "Tā bú tài yuànyì gēn biéren jiāowǎng.",
        vi: "Cô ấy không mấy muốn qua lại với người khác.",
      },
    ],
    tip: "Trong câu 跟别人交际 / 跟别人交往, nghĩa gần như giống nhau. Sự khác biệt chỉ rõ khi đứng riêng: 交际能力 (khả năng giao tiếp), còn 他们交往了三年 (họ hẹn hò ba năm) thì không thay bằng 交际 được.",
  },
];

export default function PhanBietTuVung() {
  return (
    <main className="min-h-screen scroll-smooth px-4 text-stone-800 sm:px-6">
      <div className="mx-auto">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            Phân biệt từ
          </h1>
          <p className="mt-2 max-w-prose text-stone-600">
            Sáu nhóm từ dễ nhầm, mỗi từ có cách dùng và câu ví dụ riêng.
          </p>
        </header>

        <nav
          aria-label="Các nhóm từ"
          className="sticky top-0 z-10 -mx-4 px-4 backdrop-blur sm:-mx-6 sm:px-6"
        >
          <ul className="flex gap-3 overflow-x-auto py-3">
            {groups.map((group, i) => (
              <li key={group.title} className="shrink-0">
                <a
                  href={`#nhom-${i}`}
                  className="ztai__zh text-sky-800 hover:text-yellow-600 dark:text-sky-300 dark:hover:text-yellow-400"
                >
                  {group.title.replace(/ và | và|, /g, " / ")}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12">
          {groups.map((group, i) => (
            <section
              key={group.title}
              id={`nhom-${i}`}
              aria-labelledby={`nhom-${i}-title`}
              className="scroll-mt-20"
            >
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2
                  id={`nhom-${i}-title`}
                  className="ztai__zh text-2xl font-semibold text-sky-900"
                >
                  {i + 1}. {group.title}
                </h2>
                {group.note && (
                  <span className="rounded-full border border-stone-300 bg-stone-100 px-3 py-0.5 text-sm text-stone-700">
                    {group.note}
                  </span>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-180 ztai__table w-full border-collapse text-left text-sm">
                  <thead className="bg-stone-200/70 text-stone-700">
                    <tr>
                      <th className="w-40 px-4 py-3 font-medium">Từ</th>
                      <th className="w-44 px-4 py-3 font-medium">Nghĩa</th>
                      <th className="w-50 px-4 py-3 font-medium">Dùng khi</th>
                      <th className="px-4 py-3 font-medium">Ví dụ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {group.entries.map((e) => (
                      <tr key={e.word} className="align-top">
                        <td className="px-4 py-4">
                          <div className="ztai__zh text-2xl text-stone-900">
                            {e.word}
                          </div>
                          <div className="text-stone-500">{e.pinyin}</div>
                        </td>
                        <td className="px-4 py-4 font-medium text-stone-800">
                          {e.meaning}
                        </td>
                        <td className="px-4 py-4 leading-relaxed text-stone-700">
                          {e.usage}
                        </td>
                        <td className="px-4 py-4 leading-relaxed">
                          <p className="font-serif text-base text-stone-900">
                            {e.zh}
                          </p>
                          <p className="text-stone-500">{e.zhPinyin}</p>
                          <p className="mt-1 text-stone-700">{e.vi}</p>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-stone-100">
                      <td
                        colSpan={4}
                        className="px-4 py-3 leading-relaxed text-stone-800"
                      >
                        {group.tip}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
