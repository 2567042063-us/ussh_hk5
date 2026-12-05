## notes

### Game đồng nghĩa:

Mỗi câu hiện một từ, bạn chọn từ đồng nghĩa hoặc gần nghĩa trong 4 lựa chọn. Mỗi lần hỏi, từ được chọn ngẫu nhiên trong cả nhóm nên bạn luyện cả hai chiều (ví dụ lúc hỏi 丈夫, lúc hỏi 老公).
Có nút "Gợi ý nghĩa" để xem Hán Việt và nghĩa của từ đề bài.
Chọn xong sẽ hiện Hán Việt, pinyin, nghĩa của cả 4 lựa chọn và toàn bộ nhóm đồng nghĩa kèm ghi chú.
Nhóm trả lời sai bị đưa xuống cuối và hỏi lại. Mỗi lượt có 20 nhóm; muốn đổi thì sửa _**GAME_SIZE**_ đầu file (đặt 0 để chơi cả 82 nhóm).
Màn hình kết thúc có tổng kết, danh sách nhóm sai, nút "Chơi lại" và "Ôn lại nhóm sai".
Danh sách từ đồng nghĩa: bảng gồm chữ Hán, pinyin, Hán Việt, nghĩa, chia hai phần "Danh sách của bạn" và "Bổ sung từ Đơn nguyên 2 + 3", có ô tìm kiếm không cần gõ dấu.

### Dùng và sửa

Dùng: import SynonymGame from "../shared/SynonymGame"; <SynonymGame />. File dùng cùng các class ztai__zh, ztai__py, ztai__vi như các file trước.

Thêm nhóm mới: mở synonymsData.ts, thêm { terms: [U(...), A(...)], note: "..." } vào LIST_USER hoặc LIST_ADD. U là từ của bạn, A là từ do mình thêm; hai hàm này chỉ khác nhau ở nhãn "mình thêm".
