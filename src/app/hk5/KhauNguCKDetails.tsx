const topics = [
  { zh: "学习汉语的目标", vi: "Mục tiêu học tiếng Hán" },
  { zh: "一次难忘的购物经历", vi: "Một trải nghiệm mua sắm khó quên" },
  {
    zh: "说说你这个假期的计划",
    vi: "Nói về kế hoạch của bạn trong kỳ nghỉ này",
  },
  {
    zh: "说说你所在城市的季节特点",
    vi: "Nói về đặc điểm các mùa ở thành phố bạn sống",
  },
  { zh: "传统节日的习俗", vi: "Phong tục của các ngày lễ truyền thống" },
  { zh: "你的一个生活小习惯", vi: "Một thói quen nhỏ trong cuộc sống của bạn" },
  {
    zh: "你和父母之间的一次观念差异",
    vi: "Một lần khác biệt quan điểm giữa bạn và bố mẹ",
  },
  {
    zh: "说说你心中生活什么最重要",
    vi: "Nói về điều gì quan trọng nhất trong cuộc sống theo suy nghĩ của bạn",
  },
];

const lessonGrammar = [
  {
    lesson: "第十一课",
    items: ["越来越……", "越……越……", "动词 + 着"],
  },
  { lesson: "第十二课", items: ["“把”字句"] },
  { lesson: "第十三课", items: ["“被”字句"] },
  { lesson: "第十四课", items: ["“被 / 叫 / 让”字句"] },
  {
    lesson: "第十五课",
    items: ["动词 + 得 / 不 + 了", "动词 + 得 / 不 + 下", "……"],
  },
  {
    lesson: "第十六课",
    items: ["动词 + 得 / 不 + 动", "动词 + 得 / 不 + 住", "……"],
  },
  {
    lesson: "第十七课",
    items: ["动词 + 下来 / 下去", "动词 + 出来", "动词 + 起来", "……"],
  },
  {
    lesson: "第十八课",
    items: ["什么……什么……", "怎么……怎么……", "哪儿……哪儿……", "哪……哪……"],
  },
  {
    lesson: "第十九课",
    items: ["立即", "叫做", "连……也 / 都……"],
  },
  {
    lesson: "第二十课",
    items: ["没 + 动词……吗？", "不是……吗？", "认为", "不小心"],
  },
];

const lessonWords = [
  {
    lesson: "第一课",
    items: ["终于", "一切", "果然", "只好", "对于", "多半", "一下子"],
  },
  { lesson: "第二课", items: ["表示", "分别", "适应", "就是"] },
  {
    lesson: "第三课",
    items: ["动词 + 上", "动词 + 下", "多么", "也许", "总是", "向往", "充满"],
  },
  { lesson: "第四课", items: ["不过", "简直", "从不"] },
  {
    lesson: "第五课",
    items: [
      "提起",
      "其实",
      "实在（副词 / 形容词）",
      "用得着",
      "用不着",
      "至于",
      "没准儿",
      "不一定",
      "不仅仅",
      "再也",
      "再 + 动词",
      "又（副词）",
    ],
  },
  {
    lesson: "第六课",
    items: ["半……不……", "不料", "竟然", "只是", "只好", "并不"],
  },
  { lesson: "第七课", items: ["根本（副词）", "为了", "其中", "一齐", "原来"] },
];

