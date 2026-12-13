# Truyện tranh động (Motion Comic)

Video truyện tranh làm bằng **khung hình tĩnh + chuyển động layer có tính xác định**: đẩy tiến theo ô truyện (panel), push/pull/pan/tilt, hiệu ứng động cục bộ (chớp mắt, sợi tóc, khẩu hình), lồng tiếng và phụ đề. Chi phí nằm ở "vẽ" và "dàn dựng", không nằm ở "tạo sinh".

## I. Phù hợp / Không phù hợp

- Phù hợp: đã có sẵn truyện tranh, truyện tranh cuộn dọc, minh họa IP cần chuyển thể thành video; hoặc ngân sách và tiến độ không đủ để làm tạo sinh liên tục. Thời lượng mỗi tập 60–90 giây, series dài tập khung hình dọc.
- Không phù hợp: cần diễn xuất liên tục, chuyển động lớn, cú máy dài đánh đấm → `aiComicDrama.md`; quay người thật → không theo tệp này; một video thương hiệu, sản phẩm, giới thiệu thành phố đơn lẻ → `promotionalVideos/`.
- **Tiêu chí phán đoán trong một câu: trong khung hình có quá trình liên tục "chuyển động từ A sang B" hay không?** Nếu chỉ có thu phóng, dịch chuyển, thị sai layer, làm theo tệp này; nếu có nhân vật hoàn thành cả một đoạn động tác liên tục, chuyển sang `aiComicDrama.md`.

## II. Câu hỏi bắt buộc trước khi khởi công

Mỗi lần một câu.

1. Nguồn tư liệu hình ảnh từ đâu: trong tay đã có sẵn truyện tranh hoặc tranh minh họa, hay phải vẽ mới? —— Quyết định khối lượng công việc và chuẩn mực nhất quán.
2. Mỗi tập dài bao lâu, tổng cộng bao nhiêu tập? —— Quyết định mật độ chia ô và năng lực sản xuất.
3. Hiệu ứng động làm đến mức độ nào: chuyển động nhẹ (nhịp thở, sợi tóc), chuyển động trung bình (push/pull + cục bộ), hay gần với hoạt hình? —— Quyết định chi phí và tỷ lệ lỗi.
4. Lồng tiếng xuất bằng cách nào: TTS, người thật, hay tạm không tiếng để xem nhịp điệu trước? —— Quyết định khẩu hình và nhịp ngắt nghỉ.

Nếu không trả lời được thì chốt theo giá trị bảo thủ: vẽ mới, 60 giây, chuyển động trung bình, TTS, và nêu rõ có thể lật lại.

## III. Quy cách

| Hạng mục | Giá trị xuất phát | Ghi chú |
|---|---|---|
| Thời lượng mỗi tập | 60–90 giây | 60 giây là mức tối thiểu |
| Chia ô | Một ô 3–5 giây; 60 giây 12–20 ô, 90 giây 18–30 ô | Số ô = Thời lượng mỗi tập ÷ thời lượng ô; bất kỳ ô nào vượt quá 6 giây đều phải có chuyển động máy hoặc đối thoại gánh nhịp |
| Lời thoại | Mỗi tập ≤ 12 câu, mỗi câu một ô | |

## IV. Cấu trúc

Tập đơn 60 giây:

| Đoạn | Thời lượng | Tỷ trọng | Đoạn này cần hoàn thành gì |
|---|---|---|---|
| Hook khung tĩnh | 0–2 giây | 0–3.3% | Một bức vẽ chứa lượng thông tin lớn nhất: nhân vật đang ở hiện trường xung đột, không phải phong cảnh |
| Đẩy tiến ba ô | 2–10 giây | 3.3–16.7% | Ba ô ba câu thoại, mỗi ô đổi một thông tin (là ai, muốn gì, bị gì cản trở) |
| Đối thoại và hiệu ứng động | 10–40 giây | 16.7–66.7% | Cứ mỗi 3–5 giây có một lần thay đổi khung hình (chuyển ô, push/pull, động cục bộ), lời thoại đẩy xung đột tiến lên |
| Khung tĩnh đảo chiều | 40–52 giây | 66.7–86.7% | Một ô tranh lớn, lật ngược lại cách hiểu ở phần trước một lần |
| Cuối tập | 52–60 giây | 86.7–100% | Một câu thoại hoặc một động tác để lại câu hỏi bắt buộc phải trả lời |

Bản 90 giây chia theo đúng tỷ trọng đó: 0–3 / 3–15 / 15–60 / 60–78 / 78–90 giây.

Cấp độ series: trong vòng 10 giây đầu của tập 1 phải giúp người xem hiểu "đây là quy tắc gì, mối quan hệ gì"; cứ mỗi 5 tập có một lần tổng kết nhỏ; tập cuối trả lời câu hỏi chính.

Ba ràng buộc cứng: cứ mỗi 3–5 giây bắt buộc phải có một lần thay đổi khung hình; lời thoại mỗi tập ≤ 12 câu, mỗi câu một ô; cuối tập dừng lại ở một câu nói dở hoặc một động tác.

## V. Danh mục tài sản

