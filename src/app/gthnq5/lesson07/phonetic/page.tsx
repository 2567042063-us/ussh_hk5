import LessonLayout from "../../_components/LessonLayout";
import { lesson07 } from "../../_lessons/lesson07";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - 语音" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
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
              src="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/07_lianxi.mp3"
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
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">成语</td>
                  <td className="px-4 py-3">chéngyǔ</td>
                  <td className="px-4 py-3 text-stone-600">thành ngữ</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">衬衣</td>
                  <td className="px-4 py-3">chènyī</td>
                  <td className="px-4 py-3 text-stone-600">áo sơ mi</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">一齐</td>
                  <td className="px-4 py-3">yìqí</td>
                  <td className="px-4 py-3 text-stone-600">
                    cùng nhau, đồng thời
                  </td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">一起</td>
                  <td className="px-4 py-3">yìqǐ</td>
                  <td className="px-4 py-3 text-stone-600">cùng nhau</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">从前</td>
                  <td className="px-4 py-3">cóngqián</td>
                  <td className="px-4 py-3 text-stone-600">
                    trước đây, ngày xưa
                  </td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">存钱</td>
                  <td className="px-4 py-3">cún qián</td>
                  <td className="px-4 py-3 text-stone-600">tiết kiệm tiền</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">顾客</td>
                  <td className="px-4 py-3">gùkè</td>
                  <td className="px-4 py-3 text-stone-600">khách hàng</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">骨科</td>
                  <td className="px-4 py-3">gǔkē</td>
                  <td className="px-4 py-3 text-stone-600">khoa xương khớp</td>
                </tr>
                <tr>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">其中</td>
                  <td className="px-4 py-3">qízhōng</td>
                  <td className="px-4 py-3 text-stone-600">trong đó</td>
                  <td className="ztai__zh p-3 px-4 py-3 text-2xl">期中</td>
                  <td className="px-4 py-3">qīzhōng</td>
                  <td className="px-4 py-3 text-stone-600">giữa kỳ</td>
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
              <p className="ztai__zh text-2xl leading-loose">百闻不如一见。</p>
              <p className="mt-2 text-sm text-stone-500">
                Bǎi wén bùrú yí jiàn.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Trăm nghe không bằng một thấy.
              </p>
            </article>
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">
                初生牛犊不怕虎。
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Chū shēng niúdú bú pà hǔ.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Trâu mới sinh không sợ hổ (Trẻ người non dạ).
              </p>
            </article>
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">
                人怕出名猪怕壮。
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Rén pà chū míng zhū pà zhuàng.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Người sợ nổi danh, lợn sợ béo (Nổi danh thường lắm thị phi).
              </p>
            </article>
            <article className="rounded-sm border border-stone-200 bg-white p-6 text-center">
              <p className="ztai__zh text-2xl leading-loose">
                情人眼里出西施。
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Qíngrén yǎnli chū Xīshī.
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Trong mắt người tình hóa Tây Thi (Tình nhân trong mắt hóa Tây
                Thi).
              </p>
            </article>
          </div>
        </section>
      </main>
    </LessonLayout>
  );
}
