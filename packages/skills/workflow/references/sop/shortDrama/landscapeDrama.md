# Phim ngắn màn hình ngang

Phim dài tập màn hình ngang có thời lượng 5–20 phút mỗi tập, trong một tập có đầy đủ mở – thân – chuyển – kết. Sự khác biệt với phim ngắn màn hình dọc không nằm ở tỷ lệ khung hình, mà ở việc một tập có phải là một đơn vị câu chuyện trọn vẹn hay không.

## 1. Áp dụng / Không áp dụng

- Áp dụng: màn hình ngang, mỗi tập 5–20 phút, làm theo series (phim trung bình 12–24 tập, hoặc phim ngắn màn hình ngang 30–80 tập); một tập có mở – thân – chuyển – kết riêng, không phải ghép nối các đoạn câu khách (hook) 90 giây.
- Không áp dụng: phim dài tập tạo hook mỗi tập 60–90 giây → `portraitDrama.md`; phong cách phi tả thực kiểu 2D, hoạt hình Trung Quốc, anime Nhật Bản với thời lượng mỗi tập 60–120 giây → `aiComicDrama.md`; phong cách phi tả thực nhưng mỗi tập trên 5 phút thì cấu trúc tập theo tài liệu này, còn quy chuẩn tài nguyên và khung hình theo `aiComicDrama.md`; phim hình ảnh doanh nghiệp, thành phố, sản phẩm → `promotionalVideos/`.
- **Tiêu chí một câu: chuyển lên TV xem liền hai tập, sang tập hai có cần tua lại tập trước để xem không?** Nếu cần thì đó là bản kéo dài của phim hook màn hình dọc, quay về `portraitDrama.md`; nếu không cần mới đúng là phim ngắn màn hình ngang trọn vẹn trong từng tập.

## 2. Câu hỏi bắt buộc khi khởi công

Mỗi lần hỏi một câu, câu nào đã biết thì bỏ qua.

1. Một tập dài bao lâu: 5–10 phút, hay 10–20 phút? —— Quyết định cấu trúc và chi phí.
2. Thể loại gì: trinh thám/huyền nghi, thời đại, cổ trang, hiện thực? —— Quyết định nhịp độ tự sự và hướng làm tài nguyên.
3. Dự định làm bao nhiêu tập cho cả mùa, làm trước 3 tập mẫu hay triển khai cả mùa? —— Quyết định khối lượng và lịch trình.
4. Lồng tiếng xuất bằng cách nào: âm thanh gốc (native audio) của model, hay lồng tiếng bên ngoài? —— Quyết định cách viết thoại và hòa âm.

Nếu không trả lời được thì chốt giá trị an toàn: 10 phút, 12 tập, làm trước 3 tập đầu, âm thanh gốc; nếu không hỏi ra được thể loại thì đưa ra hai đề tài cụ thể để họ chọn, đồng thời nói rõ có thể bác bỏ.

## 3. Quy cách

| Hạng mục | Giá trị xuất phát | Ghi chú |
|---|---|---|
| Thời lượng mỗi tập | 5–20 phút, ổn định nhất là 5–10 phút | Phổ biến mỗi tập ≤ 20 phút |
| Số tập | 12–24 tập, hoặc 30–80 tập | Mùa đầu phổ biến từ 12 tập trở lên |
| Số cảnh mỗi tập | ≤ 6 cảnh, số người nói mỗi cảnh ≤ 5 người | |
| Số phân đoạn | Thời lượng mỗi tập ÷ giới hạn tối đa mỗi lần tạo của model đã chọn, làm tròn lên | Tập 10 phút theo mức tối đa 30 giây khoảng 20 phân đoạn, theo mức 15 giây khoảng 40 phân đoạn; tách phân đoạn theo cảnh, không tách theo góc máy |

## 4. Cấu trúc

Tập 10 phút:

| Đoạn | Thời lượng | Tỷ trọng | Đoạn này cần hoàn thành gì |
|---|---|---|---|
| Mở đầu lạnh (Cold Open) | 0:00–0:40 | 0–6.7% | Đưa ngay hậu quả của một sự việc đã xảy ra, nhân vật đang thu dọn tàn cuộc; không giải thích tiền truyện |
| Thiết lập | 0:40–2:30 | 6.7–25% | Ai muốn gì, ai cản đường, họ định lấy bằng cách nào; chốt mục tiêu của tập này |
| Bước ngoặt đầu tiên | 2:30–4:30 | 25–45% | Cách làm thất bại hoặc bị đối thủ lợi dụng ngược lại; mục tiêu buộc phải thay đổi |
| Leo thang đối đầu | 4:30–7:30 | 45–75% | Đối thủ phản đòn, cái giá phải trả tăng nặng; mối quan hệ lật mặt một lần |
| Kết tập | 7:30–10:00 | 75–100% | Chốt tổng kết nhỏ (nhận được hoặc mất đi một thứ gì đó) + một câu hỏi bắt buộc phải trả lời |

