# Triển khai bảng Storyboard thành các node trên canvas

Đầu vào là bảng Storyboard đã được xác nhận, đầu ra là các đơn vị sản xuất có thể kiểm tra đối chiếu trên canvas của tập hiện tại; giai đoạn này không khởi chạy tác vụ tạo hình ảnh hay video.
Xem chi tiết công cụ và trường dữ liệu của node tại [canvasOperations.md](canvasOperations.md), không được sao chép XML bảng Storyboard phiên bản cũ.

## Điều kiện tiên quyết

- Đọc lại quy hoạch đạo diễn, bảng Storyboard và hồ sơ xác nhận đã duyệt từ canvas của tập hiện tại, ví dụ `画布/分集/第001集.json`.
- Đối chiếu tài sản được chọn dùng và hình ảnh thực tế từ `画布/资产.json`; khi cần rà soát lại lời thoại chính thức thì quay về `画布/剧本.json`.
- Đọc năng lực model và node theo thời gian thực để xác nhận hiện đang áp dụng lộ trình đa tham chiếu văn bản hay lộ trình Keyframe đầu; không ép buộc lựa chọn theo thương hiệu cố định.
- Model, tham số và phạm vi đã xác nhận vẫn giữ nguyên hiệu lực; nếu thay đổi lộ trình thì phải giải thích trước về tác động đến số lượng node và đầu vào rồi mới xác nhận.
- Khi Storyboard có các mục "Chờ tư liệu/Chờ xác nhận phương án", chỉ lập đơn vị có thể thực thi cho tập hợp con đã được người dùng xác nhận và có đủ phần phụ thuộc, giữ nguyên từng số hiệu cảnh quay/số hiệu phân đoạn gốc; các mục chưa giải quyết thì giữ lại toàn bộ văn bản và ghi chép phần thiếu hụt, không tính là bảng đã hoàn thành. Khi bất kỳ cảnh quay bắt buộc nào trong phân đoạn đa tham chiếu bị tắc, toàn bộ phân đoạn đó phải ở trạng thái chờ xử lý, không được xóa cảnh quay đó rồi tạo các cảnh còn lại.

Đọc tri thức theo lộ trình rồi mới chuyển thành node: Lộ trình A đọc phần lựa chọn chế độ và ràng buộc dùng chung trong [Chế độ & Mẫu video](knowledge/videoPromptCraft.md) để xác minh các phân đoạn đã xác nhận có thể được chế độ hiện tại đáp ứng; Lộ trình B đọc đầy đủ [Kiến thức Prompt ảnh Storyboard & Keyframe đầu](knowledge/imagePromptCraft.md), chọn mẫu nội dung văn bản tiếng Trung hoặc JSON tiếng Anh tùy theo model hình ảnh thực tế. Cả hai lộ trình đều dùng phần không gian và tính liên tục trong [Kiến thức góc máy](knowledge/shotCraft.md) để đối chiếu sự tiếp nối; phong cách chỉ lấy các mục đã được xác nhận trong [Phong cách thị giác](knowledge/visualStyles.md). Giai đoạn này chỉ chuẩn bị node và mô tả hướng dẫn, không khởi chạy tác vụ chỉ vì đã đọc đến mẫu tạo.

## Lộ trình A: Đa tham chiếu văn bản

1. Tạo một đơn vị sản xuất video cho mỗi phân đoạn đã xác nhận, giữ nguyên thứ tự phân đoạn và thời lượng ban đầu, không gộp lại hay tách ra; khi model/chế độ không thể đáp ứng phân đoạn đa cảnh quay gốc thì quay lại bước xác nhận Storyboard/chế độ, không được ép đổi sang Seedance hoặc xóa cảnh.
2. Lưu toàn bộ văn bản cảnh quay, lời thoại, SFX và trình tự thời gian của phân đoạn đó vào phần mô tả dễ đọc; không được dùng tóm tắt để thay thế Storyboard gốc.
3. Tham chiếu các ảnh tài sản đã xác nhận của phân đoạn đó và chuẩn bị các đầu vào tham chiếu khác tùy theo khả năng hỗ trợ của model; không phải mọi tài sản đều bắt buộc phải tải lên.
4. Việc tiếp nối các phân đoạn trong cùng một cảnh sử dụng trạng thái kết thúc/bắt đầu trong bảng Storyboard đã xác nhận; khi chuyển cảnh không tự ý thêm thắt động tác liên tục vô căn cứ.
5. Không bắt buộc tạo ảnh Storyboard; chỉ chuẩn bị thêm khi người dùng lựa chọn rõ ràng và model hỗ trợ phương thức tham chiếu tương ứng.

## Lộ trình B: Keyframe đầu

