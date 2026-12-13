# Đóng gói Poster động (Animated Poster)

**Làm một tấm poster chuyển động**: 3–5 giây, một chuyển động duy nhất, một điểm lặp (loop point). Nó chỉ mang lượng thông tin của một khung hình tĩnh, cộng thêm một chút chuyển động. Tiêu chí đánh giá: tạm dừng ở bất kỳ frame nào cũng giống một tấm poster có thể đăng tải ngay; xem hết một lượt phải nói được tiêu đề chính, thời gian và bước tiếp theo.

## I. Phù hợp / Không phù hợp

- Phù hợp: thông báo sự kiện, ra mắt sản phẩm mới, nhắc lịch mở bán vé và phát sóng, ảnh động đơn lẻ đăng mạng xã hội hoặc màn hình chờ (splash screen), hiệu ứng động cho frame đầu trên luồng tin (feed), phiên bản đa tỷ lệ từ một hình ảnh chủ đạo (key visual).
- Không phù hợp: intro thương hiệu dài hạn → `titleSequence.md`; cần kể chuyện tự sự → `trailer.md`; dựng cắt theo nhịp bằng footage → `beatSyncedMontage.md`.
- **Nguyên tắc cốt lõi: chưa có một key visual đủ vững thì đừng làm chuyển động** — chuyển động lúc đó chỉ là thứ vô nghĩa.

## II. Câu hỏi bắt buộc khi khởi động

Hỏi từng câu một.

1. **Cuối cùng sẽ dừng lại ở frame nào? Key visual là tấm nào?** — Frame dừng hình (freeze frame) chính là ảnh bìa, phải chốt nó trước tiên.
2. Cần những tỷ lệ nào (dọc, vuông, ngang)? — Mỗi tỷ lệ dàn trang lại riêng, không cắt xén (crop) trực tiếp.
3. Nội dung chữ (copy) đã chốt bản cuối chưa? Có đủ 4 yếu tố: tiêu đề chính, thời gian, địa điểm và bước tiếp theo không?
4. Có cần âm thanh không? — Mặc định xuất đồng thời cả bản không tiếng và bản có tiếng.

Nếu khách hàng nói "tùy bạn quyết định", chốt phương án: 5 giây, khung dọc, một chuyển động, mỗi loại có tiếng và không tiếng làm 1 bản; ghi chú rõ có thể thay đổi.

## III. Quy cách kỹ thuật

| Hạng mục | Giá trị khởi điểm | Ghi chú |
|---|---|---|
| Thời lượng | 3–5 giây (chuẩn 5 giây) | Quá 10 giây sự chú ý sẽ giảm rõ rệt |
| Tỷ lệ | 3 bộ dọc, vuông, ngang; mỗi bộ dàn trang lại riêng | |
| Vùng an toàn (Safe Zone) | Thông tin quan trọng tránh lề trên và dưới mỗi bên 15% | Tránh thông tin ở rìa bị che khuất |
| Âm thanh | Hiệu ứng âm thanh (SFX) ≤ 3 giây; đoạn loop không có tiếng vang đuôi (tail); xuất thêm 1 bản không tiếng | |
| Tính chân thực | Ảnh sản phẩm dùng ảnh tách nền thật (màu sắc, logo, thông số khớp với hàng thật); thời gian địa điểm khớp từng chữ với bản copy | |

## IV. Cấu trúc

Chuẩn 5 giây:

| Phân đoạn | Thời lượng | Tỷ lệ | Phân đoạn này cần hoàn thành việc gì |
|---|---|---|---|
| Kích hoạt | 0–0.75 giây | 0–15% | Một chuyển động hoặc một lần lóe sáng, kéo ánh nhìn vào |
| Thiết lập thông tin | 0.75–3 giây | 15–60% | Key visual mở ra, tiêu đề và thông tin cốt lõi vào đúng vị trí |
| Dừng hình (Freeze) | 3–4.25 giây | 60–85% | Một frame hoàn toàn sắc nét, giữ yên tối thiểu 0.5 giây |
| Thu về vòng lặp | 4.25–5 giây | 85–100% | Quay lại trạng thái của frame đầu, nối mượt vào vòng lặp, không nhấp nháy |

