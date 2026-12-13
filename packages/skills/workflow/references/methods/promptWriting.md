# Cách viết Prompt

Quy tắc cấp độ câu áp dụng cho mọi Prompt tạo sinh ở S4 (video, ảnh Asset). Cách sắp xếp các khối và cách viết nhãn tuân theo quy tắc định dạng của model đang dùng, không nằm trong tài liệu này.

## 1. Hai loại "nguyên liệu": động từ thực thi được và dữ kiện đo lường được

Trong câu chỉ đưa vào hai loại nguyên liệu này. Tính từ và mệnh đề lồng ghép sẽ bị model làm trung bình hóa.

- **Động từ** dùng những từ nhìn thấy được: đứng, hướng về phía, nhìn, nắm, đi, giơ lên, chạm vào, nghiêng người, thở, nhỏ giọt, ngã xuống, trượt, ấn, xoay, mở ra, đóng lại, bước vào, tựa vào.
- **Vị trí và số lượng** dùng đơn vị kiểm chứng được: trong vòng 1 mét, một phần ba bên trái khung hình, tiền cảnh / trung cảnh / hậu cảnh, ngang tầm hông, ngang tầm mắt, 0:03, một bước chân, hai người, ba người nhìn thấy được.
- **Mỗi câu một hành động**; một câu nhồi ba hành động thì kết quả mỗi thứ làm dở một nửa.
- **Diễn biến tâm lý quy đổi thành hành vi nhìn thấy được**: viết "cô ấy không nhìn anh ta, hàm nghiến chặt", không viết "cô ấy rất tức giận".
- **Cùng một thông tin chỉ xuất hiện một lần**; hai dữ kiện triệt tiêu lẫn nhau (nhân vật vừa quay lưng về phía cửa vừa hướng mặt về phía cửa) sẽ khiến model chỉ chọn một trong hai.
- Không thêm các từ "chất điện ảnh, giàu cảm giác không khí, cảm giác cao cấp, chất phim bom tấn" — chỉ khiến khung hình mờ nhòe hơn. Muốn có chất lượng hình ảnh thì viết cụ thể ánh sáng, chất liệu, hạt nhiễu.

**Câu mỏng bổ sung theo 5 hạng mục**: danh từ cụ thể, đo lường được, vi sự kiện (micro-event), phản ứng chất liệu, trình tự thời gian của âm thanh và ánh sáng; mỗi khối phải đạt ít nhất ba hạng mục. Chỉ thêm từ bổ nghĩa chỉ làm câu dài ra mà thông tin không đổi.

## 2. Hằng số: chốt một lần, dán nguyên từng chữ

Hằng số = đoạn văn bản bắt buộc giống nhau từng chữ một trong từ hai Prompt trở lên: mô tả phong cách vẽ, mô tả ngoại hình, bản đồ không gian, quy ước ánh sáng, âm sắc, các câu khóa thường dùng. Về cách viết:

- **Trong cùng một Prompt, mỗi hằng số chỉ xuất hiện một lần**; khi tái sử dụng xuyên cảnh quay hoặc xuyên Prompt, bản sao phải giống hệt bản gốc từng chữ một.
- Không viết biến thể đồng nghĩa: dùng lẫn lộn "hoàn toàn khớp với tham chiếu", "tái hiện độ chính xác cao", "nhất quán với tham chiếu" sẽ khiến model lấy mẫu lại theo cách diễn đạt mới mỗi lần, sang cảnh thứ hai là đổi mặt.
- Mô tả phong cách vẽ chỉ đưa vào Prompt ảnh Asset, sao chép nguyên văn từ `AGENTS.md`, không viết lại, không gõ theo trí nhớ; Prompt video không dán mô tả phong cách vẽ, phong cách sẽ được mang vào từ ảnh tham chiếu đã cố định, chỉ dán khi Prompt đó hoàn toàn không có ảnh tham chiếu.
- Hằng số là chức năng, không phải câu thần chú: để khóa danh tính có thể dùng câu khóa cố định, hoặc dựa vào câu phân định vai trò cho từng ảnh tham chiếu ("chỉ cung cấp khuôn mặt này, không cung cấp góc máy"). Cách nào cũng được, nhưng chức năng không được bỏ trống.

