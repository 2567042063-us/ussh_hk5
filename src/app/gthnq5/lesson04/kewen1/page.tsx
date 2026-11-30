import LessonLayout from "../../LessonLayout";
import { lesson04 } from "../../lessons/lesson04";
import { bai4_1_lixiang } from "../data-kewen";
import Kewen from "../Kewen";

const AUDIO_1 =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq5/04_kewen1.mp3";

export default function Page() {
  return (
    <LessonLayout lesson={lesson04}>
      <Kewen
        audio={AUDIO_1}
        paragraphs={bai4_1_lixiang}
        id="bai4-1"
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
