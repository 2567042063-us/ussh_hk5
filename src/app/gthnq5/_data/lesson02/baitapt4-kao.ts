export const MEANINGS = [
  {
    no: 1,
    vi: "dựa; kê; tựa",
    zh: "坐着或站着时，让身体一部分重量由别人或物体支持着(人)。",
    examples: [
      { zh: "靠枕。", vi: "Gối tựa." },
      { zh: "两人背靠背坐着。", vi: "Hai người ngồi tựa lưng vào nhau." },
      { zh: "靠着椅子打盹儿。", vi: "Dựa vào ghế ngủ gật." },
    ],
  },
  {
    no: 2,
    vi: "dựng",
    zh: "(物体)凭借别的东西的支持立着或竖起来。",
    examples: [
      { zh: "你把梯子靠在墙上。", vi: "Bạn dựng cái thang vào tường." },
      { zh: "扁担靠在门背后。", vi: "Đòn gánh dựng sau cánh cửa." },
    ],
  },
  {
    no: 3,
    vi: "cập; áp sát",
    zh: "接近；挨近。",
    examples: [
      { zh: "我家靠海。", vi: "Nhà tôi gần biển." },
      { zh: "船靠岸。", vi: "Thuyền cập bờ." },
    ],
  },
  {
    no: 4,
    vi: "dựa vào; nhờ vào",
    zh: "依靠。",
    examples: [
      { zh: "靠劳动生活。", vi: "Sống dựa vào lao động." },
      {
        zh: "学习全靠自己的努力。",
        vi: "Việc học hoàn toàn dựa vào nỗ lực của bản thân.",
      },
    ],
  },
];

export const EXERCISE = [
  {
    tokens: ["家", "我们", "工资", "靠", "生活", "父亲", "的"],
    answer: "我们家靠父亲的工资生活",
    vi: "Gia đình chúng tôi sống nhờ vào tiền lương của bố.",
    tip: "我们家 là chủ ngữ. 靠 + danh từ (父亲的工资) + động từ 生活: “sống dựa vào …”. Đây là nghĩa 4 của 靠.",
  },
  {
    tokens: ["水果", "发", "财", "这", "而", "了", "家", "靠", "商店", "经营"],
    answer: "这家商店靠经营水果而发了财",
    vi: "Cửa hàng này nhờ kinh doanh trái cây mà phát tài.",
    tip: "这家商店 (lượng từ 家 đi với 商店) làm chủ ngữ. 靠 + 经营水果 (nhờ kinh doanh trái cây), 而 nối cách thức với kết quả 发了财 (phát tài, 发财 là từ li hợp nên 了 chen giữa).",
  },
  {
    tokens: ["她", "熟睡", "肩膀", "着", "我", "靠", "的"],
    answer: "她靠着我的肩膀熟睡",
    vi: "Cô ấy tựa vào vai tôi ngủ say.",
    tip: "靠着 + danh từ (我的肩膀): “tựa vào …”, 着 chỉ trạng thái đang duy trì. Đây là nghĩa 1 của 靠. 熟睡 đứng cuối làm động từ chính.",
  },
];