## 3. Cô lập ngữ cảnh: mỗi Prompt là một hồ sơ niêm phong

Model không có ngữ cảnh trước đó. Chỉ cần trong Prompt xuất hiện một từ trỏ về đoạn trước, model sẽ kéo luôn người, vật, địa điểm của cảnh đó vào.

- Phần nội dung chính không xuất hiện: **trước đó, một lần nữa, giống vừa nãy, tiếp tục, nối tiếp cảnh trước, như trên, như đã nêu trước đó**. Muốn nối tiếp thì viết lại đầy đủ trạng thái cần thiết.
- Ảnh tham chiếu chỉ gắn những đối tượng có xuất hiện trong cảnh này; mọi tham chiếu được trích dẫn đều phải xuất hiện trong cảnh này; cùng một tham chiếu chỉ xuất hiện một lần trong danh sách (trùng lặp sẽ khiến quá trình tạo sinh bị từ chối khởi chạy ngay lập tức).
- Số cảnh, số tập, tiêu đề kịch bản, ghi chú chỉnh sửa giữ lại trong tài liệu làm việc, không đưa vào nội dung chính; nếu để ghi chú lẫn vào nội dung chính, model sẽ vẽ cả ý kiến biên tập ra màn hình.
- Mỗi Prompt đều viết đầy đủ trạng thái mở đầu: ở giây thứ 0 tất cả mọi người đang ở đâu, quay mặt về hướng nào, trên tay cầm gì.

## 4. Viết trạng thái khẳng định

**Nội dung mô tả chính không viết câu chủ đạo dạng phủ định.** Câu phủ định không cho model biết phải làm gì, mà khái niệm bị nhắc tên còn bị truy xuất ngược vào — "không nhạc nền" sẽ đi tìm nhạc nền, "không có cảm giác CG" sẽ nhét CG vào. Hãy viết "cần nhìn thấy gì":

| Không viết | Đổi thành |
|---|---|
| Không nhạc nền | Chỉ có âm thanh nội tại trong khung hình: tiếng gió, hơi thở, đế giày giẫm lên đá dăm. |
| Không ánh sáng bẹt | Một nguồn sáng gắt duy nhất chiếu xiên từ bên trái; rìa bóng đổ sắc nét, vùng tối không bù sáng. |
| Máy quay không di chuyển | Góc máy đứng yên tại chỗ, khung hình chỉ mang độ rung nhẹ tự nhiên khi cầm tay. |
| Không phụ đề | Hình ảnh lấp đầy khung hình, chỉ có nội dung hình ảnh thuần túy. |
| Không slow motion | Tốc độ thời gian thực, động tác nhanh bao nhiêu diễn ra đúng bấy nhiêu. |
| Không thừa ngón tay | Trong khung hình chỉ có hai bàn tay, đều thuộc về cùng một người, vươn ra từ cùng một ống tay áo. |
| Không zoom | Thu hẹp cỡ cảnh chỉ bằng cách di chuyển vị trí máy quay tiến lại gần về mặt vật lý. |
| Không cảm giác CG | Chất liệu quay thật: bề mặt vật liệu thật, độ hao mòn thật. |
| Không lóe sáng | Mỗi nguồn sáng đều nhỏ gọn và thu trọn trong phạm vi của riêng nó. |
| Không cắt ghép | Một cú máy liên tục, tốc độ thời gian thực. |
| Không nước mắt | Bề mặt mắt khô ráo, lòng trắng mắt mờ lì. |
| Không đồ vật hiện đại | Mọi đồ vật đều thuộc thời kỳ trước giữa thập niên 90: đồ gỗ mộc, đồng thau, lớp sơn cũ. |

Các mục đếm được dùng tuyên bố khẳng định để chốt cứng số lượng: "trong khung hình chỉ có đúng hai người", "chỉ có đúng một cánh cửa".

## 5. Phủ định: ba hình thái, chia theo luồng

Trước tiên viết lại thành câu khẳng định; cái gì không đổi được mới đưa vào phần phủ định. Ba hình thái dưới đây, **trong cùng một phim chỉ dùng đúng một loại**:

