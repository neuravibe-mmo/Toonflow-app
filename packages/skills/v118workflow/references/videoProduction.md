# Chuẩn bị, tạo và nghiệm thu video

Quy trình này có ba điểm dừng xác nhận độc lập, không được vượt qua một lượt. Toàn bộ thành quả được lưu trên canvas của tập hiện tại, ví dụ `画布/分集/第001集.json`.
Chi tiết về node, phát hiện công cụ, trạng thái và thao tác tệp xem tại [canvasOperations.md](canvasOperations.md).

Trước khi chuẩn bị, hãy đọc [Chế độ video, template model và kiến thức âm thanh](knowledge/videoPromptCraft.md): đọc phần chọn chế độ và các ràng buộc chung trước, sau đó đọc đầy đủ template phù hợp thực tế cho lần này gồm mẫu ba phần Seedance, mẫu đơn khung hình đầu Wan, mẫu khung hình đầu/đầu-cuối chung hoặc mẫu đa tham chiếu chung, cuối cùng đọc phần ghi chép tập và nghiệm thu. Không được chỉ lấy tên template; cần điền thực tế số shot gốc, hành động, lời thoại, âm thanh và tham chiếu thực của tập hiện tại. Phong cách chỉ tra cứu mục đã xác nhận trong [Phong cách hình ảnh](knowledge/visualStyles.md); khi có nghi vấn về thời lượng (timing) hoặc tiếp nối, hãy đọc lại phần tương ứng trong [Kiến thức góc máy](knowledge/shotCraft.md).

## 1. Chuẩn bị video

Đầu vào gồm bảng storyboard đã xác nhận, đơn vị sản xuất, ảnh tài sản đã chọn dùng và ảnh storyboard đã xác nhận cần cho hướng đi được chọn.
Lời thoại chính thức lấy theo `画布/剧本.json`; tham chiếu tài sản lấy từ `画布/资产.json`, không tạo bản sao tài sản chính thức mới.

1. Đọc các đầu vào, số lượng tham chiếu, thời lượng, độ phân giải, tỷ lệ, âm thanh và chế độ mà model video hiện tại thực tế hỗ trợ, không ép buộc dùng Seedance.
2. Hướng đa tham chiếu văn bản chuẩn bị một video cho mỗi phân đoạn; hướng khung hình đầu chuẩn bị một video cho mỗi shot, chỉ thêm khung hình cuối khi model hỗ trợ và đã chọn phương án khung hình đầu-cuối.
3. Thời lượng đơn vị chịu ràng buộc đồng thời bởi giới hạn trên 15 giây của v1.1.8 và giới hạn trên của model hiện tại; các thời lượng rời rạc hoặc đầu vào không tương thích phải quay lại bước xác nhận storyboard/chế độ.
4. Dựa theo model/chế độ đầu vào thực tế để chọn template phù hợp trong tệp kiến thức, viết prompt thực thi đầy đủ cho từng đơn vị: chủ thể và bối cảnh, số shot gốc cùng toàn bộ shot con, trạng thái đầu-cuối của hành động, chuyển động máy quay, trình tự thời gian, lời thoại đầy đủ và hiệu ứng âm thanh cụ thể. Nếu template yêu cầu một shot liên tục nhưng lại gặp nhiều shot đã xác nhận thì quay lại bước xác nhận storyboard/chế độ, không xóa shot để gọt cho vừa định dạng.
5. Lời thoại giữ nguyên ngôn ngữ gốc và nguyên văn, phân biệt rõ đối thoại, OS và VO; chỉ người nói mới làm khẩu hình tương ứng, không được để lời bình ngoài hình tự động biến thành nhân vật mở miệng nói.
6. Ký hiệu tham chiếu được thiết lập và đối chiếu ánh xạ thích ứng theo `{{ref N}}` của host hiện tại và thứ tự đầu vào media thực tế, không coi `@图N` cũ hay XML là giao thức chung; hình ảnh, video, âm thanh phải ghi chú riêng mục đích thực tế, thiếu ảnh storyboard thì không bịa đặt tham chiếu bố cục, cũng không vì thế mà bỏ mất tham chiếu tài sản thực tế.
7. Khi thiếu ảnh, âm thanh không được hỗ trợ hoặc vượt quá giới hạn tham chiếu thì điều chỉnh phương án và xác nhận trước, không được vứt bỏ đầu vào rồi cho tạo thẳng.
8. Sau khi ghi node video và thuyết minh thì đọc lại, đối chiếu số shot/số phân đoạn, thứ tự, prompt, thời lượng, đầu vào media thực tế và baseline đầu ra sẵn có; phần thân template chỉ viết nội dung thực thi, ý kiến duyệt giữ lại trong thuyết minh dễ đọc.

