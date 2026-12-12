"use client";

import { useState } from "react";

const questions = [
  {
    sentence: "他已经 ______ 帮我搬家了。",
    pinyin: "Tā yǐjīng ______ bāng wǒ bānjiā le.",
    answer: "答应",
    translation: "Anh ấy đã đồng ý giúp tôi chuyển nhà.",
    explanation:
      "答应 nhấn mạnh việc nhận lời giúp đỡ hoặc chấp nhận làm một việc theo lời nhờ vả của người khác.",
  },
  {
    sentence: "我 ______ 你的意见。",
    pinyin: "Wǒ ______ nǐ de yìjiàn.",
    answer: "同意",
    translation: "Tôi đồng ý với ý kiến của bạn.",
    explanation:
      "意见 (ý kiến) là đối tượng được tán thành, vì vậy sử dụng 同意.",
  },
  {
    sentence: "妈妈 ______ 给我买一部手机。",
    pinyin: "Māma ______ gěi wǒ mǎi yí bù shǒujī.",
    answer: "答应",
    translation: "Mẹ đồng ý mua cho tôi một chiếc điện thoại.",
    explanation:
      "Đây là hành động nhận lời thực hiện một việc được đề nghị. Vì vậy dùng 答应.",
  },
  {
    sentence: "他不 ______ 我的请求。",
    pinyin: "Tā bù ______ wǒ de qǐngqiú.",
    answer: "答应",
    translation: "Anh ấy không nhận lời đề nghị của tôi.",
    explanation:
      "请求 (lời đề nghị / lời nhờ vả) thường kết hợp với 答应 khi muốn nói nhận lời hoặc từ chối lời đề nghị.",
  },
  {
    sentence: "我 ______ 这个计划。",
    pinyin: "Wǒ ______ zhège jìhuà.",
    answer: "同意",
    translation: "Tôi đồng ý với kế hoạch này.",
    explanation:
      "计划 (kế hoạch) là đối tượng được chấp thuận, vì vậy dùng 同意.",
  },
  {
    sentence: "老师 ______ 我们提前下课。",
    pinyin: "Lǎoshī ______ wǒmen tíqián xiàkè.",
    answer: "同意",
    translation: "Giáo viên đồng ý cho chúng tôi tan học sớm.",
    explanation:
      "同意 + người + động từ: đồng ý cho ai làm việc gì. Ở đây là giáo viên chấp thuận đề xuất của học sinh.",
  },
  {
    sentence: "爸爸不同意我一个人去旅行。",
    pinyin: "Bàba bù tóngyì wǒ yí ge rén qù lǚxíng.",
    answer: "同意",
    translation: "Bố không đồng ý cho tôi đi du lịch một mình.",
    explanation:
      "同意 cũng có thể dùng với mệnh đề phía sau để diễn tả việc chấp thuận hoặc không chấp thuận một hành động.",
  },
  {
    sentence: "大家都 ______ 这个决定。",
    pinyin: "Dàjiā dōu ______ zhège juédìng.",
    answer: "同意",
    translation: "Mọi người đều đồng ý với quyết định này.",
    explanation:
      "决定 (quyết định) là đối tượng được tán thành, vì vậy dùng 同意.",
  },
];

