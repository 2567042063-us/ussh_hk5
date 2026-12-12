import LessonLayout from "../../_components/LessonLayout";
import { lesson07 } from "../../_lessons/lesson07";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - 练习-词语" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
      <main className="px-3 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-3">
        <div className="inline-flex items-center gap-3 rounded-sm bg-stone-200 px-3 py-1.5">
          <span className="ztai__zh text-stone-600">五</span>
          <span className="rounded bg-stone-500 px-2 py-0.5 text-white">
            <span className="ztai__zh">词语</span>{" "}
            <span className="text-sm">Cíyǔ</span>{" "}
            <span className="text-sm">Read out the following phrases</span>
          </span>
        </div>

        <section className="mt-3">
          {/* Bảng chính 6 hàng đầu tiên */}
          <table className="ztai__table w-full table-fixed border-collapse text-left">
            <tbody className="divide-y divide-stone-200">
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一齐唱</p>
                  <p className="ztai__py text-sm text-stone-500">yìqí chàng</p>
                  <p className="mt-1 text-sm">cùng hát</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一齐走</p>
                  <p className="ztai__py text-sm text-stone-500">yìqí zǒu</p>
                  <p className="mt-1 text-sm">cùng đi</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一齐读</p>
                  <p className="ztai__py text-sm text-stone-500">yìqí dú</p>
                  <p className="mt-1 text-sm">cùng đọc</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">听得入迷</p>
                  <p className="ztai__py text-sm text-stone-500">
                    tīng de rùmí
                  </p>
                  <p className="mt-1 text-sm">nghe say mê</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">看得入迷</p>
                  <p className="ztai__py text-sm text-stone-500">kàn de rùmí</p>
                  <p className="mt-1 text-sm">xem say mê</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">学得入迷</p>
                  <p className="ztai__py text-sm text-stone-500">xué de rùmí</p>
                  <p className="mt-1 text-sm">học say mê</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">任何人</p>
                  <p className="ztai__py text-sm text-stone-500">rènhé rén</p>
                  <p className="mt-1 text-sm">bất kỳ ai</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">任何事情</p>
                  <p className="ztai__py text-sm text-stone-500">
                    rènhé shìqing
                  </p>
                  <p className="mt-1 text-sm">bất kỳ việc gì</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">任何地方</p>
                  <p className="ztai__py text-sm text-stone-500">
                    rènhé dìfang
                  </p>
                  <p className="mt-1 text-sm">bất kỳ nơi nào</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">根本问题</p>
                  <p className="ztai__py text-sm text-stone-500">
                    gēnběn wèntí
                  </p>
                  <p className="mt-1 text-sm">vấn đề cơ bản</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">根本解决</p>
                  <p className="ztai__py text-sm text-stone-500">
                    gēnběn jiějué
                  </p>
                  <p className="mt-1 text-sm">giải quyết triệt để</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">根本不可能</p>
                  <p className="ztai__py text-sm text-stone-500">
                    gēnběn bù kěnéng
                  </p>
                  <p className="mt-1 text-sm">căn bản là không thể</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">无比锋利</p>
                  <p className="ztai__py text-sm text-stone-500">wúbǐ fēnglì</p>
                  <p className="mt-1 text-sm">vô cùng sắc bén</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">无比高兴</p>
                  <p className="ztai__py text-sm text-stone-500">
                    wúbǐ gāoxìng
                  </p>
                  <p className="mt-1 text-sm">vô cùng vui mừng</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">无比幸福</p>
                  <p className="ztai__py text-sm text-stone-500">wúbǐ xìngfú</p>
                  <p className="mt-1 text-sm">vô cùng hạnh phúc</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">混不下去了</p>
                  <p className="ztai__py text-sm text-stone-500">
                    hùn bú xiàqù le
                  </p>
                  <p className="mt-1 text-sm">không thể trụ nổi nữa</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">说不下去了</p>
                  <p className="ztai__py text-sm text-stone-500">
                    shuō bú xiàqù le
                  </p>
                  <p className="mt-1 text-sm">không thể nói tiếp được nữa</p>
                </td>
                <td className="w-1/3 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">学不下去了</p>
                  <p className="ztai__py text-sm text-stone-500">
                    xué bú xiàqù le
                  </p>
                  <p className="mt-1 text-sm">không thể học tiếp được nữa</p>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Bảng phụ cho 2 cụm từ cuối cùng để chia đôi 50-50 */}
          <table className="ztai__table mt-0 w-full table-fixed border-collapse border-t border-stone-200 text-left">
            <tbody>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/2 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一句话也说不出来</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yí jù huà yě shuō bù chūlái
                  </p>
                  <p className="mt-1 text-sm">một câu cũng không nói ra được</p>
                </td>
                <td className="w-1/2 break-words px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一个句子也想不出来</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yí ge jùzi yě xiǎng bù chūlái
                  </p>
                  <p className="mt-1 text-sm">
                    một câu cũng không nghĩ ra được
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </LessonLayout>
  );
}
