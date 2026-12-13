# MV ca nhạc

Một bài hát trọn vẹn đi kèm một bộ hình ảnh hoàn chỉnh. Tiêu chuẩn kiểm tra: **tắt hình ảnh chỉ nghe nhạc, nó vẫn là một bài hát trọn vẹn; tắt âm thanh chỉ xem hình ảnh, nó vẫn là một bộ phim ngắn hoàn chỉnh.** Nếu chỉ một bên đứng vững, thì đó mới là ghép ảnh minh họa hoặc ghép nhạc nền.

## Một. Áp dụng / Không áp dụng

- Áp dụng: MV trọn bài 3–5 phút; tuyến trình diễn và tuyến tự sự chạy song song, hoặc chỉ lấy một tuyến; xuất thêm bản cắt đoạn điệp khúc 30 giây.
- Không áp dụng: Dựng nhanh bắt nhịp (beat) 30–90 giây → `beatSyncedMontage.md`; lấy phụ đề lời bài hát và dàn trang chữ làm chủ đạo → `lyricVideo.md`; ghi hình sân khấu trực tiếp → đi theo quy trình dựng đa góc máy hiện trường.
- **Tiêu chuẩn kiểm tra trong một câu: Hình ảnh có đi theo cấu trúc phân đoạn của phiên khúc (verse), điệp khúc (chorus), gian tấu (interlude) hay không?**

## Hai. Câu hỏi bắt buộc khi khởi công

Hỏi từng câu một.

1. Ca sĩ có xuất hiện trước ống kính không? Có tạo hình cố định bắt buộc phải giữ xuyên suốt không? — Quyết định có làm bảng nhân vật ca sĩ hay không.
2. Kể một câu chuyện, hay lấy trình diễn và bầu không khí làm chủ đạo? Tỷ lệ hai tuyến là bao nhiêu?
3. Có bao nhiêu bối cảnh, bao nhiêu bộ trang phục?
4. Biểu tượng thị giác duy nhất xuyên suốt toàn bộ tác phẩm là gì?

Nếu không trả lời được thì chốt theo giá trị bảo thủ: bản dài trọn bài + bản cắt điệp khúc 30 giây, một biểu tượng thị giác; giữa kể chuyện hay lấy trình diễn làm chủ đạo thì đưa ra hai phương án cho người dùng chọn, đồng thời nêu rõ có thể lật lại để điều chỉnh.

## Ba. Quy cách

| Hạng mục | Bản dài (trọn bài) | Bản ngắn (cắt đoạn điệp khúc) |
|---|---|---|
| Thời lượng | Đi theo bài hát, thường 3–5 phút | 30 giây |
| Thời lượng mỗi cú máy | Cảnh trình diễn 8–15 giây, cảnh tự sự 4–8 giây | 4–8 giây |
| Cảnh hát nhép (khớp khẩu hình) | Một câu hát một cú máy, cắt phân đoạn theo câu lời bài hát | Chỉ lấy một câu đắt giá nhất của điệp khúc |
| Phụ đề lời bài hát | Thêm ở hậu kỳ, vị trí cố định xuyên suốt toàn bài | Như cột trái |
| Số lượng đoạn (clip) | Cắt theo giới hạn mỗi lần tạo của model đã chọn; điểm cắt rơi đúng vào câu nhạc | Như cột trái |

## Bốn. Cấu trúc

Bản dài đi theo bài hát, sáu đoạn hình ảnh tương ứng sáu đoạn nhạc; lấy mốc chuẩn 240 giây, quy đổi theo tỷ lệ với độ dài thực tế của bài hát:

