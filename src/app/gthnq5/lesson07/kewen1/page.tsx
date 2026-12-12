import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { bai7_1_lanyuchongshu } from "../../_data/lesson07/kewen";
import { lesson07 } from "../../_lessons/lesson07";

const AUDIO_1 =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/07_kewen1.mp3";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - 课文（一）" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
      <KewenLesson
        audioSource={AUDIO_1}
        paragraphs={bai7_1_lanyuchongshu}
        lessonId="bai7-1"
        title={{
          ordinal: "（一）",
          titleZh: "滥竽充数",
          titlePy: "Làn yú chōng shù",
          titleVi: "Tráo trở mướn người",
        }}
      />
    </LessonLayout>
  );
}
