"use client";

import { useState } from "react";

const RULES = [
  {
    w: "不料",
    p: "búliào",
    t: "Liên từ: “ngờ đâu, ai dè”. Đứng ĐẦU vế sau, trước chủ ngữ. Không làm vị ngữ. Hơi văn viết.",
    ok: "……，不料她答应了。",
    no: "她不料答应了 / 真不料 (phải là 真没想到)",
  },
  {
    w: "没想到",
    p: "méi xiǎngdào",
    t: "Cụm động từ: “không ngờ”. Làm vị ngữ được, đi với 我、谁也、真. Cũng đứng đầu vế sau như 不料.",
    ok: "真没想到！/ 谁也没想到……",
    // no: "(linh hoạt nhất)",
    note: "(linh hoạt nhất)",
  },
  {
    w: "竟然 / 竟",
    p: "jìngrán / jìng",
    t: "Phó từ: “lại, vậy mà”. Thường đứng sau chủ ngữ, trước động từ hoặc tính từ. 竟 nghĩa như 竟然, văn viết hơn.",
    ok: "他竟然忘了。/ 竟这么简单",
    no: "很竟然 / 我们很竟然",
  },
];

const COMBOS: [boolean, string, string][] = [
  [
    true,
    "不料 + S + 竟(然)",
    "不料他竟然拒绝了。(Ngờ đâu anh ấy lại từ chối.)",
  ],
  [
    true,
    "没想到 + S + 竟(然)",
    "没想到这儿的冬天竟这么暖和。(Không ngờ mùa đông ở đây lại ấm thế.)",
  ],
  [
    true,
    "竟然 + 没想到",
    "我竟然没想到这一点。(Vậy mà tôi lại không nghĩ ra điểm này.)",
  ],
  [false, "不料 + 没想到", "Hai từ trùng nghĩa, chỉ chọn một."],
  [false, "竟然 + 不料", "不料 phải đứng đầu vế, nên viết 不料……竟然……"],
];

// [câu, nghĩa, ghi chú]
const EXAMPLES: Record<string, [string, string][]> = {
  "Sách: 不料": [
    [
      "我家院子里种着一棵葡萄树，几年来一直半死不活的。不料，去年竟然长出了许多叶子，还结了许多葡萄。",
      "Cây nho sống dở chết dở mấy năm, ai dè năm ngoái lại ra nhiều lá và quả. (Cũng là ví dụ 竟然 số 1)",
    ],
    [
      "我以为她不愿意跟我一起去，不料她说很高兴和我一起去。",
      "Tưởng cô ấy không muốn, ai ngờ cô ấy rất vui đi cùng.",
    ],
    [
      "他原来说有事不能来参加晚会了，不料今天他早早地就来了。",
      "Đã bảo bận, ngờ đâu lại đến sớm.",
    ],
    ["已经是春天了，不料竟下起雪来了。", "Xuân rồi mà tuyết lại rơi."],
  ],
  "Sách: so sánh": [
    [
      "我们出门时天气还好好儿的，不料/没想到半路下起了雨。",
      "Cả hai đều được: đứng đầu vế sau.",
    ],
    [
      "突然发生这样的事，是我们谁都没想到的。",
      "✗ 不料: đây là vị ngữ (是……的).",
    ],
    ["真没想到，在这里遇到了多年不见的好朋友。", "✗ 不料: có 真 bổ nghĩa."],
    ["谁也没想到小王会跟他结婚。", "✗ 不料: cần chủ ngữ 谁也."],
  ],
  "Sách: 竟然": [
    [
      "他工作太忙了，竟然把妻子的生日都忘了。",
      "Bận đến mức quên cả sinh nhật vợ.",
    ],
    [
      "没想到，昨天竟然在地铁里遇到了中学的同学。",
      "Không ngờ lại gặp bạn cấp hai trên tàu điện.",
    ],
    [
      "电视里说，已进入初夏的长江地区竟然下了一场雪。",
      "Đầu hè mà vùng Trường Giang lại có tuyết.",
    ],
    ["没想到这次考试题竟然这么简单。", "Không ngờ đề thi lại dễ thế."],
    [
      "这种树还能开花，而且开的花竟然这么漂亮。",
      "Cây này ra hoa, mà hoa lại đẹp thế.",
    ],
  ],
  "Ví dụ thêm": [
    ["我刚到车站，不料手机没电了。", "Vừa đến bến, ngờ đâu máy hết pin."],
    [
      "我没想到你会做越南菜。",
      "Tôi không ngờ bạn biết nấu món Việt. (✗ 我不料)",
    ],
    ["你竟然不知道这件事？", "Bạn lại không biết chuyện này à?"],
    [
      "最让我没想到的是，他已经走了。",
      "Điều tôi không ngờ nhất là anh ấy đã đi.",
    ],
    [
      "这么重要的会议，他竟迟到了一个小时。",
      "Họp quan trọng vậy mà trễ cả tiếng.",
    ],
    [
      "本想给她一个惊喜，不料她早就知道了。",
      "Định tạo bất ngờ, ai dè cô ấy biết từ lâu.",
    ],
  ],
};

