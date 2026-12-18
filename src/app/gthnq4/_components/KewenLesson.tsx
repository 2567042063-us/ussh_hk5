"use client";

import type { ReactNode } from "react";

import KewenLessonBase, {
  type KewenLessonParagraph,
  type KewenLessonTitle,
} from "../../gthnq5/_components/KewenLesson";

interface KewenSentence {
  zh: string;
  py: string;
  vi: string;
}

interface Dialogue {
  title: KewenSentence;
  intro?: KewenSentence | null;
  turns: {
    speaker: { zh: string; vi: string };
    sentences: KewenSentence[];
  }[];
}

interface CommonProps {
  lessonId: string;
  audioSource: string;
}

type KewenLessonProps = CommonProps &
  (
    | {
        dialogue: Dialogue;
        paragraphs?: never;
        title?: never;
        speakerColumnWidth?: "4.5rem" | "5rem";
        children?: never;
      }
    | {
        dialogue?: never;
        paragraphs: KewenSentence[][];
        title?: KewenSentence;
        speakerColumnWidth?: never;
        children?: ReactNode;
      }
  );

export default function KewenLesson(props: KewenLessonProps) {
  const paragraphs: KewenLessonParagraph[] = props.dialogue
    ? [
        ...(props.dialogue.intro &&
        (props.dialogue.intro.zh.trim() ||
          props.dialogue.intro.py.trim() ||
          props.dialogue.intro.vi.trim())
          ? [{ kind: "intro" as const, s: [props.dialogue.intro] }]
          : []),
        ...props.dialogue.turns.map((turn) => ({
          speaker: turn.speaker,
          s: turn.sentences,
        })),
      ]
    : props.paragraphs.map((paragraph) => ({ s: paragraph }));

  const title: KewenLessonTitle | undefined = props.dialogue
    ? {
        titleZh: props.dialogue.title.zh,
        titlePy: props.dialogue.title.py,
        titleVi: props.dialogue.title.vi,
      }
    : props.title
      ? {
          titleZh: props.title.zh,
          titlePy: props.title.py,
          titleVi: props.title.vi,
        }
      : undefined;

  return (
    <KewenLessonBase
      lessonId={props.lessonId}
      audioSource={props.audioSource}
      paragraphs={paragraphs}
      title={title}
      speakerColumnWidth={
        props.dialogue ? props.speakerColumnWidth : undefined
      }
    >
      {!props.dialogue && props.children}
    </KewenLessonBase>
  );
}
