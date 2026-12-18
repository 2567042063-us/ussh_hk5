const LESSON_TITLES = [
  "一",
  "二",
  "三",
  "四",
  "五",
  "六",
  "七",
  "八",
  "九",
  "十",
  "十一",
  "十二",
  "十三",
  "十四",
  "十五",
  "十六",
  "十七",
  "十八",
  "十九",
  "二十",
  "二十一",
  "二十二",
  "二十三",
] as const;
// 495510188-汉语阅读教程第二册
export const hanyuyuedujiaocheng = {
  id: "hanyuyuedujiaocheng",
  title: "汉语阅读教程 - 第二册",
  basePath: "/dochieusc/hanyu-yuedu-jiaocheng/lesson1",
  menu: LESSON_TITLES.map((lessonTitle, index) => {
    const lessonNumber = index + 1;

    return {
      id: `hanyu-yuedu-jiaochenglesson${lessonNumber}`,
      title: `课文${lessonTitle}`,
      href: `/dochieusc/hanyu-yuedu-jiaocheng/lesson${lessonNumber}`,
    };
  }),
} satisfies LessonConfig;
