# Cấu trúc Prompt ảnh tài sản

Mẫu prompt và các khe (slot) cho bảng nhân vật, ảnh bối cảnh, bảng đạo cụ. Chỉ quản lý mẫu và các khe, không quyết định những thứ nào cần được làm thành tài sản.

## Một. Quy ước chung

| Hạng mục | Quy tắc |
|---|---|
| Khe đầu tiên | Đầu câu cố định đặt `{nội dung phong cách vẽ}` (nguyên văn toàn bộ mục `## 画风` — Phong cách vẽ trong `AGENTS.md`), sau đó nối tiếp loại tài sản và chủ thể; một tệp đặt nhiều ảnh thì mỗi ảnh đều bắt đầu từ toàn bộ văn bản phong cách vẽ, không viết "như trên" |
| Placeholder | `{…}` bắt buộc điền; các dòng ghi "chỉ điền khi có ảnh tham chiếu thật" nếu không có tham chiếu thì xóa cả dòng |
| Tham chiếu | `{{ref N}}`, chỉ viết những tham chiếu thực sự tồn tại |
| Tham số tạo sinh | Model, tỷ lệ, độ phân giải thiết lập trên nền tảng; chế độ tham chiếu chọn theo năng lực thực tế |
| Chữ viết & chú thích | Ngoại trừ chữ hoặc họa tiết thực tế cần giữ lại theo kịch bản, không viết chữ giải thích, watermark, chú thích kích thước |
| Các dãy số trong khung hình | Số điện thoại, biển số xe, số nhà, số tòa nhà, mã đơn hàng viết theo kịch bản, cách viết thống nhất với bảng tài sản và kịch bản |
| Nhân vật đơn tập | Chỉ xuất ảnh cho nhân vật đơn tập xuất hiện xuyên suốt từ hai phân đoạn trở lên, đặt tên kèm số tập (ví dụ "Khách hàng-Tập 1"), không đưa vào thư viện tư liệu |
| Độ dài | Một tài sản một mục tiêu, khoảng 150–300 chữ (bản tiếng Trung gốc, dịch ra tương đương súc tích) |

## Hai. Bố cục (mặc định khi tạo mới)

| Tài sản | Bố cục |
|---|---|
| Nhân vật | Một bảng tham chiếu xếp ngang: đặc tả đầu, toàn thân chính diện, toàn thân góc phải 90°, toàn thân phía sau |
| Bối cảnh | Một ảnh góc nhìn chính không gian: tiền cảnh, trung cảnh, hậu cảnh, góc nhìn 3/4 rộng |
| Đạo cụ | Một bảng tham chiếu 2×2: trên-trái chính diện, trên-phải góc phải 90°, dưới-trái mặt sau, dưới-phải chi tiết cục bộ |

Ưu tiên tiếp tục dùng bố cục người dùng đã xác nhận và ảnh cũ vẫn dùng tốt. Đa góc nhìn luôn là cùng một chủ thể; cấu trúc, chất liệu, tương quan kích thước và trạng thái ở các góc nhìn phải nhất quán.

## Ba. Bảng tham chiếu nhân vật

```text
{nội dung phong cách vẽ} Bảng tham chiếu nhân vật, cùng một nhân vật là {tên, thân phận hoặc loài, độ tuổi hoặc giai đoạn phát triển}.
Điểm neo ngoại hình: {đường nét tổng thể, vóc dáng, đặc điểm vùng đầu, bề mặt da hoặc lông, phối màu, trang phục và vật nhận diện bắt buộc}.
Xếp ngang trên cùng một khung hình: đặc tả phần đầu, toàn thân chính diện đầy đủ, toàn thân góc phải 90° đầy đủ, toàn thân phía sau đầy đủ.
Danh tính và trạng thái ở các góc nhìn nhất quán, tỷ lệ toàn thân nhất quán, giữ trọn vẹn {cấu trúc cơ thể áp dụng}, không cắt xén, không chồng lấn.
{tư thế tĩnh tự nhiên}, biểu cảm trung tính, hai tay trống không, {nền đơn giản phù hợp phong cách vẽ và ánh sáng dịu đều hoặc tô mảng phẳng}, không có ánh sáng viền (rim light).
{Chỉ điền khi có tham chiếu thật: sử dụng danh tính và trạng thái nào của {{ref N}}, chỉ thay đổi những nội dung đã xác nhận nào, giữ nguyên những phần nào.}
Giữ lại chữ hoặc họa tiết bắt buộc đã xác nhận trên trang phục, huy hiệu; không có bối cảnh kịch bản, nhân vật phụ thêm, đạo cụ cầm tay, diễn biến hành động, chữ giải thích không liên quan, watermark hay chú thích kích thước.
```

