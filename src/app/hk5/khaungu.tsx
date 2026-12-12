import KhauNguCKDetails from "./KhauNguCKDetails";

export default function KhauNgu() {
  return (
    <div className="max-w-200 mx-auto mb-10">
      <h2 className="mb-5 border-b-2 border-t-2 border-dashed border-sky-600 py-3 text-center text-2xl font-extralight leading-tight text-sky-600 dark:border-sky-300 dark:text-sky-300">
        Khẩu ngữ
      </h2>
      {/* Extra Info Banner */}
      <div className="my-5 rounded-2xl">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-2xl font-bold text-sky-600 dark:text-sky-400">
            📌 📌 📌 Soạn Khẩu Ngữ + Giao Tiếp SC
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            4KN; 8GT; + (chưa có) CK KN
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-white p-5 shadow dark:bg-slate-700">
        <h4 className="text-center text-xl text-cyan-600 dark:text-cyan-400">
          GK (26/12)
        </h4>
        <ul>
          <li>
            4 chủ đề, bốc thăm ngẫu nhiên.
            <br />
            Tự bắt cặp sẵn, nếu không có cặp thì GV chọn ngẫu nhiên.
            <br />
            trình bày khoảng 3-5 phút.
          </li>
          <li>
            Phần 1 (8 điểm): nội dung 4.0, ngữ pháp 2.0, diễn đạt (ngữ âm + lưu
            loát) 2.0.
          </li>
          <li>Phần 2 (2 điểm): phản xạ, trả lời câu hỏi của GV.</li>
        </ul>
        <div className="tblwrap">
          <table className="ztai__table w-full">
            <tbody>
              <tr>
                <th>#</th>
                <th>Chủ đề</th>
                <th>Nghĩa</th>
              </tr>
              <tr>
                <td>1</td>
                <td>
                  <span className="ztai__zh text-2xl leading-[1.55]">
                    学习汉语的目标
                  </span>
                  <br />
                  <small>Xuéxí Hànyǔ de mùbiāo</small>
                </td>
                <td>Mục tiêu học tiếng Hán</td>
              </tr>
              <tr>
                <td>2</td>
                <td>
                  <span className="ztai__zh text-2xl leading-[1.55]">
                    一次难忘的购物经历
                  </span>
                  <br />
                  <small>Yí cì nánwàng de gòuwù jīnglì</small>
                </td>
                <td>Một trải nghiệm mua sắm khó quên</td>
              </tr>
              <tr>
                <td>3</td>
                <td>
                  <span className="ztai__zh text-2xl leading-[1.55]">
                    说说你这个假期的计划
                  </span>
                  <br />
                  <small>Shuōshuo nǐ zhège jiàqī de jìhuà</small>
                </td>
                <td>Kế hoạch của bạn trong kỳ nghỉ này</td>
              </tr>
              <tr>
                <td>4</td>
                <td>
                  <span className="ztai__zh text-2xl leading-[1.55]">
                    说说你所在城市的季节特点
                  </span>
                  <br />
                  <small>Shuōshuo nǐ suǒzài chéngshì de jìjié tèdiǎn</small>
                </td>
                <td>Đặc điểm các mùa ở thành phố bạn sống</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h4 className="mt-5 text-center text-xl text-cyan-600 dark:text-cyan-400">
          CK (15/01)
        </h4>
        <KhauNguCKDetails />
      </div>
    </div>
  );
}
