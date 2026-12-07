"use client";

import { useState } from "react";

const closenessLevels = [
  {
    rank: "1. Gần gũi nhất",
    zh: "家人",
    py: "jiārén",
    vi: "Người nhà",
    className: "bg-rose-50 border-rose-200",
    rankClass: "text-rose-600",
    wordClass: "text-rose-700",
  },
  {
    rank: "2. Ruột thịt / Sâu nặng",
    zh: "亲人",
    py: "qīnrén",
    vi: "Người thân",
    className: "bg-amber-50 border-amber-200",
    rankClass: "text-amber-700",
    wordClass: "text-amber-700",
  },
  {
    rank: "3. Quan hệ họ tộc",
    zh: "亲戚",
    py: "qīnqi",
    vi: "Họ hàng",
    className: "bg-emerald-50 border-emerald-200",
    rankClass: "text-emerald-700",
    wordClass: "text-emerald-700",
  },
  {
    rank: "4. Quen biết xã giao",
    zh: "熟人",
    py: "shúrén",
    vi: "Người quen",
    className: "bg-sky-50 border-sky-200",
    rankClass: "text-sky-700",
    wordClass: "text-sky-700",
  },
  {
    rank: "5. Không quen biết",
    zh: "陌生人",
    py: "mòshēngrén",
    vi: "Người lạ",
    className: "bg-slate-100 border-slate-300",
    rankClass: "text-slate-500",
    wordClass: "text-slate-700",
  },
];

const terms = [
  {
    zh: "家人",
    py: "jiārén",
    meaning: "Người nhà, thành viên trong gia đình",
    badge: "Gia đình hạt nhân",
    // accent: "border-rose-500",
    pinyinClass: "text-rose-600",
    badgeClass: "bg-rose-100 text-rose-700",
    description:
      "Chỉ những thành viên sống chung dưới một mái nhà hoặc thuộc gia đình trực hệ gần gũi nhất (bố mẹ, vợ/chồng, con cái, anh chị em ruột). Từ này thiên về phạm vi sinh hoạt chung và đơn vị gia đình.",
    sentence: "周末我喜欢和家人一起吃饭。",
    romanization: "Zhōumò wǒ xǐhuān hé jiārén yīqǐ chīfàn.",
    translation: "Cuối tuần tôi thích ăn cơm cùng người nhà.",
  },
  {
    zh: "亲人",
    py: "qīnrén",
    meaning: "Người thân, người ruột thịt",
    badge: "Giàu tình cảm",
    // accent: "border-amber-500",
    pinyinClass: "text-amber-600",
    badgeClass: "bg-amber-100 text-amber-700",
    description:
      "Chỉ người có quan hệ huyết thống gần gũi (bố mẹ, con cái, anh chị em, ông bà) hoặc người không cùng máu mủ nhưng thương yêu, gắn bó như ruột thịt. Mang sắc thái cảm xúc sâu nặng, thiêng liêng (hay dùng trong văn viết, chia ly, nhớ nhung).",
    sentence: "虽然没有血缘关系，但我一直把她当亲人。",
    romanization:
      "Suīrán méiyǒu xuèyuán guānxì, dàn wǒ yīzhí bǎ tā dāng qīnrén.",
    translation:
      "Tuy không có quan hệ máu mủ, nhưng tôi luôn coi cô ấy như người thân.",
  },
  {
    zh: "亲戚",
    py: "qīnqi",
    meaning: "Họ hàng, bà con thân thích",
    badge: "Họ tộc nội/ngoại",
    // accent: "border-emerald-500",
    pinyinClass: "text-emerald-600",
    badgeClass: "bg-emerald-100 text-emerald-700",
    description:
      "Chỉ những người có quan hệ họ hàng bên nội hoặc bên ngoại do huyết thống hoặc hôn nhân tạo thành (cô, dì, chú, bác, cậu, mợ, anh em họ...). Mang tính khách quan, chỉ vai vế họ tộc, không nhất thiết phải thân thiết về mặt tình cảm.",
    sentence: "过年的时候，我们要去拜访很多亲戚。",
    romanization: "Guònián de shíhou, wǒmen yào qù bàifǎng hěnduō qīnqi.",
    translation: "Vào dịp Tết, chúng tôi phải đi thăm hỏi rất nhiều họ hàng.",
  },
  {
    zh: "熟人",
    py: "shúrén",
    meaning: "Người quen",
    badge: "Quan hệ xã hội",
    // accent: "border-sky-500",
    pinyinClass: "text-sky-600",
    badgeClass: "bg-sky-100 text-sky-700",
    description:
      "Chỉ người từng gặp gỡ, biết mặt biết tên hoặc có qua lại trong xã hội (hàng xóm, đồng nghiệp cũ, bạn của bạn...), nhưng chưa đạt đến mức bạn thân (朋友 / 好朋友) và không có quan hệ họ hàng.",
    sentence: "这家店是我熟人开的，我们可以打折。",
    romanization: "Zhè jiā diàn shì wǒ shúrén kāi de, wǒmen kěyǐ dǎzhé.",
    translation:
      "Cửa hàng này là do người quen của tôi mở, chúng ta có thể được giảm giá.",
  },
  {
    zh: "陌生人",
    py: "mòshēngrén",
    meaning: "Người lạ, người xa lạ",
    badge: "Trái nghĩa với 熟人",
    // accent: "border-slate-500",
    pinyinClass: "text-slate-600",
    badgeClass: "bg-slate-200 text-slate-700",
    description:
      "Chỉ những người hoàn toàn không quen biết, chưa từng gặp mặt hay tiếp xúc trước đây. Ngoài ra cũng có thể dùng theo nghĩa bóng để chỉ hai người từng thân thiết nhưng nay trở nên xa cách như người dưng.",
    sentence: "不要轻易相信陌生人的话。",
    romanization: "Bùyào qīngyì xiāngxìn mòshēngrén de huà.",
    translation: "Đừng dễ dàng tin lời của người lạ.",
  },
];

