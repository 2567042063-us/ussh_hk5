import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { bai7_2_zixiangmaodun } from "../../_data/lesson07/kewen";
import { lesson07 } from "../../_lessons/lesson07";

const AUDIO_2 =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/07_kewen2.mp3";

export function generateMetadata() {
  return { title: "GTHN q5 - Bài 07 - 课文（二）" };
}

export default function Page() {
  return (
    <LessonLayout lesson={lesson07}>
      <KewenLesson
        audioSource={AUDIO_2}
        paragraphs={bai7_2_zixiangmaodun}
        lessonId="bai7-2"
        title={{
          ordinal: "（二）",
          titleZh: "自相矛盾",
          titlePy: "Zì xiāng máodùn",
          titleVi: "Tự gây mâu thuẫn",
        }}
      />
    </LessonLayout>
  );
}
