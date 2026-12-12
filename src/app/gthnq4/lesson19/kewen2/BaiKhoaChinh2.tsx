"use client";

import KewenDialogueReader from "../../_components/KewenDialogueReader";
import { dialogue2 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/19-2.mp3";

export default function Page() {
  return (
    <KewenDialogueReader
      lessonId="gthnq4bai19kewen2"
      dialogue={dialogue2}
      audioSource={AUDIO_SRC}
    />
  );
}