const comparisonRows = [
  [
    "Đối tượng chính",
    "Thành viên cùng một nhà (bố mẹ, vợ/chồng, con cái).",
    "Người ruột thịt trực hệ, hoặc người thương yêu như máu mủ.",
    "Họ hàng bên nội/ngoại (cô, dì, chú, bác, anh em họ...).",
  ],
  [
    "Sắc thái biểu cảm",
    "Trung tính, đời thường, ấm áp.",
    "Rất giàu tình cảm, sâu sắc, đôi khi mang tính văn chương.",
    "Khách quan, thiên về danh xưng và thứ bậc họ tộc.",
  ],
  [
    "Mở rộng nghĩa",
    'Có thể gọi đồng nghiệp/cộng đồng thân thiết là "家人们".',
    "Có thể dùng cho người ngoài nhưng thân như ruột thịt.",
    "Không dùng cho người ngoài (bắt buộc có quan hệ họ hàng/hôn nhân).",
  ],
];

const quiz = [
  {
    id: "q1",
    prompt:
      "1. 小时候爸妈不在家，都是邻居王阿姨照顾我，对我来说她就像_______一样。",
    options: ["亲戚", "亲人", "陌生人"],
    answer: 1,
    explanation:
      "Chính xác! Cô hàng xóm không có quan hệ máu mủ nhưng chăm sóc như ruột thịt nên dùng 亲人 (người thân).",
  },
  {
    id: "q2",
    prompt: "2. 我只是在电梯里经常见到他，算不上朋友，顶多是个_______。",
    options: ["熟人", "家人", "亲戚"],
    answer: 0,
    explanation:
      "Chính xác! Chỉ gặp trong thang máy và quen mặt chứ chưa phải bạn thân thì gọi là 熟人 (người quen).",
  },
  {
    id: "q3",
    prompt: "3. 明天我表哥结婚，远方的_______都赶来参加婚礼了。",
    options: ["陌生人", "熟人", "亲戚"],
    answer: 2,
    explanation:
      "Chính xác! Đám cưới anh họ có bà con họ hàng từ phương xa tới dự nên dùng 亲戚 (họ hàng).",
  },
];

