# Prompt tài sản & Tạo hình ảnh

Tài sản cơ bản và tài sản phái sinh đều được hoàn thành tại `画布/资产.json`. Xem thao tác node, kết nối, tạo và trạng thái cụ thể tại [canvasOperations.md](canvasOperations.md).

## Đầu vào & Chuẩn bị

- Sử dụng danh sách tài sản, mô tả, phong cách và phạm vi tạo lần này đã được xác nhận để đối chiếu với các node tài sản thực tế và hình ảnh hiện có.
- Trước khi thực hiện, hãy đọc các mục về phân loại, biến thể, mẫu Prompt và nghiệm thu tương ứng trong [Phương pháp thiết kế tài sản](knowledge/assetDesign.md), sau đó đọc quy tắc chung và nhánh đã chọn trong [Phong cách vẽ & Quy tắc thị giác](knowledge/visualStyles.md); đọc lại "Quy ước thị giác dự án" đã được xác nhận từ canvas tài sản để cụ thể hóa thành thiết kế cho lần này, không được chỉ gắn nhãn phong cách.
- Danh tính nhân vật, độ tuổi, trang phục thường nhật và thiết lập thế giới phải lấy từ kịch bản đã xác nhận và thiết kế tài sản, không được áp dụng máy móc gu thẩm mỹ cố định của một phong cách cũ nào đó.
- Đọc năng lực của model hình ảnh hiện tại, tỷ lệ khả dụng, độ phân giải và giới hạn ảnh tham chiếu; tiếp tục sử dụng quyền ủy quyền khi các tham số đã được xác nhận trong phạm vi lần này.
- Các tham số chưa xác nhận hoặc thay đổi về phạm vi phải được trình bày và xác nhận trước; không được diễn giải việc xác nhận Prompt là quyền ủy quyền tạo không giới hạn.
- Tài sản phái sinh bắt buộc phải đọc ảnh gốc đã xác nhận của nó, đưa ảnh gốc vào làm đầu vào hình ảnh thực tế; chỉ ghi văn bản đường dẫn ảnh gốc không được tính là gắn kết tham chiếu.

## Phương pháp thiết kế

| Tài sản | Nội dung khung hình | Yêu cầu có thể kiểm chứng |
|---|---|---|
| Nhân vật cơ bản | Cận cảnh (CU) khuôn mặt, cộng thêm ba góc nhìn toàn thân hoàn chỉnh gồm chính diện, góc nghiêng và phía sau | Áp dụng phương pháp bốn góc nhìn của đa số phong cách cũ; phong cách Cổ phong Cyberpunk bổ sung tư liệu trên nền seed khuôn mặt cũ. Danh tính, kiểu tóc, vóc dáng, trang phục nhất quán; toàn thân không bị cắt đầu hay chân, khuôn mặt rõ nét |
| Bối cảnh cơ bản | Thông thường là góc nhìn chính một khung hình đơn; phong cách Cổ phong Cyberpunk sử dụng bản thiết lập bốn hướng 2×2 trước/phải/sau/trái cùng một tâm điểm | Chủ thể không gian rõ ràng, có chiều sâu dễ đọc; không có nhân vật, bóng người hay đường nét cơ thể người. Bốn hướng của Cổ phong Cyberpunk phải thống nhất về cấu trúc, cao độ điểm nhìn và nguồn sáng thế giới; các phong cách vẽ khác không ghép nhiều góc nhìn |
| Đạo cụ cơ bản | Tùy theo phong cách mà chọn ảnh tĩnh vật đơn lẻ độc lập hoặc chính diện/nghiêng/sau kèm chi tiết; phim điện ảnh đô thị người thật mặc định dùng một ảnh chụp vật thật đơn lẻ | Chất liệu, tỷ lệ kích thước và công năng có thể nhận diện được; không xuất hiện cơ thể hay bàn tay cầm nắm, đeo giữ; ảnh chụp tĩnh vật có bề mặt nâng đỡ và bóng đổ chân thực |
| Phái sinh nhân vật | Dùng ảnh gốc để giữ nguyên danh tính, chỉ thay đổi phần đổi trang phục, biến thân hoặc hình thái đã xác nhận | Nhân vật mới và cũ có thể nhận diện là cùng một danh tính, phạm vi thay đổi khớp với danh sách |
| Phái sinh bối cảnh | Dùng ảnh gốc để giữ nguyên cấu trúc không gian và bố cục trưng bày, thay đổi khung thời gian đã xác nhận; Cổ phong Cyberpunk tiếp tục dùng bản thiết lập bốn hướng | Địa điểm, bố cục chủ thể và bài trí cốt lõi liên tục, thay đổi khung thời gian rõ ràng; biến thể bốn hướng phải thay đổi khung thời gian đồng bộ, không được chỉ sửa một ô |
| Biến thể bổ sung rõ ràng | Chỉ thiết kế thời tiết/góc máy/trạng thái bối cảnh, trạng thái đạo cụ, v.v. khi người dùng đã xác nhận riêng | Sử dụng phương pháp tri thức tương ứng, khóa các phần không thay đổi; không được dựa vào việc kho tri thức có sẵn mẫu mà tự ý mở rộng phạm vi tạo mặc định |

