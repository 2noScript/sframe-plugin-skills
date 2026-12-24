# Giữ nhận dạng nhân vật qua các cảnh

Mục tiêu là nhìn ra cùng một người khi đổi trang phục, biểu cảm, góc nhìn và cỡ cảnh. Nét vẽ phẳng có thể lược bớt bóng, nếp nhăn và hoa văn. Giữ các đặc điểm làm người xem nhận ra nhân vật.

## Chọn căn cứ tạo hình

| Tư liệu | Cách dùng |
| --- | --- |
| Ảnh hoặc bản vẽ người dùng cung cấp | Chọn hình chính theo tuổi và giai đoạn trong chuyện. So các góc có sẵn. Ghi riêng phần bị che hoặc chưa thấy. |
| Tượng, tranh thờ, tranh vẽ đời sau | Ghi nguồn, niên đại tác phẩm và phần suy đoán. Nếu dùng để phục dựng, hiện “Tạo hình minh họa theo …” khi giới thiệu. Không gọi là chân dung xác thực. |
| Chỉ có mô tả bằng chữ | Ghi rõ đặc điểm được mô tả. Phần còn lại là lựa chọn mỹ thuật. Không suy ra vóc dáng từ chức tước hay tính cách. |
| Vai hư cấu | Tạo mẫu gốc từ vai trò, độ tuổi, dáng đứng và thói quen. Dùng mẫu này làm mốc cho các cảnh sau. |

Với người của công chúng, chỉ dựng hoạt hình chân dung khi người dùng đã tải lên tư liệu liên quan. Nếu thiếu, dùng tên trên sơ đồ, lời kể, đồ vật hoặc người chứng kiến hư cấu. Không dùng nhãn “phục dựng” để thay cho yêu cầu về tư liệu.

## Phiếu tạo hình cho mỗi vai

Lưu cùng hồ sơ sản xuất. Dùng ID ổn định của nhân vật trong Comp. Đây là thông tin dành cho người dựng và AI, không thêm trường tùy ý vào manifest của SDK.

| Thành phần | Điều phải ghi và thể hiện trong hình |
| --- | --- |
| Căn cứ | ID, vai, tuổi hoặc giai đoạn, tư liệu chính, mức chắc chắn và phần chưa biết. |
| Viền mặt | Tỉ lệ dài và rộng, độ rộng trán, điểm rộng nhất ở má hay thái dương, đường hàm, hình cằm. Vẽ đường bao riêng khi một ellipse không thể hiện được đặc điểm đó. |
| Mốc bên trong | Khoảng cách và độ nghiêng mắt, nếp mí, độ cao mày, sống và đầu mũi, độ rộng miệng, khoảng cách môi với cằm. So tương quan theo chiều rộng và cao của mặt. |
| Tóc và râu | Đường chân tóc, ngôi, khối tóc, vùng râu, màu và đặc điểm bất đối xứng. Giữ đúng bên khi quay đầu. |
| Hình thể | Chiều cao tương đối khi đứng cùng mặt đất, số đầu trên chiều cao, vai so với hông, dài thân so với chân, độ dày tay chân, cổ, dáng đứng và bước đi. |
| Phục trang | Địa điểm, thời kỳ, vai trò, kiểu cắt, vật liệu, cách đội mũ và cầm đồ. Phân biệt bề rộng áo giáp với bề rộng vai. |
| Bất biến | Chốt ít nhất hai dấu hiệu khuôn mặt và một dấu hiệu hình thể có thể kiểm tra. Đánh dấu phần chưa có căn cứ thay vì bịa số đo. |

Nếu chỉ có ảnh cận mặt, ghi vóc dáng là chưa xác minh. Chỉ hỏi thêm ảnh toàn thân khi độ giống hình thể là điều kiện quyết định. Không tự ý làm gầy, trẻ hóa hay phóng đại một đặc điểm để gây cười.

## Lắp vào Film SDK

- **Appearance** giữ viền mặt, mốc mắt mũi miệng và tỉ lệ hình thể. Tách tóc, râu, quần áo, giáp, mũ và vật cầm thành các phần thay được. Thay áo phải giữ nguyên cằm, tai và các khớp vai.
- **Rig** có thể dùng chung cấu trúc xương. Điều chỉnh chiều dài xương và điểm neo theo từng vóc dáng. Kiểm tra vai, khuỷu, gối và bàn chân khi đổi tư thế. Đồng bộ vùng chọn với hình đang vẽ.
- **Behavior** điều khiển độ mở miệng, chớp mắt, hướng nhìn và tư thế từ hình gốc. Sau phản ứng, trả về đúng dáng nghỉ. Không thay cả khuôn mặt bằng mẫu biểu cảm chung.
- Dùng cùng một định nghĩa cho mỗi ID. Tách các biến thể theo tuổi hoặc thời kỳ khi câu chuyện cần. Khi quay ba phần tư, thu ngắn phía xa và điều chỉnh vị trí mũi theo góc. Khi nhìn nghiêng, vẽ đường trán, mũi, môi và cằm theo mẫu. Không ép ngang cả mặt.

## Kiểm tra trước khi nhân cảnh

1. Đặt mẫu và bản vẽ cùng góc, cùng cỡ đầu. So viền mặt trước, sau đó mới so vị trí mắt, mũi, miệng. Đánh dấu góc nào chỉ là suy diễn.
2. Che tóc, râu, tên, mũ, đạo cụ và màu áo. Nếu hai vai chỉ khác nhau nhờ phụ kiện, sửa đường hàm, mốc mặt hoặc hình thể theo căn cứ. Giữ sự giống nhau có chủ đích như anh em sinh đôi.
3. Đặt toàn thân cùng đường chân. So tỉ lệ khi đứng, ngồi và bước. Kiểm tra bóng đen ở cỡ nhỏ, sau đó xem cận mặt khi nói, ngạc nhiên và trở lại tư thế nghỉ.
4. Chụp khung đầu, giữa và cuối của các cảnh có cùng nhân vật. Tua ngược về một mốc. So cùng ID, bên trái phải, điểm neo, hình thể và vùng chọn. Chỉ ghi đạt cho góc và tư thế đã xem.
5. Ghi kết quả theo mẫu “ID · cảnh và mốc · dấu hiệu đã so · sai lệch · sửa ở đâu · phần chưa kiểm tra”. Sửa tại định nghĩa dùng chung và kiểm tra lại các cảnh bị ảnh hưởng.

Ví dụ hai vai hư cấu trong một phim mới có thể dùng cùng khung xương. Vai A có mặt dài, hàm thu về cằm, mắt gần nhau và vai xuôi. Vai B có gò má rộng, cằm ngang, mắt cách xa và thân ngắn. Khi đổi áo cho nhau, mỗi người vẫn giữ nguyên các dấu hiệu đó. Không áp các đặc điểm ví dụ cho mọi phim.