| Hình thái | Khi nào dùng | Cách viết |
|---|---|---|
| Không có khối riêng (mặc định) | Đại đa số các cảnh quay | Toàn bộ viết thành câu khẳng định và tuyên bố số lượng |
| Khóa cục bộ | Đã có câu khẳng định, chỉ vá thêm một lỗi đã biết trước | Câu phủ định viết ngay sau câu khẳng định tương ứng, ví dụ: "Góc máy cố định. Không lia (PAN), không đẩy máy (DOLLY), không ZOOM." |
| Khối phủ định đặt tên riêng | Cùng một lỗi lặp lại từ 3 cảnh trở lên, hoặc rủi ro có thể liệt kê rạch ròi (số lượng, bộ phận, nguồn sáng, chữ viết) | Tách thành một khối riêng, đặt ở cuối toàn bài, các cụm từ ngăn cách bằng "·", chỉ liệt kê những vấn đề thực tế từng xảy ra trong phim này |

- **Điều kiện cần để mở khối riêng là "cùng một lỗi lặp lại từ ba cảnh trở lên"**. Vấn đề chỉ xuất hiện ở một cảnh thì sửa lại bằng câu khẳng định; vừa vào đã dán hàng chục điều cấm dùng chung sẽ khiến model chỉ chú ý đến màn hình cuối cùng.
- **Chia theo luồng**: nội dung chính của Prompt video hạn chế tối đa viết phủ định; ảnh Asset và chỉnh sửa ảnh có thể chỉ đích danh để cấm ("không đổi khuôn mặt, không cà mịn da"). Trong cùng một dự án áp dụng hai chính sách khác nhau là chuyện bình thường.
- Các lỗi ánh sáng cố hữu (ánh sáng bẹt, ánh sáng bù làm đẹp, đèn chính studio, điểm sáng bóng kiểu nhựa) chỉ đưa vào vị trí ràng buộc, không đưa vào phần mô tả ánh sáng chính.
- Khi model không có tham số phủ định độc lập (như MiniMax H3), viết phần phủ định thành câu văn xuôi đặt ở cuối mô tả.

## 6. Từ ngữ dễ kích hoạt nhầm

Những từ này có thiên hướng mặc định riêng trong model, hãy thay thế trước khi viết:

| Không viết | Model sẽ làm gì | Đổi thành |
|---|---|---|
| Dịu, mềm mại, nhẹ nhàng (ở bất kỳ khối nào, kể cả âm thanh) | Ánh sáng dịu, lấy nét mềm, bóng đổ mờ | Thấp, nhẹ, nhỏ, khẽ |
| Phát sáng, quầng sáng, tia sao, kéo tia sáng | Tự thêm hiệu ứng phát quang và lóe sáng | Ánh sáng viền, điểm sáng gắt, cạnh sắc nét |
| Luồng sáng, tia nắng xuyên mây, hiệu ứng Tyndall | Tạo cột ánh sáng khối | Ánh sáng cạnh gắt chiếu xuyên qua hạt bụi bay |
| Nước mắt, ánh lệ, khóe mắt ướt | Cả khuôn mặt đầm đìa nước mắt hoặc đôi mắt long lanh quá mức | Bề mặt mắt khô ráo, lòng trắng mắt mờ lì (nếu thật sự cần khóc, viết rõ vị trí và số lượng giọt nước mắt) |
| Ngắm bắn, tâm ngắm, đường ngắm (cùng câu với đôi mắt) | Mọc ra ống kính quang học ngay trên mắt | Hướng thẳng dọc theo mép trên nòng súng |
| Rung lắc dữ dội, nghiêng góc lớn, nhìn chằm chằm không chớp | Rung lắc mất kiểm soát hoặc diễn xuất cường điệu | Đưa con số cụ thể: "Khung hình nghiêng cố định 6°, giữ nguyên tới khung hình cuối cùng" |
| Minh họa, anime, game CG, 3D, vẽ sơn dầu dày (trong phim tả thực) | Đẩy hình ảnh sang chất liệu tranh minh họa | Ảnh chụp thực tế, chất liệu thật, độ hao mòn thật |
| Studio chụp ảnh, softbox, ánh sáng viền tạo khối (trong phim tả thực) | Vẽ luôn thiết bị studio và đèn viền vào khung hình | Nền xám trung tính, ánh sáng định hướng dịu |
| Fade in/out, hòa tan, mờ dần, hiệu ứng chuyển cảnh | Tự chèn hiệu ứng chuyển cảnh | Cắt thẳng (HARD CUT) |
| Tên màu sắc (trong phim đen trắng) | Bị nhuộm màu | Đen trung tính, vùng sáng gắt cháy trắng |
| Một câu tiếng Trung xen cả một câu dài tiếng Anh | Rối loạn ngôn ngữ | Chỉ giữ lại cú pháp tiếng Anh cố định mà model yêu cầu, phần còn lại dùng đơn ngữ |

