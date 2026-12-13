# Khung cốt truyện và đề cương từng tập

Giai đoạn này xác định tuyến truyện, vòng cung nhân vật (character arc) và phương án phân tập; phiên bản cũ gộp chung chúng vào trong khung cốt truyện.

## Đầu vào

- Cấu hình dự án đã xác nhận: tổng số tập, thời lượng mỗi tập, phạm vi nguồn, tỷ lệ khung hình, phong cách và các giới hạn chuyển thể.
- Chỉ mục nguyên tác và bảng sự kiện chương đã xác nhận, cùng với khung cốt truyện và bản ghi xác nhận hiện có trên canvas kịch bản.
- Nhân vật trọng tâm, tình tiết giữ lại, định hướng kết cục và sắp xếp phát hành áp dụng theo yêu cầu rõ ràng của người dùng.

## Bắt buộc đọc trước khi thực hiện

- Bắt buộc đọc các mục mật độ, hạt nhân câu chuyện, nhân vật, chênh lệch thông tin & cú lật (twist), mẫu thành quả và thẩm định trong [Phương pháp biên kịch](knowledge/scriptCraft.md); nếu áp dụng nhịp độ phim ngắn thương mại thì đọc thêm phần tham khảo định lượng của tài liệu đó.
- Bắt buộc đọc quy tắc chung và thể loại chính đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md); nếu thực sự có kết hợp thể loại thì đọc thêm thể loại phụ. Tổ chức khung cốt truyện theo nhịp (beat) tương ứng, không áp đặt tuyến đơn, số lượng cú lật hay nhịp nhanh cho mọi đề tài.

## Phương pháp thực hiện

1. Đọc lại (read-back) các node thực tế theo [Thao tác Canvas](canvasOperations.md); nếu đã có khung cốt truyện thì cần hiểu rõ trước rồi mới chỉnh sửa cục bộ.
2. Xác định hạt nhân câu chuyện bằng một câu: mục tiêu của nhân vật chính, trở ngại cốt lõi và mâu thuẫn hấp dẫn nhất của câu chuyện.
3. Viết vòng cung nhân vật (character arc) của nhân vật chính từ trạng thái ban đầu, qua biến cố then chốt, đến sự thay đổi cuối cùng; đối với các nhân vật cốt lõi cần viết rõ thân phận, đặc trưng, hoàn cảnh, hành động và định hướng kết cục.
4. Tổ chức cấu trúc ba hồi gồm thiết lập, phát triển, cao trào và thu kết, nêu rõ chức năng từng hồi, phạm vi nguồn bao phủ, số tập tương ứng và bước ngoặt cuối hồi.
5. Sắp xếp từng tập theo đúng tổng số tập đã xác nhận; mỗi tập nêu rõ sự kế thừa nhân quả, biến đổi xung đột/mối quan hệ/cảm xúc, thông tin mới và điểm kết thúc. Tập thông thường tạo kỳ vọng cho tập tiếp theo; tập cuối hiện thực hóa kết cục đã xác nhận, chỉ giữ lại tình tiết bỏ ngỏ cho phần tiếp theo khi người dùng yêu cầu kết mở hoặc làm mùa tiếp.
6. Giải thích căn cứ cho từng điểm giữ lại, nén gọn, gộp chung hoặc lược bỏ, tránh chỉ chia đều các chương vào số tập.
7. Đăng ký thông tin gieo mầm (foreshadowing) và vị trí giải đáp cho các cú lật then chốt; khi hé lộ phải có căn cứ đặt trước, không được sửa đổi thiết lập nhân vật khi chưa được phép.
8. Khi dự án thực sự có yêu cầu điểm ngắt trả phí (paywall) hoặc phát hành thì thiết kế theo cấu hình đã xác nhận; nếu không yêu cầu thì không gượng ép nhịp độ tiếp thị.

## Ghi vào canvas kịch bản

Vị trí mặc định là `画布/剧本.json` trong không gian làm việc; toàn bộ khung cốt truyện và đề cương tất cả các tập đều nằm trên canvas tổng này.

