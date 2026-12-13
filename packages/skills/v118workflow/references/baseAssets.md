# Danh mục tài sản cơ sở

Giai đoạn này trích xuất nhân vật, bối cảnh và đạo cụ từ kịch bản đã xác nhận để lập danh mục tài sản duy nhất cho toàn dự án; không tự động tạo hình ảnh.

## Đầu vào

- Các node kịch bản đã xác nhận được đưa vào lần này, cùng với số tập và số cảnh tương ứng.
- Tài sản hiện có trên canvas tổng tài sản, tên chuẩn hóa, biệt danh/tên gọi khác, thiết lập thị giác và trạng thái xác nhận.
- Phong cách hội họa, thời đại, tỷ lệ khung hình đã xác nhận và tài liệu tham chiếu nhân vật hoặc bối cảnh do người dùng cung cấp.

## Nạp kiến thức trước khi thực hiện

- Đọc mục “Căn cứ thiết kế và ghi chép canvas” trong [Phương pháp thiết kế tài sản](knowledge/assetDesign.md), đồng thời đọc chương nhân vật, bối cảnh hoặc đạo cụ theo hạng mục cần trích xuất.
- Đọc quy tắc chung và tiểu mục phong cách hội họa đã xác nhận hiện tại trong [Phong cách hội họa và quy tắc thị giác](knowledge/visualStyles.md); khi chưa chọn phong cách thì đề xuất các phương án có sự khác biệt rõ rệt trước, không mặc định một gu thẩm mỹ nào.
- Viết cụ thể chất liệu/phương tiện, bảng màu, giới hạn tạo hình nhân vật, nguồn sáng bối cảnh, biểu đạt chất liệu thành “Quy ước thị giác dự án” trên canvas tài sản; không được chỉ ghi mỗi một tên phong cách.

## Phương pháp thực hiện

1. Đọc lại kịch bản và canvas tổng tài sản theo [Thao tác Canvas](canvasOperations.md), nhận diện tài sản hiện có trước rồi mới bổ sung mục mới.
2. Nhận diện theo từng phân cảnh những nhân vật, địa điểm thực sự xuất hiện và các đạo cụ có chức năng kịch bản hoặc thị giác độc lập.
3. Thống nhất tên gọi cho các cách xưng hô khác nhau của cùng một nhân vật và đăng ký biệt danh; các thực thể khác nhau nhưng trùng tên phải phân biệt rõ ràng, không được gộp chỉ dựa trên chuỗi ký tự.
4. Mô tả nhân vật mới bao gồm ngoại hình, trang phục và khí chất đã biết; các thông tin đã rõ như giới tính phải trung thành với kịch bản, thông tin chưa biết đánh dấu là chờ xác định.
5. Mô tả bối cảnh bao gồm không gian, ánh sáng, bài trí cố định và tông màu; các trạng thái như ngày/đêm của cùng một địa điểm cần đăng ký trước thành nhu cầu biến đổi, không tạo lặp tài sản cơ sở.
6. Mô tả đạo cụ bao gồm hình dáng, màu sắc, chất liệu, kích thước hoặc hiệu ứng đặc biệt; bài trí cố định và vật dụng thông thường chỉ tách mục riêng khi có tác động độc lập đến cốt truyện.
7. Mỗi mục ghi rõ tập xuất hiện, số cảnh và nguồn kịch bản; cùng một tài sản được tái sử dụng xuyên suốt các tập, kịch bản bổ sung mới chỉ thêm liên kết và nhu cầu biến thể cần thiết.
8. Các lựa chọn ngoại hình chưa có căn cứ phải liệt kê thành đề xuất thiết kế để chờ xác nhận; không được coi suy đoán là sự thật mặc định của kịch bản.
9. Bổ sung đầy đủ thẻ thiết kế theo kiến thức cho từng mục: nhận diện cốt lõi, phương thức thể hiện, sự thật và đề xuất, phạm vi áp dụng; nhân vật tránh trùng khuôn mặt, bối cảnh đọc được bố cục, đạo cụ đọc được cấu trúc và công năng. Tại bước này chỉ viết thiết kế, không khởi tạo việc tạo ảnh.

