# Âm thanh

Âm thanh viết vào prompt video ở S4, cùng phần lồng tiếng, hiệu ứng âm thanh (SFX), nhạc nền (BGM) và phụ đề ở S6. Cách "nói lời thoại thế nào" về mặt diễn xuất không nằm trong tài liệu này.

## 1. Tạo âm thanh mặc định được bật

Tùy chọn sản xuất trong `AGENTS.md` của dự án mặc định bật âm thanh đồng bộ (cùng lượt) cho video. Bật không có nghĩa là không cần viết: trong prompt vẫn viết tiếng nền, các sự kiện âm thanh có mốc giây và "không có nhạc nền (BGM)", không vì mặc định bật mà lược bỏ khối âm thanh.

Chỉ tắt tạm thời ở cảnh hát, và đó là biện pháp xử lý khi lỗi chứ không phải mặc định: model hát không tốt, không khớp khẩu hình hoặc từ chối diễn. Thu âm sẵn track bài hát trước → tắt tạo âm thanh ở cảnh này → viết khẩu hình theo track bài hát → hậu kỳ ghép track bài hát lên.

Trước khi tắt phải nói rõ tắt ở những cảnh nào, tại sao, và sau khi tắt thì đoạn đó lấy âm thanh từ đâu.

## 2. Bốn tầng: tiếng nền, sự kiện, xa gần, kết thúc

Một đoạn âm thanh phải viết sao cho có thể tích chọn từng mục:

- **Tiếng nền là danh sách nguồn âm**: tiếng dòng điện đèn huỳnh quang, tần số thấp trong phòng, tiếng mưa trên mái nhà. Viết ra được nguồn âm thì model mới lấp đầy được không gian; viết hai chữ "yên tĩnh" sẽ chỉ nhận được một lớp trống rỗng.
- **Ít nhất ba sự kiện âm thanh có mốc giây**, mỗi sự kiện gắn vào một thời điểm cụ thể, mỗi mục một sự kiện nghe được, phân cách bằng dấu chấm phẩy, thứ tự chính là trình tự thời gian.
- **Ba lớp xa gần**: tiếng bước chân ngoài hành lang ở xa, tiếng ghế khẽ kêu ở trung cảnh, hơi thở sát bên người. Chỉ viết một lớp thì âm thanh sẽ dính bệt ngay trước mặt.
- **Toàn phim chỉ có một lần "tiếng lớn nhất"**, rơi đúng vào giây có hành động đó.
- **Phần kết viết âm thanh rút đi thế nào**: "Mọi âm thanh rút xuống chỉ còn tiếng mưa và hơi thở".

## 3. Âm và hình dùng chung một đồng hồ

Số giây của âm thanh và trục thời gian hành động cùng một nguồn: tiếng nhỏ giọt viết ở giây 15.7 thì hình ảnh cũng rơi nước ở giây 15.7. Hai bên không khớp nhau thì thứ khán giả nghe và thứ khán giả thấy không phải cùng một việc.

Mỗi khoảng lặng đều phải gán vào một trong ba chức năng: **đánh giá, quyết định, từ chối trả lời** ("Khoảng lặng này là một lần đánh giá: anh ta nuốt câu trả lời lại, rồi mới mở miệng"). Khoảng lặng không gán được chức năng thì cắt bỏ thẳng, nếu không trông sẽ như bị rớt khung hình.

## 4. Danh tính âm thanh: một khối âm sắc, giữ nguyên từng cảnh

Mỗi nhân vật có lời thoại **có duy nhất một khối âm sắc**, dài một hai câu, giống hệt nhau từng chữ ở mỗi cảnh. Không được đổi cao độ, giọng địa phương hay tốc độ nói qua từng cảnh — cùng một nhân vật mà đổi giọng qua ba phân cảnh, khán giả nghe ra ngay là đổi người. Đủ bốn yếu tố:

```text
[Tuổi] tuổi, [xuất thân / giọng địa phương]. [Cao độ và âm sắc]; [tốc độ nói và cách nói]; [đặc điểm cảm xúc, và thay đổi thế nào khi chịu áp lực].
```

> Giọng nam địa phương ngoài ba mươi tuổi. Giọng hơi trầm, hơi khàn; nói chậm, cuối câu thường thu lại không nói hết; bình thường nén cảm xúc, bị dồn vào đường cùng lại nói càng nhẹ, càng chậm.

Phân công: đoạn diễn xuất viết "cách nói được thể hiện thế nào trong cảnh diễn" (thay đổi nhịp điệu, thì thầm, nói nửa chừng thì dừng); khối âm sắc khóa "bản thân giọng nói", hai bên không đánh nhau. Thêm "nói một cách giận dữ" vào lời thoại sẽ xung đột với khối âm sắc — cảm xúc viết vào đoạn diễn xuất, không sửa khối âm sắc. Nhân vật xuất hiện nhưng không nói thì không viết khối âm sắc.