Lưu trong thuyết minh sản xuất hiện có của tập này: lựa chọn template và lý do, model/chế độ, prompt thực thi đầy đủ, quan hệ đối ứng số shot gốc, lời thoại/OS/VO cùng người nói và khẩu hình, căn cứ âm sắc, phiên bản nguồn tham chiếu và ánh xạ đầu vào thực tế, trạng thái đầu-cuối cùng tiếp nối trước sau. Không có mẫu giọng nói thực thì không bịa tham chiếu audio, không có năng lực âm thanh thì không cam kết tạo đối thoại/âm sắc; không thêm mới bản sao tài sản chính thức tại bước này.

**Điểm dừng A: Xác nhận chuẩn bị.** Trình bày prompt, model/chế độ, tham số, số lượng đơn vị và phạm vi, chờ người dùng xác nhận hoặc chỉnh sửa.
Ghi lại phạm vi đã xác nhận vào canvas của tập hiện tại rồi dừng lại; việc xác nhận nội dung chuẩn bị không tự động đồng nghĩa với việc cấp quyền khởi chạy tạo video.

## 2. Tạo video

Điều kiện vào bước: khâu chuẩn bị đã thông qua và đã nhận được chỉ thị tạo cho lô video này; cùng một phạm vi đã cấp quyền rõ ràng thì không xác nhận lặp lại.

1. Đọc lại kết quả chuẩn bị để đảm bảo mục tiêu tạo và phạm vi được cấp quyền vẫn nhất quán, mọi thay đổi tham số không được âm thầm có hiệu lực.
2. Khởi chạy phạm vi đã xác nhận thông qua công cụ node được phát hiện theo thời gian thực, giữ lại các bản ứng viên cũ và phiên bản đã chọn dùng sẵn có.
3. Ghi nhận định danh node/tác vụ thực tế và trạng thái "Đang tạo", sử dụng công cụ trạng thái khả dụng hiện tại để truy vấn trạng thái cuối.
4. Sau khi chuyển canvas vẫn tiếp tục truy vấn dựa trên định danh thực tế; không được diễn giải việc rời khỏi trang là tác vụ bị hủy để rồi đặt lệnh tạo lặp lại.
5. Sau khi thành công, đọc lại đầu ra video và mở lên kiểm chứng; nếu thất bại thì ghi nhận đơn vị tương ứng và nguyên nhân; yêu cầu thành công không đồng nghĩa với video thành công.
6. Ghi lại riêng rẽ các mục thành công, thất bại, vẫn đang tiến hành vào tập hiện tại; các mục chưa hoàn tất không được tính vào hoàn thành bàn giao.

**Điểm dừng B: Xác nhận kết quả tạo.** Trình bày các bản ứng viên có thể phát và phạm vi thất bại, chờ người dùng quyết định nghiệm thu, thử lại cục bộ hoặc chỉnh sửa.
Khi chưa có chỉ thị rõ ràng thì không tự động chạy lại các mục thất bại, không đánh dấu thẳng toàn bộ bản ứng viên thành công là thành phẩm đã chọn dùng.

