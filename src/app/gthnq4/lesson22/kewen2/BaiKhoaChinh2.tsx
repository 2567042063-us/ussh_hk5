"use client";

import KewenLesson from "../../_components/KewenLesson";
import { dialogue2 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/22-2.mp3";

export default function Page() {
  return (
    <KewenLesson
      lessonId="gthnq4bai22kewen2"
      dialogue={dialogue2}
      audioSource={AUDIO_SRC}
    />
  );
}