| Phân đoạn | Thời lượng | Tỷ lệ | Phân đoạn này phải hoàn thành gì |
|---|---|---|---|
| Dạo đầu (Intro) | 0–12 giây | 0–5% | Thiết lập thế giới, cài cắm một biểu tượng thị giác (chỉ đưa một thứ) |
| Phiên khúc một (Verse 1) | 12–60 giây | 5–25% | Nhân vật và hoàn cảnh, tuyến tự sự bắt đầu đẩy tiến |
| Điệp khúc một (Chorus 1) | 60–108 giây | 25–45% | Điểm bùng nổ cảm xúc, khung hình ghi dấu ấn đầu tiên của toàn bài |
| Phiên khúc hai / Gian tấu | 108–156 giây | 45–65% | Bước ngoặt, khoảng lặng hoặc đổi bối cảnh; thông tin thêm một tầng |
| Điệp khúc hai (Chorus 2) | 156–204 giây | 65–85% | Mạnh hơn lần đầu: cỡ cảnh, ánh sáng, động tác, quy mô phải nâng cấp ít nhất một yếu tố |
| Vĩ thanh (Outro) | 204–240 giây | 85–100% | Quay lại biểu tượng mở đầu, khép lại |

Bản ngắn 30 giây gồm bốn đoạn: dạo đầu 0–3 giây (một biểu tượng hoặc một dòng phụ đề), phiên khúc 3–9 giây (giới thiệu người và địa điểm), điệp khúc 9–24 giây (câu đắt nhất, lặp lại hai lần, hình ảnh nâng cấp một lần), vĩ thanh 24–30 giây (đóng băng khung hình tại biểu tượng, không mờ dần/fade out).

Ba ràng buộc cứng: điệp khúc phải có ít nhất một lần nâng cấp hình ảnh; cùng một biểu tượng phải xuất hiện ít nhất hai lần (một lần là trang trí, hai lần mới thành cấu trúc); tỷ lệ giữa tuyến trình diễn và tuyến tự sự phải chốt cứng trước, ghi vào dòng đầu tiên của bảng phân cảnh (Storyboard).

## Năm. Danh mục tài sản

| Tài sản | Có cần không | Làm bảng (sheet) | Tiêu chuẩn đạt |
|---|---|---|---|
| Ca sĩ | Cần nếu lên hình | Có | Một bộ trang phục một bảng; phần trang điểm viết riêng một câu |
| Bối cảnh | Bắt buộc | Có | 3–5 địa điểm, tương ứng với các đoạn cảm xúc, không nhồi nhét chỉ vì "đẹp" |
| Đạo cụ biểu tượng | Bắt buộc | Có | Duy nhất một món, xuyên suốt toàn bài, qua các cảnh vẫn đồng hình đồng sắc |
| Ban nhạc / Vũ công | Tùy nhu cầu | Có | Những người chung khung hình phải phân biệt được ngay lập tức |
| Văn bản lời bài hát | Bắt buộc | Không | Nguyên văn, không dịch, không viết lại, không sửa dấu câu |

Mặt ca sĩ mà trôi biến dạng thì cả MV hỏng; biểu tượng mỗi cảnh trông một kiểu thì cấu trúc sụp đổ. Lời bài hát, tên bài hát, phụ đề nhất loạt đưa vào ở hậu kỳ, không đưa vào bước tạo sinh (generation).

