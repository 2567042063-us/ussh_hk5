import LessonLayout from "../../_components/LessonLayout";
import { lesson06 } from "../../_lessons/lesson06";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 06 - 语音" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson06}>
      <main className="px-3 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-3">
        <div className="inline-flex items-center gap-3 rounded-sm bg-stone-200 px-3 py-1.5">
          <span className="ztai__zh text-stone-600">五</span>
          <span className="rounded bg-stone-500 px-2 py-0.5 text-white">
            <span className="ztai__zh">语音</span>{" "}
            <span className="text-sm">Yǔyīn</span>{" "}
            <span className="text-sm">Phonetics</span>
          </span>
        </div>
        <div className="my-3 w-full opacity-80">
          <audio controls preload="none" className="lesson-audio h-10 w-full">
            <source
              src="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/06_lianxi.mp3"
              type="audio/mpeg"
            />
            Trình duyệt của bạn không hỗ trợ phát âm thanh.
          </audio>
        </div>

        <section>
          <h1 className="ztai__zh mb-1 text-2xl font-bold">(1) 辨音辨调</h1>
          <p className="mb-5 text-stone-500">
            Distinguish the pronunciations and tones
          </p>
          <div className="overflow-x-auto rounded-sm border border-stone-200 bg-white">
            {/* <table className="w-full text-left text-sm">
              <thead className="bg-stone-100 text-stone-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">左边</th>
                  <th className="px-4 py-3 font-semibold">Pinyin</th>
                  <th className="px-4 py-3 font-semibold">Tiếng Việt</th>
                  <th className="px-4 py-3 font-semibold">右边</th>
                  <th className="px-4 py-3 font-semibold">Pinyin</th>
                  <th className="px-4 py-3 font-semibold">Tiếng Việt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">其实</td>
                  <td className="px-4 py-3">qíshí</td>
                  <td className="px-4 py-3 text-stone-600">thực ra, kỳ thực</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">启事</td>
                  <td className="px-4 py-3">qǐshì</td>
                  <td className="px-4 py-3 text-stone-600">
                    thông báo, cáo thị
                  </td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">民航</td>
                  <td className="px-4 py-3">mínháng</td>
                  <td className="px-4 py-3 text-stone-600">
                    hàng không dân dụng
                  </td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">迷航</td>
                  <td className="px-4 py-3">míháng</td>
                  <td className="px-4 py-3 text-stone-600">
                    lạc đường, mất phương hướng
                  </td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">招手</td>
                  <td className="px-4 py-3">zhāo shǒu</td>
                  <td className="px-4 py-3 text-stone-600">vẫy tay</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">招收</td>
                  <td className="px-4 py-3">zhāoshōu</td>
                  <td className="px-4 py-3 text-stone-600">
                    tuyển sinh, chiêu mộ
                  </td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">地道</td>
                  <td className="px-4 py-3">dìdao</td>
                  <td className="px-4 py-3 text-stone-600">
                    thuần chất, chính cống
                  </td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">地道</td>
                  <td className="px-4 py-3">dìdào</td>
                  <td className="px-4 py-3 text-stone-600">đường hầm</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">熟悉</td>
                  <td className="px-4 py-3">shúxi</td>
                  <td className="px-4 py-3 text-stone-600">quen thuộc</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">梳洗</td>
                  <td className="px-4 py-3">shūxǐ</td>
                  <td className="px-4 py-3 text-stone-600">rửa mặt chải đầu</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">犹豫</td>
                  <td className="px-4 py-3">yóuyù</td>
                  <td className="px-4 py-3 text-stone-600">do dự</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">由于</td>
                  <td className="px-4 py-3">yóuyú</td>
                  <td className="px-4 py-3 text-stone-600">bởi vì, do</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">地面</td>
                  <td className="px-4 py-3">dìmiàn</td>
                  <td className="px-4 py-3 text-stone-600">mặt đất</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">体面</td>
                  <td className="px-4 py-3">tǐmiàn</td>
                  <td className="px-4 py-3 text-stone-600">
                    thể diện, đàng hoàng
                  </td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">打听</td>
                  <td className="px-4 py-3">dǎting</td>
                  <td className="px-4 py-3 text-stone-600">hỏi thăm, dò la</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">大厅</td>
                  <td className="px-4 py-3">dàtīng</td>
                  <td className="px-4 py-3 text-stone-600">đại sảnh</td>
                </tr>
              </tbody>
            </table> */}
          </div>
        </section>

        {/* <section>
          <h2 className="ztai__zh mb-1 mt-3 text-2xl font-bold">(2) 朗读</h2>
          <p className="mb-5 text-stone-500">Read out the following idioms</p>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">入乡随俗</p>
              <p className="mt-2 text-sm text-stone-500">rùxiāng-suísú</p>
              <p className="mt-1 text-sm text-stone-600">nhập gia tùy tục</p>
            </article>
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">事在人为</p>
              <p className="mt-2 text-sm text-stone-500">shìzàirénwéi</p>
              <p className="mt-1 text-sm text-stone-600">
                sự việc do con người tạo nên
              </p>
            </article>
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">熟能生巧</p>
              <p className="mt-2 text-sm text-stone-500">shúnéngshēngqiǎo</p>
              <p className="mt-1 text-sm text-stone-600">quen tay hay việc</p>
            </article>
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">勤能补拙</p>
              <p className="mt-2 text-sm text-stone-500">qínnéngbǔzhuō</p>
              <p className="mt-1 text-sm text-stone-600">
                cần cù bù thông minh
              </p>
            </article>
            <article className="col-span-1 rounded-sm border border-stone-200 bg-white p-6 text-center lg:col-span-2">
              <p className="ztai__zh text-2xl leading-loose">
                己所不欲，勿施于人。
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Jǐsuǒbúyù, wùshīyúrén.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Điều gì mình không muốn thì đừng làm cho người khác.
              </p>
            </article>
          </div>
        </section> */}
      </main>
    </LessonLayout>
  );
}
