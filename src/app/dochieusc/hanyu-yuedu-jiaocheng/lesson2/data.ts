import type { YueduPassage, YueduSentence } from "@shared/types/yuedu-reading";

const s = (zh: string, py: string, vi: string): YueduSentence => ({
  zh,
  py,
  vi,
});

export const LESSON_TITLE_VI = "Lesson 2 · Bài 2";

/* 汉语阅读教程（第3版）第二册 – 第二课 */
export const PASSAGES: YueduPassage[] = [
  {
    id: "ketext",
    kind: "课文",
    title: "我头疼",
    titleVi: "Tôi đau đầu",
    paragraphs: [
      [
        s(
          "最近，我常常感到不舒服，头疼。",
          "Zuìjìn, wǒ chángcháng gǎndào bù shūfu, tóuténg.",
          "Gần đây tôi thường cảm thấy không khỏe, đau đầu.",
        ),
        s(
          "我去医院看了，大夫给我做了检查，最后告诉我，病不重，主要是没休息好。",
          "Wǒ qù yīyuàn kàn le, dàifu gěi wǒ zuò le jiǎnchá, zuìhòu gàosu wǒ, bìng bú zhòng, zhǔyào shì méi xiūxi hǎo.",
          "Tôi đến bệnh viện khám, bác sĩ làm kiểm tra cho tôi, cuối cùng nói bệnh không nặng, chủ yếu là do nghỉ ngơi chưa tốt.",
        ),
        s(
          "我想可能是前几天准备考试，学习时间太长，睡得太少了。",
          "Wǒ xiǎng kěnéng shì qián jǐ tiān zhǔnbèi kǎoshì, xuéxí shíjiān tài cháng, shuì de tài shǎo le.",
          "Tôi nghĩ có thể là mấy hôm trước ôn thi, học quá lâu, ngủ quá ít.",
        ),
      ],
      [
        s(
          "我在医院遇见了一个朋友，他在体育大学学习。",
          "Wǒ zài yīyuàn yùjiàn le yī gè péngyou, tā zài Tǐyù Dàxué xuéxí.",
          "Tôi gặp một người bạn ở bệnh viện, cậu ấy học ở Đại học Thể dục Thể thao.",
        ),
        s("他也来看病。", "Tā yě lái kànbìng.", "Cậu ấy cũng đến khám bệnh."),
        s(
          "我问他怎么了，他说，可能是因为同学过生日，他们在一起吃饭，饭菜吃得太多了，觉得不舒服。",
          "Wǒ wèn tā zěnme le, tā shuō, kěnéng shì yīnwèi tóngxué guò shēngrì, tāmen zài yīqǐ chīfàn, fàncài chī de tài duō le, juéde bù shūfu.",
          "Tôi hỏi cậu ấy bị sao, cậu ấy nói có thể do bạn học sinh nhật, họ cùng ăn cơm, ăn quá nhiều nên thấy khó chịu.",
        ),
        s(
          "大夫先给他检查，又让他去化验。",
          "Dàifu xiān gěi tā jiǎnchá, yòu ràng tā qù huàyàn.",
          "Bác sĩ khám cho cậu ấy trước, rồi bảo cậu ấy đi xét nghiệm.",
        ),
        s(
          "化验结果出来后，大夫说是消化不好，主要是由于吃喝不注意造成的。",
          "Huàyàn jiéguǒ chūlái hòu, dàifu shuō shì xiāohuà bù hǎo, zhǔyào shì yóuyú chīhē bú zhùyì zàochéng de.",
          "Sau khi có kết quả xét nghiệm, bác sĩ nói là tiêu hóa không tốt, chủ yếu do ăn uống không chú ý.",
        ),
        s(
          "朋友说以后一定得注意，不能高兴时吃得太多，吃坏了身体。",
          "Péngyou shuō yǐhòu yīdìng děi zhùyì, bù néng gāoxìng shí chī de tài duō, chī huài le shēntǐ.",
          "Bạn nói sau này nhất định phải chú ý, không thể lúc vui mà ăn quá nhiều, làm hại sức khỏe.",
        ),
      ],
    ],
  },
  {
    id: "yuedu",
    kind: "阅读短文",
    title: "感冒",
    titleVi: "Cảm cúm",
    paragraphs: [
      [
        s(
          "感冒是一种常见疾病。",
          "Gǎnmào shì yī zhǒng chángjiàn jíbìng.",
          "Cảm cúm là một bệnh thường gặp.",
        ),
        s(
          "感冒不是大病，但是它影响人们正常的工作、学习和生活。",
          "Gǎnmào bú shì dà bìng, dànshì tā yǐngxiǎng rénmen zhèngcháng de gōngzuò, xuéxí hé shēnghuó.",
          "Cảm không phải bệnh nặng, nhưng nó ảnh hưởng đến công việc, học tập và sinh hoạt bình thường của mọi người.",
        ),
        s(
          "许多人吃了感冒药，也要一个多星期以后才能好。",
          "Xǔduō rén chī le gǎnmàoyào, yě yào yī gè duō xīngqī yǐhòu cái néng hǎo.",
          "Nhiều người uống thuốc cảm cũng phải hơn một tuần sau mới khỏi.",
        ),
      ],
      [
        s(
          "感冒是由病毒感染引起的。",
          "Gǎnmào shì yóu bìngdú gǎnrǎn yǐnqǐ de.",
          "Cảm cúm là do nhiễm virus gây ra.",
        ),
        s(
          "感冒病毒大约有200种，主要有流感病毒、鼻病毒等。",
          "Gǎnmào bìngdú dàyuē yǒu liǎngbǎi zhǒng, zhǔyào yǒu liúgǎn bìngdú, bí bìngdú děng.",
          "Virus cảm cúm có khoảng 200 loại, chủ yếu có virus cúm, virus mũi…",
        ),
        s(
          "病毒种类太多，而且形态不同，给研制药物造成了困难。",
          "Bìngdú zhǒnglèi tài duō, érqiě xíngtài bù tóng, gěi yánzhì yàowù zàochéng le kùnnan.",
          "Loại virus quá nhiều, hơn nữa hình thái khác nhau, gây khó khăn cho việc nghiên cứu chế tạo thuốc.",
        ),
        s(
          "目前，还没有研制出能治疗所有感冒病毒的药。",
          "Mùqián, hái méiyǒu yánzhì chū néng zhìliáo suǒyǒu gǎnmào bìngdú de yào.",
          "Hiện nay vẫn chưa nghiên cứu ra loại thuốc chữa được tất cả virus cảm cúm.",
        ),
        s(
          "科学家们在研究中发现，虽然病毒的外形多种多样，但是它们都有相同的构造。",
          "Kēxuéjiāmen zài yánjiū zhōng fāxiàn, suīrán bìngdú de wàixíng duō zhǒng duō yàng, dànshì tāmen dōu yǒu xiāngtóng de gòuzào.",
          "Các nhà khoa học phát hiện trong nghiên cứu rằng, tuy hình dạng bên ngoài của virus rất đa dạng, nhưng chúng đều có cấu tạo giống nhau.",
        ),
        s(
          "科学家们正在寻找理想的药。",
          "Kēxuéjiāmen zhèngzài xúnzhǎo lǐxiǎng de yào.",
          "Các nhà khoa học đang tìm loại thuốc lý tưởng.",
        ),
        s(
          "要是有一天这种药研制成功了，感冒就能很快治好了。",
          "Yàoshi yǒu yī tiān zhè zhǒng yào yánzhì chénggōng le, gǎnmào jiù néng hěn kuài zhìhǎo le.",
          "Nếu một ngày loại thuốc này nghiên cứu thành công, cảm cúm sẽ có thể chữa khỏi rất nhanh.",
        ),
      ],
    ],
  },
];
