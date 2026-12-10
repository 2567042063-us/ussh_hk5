export const GM_CARDS = [
  {
    char: "每",
    pinyin: "měi",
    meaning: "mỗi, mọi",
    focus:
      "Nhấn mạnh từng cá thể trong tập hợp đều giống nhau, không có ngoại lệ. Cũng dùng cho thời gian lặp lại đều đặn.",
    pattern: "每 + (số) + lượng từ / danh từ chỉ thời gian",
    examples: [
      { zh: "每个学生都有一本书。", vi: "Mỗi học sinh đều có một quyển sách." },
      { zh: "每天晚上我都看书。", vi: "Mỗi tối tôi đều đọc sách." },
      {
        zh: "每次考试他都很紧张。",
        vi: "Lần thi nào anh ấy cũng rất hồi hộp.",
      },
    ],
  },
  {
    char: "各",
    pinyin: "gè",
    meaning: "các, mỗi (cái riêng)",
    focus:
      "Nhấn mạnh các cá thể khác nhau, mỗi cái một kiểu, mỗi người một việc riêng.",
    pattern: "各 + danh từ  /  各 + động từ  /  各…各…",
    examples: [
      { zh: "各位同学，请坐。", vi: "Các bạn học sinh, mời ngồi." },
      {
        zh: "大家各自完成自己的工作。",
        vi: "Mọi người ai tự hoàn thành công việc của mình.",
      },
      {
        zh: "这几个孩子各有各的爱好。",
        vi: "Mấy đứa trẻ này mỗi đứa một sở thích.",
      },
    ],
  },
];

export const GM_ROWS = [
  {
    label: "Nghĩa",
    mei: "mỗi, mọi",
    ge: "các; mỗi (cái riêng)",
  },
  {
    label: "Nhấn mạnh",
    mei: "Từng cá thể đều như nhau, không ngoại lệ",
    ge: "Các cá thể khác nhau, mỗi cái một kiểu",
  },
  {
    label: "Thời gian lặp lại",
    mei: "Dùng được: 每天, 每年, 每星期, 每次",
    ge: "Không dùng",
  },
  {
    label: "Trước động từ",
    mei: "Không đứng một mình trước động từ",
    ge: "Được: 各有特长, 各自努力, 各回各的家",
  },
  {
    label: "Kết hợp thường gặp",
    mei: "每个人, 每一次, 每两天",
    ge: "各国, 各位, 各方",
  },
];

export const GM_EXERCISE = [
  {
    parts: ["", "个人都有自己的梦想。"],
    answers: ["每"],
    vi: "Mỗi người đều có ước mơ của riêng mình.",
    tip: "Nói về từng người trong tập hợp, ai cũng như vậy, nên dùng 每 + lượng từ: 每个人.",
  },
  {
    parts: ["他们的能力都很强，", "有特长。"],
    answers: ["各"],
    vi: "Năng lực của họ đều rất mạnh, mỗi người có sở trường riêng.",
    tip: "Nhấn mạnh sở trường của mỗi người khác nhau, và đứng ngay trước động từ 有, nên dùng 各.",
  },
  {
    parts: ["在此问题上，你和他", "方都要负责任。"],
    answers: ["各"],
    vi: "Về vấn đề này, cả hai bên (anh và anh ấy) đều phải chịu trách nhiệm.",
    tip: "各方 = các bên, mỗi bên. Đây là cách kết hợp cố định của 各.",
  },
  {
    parts: ["她", "星期都来这儿看书。"],
    answers: ["每"],
    vi: "Tuần nào cô ấy cũng đến đây đọc sách.",
    tip: "Thời gian lặp lại đều đặn (mỗi tuần) luôn dùng 每, không dùng 各.",
  },
  {
    parts: ["吃完饭后，", "回", "的家去。"],
    answers: ["各", "各"],
    vi: "Ăn xong, ai về nhà nấy.",
    tip: "Cấu trúc 各 + động từ + 各的 + danh từ: mỗi người làm việc/đi về chỗ của riêng mình (“ai về nhà nấy”).",
  },
];
