"use client";

import VocabLesson from "../../_components/VocabLesson";
import { POS_LABEL, SECTIONS } from "../../_data/lesson01/vocab";

export default function VocabBai1() {
  return (
    <VocabLesson
      lessonId="gthnq5-lesson01-vocab"
      audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/01_tuvung.mp3"
      sections={SECTIONS}
      posLabels={POS_LABEL}
    />
  );
}
