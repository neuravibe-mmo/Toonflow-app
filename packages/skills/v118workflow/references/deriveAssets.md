# Phân tích tài nguyên phái sinh

Phân tích các biến thể thị giác cần thiết cho kịch bản đã xác nhận hiện tại và các thiết kế do người dùng bổ sung rõ ràng; không tạo sinh hình ảnh ở giai đoạn này. Thao tác trên canvas xem tại [canvasOperations.md](canvasOperations.md).

## Đầu vào và điểm lưu trữ

- Đọc kịch bản chính thức của tập từ `画布/剧本.json`; đọc tài nguyên cơ bản, biến thể sẵn có và trạng thái xác nhận từ `画布/资产.json`.
- Phán đoán trực tiếp dựa trên kịch bản và mô tả tài nguyên, không yêu cầu bản kế hoạch đạo diễn cung cấp "Danh sách dự kiến phái sinh" kiểu cũ.
- Danh sách phái sinh và quan hệ cha-con được ghi thống nhất vào `画布/资产.json`, canvas của tập này chỉ giữ tham chiếu và mô tả shot áp dụng.
- Tài nguyên gốc (parent asset) phải tồn tại thực tế; khi thiếu tài nguyên cơ bản thì ghi nhận phần thiếu hụt và quay lại giai đoạn tài nguyên cơ bản, không bịa đặt node cha hoặc âm thầm tạo mới tài nguyên cơ bản.

## Nạp kiến thức trước khi thực thi

- Đọc phần phân tầng tạo hình nhân vật và biến thể bối cảnh trong [Phương pháp thiết kế tài nguyên](knowledge/assetDesign.md); khi gặp yêu cầu như trạng thái đạo cụ do người dùng bổ sung rõ ràng thì mới đọc chương tương ứng.
- Đọc nhánh hiện tại của [Phong cách vẽ và quy tắc thị giác](knowledge/visualStyles.md), đồng thời đọc lại "Quy ước thị giác dự án", thẻ thiết kế tài nguyên gốc và ảnh gốc đã xác nhận trên canvas tài nguyên.
- Dùng kiến thức để chi tiết hóa "mục bất biến, mục được phép thay đổi, thay đổi kéo theo về chất liệu/ánh sáng" rồi ghi vào canvas tài nguyên; việc có sẵn kiến thức thiết kế không đồng nghĩa với việc mở rộng phạm vi trích xuất mặc định ở bảng dưới đây.

## Phạm vi tự động trích xuất mặc định

| Loại | Có thể trích xuất | Không trích xuất |
|---|---|---|
| Nhân vật | Thay trang phục toàn diện, hiệu ứng biến hình, biến đổi hình thái về vóc dáng hoặc cấu trúc | Biểu cảm tức thời, hốc mắt đỏ hoe, cận cảnh cục bộ tay/mắt/miệng, tư thế trong một shot đơn lẻ |
| Bối cảnh | Biến thể theo khung giờ của cùng một địa điểm như cảnh ngày, cảnh đêm, sáng sớm, hoàng hôn | Chỉ đổi góc máy, thay đổi thời tiết, trạng thái hư hại |
| Đạo cụ | Quy trình này không tự động tạo phái sinh | Mọi biến thể trạng thái đạo cụ |

Đây là ranh giới trích xuất mặc định của v1.1.8. Khi người dùng yêu cầu rõ ràng các thiết kế bổ sung như thời tiết, góc máy hoặc trạng thái đạo cụ, ghi nhận yêu cầu đó và sử dụng trực tiếp phương pháp kiến thức tương ứng, không bị giới hạn bởi các mục loại trừ mặc định trong bảng; đã có yêu cầu rõ ràng thì không hỏi lại có cần hay không, chỉ xác nhận phần thiết kế và phương án tạo sinh chưa được quyết định.
Trích xuất tự động mặc định lấy trạng thái tài nguyên ổn định, có thể tái sử dụng và làm thay đổi diện mạo nhận diện tổng thể làm chuẩn; kịch bản viết quan trọng không đồng nghĩa với việc bắt buộc phải tạo mới tài nguyên. Ảnh tham chiếu bổ sung đã được người dùng xác nhận có thể giữ nguyên cùng một danh tính và ngoại hình, chỉ thay đổi góc máy hoặc trạng thái chỉ định.
Khi cùng một trạng thái đã có ảnh được xác nhận thì ưu tiên tái sử dụng; khi đã có phiên bản chờ duyệt thì tiếp tục chỉnh sửa, không tạo lặp lại biến thể trùng tên.
Mỗi tài nguyên gốc thông thường chỉ cần 1–5 biến thể có căn cứ, khi không có nhu cầu thì giữ ở mức 0.

## Phân tích và ghi dữ liệu

1. Đối chiếu từng tài nguyên với kịch bản và yêu cầu rõ ràng của người dùng, ghi lại số cảnh dẫn đến thay đổi, câu chữ cụ thể hoặc căn cứ yêu cầu.
2. Phân biệt trạng thái cơ bản và trạng thái mục tiêu, viết rõ "Khác biệt so với trạng thái cơ bản" và "Đặc điểm nhận dạng cần giữ lại".
3. Khi trích xuất tự động mặc định, kiểm tra xem sự thay đổi có thể biểu đạt bằng động tác, biểu cảm hoặc bố cục của một shot Storyboard đơn lẻ hay không, nếu có thể thì không tạo phái sinh; đối với ảnh tham chiếu biến thể độc lập mà người dùng đã yêu cầu rõ ràng thì lập bản nháp thiết kế theo phạm vi đó.
4. Đối chiếu các biến thể sẵn có để tái sử dụng hoặc chỉnh sửa; chỉ thêm bản nháp mới cho trạng thái chưa có bản ghi tương ứng.
5. Ghi vào canvas tài nguyên thống nhất và ghi nhận tham chiếu canvas/node thực tế của tài nguyên gốc, không được chỉ xuất danh sách trong khung chat.
6. Triển khai thiết kế theo kiến thức tương ứng: thay trang phục thì viết thay đổi thực tế của trang điểm/kiểu tóc/áo trong/trang phục chính/giày/phụ kiện thay vì thiết lập lại toàn bộ; đổi khung giờ thì viết thay đổi của nguồn sáng, độ dài bóng đổ và việc bật/tắt đèn; trạng thái đạo cụ bổ sung thì viết phản ứng chất liệu cụ thể. Ghi lại cùng lúc phong cách, bảng màu, chất liệu và các mục khóa (lock) của ảnh gốc, sau khi được xác nhận mới được dùng để tạo sinh.

