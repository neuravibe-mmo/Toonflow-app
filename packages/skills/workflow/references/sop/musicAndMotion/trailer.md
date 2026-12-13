# Trailer

Hai tiêu chí đánh giá: **Xem xong có thể thuật lại "chuyện gì sắp xảy ra", nhưng không nói được "kết quả là gì".** Nói ra kết quả là phim spoil nội dung, không nói được chuyện gì sắp xảy ra là phim tạo không khí. Danh mục này chỉ có một hành động: kiểm soát thông tin —— cho gì, giấu gì, đánh lạc hướng gì, chốt cứng trước rồi mới dựng.

## I. Áp dụng / Không áp dụng

- Áp dụng: trailer ra mắt cho phim chính thức, series, phim ngắn, sự kiện, khóa học, game; teaser (nhá hàng), trailer chính thức, bản ngắn mạng xã hội. Bản dài 90–150 giây, bản ngắn 15–60 giây.
- Không áp dụng: bản thân phim chính thức → `shortDrama/`, `promotionalVideos/`; hậu trường → `documentariesAndEvents/processDocumentary.md`; cắt ghép bắt nhịp thuần túy → `beatSyncedMontage.md`; nhận định trước giải đấu → `sportsAndEvents/eventPreview.md`; PV quảng bá game → `gamingAndAnime/gamePromo.md`.
- **Ba hồi là bộ khung của mọi phiên bản**, bản ngắn cũng ép theo ba hồi: mở đầu lạnh (cold open) tạo không khí chứ chưa đưa sự kiện, phần leo thang đặt câu hỏi ngày càng cụ thể hơn, sau khoảng lặng thì rơi tên phim và ngày phát hành.

## II. Câu hỏi bắt buộc trước khi khởi động

Hỏi từng câu một. Câu số 2 quan trọng hơn câu số 1 —— trailer bán câu hỏi, không bán câu trả lời.

1. Khán giả xem xong bắt buộc phải biết ba điều nào? —— Viết thành ba câu.
2. **Một điều nào tuyệt đối không được tiết lộ**: cái kết, hung thủ, cú twist, hay người đó là ai?
3. Lượng tư liệu phim chính thức có đủ để dựng tới 90 giây không? —— Nếu phim chính thức được generate trong dự án này, chọn từ các đoạn đã chốt sử dụng.
4. Đã chốt tên phim và ngày phát hành chưa?

Nếu không trả lời được thì chốt phương án an toàn: bản dài 120 giây + bản ngắn 30 giây, chỉ đưa ba điều, cái kết và cú twist tuyệt đối không đưa, nêu rõ có thể thay đổi.

## III. Quy cách

| Hạng mục | Bản dài (Trailer chính thức) | Bản ngắn (Teaser / Video ngắn) |
|---|---|---|
| Thời lượng | 90–150 giây | 15–60 giây |
| Lời bình (VO) | 3–6 câu trần thuật ngắn, đặt vào giữa các cảnh | 0–2 câu, không dùng được thì bỏ |
| Title card | Xuất hiện 1 lần, phía trước chừa một nhịp lặng | Xuất hiện 1 lần |
| Text card | 3–4 từ, dừng < 1 giây | 3–4 từ, dừng < 0.5 giây |

## IV. Cấu trúc

Chuẩn bản dài 120 giây:

| Phân đoạn | Hồi | Thời lượng | Tỷ trọng | Đoạn này cần hoàn thành việc gì |
|---|---|---|---|---|
| Mở đầu lạnh (Cold open) | I | 0–36 giây | 0–30% | Cảnh rộng, cắt chậm, giới thiệu thế giới và nhân vật chính; đưa không khí, không đưa sự kiện |
| Leo thang | II | 36–90 giây | 30–75% | Xung đột rõ ràng, nhịp cắt nhanh dần; thông tin chồng thêm từng lớp, câu hỏi ngày càng cụ thể |
| Khoảng lặng | III | 90–102 giây | 75–85% | Dừng một nhịp: nhạc ngắt, hình đứng lại |
| Title card | III | 102–108 giây | 85–90% | Tên phim rơi vào đúng cú đánh vang nhất, chữ phải giữ đủ lâu để đọc kịp |
| Kết thúc | III | 108–120 giây | 90–100% | Một dòng ngày phát hành hoặc một cảnh kết, sau đó tối đen |

