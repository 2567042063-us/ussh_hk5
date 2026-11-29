# Đơn nguyên 2

## Hỗ trợ 7 dạng bài tập:

| Dạng                           | Bài dùng       |
| ------------------------------ | -------------- |
| 选择解释 (giải nghĩa từ)       | Cả 4 bài       |
| 选择答案 (chọn đáp án)         | Cả 4 bài       |
| 判断正误 (đúng/sai)            | Cả 4 bài       |
| 填空 (điền chỗ trống)          | Bài 1, 3, 4    |
| 回答问题 (trả lời câu hỏi)     | Bài 1, 2, 3, 4 |
| 连句成段 (sắp xếp câu)         | Bài 2          |
| 用汉语解释词语 (giải thích từ) | Bài 4          |

## Tính năng

- Sau khi chọn đáp án: trắc nghiệm hiện pinyin và nghĩa của câu hỏi cùng cả 4 lựa chọn. Đúng/sai hiện pinyin, nghĩa và một dòng giải thích. Điền chỗ trống, 连句成段 và 解释词语 hiện pinyin và nghĩa của đáp án.
- Trả lời câu hỏi và giải thích từ: bấm vào câu hỏi hoặc từ là hiện câu trả lời mẫu, không có ô nhập.
- Popup khi hover chữ khó ở Bài khoá

## Thêm popup cho từ 收入

Thêm hai chỗ:

Bảng vocab: 收入 shōurù, Hán Việt "thu nhập", nghĩa "thu nhập, khoản tiền kiếm được", gần nghĩa 收益, 进项.
Mục usage: ghi chú cách dùng ngắn, gồm nghĩa danh từ và động từ, cách nói 收入高/低, và trái nghĩa 支出/开销.

Từ 收入 sẽ gạch chấm trong câu "妻子的收入成为家庭经济的重要来源之一…". Vì nó nằm trong vocab, nó cũng sẽ xuất hiện thêm trong tab Từ vựng.

> Muốn thêm popup cho từ khác ở bất kỳ bài nào, CHỈ CẦN thêm một dòng vào vocab (chữ Hán, pinyin, Hán Việt, nghĩa, đồng nghĩa). Dòng ghi chú cách dùng trong usage thì không bắt buộc.

练习(四) Điền chỗ trống == 练习(四) 填空
练习(五) = 练习(五) 回答问题 (Trả lời câu hỏi), 连句成段, 用汉语解释词语 (giải thích từ)

## Các khoá chính:

| Muốn sửa                                            | Chỗ sửa                                                               |
| --------------------------------------------------- | --------------------------------------------------------------------- |
| Bài khoá                                            | `paras` (mỗi câu gồm `zh`, `py`, `vi`)                                |
| Thêm từ vào bảng từ vựng và popup hover             | thêm một dòng vào `vocab`                                             |
| Ghi chú cách dùng trong popup                       | `usage`, khoá là chữ Hán đúng như trong `vocab`                       |
| Đáp án trắc nghiệm                                  | `a` trong `ex1` / `ex2`; `a` đếm từ 0, tức A=0, B=1, C=2, D=3         |
| Đáp án đúng/sai                                     | `a: true/false` trong `ex3`                                           |
| Điền chỗ trống, hỏi đáp, sắp xếp câu, giải thích từ | mảng `extras` (`kind` là `"fill"`, `"qa"`, `"order"` hoặc `"define"`) |
