# Montage cắt theo nhịp (Beat-Synced Montage)

Hai tiêu chuẩn đánh giá: **Tắt tiếng nhìn hình, điểm cắt vẫn cho cảm giác như giẫm đúng vào tiếng trống; bật tiếng lên, từng nhịp đánh đều khớp với chuyển động trong hình.** Chỉ đạt một tiêu chuẩn thì chỉ là "video có lồng nhạc". Đây là một bài toán số học: số phách, số cú máy và lượng tư liệu mà không khớp nhau thì có muốn dựng cũng không dựng nổi. Tính toán trước, rồi mới dựng.

## 1. Phù hợp / Không phù hợp

- Phù hợp: Đã có sẵn một lô tư liệu, hoặc chuẩn bị tạo sinh một lô tư liệu, ghép với một bản nhạc tiết tấu mạnh để cắt theo phách. Bản ngắn 30 giây, bản dài 90 giây; video tổng hợp (compilation), vlog du lịch, flash giới thiệu sản phẩm, montage nhân vật đều tính vào đây.
- Không phù hợp: Có tuyến tự sự, phải giải thích nhân vật và quan hệ nhân quả → `trailer.md`; cả bài hát cần khớp khẩu hình → `musicVideo.md`; dàn chữ thuần túy → `lyricVideo.md`; sản phẩm phái sinh từ tư liệu game, anime → `gamingAndAnime/fanEdit.md`.
- **Có nhạc trước, có phim sau.** Đảo ngược thứ tự thì điểm cắt mãi mãi rơi vào kẽ giữa các phách. Nếu chỉ dựng phim và hoàn toàn không cần tạo sinh AI, giải thích ranh giới theo mục 1 của `sopRouting.md`.

## 2. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một.

1. **Đã chốt nhạc chưa?** — Chưa chốt thì chọn nhạc trước, đo tốc độ (BPM) và vị trí phách đầu tiên.
2. Tư liệu lấy từ đâu: trong tay đã có bao nhiêu phút, dùng được mấy phần, hay là phải tạo sinh? — Quyết định có thể cắt dày đến mức nào.
3. Muốn kiểu "mỗi phách cắt một lần" hay "mỗi 4 phách cắt một lần"?
4. Làm bản ngắn 30 giây, hay bản dài 90 giây?

Nếu không trả lời được thì chốt theo giá trị bảo thủ: bản ngắn 30 giây, đoạn chính cắt mỗi 2 phách một lần, ghi chú có thể chỉnh sửa lại sau.

## 3. Quy cách

| Hạng mục | Bản ngắn | Bản dài |
|---|---|---|
| Thời lượng | 30 giây | 90 giây |
| Độ chính xác điểm cắt | Sai số đo thực tế ≤ 1 khung hình | ≤ 1 khung hình |
| Cú máy đơn | Đoạn nhẹ 4 phách một cú máy, đoạn mạnh 1–2 phách một cú máy; đoạn tăng tốc có thể xuống tới nửa phách | Như bên trái |
| Xung kích toàn màn hình | Chớp trắng, rung màn hình, khung hình âm bản toàn phim ≤ 3 chỗ, khoảng cách liền kề ≥ 16 phách | Như bên trái |
| Âm lượng | Đỉnh âm không bị méo vỡ (clipping) | Như bên trái |

## 4. Cấu trúc

| Phân đoạn | Bản ngắn | Bản dài | Tỷ trọng | Phân đoạn này phải hoàn thành việc gì |
|---|---|---|---|---|
| Cú đánh đầu tiên | 0–3 giây | 0–9 giây | 0–10% | Khung hình gắt nhất toàn phim hoặc hard cut không báo trước, điểm rơi nằm trong 2 giây đầu |
| Thiết lập | 3–9 giây | 9–27 giây | 10–30% | Cắt mỗi 2 phách hoặc mỗi 4 phách, giới thiệu xong "trong phim có những gì" |
| Đoạn chính | 9–21 giây | 27–63 giây | 30–70% | Cắt mỗi 1–2 phách, cảm xúc dâng cao nhất, hình ảnh dày đặc nhất |
| Tăng tốc | 21–27 giây | 63–81 giây | 70–90% | Tiến dần theo bậc thang nửa phách, một phần tư phách |
| Kết thúc | 27–30 giây | 81–90 giây | 90–100% | Cú đánh cuối cùng + đóng băng khung hình 0.5–1 giây, không fade out |

**Tính lượng tư liệu trước**: Số cú máy = Tổng số phách ÷ Số phách mỗi cú máy (ví dụ: 32 ô nhịp × 4 phách ÷ 2 phách = 64 cú máy); tư liệu dùng được ≥ Số cú máy × 3 (chọn 1 trong 3 là mức sàn để chọn được cú máy đẹp); không đủ tư liệu thì đổi sang "cắt mỗi 4 phách", không ép cho đủ bằng cách đổi tốc độ phát hay rút khung hình.

