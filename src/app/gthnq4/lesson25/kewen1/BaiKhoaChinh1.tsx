"use client";

import KewenDialogueReader from "../../_components/KewenDialogueReader";
import { dialogue1 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/25-kewen1.mp3";

export default function Page() {
  return (
    <KewenDialogueReader
      lessonId="gthnq4bai25kewen1"
      dialogue={dialogue1}
      audioSource={AUDIO_SRC}
    />
  );
}
