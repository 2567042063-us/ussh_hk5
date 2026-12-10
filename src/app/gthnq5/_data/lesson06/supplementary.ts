import type {
  Gthnq5Lesson05DialogueSection,
  Gthnq5Lesson05SupplementarySentence,
} from "@shared/types/gthnq5";

// Paragraph rows contain Chinese, pinyin, and Vietnamese text.

export const P: Gthnq5Lesson05SupplementarySentence[][] = [
  [
    [
      "我是去年九月到这个大学学习的。",
      "Wǒ shì qùnián jiǔ yuè dào zhège dàxué xuéxí de.",
      "Tôi đến trường đại học này học vào tháng Chín năm ngoái.",
    ],
  ],
];

export const ANS = ["就", "没想到/可是", "我", "了", "她", "二", "向", "也"];

export const NOTES = [
  [
    2,
    "没想到",
    "可是",
    "Đáp án sách cho cả hai: 没想到进去以后 (không ngờ vào rồi…) hoặc 可是进去以后 (nhưng vào rồi…) đều đúng.",
  ],
];

export const stripBlank = (s: string) => s.replace(/\{\d+\|([^}]*)\}/g, "$1");

// Build a translation quiz from the supplementary text and conversations.
// export const QUIZ_LESSON: Lesson = {
//   id: "gthnq5-lesson5-supplementary",
//   title: "",
//   items: [
//     ...P.flat().map(([zh, pinyin, vietnamese]) => ({
//       zh: stripBlank(zh),
//       pinyin,
//       vietnamese,
//     })),
//     ...C.flatMap(([, lines]) =>
//       lines.map(([speaker, zh, pinyin, vietnamese]) => ({
//         speaker,
//         zh,
//         pinyin,
//         vietnamese,
//       })),
//     ),
//   ],
// };