Bản ngắn 30 giây: Mở đầu lạnh 0–6, Leo thang 6–18, Khoảng lặng 18–21, Title card 21–24, Kết thúc 24–30 giây. Bản 60 giây nhân đôi số giây; bản 15 giây bỏ Khoảng lặng, xếp theo 0–3 / 3–9 / 9–11 / 11–15 giây.

Ba ràng buộc cứng: Mỗi hồi viết ý đồ bằng một câu, đặt trên cùng của bảng phân cảnh (storyboard); nhịp điệu đi theo âm nhạc —— chốt nhạc trước, đóng đinh các điểm chuyển của ba hồi vào đoạn dâng cao (build-up) và bùng nổ của nhạc; nhịp lặng đó bắt buộc phải giữ lại.

## V. Danh sách tài sản

| Tài sản | Có cần không | Tiêu chuẩn đạt |
|---|---|---|
| Tư liệu phim chính thức | Bắt buộc | Chia làm hai nhóm: "Có thể cho xem" và "Tuyệt đối không được cho xem", tách vật lý thành hai thư mục riêng |
| Chữ chuẩn tên phim | Bắt buộc | Vector, có vùng an toàn (safe zone); làm ở hậu kỳ, không giao cho model vẽ |
| Thông tin phát hành | Bắt buộc | Ngày tháng và tên phim theo đúng bản chốt cuối cùng |
| Lời bình (VO) | Có thì dùng | 3–6 câu, viết sẵn trước |
| Âm nhạc | Bắt buộc | Chọn trước, đánh dấu mốc thời gian của đoạn dâng cao, bùng nổ và khoảng lặng |
| Tài sản nhân vật | Chỉ cần khi quay bù cảnh | Dùng lại board nhân vật của phim chính thức, không làm mới |

Phần lớn cảnh lấy từ phim chính thức; phần generate chỉ bổ sung "cảnh còn thiếu trong phim chính thức", đồng thời dùng lại mô tả phong cách hình ảnh và tài sản của phim chính thức.

## VI. Áp dụng phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách dùng cho danh mục này |
|---|---|---|
| S1 | [Kể chuyện và biên kịch](../../methods/storyDevelopment.md) VII (Kịch tính / Hồi hộp) | Viết bảng ranh giới thông tin (Cho thấy / Giấu đi / Đánh lạc hướng) trước, rồi viết ý đồ ba hồi mỗi hồi một câu; trailer bán một câu hỏi cụ thể |
| S2–S3 | [Thiết kế tài sản](../../methods/assetDesign.md) VI | Dùng lại tài sản đã chốt của phim chính thức, không làm lại; nhân vật chính sang Hồi II mà trông như đổi thành người khác là thất bại chí mạng nhất |
| S4 | [Thiết kế góc máy](../../methods/shotDesign.md) II, VII; [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) VII; [Âm thanh](../../methods/sound.md) V | Chỉ viết cảnh bổ sung; chọn từ phim chính thức cảnh "rộng nhất" cho Hồi I, cảnh "động nhất" cho Hồi II; cắt ngang một câu thoại làm điểm cắt cảnh |
| S5 | [Canvas và bàn giao](../../methods/canvasAndDelivery.md) III | Chốt nhạc trước, rồi mới dựng theo nhạc |
| S6 | [Âm thanh](../../methods/sound.md) VI, IX | Điểm rơi của Title card khớp vào cú đánh vang nhất; lời bình (VO) và nhạc nền tách riêng |

Danh mục này không dùng đến: Chuỗi bằng chứng của Kịch bản và lời bình.

## VII. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Bảng ranh giới thông tin + Ý đồ ba hồi | Quy cách + Bảng ranh giới |
| S1 | Chốt nhạc trước, rồi xếp cảnh; mỗi điểm cắt đánh dấu rơi vào nhịp nào | Bảng cấu trúc nhạc + Bảng cảnh |
| S2 | Tư liệu phim chính thức chia làm hai nhóm cách ly vật lý | Bảng tư liệu |
| S3 | Chữ chuẩn tên phim, bảng cấu trúc nhạc sẵn sàng | Đồ họa & Âm nhạc |
| S4 | Prompt cảnh bổ sung (có thể trống) | Danh sách cảnh bổ sung |
| S5 | Dựng ba hồi theo nhạc | Bản cắt thô |
| S6 | Lời bình (VO), SFX, Title card | Bản mix âm thanh |
| S7 | Bản dài + Bản dọc + Bản ngắn; soát từng chữ tên phim và ngày phát hành | Ba bản thành phẩm |

