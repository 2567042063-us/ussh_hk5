"use client";

import DialogueReader from "../../KewenDialogueReader";
import { dialogue2 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/22-1.mp3";

export default function Page() {
  return <DialogueReader dialogue={dialogue2} audioSrc={AUDIO_SRC} />;
}