## 5. Kỷ luật đối thoại

Khối lời thoại viết bốn sự thật: **ai nói, khung thời gian nào, ai ngậm miệng, mix âm nhường đường thế nào**.

- Người nói và khung thời gian: "A (0.5–2.0 giây, nửa trái khung hình)".
- **Chỉ đọc đúng câu trong dấu ngoặc kép**: từng chữ theo đúng kịch bản; ngoài lời thoại chỉ có hơi thở và âm thanh không gian. Không viết rõ thì model sẽ tự thêm những từ như "này", "chờ đã" không có trong kịch bản.
- **Người không nói thì môi đứng yên**, chỉ có hơi thở và chớp mắt, khép môi giữa các câu thoại.
- Cảnh vừa bắt đầu đã nói thì vào câu trong vòng 0.3 giây sau khi hành động bắt đầu (không tính phần dư dựng phim 0.5 giây ở đầu và cuối mỗi đoạn, nên câu thoại đầu tiên của một đoạn rơi sớm nhất vào 0.5–0.8 giây); cảnh cần dư âm thì chừa trước và sau lời thoại mỗi bên trên 1 giây. Hai giây đầu toàn là hành động thì lời thoại sẽ bị dồn ra đoạn sau và bị cắt cụt.
- **Một cảnh một câu**, một người nói một điểm cắt, câu trả lời đẩy sang cảnh tiếp theo. Nói chen ngang có thể được, nhưng từ khóa phải giữ sạch sẽ.
- Phần mix âm viết một câu thực thi được: "Âm thanh môi trường nhường đường bên dưới lời thoại; giọng người gần, sạch", rồi chọn một trong ba trường âm: truyền qua cánh cửa / sát mic hầu như không có cảm giác phòng / có độ vang ngắn của không gian lớn.
- Lời thoại giữ nguyên ngôn ngữ gốc và nguyên văn, không dịch, không hiển thị thành phụ đề, khớp khẩu hình.
- Cần mang lời thoại của cảnh trước sang để nối mạch thì chỉ dùng làm ngữ cảnh âm thanh, không gọi đích danh tên người tên vật — gọi ra là sẽ bị vẽ vào hình.

## 6. Nhạc nền (BGM)

- **Trong prompt cảnh quay mặc định không viết nhạc nền (BGM)**, chỉ viết âm thanh hiện trường và giọng người trong khung hình; nhạc nền (BGM) sẽ được trải đồng bộ ở S6, viết "Âm nhạc thêm ở hậu kỳ".
- Khi có nguồn phát âm thanh trong khung hình (đài radio, nhạc công đường phố), tách riêng "âm thanh có nguồn phát" và "nhạc nền (BGM)": âm thanh có nguồn phát đưa vào sự kiện âm thanh, nhạc nền (BGM) vẫn không viết.
- Khi nhạc nền (BGM) tính là phần tự sự của cảnh này (bắt nhịp, MV, bản có lời bài hát), đưa vào tầng dự án để chốt bản nhạc và điểm nhịp, trong cảnh quay chỉ viết sự đối vị giữa hành động và nhịp điệu, không để model tự phối nhạc.
- Nguồn nhạc, âm sắc TTS được định trong tùy chọn sản xuất của `AGENTS.md` dự án, chưa định thì phải hỏi.

## 7. Ký hiệu nguồn âm trong kịch bản chuyển thành âm thanh thế nào

| Ký hiệu kịch bản | Viết thế nào trong prompt |
|---|---|
| Lời thoại nhân vật | Khối lời thoại: người nói, khung thời gian, nguyên văn; người khác môi đứng yên |
| `画外音` (giọng ngoài hình / OS) | Khai báo người nói không có trong khung hình; nhân vật nhìn thấy trong khung hình khép môi |
| `旁白` (lời dẫn / VO) / `心声` (tiếng lòng) | Mặc định không đưa vào tạo video, lồng ở hậu kỳ S6; nhân vật trong khung hình khép môi |
| `书声` (giọng đọc văn bản/thư) | Hình ảnh quay tài liệu hoặc thư từ, âm thanh lồng ở hậu kỳ; không để model tự đọc |
| `系统音` (âm thanh hệ thống) | Viết vào trục thời gian như một sự kiện âm thanh ("3.2 giây tiếng chuông thông báo phát thanh vang lên") |
| `画面字` (chữ trên màn hình) | Đưa vào mô tả hình ảnh, trong dấu ngoặc kép giữ nguyên văn |

## 8. Cách viết dùng được ngay

**Khối âm thanh** (trải từng dòng theo chất liệu, mốc thời gian viết theo thực tế của cảnh này):

