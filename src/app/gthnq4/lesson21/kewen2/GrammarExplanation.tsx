"use client";

import { useState } from "react";

interface ExampleItemProps {
  children: React.ReactNode;
  pinyin: string;
  translation: string;
}
function ExampleItem({ children, pinyin, translation }: ExampleItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen((v) => !v)}
      className="cursor-pointer transition"
    >
      <div>{children}</div>
      {open && (
        <div className="mt-1 border-l-4 border-stone-200 pl-4 text-sm text-slate-600">
          <p className="italic text-slate-500">{pinyin}</p>
          <p>{translation}</p>
        </div>
      )}
    </div>
  );
}

export default function GrammarExplanation() {
  return (
    <div className="px-6">
      <div className="my-5 rounded-sm border border-stone-200 bg-white">
        <p className="border-l-3 mt-4 border-stone-600 px-4 text-lg font-semibold text-stone-700">
          Giải thích Ngữ pháp
        </p>

        <div className="p-4">
          <section className="mt-5">
            <h2 className="flex items-center text-xl font-semibold">
              <span className="mr-2 text-gray-500">1.</span>
              <span className="ztai__zh text-2xl text-stone-600">
                体会、经历
              </span>
            </h2>

            <div className="space-y-3">
              <p>
                <strong>So sánh 体会 (tǐhuì) và 经历 (jīnglì):</strong>
              </p>
              <p className="mt-1">đều liên quan đến “trải nghiệm”</p>

              <table className="ztai__table">
                <thead>
                  <tr>
                    <th className="ztai__zh text-2xl font-normal">体会</th>
                    <th className="ztai__zh text-2xl font-normal">经历</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="ztai__py text-gray-500">tǐhuì</td>
                    <td className="ztai__py text-gray-500">jīnglì</td>
                  </tr>
                  <tr>
                    <td>
                      Kết quả nhận thức bên trong
                      <br />
                      (hiểu ra điều gì, cảm thấy thế nào)
                    </td>
                    <td>
                      Hành động, quá trình bên ngoài
                      <br />
                      (đã từng làm gì, gặp chuyện gì)
                    </td>
                  </tr>
                  <tr>
                    <td>Động từ, Danh từ (bài học rút ra, cảm nhận).</td>
                    <td>
                      Động từ, Danh từ (quá trình từng trải, kinh nghiệm sống).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-5">
            <h2 className="flex items-center text-xl font-semibold">
              <span className="mr-2 text-gray-500">2.</span>
              <span className="ztai__zh text-2xl text-stone-600">
                意见、建议
              </span>
            </h2>

            <p className="ztai__zh my-2 text-xl">
              有什么<span className="text-rose-700">意见</span>和
              <span className="text-rose-700">建议</span>也可以提
            </p>

            <table className="ztai__table">
              <thead>
                <tr>
                  <th className="ztai__zh text-2xl font-normal">意见</th>
                  <th className="ztai__zh text-2xl font-normal">建议</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="ztai__py text-gray-500">yìjiàn</td>
                  <td className="ztai__py text-gray-500">jiànyì</td>
                </tr>
                <tr>
                  <td>ý kiến</td>
                  <td>đề xuất </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="mt-5">
            <h2 className="flex items-center text-xl font-semibold">
              <span className="mr-2 text-gray-500">3.</span>
              <span className="ztai__zh text-2xl text-stone-600">一般</span>
            </h2>
            <p className="ztai__zh my-2 text-xl">
              <span className="text-rose-700">一般家庭</span>是不过圣诞节的。
              <br />
            </p>
            <p>
              <span> Gia đình bình thường</span>
            </p>
            <table className="ztai__table">
              <tbody>
                <tr>
                  <th className="ztai__zh middle text-2xl font-normal">
                    一般家庭
                    <span className="ztai__py block text-sm text-gray-500">
                      yībān jiātíng
                    </span>
                  </th>
                  <td className="align-middle">
                    《 hợp ngữ cảnh nhất 》
                    <br /> Gia đình bình thường (ko phải là theo Đạo Thiên Chúa
                    hay...)
                  </td>
                </tr>
                <tr>
                  <td colSpan={2} className="align-middle">
                    có thể thay thế bằng từ khác, nhưng sắc thái ý nghĩa khác
                    nhau một chút.
                  </td>
                </tr>
                <tr>
                  <th className="ztai__zh text-2xl font-normal">
                    普通家庭
                    <span className="ztai__py block text-sm text-gray-500">
                      pǔtōng jiātíng
                    </span>
                  </th>
                  <td className="align-middle">
                    Gia đình bình thường ở đây (ý là ko giàu có...)
                  </td>
                </tr>
                <tr>
                  <th className="font-normal">
                    <span className="ztai__zh text-2xl">
                      大多数 / 大部分家庭
                    </span>
                    <span className="ztai__py block text-sm text-gray-500">
                      dàduōshù / dàbùfèn jiātíng
                    </span>
                  </th>
                  <td className="align-middle">
                    <strong>Đa số</strong> / <strong>Phần lớn</strong> các gia
                    đình
                  </td>
                </tr>
                <tr>
                  <th className="font-normal">
                    <span className="ztai__zh text-2xl">传统家庭</span>
                    <span className="ztai__py block text-sm text-gray-500">
                      chuántǒng jiātíng
                    </span>
                  </th>
                  <td className="align-middle">
                    Gia đình <strong>truyền thống</strong> (giữ nếp văn hóa Á
                    Đông)
                  </td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </div>
  );
}
