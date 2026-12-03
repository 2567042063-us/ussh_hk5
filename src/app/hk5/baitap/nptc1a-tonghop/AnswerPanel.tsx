type Props = {
  label?: string;
  zh: string;
  pinyin: string;
  vi: string;
  why: string;
  note?: string;
};

export default function AnswerPanel({
  label = "Câu đúng",
  zh,
  pinyin,
  vi,
  why,
  note,
}: Props) {
  return (
    <section className="border-l-5 flex flex-col gap-4 border border-emerald-600 bg-white p-5">
      <div>
        <p className="text-md mb-2 text-emerald-800">{label}</p>
        <p className="text-2xl font-medium leading-relaxed" lang="zh-CN">
          {zh}
        </p>
        <p className="mt-1 text-base italic text-stone-600">{pinyin}</p>
      </div>
      <div>
        <p className="mb-1 text-sm text-stone-500">Nghĩa</p>
        <p>{vi}</p>
      </div>
      <div>
        <p className="mb-1 text-sm text-stone-500">Giải thích</p>
        <p className="leading-relaxed">{why}</p>
      </div>
      {note && (
        <p className="rounded-lg bg-amber-100 p-3 text-sm leading-relaxed text-amber-900">
          {note}
        </p>
      )}
    </section>
  );
}