| STT | Khe | Nội dung |
|---|---|---|
| 1 | Phong cách vẽ + Danh tính | Nội dung phong cách vẽ; tên, thân phận hoặc loài, độ tuổi hoặc giai đoạn phát triển |
| 2 | Điểm neo ngoại hình | Đường nét, vóc dáng, đặc điểm đầu, da hoặc lông, phối màu, trang phục, vật nhận diện bắt buộc |
| 3 | Bố cục | Bốn góc nhìn xếp ngang |
| 4 | Tính nhất quán | Danh tính và trạng thái nhất quán, tỷ lệ toàn thân nhất quán, giữ trọn cấu trúc cơ thể, không cắt xén không chồng lấn |
| 5 | Tư thế & Nền | Tư thế tĩnh tự nhiên, biểu cảm trung tính, hai tay trống, nền và ánh sáng, không ánh sáng viền |
| 6 | Tham chiếu (có điều kiện) | Nguồn `{{ref N}}`, hạng mục thay đổi, hạng mục giữ lại |
| 7 | Giữ lại & Loại trừ | Giữ trang phục huy hiệu; loại trừ bối cảnh kịch bản, nhân vật thêm, đạo cụ cầm tay, chữ giải thích, watermark |

Ràng buộc bố cục: ảnh đặc tả giữ trọn phần đầu đến gần xương quai xanh; ba góc nhìn toàn thân giữ trọn đỉnh đầu, thân mình, tứ chi, bàn chân, không cắt đầu, không cắt ngang thân, không mất chân; các góc nhìn không che khuất lẫn nhau. Khi cần hai ảnh đặc tả không biểu cảm + mỉm cười, xuất riêng một ảnh khác và ghi rõ "cùng một hàm răng và xương hàm dưới".

## Bốn. Ảnh góc nhìn chính bối cảnh

```text
{nội dung phong cách vẽ} Ảnh góc nhìn chính bối cảnh: {tên bối cảnh, trong nhà hay ngoài trời, loại hình địa lý hoặc kiến trúc, khung giờ và thời tiết}.
Tiền cảnh {các yếu tố dẫn vào không gian}; trung cảnh {khu vực hoạt động chính và các đồ vật cố định}; hậu cảnh {đường biên và cấu trúc ở xa}.
Quan hệ không gian: {lối ra vào, lối đi, mốc địa điểm cố định và vị trí tương đối cần thiết}, giữ lại {không gian hoạt động mà kịch bản cần}.
Chất liệu và thị giác: {chất liệu, phối màu, dấu vết bề mặt chân thực, và kiểu chiếu sáng hoặc tô mảng phẳng phù hợp phong cách vẽ}, một nguồn sáng chính, một hướng đổ bóng.
Ảnh góc nhìn chính đơn khung hình, góc nhìn 3/4 rộng, {độ cao và hướng quan sát}, cấu trúc rõ ràng; không có người, bóng người, động vật trong truyện, hành động kịch bản hay chú thích.
{Chỉ điền khi có tham chiếu thật: sử dụng {{ref N}} giữ nguyên bố cục và chất liệu nào, chỉ thay đổi khung giờ, trạng thái hoặc góc nhìn nào.}
```

| STT | Khe | Nội dung |
|---|---|---|
| 1 | Phong cách vẽ + Bối cảnh | Nội dung phong cách vẽ; tên bối cảnh, trong/ngoài nhà, loại kiến trúc, khung giờ và thời tiết |
| 2 | Tiền trung hậu cảnh | Yếu tố dẫn vào tiền cảnh; khu vực hoạt động & vật cố định trung cảnh; đường biên & cấu trúc xa hậu cảnh |
| 3 | Quan hệ không gian | Lối ra vào, lối đi, mốc cố định, vị trí tương đối, không gian hoạt động |
| 4 | Chất liệu & Thị giác | Chất liệu, phối màu, dấu vết bề mặt, chiếu sáng hoặc tô mảng phẳng; một logic ánh sáng duy nhất |
| 5 | Góc nhìn | Góc nhìn 3/4, độ cao và hướng quan sát; loại trừ người, bóng người, động vật trong truyện, hành động kịch bản, chú thích |
| 6 | Tham chiếu (có điều kiện) | Bố cục và chất liệu giữ lại từ `{{ref N}}`; khung giờ, trạng thái hoặc góc nhìn thay đổi |

Một ảnh một địa điểm; khi địa điểm quá rộng cần ghi rõ "ảnh này chỉ xuất hiện phần khu vực này trong đó". Khi cần bảng nhìn toàn cảnh xoay vòng (panorama/turnaround) thì làm theo bố cục người dùng đã xác nhận.

