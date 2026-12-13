# AI Comic Drama (Hoạt hình AI dài tập)

Loạt phim hoạt hình dài tập tạo **hình ảnh chuyển động liên tục** bằng model video: nhân vật thực sự chuyển động, có diễn xuất, giữ cùng một khuôn mặt xuyên suốt các cảnh quay. Khung xương của câu chuyện là một quy tắc liên tục ép nhân vật phải đưa ra lựa chọn.

## I. Áp dụng / Không áp dụng

- Áp dụng: Phong cách phi hiện thực như 2D/anime, hoạt hình Trung Quốc (Guoman), anime Nhật Bản, tạo hình ảnh liên tục bằng model video; mỗi tập 60–120 giây, loạt dài từ 60 tập trở lên; cũng áp dụng cho trailer và clip cắt ngắn (highlight). Trong câu chuyện có một quy tắc liên tục ép nhân vật phải đưa ra lựa chọn (quy tắc thế giới, sai lệch thân phận, cơ chế nghề nghiệp, cơ chế quan hệ).
- Không áp dụng: Phim ngắn người thật hoặc người ảo siêu thực AI → `portraitDrama.md` (mỗi tập từ 5 phút trở lên → `landscapeDrama.md`); quay người thật hoặc ghép mặt người thật → không theo tài liệu này; khung hình tĩnh kèm đẩy/kéo máy, hiệu ứng động cục bộ → `motionComic.md`; một video thương hiệu hoặc phim quảng bá đơn lẻ → `promotionalVideos/`.
- **Tiêu chí phán đoán một câu: Phong cách hình ảnh có phải là 2D/anime, hoạt hình Trung Quốc, anime Nhật Bản phi hiện thực không?** Có thì theo tài liệu này; nếu là người thật hoặc người ảo siêu thực, quay về `portraitDrama.md`.
- Tự kiểm tra cốt truyện thêm một câu: Nếu xóa bỏ quy tắc đó đi, câu chuyện còn giữ được mấy phần? Xóa đi mà sụp đổ thì khung xương mới vững; nếu xóa đi vẫn ổn thì hãy bổ sung một quy tắc có thể liên tục ép nhân vật lựa chọn trước, không đổi danh mục.

## II. Câu hỏi bắt buộc trước khi khởi công

Mỗi lần hỏi một câu.

1. Phong cách hình ảnh đi theo hướng nào: anime Nhật, hoạt hình Trung Quốc, hay 3D cel-shading? — Quyết định hướng đi cho tài nguyên (bản thân phong cách được khóa bằng một đoạn văn ở bước thứ hai của quy trình; nếu cần người ảo siêu thực thì đổi sang `portraitDrama.md`).
2. Mỗi tập dài bao lâu, tổng cộng bao nhiêu tập? — Quyết định số đoạn (clip) và khối lượng sản xuất.
3. Quy tắc cốt lõi trong câu chuyện là gì, mỗi lần sử dụng phải trả cái giá nào? — Quyết định tập đầu tiên có đứng vững được hay không.
4. Lồng tiếng xuất bằng cách nào: audio gốc của model (native audio), TTS bên ngoài, hay diễn viên lồng tiếng thật? — Quyết định cách viết cảnh quay khớp khẩu hình.

Nếu không trả lời được thì chọn mức an toàn: 90 giây, làm thử 12 tập đầu để thăm dò, dùng audio gốc của model (phong cách chốt ở bước thứ hai của quy trình, không chốt tại đây), nói rõ có thể thay đổi lại sau; nếu không hỏi ra được quy tắc cốt lõi, đưa ra hai cơ chế khác nhau để người dùng chọn.

## III. Quy cách

| Hạng mục | Giá trị khởi điểm | Ghi chú |
|---|---|---|
| Thời lượng mỗi tập | 60–120 giây | Thời lượng mỗi tập phim ngắn AI hiện tại cơ bản cố định ở mức 1–2 phút |
| Số tập | 60–100 tập | Mùa đầu tiên làm thử 12–20 tập để thăm dò, sau đó mới quyết định có làm trọn bộ không |
| Số đoạn (clip) | Thời lượng mỗi tập ÷ giới hạn tối đa mỗi lần tạo của model đã chọn, làm tròn lên | Số đoạn quyết định số lần xảy ra hiện tượng trôi lệch (drift) giữa các đoạn, không chỉ là vấn đề ngân sách |

## IV. Cấu trúc

Bản 90 giây mỗi tập:

| Phân đoạn | Thời lượng | Tỷ trọng | Nhiệm vụ cần hoàn thành của đoạn này |
|---|---|---|---|
| Quy tắc lộ diện | 0–3 giây | 0–3.3% | Một điểm bất thường: quy tắc phát huy tác dụng lần đầu, không giải thích thuật ngữ |
| Tình thế và cái giá | 3–15 giây | 3.3–16.7% | Tại sao nhân vật chính không thể sống theo cách bình thường; nếu không dùng quy tắc thì phải trả giá gì |
| Thắng ván nhỏ đầu tiên | 15–45 giây | 16.7–50% | Quy tắc một mặt trao cơ hội, một mặt gây rắc rối; nhân vật chính dùng nó để giành lấy một thứ |
| Quy tắc phản phệ | 45–70 giây | 50–77.8% | Cái giá giáng xuống: thắng ván này, đánh mất một thứ khác |
| Đối thủ phản đòn | 70–90 giây | 77.8–100% | Đối thủ phản chế hợp lý, để lại một câu hỏi bắt buộc phải trả lời |

Bản 60 giây: 0–2 / 2–10 / 10–30 / 30–47 / 47–60 giây; bản 120 giây: 0–4 / 4–20 / 20–60 / 60–93 / 93–120 giây.

Đường cong quy tắc: Tập 1–3 mới lạ (trao cơ hội) → Tập 4–10 kiểm chứng (có thể lặp lại) → Tập 11–20 ngộ nhận (tưởng là món hời) → Tập 21–40 trả giá (bắt đầu đòi nợ) → Sau tập 40 ranh giới (bị viết lại hoặc trả cái giá tối thượng). Khi cùng một quy tắc quay lại lần thứ hai, phải khiến khán giả hiểu lại ý nghĩa của lần đầu tiên.

Ba ràng buộc cứng: Mỗi tập ít nhất có một biến đổi mới của quy tắc (cách dùng mới, cái giá mới, ranh giới mới), được nhìn thấy qua hình ảnh chứ không giải thích khái niệm bằng phụ đề; mỗi cảnh (shot) dài 4–8 giây và bên trong cảnh có điểm khởi đầu và kết thúc hành động rõ ràng, không phải kiểu "ảnh tĩnh phập phồng"; đánh đấm và hiệu ứng đặc biệt bắt buộc phải có phản ứng vật lý.

## V. Danh sách tài nguyên

| Loại | Số lượng | Bắt buộc làm bảng (sheet) | Giải thích |
|---|---|---|---|
| Nhân vật chính | 1 | Có | Bảng 4 góc nhìn (four-view) + 2 ảnh cận cảnh vô cảm / mỉm cười |
| Đối thủ | 1 | Có | Đặt cạnh nhân vật chính để kiểm tra đường nét dáng (silhouette), phối màu, tỷ lệ hình khối |
| Nhân vật phụ thường trực | 2–3 | Có | Khán giả hoạt hình nhận diện nhân vật qua mảng màu, phối màu không được trùng lặp |
| Bản gốc bối cảnh (scene master) | 4–6 | Có | Một địa điểm một ảnh |
| Đạo cụ quy tắc | 2–4 | Có | Huy hiệu, vật chứa, giao diện, tín vật; quy tắc phải được nhìn thấy thông qua nó |
| Biến thể trang phục / vết thương | Theo từng tập | Không | Chỉnh sửa từ trạng thái trước đó, trạng thái mới đặt tên độc lập |

Toàn bộ hình ảnh do AI tạo ra; một khuôn mặt chỉ giữ duy nhất một nguồn định danh.

## VI. Gọi phương pháp luận

Tất cả các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách áp dụng cho danh mục này |
|---|---|---|
| S1 | [Phát triển cốt truyện & kịch bản](../../methods/storyDevelopment.md) phần I, II hoặc III (có ý tưởng đọc II, chuyển thể tiểu thuyết đọc III), IV, VIII, X, XI, XII; [Quy tắc cấu trúc / Kịch bản](../../methods/formatRules/script.md) | Viết quy tắc thành một câu có thể thực thi trước, sau đó sắp xếp đề cương tập theo 1-card / 2-card; tập đầu viết theo "bốn việc" ở phần X; mỗi tập chỉ thay đổi một điểm của quy tắc |
| S2–S3 | [Thiết kế tài nguyên](../../methods/assetDesign.md) phần I đến VII | Nhân vật lọc theo độ phân biệt của phối màu, bối cảnh lọc theo số lần tái sử dụng; hoàn thành kiểm thử 4 bảng (nhân vật chính, đối thủ, bối cảnh chính, đạo cụ quy tắc) trước |
| S4 | [Phân đoạn & lắp ghép](../../methods/segmentationAndAssembly.md) phần II đến X; [Thiết kế cảnh quay](../../methods/shotDesign.md); [Diễn xuất & hành động](../../methods/actingAndMovement.md) phần X, XI; [Ánh sáng & màu sắc](../../methods/lightingAndColor.md) phần IV; [Âm thanh](../../methods/sound.md) phần V | Một đoạn (clip) chứa 3–5 cảnh (shot); viết tách riêng cảnh thoại, cảnh đánh đấm, cảnh trống; cảnh đánh đấm phải mô tả 5 giai đoạn tiếp xúc và lực tác động (impact) |
| S5 | [Phân đoạn & lắp ghép](../../methods/segmentationAndAssembly.md) phần IX; [Tạo & chỉnh sửa lại](../../methods/generationAndRevision.md) | Làm trọn vẹn tập 1 trước rồi mới chạy hàng loạt; lỗi thì sửa Prompt trước |
| S6 | [Âm thanh](../../methods/sound.md) phần IX | Khi lồng tiếng ngoài, có file lồng tiếng trước khi tạo khẩu hình; đặt SFX tại điểm kích hoạt quy tắc |