| Loại | Số lượng | Bắt buộc làm bảng thiết kế | Giải thích |
|---|---|---|---|
| Thiết kế nhân vật chính | 1 bộ | Có | Bản vẽ 3 góc nhìn + 6–9 biểu cảm (vui, giận, buồn, kinh ngạc, gượng gạo, lạnh lùng, cười, khóc) |
| Thiết kế nhân vật phụ | 2–3 | Có | Phân biệt bằng màu tóc, đường nét dáng người, mảng màu trang phục |
| Bối cảnh | 3–5 | Có (tách lớp) | Mỗi bức tách ba lớp tiền cảnh, trung cảnh, hậu cảnh để tạo thị sai và push/pull; cố định một góc nhìn 3/4 |
| Đạo cụ | 2–4 | Tùy cốt truyện | Chứng cứ, tín vật, giao diện điện thoại; phải chuyển động độc lập được |
| Tư liệu hiệu ứng động | Theo từng ô | Không | Chớp mắt, khẩu hình, sợi tóc, mưa tuyết, đốm sáng, mỗi loại lặp vòng 2–3 khung hình |

**Tách lớp là yêu cầu cứng**: không tách lớp thì chỉ có thể phóng to thu nhỏ cả bức tranh, không tạo được thị sai, khán giả sẽ thấy giống PPT. Tạo sinh chỉ dùng cho ảnh tài sản và một số ít shot hiệu ứng động cục bộ (mưa, khói, ánh sáng); chuyển động khung hình dựa vào tham số tổng hợp, không dựa vào tạo sinh video.

## VI. Gọi dùng phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Thể loại này dùng thế nào |
|---|---|---|
| S1 | [Cốt truyện và Biên kịch](../../methods/storyDevelopment.md) mục V, VI, VIII, X; [Quy tắc cấu trúc/Kịch bản](../../methods/formatRules/script.md) mục V | Viết "kịch bản phân ô" thay vì storyboard: mỗi ô một câu thoại, một nhiệm vụ khung hình; mỗi câu ≤ 38 chữ |
| S2–S3 | [Thiết kế tài sản](../../methods/assetDesign.md) mục I đến VII; [Quy tắc cấu trúc/Tài sản](../../methods/formatRules/assets.md) | Bổ sung đủ biểu cảm trước rồi mới khởi công; khi xuất tách lớp phải giữ cùng một bố cục và hướng sáng; biến thể sửa từ trạng thái trước đó |
| S4 | [Thiết kế shot](../../methods/shotDesign.md) mục II, III; [Ánh sáng và Màu sắc](../../methods/lightingAndColor.md) mục VI (đối tượng kiểm soát của 2D) | Mỗi ô ghi tham số hiệu ứng động (thu phóng đầu-cuối, dịch chuyển, thời lượng, easing, có lặp vòng không); chỉ shot hiệu ứng động cục bộ mới viết Prompt video, viết đơn lẻ từng shot |
| S5 | [Tạo sinh và Chỉnh sửa lại](../../methods/generationAndRevision.md) | Chỉ dùng cho shot hiệu ứng động cục bộ |
| S6 | [Âm thanh](../../methods/sound.md) mục IX | Chốt lồng tiếng trước, rồi mới xếp ô và khớp khẩu hình |

Thể loại này không dùng đến: phân đoạn và lắp ráp (không làm tạo sinh liên tục), cơ chế chuyển động của diễn xuất và động tác.

## VII. Quy trình sản xuất

| Giai đoạn | Thể loại này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt mức độ hiệu ứng động và số ô mỗi tập | Bảng quy cách + Bảng số ô |
| S1 | Kịch bản phân ô | Bảng phân ô (số ô, thời lượng, lời thoại, hiệu ứng động) |
| S2 | Kiểm kê tư liệu sẵn có trước, tái sử dụng được thì không vẽ mới; thiếu biểu cảm thì bổ sung trước | Bảng tài sản + Danh sách thiếu hụt |
| S3 | Bản vẽ 3 góc nhìn nhân vật chính, biểu cảm, 3–5 bối cảnh tách lớp | Tài sản đã chốt dùng |
| S4 | Tham số hiệu ứng động cho từng ô; viết Prompt cho số ít shot hiệu ứng động cục bộ | Bảng tham số hiệu ứng động |
| S5 | Tổng hợp theo tham số; tạo sinh xong shot hiệu ứng động cục bộ thì chồng lớp vào | Bản dựng tổng hợp |
| S6 | Lồng tiếng, khớp khẩu hình, phụ đề, SFX | Bản hòa âm |
| S7 | Nghiệm thu theo mục VIII | Thành phẩm |

## VIII. Danh sách kiểm tra nghiệm thu