Bản 5 phút: Mở đầu lạnh 0:00–0:20, Thiết lập 0:20–1:10, Bước ngoặt thứ nhất 1:10–3:20, Kết tập 3:20–5:00. Bản 20 phút: Mở đầu lạnh 0:00–1:00, Thiết lập 1:00–5:00, Bước ngoặt đầu tiên 5:00–9:00, Leo thang đối đầu 9:00–17:00 (hai đoạn mỗi đoạn 4 phút), Kết tập 17:00–20:00.

Cả mùa: tập 1–3 thiết lập thế giới và vấn đề chính, mỗi tập một vụ việc nhỏ độc lập; tập 4–9 đối đầu và lật mặt, cứ 2–3 tập đổi một lần quan hệ hoặc quân bài mặc cả; tập 10–12 thu gọn vấn đề chính, để lại hook cho mùa sau, nhưng không mở thêm một nhóm thế lực mới.

Ba ràng buộc cứng: mỗi tập ≤ 6 cảnh, mỗi cảnh số người nói ≤ 5 người; trong vòng 40 giây của mở đầu lạnh bắt buộc phải xuất hiện nhân vật; câu hỏi cuối tập sinh ra từ lựa chọn của tập này, không dựa vào "giới thiệu tập sau".

## 5. Danh mục tài nguyên

| Loại | Số lượng | Bắt buộc làm bảng tham chiếu | Giải thích |
|---|---|---|---|
| Nhân vật chính | 5–8 | Có | Cặp nhân vật chính + đối thủ then chốt bắt buộc phải làm; đặt cạnh nhau để xem đường nét tổng thể và độ sáng tối |
| Quần thể / Nhân vật phụ | Theo số cảnh | Phân cấp | Nhóm nhỏ cấp dấu hiệu nhận biết ổn định; đám đông lớn chỉ định nghĩa dải ngoại hình được phép xuất hiện |
| Bối cảnh | 8–12 (bản gốc + tiểu khu vực) | 4–5 bối cảnh cốt lõi | Một con phố, một tòa nhà làm bản gốc trước, tiểu khu vực lấy từ bản gốc ra |
| Đạo cụ then chốt | 5–8 | Tùy cốt truyện | Chứng cứ, hung khí, thư từ, thẻ nhân viên; dựa vào nó để truyền thông tin hoặc lật ngược thế cờ |
| Biến thể niên đại / thương tích | Theo tập | Không | Chỉ tạo khi thay trang phục, có vết thương kéo dài hoặc nhảy thời gian |

Phương tiện và động vật làm theo quy tắc đạo cụ, làm bảng cấu trúc, không làm "ảnh không khí".

## 6. Áp dụng phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách dùng cho thể loại này |
|---|---|---|
| S1 | [Kịch bản và Phát triển câu chuyện](../../methods/storyDevelopment.md) mục 1, 2 hoặc 3 (ý tưởng đọc mục 2, tiểu thuyết đọc mục 3), mục 4 đến 9, 11, 12; [Quy tắc cấu trúc / Kịch bản](../../methods/formatRules/script.md) | Viết ba hồi của cả mùa trước, rồi viết 3 tập đầu; mỗi tập có một tổng kết nhỏ độc lập; phim nhiều tập phải lập ghi chú theo tập và ghi chú tính liên tục |
| S2–S3 | [Thiết kế tài nguyên](../../methods/assetDesign.md) mục 1 đến 6 | Nhân vật sàng lọc theo tiêu chí "đứng chung khung hình có tách bạch được không", làm rõ "ai là ai"; bối cảnh làm bản gốc trước rồi mới đến tiểu khu vực |
| S4 | [Phân đoạn và Lắp ráp](../../methods/segmentationAndAssembly.md) mục 2, 3, 6 đến 9; [Thiết kế góc máy](../../methods/shotDesign.md) mục 2 đến 7; [Diễn xuất và Chuyển động](../../methods/actingAndMovement.md) | Tách phân đoạn theo cảnh; mỗi cảnh định trục máy trước (ai ở phía cửa, ai ở phía cửa sổ), quay đối xứng phản công không vượt trục; vị trí đứng của nhóm nhân vật viết lại ở mỗi phân đoạn |
| S5 | [Phân đoạn và Lắp ráp](../../methods/segmentationAndAssembly.md) mục 9; [Tạo và Chỉnh sửa](../../methods/generationAndRevision.md) | Làm trọn vẹn tập 1 trước, xác nhận xong nhịp điệu rồi mới sản xuất hàng loạt |
| S6 | [Âm thanh](../../methods/sound.md) | Hòa âm lời thoại trước, trải nhạc sau; xuất hai bản âm thanh có thoại và không thoại |

