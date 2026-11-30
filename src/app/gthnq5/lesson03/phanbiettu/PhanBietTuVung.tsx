export default function PhanBietTuVung() {
  return (
    <main className="px-4 text-stone-800 sm:px-6">
      <header className="mb-2">
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
          Phân biệt từ
        </h1>
        <div
          aria-label="Các nhóm từ"
          className="sticky top-0 z-10 -mx-4 px-4 backdrop-blur sm:-mx-6 sm:px-6"
        >
          <div className="flex items-center gap-2">
            <span className="max-w-prose text-stone-600">4 cặp từ:</span>
            <nav aria-label="Mục lục" className="flex flex-wrap gap-2">
              <a
                href="#p1"
                className="ztai__zh text-sky-800 hover:text-yellow-600 dark:text-sky-300 dark:hover:text-yellow-400"
              >
                显得 / 看起来
              </a>
              <a
                href="#p2"
                className="ztai__zh text-sky-800 hover:text-yellow-600 dark:text-sky-300 dark:hover:text-yellow-400"
              >
                使 / 让
              </a>
              <a
                href="#p3"
                className="ztai__zh text-sky-800 hover:text-yellow-600 dark:text-sky-300 dark:hover:text-yellow-400"
              >
                想起 / 想起来
              </a>
              <a
                href="#p4"
                className="ztai__zh text-sky-800 hover:text-yellow-600 dark:text-sky-300 dark:hover:text-yellow-400"
              >
                经历 / 经验
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* <!-- Tóm tắt nhanh --> */}
      <section aria-labelledby="quick" className="mb-5">
        {/* <h2
          id="quick"
          className="mb-3 text-lg font-semibold text-slate-900 dark:text-white"
        >
          Nhớ nhanh
        </h2> */}
        <div className="overflow-x-auto rounded-sm border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="min-w-160 w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Cặp từ
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-medium text-indigo-700 dark:text-indigo-300"
                >
                  Từ thứ nhất
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-medium text-amber-700 dark:text-amber-300"
                >
                  Từ thứ hai
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <th scope="row" className="ztai__zh px-4 py-3 text-2xl">
                  显得 / 看起来
                </th>
                <td className="px-4 py-3">
                  Bộc lộ ra một đặc điểm (do hoàn cảnh, so sánh)
                </td>
                <td className="px-4 py-3">
                  Nhìn rồi phán đoán, đứng đầu câu được
                </td>
              </tr>
              <tr>
                <th scope="row" className="ztai__zh px-4 py-3 text-2xl">
                  使 / 让
                </th>
                <td className="px-4 py-3">
                  Chỉ có nghĩa “khiến”, trang trọng, văn viết
                </td>
                <td className="px-4 py-3">
                  “Khiến” + “bảo, cho phép, nhường”, khẩu ngữ
                </td>
              </tr>
              <tr>
                <th scope="row" className="ztai__zh px-4 py-3 text-2xl">
                  想起 / 想起来
                </th>
                <td className="px-4 py-3">
                  Nghĩ tới, nhớ tới (thường kèm tân ngữ)
                </td>
                <td className="px-4 py-3">
                  Nhớ ra được, có dạng 想不起来; hoặc “nghĩ lại thì…”
                </td>
              </tr>
              <tr>
                <th scope="row" className="ztai__zh px-4 py-3 text-2xl">
                  经历 / 经验
                </th>
                <td className="px-4 py-3">Chuyện đã trải qua</td>
                <td className="px-4 py-3">Kinh nghiệm rút ra được</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* <!-- 1. 显得 / 看起来 --> */}
      <section aria-labelledby="p1" className="mb-5">
        <h2 id="p1" className="ztai__zh text-2xl text-sky-900 dark:text-white">
          显得 và 看起来
        </h2>
        <div className="overflow-x-auto rounded-sm border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="min-w-180 w-full border-collapse text-left text-sm leading-relaxed">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th scope="col" className="w-28 px-4 py-4">
                  <span className="sr-only">Tiêu chí</span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-indigo-600 bg-indigo-50 px-4 py-4 dark:border-indigo-400 dark:bg-indigo-950/50"
                >
                  <span className="ztai__zh text-xl font-bold text-indigo-800 dark:text-indigo-200">
                    显得
                  </span>
                  <span className="ml-2 font-normal text-indigo-700 dark:text-indigo-300">
                    xiǎnde
                  </span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-amber-600 bg-amber-50 px-4 py-4 dark:border-amber-400 dark:bg-amber-950/40"
                >
                  <span className="ztai__zh text-xl font-bold text-amber-800 dark:text-amber-200">
                    看起来
                  </span>
                  <span className="ml-2 font-normal text-amber-700 dark:text-amber-300">
                    kànqǐlái
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 align-top dark:divide-slate-800">
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Nghĩa
                </th>
                <td className="px-4 py-3">
                  Trông có vẻ, để lộ ra một đặc điểm nào đó, thường do hoàn cảnh
                  hoặc sự so sánh.
                </td>
                <td className="px-4 py-3">
                  Nhìn bề ngoài thì thấy, đưa ra phán đoán dựa trên quan sát.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Cấu trúc
                </th>
                <td className="px-4 py-3">
                  Chủ ngữ + 显得 + tính từ / cụm tính từ. Không đứng đầu câu.
                </td>
                <td className="px-4 py-3">
                  Đứng đầu câu hoặc sau chủ ngữ; theo sau có thể là tính từ hoặc
                  cả một câu.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Ví dụ
                </th>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">他穿西装显得很精神。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Anh ấy mặc vest trông rất phong độ.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">房间里东西少，显得很宽敞。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Trong phòng ít đồ nên trông rộng rãi.
                    </span>
                  </p>
                </td>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">他看起来很累。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Anh ấy trông có vẻ mệt.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">看起来要下雨了。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Có vẻ sắp mưa rồi.
                    </span>
                  </p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Lỗi hay gặp
                </th>
                <td className="px-4 py-3">
                  <p className="ztai__zh text-rose-700 dark:text-rose-400">
                    ✗ 显得要下雨了。
                  </p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">
                    显得 không dùng để phán đoán sự việc sắp xảy ra.
                  </p>
                </td>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                  Dùng được ở hầu hết chỗ 显得 dùng, nhưng 显得 nhấn mạnh đặc
                  điểm “lộ ra” rõ hơn.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* <!-- 2. 使 / 让 --> */}
      <section aria-labelledby="p2" className="mb-5">
        <h2 id="p2" className="ztai__zh text-2xl text-sky-900 dark:text-white">
          使 và 让
        </h2>
        <div className="overflow-x-auto rounded-sm border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="min-w-180 w-full border-collapse text-left text-sm leading-relaxed">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th scope="col" className="w-28 px-4 py-4">
                  <span className="sr-only">Tiêu chí</span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-indigo-600 bg-indigo-50 px-4 py-4 dark:border-indigo-400 dark:bg-indigo-950/50"
                >
                  <span className="ztai__zh text-xl font-bold text-indigo-800 dark:text-indigo-200">
                    使
                  </span>
                  <span className="ml-2 font-normal text-indigo-700 dark:text-indigo-300">
                    shǐ
                  </span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-amber-600 bg-amber-50 px-4 py-4 dark:border-amber-400 dark:bg-amber-950/40"
                >
                  <span className="ztai__zh text-xl font-bold text-amber-800 dark:text-amber-200">
                    让
                  </span>
                  <span className="ml-2 font-normal text-amber-700 dark:text-amber-300">
                    ràng
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 align-top dark:divide-slate-800">
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Nghĩa
                </th>
                <td className="px-4 py-3">
                  Khiến cho. Chỉ mang nghĩa gây ra kết quả.
                </td>
                <td className="px-4 py-3">
                  Khiến cho; bảo, sai ai làm gì; cho phép; nhường.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Văn phong
                </th>
                <td className="px-4 py-3">
                  Trang trọng, hay gặp trong văn viết. Chủ ngữ thường là sự
                  việc, nguyên nhân.
                </td>
                <td className="px-4 py-3">
                  Khẩu ngữ, dùng được cả trong văn viết. Chủ ngữ có thể là
                  người.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Ví dụ
                </th>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">这个消息使我很高兴。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Tin này khiến tôi rất vui.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">改革使经济快速发展。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Cải cách làm kinh tế phát triển nhanh.
                    </span>
                  </p>
                </td>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">这件事让我很感动。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Chuyện này khiến tôi rất cảm động.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">妈妈让我早点回家。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Mẹ bảo tôi về nhà sớm.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">让我想想。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Để tôi nghĩ đã.
                    </span>
                  </p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Lỗi hay gặp
                </th>
                <td className="px-4 py-3">
                  <p className="ztai__zh text-rose-700 dark:text-rose-400">
                    ✗ 妈妈使我早点回家。
                  </p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">
                    使 không có nghĩa “bảo, sai, cho phép”.
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-slate-500 dark:text-slate-400">
                    Khi cần nghĩa “bảo, cho phép” thì chỉ dùng 让 (hoặc 叫).
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* <!-- 3. 想起 / 想起来 --> */}
      <section aria-labelledby="p3" className="mb-5">
        <h2 id="p3" className="ztai__zh text-2xl text-sky-900 dark:text-white">
          想起 và 想起来
        </h2>
        <div className="overflow-x-auto rounded-sm border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm leading-relaxed">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th scope="col" className="w-28 px-4 py-4">
                  <span className="sr-only">Tiêu chí</span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-indigo-600 bg-indigo-50 px-4 py-4 dark:border-indigo-400 dark:bg-indigo-950/50"
                >
                  <span className="ztai__zh text-xl font-bold text-indigo-800 dark:text-indigo-200">
                    想起
                  </span>
                  <span className="ml-2 font-normal text-indigo-700 dark:text-indigo-300">
                    xiǎngqǐ
                  </span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-amber-600 bg-amber-50 px-4 py-4 dark:border-amber-400 dark:bg-amber-950/40"
                >
                  <span className="ztai__zh text-xl font-bold text-amber-800 dark:text-amber-200">
                    想起来
                  </span>
                  <span className="ml-2 font-normal text-amber-700 dark:text-amber-300">
                    xiǎng qǐlái
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 align-top dark:divide-slate-800">
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Nghĩa
                </th>
                <td className="px-4 py-3">
                  Nghĩ tới, nhớ tới một người hoặc một việc.
                </td>
                <td className="px-4 py-3">
                  Nhớ ra được (một điều đã quên). Ngoài ra còn nghĩa “nghĩ lại
                  thì…”.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Cấu trúc
                </th>
                <td className="px-4 py-3">
                  想起 + tân ngữ (người, việc, kỷ niệm).
                </td>
                <td className="px-4 py-3">
                  Thường đứng một mình: 想起来了. Có dạng khả năng 想得起来 /
                  想不起来. Tân ngữ có thể chen vào giữa: 想起他来了.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Ví dụ
                </th>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">我想起一件事。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Tôi chợt nhớ ra một chuyện.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">
                      看到这张照片，我想起了小时候。
                    </span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Nhìn tấm ảnh này, tôi nhớ tới hồi nhỏ.
                    </span>
                  </p>
                </td>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">我想起来了！</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Tôi nhớ ra rồi!
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">他的名字我怎么也想不起来。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Tên anh ấy tôi nghĩ mãi không nhớ ra.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">想起来真好笑。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Nghĩ lại thấy buồn cười thật.
                    </span>
                  </p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Mẹo
                </th>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                  Có tân ngữ rõ ràng ngay sau thì ưu tiên 想起.
                </td>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                  Muốn nói “nhớ ra rồi / không nhớ ra” thì dùng 想起来 /
                  想不起来.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* <!-- 4. 经历 / 经验 --> */}
      <section aria-labelledby="p4" className="mb-5">
        <h2 id="p4" className="ztai__zh text-2xl text-sky-900 dark:text-white">
          经历 và 经验
        </h2>
        <div className="overflow-x-auto rounded-sm border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm leading-relaxed">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th scope="col" className="w-28 px-4 py-4">
                  <span className="sr-only">Tiêu chí</span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-indigo-600 bg-indigo-50 px-4 py-4 dark:border-indigo-400 dark:bg-indigo-950/50"
                >
                  <span className="ztai__zh text-xl font-bold text-indigo-800 dark:text-indigo-200">
                    经历
                  </span>
                  <span className="ml-2 font-normal text-indigo-700 dark:text-indigo-300">
                    jīnglì
                  </span>
                </th>
                <th
                  scope="col"
                  className="border-l-4 border-amber-600 bg-amber-50 px-4 py-4 dark:border-amber-400 dark:bg-amber-950/40"
                >
                  <span className="ztai__zh text-xl font-bold text-amber-800 dark:text-amber-200">
                    经验
                  </span>
                  <span className="ml-2 font-normal text-amber-700 dark:text-amber-300">
                    jīngyàn
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 align-top dark:divide-slate-800">
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Từ loại
                </th>
                <td className="px-4 py-3">
                  Động từ (trải qua) và danh từ (quãng đời, trải nghiệm đã qua).
                </td>
                <td className="px-4 py-3">
                  Danh từ (kinh nghiệm). Cũng có thể là động từ nhưng rất ít
                  gặp.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Nghĩa
                </th>
                <td className="px-4 py-3">
                  Những sự việc cụ thể đã xảy ra với bản thân, tốt hay xấu đều
                  được.
                </td>
                <td className="px-4 py-3">
                  Hiểu biết, kỹ năng tích lũy được từ thực tiễn, dùng được cho
                  lần sau.
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Ví dụ
                </th>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">他经历了很多困难。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Anh ấy đã trải qua rất nhiều khó khăn.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">这段经历让我成长了很多。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Quãng trải nghiệm này giúp tôi trưởng thành nhiều.
                    </span>
                  </p>
                </td>
                <td className="space-y-2 px-4 py-3">
                  <p>
                    <span className="ztai__zh">他有丰富的工作经验。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Anh ấy có nhiều kinh nghiệm làm việc.
                    </span>
                  </p>
                  <p>
                    <span className="ztai__zh">我缺乏带团队的经验。</span>
                    <br />
                    <span className="text-slate-500 dark:text-slate-400">
                      Tôi thiếu kinh nghiệm dẫn dắt nhóm.
                    </span>
                  </p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Lỗi hay gặp
                </th>
                <td className="px-4 py-3">
                  <p className="text-slate-500 dark:text-slate-400">
                    Dùng khi kể lại chuyện đã xảy ra:{" "}
                    <span className="ztai__zh">童年经历</span> (trải nghiệm thời
                    thơ ấu), <span className="ztai__zh">经历过战争</span> (từng
                    trải qua chiến tranh).
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p className="ztai__zh text-rose-700 dark:text-rose-400">
                    ✗ 他经验了很多困难。
                  </p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">
                    经验 hầu như không làm động từ “trải qua”, hãy dùng 经历.
                  </p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400"
                >
                  Mẹo
                </th>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                  经历 = chuyện đã trải qua.
                </td>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                  经验 = bài học, năng lực rút ra từ những chuyện đó.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
