"use client";

import KewenLesson from "../../_components/KewenLesson";
import { dialogue1 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/15-kewen1.mp3";

export default function Page() {
  return (
    <KewenLesson
      lessonId="gthnq4bai15kewen1"
      dialogue={dialogue1}
      audioSource={AUDIO_SRC}
    />
  );
}