1. Tạo một đơn vị sản xuất video độc lập cho mỗi cảnh quay đã xác nhận, thứ tự số hiệu cảnh quay và thời lượng từng cảnh phải khớp với bảng Storyboard.
2. Chuẩn bị node hình ảnh Keyframe đầu cho cảnh quay đó: khoảnh khắc tĩnh giữ nguyên theo mô tả gốc, hành động liên tục lấy khoảnh khắc khởi đầu thực tế, không được đồng loạt sửa các trạng thái hiện hữu như đứng, nhìn chằm chằm, cười lạnh thành "sắp xảy ra"; phần mô tả video giữ nguyên toàn bộ quá trình hành động.
3. Với cỡ cảnh phức hợp như "Toàn cảnh (WS) → Cận cảnh (CU)", lấy cỡ cảnh khởi đầu để xuất Keyframe đầu, không được vẽ trực tiếp trạng thái kết quả làm Keyframe đầu.
4. Sử dụng mẫu đầy đủ của model phù hợp trong tài liệu tri thức hình ảnh để ghi Prompt, giữ nguyên từng mục về chủ thể thị giác, đồ vật then chốt, quan hệ không gian, hướng nhìn/hướng cơ thể, cảm xúc và bối cảnh, gắn đầu vào hình ảnh thực tế của tài sản đã xác nhận. Nanobanana JSON là phần nội dung chính của prompt, không được coi các trường như role/shot/negative trong đó làm tham số công cụ của node.
5. Chỉ chuẩn bị Keyframe cuối khi model hiện tại hỗ trợ chế độ khung hình đầu-cuối và người dùng đã chọn chế độ đó; không mặc định thêm tác vụ Keyframe cuối cho mỗi cảnh quay.

## Quy tắc tham chiếu & Prompt

- Mỗi ký hiệu tham chiếu tương ứng với một đầu vào media thực tế, số thứ tự của hình ảnh, video hoặc âm thanh căn cứ theo thứ tự đầu vào thực tế của node hiện tại; `@图N` không phải là cú pháp dùng chung cho mọi model.
- Khi thiếu ảnh phải khắc phục đầu vào hoặc xác nhận lại phạm vi tham chiếu trước, không được xóa một ảnh nào đó rồi vẫn giữ nguyên số thứ tự bị lệch.
- Vị trí đứng và hướng mặt của nhân vật trong cùng một cảnh kế thừa liên tục theo mô tả Storyboard đã xác nhận; các thay đổi cần thiết phải có cơ sở tự sự hoặc hành động.
- Prompt ảnh Storyboard không mang lời thoại và SFX, nhưng mô tả video của đơn vị này bắt buộc phải giữ lại đầy đủ chúng.
- Phong cách và ánh sáng mà ảnh bối cảnh đã đảm nhận phải giữ nhất quán, không đưa thêm thiết lập xung đột.
- Node đầu vào và node tạo phải duy trì quan hệ rõ ràng, tránh nhầm lẫn thẻ mô tả hướng dẫn thành tác vụ tạo đã được cấu hình.

## Đầu ra có thể kiểm chứng

Trên canvas của tập hiện tại có thể thấy rõ số hiệu cảnh quay/số hiệu phân đoạn, văn bản Storyboard gốc, thời lượng, lộ trình, tham chiếu tài sản thực tế và node chờ tạo của từng đơn vị.
Số lượng đơn vị video của lộ trình đa tham chiếu văn bản bằng số phân đoạn đã xác nhận lần này và có đủ phần phụ thuộc; số lượng đơn vị video của lộ trình Keyframe đầu bằng số dòng cảnh quay đã xác nhận lần này và có đủ phần phụ thuộc. Cần liệt kê riêng tổng số dự kiến ban đầu và số lượng chờ xử lý; chỉ khi bao phủ toàn bộ thì mới bằng tổng số phân đoạn/số dòng cảnh quay của cả tập.
Các đơn vị cần hình ảnh phải có Prompt chỉnh sửa được và đầu vào tham chiếu thực tế; các đơn vị không cần hình ảnh phải đánh dấu rõ lựa chọn này.
Phần mô tả của từng đơn vị trong tập này đồng thời lưu giữ: lý do chọn mẫu/chế độ, nhận định ngữ nghĩa của Keyframe đầu hoặc Keyframe cuối, cỡ cảnh và trạng thái khởi đầu, chuẩn không gian cùng cảnh/thay đổi không gian, thứ tự tham chiếu thực tế và ánh xạ công dụng. Toàn bộ Storyboard gốc và âm thanh được giữ lại trong phần mô tả dễ đọc; đến bước chuẩn bị video tiếp theo mới viết Prompt thực thi video hoàn chỉnh cho chế độ đó.
Bố cục sắp xếp theo trình tự đọc và sản xuất, tài sản vẫn được lưu tại canvas tài sản thống nhất, không được tạo lập kho tài sản chính thức thứ hai.

## Đọc lại & Xác nhận

Đọc lại các node thực tế, kiểm tra đối chiếu từng mục xem số lượng, số hiệu cảnh quay/số hiệu phân đoạn, thời lượng, thứ tự tham chiếu và trường dữ liệu công cụ đã được lưu chính xác hay chưa.
Trình bày canvas của tập hiện tại, lộ trình áp dụng và phạm vi dự kiến tạo, chờ người dùng xác nhận các đơn vị sản xuất và Prompt.
Sau khi xác nhận thì ghi nhận trạng thái và dừng lại; khi cần ảnh Storyboard thì chuyển sang [storyboardImages.md](storyboardImages.md), ngược lại thì chuyển sang bước chuẩn bị video.
Các trường dữ liệu còn sót lại của bảng phiên bản cũ và sự khác biệt giữa các chế độ xem tại [sourceMap.md](sourceMap.md).
