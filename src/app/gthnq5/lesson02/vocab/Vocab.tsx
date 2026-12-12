"use client";

import VocabLesson from "../../_components/VocabLesson";
import { POS_LABEL, SECTIONS } from "../../_data/lesson02/vocab";

export default function VocabBai2() {
  return (
    <VocabLesson
      lessonId="gthnq5-lesson02-vocab"
      audioSource="https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/02_tuvung.mp3"
      sections={SECTIONS}
      posLabels={POS_LABEL}
    />
  );
}