// Pinyin theo đúng thứ tự câu trong từng nhóm của EXAMPLES
const PINYIN: Record<string, string[]> = {
  "Sách: 不料": [
    "Wǒ jiā yuànzi lǐ zhòngzhe yī kē pútaoshù, jǐ nián lái yìzhí bàn sǐ bù huó de. Búliào, qùnián jìngrán zhǎng chūle xǔduō yèzi, hái jiéle xǔduō pútao.",
    "Wǒ yǐwéi tā bù yuànyì gēn wǒ yìqǐ qù, búliào tā shuō hěn gāoxìng hé wǒ yìqǐ qù.",
    "Tā yuánlái shuō yǒu shì bù néng lái cānjiā wǎnhuì le, búliào jīntiān tā zǎozǎo de jiù lái le.",
    "Yǐjīng shì chūntiān le, búliào jìng xiàqǐ xuě lái le.",
  ],
  "Sách: so sánh": [
    "Wǒmen chūmén shí tiānqì hái hǎohāor de, búliào / méi xiǎngdào bànlù xiàqǐle yǔ.",
    "Tūrán fāshēng zhèyàng de shì, shì wǒmen shéi dōu méi xiǎngdào de.",
    "Zhēn méi xiǎngdào, zài zhèlǐ yùdàole duō nián bú jiàn de hǎo péngyou.",
    "Shéi yě méi xiǎngdào Xiǎo Wáng huì gēn tā jiéhūn.",
  ],
  "Sách: 竟然": [
    "Tā gōngzuò tài máng le, jìngrán bǎ qīzi de shēngrì dōu wàng le.",
    "Méi xiǎngdào, zuótiān jìngrán zài dìtiě lǐ yùdàole zhōngxué de tóngxué.",
    "Diànshì lǐ shuō, yǐ jìnrù chūxià de Chángjiāng dìqū jìngrán xiàle yì chǎng xuě.",
    "Méi xiǎngdào zhè cì kǎoshì tí jìngrán zhème jiǎndān.",
    "Zhè zhǒng shù hái néng kāihuā, érqiě kāi de huā jìngrán zhème piàoliang.",
  ],
  "Ví dụ thêm": [
    "Wǒ gāng dào chēzhàn, búliào shǒujī méi diàn le.",
    "Wǒ méi xiǎngdào nǐ huì zuò Yuènán cài.",
    "Nǐ jìngrán bù zhīdào zhè jiàn shì?",
    "Zuì ràng wǒ méi xiǎngdào de shì, tā yǐjīng zǒu le.",
    "Zhème zhòngyào de huìyì, tā jìng chídàole yí ge xiǎoshí.",
    "Běn xiǎng gěi tā yí ge jīngxǐ, búliào tā zǎo jiù zhīdào le.",
  ],
};

const HL: Record<string, string> = {
  不料: "bg-sky-200 text-sky-900",
  没想到: "bg-lime-200 text-lime-900",
  竟然: "bg-violet-200 text-violet-900",
  竟: "bg-violet-200 text-violet-900",
};

