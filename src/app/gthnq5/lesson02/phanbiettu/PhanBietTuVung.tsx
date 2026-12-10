import { groups } from "../../_data/lesson02/phanbiettu";

export default function PhanBietTuVung() {
  return (
    <main className="min-h-screen scroll-smooth px-4 text-stone-800 sm:px-6">
      <div className="mx-auto">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            Phân biệt từ
          </h1>
          <p className="mt-2 max-w-prose text-stone-600">
            Sáu nhóm từ dễ nhầm, mỗi từ có cách dùng và câu ví dụ riêng.
          </p>
        </header>

        <nav
          aria-label="Các nhóm từ"
          className="sticky top-0 z-10 -mx-4 px-4 backdrop-blur sm:-mx-6 sm:px-6"
        >
          <ul className="flex gap-3 overflow-x-auto py-3">
            {groups.map((group, i) => (
              <li key={group.title} className="shrink-0">
                <a
                  href={`#nhom-${i}`}
                  className="ztai__zh text-sky-800 hover:text-yellow-600 dark:text-sky-300 dark:hover:text-yellow-400"
                >
                  {group.title.replace(/ và | và|, /g, " / ")}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12">
          {groups.map((group, i) => (
            <section
              key={group.title}
              id={`nhom-${i}`}
              aria-labelledby={`nhom-${i}-title`}
              className="scroll-mt-20"
            >
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2
                  id={`nhom-${i}-title`}
                  className="ztai__zh text-2xl font-semibold text-sky-900"
                >
                  {i + 1}. {group.title}
                </h2>
                {group.note && (
                  <span className="rounded-full border border-stone-300 bg-stone-100 px-3 py-0.5 text-sm text-stone-700">
                    {group.note}
                  </span>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-180 ztai__table w-full border-collapse text-left text-sm">
                  <thead className="bg-stone-200/70 text-stone-700">
                    <tr>
                      <th className="w-40 px-4 py-3 font-medium">Từ</th>
                      <th className="w-44 px-4 py-3 font-medium">Nghĩa</th>
                      <th className="w-50 px-4 py-3 font-medium">Dùng khi</th>
                      <th className="px-4 py-3 font-medium">Ví dụ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {group.entries.map((e) => (
                      <tr key={e.word} className="align-top">
                        <td className="px-4 py-4">
                          <div className="ztai__zh text-2xl text-stone-900">
                            {e.word}
                          </div>
                          <div className="text-stone-500">{e.pinyin}</div>
                        </td>
                        <td className="px-4 py-4 font-medium text-stone-800">
                          {e.meaning}
                        </td>
                        <td className="px-4 py-4 leading-relaxed text-stone-700">
                          {e.usage}
                        </td>
                        <td className="px-4 py-4 leading-relaxed">
                          <p className="font-serif text-base text-stone-900">
                            {e.zh}
                          </p>
                          <p className="text-stone-500">{e.zhPinyin}</p>
                          <p className="mt-1 text-stone-700">{e.vi}</p>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-stone-100">
                      <td
                        colSpan={4}
                        className="px-4 py-3 leading-relaxed text-stone-800"
                      >
                        {group.tip}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
