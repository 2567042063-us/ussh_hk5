import KewenTextLesson from "../../_components/KewenTextLesson";
import { paragraphs } from "../Kewen";

const AUDIO_SOURCE =
  "https://bh9cualrgy9xkq87.public.blob.vercel-storage.com/gthnq4/14-kewen.mp3";

export default function Page() {
  return (
    <KewenTextLesson
      lessonId="gthnq4bai14kewen"
      audioSource={AUDIO_SOURCE}
      paragraphs={paragraphs}
    >
      <div className="my-5 rounded-sm border border-stone-200 bg-white">
        <p className="border-l-3 mt-4 border-stone-600 px-4 text-lg font-semibold text-stone-700">
          Tóm tắt nội dung
        </p>
        <div className="space-y-3 p-4">
          <p className="ztai__zh text-2xl">
            星期天，“我”和麦克去图书城买书，又在商场买了一些小礼品，吃完午饭后骑车回学校。
          </p>
          <p className="ztai__zh text-2xl">
            回到学校，电梯正在维修，“我”只好提着箱子爬楼梯上十层。
          </p>
          <p className="ztai__zh text-2xl">
            到了门口才发现钥匙忘拔下来，还插在楼下的自行车上，正好麦克帮忙拿了上来。
          </p>
        </div>
      </div>
    </KewenTextLesson>
  );
}