Thể loại này không dùng đến: kịch bản lời bình và đọc thoại trước ống kính.

## 7. Quy trình sản xuất

| Giai đoạn | Thể loại này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt 5–10 phút hay 10–20 phút trước, rồi định số tập và số phân đoạn | Bảng quy cách |
| S1 | Ba hồi cả mùa → kịch bản hoàn chỉnh 3 tập đầu | Đề cương tập + kịch bản 3 tập đầu |
| S2 | Kiểm kê nhân vật, bản gốc bối cảnh, đạo cụ then chốt | Bảng tài nguyên + sơ đồ quan hệ bối cảnh |
| S3 | 4–5 bối cảnh cốt lõi và các nhân vật chính làm bảng tham chiếu trước và kiểm thử | Tài nguyên đã duyệt |
| S4 | Tách phân đoạn theo cảnh, cú máy dài đánh dấu riêng | Prompt theo từng cảnh |
| S5 | Chạy thông trọn vẹn tập 1 rồi mới làm hàng loạt | Phân đoạn đã duyệt |
| S6 | Lời thoại, `SFX`, `BGM`, phụ đề | Bản master hòa âm |
| S7 | Nghiệm thu từng tập theo mục 8 | Phim thành phẩm |

## 8. Danh sách nghiệm thu

- [ ] Mỗi tập 5–20 phút; số tập 12–24 hoặc 30–80
- [ ] Số phân đoạn khớp với mục 3; mỗi phân đoạn 3–5 cảnh quay
- [ ] Mở đầu lạnh trong vòng 40 giây có nhân vật xuất hiện, hơn nữa phải là một hậu quả chứ không phải một đoạn kể lể giải thích
- [ ] Mỗi tập có tổng kết nhỏ độc lập: nhận được hoặc mất đi một thứ cụ thể
- [ ] Mỗi tập ≤ 6 cảnh, mỗi cảnh số người nói ≤ 5 người, mỗi cảnh đều có mục tiêu cảnh, không có cảnh chuyển tiếp thuần túy
- [ ] Khi có từ 5 người trở lên chung khung hình, ít nhất 3 người phân biệt được nhờ đường nét tổng thể, trang phục, vị trí đứng
- [ ] Câu hỏi cuối tập sinh ra từ lựa chọn của tập này; đầu tập sau phản hồi lại câu hỏi của tập trước

## 9. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Nhịp phim giống bản kéo dài của phim dọc, thông tin quá dày đặc | Dùng tư duy 90 giây để viết kịch bản 10 phút | Mỗi cảnh chừa một nhịp phản ứng hoặc dư chấn, cho phép nhân vật dừng lại một chút |
| Tập dài 18 phút nhưng nội dung chỉ có 6 phút | Dùng cảnh trống và cảnh đi bộ để câu giờ | Cắt xuống còn 8–9 phút, hoặc bổ sung một cảnh đối đầu thực sự |
| Cuối tập dựa vào "giới thiệu tập sau" | Tập này không có tổng kết | Đẩy phần tổng kết lên mốc 90%, 10% cuối cùng chỉ để lại câu hỏi |
| Bản 20 phút bị hụt hơi ở phút thứ 12 | Giữa chừng thiếu một bước ngoặt | Ở điểm giữa bổ sung "cách làm thất bại", đẩy phần tổng kết cuối tập lùi xuống mốc 90% |
| Bối cảnh càng quay càng không giống cùng một nơi | Chưa chốt bản gốc, mỗi lần lại làm mới | Làm bản gốc bối cảnh trước, tiểu khu vực chỉ trích xuất một phần từ đó |
| Cảnh nào cũng ngồi họp nói chuyện | Xung đột chỉ dựa vào lời thoại | Giao cho mỗi cảnh một đồ vật hoặc vị trí có thể tranh giành: gói hàng mồi nhử, chìa khóa, chỗ ngồi |
| Đầu tập 2 lại kể lại từ đầu một lượt | Sợ khán giả mới không hiểu | Chỉ lặp lại trạng thái khởi đầu một lần, tình tiết trước lướt qua bằng một đồ vật |
| Vị trí đứng cảnh đông người nhảy loạn xạ qua mỗi phân đoạn | Chưa viết vị trí đứng thành hằng số | Mỗi cảnh viết một lần bản đồ không gian và trục máy, mọi phân đoạn trong cảnh đó dán nguyên văn lại |

