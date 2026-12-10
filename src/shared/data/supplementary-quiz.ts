type SupplementarySentence = readonly [
  zh: string,
  pinyin: string,
  vietnamese: string,
];

type SupplementaryDialogueLine = readonly [
  speaker: string,
  zh: string,
  pinyin: string,
  vietnamese: string,
];

type SupplementaryDialogueSection = readonly [
  title: string,
  lines: readonly SupplementaryDialogueLine[],
];

export function createSupplementaryQuizLesson(
  id: string,
  paragraphs: readonly (readonly SupplementarySentence[])[],
  dialogues: readonly SupplementaryDialogueSection[],
): Lesson {
  const stripBlank = (text: string) => text.replace(/\{\d+\|([^}]*)\}/g, "$1");

  return {
    id,
    title: "",
    items: [
      ...paragraphs.flat().map(([zh, pinyin, vietnamese]) => ({
        zh: stripBlank(zh),
        pinyin,
        vietnamese,
      })),
      ...dialogues.flatMap(([, lines]) =>
        lines.map(([speaker, zh, pinyin, vietnamese]) => ({
          speaker,
          zh,
          pinyin,
          vietnamese,
        })),
      ),
    ],
  };
}