function Hl({ s }: { s: string }) {
  return (
    <>
      {s.split(/(不料|没想到|竟然|竟)/).map((part, i) =>
        HL[part] ? (
          <mark key={i} className={`rounded px-0.5 ${HL[part]}`}>
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

type Q = { g: string; q: string; o: string[]; a: number; why: string };
const YN = ["Đúng", "Sai"];
const BOTH = ["不料", "没想到", "不料 và 没想到 đều được", "竟然"];
const QUIZ: Q[] = [
  {
    g: "Chọn từ",
    q: "真____，在这儿碰到你！",
    o: ["不料", "没想到", "竟然"],
    a: 1,
    why: "Có 真, chỉ dùng 没想到.",
  },
  {
    g: "Chọn từ",
    q: "这么简单的字，他____不认识。",
    o: ["不料", "没想到", "竟然"],
    a: 2,
    why: "Sau chủ ngữ, trước động từ: phó từ 竟然.",
  },
  {
    g: "Chọn từ",
    q: "我刚要出门，____突然下起了大雨。",
    o: BOTH,
    a: 2,
    why: "Đầu vế sau, chuyển ý bất ngờ.",
  },
  {
    g: "Chọn từ",
    q: "这个结果是大家都____的。",
    o: ["不料", "没想到", "竟然"],
    a: 1,
    why: "Làm vị ngữ trong 是……的.",
  },
  {
    g: "Chọn từ",
    q: "这么大的事，你____不告诉我！",
    o: ["不料", "没想到", "竟然"],
    a: 2,
    why: "Đứng giữa chủ ngữ và 不告诉.",
  },
  {
    g: "Chọn từ",
    q: "我以为他早走了，____他还在办公室。",
    o: BOTH,
    a: 2,
    why: "Đầu vế sau, trước chủ ngữ 他.",
  },
  {
    g: "Đúng hay sai",
    q: "他不料把钥匙丢了。",
    o: YN,
    a: 1,
    why: "Sửa: 不料他把钥匙丢了 hoặc 他竟然把钥匙丢了.",
  },
  {
    g: "Đúng hay sai",
    q: "不料他竟然拒绝了。",
    o: YN,
    a: 0,
    why: "不料 đầu vế, 竟然 trước động từ.",
  },
  {
    g: "Đúng hay sai",
    q: "听到这个消息，我们很竟然。",
    o: YN,
    a: 1,
    why: "竟然 không làm vị ngữ. Dùng 很意外.",
  },
  {
    g: "Đúng hay sai",
    q: "我竟然没想到这一点。",
    o: YN,
    a: 0,
    why: "没想到 ở đây là “không nghĩ ra”.",
  },
  {
    g: "Đúng hay sai",
    q: "天气很好，不料没想到下雨了。",
    o: YN,
    a: 1,
    why: "Thừa từ: bỏ 不料 hoặc 没想到.",
  },
  {
    g: "Đặt vị trí",
    q: "竟然：A 他 B 把这件事 C 忘了 D。",
    o: ["A", "B", "C", "D"],
    a: 1,
    why: "他竟然把这件事忘了.",
  },
  {
    g: "Đặt vị trí",
    q: "不料：A 昨天还很热，B 今天 C 下起 D 雪来了。",
    o: ["A", "B", "C", "D"],
    a: 1,
    why: "不料 đứng đầu vế sau.",
  },
  {
    g: "Đặt vị trí",
    q: "竟然：他 A 连 B 自己的名字 C 都写 D 错了。",
    o: ["A", "B", "C", "D"],
    a: 0,
    why: "他竟然连自己的名字都写错了.",
  },
];

const TABS = ["Cách dùng", "Ví dụ", "Bài tập"];
const card =
  "mb-3 w-full rounded-sm border border-slate-100 bg-white p-5 shadow-lg shadow-slate-50";

export default function BuliaoJingran() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [picked, setPicked] = useState<Record<number, number>>({});
  const done = Object.keys(picked).length;
  const score = QUIZ.filter((x, i) => picked[i] === x.a).length;

  return (
    <main className="min-h-screen px-4 py-8 text-slate-900">
      <div className="mx-auto space-y-4">
        <h1 className="mb-1 text-3xl font-bold text-sky-900">
          不料 · 没想到 · 竟然 · 竟
        </h1>
        <p className="mb-0 text-stone-500">
          不料 nối hai vế, 没想到 làm được vị ngữ, 竟(然) bổ nghĩa cho động
          từ/tính từ.
        </p>
        {/* <nav className="flex gap-2">
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              aria-pressed={tab === i}
              className={`rounded-full px-4 py-2 font-medium ${tab === i ? "bg-sky-800 text-white" : "bg-white text-sky-800"}`}
            >
              {t}
            </button>
          ))}
        </nav> */}

        <div className="mb-2 flex flex-wrap gap-2 bg-stone-50 py-3">
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              aria-pressed={tab === i}
              className={
                "rounded-lg px-3 py-1.5 text-sm font-medium transition " +
                (tab === i
                  ? "bg-stone-800 text-white hover:bg-stone-700"
                  : "border border-stone-300 text-stone-600 hover:bg-stone-100")
              }
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 1 && (
          <p className="text-sm">
            <mark className={`rounded px-1 ${HL["不料"]}`}>不料</mark>{" "}
            <mark className={`rounded px-1 ${HL["没想到"]}`}>没想到</mark>{" "}
            <mark className={`rounded px-1 ${HL["竟然"]}`}>竟然 / 竟</mark> ·
            Bấm vào câu tiếng Trung để xem pinyin và nghĩa.
          </p>
        )}

        {tab === 0 && (
          <>
            {RULES.map((r) => (
              <section key={r.w} className={card}>
                <h2 className="text-2xl font-bold text-sky-800">
                  {r.w}{" "}
                  <span className="text-base font-normal text-slate-500">
                    {r.p}
                  </span>
                </h2>
                <p className="my-2">{r.t}</p>
                <p className="text-emerald-700">✓ {r.ok}</p>
                {r.no && <p className="text-rose-700">✗ {r.no}</p>}
                <p className="text-violet-600"> {r.note}</p>
              </section>
            ))}
            <section className={card}>
              <h2 className="mb-2 text-xl font-bold">
                Kết hợp được hay không?
              </h2>
              {COMBOS.map(([ok, f, e]) => (
                <div key={f} className="border-t border-sky-100 py-2">
                  <p
                    className={`font-semibold ${ok ? "text-emerald-700" : "text-rose-700"}`}
                  >
                    {ok ? "✓" : "✗"} {f}
                  </p>
                  <p>{e}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {tab === 1 &&
          Object.entries(EXAMPLES).map(([group, list]) => (
            <section key={group} className={card}>
              <h2 className="mb-2 text-xl font-bold text-sky-800">{group}</h2>
              <ol className="list-decimal space-y-3 pl-5">
                {list.map(([zh, vi], idx) => {
                  const k = `${group}-${idx}`;
                  return (
                    <li key={k}>
                      <button
                        type="button"
                        aria-expanded={!!open[k]}
                        onClick={() => setOpen({ ...open, [k]: !open[k] })}
                        lang="zh"
                        className="ztai__zh w-full cursor-pointer text-left text-2xl"
                      >
                        <Hl s={zh} />
                      </button>
                      {open[k] && (
                        <div className="mt-1 border-l-2 border-sky-200 pl-3">
                          <p className="text-sm italic text-slate-500">
                            {PINYIN[group]?.[idx]}
                          </p>
                          <p className="text-sm text-slate-700">{vi}</p>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}

        {tab === 2 && (
          <>
            <div className="flex items-center justify-between">
              <p className="font-semibold">
                Đúng {score}/{done} câu đã làm (tổng {QUIZ.length})
              </p>
              <button
                onClick={() => setPicked({})}
                className="rounded-full border border-sky-800 px-4 py-1 text-sky-800"
              >
                Làm lại
              </button>
            </div>
            {QUIZ.map((x, i) => {
              const chosen = picked[i];
              const answered = chosen !== undefined;
              return (
                <section key={x.q} className={card}>
                  <p className="text-sm text-slate-500">
                    Câu {i + 1}: {x.g}
                  </p>
                  <p lang="zh" className="ztai__zh my-2 text-2xl">
                    {x.q}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {x.o.map((o, j) => (
                      <button
                        key={o}
                        disabled={answered}
                        onClick={() => setPicked({ ...picked, [i]: j })}
                        className={`rounded-lg border px-4 py-2 ${answered && j === x.a ? "border-emerald-600 bg-emerald-100" : chosen === j ? "border-rose-600 bg-rose-100" : "border-sky-200"}`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <p role="status" className="mt-2">
                      {chosen === x.a ? (
                        <span className="text-emerald-700">Chính xác. </span>
                      ) : (
                        <span className="text-rose-700">Chưa đúng. </span>
                      )}
                      <span className="ztai__zh text-2xl">{x.why}</span>
                    </p>
                  )}
                </section>
              );
            })}
          </>
        )}
      </div>
    </main>
  );
}
