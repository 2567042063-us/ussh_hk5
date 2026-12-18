"use client";

import KewenLesson from "../../_components/KewenLesson";
import { dialogue2 } from "../Kewen";

// TODO: đổi sang link audio thật của 15-1
const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/17-kewen2.mp3";

export default function Page() {
  return (
    <KewenLesson
      lessonId="gthnq4bai17kewen2"
      dialogue={dialogue2}
      audioSource={AUDIO_SRC}
    />
  );
}