## 10. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu, nội dung dự án viết theo thực tế.

- Yêu cầu: "Làm một bộ phim trinh thám ở khu chung cư cũ, kiểu cảnh sát hình sự nghỉ hưu đi điều tra phá án."
- Chốt giá trị: 10 phút, 12 tập, trinh thám; giới hạn tối đa mỗi lần tạo tính theo 15 giây → một tập khoảng 40 phân đoạn, tách theo cảnh.
- Tóm tắt một câu: tổng kết nhỏ của tập 1 là "Ông ấy lấy lại được chiếc đồng hồ quả quýt", câu hỏi cuối tập là "Ai biết tên người vợ quá cố của ông ấy?"

| Thời gian | Đoạn | Tập này đặt nội dung gì |
|---|---|---|
| 0:00–0:40 | Mở đầu lạnh | Rạng sáng, cảnh sát hình sự nghỉ hưu Lão Cố ngồi xổm ở hành lang, lật xem phiếu vận đơn trên đống hộp chuyển phát bị rạch mở đầy sàn — đây đã là lần thứ bảy |
| 0:40–2:30 | Thiết lập | Ông phải tìm ra kẻ rạch đồ chuyển phát trước cuộc họp ban quản trị cư dân thứ Sáu, nếu không ban quản lý sẽ lắp tủ nhận hàng thu phí, điểm nhận hộ của người già trong tòa nhà sẽ mất; quản lý tòa nhà ngăn cản; cách của ông: đặt một gói hàng mồi nhử chứa chiếc đồng hồ quả quýt cũ ở tầng ba |
| 2:30–4:30 | Bước ngoặt đầu tiên | Gói hàng không bị rạch, nhưng hôm sau lại xuất hiện trước cửa nhà ông, trên phiếu vận đơn ghi tên người vợ quá cố của ông — cách làm bị phản đòn ngược lại |
| 4:30–7:30 | Leo thang đối đầu | Quản lý tòa nhà nói tại cuộc họp ban quản trị rằng ông già lẩm cẩm; cô hàng xóm sống một mình Tiểu Lâm thừa nhận hàng chuyển phát là do cô rạch, cô đang tìm một lá thư gửi nhầm — quan hệ hai người lật ngược |
| 7:30–10:00 | Kết tập | Ông lấy lại được chiếc đồng hồ quả quýt (nhận được một thứ), mặt sau đồng hồ có thêm một dòng chữ khắc; ai biết tên người vợ quá cố của ông? |

Bảng phân cảnh (≤ 6 cảnh): 1-1 Đêm · Nội Hành lang / 1-2 Ngày · Nội Văn phòng ban quản lý / 1-3 Đêm · Nội Hành lang tầng ba / 1-4 Ngày · Ngoại Trước cửa nhà Lão Cố / 1-5 Ngày · Nội Phòng sinh hoạt ban quản trị cư dân / 1-6 Đêm · Nội Nhà Tiểu Lâm.

Hằng số không gian của cảnh 1-5 (dán nguyên văn từng chữ vào mỗi phân đoạn của cảnh này):

```text
Phòng sinh hoạt ban quản trị cư dân: chiếc bàn dài đặt theo hướng Đông - Tây ở giữa phòng, cửa ra vào nằm trên bức tường bên phải khung hình, hai khung cửa sổ nằm trên bức tường bên trái. Lão Cố luôn ngồi ở phía bàn dài gần cửa sổ, quản lý tòa nhà ngồi ở phía gần cửa ra vào, hai người ngồi cách nhau qua mặt bàn 1.5 mét. Máy quay luôn đặt ở phía Nam của bàn dài. Ánh nắng ban ngày chiếu vào từ cửa sổ bên trái, bóng đổ hướng về phía bên phải khung hình.
```

Chỗ dễ sai nhất: viết Mở đầu lạnh thành "Một ngày bình thường của Lão Cố". Thứ Mở đầu lạnh cần là hậu quả của một sự việc đã xảy ra.