## Sáu. Áp dụng phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách dùng cho danh mục này |
|---|---|---|
| S1 | [Cốt truyện & Kịch bản](../../methods/storyDevelopment.md) Mục 2, 5 (khi tuyến tự sự có xung đột) | Cắt nội dung theo phân đoạn bài hát, không cắt theo diễn biến cốt truyện; mỗi đoạn ghi rõ mã thời gian (timecode), mức cảm xúc, thuộc tuyến trình diễn hay tuyến tự sự |
| S2–S3 | [Thiết kế Tài sản](../../methods/assetDesign.md) Mục 1 đến 7 | Làm bảng ca sĩ (mỗi bộ trang phục một bảng) + bảng biểu tượng trước; việc thay trang phục lập bảng trang phục theo từng phân đoạn |
| S4 | [Phân đoạn & Lắp ghép](../../methods/segmentationAndAssembly.md) Mục 2, 7, 9; [Âm thanh](../../methods/sound.md) Mục 1, 6; [Diễn xuất & Chuyển động](../../methods/actingAndMovement.md) Mục 6; [Quy tắc cấu trúc / minimax_h3](../../methods/formatRules/minimaxH3.md) Mục 6 | Một cú máy một câu hát; cảnh khớp khẩu hình tách thành cú máy riêng; trong cú máy chỉ viết đúng câu sẽ hát ở cú máy đó, không nhồi cả bài hát vào Prompt; cảnh không có giọng hát ghi rõ "môi khép kín suốt cả cảnh" |
| S5 | [Tạo sinh & Chỉnh sửa](../../methods/generationAndRevision.md); [Âm thanh](../../methods/sound.md) Mục 1 | Khi model hát không đạt: thu sẵn track nhạc bài hát trước, tắt âm thanh tạo sinh ở các cảnh hát nhép, viết khẩu hình theo track nhạc, rồi lót track nhạc ở hậu kỳ |
| S6 | [Âm thanh](../../methods/sound.md) Mục 6, 9 | Căn khớp chặt chẽ theo bài hát, thà để hình ảnh ngắn hơn một chút chứ không kéo lố qua câu nhạc |

Dùng Seedance hay MiniMax H3: nhiều cảnh khớp khẩu hình, cần đồng bộ âm thanh – hình ảnh thì ưu tiên H3; cảnh quay dài (long take), yêu cầu cao về không gian và ánh sáng thì dùng Seedance. Một bộ phim chỉ dùng một bộ định dạng.

Danh mục này không dùng tới: Kịch bản & Lời thoại.

## Bảy. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt tỷ lệ trình diễn và tự sự, thời lượng và các phiên bản | Bảng quy cách |
| S1 | Bảng phân đoạn nhạc: mã thời gian, cảm xúc, phân tuyến trình diễn / tự sự, điểm xuất hiện biểu tượng | Bảng phân đoạn nhạc |
| S2 | Tạo hình ca sĩ và đạo cụ biểu tượng ưu tiên trước, bối cảnh làm sau | Bảng tài sản + bảng trang phục |
| S3 | Bảng ca sĩ + bảng biểu tượng + bảng bối cảnh | Tài sản đã chốt dùng |
| S4 | Prompt theo nguyên tắc một cú máy một câu hát; tách riêng cảnh khớp khẩu hình và cảnh tự sự | Prompt phân cảnh (Storyboard) |
| S5 | Làm tuyến trình diễn trước (khẩu hình phải khớp), bổ sung tuyến tự sự; làm dứt điểm từng cụm cùng một tạo hình | Các đoạn clip đã chốt dùng |
| S6 | Căn khớp theo nhạc, chèn phụ đề lời bài hát | Thành phẩm |
| S7 | Nghiệm thu bản dài + bản cắt điệp khúc + bản dọc | Gói bàn giao |

## Tám. Danh sách nghiệm thu

- [ ] Sáu đoạn hình ảnh của bản dài khớp với sáu phân đoạn bài hát, điểm cắt đầu tiên của mỗi đoạn rơi đúng vào phách đầu tiên của phân đoạn nhạc đó
- [ ] Bản ngắn 30 giây gồm bốn đoạn, điệp khúc chiếm 15 giây
- [ ] Điệp khúc lần thứ hai có sự nâng cấp rõ rệt so với lần thứ nhất
- [ ] Biểu tượng thị giác xuất hiện ít nhất hai lần, hô ứng đầu cuối
- [ ] Cảnh có hát thì khẩu hình khớp đúng, cảnh không có giọng hát thì môi khép kín
- [ ] Một bộ trang phục chỉ xuất hiện trong một phân đoạn
- [ ] Phụ đề lời bài hát không sai một chữ nào, vị trí cố định xuyên suốt toàn bài