Bản 3 giây thu gọn theo đúng tỷ lệ, thời gian dừng hình vẫn không được ít hơn 0.5 giây.

Bốn ràng buộc cứng: chỉ làm đúng một chuyển động (thu phóng, dịch chuyển và xoay cùng lúc sẽ giống slide mẫu); hiệu ứng động bắt đầu từ tâm hoặc từ chủ thể; điểm lặp không bị nhảy frame; frame dừng hình chính là frame đầu làm ảnh bìa — frame đầu mà đen thui thì coi như công cốc.

## V. Danh mục tài nguyên

| Tài nguyên | Bắt buộc không | Ghi chú |
|---|---|---|
| Bảng phân cấp nội dung chữ | Bắt buộc | Tiêu đề chính, tiêu đề phụ, thời gian, địa điểm, bước tiếp theo, tối đa 5 cấp |
| Font chữ | Bắt buộc | Một họ font thống nhất |
| Bảng màu | Bắt buộc | 3 giá trị: màu chủ đạo, màu nền, màu nhấn |
| logo | Có là phải dùng | Bản vector + bản đơn sắc |
| Ảnh sản phẩm | Thương mại điện tử bắt buộc có | Ảnh tách nền thật; màu sắc lấy theo sản phẩm thực tế |
| Khuôn vùng an toàn | Bắt buộc | Mỗi tỷ lệ một bản |
| Hiệu ứng âm thanh (SFX) | Tùy chọn | Tệp âm thanh riêng |

**Tiêu đề, thời gian, giá bán, mã QR đều phải ghép ở khâu hậu kỳ**, không đưa vào mô hình tạo sinh. Quá trình generate chỉ tạo vân nền và hiệu ứng ánh sáng (vân giấy, kim loại xước, đốm sáng), mỗi clip một yếu tố, không generate ra "poster hoàn chỉnh".

## VI. Áp dụng phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách áp dụng cho thể loại này |
|---|---|---|
| S1 | [Kịch bản và lời dẫn](../../methods/scriptsAndNarration.md) I, III | Viết bảng phân cấp thông tin + kịch bản chuyển động: một chuyển động, một điểm dừng hình, một điểm lặp |
| S2–S3 | [Thiết kế tài nguyên](../../methods/assetDesign.md) I, IV (quy tắc chữ trên bảng đạo cụ) | Coi key visual như một tài nguyên: không đổi xuyên suốt các tỷ lệ; làm frame dừng hình trước, khung hình tĩnh đứng độc lập đẹp rồi mới được cho chuyển động |
| S4 | [Ánh sáng và màu sắc](../../methods/lightingAndColor.md) IV, V; [Cách viết Prompt](../../methods/promptWriting.md) II | Chỉ viết prompt cho các yếu tố nền; ánh sáng chỉ làm một lớp, đừng để vùng sáng chói nuốt mất chữ; các tỷ lệ dùng chung cùng một đoạn mô tả nền |
| S5 | [Canvas và bàn giao](../../methods/canvasAndDelivery.md) III | Xuất bản gốc khung dọc (master) trước, rồi mới phái sinh sang các tỷ lệ khác |
| S6 | [Âm thanh](../../methods/sound.md) III | Khớp SFX theo frame |

Các phần không dùng cho thể loại này: cốt truyện và biên kịch, diễn xuất và chuyển động, phân đoạn và lắp ráp.

## VII. Quy trình sản xuất

| Giai đoạn | Công việc của thể loại này | Đầu ra |
|---|---|---|
| S0 | Nhận key visual, bản copy đã chốt, danh sách tỷ lệ | Quy cách |
| S1 | Bảng phân cấp thông tin + kịch bản chuyển động | Hai bảng dữ liệu |
| S2 | Kiểm kê font chữ, kho ảnh, ảnh sản phẩm, logo, SFX | Bảng tài nguyên |
| S3 | Frame dừng hình (freeze frame) | Frame dừng hình |
| S4 | Prompt vân nền và hiệu ứng ánh sáng | Prompt nền |
| S5 | Generate nền + ghép dàn trang; bản gốc dọc → các tỷ lệ khác | Thành phẩm các tỷ lệ |
| S6 | SFX, bản có tiếng và bản không tiếng | Hai phiên bản |
| S7 | Nghiệm thu từng tỷ lệ; ảnh bìa tĩnh | Gói bàn giao |

