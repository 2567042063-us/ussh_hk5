import LessonLayout from "../../LessonLayout";
import { lesson04 } from "../../lessons/lesson04";
import { bai4_2_yaojiancaihong } from "../data-kewen";
import Kewen from "../Kewen";

const AUDIO_2 =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/04_kewen2.mp3";

export default function Page() {
  return (
    <LessonLayout lesson={lesson04}>
      <Kewen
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
