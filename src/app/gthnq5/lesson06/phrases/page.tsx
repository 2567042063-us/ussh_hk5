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
        {/*
        <section className="mt-3">
          <table className="ztai__table w-full border-collapse text-left">
            <tbody className="divide-y divide-stone-200">
              <tr className="divide-x divide-stone-200">
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">邀请朋友</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yāoqǐng péngyou
                  </p>
                  <p className="mt-1 text-sm">mời bạn bè</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">邀请客人</p>
                  <p className="ztai__py text-sm text-stone-500">
                    yāoqǐng kèrén
                  </p>
                  <p className="mt-1 text-sm">mời khách</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">热情邀请</p>
                  <p className="ztai__py text-sm text-stone-500">
                    rèqíng yāoqǐng
                  </p>
                  <p className="mt-1 text-sm">nhiệt tình mời</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">受到邀请</p>
                  <p className="ztai__py text-sm text-stone-500">
                    shòudào yāoqǐng
                  </p>
                  <p className="mt-1 text-sm">nhận được lời mời</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">说得平淡</p>
                  <p className="ztai__py text-sm text-stone-500">
                    shuō de píngdàn
                  </p>
                  <p className="mt-1 text-sm">nói một cách nhạt nhẽo</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">生活平淡</p>
                  <p className="ztai__py text-sm text-stone-500">
                    shēnghuó píngdàn
                  </p>
                  <p className="mt-1 text-sm">cuộc sống bình lặng</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">平淡地说</p>
                  <p className="ztai__py text-sm text-stone-500">
                    píngdàn de shuō
                  </p>
                  <p className="mt-1 text-sm">nói một cách bình thản</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">过得很平淡</p>
                  <p className="ztai__py text-sm text-stone-500">
                    guò de hěn píngdàn
                  </p>
                  <p className="mt-1 text-sm">sống rất bình lặng</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">发现问题</p>
                  <p className="ztai__py text-sm text-stone-500">
                    fāxiàn wèntí
                  </p>
                  <p className="mt-1 text-sm">phát hiện vấn đề</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">发现错误</p>
                  <p className="ztai__py text-sm text-stone-500">
                    fāxiàn cuòwù
                  </p>
                  <p className="mt-1 text-sm">phát hiện lỗi sai</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">发现变化</p>
                  <p className="ztai__py text-sm text-stone-500">
                    fāxiàn biànhuà
                  </p>
                  <p className="mt-1 text-sm">phát hiện sự thay đổi</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">发现新问题</p>
                  <p className="ztai__py text-sm text-stone-500">
                    fāxiàn xīn wèntí
                  </p>
                  <p className="mt-1 text-sm">phát hiện vấn đề mới</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">准备考试</p>
                  <p className="ztai__py text-sm text-stone-500">
                    zhǔnbèi kǎoshì
                  </p>
                  <p className="mt-1 text-sm">chuẩn bị thi</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">准备午饭</p>
                  <p className="ztai__py text-sm text-stone-500">
                    zhǔnbèi wǔfàn
                  </p>
                  <p className="mt-1 text-sm">chuẩn bị bữa trưa</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">准备出发</p>
                  <p className="ztai__py text-sm text-stone-500">
                    zhǔnbèi chūfā
                  </p>
                  <p className="mt-1 text-sm">chuẩn bị xuất phát</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">没有准备</p>
                  <p className="ztai__py text-sm text-stone-500">
                    méiyǒu zhǔnbèi
                  </p>
                  <p className="mt-1 text-sm">không có sự chuẩn bị</p>
                </td>
              </tr>
              <tr className="divide-x divide-stone-200">
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">跟他打交道</p>
                  <p className="ztai__py text-sm text-stone-500">
                    gēn tā dǎ jiāodào
                  </p>
                  <p className="mt-1 text-sm">giao thiệp với anh ấy</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">好打交道</p>
                  <p className="ztai__py text-sm text-stone-500">
                    hǎo dǎ jiāodào
                  </p>
                  <p className="mt-1 text-sm">dễ giao thiệp</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">不好打交道</p>
                  <p className="ztai__py text-sm text-stone-500">
                    bù hǎo dǎ jiāodào
                  </p>
                  <p className="mt-1 text-sm">khó giao thiệp</p>
                </td>
                <td className="w-1/4 px-4 py-3 align-top">
                  <p className="ztai__zh text-xl">常打交道</p>
                  <p className="ztai__py text-sm text-stone-500">
                    cháng dǎ jiāodào
                  </p>
                  <p className="mt-1 text-sm">thường xuyên giao thiệp</p>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
         */}
      </main>
    </LessonLayout>
  );
}
