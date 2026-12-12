import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { bai4_2_yaojiancaihong } from "../../_data/lesson04/kewen";
import { lesson04 } from "../../_lessons/lesson04";

const AUDIO_2 =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/04_kewen2.mp3";

export default function Page() {
  return (
    <LessonLayout lesson={lesson04}>
      <KewenLesson
        audioSource={AUDIO_2}
        paragraphs={bai4_2_yaojiancaihong}
        lessonId="bai4-2"
        title={{
          ordinal: "（二）",
          titleZh: "要见彩虹",
          titlePy: "Yào jiàn cǎihóng",
          titleVi: "Phải thấy cầu vồng",
        }}
      />
    </LessonLayout>
  );
}
