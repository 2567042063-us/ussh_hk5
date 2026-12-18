"use client";

import KewenLesson from "../../_components/KewenLesson";
import { dialogue2 } from "../Kewen";

// TODO: đổi sang link audio thật của 15-2
const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/15-kewen2.mp3";

export default function Page() {
  return (
    <KewenLesson
      lessonId="gthnq4bai15kewen2"
      dialogue={dialogue2}
      audioSource={AUDIO_SRC}
    />
  );
}