Không áp dụng cho danh mục này: kịch bản dạng lời dẫn / nói trực tiếp trước ống kính (talk/voiceover script).

## VII. Quy trình sản xuất

| Giai đoạn | Việc cần làm trong danh mục này | Đầu ra |
|---|---|---|
| S0 | Chốt thời lượng mỗi tập, số tập và số đoạn (clip) | Bảng quy cách |
| S1 | Thẻ quy tắc → Đề cương 12 tập → Kịch bản tập đầu | Thẻ quy tắc + Đề cương tập + Kịch bản tập đầu |
| S2 | Kiểm kê nhân vật, bối cảnh, đạo cụ quy tắc | Bảng tài nguyên |
| S3 | Tạo và kiểm thử trước 4 bảng tham chiếu cốt lõi | Tài nguyên đã nghiệm thu |
| S4 | Lập Storyboard toàn tập trước (số giây từng cảnh, mỗi cảnh 4–8 giây), đối chiếu tổng thời lượng, sau đó gom vào từng đoạn để viết Prompt cho từng đoạn; cảnh thoại tách thành đoạn riêng, không ấn định số đoạn rồi chia đều; sau khi gom đoạn quay lại bảng tài nguyên, cập nhật mục "chờ chốt sau khi chia đoạn" của nhân vật từng tập theo số đoạn thực tế | Storyboard toàn tập + Prompt từng tập |
| S5 | Chạy thông suốt trọn vẹn tập 1 rồi mới sản xuất hàng loạt | Các đoạn video đã nghiệm thu |
| S6 | Lồng tiếng, SFX, phụ đề | Bản mix hoàn chỉnh |
| S7 | Nghiệm thu theo Mục VIII | Phim thành phẩm + danh sách tài nguyên, danh sách tập phim, Prompt và các đoạn video |

## VIII. Danh sách kiểm tra nghiệm thu

- [ ] Mỗi tập dài 60–120 giây; số đoạn khớp với Mục III; mỗi đoạn 3–5 cảnh, mỗi cảnh 4–8 giây
- [ ] Nhân vật chính vẫn nhận ra là cùng một người qua các hành động, cỡ cảnh, địa điểm khác nhau (có lưu biên bản kiểm thử)
- [ ] Mỗi tập có ít nhất một biến đổi mới của quy tắc, được nhìn thấy qua hình ảnh
- [ ] Đánh đấm và hiệu ứng có phản ứng vật lý, không làm nhòe bằng slow-motion
- [ ] Khẩu hình ở các cảnh thoại khớp với lời nói
- [ ] Liên tục xuyên suốt các tập: trang phục, vết thương, trạng thái đạo cụ, cái giá của quy tắc khớp ít nhất 3 hạng mục

## IX. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Ảnh tĩnh phập phồng nhẹ giả làm hoạt hình | Dùng cách làm motion comic để làm hoạt hình | Bên trong cảnh phải có điểm bắt đầu, kết thúc và kết quả của hành động, hoặc chuyển sang `motionComic.md` |
| Thiết lập thế giới phải dựa vào phụ đề | Quy tắc chưa biến thành sự kiện nhìn thấy được | Khiến quy tắc làm nhân vật không vào được, không giấu được, đứng nhầm phe, mất tài nguyên |
| Tập nào cũng lặp lại một mô-típ gây sướng cũ | Quy tắc không nâng cấp | Chuyển giai đoạn theo đường cong quy tắc |
| Nhét 12 cảnh quay vào 30 giây | Viết Prompt theo tư duy dựng phim hậu kỳ | Cắt giảm còn 3–5 cảnh, điểm cắt ghi theo số giây tuyệt đối |
| Âm thanh và hình ảnh lệch pha | Tạo hình ảnh trước rồi mới lồng tiếng | Chốt thời lượng lồng tiếng trước, rồi viết timeline hành động theo nhịp giọng nói |
| Kỳ vọng quá cao vào tỷ lệ bùng nổ | Nguồn cung lớn, tỷ lệ hit thấp | Làm thử 12–20 tập thăm dò trước, dùng dữ liệu để quyết định có sản xuất trọn bộ không |
| Cái giá của quy tắc chỉ nói mồm không diễn | Cái giá không có hình ảnh thể hiện | Để cái giá rơi vào một hành vi nhìn thấy được: cô ấy không gọi nổi tên người quen, nhận nhầm người |
| Cùng một nhân vật bị đổi màu tóc giữa hai tập | Tạo biến thể lại từ bản gốc (master) | Chỉnh sửa dựa trên trạng thái đã nghiệm thu của tập trước |
| Đánh đấm trông như đang chiếu chậm | Không mô tả điểm tiếp xúc và phản lực | Mô tả 5 giai đoạn tiếp xúc và lực tác động (impact), toàn bộ diễn ra theo thời gian thực, chỉ làm chậm ngay khoảnh khắc va chạm |

