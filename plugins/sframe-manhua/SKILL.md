---
name: sframe-manhua
description: "Design and direct Chinese manhua motion comics in SFrame. Use for truyện tranh động 2.5D, cổ trang, kiếm hiệp, tiên hiệp, tu tiên, huyền huyễn, ma đạo, wuxia, xianxia or xuanhuan. Covers inked characters, painted layered scenery, restrained acting, sword choreography and cultivation effects."
---

# Đạo diễn truyện tranh động cổ phong

Giữ nét mực rõ trên nhân vật, nền tranh có chiều sâu và hành động đủ để người xem đọc được ý định qua ánh mắt, bàn tay và thế đứng. Dùng ngôn ngữ của người xem. Nếu chỉ được hỏi phân tích, viết truyện, thiết kế nhân vật hoặc sửa một cảnh, dừng đúng phạm vi đó.

## Chọn hướng cho tập phim

| Hướng | Xung đột dẫn chuyện | Hình ảnh chủ đạo | Quy tắc hành động |
|---|---|---|---|
| Kiếm hiệp · wuxia | Lời hứa đối đầu nghĩa môn phái | Mưa xiên, mái ngói, thép lạnh, ánh đèn quán trọ | Thể hiện khoảng cách, điểm tựa, lực và phản đòn |
| Tiên hiệp · xianxia | Muốn vượt cảnh giới phải từ bỏ điều gì | Vân hải, thềm đá, sắc ngọc, phù văn | Đặt nguồn linh lực, giới hạn và cái giá trước khi thi triển |
| Huyền huyễn · xuanhuan | Luật kỳ lạ của thế giới ép nhân vật lựa chọn | Thành treo, sinh vật khổng lồ, bóng đổ | Dùng vật quen thuộc để người xem hiểu kích thước và hướng trọng lực |
| Ma đạo · dark cultivation | Một lợi ích để lại món nợ đạo đức | Mực đen, bạc xỉn, một điểm son | Cho thấy dấu vết hậu quả trên người hoặc cảnh vật |

Khi pha thể loại, chọn một luật chính. Ví dụ kiếm sĩ phàm đấu tu sĩ vẫn cần né bằng bước chân, dù đối thủ có thể đổi hướng kiếm giữa không trung.

## Quy trình

1. Tra skill hệ thống bằng `sframe skills list --json` và `sframe skills path <name> --json`. Dùng `sframe-filmmaking` điều phối phim. Với truyện mới, viết liền mạch rồi trình kịch bản, đánh giá giữ chân và chờ duyệt đúng bản trước khi tạo tài sản, thu giọng hoặc dựng Comp.
2. Mở bằng một hành động bất thường có bối cảnh. Cho biết ai đang ở đâu, muốn gì và có thể mất gì trước khi dùng tên chiêu hay phẩm cấp. Mỗi cảnh phải thay đổi điều nhân vật biết, muốn hoặc có thể làm. Kết bằng hệ quả nhìn thấy được rồi mới mở câu hỏi cho tập sau.
3. Khóa [tạo hình, tranh nền và tài sản](references/art.md). Dùng mẫu làm tham khảo kỹ thuật. Tạo dàn nhân vật nguyên bản, lưu các đặc điểm nhận diện qua nhiều tập. Khi người dùng yêu cầu duyệt tạo hình, trình bảng nhân vật trước khi nhân rộng.
4. Dựng [phân cảnh và diễn xuất](references/direction.md). Với cảnh giao đấu hoặc pháp thuật, áp dụng [chuyển động và hiệu ứng](references/combat.md). Thử một cảnh khó có cả tương tác và chuyển động máy.
5. Dùng [quy trình Comp và kiểm tra](references/delivery.md) cùng `comp` và `sframe-film`. Giữ nhân vật và vật thể có thể chọn trong Objects. Kiểm tra bản thực tế trước khi báo hoàn tất.

## Ví dụ mở truyện

“Suốt bảy năm giữ đò ở bến Vân Sa, Lục Nghi chưa từng thấy người chết trả tiền qua sông. Đêm ấy, trên mạn thuyền có ba đồng tiền ướt. Đồng cuối cùng vẫn đang xoay.”

Để đồng tiền ngừng xoay đúng lúc cô nhận ra vết chém trên đó. Sang cảnh tiếp theo bằng vết chém tương tự trên chuôi kiếm của người khách. Cuối tập phải giải đáp ít nhất một việc, chẳng hạn ai đặt tiền và vì sao cô quyết định đưa đò. Đây là ví dụ về liên kết cảnh, không dùng lại làm cốt truyện mặc định.
