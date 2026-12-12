"use client";

import VocabLesson from "../../_components/VocabLesson";
import { POS_LABEL, SECTIONS } from "../../_data/lesson05/vocab";

export default function VocabBai5() {
  return (
    <VocabLesson
      lessonId="gthnq5-lesson05-vocab"
      audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/05_tuvung.mp3"
      sections={SECTIONS}
      posLabels={POS_LABEL}
    />
  );
}