## Ghi vào canvas tổng tài sản

Vị trí mặc định là `画布/资产.json` trong không gian làm việc, toàn dự án chỉ duy trì duy nhất canvas tổng tài sản này.

- Node “Chỉ mục tài sản cơ sở” ghi nhận phân loại, tên, phạm vi xuất hiện và định vị node tài sản thực tế.
- Lưu các node mô tả tài sản theo nhóm nhân vật, bối cảnh, đạo cụ; mỗi tài sản cơ sở có một bản ghi duy nhất có thể tham chiếu lâu dài.
- Quy ước thị giác dự án và mọi quyết định thiết kế đều lưu trên canvas tổng tài sản, các tài sản cùng tham chiếu một phiên bản quy ước; tách riêng ghi chép giữa sự thật kịch bản, tài liệu tham chiếu của người dùng và đề xuất chờ xác nhận.
- Tài sản hiện có được cập nhật quan hệ xuất hiện tại chỗ, giữ nguyên thiết lập thị giác đã xác nhận; không được tạo lại cùng một tài sản khi có tập mới.
- Canvas kịch bản lưu định vị nguồn của danh mục tài sản; canvas sản xuất từng tập chỉ đăng ký tham chiếu của tập đó, không sao chép phiên bản chính độc lập.
- Mọi định vị node đều sử dụng giá trị trả về thực tế của công cụ, và đọc lại đối chiếu theo [Thao tác Canvas](canvasOperations.md).

Danh mục tối thiểu phải bao gồm:

| Tên chuẩn hóa/Biệt danh | Phân loại | Mô tả thị giác & căn cứ | Tập/Cảnh xuất hiện | Nhu cầu biến đổi | Trạng thái xác nhận |
|---|---|---|---|---|---|
| Tên thực thể duy nhất | Nhân vật/Bối cảnh/Đạo cụ | Đặc trưng đã biết & mục chờ xác định | Định vị kịch bản thực tế | Ngày/đêm, thay trang phục v.v. | Chờ xác nhận/Đã xác nhận |

## Cổng chất lượng và xác nhận

- Toàn bộ danh mục đều xuất phát từ kịch bản đã xác nhận lần này; không liệt kê bản thân văn bản cốt truyện làm tài sản, cũng không tự bịa ra tài sản không xuất hiện.
- Không bỏ sót nhân vật, bối cảnh, đạo cụ cốt truyện quan trọng; các biệt danh đã được gộp về một mối, các thực thể khác nhau trùng tên không bị gộp nhầm.
- Phân biệt rõ tài sản cơ sở và nhu cầu biến đổi; mô tả phục vụ được cho thiết kế thị giác tiếp theo, tách biệt sự thật đã biết và đề xuất.
- Đã áp dụng kiến thức phong cách hội họa tương ứng; chất liệu và phương thức thể hiện của nhân vật, bối cảnh, đạo cụ không dùng lẫn các phương tiện xung khắc nhau, các quyết định thị giác có nội dung cụ thể để xác nhận.
- Tập, số cảnh xuất hiện và node kịch bản có thể truy xuất ngược; tài sản hiện có được tái sử dụng và không làm mất thiết lập đã xác nhận.
- Sau khi ghi xong cần đọc lại chỉ mục và các node tài sản, kiểm tra số lượng, phân loại, mục trùng lặp và liên kết xuất hiện.
- Trình bày tài sản thêm mới, tài sản tái sử dụng, nhu cầu biến đổi và thiết kế chờ xác định, đợi người dùng xác nhận rõ ràng.
- Khi người dùng chỉnh sửa cục bộ chỉ cập nhật tài sản liên quan và kiểm tra các tập bị ảnh hưởng, không dựng lại toàn bộ kho tài sản.

Sau khi xác nhận thì chuyển sang [Tạo hình ảnh tài sản](generateAssets.md); việc xác nhận danh mục không đồng nghĩa với cấp phép tạo ảnh hay nghiệm thu ảnh đạt yêu cầu.

## Căn cứ phiên bản cũ

`scriptAssetExtraction` trong `src/routes/script/extractAssets.ts`, `src/lib/initDB.ts` và `src/lib/fixDB.ts`.
