"use client";

import KewenLesson from "../../_components/KewenLesson";
import { dialogue1 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/25-kewen1.mp3";

export default function Page() {
  return (
    <KewenLesson
      lessonId="gthnq4bai25kewen1"
      dialogue={dialogue1}
      audioSource={AUDIO_SRC}
    />
  );
}
