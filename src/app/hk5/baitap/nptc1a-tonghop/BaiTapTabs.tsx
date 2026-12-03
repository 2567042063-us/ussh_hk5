"use client";

import { useState } from "react";

import ChonViTri from "./ChonViTri";
import DienTuTracNghiem from "./DienTuTracNghiem";
import NghiaTuGachChan from "./NghiaTuGachChan";
import OnTapNguPhap from "./OnTapNguPhap";
import SuaCauSai from "./SuaCauSai";

// Muốn thêm bộ bài tập mới: tạo data/xxx.ts + exercises/Xxx.tsx rồi thêm một dòng vào đây.
const SETS = [
  { id: "ontap", title: "Ôn tập ngữ pháp (练习 1–9)", Comp: OnTapNguPhap },
  { id: "sua", title: "Sửa câu sai", Comp: SuaCauSai },
  { id: "vitri", title: "Chọn vị trí (51–60)", Comp: ChonViTri },
  { id: "dien", title: "Điền chỗ trống (61–80)", Comp: DienTuTracNghiem },
  { id: "nghia", title: "Nghĩa từ gạch chân (81–100)", Comp: NghiaTuGachChan },
];

export default function BaiTapTabs() {
  const [tab, setTab] = useState(SETS[0].id);

  return (
    <div className="w-full min-w-0">
      <nav className="flex flex-wrap gap-2 overflow-x-auto pb-2 pt-3">
        {SETS.map((s) => (
          <button
            key={s.id}
            onClick={() => setTab(s.id)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium ${
              s.id === tab
                ? "bg-stone-50 text-sky-900"
                : "bg-sky-800 text-sky-100"
            }`}
          >
            {s.title}
          </button>
        ))}
      </nav>

      {/* Render tất cả nhưng ẩn bộ không chọn, để giữ tiến độ khi chuyển tab */}
      {SETS.map(({ id, Comp }) => (
        <div key={id} className={id === tab ? "" : "hidden"}>
          <Comp />
        </div>
      ))}
    </div>
  );
}