```text
Tiếng nền: tiếng mưa trên mái nhà, tần số thấp của kết cấu nhà gỗ, dòng điện đèn huỳnh quang, tiếng chó sủa từ xa hai tiếng rồi dừng.
0.8 giây gió thổi giấy dán cửa sổ kêu sột soạt một tiếng; 3.2 giây có xe cán qua đá ướt ở đằng xa; 7.6 giây dòng nước mái hiên đứt đoạn;
12.0 giây áo khoác ướt cọ vào lưng ghế; 15.7 giây một giọt nước rơi trúng giữa vũng nước trên mặt bàn;
21.4 giây tiếng lớn nhất toàn phim: cánh cửa bị tông bật mở.
Xa gần: tiếng mưa và tiếng người trên phố ở xa, tiếng vải áo và gỗ ghế ở trung cảnh, hơi thở sát bên người.
Kết thúc: mọi âm thanh rút xuống chỉ còn tiếng mưa và hơi thở. Chỉ có âm thanh hiện trường và giọng người trong khung hình, âm nhạc thêm ở hậu kỳ.
```

**Hằng số kết thúc** (chọn một câu theo cảnh này, dán nguyên văn từng chữ):

- Không đối thoại, không âm nhạc, chỉ có âm thanh môi trường hiện trường.
- Ngoài những lời thoại đã viết sẵn, toàn bộ là âm thanh đồng bộ hiện trường, âm nhạc thêm ở hậu kỳ.
- Ngoài lời thoại không có giọng người.

## 9. S6: Lồng tiếng, hiệu ứng âm thanh (SFX), phụ đề

- **Lồng tiếng đi trước khẩu hình**: khi dùng lồng tiếng ngoài hoặc TTS, chốt thời lượng lồng tiếng trước, rồi mới viết trục thời gian hành động theo nhịp giọng nói; khẩu hình không khớp thì chỉ chạy lại riêng đoạn này, không làm lại cả chuỗi.
- Khi dùng âm thanh gốc, S6 chỉ bù những gì chưa có trong lúc tạo: `旁白` (lời dẫn), `心声` (tiếng lòng), `书声` (giọng đọc văn bản/thư), nhạc nền (BGM), hiệu ứng âm thanh (SFX) tăng cường.
- Hiệu ứng âm thanh (SFX) đặt vào điểm va chạm và điểm kích hoạt quy tắc; độ lớn âm thanh toàn phim thống nhất, lời thoại luôn đè lên trên nhạc nền và âm thanh môi trường. Phim ngắn tả thực lấy âm thanh đồng bộ hiện trường và màn đối đáp lời thoại làm chủ đạo, SFX và nhạc nền tiết chế đặt ở cú lật, đỉnh cao xung đột hoặc điểm cắt cuối tập; phim truyện tranh (motion comic) dựa nhiều hơn vào sức căng lồng tiếng, nhạc nền cắt vào ở điểm chuyển cảm xúc và SFX phản ứng hành động tần suất cao (tim ngừng đập, vũ khí rút khỏi vỏ, trọng âm dừng hình) để nâng đỡ cú sốc thị giác; khi mix `心声` và `旁白` có thể kéo giãn một chút độ gần mic hoặc cảm giác không gian để vừa nghe đã phân biệt được lời nói mở miệng trong hình và độc thoại nội tâm.
- Phụ đề tránh vùng cạnh dưới và cạnh phải của khung hình, không che mặt; phụ đề phim cốt truyện chỉ đặt lời thoại, không đặt giải thích thiết lập.

## 10. Lỗi thường gặp

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Trôi âm sắc qua các cảnh | Khối âm sắc bị viết lại bằng từ đồng nghĩa | Đóng băng nguyên văn từng chữ khối âm sắc, đổi một từ cũng tính là lỗi |
| Âm thanh môi trường giữa các cảnh không khớp | Mỗi cảnh tự viết một bộ không khí riêng | Một đoạn không khí dùng chung, đặt đè trên tiếng nền liên tục |
| Cả phim chỉ có một lớp tiếng nền, chỗ cần vang lên lại im phăng phắc | Chưa viết đủ bốn tầng | Bổ sung sự kiện âm thanh và ba lớp xa gần |
| Người không nên nói miệng lại mấp máy | Không viết người khác môi đứng yên | Mỗi khối lời thoại phải viết rõ ai ngậm miệng |
| Dư ra một câu không ai viết | Để model tự do ứng biến | "Chỉ đọc đúng câu trong dấu ngoặc kép" |
| Lời thoại bị cắt cụt | Phần đầu chất đống hành động | Vào câu trong vòng 0.3 giây, hoặc tách cảnh |
| Muốn tiếng đài radio nhưng lại ra nhạc nền | Chưa tách riêng âm thanh có nguồn phát và nhạc nền | Âm thanh có nguồn phát viết vào sự kiện âm thanh, nhạc nền viết "thêm ở hậu kỳ" |
| Miệng hát không khớp, từ chối diễn cảnh hát | Model không biết hát | Thu track trước, tắt tạo âm thanh, khóa khẩu hình, hậu kỳ ghép track |