Ảnh đa góc nhìn nhân vật và ảnh bốn hướng bối cảnh Cổ phong Cyberpunk là tư liệu nhận diện tài sản, không tương đương với tỷ lệ khung hình thành phẩm; hãy chọn tỷ lệ ảnh tài sản phù hợp theo năng lực model hiện tại. Cách xử lý khi phương pháp bốn hướng và model không thể chứa rõ nét xem tại [Thiết lập bốn hướng bối cảnh](knowledge/assetDesign.md#国风赛博场景四方向设定).
Prompt viết tách biệt phần chủ thể, cấu trúc/chất liệu, phong cách cần thiết và các mục cấm, tránh dùng từ ngữ mô tả phong cách dài dòng làm lu mờ bản thân tài sản.
Nhân vật, bối cảnh, đạo cụ được cụ thể hóa theo thẻ thiết kế và mẫu trong tài liệu tri thức; giữ nguyên các điểm khác biệt theo nhánh như cảm giác da tự nhiên/hạt nhiễu mịn vừa phải của phim người thật, vết nặn thủ công của đất sét hoặc mảng màu bệt thuần túy. Chỉ sử dụng từ khóa phủ định riêng biệt khi model hiện tại hỗ trợ, đồng thời kiểm tra xung đột giữa khẳng định và phủ định.
Ánh sáng và tông màu được xác nhận thống nhất ở tài sản bối cảnh, các Storyboard sau này sẽ kế thừa sử dụng lại, không được định nghĩa lại một bộ nền tảng thị giác mới cho từng cảnh quay.

## Xác nhận Prompt & Tạo ảnh

1. Ghi các đặc điểm nhận diện cốt lõi của từng mục, các quyết định thiết kế như bảng màu/nguồn sáng/chất liệu/cách thức thể hiện, Prompt cuối cùng, nguồn ảnh tham chiếu và tham số lần này vào canvas tài sản, đồng thời liên kết với phiên bản quy ước thị giác; ưu tiên tái sử dụng các nội dung đã được xác nhận.
2. Đọc lại và trình bày Prompt cùng phạm vi tạo; dừng lại ở đây nếu thiếu xác nhận, còn nếu đã có ủy quyền rõ ràng thì không xin lại cùng một sự cho phép.
3. Tạo mới hoặc cập nhật node tạo hình ảnh và đầu vào tham chiếu thực tế dựa theo thông tin công cụ node thời gian thực, không tự bịa ra trường dữ liệu plugin.
4. Chỉ khởi chạy các hạng mục chờ tạo nằm trong phạm vi đã xác nhận; giữ nguyên các ảnh đã chọn dùng và ảnh ứng viên hiện có, không mặc định chạy lại toàn bộ.
5. Ghi nhận định danh tác vụ/node thực tế và trạng thái "Đang tạo"; việc gửi yêu cầu không đồng nghĩa với hình ảnh đã thành công.
6. Truy vấn trạng thái cuối cùng qua công cụ thời gian thực và đọc lại kết quả; nếu thất bại chỉ báo cáo hạng mục tương ứng cùng nguyên nhân, sau khi điều chỉnh lại phạm vi mới quyết định thử lại.
7. Chuyển sang canvas khác không đồng nghĩa với việc hủy tác vụ; định vị lại node gốc theo ghi chép để truy vấn, không khởi chạy lặp lại cùng một tác vụ đang chờ hoàn thành.

## Nghiệm thu & Xác nhận hình ảnh

- Trực tiếp xem các hình ảnh tạo thành công, kiểm tra yêu cầu trong bảng, tính nhất quán về phong cách, danh tính tham chiếu và các lỗi rõ ràng; không được chỉ dựa vào Prompt để đánh giá chất lượng.
- Nghiệm thu kiểm tra góc nhìn, chất liệu, nguồn sáng và thay đổi trạng thái theo phân loại trong tài liệu tri thức; tiêu chí "rõ nét" không được hiểu nhầm là phải xóa bỏ toàn bộ lỗ chân lông thật, nếp nhăn quần áo, vân thủ công hoặc hạt nhiễu nhiếp ảnh có chủ đích.
- Đọc lại để xác nhận hình ảnh đã được lưu và có thể truy cập, kết quả tạo ra khớp với mục tài sản và quan hệ cha-con.
- Trình bày từng phương án ứng viên và các vấn đề phát hiện được để người dùng chọn áp dụng, làm lại cục bộ hoặc giữ tạm; các phiên bản chưa được chọn dùng vẫn giữ vai trò là ứng viên.
- Sau khi người dùng xác nhận, ghi lại tham chiếu thực tế của hình ảnh được chọn dùng, phạm vi áp dụng và trạng thái xác nhận; canvas của tập này chỉ tham chiếu các tài sản đó.
- Giai đoạn này kết thúc ở bước nghiệm thu tài sản, không tự động tạo Storyboard hay video; các bước tiếp theo sẽ do quy trình chính thúc đẩy từng bước.

## Tiêu chuẩn hoàn thành

Mỗi hạng mục trong phạm vi xác nhận đều có hình ảnh thực tế đọc được và trạng thái rõ ràng, hoặc liệt kê rõ các hạng mục thất bại/bỏ qua.
Tài sản phái sinh có thể truy xuất ngược về tài sản gốc và đầu vào ảnh gốc thực tế, tài sản tái sử dụng không bị ghi đè ngoài ý muốn.
Nguồn phương pháp đầy đủ xem tại mục ánh xạ thiết kế và tạo tài sản trong [sourceMap.md](sourceMap.md).