const connectors = [
  "一边……一边……",
  "又……又……",
  "既……又……",
  "既然……就 / 也……",
  "一……就……",
  "先……再……然后……最后……",
  "只要……就……",
  "只有……才……",
  "要是……就……",
  "如果……就……",
  "虽然……但是……",
  "不但……而且……",
  "不管……也 / 都……",
];

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-md border border-sky-100 bg-sky-50 px-2.5 py-1 text-sm text-sky-900"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export default function KhauNguCKDetails() {
  // const [showTopics, setShowTopics] = useState(true);
  // const [showGrammar, setShowGrammar] = useState(true);
  // const [showWords, setShowWords] = useState(true);
  // const [showConnectors, setShowConnectors] = useState(true);

  return (
    <section
      id="ck-khau-ngu-15-01-details"
      className="mt-2 space-y-5 border-t border-stone-200 pt-6"
    >
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
            CUỐI KỲ
          </span>
          <span className="text-sm text-stone-500">Khẩu ngữ SC2 · 15/01</span>
        </div>
      </header>

      <div className="space-y-3">
        <div className="">
          <p className="text-sm font-medium tracking-wide text-stone-500">
            <span className="uppercase">Hình thức </span>
            <span className="mt-1 font-semibold text-rose-600">
              mỗi CÁ NHÂN
            </span>
          </p>

          <p className="ml-5 mt-1 text-sm text-stone-600">
            · Bốc thăm 01 chủ đề.
          </p>
          <p className="ml-5 mt-1 text-sm text-stone-600">
            · Trình bày khoảng 3–5 phút.
          </p>
        </div>

        <div className="">
          <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
            ↳ Phần trình bày chủ đề{" "}
            <span className="text-md font-semibold text-fuchsia-700">
              7 điểm
            </span>
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Nội dung: <strong>3đ</strong>{" "}
            <span className="mx-3 text-gray-500">• ˕ •</span> Ngữ pháp:{" "}
            <strong>2đ</strong>{" "}
            <span className="mx-3 text-gray-500">• ˕ •</span> Diễn đạt:{" "}
            <strong>2đ</strong> (ngữ âm + lưu loát).
          </p>
        </div>
        <div className="">
          <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
            ↳ Phần bốc thăm đặt 02 câu{" "}
            <span className="text-md font-semibold text-fuchsia-700">
              2 điểm
            </span>
          </p>
          <p className="ml-5 mt-1 text-sm text-stone-600">· Mỗi câu 1.0 điểm</p>
          <p className="ml-5 mt-1 text-sm text-stone-600">
            · Đk: đúng kết câu ngữ pháp
          </p>
        </div>

        <div className="">
          <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
            ↳ Phần hỏi đáp{" "}
            <span className="text-md font-semibold text-fuchsia-700">
              1 điểm
            </span>
          </p>
          <p className="ml-5 mt-1 text-sm text-stone-600">
            · Phản xạ ứng biến: sinh viên trả lời câu hỏi của GV
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4">
        <h3 className="font-semibold text-amber-950">Lưu ý khi ôn tập</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-amber-950/90">
          <li>
            Phần trình bày cần chú ý nội dung, ngữ pháp, ngữ âm và độ lưu loát.
          </li>
          <li>Phần đặt câu cần kết cấu ngữ pháp chính xác.</li>
          <li>Đề thi triển khai chi tiết dựa trên 8 chủ đề dưới đây.</li>
        </ul>
      </div>

      <section className="space-y-3">
        <h3 className="font-semibold text-stone-900">8 chủ đề nói</h3>

        <table className="ztai__table w-full">
          <tbody>
            <tr>
              <th>#</th>
              <th>Chủ đề</th>
              <th>Nghĩa</th>
            </tr>

            {[
              {
                zh: "学习汉语的目标",
                py: "Xuéxí Hànyǔ de mùbiāo",
                vi: "Mục tiêu học tiếng Hán",
                gk: true,
              },
              {
                zh: "一次难忘的购物经历",
                py: "Yí cì nánwàng de gòuwù jīnglì",
                vi: "Một trải nghiệm mua sắm khó quên",
                gk: true,
              },
              {
                zh: "说说你这个假期的计划",
                py: "Shuōshuo nǐ zhège jiàqī de jìhuà",
                vi: "Kế hoạch của bạn trong kỳ nghỉ này",
                gk: true,
              },
              {
                zh: "说说你所在城市的季节特点",
                py: "Shuōshuo nǐ suǒzài chéngshì de jìjié tèdiǎn",
                vi: "Đặc điểm các mùa ở thành phố bạn sống",
                gk: true,
              },
              {
                zh: "传统节日的习俗",
                py: "Chuántǒng jiérì de súxí",
                vi: "Phong tục của các ngày lễ truyền thống",
                gk: false,
              },
              {
                zh: "你的一个生活小习惯",
                py: "Nǐ de yí ge shēnghuó xiǎo xíguàn",
                vi: "Một thói quen nhỏ trong cuộc sống của bạn",
                gk: false,
              },
              {
                zh: "你和父母之间的一次观念差异",
                py: "Nǐ hé fùmǔ zhījiān de yí cì guānniàn chāyì",
                vi: "Một lần khác biệt quan điểm giữa bạn và bố mẹ",
                gk: false,
              },
              {
                zh: "说说你心中生活什么最重要",
                py: "Shuōshuo nǐ xīnzhōng shēnghuó shénme zuì zhòngyào",
                vi: "Điều gì quan trọng nhất trong cuộc sống theo suy nghĩ của bạn",
                gk: false,
              },
            ].map((topic, index) => (
              <tr key={topic.zh}>
                <td>{index + 1}</td>
                <td>
                  <span className="ztai__zh text-xl leading-[1.55]">
                    {topic.zh}
                  </span>
                  <br />
                  <small>{topic.py}</small>

                  {topic.gk && (
                    <div className="mt-1">
                      <span className="inline-block rounded-sm bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                        Giống GK
                      </span>
                    </div>
                  )}
                </td>
                <td>{topic.vi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </section>
  );
}
