"use client";

import KewenLesson from "../../_components/KewenLesson";
import { dialogue2 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/16-kewen2.mp3";

export default function Page() {
  return (
    <KewenLesson
      lessonId="gthnq4bai16kewen2"
      dialogue={dialogue2}
      audioSource={AUDIO_SRC}
      speakerColumnWidth="5rem"
    />
  );
}
