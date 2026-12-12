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
            <table className="w-full text-left text-sm">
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
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">葡萄</td>
                  <td className="px-4 py-3">pútao</td>
                  <td className="px-4 py-3 text-stone-600">nho</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">辅导</td>
                  <td className="px-4 py-3">fǔdǎo</td>
                  <td className="px-4 py-3 text-stone-600">
                    phụ đạo, hướng dẫn
                  </td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">生意</td>
                  <td className="px-4 py-3">shēngyi</td>
                  <td className="px-4 py-3 text-stone-600">
                    kinh doanh, buôn bán
                  </td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">生疑</td>
                  <td className="px-4 py-3">shēng yí</td>
                  <td className="px-4 py-3 text-stone-600">
                    nảy sinh nghi ngờ
                  </td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">收获</td>
                  <td className="px-4 py-3">shōuhuò</td>
                  <td className="px-4 py-3 text-stone-600">
                    thu hoạch, gặt hái
                  </td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">售货</td>
                  <td className="px-4 py-3">shòu huò</td>
                  <td className="px-4 py-3 text-stone-600">bán hàng</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">意外</td>
                  <td className="px-4 py-3">yìwài</td>
                  <td className="px-4 py-3 text-stone-600">bất ngờ, tai nạn</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">以外</td>
                  <td className="px-4 py-3">yǐwài</td>
                  <td className="px-4 py-3 text-stone-600">
                    ngoài ra, trở lên
                  </td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">真正</td>
                  <td className="px-4 py-3">zhēnzhèng</td>
                  <td className="px-4 py-3 text-stone-600">
                    chân chính, thực sự
                  </td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">真诚</td>
                  <td className="px-4 py-3">zhēnchéng</td>
                  <td className="px-4 py-3 text-stone-600">chân thành</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="ztai__zh mb-1 mt-3 text-2xl font-bold">(2) 朗读</h2>
          <p className="mb-5 text-stone-500">Read out the following sayings</p>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">
                不经一事，不长一智。
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Bù jīng yí shì, bù zhǎng yí zhì.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Không trải qua một việc, không thêm được một trí tuệ.
              </p>
            </article>
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">
                不比不知道，一比吓一跳。
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Bù bǐ bù zhīdào, yì bǐ xià yí tiào.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Không so không biết, vừa so liền giật mình.
              </p>
            </article>
            <article className="col-span-1 rounded-sm border border-stone-200 bg-white p-6 text-center lg:col-span-2">
              <p className="ztai__zh text-2xl leading-loose">
                无求到处人情好，
                <br />
                不饮随它酒价高。
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Wú qiú dàochù rénqíng hǎo,
                <br />
                Bù yǐn suí tā jiǔjià gāo.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Không cầu cạnh thì ở đâu tình người cũng tốt,
                <br />
                Không uống thì mặc kệ giá rượu cao.
              </p>
            </article>
          </div>
        </section>
      </main>
    </LessonLayout>
  );
}
