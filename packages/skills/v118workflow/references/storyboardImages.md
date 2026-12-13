# Tạo và nghiệm thu ảnh storyboard

Giai đoạn này chỉ xử lý các đơn vị sản xuất đã xác nhận cần ảnh storyboard. Phương pháp tạo, truy vấn trạng thái và đọc lại xem tại [canvasOperations.md](canvasOperations.md).

Trước khi bắt đầu hãy đọc [Kiến thức Prompt ảnh storyboard và khung hình đầu](knowledge/imagePromptCraft.md) để rà soát lại mẫu model, ngữ nghĩa đơn khung hình và yêu cầu chất lượng từng mục mà đơn vị sản xuất áp dụng; về phong cách chỉ tra cứu mục đã xác nhận trong [Phong cách thị giác](knowledge/visualStyles.md). Kế thừa nguyên vẹn prompt đã phê duyệt, nếu phát hiện thiếu sót thực chất hoặc mâu thuẫn thì sửa đổi và xác nhận trước, không mượn cớ chuyển đổi mẫu để tự ý thay đổi nội dung đã phê duyệt.

## Đầu vào và điểm lưu trữ

- Đọc bảng storyboard, đơn vị sản xuất, prompt hình ảnh và phạm vi tạo đã xác nhận từ canvas tập hiện tại, ví dụ `画布/分集/第001集.json`.
- Hình ảnh tham chiếu lấy từ phiên bản tài sản đã xác nhận trong `画布/资产.json`, đối chiếu trạng thái cha-con nhất quán với diễn biến cảnh quay (shot) này.
- Node tạo ảnh, ảnh ứng viên, ảnh được chọn và bản ghi nghiệm thu đều lưu lại trên canvas tập hiện tại, giữ nguyên số shot/số phân đoạn.
- Khi tham chiếu đa văn bản không chọn ảnh storyboard, ghi nhận tại tập này là 「Lộ trình này không cần ảnh storyboard」 và tiếp tục theo quy trình chính, không tạo tác vụ ảnh trống.

## Kiểm tra trước khi tạo

1. Đọc lại các node thực tế và năng lực công cụ hiện tại, đối chiếu prompt, mẫu áp dụng, model, tỷ lệ, độ phân giải, số lượng đầu vào và phạm vi lần này; JSON có cấu trúc chỉ thuộc về văn bản prompt, không trở thành trường cấu hình node bổ sung.
2. Xác nhận từng ảnh tham chiếu đều có thể đọc được trên thực tế, thứ tự ảnh khớp với ký hiệu tham chiếu trong prompt.
3. Truy ngược lại từng mục trong storyboard gốc theo kiến thức hình ảnh, kiểm tra khung hình đầu giữ nguyên trạng thái tĩnh; hành động liên tục lấy đúng khoảnh khắc khởi đầu thực tế, bao gồm bối cảnh đã xác nhận, toàn bộ chủ thể/vật thể then chốt, bố cục, hướng nhìn và cảm xúc, không đổi biểu cảm tĩnh thành động tác chuẩn bị, không lấy trạng thái kết quả bên phải mũi tên cỡ cảnh làm khung hình đầu.
4. Khung hình cuối chỉ dùng cho chế độ khung hình đầu-cuối đã xác nhận và được model hỗ trợ, kiểm tra tính nhất quán giữa nó với khung hình đầu cùng shot và toàn bộ hành động.
5. Tiếp tục dùng các tham số và phạm vi đã xác nhận; mọi yêu cầu mở rộng phạm vi, thay đổi ảnh tham chiếu hoặc làm lại đều phải thông báo rõ ràng cho người dùng.

Ghi phiên bản nguồn, phán đoán trạng thái khởi đầu, ánh xạ tham chiếu và các mục chưa giải quyết của lần “Kiểm tra chuyển đổi hình ảnh” này vào phần mô tả đơn vị hiện có của tập này. Không được chỉ kiểm tra trong cuộc trò chuyện, cũng không cần tạo canvas độc lập mới cho từng loại kiến thức.

## Thực thi

