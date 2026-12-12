import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { bai4_1_lixiang } from "../../_data/lesson04/kewen";
import { lesson04 } from "../../_lessons/lesson04";

const AUDIO_1 =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/04_kewen1.mp3";

export default function Page() {
  return (
    <LessonLayout lesson={lesson04}>
      <KewenLesson
        audioSource={AUDIO_1}
        paragraphs={bai4_1_lixiang}
        lessonId="bai4-1"
        title={{
          ordinal: "（一）",
          titleZh: "理想",
          titlePy: "Lǐxiǎng",
          titleVi: "Lý tưởng",
        }}
      />
    </LessonLayout>
  );
}
