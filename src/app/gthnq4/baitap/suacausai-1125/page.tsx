import Link from "next/link";

import LessonLayout from "../../LessonLayout";
import { baitapq4 } from "../../lessons/baitap";
import BaiTapSuaCauSai1125 from "./BaiTapSuaCauSai1125";

export default function Page() {
  return (
    <LessonLayout lesson={baitapq4} hideHeader>
      <BaiTapSuaCauSai1125 />
      <section className="mx-auto mt-4 w-full max-w-xl rounded-sm bg-stone-50 p-4 md:p-6">
        <p dir="ltr">
          <strong>Lưu &yacute; về đ&aacute;p &aacute;n trong file PDF:</strong>{" "}
          ở b&agrave;i 15 c&acirc;u (2), (3), (4), đ&aacute;p &aacute;n trong
          file kh&ocirc;ng khớp với c&acirc;u hỏi (v&iacute; dụ c&acirc;u 2 ghi
          &quot;才 &rarr; 再&quot; nhưng c&acirc;u kh&ocirc;ng c&oacute; chữ
          才). M&igrave;nh đ&atilde; tự sửa theo nội dung c&acirc;u v&agrave;
          ghi ch&uacute; m&agrave;u v&agrave;ng ngay tr&ecirc;n c&acirc;u
          đ&oacute;. Bạn n&ecirc;n kiểm tra lại với gi&aacute;o vi&ecirc;n.
        </p>
        <p dir="ltr">Ngo&agrave;i ra:</p>
        <ul dir="ltr">
          <li>
            <strong>B&agrave;i 13 c&acirc;u 4:</strong> đ&aacute;p &aacute;n
            s&aacute;ch chỉ th&ecirc;m 被. M&igrave;nh viết th&ecirc;m 走
            (借走了) cho tự nhi&ecirc;n hơn v&agrave; c&oacute; ghi ch&uacute;
            trong phần giải th&iacute;ch.
          </li>
          <li>
            <strong>B&agrave;i 16 c&acirc;u 6:</strong> ngo&agrave;i đổi 来
            &rarr; 说, m&igrave;nh bỏ lu&ocirc;n 很 v&igrave; sau
            越&hellip;越&hellip; kh&ocirc;ng d&ugrave;ng 很.
          </li>
          <li>
            <strong>Bài 20 câu 6</strong>(
            <span className="ztai__zh">没听懂</span>{" "}
            <span className="ztai__py">méi tīngdǒng</span>→
            <span className="ztai__zh">听不懂</span>{" "}
            <span className="ztai__py">tīng bu dǒng</span>):
            <span className="ztai__zh">没听懂</span> thực ra vẫn nói được. Mình
            sửa theo đáp án file và ghi chú lại trong phần “ghi chú”.
          </li>
          <li>
            <strong>Bài 21 câu 6:</strong> trùng với Bài 20 câu 8 (
            <span className="ztai__zh">这个包儿放得不下这么多书</span>
            <span className="ztai__py">
              Zhège bāor fàng de bu xià zhème duō shū
            </span>
            ). Mình giữ cả hai và ghi chú ở câu đó.
          </li>
          <li>
            <strong>Bài 24 câu 3:</strong> đổi
            <span className="ztai__zh">所以</span>{" "}
            <span className="ztai__py">suǒyǐ</span>→
            <span className="ztai__zh">但是</span>{" "}
            <span className="ztai__py">dànshì</span>
            cũng đúng ngữ pháp nhưng nghĩa khác. Mình để đáp án chính theo file
            (<span className="ztai__zh">因为…所以…</span>{" "}
            <span className="ztai__py">yīnwèi… suǒyǐ…</span>) và chấp nhận thêm
            <span className="ztai__zh">虽然…但是…</span>{" "}
            <span className="ztai__py">suīrán… dànshì…</span>.
          </li>
          <li>
            <strong>Bài 25 câu 6:</strong> đáp án file
            <span className="ztai__zh">我以前连一次中国也没有来过</span>
            <span className="ztai__py">
              Wǒ yǐqián lián yí cì Zhōngguó yě méiyǒu lái guo
            </span>
            nghe hơi gượng. Mình giữ theo file, ghi chú cách nói tự nhiên hơn và
            chấp nhận thêm
            <span className="ztai__zh">我以前一次也没有来过中国。</span>
            <span className="ztai__py">
              Wǒ yǐqián yí cì yě méiyǒu lái guo Zhōngguó.
            </span>
          </li>

          <li>
            <Link
              href="https://drive.google.com/file/d/1WoIP_sfByMnqAvD_v7aDRGvwo1Blvqfj/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Đối chiếu với file đáp án gốc PDF
            </Link>
          </li>
        </ul>
      </section>
    </LessonLayout>
  );
}