## VIII. Danh sách nghiệm thu

- [ ] Bản dài 90–150 giây, bản ngắn 15–60 giây
- [ ] Đủ ba hồi, mỗi hồi có một câu ý đồ
- [ ] Cái kết, hung thủ thật, cú twist không để lộ bất kỳ thứ nào
- [ ] Lời bình (VO) không quá 6 câu, không có câu nào giải thích hình ảnh
- [ ] Title card rơi vào chỗ vang nhất, phía trước có một nhịp lặng, dừng ≥ 1 giây
- [ ] Nhân vật chính xuyên suốt các cảnh là cùng một người
- [ ] Bản dọc được dựng lại, không phải cắt cúp (crop)
- [ ] Tên phim và ngày phát hành được kiểm tra đối chiếu từng chữ

## IX. Lỗi thường gặp và cách sửa

| Hiện tượng | Nguyên nhân | Cách sửa |
|---|---|---|
| Dựng lọt cả cái kết vào | Tư liệu chưa được cách ly | Tạo thư mục "Không được cho xem", lúc dựng phim không nhìn thấy |
| Dựng xong không khớp nhạc | Dựng hình trước rồi mới ghép nhạc | Chốt nhạc trước, đóng đinh ba hồi vào đoạn dâng cao và bùng nổ |
| Càng dựng càng dài | Quá nhiều cảnh lặp lại | Cắt bỏ các cảnh lặp ở Hồi I và đoạn Leo thang |
| Chỉ có không khí, không nói được chuyện gì sắp xảy ra | Đoạn Leo thang thiếu xung đột cụ thể | Đoạn Leo thang đưa ra ba xung đột cùng hướng về một người hoặc một quyết định |
| Câu thoại trong trailer không có trong phim chính thức | Viết riêng thoại cho trailer | Trailer chỉ dùng thoại có sẵn trong phim chính thức, cảnh bổ sung không ghép thoại mới |
| Title card bản dọc bị cắt mất chữ | Thu nhỏ trực tiếp tiêu đề bản ngang | Xếp bố cục riêng cho Title card bản dọc |

## X. Ví dụ

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu, nội dung dự án viết theo thực tế.

- Yêu cầu: "Mùa 1 bộ truyện tranh AI của chúng tôi làm xong rồi, cần một trailer ra mắt."
- Chốt giá trị: Phim chính thức là các đoạn đã chốt của dự án này; bản dài 120 giây + bản ngắn 30 giây; ngày phát hành đã chốt.
- Bảng ranh giới thông tin (đầu ra của S0):

| Cho thấy | Giấu đi | Đánh lạc hướng |
|---|---|---|
| Cô ấy có thể nghe thấy câu nói cuối cùng của đồ vật | Cái giá phải trả là mất đi ký ức (chỉ đưa một cảnh cô ấy không gọi nổi tên người quen) | Khiến người xem tưởng ông chủ tiệm cầm đồ là phản diện |
| Tiệm cầm đồ sắp bị gán nợ cho nhà bank | Thiếu gia nhà bank cũng có một chiếc khóa đồng y hệt | — |

Ý đồ ba hồi: Hồi I "Để người xem thấy tiệm cầm đồ này và đôi tay của cô ấy"; Hồi II "Mỗi lần dùng năng lực, cô ấy đều đánh mất một thứ gì đó"; Hồi III "Cô ấy còn dám dùng nữa không?"

| Thời gian | Phân đoạn | Đặt nội dung gì |
|---|---|---|
| 0–36 giây | Mở đầu lạnh | Toàn cảnh tiệm cầm đồ, cô ấy chạm vào khóa đồng, câu nói "Đừng mở cửa" |
| 36–90 giây | Leo thang | Vạch trần đồ giả, khế ước đất đai, cô ấy nhận nhầm người, nhịp cắt ngày càng nhanh |
| 90–102 giây | Khoảng lặng | Nhạc ngắt, cô ấy nhìn đôi tay của mình |
| 102–108 giây | Title card | Tên phim rơi vào cú đánh vang nhất |
| 108–120 giây | Kết thúc | Ngày phát hành + Nền tảng, sau đó tối đen |

Chỗ dễ sai nhất: Cắt cảnh thiếu gia lấy khóa đồng ra đưa vào đoạn Leo thang —— đó là cú twist của mùa 1, thuộc nhóm "Tuyệt đối không được cho xem".