export default function DayingTongyiLesson() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const question = questions[current];
  const isCorrect = selected === question.answer;
  const isLast = current === questions.length - 1;

  const nextQuestion = () => {
    if (isLast) {
      setCurrent(0);
      setSelected(null);
      return;
    }

    setCurrent((prev) => prev + 1);
    setSelected(null);
  };

  return (
    <section className="space-y-6">
      {/* So sánh trực tiếp */}
      <div>
        <div className="mb-3 mt-6 text-lg font-semibold text-gray-900">
          <h2 className="relative inline-block">
            <span className="pl-3 pr-5">
              <span className="mr-2">2.</span>
              So sánh<span className="ztai__zh mx-1 text-2xl">
                {" "}
                答应
              </span> và <span className="ztai__zh mx-1 text-2xl">同意</span>
            </span>
            <span className="bg-linear-to-r bg-size-[160%_auto] absolute -bottom-1 left-0 h-0.5 w-full from-sky-400 via-yellow-400 to-sky-400" />
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 text-sm">
            <thead className="bg-sky-50">
              <tr>
                <th className="border border-gray-200 p-2 text-left">
                  Tiêu chí
                </th>
                <th className="ztai__zh border border-gray-200 p-2 text-left text-2xl">
                  答应
                </th>
                <th className="ztai__zh border border-gray-200 p-2 text-left text-2xl">
                  同意
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 p-2 font-medium">
                  Nghĩa chính
                </td>
                <td className="border border-gray-200 p-2">Nhận lời, hứa</td>
                <td className="border border-gray-200 p-2">
                  Đồng ý, tán thành
                </td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2 font-medium">
                  Trọng tâm
                </td>
                <td className="border border-gray-200 p-2">
                  Chấp nhận làm một việc
                </td>
                <td className="border border-gray-200 p-2">
                  Chấp thuận ý kiến, đề xuất hoặc kế hoạch
                </td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2 font-medium">
                  Sắc thái
                </td>
                <td className="border border-gray-200 p-2">
                  Khẩu ngữ, mang tính cá nhân
                </td>
                <td className="border border-gray-200 p-2">
                  Trung tính, có phần trang trọng hơn
                </td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2 font-medium">
                  Phủ định
                </td>
                <td className="ztai__zh border border-gray-200 p-2 text-2xl">
                  不答应
                </td>
                <td className="ztai__zh border border-gray-200 p-2 text-2xl">
                  不同意
                </td>
              </tr>

              <tr>
                <td className="border border-gray-200 p-2 font-medium">
                  Ví dụ
                </td>
                <td className="border border-gray-200 p-2">
                  <div>
                    <p className="ztai__zh text-2xl">我答应了他的请求。</p>
                    <p className="ztai__vi text-sm text-gray-600">
                      Tôi đã nhận lời yêu cầu của anh ấy.
                    </p>
                  </div>
                </td>
                <td className="border border-gray-200 p-2">
                  <div className="border-t border-sky-100 pt-3">
                    <p className="ztai__zh text-2xl">我同意了他的意见。</p>
                    <p className="ztai__vi text-sm text-gray-600">
                      Tôi đã đồng ý với ý kiến của anh ấy.
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 rounded-sm bg-gray-50 p-3">
          <p className="mb-2 font-semibold">Lưu ý:</p>
          <p className="ztai__zh text-2xl">我答应帮他。</p>
          <p className="ztai__zh text-2xl">我同意帮他。</p>
          <p className="mt-1 text-sm text-gray-600">
            Cả hai đều có thể hiểu là “Tôi đồng ý giúp anh ấy”, nhưng 答应 tự
            nhiên hơn khi nói về việc nhận lời giúp đỡ.
          </p>
        </div>
      </div>

      {/* Bài tập */}
      <div>
        <div className="mb-3 font-semibold text-gray-900">
          <p className="text-xl">Bài tập nhỏ</p>
        </div>

        <div className="rounded-sm border border-gray-200 bg-white p-4">
          {/* Tiến trình */}
          <div className="mb-5 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              Câu hỏi {current + 1}/{questions.length}
            </span>
            <span className="text-sm font-medium text-sky-600">
              {Math.round(((current + 1) / questions.length) * 100)}%
            </span>
          </div>

          <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-sky-500 transition-all duration-300"
              style={{
                width: `${((current + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          {/* Câu hỏi */}
          <div className="mb-5">
            <p className="mb-3 text-sm text-gray-500">
              Chọn từ thích hợp điền vào chỗ trống:
            </p>

            <p className="ztai__zh text-center text-2xl font-semibold leading-relaxed text-gray-900">
              {question.sentence}
            </p>

            <p className="ztai__py mt-2 text-center text-sm text-gray-500">
              {question.pinyin}
            </p>
          </div>

          {/* Đáp án */}
          <div className="grid grid-cols-2 gap-3">
            {["答应", "同意"].map((option) => {
              const isSelected = selected === option;
              const isAnswer = question.answer === option;

              let style =
                "border-gray-200 bg-white hover:border-sky-400 hover:bg-sky-50";

              if (selected !== null && isAnswer) {
                style = "border-green-500 bg-green-50 text-green-700";
              } else if (isSelected && !isCorrect) {
                style = "border-red-400 bg-red-50 text-red-600";
              } else if (selected !== null) {
                style = "border-gray-200 bg-gray-50 text-gray-400";
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => setSelected(option)}
                  className={`ztai__zh rounded-sm border-2 px-4 py-2 text-xl font-semibold transition ${style}`}
                >
                  {option}
                  {selected !== null && isAnswer && (
                    <span className="ml-2 text-sm">✓</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Giải thích sau khi chọn */}
          {selected !== null && (
            <div
              className={`mt-5 rounded-sm border p-4 ${
                isCorrect
                  ? "border-green-200 bg-green-50"
                  : "border-red-200 bg-red-50"
              }`}
            >
              <p
                className={`mb-2 font-semibold ${
                  isCorrect ? "text-green-700" : "text-red-700"
                }`}
              >
                {isCorrect ? "✓ Chính xác!" : "✗ Chưa chính xác!"}
              </p>

              {!isCorrect && (
                <p className="mb-2 text-sm text-gray-700">
                  Đáp án đúng:{" "}
                  <span className="font-semibold text-green-700">
                    {question.answer}
                  </span>
                </p>
              )}

              <p className="ztai__vi mb-2 text-sm text-gray-700">
                {question.translation}
              </p>

              <div className="border-t border-gray-200/70 pt-3">
                <p className="mb-1 text-sm font-semibold text-gray-800">
                  Giải thích:
                </p>
                <p className="text-sm leading-relaxed text-gray-700">
                  {question.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Nút Next */}
          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs text-gray-400">
              {selected === null
                ? "Hãy chọn một đáp án"
                : `${current + 1} / ${questions.length} câu`}
            </span>

            <button
              type="button"
              disabled={selected === null}
              onClick={nextQuestion}
              className="rounded-sm bg-sky-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {isLast ? "Làm lại ↻" : "Next →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
