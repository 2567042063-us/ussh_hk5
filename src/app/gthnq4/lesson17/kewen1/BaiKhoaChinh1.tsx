import KewenLesson from "../../_components/KewenLesson";
import { paragraphs } from "../Kewen";

const AUDIO_SOURCE =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/17-kewen1.mp3";

export default function Page() {
  return (
    <KewenLesson
      lessonId="gthnq4bai17kewen1"
      audioSource={AUDIO_SOURCE}
      title={paragraphs.title}
      paragraphs={paragraphs.paragraphs}
    />
  );
}