## 3. Nghiệm thu và bàn giao video

Điều kiện vào bước: người dùng xác nhận vào bước nghiệm thu hoặc yêu cầu rõ ràng việc chọn cảnh/bàn giao. Phát thực tế các bản ứng viên, đối chiếu với storyboard và lời thoại để kiểm tra:

- Danh tính nhân vật, hình thái, bối cảnh và đạo cụ nhất quán, hành động và góc máy phù hợp với storyboard đã xác nhận, không thiếu sự kiện then chốt.
- Lời thoại đầy đủ, đúng người nói, quan hệ OS/VO và khẩu hình chính xác, hiệu ứng âm thanh phù hợp bối cảnh; kiểm tra âm thanh theo năng lực thực tế của model.
- Thời lượng, tỷ lệ, độ rõ nét thực tế đáp ứng yêu cầu sử dụng, hành động, bối cảnh và cảm xúc giữa các phân đoạn liền mạch, không bị cắt cụt rõ rệt hoặc thừa đoạn đuôi.
- Tệp video đọc được và tương ứng đúng đơn vị; ghi nhận sự khác biệt giữa các bản ứng viên, vị trí có vấn đề và phiên bản được khuyến nghị sử dụng.

Ghi lại bằng chứng đã xem thực tế và mốc thời gian có vấn đề vào tập hiện tại theo phương pháp nghiệm thu trong kiến thức video. Khi công cụ hiện tại không thể phát/hiểu video hoặc đọc rãnh âm thanh, hãy nhờ người dùng xem trước rồi phản hồi và giữ trạng thái "Chờ người dùng kiểm tra", không được dùng đường dẫn đọc được, trạng thái thành công hay đầu ra cũ để mạo nhận là đã xem và đã nghe.

**Điểm dừng C: Xác nhận chọn dùng và bàn giao.** Trình bày ý kiến nghiệm thu theo từng đơn vị, phương án chọn cảnh và thứ tự, chờ người dùng chốt phạm vi chọn dùng hoặc làm lại.
Sau khi người dùng xác nhận, ghi lại kết quả chọn dùng và tham chiếu video thực vào canvas của tập hiện tại, giữ lại các bản ứng viên chưa chọn và bản ghi vấn đề.

## Ranh giới bàn giao

Mặc định thành phẩm có thể bàn giao là các phân đoạn được sắp xếp theo thứ tự đã xác nhận cùng bảng kê, ghi rõ số tập, số shot/số phân đoạn, thời lượng thực tế, tham chiếu tệp và các mục chưa giải quyết.
Khi người dùng yêu cầu ghép xuất, trước tiên phải xác minh host hiện tại có năng lực ghép khả dụng hay không, sau đó mới xác nhận phương án cụ thể; khi không có năng lực đó thì nêu rõ sản phẩm bàn giao là các phân đoạn rời.
Chỉ sau khi đã ghép thực tế, đọc lại tệp và phát kiểm chứng thì mới được gọi là bản hoàn chỉnh của tập này; không được lấy bảng kê hoặc tác vụ chưa thực thi để mạo nhận đã xuất xong.
README bản cũ có nhắc đến việc ghép xuất, nhưng tag đó không cung cấp route xuất sản xuất có thể tái sử dụng tương ứng, không bịa đặt API cũ.
Thư mục bàn giao được tổ chức lưu theo dự án đã xác nhận, các node trên canvas giữ lại tham chiếu thực; không tự ý di chuyển hoặc xóa các tệp gốc đã tạo.
Sau khi ghi ngược trạng thái bàn giao của tập này thì dừng lại; tập tiếp theo vẫn thực hiện từng giai đoạn theo quy trình chính, không được mở rộng xác nhận của tập này sang toàn bộ các tập khác.

Ranh giới giữa bàn làm việc bản cũ và node hiện tại xem tại [sourceMap.md](sourceMap.md).