## Sản phẩm đầu ra có thể kiểm chứng

Mỗi mục bao gồm: tham chiếu tài nguyên gốc và ảnh gốc, tên phái sinh, loại, mục bất biến, mô tả thay đổi, thiết kế thị giác cụ thể, căn cứ kịch bản hoặc yêu cầu người dùng, số tập/cảnh áp dụng, trạng thái hình ảnh.
Tên gọi nên ngắn gọn và dễ nhận diện, ví dụ "Tên nhân vật · Chiến phục" hoặc "Sân viện · Cảnh đêm"; duy trì quan hệ có thể truy xuất với tài nguyên gốc.
Mô tả sử dụng cấu trúc "Khác biệt so với trạng thái cơ bản · Đặc trưng thị giác mục tiêu", tránh mở rộng thiếu căn cứ về thân phận nhân vật hoặc thiết lập thế giới.
Khi ảnh gốc chưa được xác nhận hoặc không đọc được thì có thể lưu bản nháp thiết kế, nhưng không được đánh dấu là có thể tạo sinh, cũng không được tuyên bố đã có ảnh tham chiếu khả dụng.
Khi không có biến thể nào đủ điều kiện, ghi "Không cần thêm mới phái sinh" cùng phạm vi đã rà soát vào canvas tài nguyên và đồng bộ tiến độ của tập này.

## Đọc lại và xác nhận

1. Đọc lại canvas tài nguyên, đối chiếu số lượng thêm mới/tái sử dụng lần này, tham chiếu tài nguyên gốc, căn cứ kịch bản và trạng thái hình ảnh.
   Đồng thời đối chiếu thiết kế có tuân thủ đúng quy ước phong cách vẽ hay không: đổi trang phục không đổi khuôn mặt, đổi khung giờ không đổi địa điểm; thể hiện chất liệu môi trường truyền tải (medium), vật liệu và biến đổi trạng thái phải khớp nhau, biến thể bổ sung phải có căn cứ xác nhận riêng.
2. Trình bày ba nhóm kết quả gồm thêm mới, tái sử dụng, chờ bổ sung đầu vào, nêu rõ hình ảnh chưa được tạo sinh.
3. Để người dùng xác nhận toàn bộ, một phần, chỉnh sửa hoặc bỏ qua; biến thể đã bỏ qua không được tiếp tục dùng làm tham chiếu hình ảnh khả dụng.
4. Ghi lại phạm vi đã xác nhận vào canvas tài nguyên và tiến độ tập này, dừng giai đoạn hiện tại.
5. Sau đó thực hiện tạo sinh tập con đã xác nhận theo [generateAssets.md](generateAssets.md); không tự động khởi chạy tác vụ.

## Bàn giao sau khi tạo sinh một phần hoặc bỏ qua

Ghi rõ từng mục gồm "trạng thái kịch bản cần thiết, ảnh khả dụng hiện có, lựa chọn của người dùng, tập/cảnh bị ảnh hưởng, trạng thái tiếp theo", không được chỉ để lại ba chữ "đã bỏ qua".

- Đã có ảnh được chọn khớp trạng thái: tái sử dụng trực tiếp và ghi lại nguồn thực tế, không tạo sinh mới nữa.
- Chỉ có trạng thái cơ bản mà chưa có trạng thái cần thiết: giữ lại yêu cầu kịch bản như thay trang phục, cảnh đêm và bản ghi chưa tạo sinh, không được mạo nhận ảnh cơ bản là ảnh phái sinh. Storyboard vẫn có thể viết bản nháp văn bản hoàn chỉnh, nhưng các shot bị ảnh hưởng phải đánh dấu là "Chờ tư liệu / Chờ xác nhận phương án", không được bước vào giai đoạn tạo sinh media tương ứng hoặc tuyên bố cả tập đã sẵn sàng sản xuất.
- Khi người dùng muốn tiếp tục dùng ảnh hiện có, đưa ra phương án thay thế cụ thể, giải thích cách bảo toàn kịch bản gốc và trạng thái thị giác; chỉ khi phương án đó được xác nhận và model hiện tại thực sự đáp ứng được thì mới cập nhật Storyboard liên quan và tham chiếu thực tế. Không tự động xóa bỏ chi tiết thay trang phục/cảnh đêm, cũng không diễn giải "bỏ qua tạo sinh" thành đã đồng ý hạ cấp thị giác.
- Các shot không bị ảnh hưởng bởi phần thiếu hụt có thể tiếp tục theo tập con đã được người dùng xác nhận; cả tập được ghi nhận là hoàn thành một phần, giữ nguyên phạm vi chưa giải quyết. Khi người dùng chưa cấp quyền lại, không vì công đoạn phía sau đọc thấy phần thiếu hụt mà khởi chạy lại tác vụ phái sinh đã bỏ qua.

Cách xử lý xung đột giữa nguồn tài liệu và prompt quyết định của bản cũ xem tại [sourceMap.md](sourceMap.md).