## Năm. Tài sản đạo cụ

```text
{nội dung phong cách vẽ} Tài sản đạo cụ, vật thể duy nhất là {tên, kiểu dáng/chế tác, công dụng, chất liệu, phối màu, tương quan kích thước và trạng thái}.
Cấu trúc then chốt: {bộ phận chức năng, trang trí, chi tiết ảnh hưởng đến nhận diện trong kịch bản}.
Cách thức trưng bày: {mặc định 2×2: trên-trái chính diện, trên-phải góc phải 90°, dưới-trái mặt sau, dưới-phải chi tiết cục bộ; thay thế mục này nếu người dùng có bố cục khác đã xác nhận}.
Các góc nhìn cùng một cấu trúc và trạng thái, hiển thị trọn vẹn, không cắt xén, {nền trung tính và ánh sáng dịu đều, hoặc tô mảng phẳng phù hợp phong cách vẽ}.
{Chỉ điền khi có tham chiếu thật: sử dụng {{ref N}} giữ nguyên cấu trúc nào, chỉ thay đổi trạng thái đã xác nhận nào.}
Không có người, bàn tay, vật thể thừa và bối cảnh kịch bản; {chữ viết thực tế cần giữ lại: nội dung văn bản chính xác + phông chữ độ đậm màu sắc, hoặc ghi rõ "bề mặt trống trơn, không nhãn hiệu"}, không có chú thích không liên quan hay watermark.
```

| STT | Khe | Nội dung |
|---|---|---|
| 1 | Phong cách vẽ + Vật thể | Nội dung phong cách vẽ; tên, kiểu dáng, công dụng, chất liệu, phối màu, tương quan kích thước, trạng thái |
| 2 | Cấu trúc then chốt | Bộ phận chức năng, trang trí, chi tiết ảnh hưởng đến nhận diện |
| 3 | Cách thức trưng bày | Mặc định 2×2; thay thế khi có bố cục người dùng xác nhận |
| 4 | Tính nhất quán | Cùng cấu trúc và trạng thái, trọn vẹn, không cắt xén, nền và ánh sáng |
| 5 | Tham chiếu (có điều kiện) | Cấu trúc giữ lại từ `{{ref N}}`; trạng thái thay đổi |
| 6 | Loại trừ & Chữ viết | Không có người, bàn tay, vật thể thừa, bối cảnh kịch bản; chữ viết cho nội dung chính xác hoặc ghi trống trơn |

Đặc tả cục bộ chỉ phóng đại những cấu trúc thực sự tồn tại; đạo cụ đặt độc lập, không kèm theo người, cánh tay hay tư thế cầm nắm.

## Sáu. Biến thể và Chỉnh sửa ảnh

**Biến thể** dùng lại mẫu của loại tài sản tương ứng: lấy ảnh thực tế ở trạng thái gần nhất làm `{{ref N}}`; các hạng mục không đổi đưa vào phần giữ lại, các vết thương và hư hỏng trước đó vẫn còn hiệu lực cũng đưa vào phần giữ lại; bộ phận, trang phục, đồ vật hoặc trạng thái thay đổi đưa vào phần chỉnh sửa. Khi thiếu ảnh gốc thì ghi chú rõ "chờ bổ sung tham chiếu", không giả vờ chạy image-to-image.

**Chỉnh sửa ảnh** (chỉ sửa một chỗ) dùng bốn dòng:

```text
Mục tiêu: {một câu}.
Chỉ sửa: {một chỗ này, mô tả chính xác}.
Giữ nguyên nghiêm ngặt: khuôn mặt và danh tính, mái tóc, vị trí nốt ruồi và phụ kiện, tư thế, bố cục, trang phục đạo cụ, phông nền, hướng sáng, chỉnh màu, hạt nhiễu (grain).
Chỉ sửa {viết lại một lần nữa đúng chỗ này}, phần còn lại hoàn toàn giống nhau.
```

Nếu phải sửa từ hai chỗ trở lên, hoặc đụng vào bố cục, danh tính, cỡ cảnh (shot size), thì quay về mẫu tương ứng để dựng lại toàn bộ bảng.

## Bảy. Không đưa vào nội dung chính

| Nội dung | Cách xử lý |
|---|---|
| Model, tỷ lệ, độ phân giải | Thiết lập trên nền tảng |
| Diễn xuất, chuyển động máy quay, đối thoại | Thuộc về prompt video, không đưa vào ảnh tài sản |
| Suy luận thiết kế, nguồn gốc | Giữ lại trong bảng tài sản |