## X. Ví dụ

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Yêu cầu: "Muốn làm một bộ hoạt hình AI phong cách cổ trang Trung Quốc, nữ chính có năng lực đặc biệt, nhưng dùng là phải trả giá."
- Chốt thông số: Hoạt hình Trung Quốc, 90 giây, làm thử 12 tập thăm dò, audio gốc của model; giới hạn tối đa mỗi lần tạo tính theo 15 giây → một tập 6 đoạn.
- Thẻ quy tắc: Chạm vào một đồ vật sẽ nghe thấy câu nói cuối cùng của chủ nhân trước đó; cái giá là mỗi lần nghe sẽ quên đi một đoạn ký ức của chính mình; ranh giới để dành sau tập 40 mới hé lộ.

| Thời gian | Phân đoạn | Hình ảnh và âm thanh |
|---|---|---|
| 0–3 giây | Quy tắc lộ diện | Học trò tiệm cầm đồ Tiểu Hòa chạm vào một chiếc khóa đồng, bên tai vang lên giọng một người phụ nữ "Đừng mở cửa", ngón tay cô khựng cứng lại |
| 3–15 giây | Tình thế và cái giá | Ông chủ bắt cô trong ba ngày phải định giá xong lô đồ cổ không rõ lai lịch, nếu không tiệm cầm đồ phải gán cho tiền trang; không dùng năng lực thì không phân biệt được thật giả, dùng một lần là quên một đoạn — cô đã không còn nhớ khuôn mặt của mẹ mình nữa |
| 15–45 giây | Thắng ván nhỏ đầu tiên | Cô chạm ra một món đồ giả, vạch trần người của tiền trang trước mặt mọi người, giành lại khế đất tiệm cầm đồ |
| 45–70 giây | Quy tắc phản phệ | Cô quên mất ông chủ trông như thế nào, giao khế đất cho tên tay sai của tiền trang giả mạo ông chủ |
| 70–90 giây | Đối thủ phản đòn | Thiếu gia tiền trang cầm khế đất bước vào, trong tay cũng có một chiếc khóa đồng y hệt — liệu hắn có nghe thấy được không? |

Timeline hành động và vật lý của cảnh Quy tắc lộ diện (trích đoạn):

```text
[Timeline hành động] Cảnh 1 — (0.0–4.0 giây) Khóa góc máy và bố cục, cận cảnh bàn tay phải của Tiểu Hòa và chiếc khóa đồng. 0.5 giây đầu ngón tay cô chạm vào mặt khóa; 1.0 giây một giọng nữ ngoài khung hình nói khẽ: "Đừng mở cửa."; 1.6 giây ngón tay cô dừng lại, các đốt ngón tay trắng bệch; 2.8 giây cô từ từ rụt tay lại nửa tấc, chiếc khóa đồng vẫn nằm nguyên tại chỗ. 4.0 giây HARD CUT.
[Vật lý] Bề mặt khóa đồng có một lớp gỉ xanh mỏng, nơi đầu ngón tay ấn qua để lại một vệt sáng bóng; thân khóa nặng, khi cô rụt tay lại khóa không hề lay chuyển.
[Lời thoại] Giọng nữ ngoài khung hình (1.0–1.6 giây): "Đừng mở cửa." Trong khung hình không có ai nói, môi Tiểu Hòa khép chặt.
```

Lỗi dễ mắc nhất: Dùng phụ đề để giải thích những thuật ngữ như "Đọc vật thuật". Hãy để khán giả nhìn thấy cô chạm vào khóa, nghe thấy âm thanh, tay khựng lại — điều đó rõ ràng hơn bất kỳ dòng phụ đề nào.
