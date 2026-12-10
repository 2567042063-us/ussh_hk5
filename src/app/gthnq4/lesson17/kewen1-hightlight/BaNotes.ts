export type BaAlt = { zh: string; py: string; vi: string };

export type BaNote = {
  /** Khung câu: 把 + tân ngữ + động từ + thành phần sau */
  structure: string;
  /** Vai trò của 把 trong câu này */
  role: string;
  /** Vì sao cần / nên dùng 把 */
  why: string;
  /** Cách nói khác không dùng 把 */
  alts: BaAlt[];
  /** Ghi chú khác biệt sắc thái */
  altNote: string;
};

/**
 * Khoá = id câu trong trang: `p{đoạn}-{câu}`.
 * Mảng = các chữ 把 trong câu đó, theo thứ tự từ trái sang phải.
 */
export const baNotes: Record<string, BaNote[]> = {
  "p0-2": [
    {
      structure: "把 + 自己亲手做的菜 + 带 + 到晚会上来",
      role: "Đưa tân ngữ “自己亲手做的菜” (món ăn tự tay làm) lên trước động từ để nói món đó bị “xử lý” thế nào: được mang đến buổi liên hoan.",
      why: "Sau 带 có bổ ngữ nơi chốn/xu hướng 到晚会上来, mà tân ngữ lại dài và đã xác định (món của chính mình). Dùng 把 để câu gọn và nhấn mạnh việc “mang đến đâu”.",
      alts: [
        {
          zh: "班长要求我们那天带自己亲手做的菜到晚会上来，让大家品尝。",
          py: "Bānzhǎng yāoqiú wǒmen nà tiān dài zìjǐ qīnshǒu zuò de cài dào wǎnhuì shang lái, ràng dàjiā pǐncháng.",
          vi: "Lớp trưởng yêu cầu hôm đó chúng tôi mang món ăn tự tay làm đến buổi liên hoan, để mọi người nếm thử.",
        },
      ],
      altNote:
        "Nói được, nghĩa gần như nhau. Câu có 把 nhấn mạnh hơn vào món ăn đó và nơi nó phải được mang tới.",
    },
  ],
  "p1-0": [
    {
      structure: "把 + 它 (大教室) + 布置 + 成会场",
      role: "Đưa “它” (phòng học lớn) lên trước động từ để nói nó bị biến thành cái gì: thành hội trường.",
      why: "布置成……là bổ ngữ kết quả “thành”. Khi có tân ngữ thì phải dùng 把 đưa tân ngữ lên trước; không nói được “布置它成会场”.",
      alts: [
        {
          zh: "我们最好借一个大教室，布置成会场。",
          py: "Wǒmen zuìhǎo jiè yí ge dà jiàoshì, bùzhì chéng huìchǎng.",
          vi: "Tốt nhất là chúng ta mượn một phòng học lớn, trang trí thành hội trường.",
        },
      ],
      altNote:
        "Nếu lược “它” (vì vế trước đã nói rồi) thì bỏ được 把. Còn đã có tân ngữ “它” thì bắt buộc dùng 把.",
    },
  ],
  "p2-0": [
    {
      structure: "把 + 那个大教室 + 借 + 给我们",
      role: "Đưa tân ngữ xác định “那个大教室” (phòng học lớn kia) lên trước để nói nó được chuyển giao cho ai: cho chúng tôi mượn.",
      why: "借给 = cho mượn (chuyển vật cho người khác). Động từ có 给 + người nhận thường đi với 把 khi tân ngữ là vật đã xác định (có 那个).",
      alts: [
        {
          zh: "她答应借给我们那个大教室。",
          py: "Tā dāying jiè gěi wǒmen nàge dà jiàoshì.",
          vi: "Cô ấy đồng ý cho chúng tôi mượn phòng học lớn đó.",
        },
      ],
      altNote:
        "Bỏ 把 được vì 借给 có thể mang tân ngữ đứng sau. Dùng 把 thì “phòng học lớn kia” nổi bật hơn.",
    },
  ],
  "p2-1": [
    {
      structure: "把 + 教室 + 打扫 + 了一下儿",
      role: "Nói phòng học được “xử lý” bằng việc quét dọn một lượt.",
      why: "Sau động từ có thêm 了 và 一下儿 (số lượng/thời gian ngắn). 把 giữ tân ngữ ở trước, để phần “打扫了一下儿” đứng cuối câu như kết quả của hành động.",
      alts: [
        {
          zh: "服务员打扫了一下教室。",
          py: "Fúwùyuán dǎsǎo le yíxià jiàoshì.",
          vi: "Nhân viên phục vụ đã quét dọn phòng học một lượt.",
        },
      ],
      altNote:
        "Nói được. Khi không dùng 把 thì 一下 đứng trước tân ngữ (打扫了一下教室).",
    },
    {
      structure: "把 + 门和窗户 + 也都擦 + 得干干净净的",
      role: "Tân ngữ thứ hai cũng được “xử lý”: lau cho sạch sẽ.",
      why: "擦得干干净净的 là bổ ngữ trạng thái (得). Có 得 thì tân ngữ không đứng ngay sau động từ được, nên đưa lên trước bằng 把 (hoặc phải lặp động từ).",
      alts: [
        {
          zh: "门和窗户也都擦得干干净净的。",
          py: "Mén hé chuānghu yě dōu cā de gānganjìngjìng de.",
          vi: "Cửa ra vào và cửa sổ cũng đều được lau sạch sẽ.",
        },
      ],
      altNote:
        "Đưa “门和窗户” lên làm chủ đề, nghĩa thiên về bị động (“được lau”), không còn nêu rõ ai lau.",
    },
  ],
  "p3-0": [
    {
      structure: "把 + 桌子 + 摆 + 成了一个大圆圈儿",
      role: "Nói những chiếc bàn bị sắp xếp và kết quả là thành một vòng tròn lớn.",
      why: "摆成 là bổ ngữ kết quả “thành”. Có tân ngữ (桌子) thì dùng 把 đưa lên trước động từ.",
      alts: [
        {
          zh: "桌子摆成了一个大圆圈儿。",
          py: "Zhuōzi bǎi chéng le yí ge dà yuánquānr.",
          vi: "Bàn được xếp thành một vòng tròn lớn.",
        },
        {
          zh: "我们用桌子摆了一个大圆圈儿。",
          py: "Wǒmen yòng zhuōzi bǎi le yí ge dà yuánquānr.",
          vi: "Chúng tôi dùng bàn xếp thành một vòng tròn lớn.",
        },
      ],
      altNote:
        "Câu đầu thiên về bị động (bỏ “chúng tôi”). Câu thứ hai dùng 用 chỉ vật liệu: nhấn việc “làm ra vòng tròn”, không nhấn việc bàn bị sắp xếp lại.",
    },
    {
      structure: "把 + “圣诞——新年快乐”几个大字 + 贴 + 在了黑板上",
      role: "Nhấn mấy chữ lớn đó cuối cùng nằm ở đâu: được dán lên bảng đen.",
      why: "贴在 + nơi chốn là kết quả vị trí của hành động. Tân ngữ đã xác định (đúng mấy chữ được trích dẫn) nên dùng 把 rất tự nhiên.",
      alts: [
        {
          zh: "爱德华在黑板上贴了“圣诞——新年快乐”几个大字。",
          py: "Àidéhuá zài hēibǎn shang tiē le “Shèngdàn——xīnnián kuàilè” jǐ ge dà zì.",
          vi: "Edward dán mấy chữ lớn “Giáng sinh — Chúc mừng năm mới” lên bảng đen.",
        },
      ],
      altNote:
        "Đưa nơi chốn lên trước động từ bằng 在, nghĩa gần như nhau. 把 nhấn “mấy chữ này được dán đi đâu”, còn 在……贴 nhấn “dán ở đâu”.",
    },
  ],
  "p4-0": [
    {
      structure: "把 + 音响 + 也搬 + 到教室里来了",
      role: "Nói dàn âm thanh cũng bị “chuyển” vào phòng học.",
      why: "搬到……来 có bổ ngữ nơi chốn + xu hướng, và “音响” là vật đã xác định (dùng cho tiết mục hát nhảy), nên đưa nó lên trước động từ bằng 把.",
      alts: [
        {
          zh: "所以音响也搬到教室里来了。",
          py: "Suǒyǐ yīnxiǎng yě bān dào jiàoshì li lái le.",
          vi: "Nên dàn âm thanh cũng được khiêng vào phòng học.",
        },
      ],
      altNote:
        "Đưa “音响” lên làm chủ đề thì bỏ được 把, nhưng nghĩa thành bị động và không nói rõ ai khiêng.",
    },
  ],
  "p4-1": [
    {
      structure: "把 + 它 (圣诞树) + 摆 + 在了教室的前边",
      role: "“它” là cây thông Noel vừa nhắc ở vế trước. 把 nói cây đó được đặt ở đâu: phía trước phòng học.",
      why: "摆在 + nơi chốn cần tân ngữ đứng trước động từ. Tân ngữ là đại từ “它” (chắc chắn đã xác định) nên rất hợp với 把.",
      alts: [
        {
          zh: "圣诞树摆在了教室的前边。",
          py: "Shèngdànshù bǎi zài le jiàoshì de qiánbian.",
          vi: "Cây thông Noel được đặt ở phía trước phòng học.",
        },
        {
          zh: "我们在教室的前边摆了一棵圣诞树。",
          py: "Wǒmen zài jiàoshì de qiánbian bǎi le yì kē Shèngdànshù.",
          vi: "Chúng tôi đặt một cây thông Noel ở phía trước phòng học.",
        },
      ],
      altNote:
        "Câu thứ hai dùng “一棵” (chưa xác định) nên không cần 把. Còn ở bài này cây đã được nhắc rồi (xác định, dùng 它) nên dùng 把 là tự nhiên nhất.",
    },
    {
      structure: "用彩灯和彩带 + 把 + 它 + 装饰 + 得非常漂亮",
      role: "Nói cây thông Noel được trang trí thành ra thế nào: rất đẹp. 用彩灯和彩带 là phương tiện, đứng trước 把.",
      why: "装饰得非常漂亮 là bổ ngữ trạng thái (得). Có tân ngữ “它” thì phải đưa lên trước bằng 把.",
      alts: [
        {
          zh: "它被彩灯和彩带装饰得非常漂亮。",
          py: "Tā bèi cǎidēng hé cǎidài zhuāngshì de fēicháng piàoliang.",
          vi: "Nó được trang trí rất đẹp bằng đèn màu và dây ruy băng.",
        },
      ],
      altNote:
        "Chuyển sang câu bị động với 被: tân ngữ làm chủ ngữ, nghĩa giống nhưng nhấn vào cây thông chứ không nhấn người trang trí.",
    },
  ],
  "p5-0": [
    {
      structure: "还没 + 把 + 这事儿 + 告诉 + 她",
      role: "Nói chuyện “này” (chuyện quà sinh nhật vừa nhắc) vẫn chưa được nói cho bạn ấy.",
      why: "Ở đây 把 gần như tuỳ chọn: “这事儿” là chuyện đã xác định, đưa lên trước động từ cho mạch văn liền với câu trước. Lưu ý: phủ định 没 đặt trước 把, không đặt sau.",
      alts: [
        {
          zh: "我们还没告诉她这事儿。",
          py: "Wǒmen hái méi gàosu tā zhè shìr.",
          vi: "Chúng tôi vẫn chưa nói chuyện này với bạn ấy.",
        },
      ],
      altNote:
        "Rất tự nhiên, thậm chí là cách nói thông thường nhất (告诉 + người + việc). Dùng 把 thì “chuyện này” được nhấn nhẹ hơn.",
    },
  ],
  "p5-1": [
    {
      structure: "再 + 把 + 生日礼物 + 送 + 给她",
      role: "Nói món quà sinh nhật (đã chuẩn bị ở câu trước) sẽ được trao cho bạn ấy vào buổi liên hoan.",
      why: "送给她 là chuyển vật cho người nhận; tân ngữ đã xác định. Phó từ như 再 đứng trước 把.",
      alts: [
        {
          zh: "到晚会上再送给她生日礼物。",
          py: "Dào wǎnhuì shang zài sòng gěi tā shēngrì lǐwù.",
          vi: "Đến buổi liên hoan mới tặng quà sinh nhật cho bạn ấy.",
        },
        {
          zh: "到晚会上再送生日礼物给她。",
          py: "Dào wǎnhuì shang zài sòng shēngrì lǐwù gěi tā.",
          vi: "Đến buổi liên hoan mới tặng quà sinh nhật cho bạn ấy.",
        },
      ],
      altNote:
        "Cả hai đều nói được, 把 không bắt buộc. Dùng 把 thì “món quà sinh nhật” là trọng tâm của hành động.",
    },
  ],
  "p6-0": [
    {
      structure: "把 + 教室 + 布置 + 好 (以后)",
      role: "Nói phòng học đã được trang trí xong rồi (rồi mới mời thầy cô xem).",
      why: "好 là bổ ngữ kết quả đơn giản, nên 把 không bắt buộc. Dùng 把 để nêu rõ “phòng học” là đối tượng đã được xử lý xong.",
      alts: [
        {
          zh: "我们布置好教室以后，请老师来看了看。",
          py: "Wǒmen bùzhì hǎo jiàoshì yǐhòu, qǐng lǎoshī lái kàn le kàn.",
          vi: "Sau khi trang trí xong phòng học, chúng tôi mời thầy cô đến xem.",
        },
      ],
      altNote:
        "Bổ ngữ kết quả đơn giản (好, 完…) cho phép tân ngữ đứng sau, nên bỏ 把 hoàn toàn bình thường.",
    },
    {
      structure: "你们 + 把 + 教室 + 布置 + 得真漂亮",
      role: "Lời khen của thầy cô: phòng học được các em trang trí thành ra rất đẹp.",
      why: "布置得真漂亮 là bổ ngữ trạng thái (得). Có tân ngữ “教室” thì dùng 把 đưa lên trước động từ, là cách nói gọn và tự nhiên nhất.",
      alts: [
        {
          zh: "教室你们布置得真漂亮！",
          py: "Jiàoshì nǐmen bùzhì de zhēn piàoliang!",
          vi: "Phòng học các em trang trí đẹp thật đấy!",
        },
        {
          zh: "你们布置教室布置得真漂亮！",
          py: "Nǐmen bùzhì jiàoshì bùzhì de zhēn piàoliang!",
          vi: "Các em trang trí phòng học đẹp thật đấy!",
        },
      ],
      altNote:
        "Câu thứ nhất đưa “教室” lên làm chủ đề. Câu thứ hai lặp động từ (布置……布置得……), đúng ngữ pháp nhưng nặng nề hơn câu dùng 把.",
    },
  ],
};