## VIII. Danh sách nghiệm thu

- [ ] Tạm dừng ở bất kỳ frame nào cũng giống một tấm poster có thể đăng tải
- [ ] Nói rõ được tiêu đề chính, thời gian, bước tiếp theo trong vòng 3–5 giây
- [ ] Chỉ thực hiện đúng một chuyển động
- [ ] Điểm đầu và điểm cuối của vòng lặp khớp nhau mượt mà, không nhảy frame, không chớp trắng
- [ ] Các tỷ lệ được dàn trang lại chứ không kéo giãn/thu phóng; thông tin quan trọng nằm gọn trong vùng an toàn
- [ ] Ảnh sản phẩm, giá bán, thời gian, địa điểm khớp với thực tế và bản chốt cuối

## IX. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Trông giống hiệu ứng PowerPoint (PPT) | Quá nhiều thành phần, quá nhiều chuyển động | Cắt giảm chỉ giữ một chuyển động, các phần còn lại đứng yên |
| Bị chớp nhẹ khi lặp lại | Trạng thái đầu và cuối không đồng nhất | Lấy trạng thái frame đầu làm frame cuối, hoặc thêm 2 frame chuyển tiếp |
| Ảnh bìa bị đen thui | Không đặt frame dừng hình làm frame đầu | Đặt chính frame dừng hình làm frame đầu tiên |
| Chữ bị giao diện che khuất | Không dàn theo vùng an toàn | Dùng khuôn vùng an toàn dàn trang lại |
| Nội dung chữ bị lỗi thời | Không khóa phiên bản copy | Đối chiếu lại với bản copy cuối cùng trước khi bàn giao |
| Nhìn ở dạng ảnh tĩnh không ổn | Làm hiệu ứng động trước khi chốt bố cục | Hoàn thiện frame dừng hình thành một tấm poster đăng được trước, rồi mới thêm chuyển động |
| Thời gian ghi là "Thứ Bảy tuần này" | Bản copy không ghi ngày cụ thể | Ghi rõ ngày tháng và giờ cụ thể |

## X. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Yêu cầu: "Hiệu sách tổ chức câu lạc bộ đọc sách, cần một tấm poster động để đăng mạng xã hội."
- Chốt thông số: vòng lặp 5 giây; khung dọc + khung vuông; bản không tiếng và bản có tiếng (một tiếng lật trang sách); nội dung chữ đã chốt.

Bảng phân cấp thông tin (sản phẩm của S1):

| Cấp độ | Nội dung |
|---|---|
| Tiêu đề chính | Đêm Đọc Sách · Kỳ 12 |
| Tiêu đề phụ | Cùng đọc trọn vẹn một truyện ngắn |
| Thời gian | 19:30 ngày 14 tháng 12 |
| Địa điểm | Tầng 2 hiệu sách X |
| Bước tiếp theo | Quét mã đăng ký |

Kịch bản chuyển động: chỉ có một chuyển động duy nhất — chiếc đèn bàn ở giữa khung hình sáng dần từ tối lên sáng. 0–0.75 giây dây tóc đèn sáng lên; 0.75–3 giây ánh sáng tỏa ra, tiêu đề và thời gian hiện vào đúng vị trí; 3–4.25 giây dừng hình; 4.25–5 giây ánh đèn quay trở lại độ sáng của frame đầu tiên để nối vào vòng lặp.

Vân giấy nền được thực hiện bằng generate; tiêu đề, thời gian, địa điểm và mã QR toàn bộ được ghép ở khâu hậu kỳ.

Chỗ dễ sai nhất: vừa bật đèn bàn vừa cho chữ bay từ bốn phía vào. Chỉ cần làm một chuyển động thôi, chữ xuất hiện theo ánh sáng là đủ rồi.