- Node “Khung cốt truyện”: hạt nhân câu chuyện, khát vọng và trở ngại, các sự kiện then chốt của vòng cung nhân vật, tiểu sử tóm tắt 5 yếu tố, giới hạn năng lực/cái giá phải trả, cách nói chuyện, thiết kế màn xuất hiện và cấu trúc ba hồi.
- Node “Đề cương từng tập” hoặc các node phân nhóm theo tập: xử lý nguồn, mục tiêu/trở ngại/lựa chọn/kết quả, biến đổi cảm xúc, thông tin mới và độ chênh thông tin giữa khán giả với nhân vật, kỳ vọng cuối tập.
- Node “Bản ghi quyết định chuyển thể”: căn cứ lược bỏ tổng thể, nguồn phục bút cùng vị trí gieo mầm/hé lộ, điểm ngắt phát hành áp dụng.
- Node “Quyết định phương pháp tự sự”: thể loại chính/phụ, nhịp đoạn (beat) được chọn, sự thay đổi quan hệ hoặc quyền lực, hành động diễn xuất cụ thể, ý đồ âm thanh cùng mẫu đã loại bỏ và lý do; không được chỉ ghi nhãn thể loại.
- Cập nhật các node hiện có tương ứng, đồng thời giữ nguyên định vị node thực tế theo [Thao tác Canvas](canvasOperations.md).

Đề cương từng tập tối thiểu phải bao gồm:

| Số tập | Tiêu đề tập | Phạm vi nguồn | Chức năng kịch tính | Trọng tâm phân cảnh | Xử lý nguồn & lý do | Điểm kết thúc & kỳ vọng/thu kết |
|---|---|---|---|---|---|---|
| Một số nguyên | Tiêu đề tập này | Chương/đoạn thực tế | Vai trò tập này | Xung đột chính & biến chuyển | Giữ lại/Nén gọn/Gộp chung/Lược bỏ | Kỳ vọng bước tiếp theo hoặc hiện thực hóa ở tập cuối |

Khi tổng số tập nhiều thì viết tổng quan trước, sau đó triển khai chi tiết tập đầu, các tập bước ngoặt cuối hồi, tập cao trào và các tập do người dùng chỉ định; phần tổng quan vẫn phải tuân thủ mỗi dòng một tập, không dùng dòng gộp phạm vi thay cho nhiều tập.

## Cổng chất lượng và xác nhận

- Số lượng tập khớp chính xác với cấu hình, không nhảy số, không trùng lặp; khi tách một chương thành nhiều tập phải ghi rõ phân đoạn sử dụng ở mỗi tập.
- Toàn bộ nguồn đều có hướng xử lý rõ ràng, bao gồm cả nội dung bị lược bỏ; không có chương không tồn tại hoặc tình tiết mới chưa được phép.
- Động cơ và sự thay đổi của nhân vật có sức thuyết phục; nhân quả ba hồi mạch lạc; mỗi tập có sự thúc đẩy thực chất và điểm kết thúc phù hợp với dự án.
- Dung lượng dự kiến phù hợp với thời lượng mục tiêu; bản ghi lược bỏ nhất quán với nội dung từng tập; cú lật có thể truy ngược về căn cứ gieo mầm.
- Định vị vấn đề theo các chiều thẩm định của phương pháp biên kịch: khát vọng và trở ngại có đứng vững không, lựa chọn của nhân vật có dẫn đến hệ quả không, từng tập có bổ sung thông tin/cảm xúc/mối quan hệ mới không, nhịp thể loại có thực sự được hiện thực hóa vào số tập và phân cảnh không.
- Sau khi ghi xong cần đọc lại thành quả, kiểm tra độc lập các vấn đề nêu trên, trình bày cho người dùng bản tóm tắt phương án, vấn đề cụ thể và đề xuất.
- Chờ người dùng phê duyệt rõ ràng, chỉ định chỉnh sửa hoặc làm lại; điểm đánh giá hay tự kiểm tra nội bộ đạt yêu cầu đều không thể thay thế xác nhận của người dùng.
- Khi chỉnh sửa cục bộ chỉ cập nhật các tập, nhân vật hoặc quyết định bị ảnh hưởng, đồng thời kiểm tra tính liên kết với tập trước/sau và tuyến chính.

Sau khi xác nhận thì chuyển sang [Chiến lược chuyển thể](adaptationStrategy.md).

## Căn cứ phiên bản cũ

`data/skills/script_execution_skeleton.md`, `data/skills/script_agent_supervision.md`, `data/skills/script_agent_decision.md`.