1. Sử dụng công cụ node thực tế để khởi chạy phạm vi đã được cấp phép, ghi lại node thực tế và thông tin trả về của tác vụ.
2. Khi tác vụ mới khởi chạy chỉ gắn nhãn 「Đang tạo」, không được báo cáo là 「Ảnh storyboard đã hoàn thành」.
3. Dùng công cụ kiểm tra trạng thái thời gian thực để truy vấn trạng thái cuối cùng, giữ trạng thái độc lập cho các mục thành công và thất bại.
4. Sau khi chuyển canvas vẫn truy vấn node gốc theo bản ghi; chuyển canvas không phải là hủy bỏ, không dựa vào đó để khởi chạy lại cùng một tác vụ.
5. Sau khi thành công hãy đọc lại node và ảnh đầu ra, xác nhận ảnh đã được lưu và mở được; khi thất bại chỉ thử lại các mục được chọn rõ ràng.

## Nghiệm thu hình ảnh

Xem hình ảnh thực tế, đối chiếu từng mục theo storyboard tương ứng để kiểm tra:

- Danh tính nhân vật, bối cảnh và đạo cụ nhất quán với tài sản đã xác nhận, không nhầm người, sót người hoặc dư chủ thể.
- Lựa chọn trạng thái cơ sở/trạng thái phái sinh chính xác, trang phục và khung giờ không nhảy biến vô cớ trong cùng một phân cảnh.
- Cỡ cảnh, góc nhìn, vị trí, hướng và trạng thái động tác chủ thể khớp với shot gốc, khung hình đầu không hoàn thành trước toàn bộ động tác.
- Bàn tay, sự che khuất, tương tác nhân vật và quyền sở hữu đạo cụ hợp lý dễ hiểu, thông tin cốt truyện then chốt không bị cắt xén hoặc vẽ sai.
- Quan hệ không gian và cảm xúc giữa các shot trước/sau trong cùng phân cảnh liên kết trôi chảy, phong cách và ánh sáng không xung đột rõ rệt với ảnh tham chiếu.
- Chủ thể và các chi tiết cốt truyện then chốt rõ ràng; độ sâu trường ảnh, sương mù hoặc hiệu ứng hạt (grain) đã xác nhận không được che lấp thông tin cần thiết, không xóa bỏ phong cách đã được người dùng xác nhận vì từ cấm của mẫu cũ.
- Không có phụ đề, hình mờ (watermark) hay chữ giao diện ngoài ý muốn; chữ trong cảnh theo yêu cầu kịch bản phải đối chiếu theo thiết kế tương ứng.

Đối với hình ảnh phản chiếu, cần đối chiếu danh tính, động tác và bộ phận nhìn thấy theo mặt gương/mặt nước và vị trí đặt máy thực tế, không lật trái-phải một cách máy móc. Khi hiện tại không có khả năng xem ảnh thì ghi nhận chờ người dùng xem trước, không dựa vào đường dẫn hay trạng thái tạo để tuyên bố đã xem ảnh.

## Đọc lại và xác nhận của người dùng

1. Gắn các ảnh ứng viên thực tế và bản ghi vấn đề vào đơn vị sản xuất tương ứng, không được chỉ liệt kê danh sách lỗi trong khung chat.
2. Hiển thị hình ảnh, số shot tương ứng và kết luận kiểm tra ngắn gọn, để người dùng xác nhận chọn dùng, sửa prompt, làm lại hoặc bỏ qua.
3. Ảnh tạo thành công nhưng chưa được xác nhận chọn dùng sẽ được giữ làm ứng viên, không tự động dùng làm đầu vào video đã nghiệm thu.
4. Sau khi người dùng chốt phương án, ghi tham chiếu thực tế của ảnh được chọn và đọc lại để xác nhận đã lưu thành công.
5. Việc bỏ qua shot cần khung hình đầu sẽ khiến đầu vào video tương ứng không đầy đủ, cần ghi nhận là chờ xử lý, không được âm thầm chuyển sang lộ trình khác.
6. Lưu danh sách hoàn thành/thất bại/bỏ qua trên canvas tập hiện tại, dừng giai đoạn này, không tự động khởi chạy tác vụ video.

Phần chuẩn bị video tiếp theo xem tại [videoProduction.md](videoProduction.md), nguồn phiên bản cũ xem tại [sourceMap.md](sourceMap.md).
