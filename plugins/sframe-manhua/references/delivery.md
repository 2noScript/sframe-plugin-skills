# Dựng trong SFrame

1. Đọc hướng dẫn hệ thống đang bật bằng CLI. Với phim mới đã duyệt, dùng trình khởi tạo trong `sframe-film` hoặc `sframe comp init <id> --name "Tên phim" --duration-ms <ms> --json` theo hướng dẫn hiện hành, chỉ khởi tạo một lần. Không dùng `--template` cho phim. Với Comp có sẵn, giữ nội dung người dùng và ID đang được tham chiếu.
2. Giữ tài liệu HTML đầy đủ, script `data-sframe-sdk`, CSS và module `animation.js` xuất mặc định `SFrame.defineClip`. Dùng phiên bản Film SDK từ hướng dẫn kiến trúc của `sframe-film`. Kiểm chứng một nhân vật, một động tác và một vùng chọn trước khi dựng toàn tập.
3. Tách Appearance (hình thể, tranh, phục trang), Rig (xương, khớp, điểm gắn), Behavior (diễn xuất, tương tác). Giữ ID ổn định qua góc quay và đổi Skin. Ví dụ cây Objects có Lục Nghi → Đầu → Mắt trái, Lục Nghi → Tay phải → Bàn tay và một mái chèo có ID riêng gắn vào tay. Khung chọn bám hình sau biến đổi của xương và camera, bao gồm khi phóng to hoặc lật hướng.
4. Dùng renderer Film cho diễn viên. Chọn công nghệ bổ sung theo công việc thực tế. Nếu dùng thư viện ngoài, khai báo CDN ghim phiên bản và tính toàn vẹn theo hợp đồng Comp. Giữ những kỹ thuật bắt buộc của mẫu tham khảo. Kiểm tra chúng tham gia dựng cảnh.

| Nhu cầu | Lựa chọn | Kiểm tra |
|---|---|---|
| Nền tranh, mặt nạ, mảng mực | Canvas 2D hoặc SVG | Không vỡ nét ở cận cảnh |
| Nhiều lớp tranh và hạt | PixiJS | Đúng thứ tự che khuất |
| Máy đi qua kiến trúc | Three.js | Thị sai, chân trời và phối cảnh đồng nhất |
| Khúc xạ, kiếm khí | WebGL shader | Không cháy vùng da và không che điểm chạm |
| Nội suy chuyển động có nhiều mốc | GSAP nếu cần | Timeline tạm dừng, lấy thời gian từ tick của Comp |

5. Tính tư thế, camera, hạt và vải theo tick nguồn. Giữ trạng thái riêng cho từng lần đặt Comp. Dùng seed cố định cho hạt, lấy mẫu từ thời gian tuyệt đối. Tránh đồng hồ tự chạy. Hủy tài nguyên khi tháo cảnh.
6. Với phim có tiếng, đo từng lượt thu cùng khoảng nghỉ, chồng thoại và âm đuôi. Căn lời, miệng, phụ đề, nhịp máy và tổng thời lượng theo bản phối. Gắn tiếng động vào điểm tiếp xúc. Sau khi thu lại, kiểm tra cả phần cuối và thời lượng trên Timeline được phép sửa.

## Kiểm tra bàn giao

- [ ] Câu mở định vị được nhân vật và xung đột. Kết phim cho thấy hệ quả.
- [ ] Đặt cạnh nhau cận mặt, góc nghiêng và toàn thân. Nhận ra cùng người qua đổi sáng và phục trang.
- [ ] Xem cảnh ở kích thước điện thoại, tắt tiếng rồi bật lại. Đọc được hướng nhìn, đòn đánh và phụ đề.
- [ ] Chọn thử mắt, tay, kiếm trong Objects. Đổi Skin nếu có. Tua qua điểm chạm và trở về đúng tick, so sánh hình.
- [ ] Chạy `sframe fingerprint clips/comp/<id>` rồi `sframe validate-comp clips/comp/<id> --json`. Kiểm tra hình đầu, điểm đổi cảnh, hành động khó nhất và hình cuối bằng Preview hoặc snapshot. Phân biệt kiểm tra cấu trúc với kiểm tra hình và tiếng thực tế.
- [ ] Khi được yêu cầu xem trực tiếp, chạy `sframe comp live <id> --json` tại gốc dự án, giữ tiến trình và trả đầy đủ result.url. Chỉ xuất video khi được yêu cầu. Nêu rõ phần chưa kiểm chứng.
