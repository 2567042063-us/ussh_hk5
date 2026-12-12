import LessonLayout from "../../_components/LessonLayout";
import { lesson06 } from "../../_lessons/lesson06";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - 练习-词语" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06}>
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
          <table className="ztai__table w-full border-collapse text-left">
            <tbody className="divide-y divide-stone-200">
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一脸警惕</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yì liǎn jǐngtì
                  </p>
                  <p className="mt-1 text-sm">vẻ mặt cảnh giác</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一脸汗</p>
                  <p className="ztai__py text-sm text-stone-500">yì liǎn hàn</p>
                  <p className="mt-1 text-sm">mặt đầy mồ hôi</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">一身汗</p>
                  <p className="ztai__py text-sm text-stone-500">yì shēn hàn</p>
                  <p className="mt-1 text-sm">người đầy mồ hôi</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">真正的朋友</p>
                  <p className="ztai__py text-sm text-stone-500">
                    zhēnzhèng de péngyou
                  </p>
                  <p className="mt-1 text-sm">người bạn thực sự</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">真正的友谊</p>
                  <p className="ztai__py text-sm text-stone-500">
                    zhēnzhèng de yǒuyì
                  </p>
                  <p className="mt-1 text-sm">tình bạn thực sự</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">真正好吃</p>
                  <p className="ztai__py text-sm text-stone-500">
                    zhēnzhèng hǎochī
                  </p>
                  <p className="mt-1 text-sm">thực sự ngon</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">有些意外</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yǒuxiē yìwài
                  </p>
                  <p className="mt-1 text-sm">hơi bất ngờ</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">有些犹豫</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yǒuxiē yóuyù
                  </p>
                  <p className="mt-1 text-sm">hơi do dự</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">有些尴尬</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yǒuxiē gāngà
                  </p>
                  <p className="mt-1 text-sm">hơi ngượng ngùng</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">分享收获的喜悦</p>
                  <p className="ztai__py text-sm text-stone-500">
                    fēnxiǎng shōuhuò de xǐyuè
                  </p>
                  <p className="mt-1 text-sm">chia sẻ niềm vui thu hoạch</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">分享胜利的喜悦</p>
                  <p className="ztai__py text-sm text-stone-500">
                    fēnxiǎng shènglì de xǐyuè
                  </p>
                  <p className="mt-1 text-sm">chia sẻ niềm vui chiến thắng</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">分享成功的喜悦</p>
                  <p className="ztai__py text-sm text-stone-500">
                    fēnxiǎng chénggōng de xǐyuè
                  </p>
                  <p className="mt-1 text-sm">chia sẻ niềm vui thành công</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">结了许多葡萄</p>
                  <p className="ztai__py text-sm text-stone-500">
                    jié le xǔduō pútao
                  </p>
                  <p className="mt-1 text-sm">kết nhiều nho</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">结了很多苹果</p>
                  <p className="ztai__py text-sm text-stone-500">
                    jié le hěn duō píngguǒ
                  </p>
                  <p className="mt-1 text-sm">kết nhiều táo</p>
                </td>
                <td className="w-1/3 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">结了很多枣</p>
                  <p className="ztai__py text-sm text-stone-500">
                    jié le hěn duō zǎo
                  </p>
                  <p className="mt-1 text-sm">kết nhiều táo tàu</p>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </LessonLayout>
  );
}
