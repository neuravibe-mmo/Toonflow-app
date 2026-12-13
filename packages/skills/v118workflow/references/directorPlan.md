# Kế hoạch đạo diễn theo tập

Chỉ xử lý một tập hiện tại đã được xác nhận. Trình tự đầy đủ và phân quyền giai đoạn xem tại [SKILL.md](../SKILL.md), thao tác Canvas xem tại [canvasOperations.md](canvasOperations.md).

Trước khi bắt đầu, đọc mục "Căn cứ phân cảnh và diễn xuất" trong [Tri thức ống kính](knowledge/shotCraft.md) và thể loại đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md), đọc lại quyết định phương pháp tự sự và quyết định sáng tác của tập này trong Canvas kịch bản, vận dụng các phương pháp đó để hoàn thành kế hoạch phân cảnh, cảm xúc và diễn xuất bên dưới. Phong cách thị giác chỉ tái sử dụng [Mục phong cách](knowledge/visualStyles.md) đã xác nhận ở giai đoạn tài nguyên, không chọn lại thể loại, nét vẽ hay tách cảnh quay trước ở giai đoạn đạo diễn. Khi đã có bản chốt nhưng không có ghi chép phương pháp, chỉ phân tích manh mối, mối quan hệ và cảm xúc vốn có trong nguyên văn, không bịa đặt thêm ý đồ sáng tác hay tình tiết.

## Đầu vào và điểm lưu kết quả

- Kịch bản chính thức lấy từ node đã xác nhận của tập đó trong `画布/剧本.json`, ghi lại mã định danh node và phiên bản thực tế của nó.
- Đọc tài nguyên khả dụng và trạng thái đã xác nhận của tập này từ `画布/资产.json`; chỉ đối chiếu tên thực tế và tham chiếu, không tạo tài nguyên tại đây.
- Kế hoạch đạo diễn, ý kiến thẩm định và biên bản xác nhận được ghi vào Canvas của tập đó, ví dụ `画布/分集/第001集.json`.
- Nếu đã có kế hoạch thì đọc trước rồi mới sửa; giữ lại các nội dung không bị ảnh hưởng bởi lần chỉnh sửa này, không được dựa vào tóm tắt hội thoại để ghi đè Canvas.

## Phương pháp

1. Tách cảnh theo tiêu đề cảnh đã có trong kịch bản; khi không có tiêu đề cảnh, lấy ranh giới là sự thay đổi địa điểm, bước nhảy thời gian hoặc kết thúc một trường đoạn diễn biến liên tục.
2. Đánh số theo trình tự tự sự `Sc1、Sc2……`, bao phủ toàn bộ các cảnh, không thêm tình tiết mới trong cảnh.
3. Thống kê theo từng cảnh số lượng câu thoại và số chữ, bao gồm đối thoại, độc thoại, OS, VO và thông tin văn bản cần truyền đạt; không có lời thoại thì ghi bằng không.
4. Ghi nhận theo từng cảnh mức độ đậm đặc cảm xúc từ 0～10 và tông cảm xúc trong một câu, khi có sự phát triển thì ghi rõ điểm đầu và điểm cuối.
5. Chuyển hóa các khoảnh khắc cảm xúc then chốt thành ánh mắt, nhịp thở, tư thế và biên độ động tác có căn cứ trong kịch bản; viết các điểm neo nhất quán, khoảng cách không gian, nguồn âm thanh môi trường cụ thể và điểm dễ sai sót thành lưu ý có thể triển khai cho khâu sau, không dùng kho từ vựng cảm xúc để thêm cảnh đập đồ, khóc lóc hay lời thoại mới.
6. Chỉ đề xuất chuyển tiếp giữa các cảnh khi bước nhảy thời gian - không gian hoặc độ chênh cảm xúc cần sự kết nối; các cảnh có thể nối tiếp trực tiếp thì không cần gượng ép thêm cảnh chuyển.
7. Động tác kết nối hoặc cảnh trống mới thêm vào bắt buộc phải đánh dấu rõ là "Chuyển tiếp dự kiến bổ sung", giải thích kết nối hai cảnh nào và chờ người dùng xác nhận.

Kế hoạch đạo diễn phụ trách phân cảnh, thống kê lời thoại, cảm xúc và các lưu ý, không viết trước bảng phân cảnh hay khởi chạy tạo sinh media.
Ánh sáng và phong cách thị giác dùng tiếp theo tài nguyên đã xác nhận; giai đoạn này không tự tạo ánh sáng - bóng đổ đối lập mới, không sắp xếp nhạc nền chưa được yêu cầu.
Nguyên văn lời thoại vẫn lấy kịch bản chính thức làm chuẩn, kết quả thống kê không thể trở thành căn cứ để cắt sửa lời thoại hay nén gọn tình tiết.

## Thành quả cần ghi

Thiết lập hoặc cập nhật kế hoạch đạo diễn dễ đọc trên Canvas của tập này, tối thiểu bao gồm ba phần sau:

| Cảnh | Tên cảnh | Số câu thoại | Số chữ thoại | Mức độ cảm xúc | Tông cảm xúc |
|---|---|---|---|---|---|
| Sc1 | Địa điểm và cảnh diễn hiện tại trong kịch bản | Số đếm thực tế | Số đếm thực tế | 0～10 | Điểm đầu→Điểm cuối |

- Lưu ý theo từng cảnh: mã số cảnh, khoảnh khắc cảm xúc và căn cứ diễn xuất hữu hình của nó, điểm neo nhất quán, khoảng cách không gian, nguồn âm thanh môi trường, cảnh báo lỗi dễ mắc; viết rõ theo nội dung thực tế của tập này xem phương pháp thể loại được triển khai ra sao, ví dụ lúc này khán giả có thể biết manh mối sẵn có nào, phản ứng hài hước cần khoảng dừng như thế nào, quan hệ gia đình được biểu đạt qua động tác thường nhật nào, các mục không có có thể lược bỏ.
- Bảng chuyển tiếp giữa các cảnh: cảnh trước và cảnh sau, phương thức chuyển tiếp, nội dung kết nối cụ thể, có thuộc diện dự kiến bổ sung hay không; khi không cần chuyển tiếp thì ghi "Không".
- Ghi chép nguồn: node và phiên bản kịch bản chính thức, tham chiếu thực tế của các tài nguyên liên quan, phạm vi chỉnh sửa lần này.

## Đọc lại và xác nhận

1. Sau khi ghi thì đọc lại Canvas của tập này, kiểm tra các cảnh không sót không trùng, đánh số liên tục, cảm xúc và lưu ý của từng cảnh đầy đủ.
2. Đối chiếu nguồn thống kê lời thoại, căn cứ diễn xuất và phần chuyển tiếp dự kiến bổ sung, không trộn lẫn ví dụ từ kho từ vựng cảm xúc hoặc đề xuất sáng tác thành tình tiết đã xác nhận.
3. Hiển thị cho người dùng vị trí Canvas, tóm tắt phân cảnh và các điểm chuyển tiếp cần quyết định, nêu rõ trạng thái hiện tại là "Chờ xác nhận".
4. Chờ người dùng xác nhận hoặc đề xuất chỉnh sửa; khi người dùng chỉ xác nhận một phần, chỉ đánh dấu phần đó là đạt.
5. Sau khi biên bản xác nhận được ghi vào Canvas của tập này thì dừng lại, để luồng chính quyết định giai đoạn tiếp theo, không tự động phân tích hay tạo sinh tài nguyên phái sinh.

Nguồn gốc và khác biệt với giao thức cũ xem mục ánh xạ kế hoạch đạo diễn trong [sourceMap.md](sourceMap.md).
