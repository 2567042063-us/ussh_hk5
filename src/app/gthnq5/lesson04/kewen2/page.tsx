import KewenLesson from "../../_components/KewenLesson";
import LessonLayout from "../../_components/LessonLayout";
import { lesson04 } from "../../_lessons/lesson04";
import { bai4_2_yaojiancaihong } from "../data-kewen";

const AUDIO_2 =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/04_kewen2.mp3";

export default function Page() {
  return (
    <LessonLayout lesson={lesson04}>
      <KewenLesson
        audio={AUDIO_2}
        paragraphs={bai4_2_yaojiancaihong}
        id="bai4-2"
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