## Chín. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Hình ảnh không liên quan đến bài hát, chỉ được cái đẹp | Không sắp xếp theo phân đoạn bài hát | Phiên khúc đưa sự việc, điệp khúc đưa cảm xúc, gian tấu đưa bước ngoặt |
| Điệp khúc không có điểm bùng nổ | Hai lần điệp khúc giống hệt nhau | Nâng cấp ít nhất một trong các yếu tố: cỡ cảnh, ánh sáng, quy mô động tác |
| Thay trang phục lộn xộn | Không có bảng trang phục | Lập bảng trang phục theo từng phân đoạn |
| Khẩu hình không khớp | Một cú máy nhồi nhiều câu hát | Chia câu theo lời bài hát, một câu một cú máy; cảnh hát thu sẵn track nhạc trước |
| Bản dọc cắt trực tiếp từ bản ngang | Không lấy khung hình lại | Bố cục khung hình lại cho bản dọc |
| Đạo cụ biểu tượng mỗi cảnh trông một kiểu | Mỗi cảnh mô tả lại từ đầu | Làm một bảng (sheet) cho biểu tượng, mỗi đoạn chỉ tham chiếu chứ không viết lại ngoại hình |
| Tiếng hiện trường tạo sinh đánh nhau với bài hát | Thành phẩm chưa xử lý âm thanh tạo sinh | Thành phẩm lấy bản master làm track chính, tiếng hiện trường tạo sinh chỉ giữ lại ở đoạn gian tấu hoặc khoảng lặng |

## Mười. Ví dụ

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu, nội dung dự án viết theo thực tế.

- Yêu cầu: "Tôi tự viết một bài hát tên 'Chuyến xe cuối', tự hát, muốn làm một cái MV, tôi không lên hình."
- Giá trị chốt: Ca sĩ không lên hình, nhân vật chính là một nhân vật nguyên bản; tự sự 7 phần, bầu không khí 3 phần; trọn bài 4 phút + bản cắt điệp khúc 30 giây; biểu tượng thị giác là "một tấm vé xe đã bị gấp lại".
- Một câu tóm gọn: Tắt âm thanh đi, vẫn nhìn ra được một người cuối cùng đã xuống xe; tắt hình ảnh đi, bài hát vẫn trọn vẹn.

Bảng phân đoạn nhạc (đầu ra của S1):

| Phân đoạn nhạc | Thời gian | Cảm xúc | Phân tuyến | Hình ảnh |
|---|---|---|---|---|
| Dạo đầu | 0–12 giây | Lạnh | Bầu không khí | Trạm xe buýt đêm mưa, một tấm vé xe đã bị gấp lại kẹt trong khe biển quảng cáo (biểu tượng lần 1) |
| Phiên khúc một | 12–60 giây | Nén lại | Tự sự | Mỗi tối cô ấy đều đi chuyến xe cuối, tấm vé xe trong tay bị gấp đi gấp lại |
| Điệp khúc một | 60–108 giây | Bùng nổ | Tự sự | Xe dừng ở trạm cô ấy đáng lẽ phải xuống, cô ấy không xuống |
| Phiên khúc hai | 108–156 giây | Chuyển biến | Tự sự | Trạm cuối, tài xế tắt máy, trong khoang xe chỉ còn lại mình cô ấy |
| Điệp khúc hai | 156–204 giây | Bùng nổ hơn | Tự sự | Trời sáng, cô ấy bước xuống xe, vẫn trạm xe đó — cỡ cảnh nâng từ cận cảnh lên đại toàn cảnh, ánh sáng chuyển từ đêm sang ngày |
| Vĩ thanh | 204–240 giây | Khép lại | Bầu không khí | Cô ấy kẹp tấm vé xe đó vào trong quyển sách (biểu tượng lần 2) |

Nhân vật chính không hát, toàn bộ MV không có cảnh khớp khẩu hình: mỗi Prompt ghi "không thoại, môi khép kín suốt cả cảnh"; track âm thanh thành phẩm dùng bản master, phụ đề lời bài hát thêm ở hậu kỳ.

Chỗ dễ sai nhất: điệp khúc lần hai vẫn giống lần một là cận cảnh trong khoang xe. Điệp khúc hai phải nâng cấp ít nhất một yếu tố: cỡ cảnh, ánh sáng, quy mô bối cảnh.