- [ ] Mỗi tập 60–90 giây; 60 giây có 12–20 ô, 90 giây có 18–30 ô
- [ ] Mỗi ô 3–5 giây, không có ô nào quá 6 giây; cứ mỗi 3–5 giây có một lần thay đổi khung hình
- [ ] Lời thoại mỗi tập ≤ 12 câu, mỗi câu một ô; mỗi câu ≤ 38 chữ
- [ ] Thứ tự lớp tiền cảnh, trung cảnh, hậu cảnh chính xác, khi push/pull không bị lệch vị trí, không bị cắt mép
- [ ] Nhân vật nhất quán xuyên suốt các ô: màu tóc, màu mắt, trang phục, vị trí vết sẹo/nốt ruồi
- [ ] Ưu tiên đối thoại, nhạc nền ép xuống dưới đối thoại; khẩu hình và nhịp ngắt nghỉ khớp với lồng tiếng
- [ ] Phụ đề không che mặt, không đè lên mép dưới và mép phải

## IX. Lỗi thường gặp và Cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Giống PPT, một bức ảnh đứng yên 10 giây | Số ô quá ít, không làm hiệu ứng động | Bổ sung cho đủ số ô quy cách, mỗi ô thêm push/pull hoặc chuyển động cục bộ |
| Hiệu ứng động quá lớn, giống chuyển slide trình chiếu | Dịch chuyển, thu phóng quá mức | Dịch chuyển một ô ≤ 8% khung hình, thu phóng trong khoảng 1.0→1.15, dùng easing không dùng tuyến tính |
| Layer bị cắt mép, lệch vị trí | Không căn thẳng hàng khi tách lớp | Xuất cả ba lớp từ cùng một bố cục, mỗi mép chừa dư 5% |
| Lồng tiếng nhanh hơn hình ảnh | Làm hình ảnh trước rồi mới lồng tiếng sau | Chốt thời lượng lồng tiếng trước, rồi mới xếp ô |
| Biểu cảm không đủ dùng, toàn phải gánh bằng lời thoại | Chưa làm đủ biểu cảm | Bổ sung 6–9 biểu cảm trước, rồi mới chia ô |
| Phối cảnh nền và nhân vật không khớp nhau | Bối cảnh không cùng một góc nhìn | Bối cảnh cố định một góc nhìn 3/4, nhân vật đặt theo đúng góc nhìn này |
| Nửa sau bản 90 giây bị lê thê | Chép nguyên số ô của bản 60 giây | Xếp lại theo 18–30 ô, số ô dư thêm dành cho đoạn đảo chiều và cuối tập |
| Hiệu ứng mưa tuyết che mất mặt | Layer hạt đè lên trên layer nhân vật | Đưa hạt xuống sau layer nhân vật, hoặc né vùng khuôn mặt |
| Cùng một nhân vật mỗi ô to nhỏ thất thường | Chưa chốt tỷ lệ kích thước nhân vật trong khung hình | Mỗi cỡ cảnh chốt một tỷ lệ chiều cao nhân vật, áp dụng xuyên suốt cả tập |

## X. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải mẫu cố định, nội dung dự án viết theo thực tế.

- Yêu cầu: "Tôi có một bộ truyện tranh cuộn dọc tự vẽ, muốn làm thành truyện tranh động khung hình dọc."
- Chốt giá trị: đã có truyện tranh cuộn dọc sẵn, 60 giây, chuyển động trung bình, TTS; 60 giây chia 15 ô theo chuẩn 3–5 giây một ô.
- Một câu tóm tắt: Câu hỏi ở cuối tập 1 là "Tại sao người sau cánh cửa lại nhận ra con mèo này?"

Bảng phân ô (trích đoạn):

| Số ô | Thời gian | Lời thoại | Nhiệm vụ khung hình | Tham số hiệu ứng động |
|---|---|---|---|---|
| 01 | 0–2 giây | — | Hook khung tĩnh: Đêm mưa, nhân viên giao đồ ăn ôm một con mèo ướt sũng đứng trước cửa nhà người lạ | Thu phóng 1.00→1.06, ease-out, layer sợi mưa lặp vòng |
| 02 | 2–5 giây | "Đây là mèo nhà anh à?" | Cánh cửa hé mở một khe | Layer cánh cửa dịch ngang 3%, ease-in-out |
| 03 | 5–8 giây | "Nó tên là Đậu Đậu." | Từ khe cửa lộ ra nửa khuôn mặt | Layer nhân vật dịch lên 2%, chớp mắt 2 khung hình |
| 04 | 8–10 giây | "Nhưng nó đã đi lạc từ ba năm trước rồi." | Cận cảnh mắt con mèo | Thu phóng 1.10→1.15, layer đồng tử giãn nhẹ |
| …… | | | | |
| 11 | 40–52 giây | "Người đưa nó đi hôm đó chính là anh." | Khung tĩnh đảo chiều: một ô tranh lớn, trên tường dán tấm ảnh của nhân viên giao đồ ăn ba năm trước | Thị sai: khung cửa tiền cảnh 4%, bức tường hậu cảnh 1% |
| 15 | 57–60 giây | "Anh……" | Cuối tập: nhân viên giao đồ ăn lùi lại nửa bước, chiếc ô rơi xuống đất | Layer chiếc ô rơi xuống 6%, dừng lại không lặp |

Lỗi dễ mắc nhất: nhét hai câu thoại vào ô đảo chiều. Mỗi câu một ô, câu thứ hai dời sang ô tiếp theo.