export default function DistinguishWords() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  return (
    <div className="text-slate-800 antialiased">
      {/* <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-500 px-4 py-10 text-white shadow-md md:py-12"> */}
      <header>
        <div className="mx-auto max-w-5xl text-center">
          <span className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            Từ vựng tiếng Trung • Các mối quan hệ
          </span>
          <h1 className="ztai__zh mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            Phân Biệt: 家人 • 亲人 • 亲戚 • 熟人 • 陌生人
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-indigo-600 md:text-base">
            Hướng dẫn chi tiết cách dùng, sắc thái tình cảm, mức độ thân thiết
            và ví dụ thực tế của 5 nhóm từ chỉ mối quan hệ phổ biến trong tiếng
            Trung.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:space-y-3 md:py-10">
        <section className="w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
          <h2 className="mb-2 mt-3 flex items-center gap-2 text-xl font-bold text-slate-900">
            {/* <span className="inline-block h-6 w-2 rounded-full bg-indigo-600" /> */}
            Thang đo mức độ gần gũi &amp; tình cảm
          </h2>
          <p className="mb-6 text-sm text-slate-500">
            Sắp xếp theo thứ tự giảm dần về độ gắn kết tình cảm và sự gần gũi
            trong đời sống hàng ngày:
          </p>

          <div className="grid grid-cols-1 gap-3 text-center sm:grid-cols-2 lg:grid-cols-5">
            {closenessLevels.map((item) => (
              <div
                key={item.zh}
                className={`rounded-xl border p-4 ${item.className}`}
              >
                <div
                  className={`mb-1 text-xs font-bold uppercase ${item.rankClass}`}
                >
                  {item.rank}
                </div>
                <div
                  className={`ztai__zh text-2xl font-bold ${item.wordClass}`}
                >
                  {item.zh}
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  {item.py} • {item.vi}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 space-y-6">
          <h2 className="mt-3 flex items-center gap-2 text-xl font-bold text-slate-900">
            <span className="inline-block h-6 w-1 bg-sky-600" />
            Phân tích chi tiết từng từ vựng
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {terms.map((term) => (
              <article
                key={term.zh}
                // w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50
                className={`rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50 ${term.zh === "陌生人" ? "md:col-span-2" : ""}`}
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="ztai__zh text-3xl font-bold text-slate-900">
                        {term.zh}
                      </span>
                      <span className={`font-semibold ${term.pinyinClass}`}>
                        {term.py}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-slate-500">
                      Nghĩa: {term.meaning}
                    </p>
                  </div>
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${term.badgeClass}`}
                  >
                    {term.badge}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-slate-700">
                  {term.description}
                </p>
                <div className="space-y-1 rounded-sm border border-slate-100 bg-slate-50 p-3.5 text-sm">
                  <p className="ztai__zh font-medium text-slate-900">
                    {term.sentence}
                  </p>
                  <p className="text-xs italic text-slate-500">
                    {term.romanization}
                  </p>
                  <p className="text-xs text-slate-700">→ {term.translation}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
          <div className="border-b border-slate-200 pb-5 md:pb-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
              {/* <span className="inline-block h-6 w-2 rounded-full bg-rose-500" /> */}
              Bảng phân biệt nhanh: 家人 vs 亲人 vs 亲戚
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ba từ này dễ gây nhầm lẫn nhất vì đều dịch na ná là &quot;người
              thân / người nhà&quot; trong tiếng Việt.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="ztai__table w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-100 text-xs uppercase tracking-wider text-slate-700">
                  <th className="px-6 py-3.5 font-semibold">Tiêu chí</th>
                  <th className="px-6 py-3.5 font-semibold text-rose-700">
                    家人 (jiārén)
                  </th>
                  <th className="px-6 py-3.5 font-semibold text-amber-700">
                    亲人 (qīnrén)
                  </th>
                  <th className="px-6 py-3.5 font-semibold text-emerald-700">
                    亲戚 (qīnqi)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {comparisonRows.map(([criterion, ...values]) => (
                  <tr key={criterion} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {criterion}
                    </td>
                    {values.map((value, index) => (
                      <td key={index} className="px-6 py-4">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mt-6 space-y-6">
          <h2 className="mt-3 flex items-center gap-2 text-xl font-bold text-slate-900">
            <span className="inline-block h-6 w-1 bg-sky-600" />
            <span className="ztai__zh text-3xl font-bold text-slate-900">
              走动
            </span>{" "}
            (zǒudòng) và{" "}
            <span className="ztai__zh text-3xl font-bold text-slate-900">
              走亲戚
            </span>{" "}
            (zǒu qīnqi)
          </h2>

          <table className="ztai__table w-full border-collapse text-left">
            <thead>
              <tr className="ztai__zh bg-slate-100 text-2xl uppercase tracking-wider text-slate-700">
                <th>走动 </th>
                <th>走亲戚 </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              <tr>
                <td>
                  Qua lại, thăm hỏi, duy trì mối quan hệ xã giao (bạn bè, đồng
                  nghiệp, đối tác, họ hàng...)
                </td>
                <td>Đi thăm hỏi họ hàng, bà con thân thích.</td>
              </tr>
              <tr>
                <td>
                  Bất kỳ ai (bạn bè, hàng xóm, cấp trên, họ hàng...) hoặc không
                  có đối tượng (chỉ việc đi bộ).
                </td>
                <td>Bắt buộc là họ hàng (亲戚).</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="mt-6 rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50">
          <h2 className="mb-1 text-xl font-bold text-indigo-950">
            Luyện tập nhanh (Điền từ thích hợp)
          </h2>
          <p className="mb-6 text-sm text-indigo-700">
            Chọn từ đúng nhất để điền vào chỗ trống:
          </p>

          <div className="space-y-4">
            {quiz.map((question) => {
              const selected = answers[question.id];
              const isCorrect = selected === question.answer;

              return (
                <div
                  key={question.id}
                  className="rounded-sm border border-indigo-100 bg-white p-4"
                >
                  <p className="mb-3 text-sm font-medium text-slate-800">
                    {question.prompt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {question.options.map((option, index) => {
                      const correctChoice =
                        selected !== undefined && index === question.answer;
                      const wrongChoice =
                        selected === index && index !== question.answer;
                      const answerClass = correctChoice
                        ? "border-emerald-500 bg-emerald-100 font-semibold text-emerald-800"
                        : wrongChoice
                          ? "border-rose-500 bg-rose-100 text-rose-800"
                          : "border-slate-200 hover:bg-slate-50";

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setAnswers((current) => ({
                              ...current,
                              [question.id]: index,
                            }))
                          }
                          className={`ztai__zh rounded-lg border px-3 py-1.5 text-sm ${answerClass}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {selected !== undefined && (
                    <p
                      className={`mt-2 text-xs font-medium ${
                        isCorrect ? "text-emerald-600" : "text-rose-600"
                      }`}
                      role="status"
                    >
                      {isCorrect
                        ? question.explanation
                        : "Chưa đúng rồi, bạn thử chọn lại nhé!"}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-slate-200 py-8 text-center text-xs text-slate-400">
        Tài liệu học từ vựng tiếng Trung • Thiết kế với Tailwind CSS
      </footer>
    </div>
  );
}
