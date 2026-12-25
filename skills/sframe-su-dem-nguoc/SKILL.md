---
name: sframe-su-dem-nguoc
description: Dùng Kỳ, người dẫn chuyện cố định của kênh Sử Đếm Ngược, khi tạo hoặc sửa Comp SFrame cho kênh này. Bao gồm nhân vật Canvas 2D, kính lúp, cử chỉ, dữ liệu Objects và chuyển động miệng theo lời dẫn.
---

# Kỳ trong Sử Đếm Ngược

Áp dụng cho từng tập của kênh khi skill được bật. Với dự án khác chỉ dùng khi chủ kênh yêu cầu. Tuân thủ skill Comp, Film và quy trình duyệt kịch bản hiện hành. Không tự sửa lời, giọng hoặc thời lượng đã duyệt.

## Nhận diện và diễn xuất

Đọc [hồ sơ](assets/character-bible.json). Dùng chính [nhân vật](assets/characters/ky/character.js) cho mọi tập. Giữ mặt góc cạnh, mái tóc, khăn đỏ, áo xanh và kính vàng. Kỳ là người đặt câu hỏi, dẫn người xem tìm manh mối rồi quay lại trả lời ở cuối. Tránh gán lời của Kỳ cho nhân vật lịch sử.

| Hành vi | Thời điểm | Bố cục |
|---|---|---|
| inspect | Nêu bí ẩn hoặc soi chứng cứ | Chừa chỗ bên trái mặt cho kính |
| point | Giới thiệu bản đồ hay mốc xếp hạng | Đưa chi tiết tới gần hướng đầu ngón tay |
| address | Mở lời, kết nối hoặc chốt đáp án | Để mắt và miệng rõ, tránh che chữ |

Chỉ đưa Kỳ vào những nhịp cần dẫn. Rời khung khi chứng cứ cần toàn màn hình. Bản này là bán thân 2D. Đặt đáy áo ngoài khung. Các chuyển động gồm thở, nghiêng đầu, chớp mắt, liếc, nhướng mày và cử chỉ tay.

## Lắp vào Comp

1. Sau khi đo giọng, tạo blocking.json theo [ví dụ](assets/blocking.example.json). Mỗi khoảng tính bằng giây trong Comp, gồm start và loại end, tăng dần, không chồng. x,y là tâm mặt trên canvas 1920×1080, scale là tỉ lệ. Với khung dọc hãy dàn lại theo khung thật. Để y + 520 × scale lớn hơn chiều cao ảnh.
2. Xuất riêng lời Kỳ thành PCM mono signed 16-bit little-endian 48000 Hz từ giây 0, giữ khoảng im lặng và loại nhạc, hiệu ứng, thoại người khác. Từ thư mục skill chạy `node scripts/prepare.mjs <comp> <blocking.json> <voice.pcm>`. Chỉ dùng `--replace-ky` sau khi soát chỉnh sửa cục bộ. Lệnh chép characters/ky và tạo ky-cues.js. Âm lượng điều khiển hàm 25 lần/giây, không phân tích âm vị. Mỗi lần đổi giọng phải tính lại.
3. Trong animation.js thêm các import sau.

```js
import {drawKy} from './characters/ky/character.js'
import {kyObjects} from './characters/ky/rig/parts.js'
import {cues} from './ky-cues.js'
```

Thêm kyObjects một lần vào film.objects. Với từng shot đăng ký node cho mỗi object có cue giao shot, chỉ đăng ký ky.lens nếu có inspect. Dùng ID node duy nhất cho từng shot. Trong renderer Canvas sau nền, trước phụ đề, trên hệ tọa độ gốc, gọi

```js
const t = frame.timeTicks / context.ticksPerSecond
const cue = cues.find(q => q.start <= t && t < q.end)
drawKy(c, t, cue, cue?.sound, register)
```

register(objectId, outline) lưu bốn đỉnh theo frame, nodeId và shotId vào chỉ mục Objects với evidence là bounds. Xóa hình học cũ mỗi frame, ưu tiên bộ phận trước toàn thân khi chọn. Đây là vùng bao, không dò alpha. Âm thanh phát qua track đã mix của Comp.

4. Làm mới fingerprint, chạy validate-comp, kiểm tra Film và chụp trước, giữa, sau mỗi lần vào hình. Kiểm tra chữ, phụ đề, bàn tay, kính, tua ngược, khoảng im và thời lượng. Không xuất video nếu chưa được yêu cầu.