Ba ràng buộc cứng: ranh giới mỗi cú máy phải rơi đúng vào phách nguyên; sau đoạn chính chừa 4–8 phách đoạn nhẹ để tạo khoảng thở cho cú đánh tiếp theo; cùng một động tác không xuất hiện hai lần, cùng một khung hình không dùng lặp lại.

## 5. Danh sách tài nguyên

| Tài nguyên | Có cần không | Tiêu chuẩn đạt |
|---|---|---|
| Nhạc | Bắt buộc | Bảng cấu trúc: tốc độ BPM, thời điểm phách đầu, ranh giới phân đoạn, cú đánh mạnh nhất ở phách thứ mấy |
| Kho tư liệu | Bắt buộc | Gắn thẻ theo động tác, cỡ cảnh, độ sáng, màu sắc; cùng một động tác có ít nhất ba phương án dự phòng |
| Bảng điểm nhịp (beat sheet) | Bắt buộc | Số thứ tự phách vào của từng cú máy (không phải số giây), một bảng xuyên suốt cả phim — quyết định có dựng lại được hay không |
| Danh sách SFX | Bắt buộc | Chuyển cảnh, va đập (impact), tiếng vút (whoosh); chỉ đóng đinh vào những động tác đặc hữu trên hình |
| Thẻ chữ | Theo nhu cầu | Toàn phim thống nhất cỡ chữ, vị trí, cách xuất hiện |
| Tài nguyên chủ thể | Chỉ cần khi tạo sinh tư liệu | Chủ thể lặp đi lặp lại mới lập bảng |

Khi tạo sinh tư liệu, mỗi đoạn clip chỉ tạo sinh một động tác hoặc một khung cảnh, việc cắt ghép thực hiện ở hậu kỳ theo bảng điểm nhịp; các nhát cắt ngắn 1–4 phách là việc của dựng phim, không phải của tạo sinh.

## 6. Gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Hạng mục này áp dụng như thế nào |
|---|---|---|
| S1 | — | Không viết storyboard, viết bảng điểm nhịp: phách thứ mấy cắt, cắt sang cái gì |
| S2–S3 | [Thiết kế tài nguyên](../../methods/assetDesign.md) mục 1 | Thứ chỉ xuất hiện một lần thì không lập tài nguyên; chỉ làm bảng cho chủ thể xuất hiện lặp lại trong tư liệu tạo sinh |
| S4 | [Thiết kế cú máy](../../methods/shotDesign.md) mục 2, 4, 7; [Diễn xuất & Chuyển động](../../methods/actingAndMovement.md) mục 10; [Ánh sáng & Màu sắc](../../methods/lightingAndColor.md) mục 7; [Cách viết Prompt](../../methods/promptWriting.md) mục 2 | Mỗi đoạn tư liệu có một điểm bắt đầu và kết thúc động tác rõ ràng để dễ bắt nhịp; cảnh bổ sung sao chép nhiệt độ màu, độ sáng, chất liệu của tư liệu hiện có; "mỗi phách một động tác" là nói đến bước tiến về nội dung, không phải rung lắc toàn màn hình |
| S5 | [Tạo sinh & Chỉnh sửa lại](../../methods/generationAndRevision.md) mục 1 | Bù tư liệu theo động tác: một động tác ba đoạn, các cỡ cảnh khác nhau |
| S6 | [Âm thanh](../../methods/sound.md) mục 3 | SFX đóng đinh vào động tác trên hình, không đóng đinh vào tiếng trống; đoạn trống dày thì giảm một nửa SFX |

Hạng mục này không dùng tới: câu chuyện & biên kịch, tính liên tục giữa các đoạn trong phân đoạn & lắp ráp.

## 7. Quy trình sản xuất

| Giai đoạn | Hạng mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt nhạc; đo tốc độ BPM và ranh giới phân đoạn | Bảng cấu trúc nhạc |
| S1 | Bảng điểm nhịp | Bảng điểm nhịp |
| S2 | Kiểm kê kho tư liệu và gắn thẻ; tính xem tư liệu có đủ không | Bảng tư liệu + phần thiếu hụt |
| S3 | Khi cần tạo sinh, bảng chủ thể | Tài nguyên đã áp dụng |
| S4 | Prompt cho cảnh bổ sung hoặc tạo sinh tư liệu | Prompt tư liệu |
| S5 | Bù tư liệu → cắt theo bảng điểm nhịp | Bản dựng thô |
| S6 | SFX, thẻ chữ, độ lớn âm thanh (loudness) | Thành phẩm |
| S7 | Danh sách mục 8; kiểm thử ngược điểm cắt từ thành phẩm | Bản ngắn + bản dài |