## 7. Độ dài

Độ dài xét theo việc đã đủ các hạng mục thông tin hay chưa, không xét theo việc đã đủ số chữ hay chưa:

- Prompt ảnh ngắn: một Asset một mục tiêu, tiếng Trung khoảng 150–300 ký tự. Viết càng dài càng làm loãng chỉ dẫn.
- Prompt video dài: không gian, ánh sáng, diễn xuất, âm thanh đều phải viết vào. Với bản tiếng Trung, một Prompt nhiều cảnh dài 30 giây thường nằm ở mức 3000–5000 ký tự; một Prompt đơn cảnh thường ở mức 2000–3000 ký tự. Nếu ít hơn rõ rệt so với mức này, thường là do một khối nào đó đã bị viết rút gọn thành một dòng.
- Về mặt phương pháp thì không đặt giới hạn trên, nhưng khi nền tảng có giới hạn số ký tự Prompt thì lấy theo nền tảng và phải kiểm tra trước khi khởi công; nếu vượt quá thì xóa bớt chi tiết tùy chọn trước, không xóa trạng thái mở đầu, hành động và ánh sáng. Không độn chữ: viết tiếng Trung theo đúng số lượng từ của Prompt tiếng Anh chỉ làm nhồi thêm tính từ, còn các hạng mục thông tin vẫn bị thiếu.
- Với những model có giới hạn cứng về số ký tự (như MiniMax H3), lấy theo giới hạn ký tự của model đó.
- Trục thời gian hành động mỗi cảnh quay viết thành một đoạn liền mạch (tiếng Trung thường 200–400 ký tự): đầu đoạn khóa góc máy và bố cục, trong đoạn có 2–5 vi sự kiện (micro-event) nhìn thấy được, điểm cắt tách riêng một dòng. Đừng tách từng câu theo từng lát cắt thời gian, sẽ biến thành bản liệt kê vụn vặt kiểu "hành động khớp, góc máy trôi, ánh sáng đứng yên".

Câu chốt chất lượng chỉ giữ đúng một dòng, và không thay thế cho phần mô tả máy quay, ánh sáng và vật lý: "Khung hình sắc nét rõ ràng, màu sắc tự nhiên, hình ảnh ổn định."

## 8. Rà soát một lượt trước khi bàn giao

- [ ] Phần mô tả phong cách vẽ trong Prompt ảnh Asset được sao chép nguyên văn từ `AGENTS.md`; Prompt video không dán phong cách vẽ (trừ trường hợp hoàn toàn không có ảnh tham chiếu)
- [ ] Mỗi hằng số chỉ xuất hiện một lần, giống hệt bản gốc từng chữ một
- [ ] Không có từ nối ngữ cảnh (trước đó, một lần nữa, nối tiếp cảnh trước, như trên)
- [ ] Phần mô tả chính không có câu chủ đạo dạng phủ định; phần phủ định chỉ dùng đúng một hình thái
- [ ] Không có từ dễ kích hoạt nhầm ở Mục 6
- [ ] Mỗi ảnh tham chiếu đều xuất hiện trong cảnh này, và chỉ xuất hiện một lần
- [ ] Điểm cắt ghi số giây tuyệt đối, không dùng "sau đó, tiếp theo"
- [ ] Con số, vị trí, khoảng cách đều có thể kiểm chứng được trong bản thành phẩm
