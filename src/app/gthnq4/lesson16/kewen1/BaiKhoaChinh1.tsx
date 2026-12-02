"use client";

import DialogueReader from "../../KewenDialogueReader";
import { dialogue1 } from "../Kewen";

const AUDIO_SRC =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/16-kewen1.mp3";

export default function Page() {
  return (
    <DialogueReader
      dialogue={dialogue1}
      audioSrc={AUDIO_SRC}
      speakerColumnWidth="5rem"
    />
  );
}
