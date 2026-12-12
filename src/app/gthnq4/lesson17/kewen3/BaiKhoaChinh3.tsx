"use client";

import KewenDialogueReader from "../../_components/KewenDialogueReader";
import { dialogue3 } from "../Kewen";

// TODO: đổi sang link audio thật của 15-2
const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/17-kewen3.mp3";

export default function Page() {
  return (
    <KewenDialogueReader
      lessonId="gthnq4bai17kewen3"
      dialogue={dialogue3}
      audioSource={AUDIO_SRC}
    />
  );
}