## 8. Danh sách nghiệm thu

- [ ] Đo đúng tốc độ BPM, không bị nhầm thành một nửa hoặc gấp đôi
- [ ] Ranh giới mỗi cú máy rơi vào phách nguyên, đoạn tăng tốc thu hẹp dần theo bậc thang
- [ ] Kiểm thử ngược điểm cắt từ thành phẩm, sai số ≤ 1 khung hình
- [ ] Cú đánh đầu tiên rơi trong 2 giây đầu
- [ ] Xung kích toàn màn hình ≤ 3 chỗ, khoảng cách ≥ 16 phách
- [ ] Không có quá 8 phách liên tiếp giữ nguyên một mức cường độ
- [ ] Không lặp lại cùng một khung hình, không xuất hiện hai lần cùng một động tác
- [ ] Thời lượng và tỷ trọng năm đoạn đúng theo bảng
- [ ] Cảnh bổ sung đồng nhất nhiệt độ màu và độ sáng với tư liệu gốc

## 9. Lỗi thường gặp & Cách khắc phục

| Triệu chứng | Nguyên nhân | Cách khắc phục |
|---|---|---|
| Điểm cắt toàn rơi vào kẽ giữa hai phách | Cắt hình trước rồi mới ghép nhạc | Làm lại: đo điểm phách trước, viết điểm cắt thành số thứ tự phách |
| Video trông như đang bị rung giật | Cứ mỗi tiếng trống lại chèn hiệu ứng xung kích | Chỉ giữ 2–3 cú đánh mạnh nhất, phần còn lại giao cho điểm cắt xử lý |
| Dựa vào đổi tốc độ (speed ramp) để kéo dài | Thiếu tư liệu | Đổi sang "cắt mỗi 4 phách", hoặc xóa bớt phân đoạn |
| Chỉ toàn nhanh, không có nhịp thở | Không có đoạn nhẹ | Sau đoạn chính chừa 4–8 phách đoạn nhẹ |
| Cả phim chỉ có một cỡ cảnh | Tư liệu đơn điệu | Luân phiên theo toàn cảnh, trung cảnh, cận cảnh |
| Đo tốc độ bị nhầm thành một nửa | Phần mềm nhận diện 120 BPM thành 60 BPM | Đối chiếu từng phách phủ lên tiếng trống, lấy tiếng trống thực tế làm chuẩn |
| Đoạn tăng tốc hình nhanh quá không nhìn rõ là gì | Cảnh nửa phách lại dùng toàn cảnh | Từ nửa phách trở xuống chỉ dùng cận cảnh (CU) và đặc tả (ECU) |

## 10. Ví dụ

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Yêu cầu: "Tôi có 40 phút tư liệu quay du lịch, muốn cắt thành một clip bắt nhịp 30 giây."
- Chốt thông số: Tốc độ 120 BPM (mỗi giây 2 phách), 30 giây tổng cộng 60 phách; tư liệu đều là tự quay.
- Một câu tóm tắt: Tắt tiếng đi, điểm cắt vẫn như giẫm đúng lên tiếng trống.

Bảng điểm nhịp (đầu ra của S1):

| Phân đoạn | Thời gian | Số phách | Cách cắt | Số cú máy |
|---|---|---|---|---|
| Cú đánh đầu tiên | 0–3 giây | 1–6 | Phách 1 hard cut vào đúng khung hình nhảy vách đá lao xuống nước | 1 |
| Thiết lập | 3–9 giây | 7–18 | Mỗi 4 phách cắt một lần: biển, phố, người | 3 |
| Đoạn chính | 9–21 giây | 19–42 | Mỗi 2 phách cắt một lần, phách mạnh đặt cảnh nhảy, hất tóc | 12 |
| Tăng tốc | 21–27 giây | 43–54 | 4 phách đầu cắt mỗi phách, 8 phách sau cắt mỗi nửa phách | 4 + 16 |
| Kết thúc | 27–30 giây | 55–60 | Phách 55 cú đánh cuối cùng, đóng băng khung hình 1 giây | 1 |

Lượng tư liệu: khoảng 37 cú máy, tư liệu dùng được ít nhất 111 đoạn; 40 phút tư liệu là đủ, gắn thẻ theo động tác rồi chọn lọc.

Chỗ dễ sai nhất: cảnh nửa phách ở đoạn tăng tốc lại dùng toàn cảnh, trong nửa giây chẳng nhìn rõ thứ gì. Từ nửa phách trở xuống chỉ đặt cận cảnh và đặc tả.
