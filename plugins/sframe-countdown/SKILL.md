---
name: sframe-countdown
description: Plan, research and produce ranked Top N or numbered YouTube episodes in SFrame. Use for Top 5, Top 7, Top 10, bảng xếp hạng, đếm ngược sự kiện lịch sử, động vật, bí ẩn, khoa học và thiên tai. Use a subject guide alone for single-topic documentaries without a countdown.
---

# Dựng một tập đếm ngược

Giữ đúng phạm vi từ danh sách ý tưởng đến bản phim. Tra skill đang bật bằng `sframe skills list --json` và `sframe skills path <name> --json`. Các hướng dẫn chủ đề dưới đây dùng độc lập. Chỉ phối hợp plugin bổ sung khi đã bật.

1. Đọc [luật xếp hạng](references/ranking.md). Chốt N, phạm vi, tiêu chí, đối tượng khán giả, thời lượng dự kiến và tỷ lệ khung hình. Nếu có đánh giá chủ quan, công bố ngay trong lời mở.
2. Chọn tài liệu theo đề bài. Kết hợp khi cần, chẳng hạn một thảm họa lịch sử.
   - [Lịch sử và bản đồ](references/history.md)
   - [Động vật và mẫu tập 90 giây hoặc 10 phút](references/animals.md)
   - [Bí ẩn](references/mysteries.md)
   - [Khoa học](references/science.md)
   - [Thảm họa](references/disasters.md)
3. Lập một dòng cho mỗi mục gồm ID ổn định, hạng, tên, câu khẳng định, URL trực tiếp kèm vị trí bằng chứng, hạn chế, lý do xếp hạng, cảnh kiểm chứng và quyền sử dụng tư liệu. Ưu tiên nguồn sơ cấp và tổ chức chuyên môn. Kiểm tra chéo kỷ lục. Thiếu căn cứ thì báo rõ và đề xuất thu hẹp phạm vi.
4. Viết theo [kể chuyện](references/storytelling.md), nối bằng [chuyển cảnh](references/transitions.md), rà [giữ chân](references/retention.md). Nộp kịch bản và dừng để duyệt theo sframe-filmmaking trước khi dựng.

## Dựng tập đã duyệt

**Nghiêm cấm dựng kiểu slideshow.** Áp dụng mục Mandatory motion review trong sframe-filmmaking. Hạng và tên chỉ hiện ngắn trên cảnh đang diễn ra. Không giữ cột xếp hạng, chia đôi màn hình cố định hoặc thay ảnh trong cùng một khung. Mỗi mục phải có hành động và hệ quả nhìn thấy được. Zoom ảnh, chuyển trang, số chạy và phụ đề không thay thế diễn biến. Xem khi tắt tiếng và kiểm lại nhịp với lời kể trước khi bàn giao.

- Theo comp, sframe-film và sframe-filmmaking. Khởi tạo Comp mới bằng `sframe comp init <id>` trong dự án cho phim mới. Template chỉ để tham khảo. Dựng lại nội dung bằng Film SDK và mountFilm. Dùng ID chủ thể ổn định tách khỏi số hạng để đổi thứ tự mà vẫn giữ đúng hình, nguồn và tiếng.
- Dùng tư liệu đúng chủ thể có quyền sử dụng hoặc minh họa có nhãn. Ghi nguồn, giấy phép và credit riêng. Giữ tỷ lệ khi so sánh. Với hoạt hình, tách rig, ngoại hình và hành vi. Thử một cảnh có chuyển động và kiểm tra chọn bộ phận trong Objects trước khi nhân rộng.
- Thu lời kể theo từng đoạn bằng SFrame, đo bản thu thực. Đồng bộ cảnh tiết lộ, bảng số liệu, phụ đề và mốc chương theo câu đọc. Sau mỗi lần thu lại, tính lại các mốc sau đó và thời lượng Comp, cập nhật vị trí được phép trên timeline. Tránh kéo giãn âm thanh để khớp dự toán.
- Dùng sframe-sound cho âm cảnh. Phân biệt âm thanh tư liệu với âm thanh minh họa. Hạ nhạc khi đọc tên và con số. Giữ vùng phụ đề tách khỏi nhãn hạng, đơn vị và chủ thể.
- Đối chiếu N mục duy nhất, thứ tự, tên, số liệu và kết luận giữa lời, hình, phụ đề, tiêu đề và nguồn. Kiểm tra trước, tại và sau mỗi lần đổi hạng, tua ngược, nghe toàn bản phối và chạy kiểm tra bàn giao của sframe-filmmaking. Tạo mốc YouTube từ bản dựng cuối, bắt đầu 00:00. Chỉ xuất hoặc đăng khi được yêu cầu.
