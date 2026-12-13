# Chuyển đổi sản xuất video sang bảng vẽ

Biến nội dung sáng tạo đã chốt thành bảng vẽ để người dùng có thể chỉnh sửa, kết nối và tiếp tục tạo sản phẩm. Áp dụng cho giai đoạn dựng bảng vẽ trong các kỹ năng kịch bản, tiểu thuyết và sáng tạo; các quyết định sáng tạo thuộc trách nhiệm của kỹ năng tương ứng, tài liệu này chỉ hướng dẫn cách triển khai. Quy ước gọi công cụ xem tại [Sổ tay thao tác bảng vẽ](../SKILL.md), không cần truy cập tài liệu bên ngoài.

## 0. Phối hợp theo từng giai đoạn

Mặc định áp dụng quy trình sản xuất đa tham chiếu Seedance 2.0/2.5: trước tiên hoàn thiện và xác nhận kịch bản đầy đủ trong phạm vi đợt này, sau đó từ kịch bản tạo tài nguyên nhân vật, bối cảnh và đạo cụ; tách kịch bản đầy đủ thành nhiều phân đoạn, chuyển toàn bộ cảnh quay của mỗi phân đoạn thành một câu lệnh (prompt) video và đưa trực tiếp tài nguyên làm đầu vào cho video. Một phân đoạn có thể chứa nhiều cảnh quay và hành động, tương ứng với một nút video; mặc định không tạo khung hình chính (keyframe). Chỉ bổ sung giai đoạn tương ứng khi người dùng nêu rõ yêu cầu đặc biệt như khung đầu, khung đầu-cuối hoặc khóa bố cục.

Trước khi viết câu lệnh tạo tài nguyên bắt buộc phải đọc [Quy chuẩn ảnh tài nguyên](../../script/references/assetGuide.md); trước khi tách phân đoạn và viết câu lệnh video bắt buộc phải đọc [Hướng dẫn sản xuất phân đoạn](../../script/references/productionGuide.md). Tài liệu này chỉ phụ trách ánh xạ lên bảng vẽ, không được dùng hướng dẫn thao tác thay cho các mẫu chi tiết nêu trên.

| Giai đoạn | Thành quả trình người dùng xem | Nội dung chỉ tiến hành sau khi được xác nhận |
| --- | --- | --- |
| Yêu cầu & Bản tóm tắt (Brief) | Yêu cầu đã biết cùng các thông tin còn thiếu: đối tượng khán giả/thời lượng/tỷ lệ khung hình/phong cách/âm thanh/mục đích tham chiếu | Câu chuyện & kịch bản; mỗi lượt chỉ hỏi số ít câu thật sự cần thiết ở hiện tại |
| Kịch bản đầy đủ | Nội dung từng cảnh trong phạm vi đợt này, hành động đầy đủ và lời thoại/OS/VO, mở đầu – diễn biến – kết thúc; bản tóm tắt không thể thay thế kịch bản chi tiết | Trích xuất nhân vật, bối cảnh và đạo cụ từ kịch bản; không được bỏ qua kịch bản chỉ vì chủ đề quen thuộc |
| Thiết kế & Chuẩn bị tài nguyên | Danh sách tài nguyên từ kịch bản, câu lệnh phân theo loại, thành quả thực tế như ảnh cận mặt nhân vật và bản vẽ ba góc nhìn (chính diện/nghiêng/sau) | Tạo và nghiệm thu tài nguyên theo phạm vi đã duyệt, tái sử dụng tài nguyên đạt chuẩn có sẵn; đạt yêu cầu mới đưa vào làm video |
| Tách phân đoạn & Câu lệnh video | Phạm vi kịch bản của từng phân đoạn, các cảnh quay bên trong, thời lượng dự kiến, trạng thái nối tiếp và một câu lệnh đa tham chiếu hoàn chỉnh | Tạo một phân đoạn mẫu hoàn chỉnh có phạm vi rõ ràng, không tách riêng tác vụ tạo cho từng cảnh quay bên trong |
| Bản video mẫu | Video thực tế, các hạng mục đã kiểm tra và những điểm cần điều chỉnh | Sau khi người dùng duyệt hiệu quả mới mở rộng sang phạm vi cảnh được đồng ý |
| Sản xuất hàng loạt & Bàn giao | Tài nguyên từng phân đoạn, thông số thực tế và các vấn đề còn tồn đọng | Dựng/ghép hoàn chỉnh hoặc chuyển sang lô tiếp theo; nếu không có khả năng ghép phim thì bàn giao các phân đoạn, không tuyên bố là phim hoàn chỉnh |

- Ở mỗi giai đoạn, hoàn thành thành quả có thể rà soát trước rồi dùng `askUser` (khi khả dụng) để hỏi "Tiếp tục theo phương án hiện tại / Điều chỉnh"; nếu không có công cụ đó thì hỏi bằng văn bản và chờ phản hồi. Chỉ bước tiếp sau khi nhận được câu trả lời thực tế; không làm liền nhiều giai đoạn chưa được duyệt trong cùng một lượt và không biến mỗi lệnh gọi công cụ thành một lần đặt câu hỏi. Khi có thao tác tạo tiêu tốn tài nguyên tính toán, câu hỏi phải nêu rõ phương án tạo lần này và tính chất có tính phí.
- Các giai đoạn cụ thể mà người dùng đã xác nhận rõ hoặc ủy quyền làm liên tiếp thì tiếp tục thực hiện thẳng. Duyệt bản tóm tắt không đồng nghĩa với duyệt kịch bản; duyệt tạo tài nguyên không đồng nghĩa với nghiệm thu ảnh kết quả; cho phép làm một bản mẫu không đồng nghĩa với cho phép sản xuất hàng loạt toàn bộ phim.
- Trong `askUser`, cả `title` và `question` đều bắt buộc; nhiều câu hỏi thì dùng `fields` với tên trường dạng lowerCamelCase duy nhất như `visualStyle`, `referenceUse`. Không truyền đồng thời `fields` và `options` ở cấp ngoài cùng. Nếu biểu mẫu lỗi thì sửa tham số rồi gửi lại, không được coi như người dùng đã bỏ qua; nếu xác nhận giai đoạn bị bỏ qua, hủy hoặc chưa trả lời thì giữ nguyên thành quả và tạm dừng, không tự động phê duyệt và không hỏi dồn lặp lại.
- Khi người dùng điều chỉnh nội dung, phải cập nhật đồng bộ bản tóm tắt, phân cảnh và câu lệnh trong các nút bị ảnh hưởng trước rồi mới trình bày lại thành quả giai đoạn. Ví dụ khi đổi sang "không lời bình", không được để bảng vẽ giữ lời bình cũ trong khi lại lấy câu lệnh mới ở khung chat để tạo thẳng.
- Quá trình dựng bảng vẽ phải tuân theo cấu hình thực tế và khả năng tạo bên trong nút; không được vì muốn vượt qua bước xác nhận giai đoạn hoặc thiếu tham số của nút mà lén chuyển sang công cụ tạo khác để đổi phương án.

## 1. Đọc hiện trạng trước khi quyết định cần những nút nào

Dùng `getCanvas` để kiểm tra tổng quan bảng vẽ đích, truyền `include: ["nodeTypes"]` khi cần tra cứu các loại nút khả dụng. Dùng `findCanvasNodes` để định vị nút có sẵn; khi đã biết ID thì gọi trực tiếp `getCanvasNodes` lấy các trường cần thiết, gọi `getCanvasEdges` kiểm tra kết nối cục bộ và `getNodeTools` để tra cứu danh sách hàm. Tuân thủ phân trang, thông báo cắt ngắn và con trỏ (cursor), không đọc chi tiết toàn bộ bảng vẽ cùng lúc; tác vụ toàn bảng vẽ phải chia theo từng lô và chỉ giữ lại lô hiện tại cùng bản tóm tắt. Khi làm việc trên bảng vẽ hiện tại thì tiếp tục dùng nó; chỉ tạo bảng vẽ mới hoặc chuyển sang tác phẩm sẵn có khi thật sự cần thiết.

- Chọn loại nút từ `availableNodeTypes` do `getCanvas` trả về, chọn hàm sửa nội dung và tạo sản phẩm từ danh sách `nodeTools` do `getNodeTools` trả về, sau đó thực thi qua `nodeTools`. Tên giống nhau không đồng nghĩa với cùng khả năng, không được coi tên ví dụ là ID loại nút cố định.
- Định vị nội dung bằng số cảnh trong kịch bản, số phân đoạn hoặc tên người dùng đặt sẵn; giữ nguyên số cảnh nội bộ trong kế hoạch phân đoạn và câu lệnh. Phân biệt các nút trùng tên dựa trên văn bản, tài nguyên và đường nối; khi làm tiếp phần sau chỉ bổ sung phần còn thiếu.
- Văn bản, hình ảnh, video là vai trò của nội dung, không bắt buộc mọi khâu đều phải tạo nút riêng. Đầu ra media đã tồn tại có thể nối thẳng sang nút sau, không tạo thêm nút chỉ để nhân bản kết quả.
- Hoàn thiện trước một đơn vị sản xuất thuộc giai đoạn đã duyệt: điền đủ nội dung, đối chiếu tham chiếu rồi mới triển khai tiếp phần phạm vi đã được đồng ý. Khi tài nguyên chưa được duyệt thì không tạo hàng loạt nút video cho cả phim, cũng không tạo sẵn một loạt nút trống rồi mới điền sau.

## 2. Đặt nội dung vào đúng vị trí có thể chỉnh sửa

| Nội dung | Đặt ở đâu | Cách sử dụng |
| --- | --- | --- |
| Bản tóm tắt ý tưởng, kịch bản đầy đủ, bảng phân đoạn & cảnh quay | Nút văn bản | Lưu nội dung và kế hoạch có thể chỉnh sửa; không nối trực tiếp vào nút tạo ảnh hoặc tạo video. |
| Thiết kế nhân vật, bối cảnh, đạo cụ | Nút tạo ảnh cho từng tài nguyên tương ứng | Điền đúng quy chuẩn ảnh tài nguyên: ảnh cận mặt nhân vật kèm đủ ba góc nhìn; bối cảnh/đạo cụ bố trí đúng loại và phong cách vẽ; không lấy hành động phân đoạn, lời thoại hay chuyển động máy làm câu lệnh vẽ tài nguyên. |
| Ảnh nhân vật, bối cảnh, đạo cụ đã duyệt | Đầu ra media có sẵn hoặc nút tài nguyên | Tái sử dụng trực tiếp và nối vào nút video đa tham chiếu; tệp có sẵn thì nạp vào nút bằng hàm nhập tài nguyên thực tế. |
| Toàn bộ cảnh quay của một phân đoạn | Câu lệnh của một nút tạo video | Chuyển thể từ kịch bản và kế hoạch cảnh quay của đoạn này thành một câu lệnh cấu trúc 3 phần gồm: định nghĩa tài nguyên thực, chuỗi cảnh quay theo thứ tự và ràng buộc phong cách; không tách các cảnh bên trong thành nhiều nút. |
| Khung hình chính hoặc khung đầu-cuối theo yêu cầu đặc biệt | Nút tạo ảnh tương ứng | Chỉ chuẩn bị khi phương án đó đã được xác nhận rõ, không coi là bước trung gian cố định của quy trình đa tham chiếu. |

Trình tự thao tác: `addNode` → ghi lại `node.id` trả về → `getNodeTools` để tra cứu hàm → `renameNodes` (nếu cần, truyền mảng `renames`) → `nodeTools` để điền nội dung. Cũng có thể đặt tên ngay lúc tạo; với nút có sẵn thì bắt đầu từ bước sửa nội dung. Chỉ tạo nút trống hoặc để câu lệnh trong khung chat đều chưa tính là dựng xong bảng vẽ.

Các nút tích hợp hiện tại có thể cung cấp `node:setText`, `node:setImage`, `node:setVideo`, `node:setAudio`, `node:setPrompt`, `node:getConfig`, `node:setConfig` và các hàm tạo tương ứng; chỉ sử dụng khi danh sách hàm thực tế lần này có khai báo, đọc mô tả tham số từ chính hàm đó và không áp đặt tên hàm này cho plug-in khác.

Ghi nội dung vào nút văn bản là để nút phía sau đọc được, không đồng nghĩa với việc kích hoạt mô hình ngôn ngữ bên trong nút. Khi trợ lý đã viết xong văn bản thì ghi thẳng vào, không cần chạy tạo lại. Dùng `getCanvasNodes` với `fields: ["data"], dataKeys: ["textPath"]` để lấy đường dẫn tệp nội dung rồi đọc tệp thực tế để đối chiếu; khi cần xem nội dung đang ở bộ nhớ thì đọc theo từng đoạn qua `path: ["outputs", "text", "value"]`. Chi tiết mặc định không kèm nội dung không có nghĩa là nút đang trống; không đoán đường dẫn hay tự sửa tệp trực tiếp thay cho hàm của nút.

Tệp hoặc mô hình của nút mới tạo có thể vẫn đang khởi tạo. Khi gặp thông báo lỗi rõ ràng kiểu "chưa tải xong", giữ nguyên nút đó, xử lý các phần độc lập trước rồi thử lại sau khi khởi tạo xong; không xóa đi tạo lại và không nhầm lẫn giữa chưa tải xong với việc thật sự chưa cấu hình mô hình.

Nhập tài nguyên bắt buộc phải dùng tệp đang tồn tại và đọc được. Tên ảnh, mô tả hay câu lệnh chờ tạo đều không phải tệp hình ảnh. Nếu media đã có sẵn trên bảng vẽ thì tái sử dụng trực tiếp; nếu thiếu khả năng nhập thì nêu rõ hạn chế đó, không dùng đường dẫn văn bản để giả làm đầu ra media.

## 3. Kết nối theo phụ thuộc đầu vào, không nối theo thứ tự quy trình

Đọc cổng thực tế ở cả hai đầu trước rồi mới dùng `connectNodes` nối cổng đầu ra với cổng đầu vào tương thích. Lấy ID và loại cổng từ thông tin nút mới nhất. Mỗi đường nối phải trả lời được câu hỏi: "Nút phía sau sẽ dùng nội dung gì của nút phía trước?"

- Văn bản được nối vào sẽ bị ghép nguyên đoạn làm ngữ cảnh cho câu lệnh, vì vậy không được nối kịch bản hay bảng phân đoạn vào nút tạo chỉ để trang trí. Trợ lý đọc kịch bản đầy đủ trước, rồi chuyển thể nguyên văn đoạn đó cùng toàn bộ cảnh quay nội bộ vào câu lệnh đích; kịch bản vẫn là nguồn nội dung.
- Nút tạo ảnh dùng để chuẩn bị tài nguyên; nút video nối trực tiếp các tài nguyên đã duyệt và dùng câu lệnh đa tham chiếu mô tả cả phân đoạn; không lấy một ảnh phong cách thay cho tài nguyên nòng nọc, ếch hay ao nước, và không biến ảnh ba góc nhìn nhân vật thành ba nhân vật đứng cạnh nhau trong video.
- Ảnh phong cách chỉ dùng cho bảng màu, nét vẽ hoặc chất liệu đã duyệt; ảnh nhân vật cố định nhận diện ngoại hình; ảnh bối cảnh cố định không gian môi trường; ảnh đạo cụ cố định hình dáng đồ vật. Tham chiếu video, âm thanh chỉ thêm vào khi tác vụ thực sự cần và nút đích có hỗ trợ, không nối máy móc toàn bộ tài nguyên.
- Mọi media thực sự được dùng đều phải ghi rõ `{{ref N}}`, tên tài nguyên và công dụng cụ thể trong câu lệnh; không chỉ nối dây suông hoặc viết kiểu "nếu có ảnh tham chiếu đính kèm". Khi có nhiều nhân vật phải nêu rõ ai làm gì, không để mô hình tự đoán mối tương ứng.
- Ảnh tham chiếu thông thường không tự động trở thành khung đầu hay khung cuối. Ràng buộc khung đầu/cuối đòi hỏi cấu hình thực tế có hỗ trợ chế độ đó và đúng thứ tự, không thể chỉ viết "làm khung đầu" trong câu lệnh rồi báo đã thiết lập xong.
- Nối dây trước, sau đó dùng `getCanvasEdges` với `nodeIds: [ID đích], direction: "incoming"` đọc phân trang đủ toàn bộ cạnh đi vào nút đích. Dùng `getCanvasNodes` với `fields: ["data"], dataKeys: ["referenceOrder"]` đọc thứ tự sắp xếp ở nút đích, dùng `fields: ["ports", "outputs"]` đọc theo lô các nút nguồn để đối chiếu đúng số thứ tự tham chiếu, cuối cùng mới gọi `node:setPrompt` cho nút đích. Chi tiết mặc định không trả về các trường này; cả phân trang lẫn dữ liệu bị cắt ngắn đều phải bổ sung theo [quy tắc đọc bảng vẽ](../SKILL.md#đọc-bảng-vẽ). Văn bản và media dùng chung chuỗi đánh số, không được mặc định ảnh đầu tiên luôn là tham chiếu 1. Khi chưa xác định chắc chắn số thứ tự thì không đoán và không chạy tạo; mỗi khi nối lại dây, xóa hoặc đổi thứ tự phải đối chiếu lại.
- Hai nút video nối tiếp nhau về mặt nội dung không bắt buộc phải nối dây. Chỉ nối khi phân đoạn sau thật sự dùng video của phân đoạn trước làm đầu vào tham chiếu hoặc nối tiếp và nút đích có hỗ trợ; thứ tự dựng phim ghi ở tên nút, vị trí sắp xếp hoặc phần mô tả.

Các nút tích hợp hiện tại thu thập cạnh đầu vào hợp lệ theo cổng vào đích (thường là `in`). Khi có `data.referenceOrder[ID cổng]`, thứ tự lấy theo các khóa trong đó với định dạng `encodeURIComponent(JSON.stringify([source, sourceHandle]))`; các mục chưa liệt kê xếp tiếp theo thứ tự cạnh đi vào; nếu không có cấu hình sắp xếp thì giữ nguyên thứ tự cạnh vào. Mục thứ N trong danh sách chính là `{{ref N}}`. Đây là căn cứ để đối chiếu, không phải giao diện để trợ lý tự sửa trực tiếp dữ liệu nút.

Phần mở đầu câu lệnh dùng đúng `{{ref N}}` thực tế để định nghĩa chủ thể, bối cảnh, đạo cụ và đặc điểm ổn định; tiếp theo lần lượt theo đúng số cảnh gốc của đoạn viết hành động & không gian, một chuyển động máy quay chính, lời thoại đầy đủ và âm thanh; cuối cùng ghi phong cách đã duyệt và các ràng buộc cần thiết. Cách viết và ví dụ nhiều cảnh hoàn chỉnh xem tại [Hướng dẫn sản xuất](../../script/references/productionGuide.md). Không được dùng một câu chung chung như "tham chiếu nòng nọc và ao, bơi về phía ếch" thay cho cả mạch diễn biến và từng cảnh quay, cũng không chỉ vì đã có thẻ tham chiếu mà khẳng định mô hình đã tuân thủ chính xác.

Nội dung đầu vào dùng để tạo phải ở trạng thái sẵn sàng. Có thể dựng sẵn liên kết phụ thuộc và điền câu lệnh ở nút sau trước, nhưng đầu ra rỗng hoặc ảnh chưa tạo xong không được dùng làm tham chiếu sẵn sàng để chạy nút sau.

## 4. Kiểm tra khả năng hiện tại trước khi kích hoạt tạo

Đọc câu lệnh thực tế, cấu hình hiện tại và các tài nguyên đã nối của nút tạo; trình bày trước đối tượng & số lượng cần tạo lần này, mô hình, tỷ lệ/độ phân giải/thời lượng video, toàn văn câu lệnh cùng danh sách tham chiếu, đồng thời thông báo sẽ phát sinh chi phí rồi hỏi người dùng có đồng ý tiêu tốn tài nguyên tính toán để tạo hay không; chỉ gọi hàm tạo sau khi được đồng ý rõ ràng. Nếu không có báo giá tin cậy thì ghi rõ chi phí chưa xác định. Quy tắc này áp dụng cả cho ảnh đơn, biến thể và bản mẫu; một lô cụ thể có thể xác nhận một lần, còn phần bổ sung vượt phạm vi đã duyệt, tạo lại hoặc thử lại có thể tính phí phải xác nhận lại. Việc người dùng duyệt thiết kế nội dung hay bảo trợ lý tiếp tục không đồng nghĩa với việc phê duyệt lệnh tạo tốn phí chưa được nêu rõ. Khi người dùng chỉ yêu cầu dựng bảng vẽ hoặc sửa câu lệnh thì không tự động chạy tạo.

Mô hình, tỷ lệ, độ phân giải, chế độ, thời lượng và tùy chọn âm thanh phải khớp với nội dung người dùng đã xác nhận. Khi cần kiểm tra, gọi `node:getConfig` của nút đó để xem cấu hình hiện tại và khả năng mô hình hỗ trợ; giữ nguyên cấu hình người dùng đã duyệt và đáp ứng yêu cầu, không đổi mô hình khi chỉ chỉnh sửa thông thường. Khi không chỉ định nhà cung cấp, mặc định chọn theo thứ tự công cụ trả về mô hình Toonflow thực sự khả dụng và hỗ trợ đủ đầu vào, phiên bản cùng thông số cần thiết (mô hình mặc định nút tự điền không tính là do người dùng chỉ định); nếu không có mô hình Toonflow phù hợp thì giải thích và xác nhận nhà cung cấp hoặc mô hình thay thế. Khi video chưa chốt mô hình sản xuất, chọn khả năng đa tham chiếu Seedance 2.0/2.5 thực sự có sẵn theo lộ trình đã duyệt, không giả định hỗ trợ đủ loại tài nguyên, số lượng và thông số chỉ vì tên giống nhau. Viết "9:16" trong câu lệnh không biến nút `16:9` thành video dọc, viết "6 giây" cũng không ghi đè thời lượng thực tế `4` giây.

Khi cần điều chỉnh, dùng hàm `node:setConfig` thực tế để chỉ thay đổi các tùy chọn cần thiết cho lần này, căn cứ tham số và phạm vi hỗ trợ theo mô tả hàm cùng `node:getConfig`; khi đổi mô hình phải truyền cả nhà cung cấp và mô hình. Việc đổi cấu hình không kích hoạt tạo; đối chiếu kết quả đã có hiệu lực rồi mới gọi hàm tạo theo phạm vi đã duyệt. Chỉ khi nút đích thật sự không hỗ trợ chỉnh cấu hình qua công cụ mới chỉ rõ nút cụ thể và mục cần chỉnh để người dùng tự thao tác. Không nhồi tham số vào `node:setPrompt`, không tự sửa tệp JSON bảng vẽ hay chuyển sang công cụ media khác để né xung đột.

Nút chỉ tự điền giá trị mặc định cho các mục chưa thiết lập hoặc không tương thích: ảnh dùng độ phân giải thấp nhất mô hình hỗ trợ và tỷ lệ mặc định `16:9`; video dùng thời lượng ngắn nhất hỗ trợ cùng độ phân giải thấp nhất tương ứng, trong các tỷ lệ tổ hợp đó hỗ trợ ưu tiên `9:16`, sau đó chọn tỷ lệ khả dụng đầu tiên; âm thanh mặc định bật và tuân theo khả năng âm thanh của mô hình. Không để giá trị mặc định ghi đè thiết lập hợp lệ đã có và không tự hạ cấu hình cao hơn mà người dùng đã duyệt xuống mức mặc định thấp nhất.

Triển khai theo đúng chuỗi phụ thuộc đã duyệt: Kịch bản đầy đủ → Tài nguyên nhân vật/bối cảnh/đạo cụ → Tách phân đoạn & câu lệnh đa tham chiếu cho từng đoạn → Bản mẫu phân đoạn → Các phân đoạn còn lại được phê duyệt. Bảng kế hoạch ghi thời lượng, còn câu lệnh Seedance chính thức mặc định sắp theo số cảnh thay vì ghi mốc giây tuyệt đối. Tái sử dụng tài nguyên đã có, không thêm khung hình chính cho từng cảnh và không gửi tạo lặp lại trên cùng một nút.

Khi yêu cầu thất bại, đọc kỹ lỗi và kiểm tra tham số hiện tại trước. Có thể sửa lỗi định dạng tham số rõ ràng trong phạm vi thông số đã duyệt; không được tự ý hạ độ phân giải, rút ngắn thời lượng, đổi mô hình/chế độ, xóa tham chiếu hay đổi cài đặt âm thanh chỉ để "chạy cho qua". Mọi thay đổi như vậy phải giải thích tác động và hỏi ý kiến người dùng trước. Nếu chưa tìm ra nguyên nhân của lỗi lặp lại thì dừng lại, không liên tục thử các phương án sản xuất khác nhau.

## 5. Tách biệt giữa bắt đầu chạy nền và hoàn thành

Ghi lại đầu ra hiện có của nút trước khi khởi chạy. Sau khi hàm tạo trả về "đã bắt đầu", bước hiện tại mới chỉ là đã gửi yêu cầu; không vội báo đã có sản phẩm mới và cũng không gọi lại cùng hàm tạo đó để chờ kết quả.

- Ưu tiên dùng cơ chế thông báo hoàn thành, chờ hoặc truy vấn trạng thái mà công cụ thực sự cung cấp. Nếu hiện chưa có hàm tra cứu trạng thái tin cậy, không bịa hàm truy vấn và không coi việc nút vẫn tồn tại hay đầu ra cũ vẫn hiển thị là đã thành công.
- Có thể làm trước các phần văn bản và cấu trúc không phụ thuộc kết quả này, rồi đọc lại bảng vẽ để kiểm tra đầu ra. Khi tạo lại, đầu ra cũ không phải bằng chứng lần này đã xong; cần có kết quả mới hoặc bằng chứng hoàn thành rõ ràng và xác nhận tệp media đọc được.
- Chỉ khởi chạy nút sau khi kết quả đầu vào đã thật sự sẵn sàng và người dùng đã duyệt hiệu quả giai đoạn này; đánh giá tự thân của trợ lý không thay thế được bước nghiệm thu của người dùng. Khi chưa có kết quả mới và chưa xác nhận được trạng thái, đánh dấu là đang chờ hoàn thành, giữ nguyên cấu trúc & liên kết đã dựng, không truy vấn lặp liên tục hay gửi trùng yêu cầu.
- Tác vụ tạo media hiện do nút nắm giữ nên việc gỡ tải (unload) có thể làm hủy tác vụ. Trong khi đang tạo, không chuyển bảng vẽ, không xóa hoặc tạo lại nút đang chạy chỉ để dọn dẹp; nếu muốn sắp xếp thì chỉ di chuyển vị trí trong cùng bảng vẽ.
- Nếu lượt này mới chỉ đổi câu lệnh thì media đang hiển thị vẫn là bản cũ; khi báo cáo cần phân biệt rõ trạng thái đã sửa câu lệnh và trạng thái đã tạo mới, không nhận nhầm ảnh cũ là kết quả sau khi sửa.
- Sửa câu lệnh trong lúc tác vụ tạo đang chạy sẽ không làm thay đổi yêu cầu đã gửi; muốn thay đổi có hiệu lực ở lần tạo tiếp theo, hãy chờ tác vụ hiện tại kết thúc hoặc hủy bằng chức năng dừng thực tế. Dừng cuộc trò chuyện cũng không đồng nghĩa với dừng tác vụ chạy nền của nút.

## 6. Ví dụ: Ba cảnh quay tạo thành một phân đoạn video

Giả sử kịch bản ngắn hoàn chỉnh đã được duyệt là: "Lâm Ninh đẩy cửa bước vào phòng, phát hiện lá thư trên bàn, xé phong bì rồi khựng lại", không có lời thoại. Dung lượng mô hình thực tế đáp ứng được chuỗi sự kiện liên tục này; loại nút, ID và cổng vẫn phải lấy từ công cụ hiện tại.

1. Trích xuất Lâm Ninh, căn phòng và lá thư từ kịch bản, tái sử dụng tài nguyên đạt chuẩn đã có; phần còn thiếu tạo theo quy chuẩn ảnh tài nguyên, trình bày bảng tham chiếu nhân vật, ảnh bối cảnh không có người và ảnh đạo cụ rồi chờ xác nhận.
2. Đặt chuỗi sự kiện liên tục này thành "Cảnh 01 · Phân đoạn 01", bên trong bố trí 3 cảnh quay: trung cảnh bám theo bước vào phòng, cận cảnh phát hiện lá thư, trung cận tĩnh quan sát phản ứng sau khi mở thư. Cả 3 cảnh quay đều nằm chung trong một câu lệnh video của phân đoạn này.
3. Chỉ tạo một nút "Cảnh 01 · Phân đoạn 01 · Video", nối 3 tài nguyên thực vào, đối chiếu thứ tự tham chiếu, viết câu lệnh 3 phần gồm định nghĩa tài nguyên, hành động/âm thanh môi trường đầy đủ của cả 3 cảnh quay và ràng buộc phong cách. Không nối trực tiếp nút văn bản kịch bản vào nút video, không vẽ thêm 3 ảnh phân cảnh riêng cho mở cửa, lá thư và phản ứng.
4. Kiểm tra mô hình, chế độ, thời lượng, tỷ lệ khung hình và âm thanh thực tế của nút; trình bày kế hoạch phân đoạn, toàn văn câu lệnh, số lượng và chi phí; chỉ gọi tạo một lần sau khi người dùng phê duyệt rõ phương án tiêu tốn tài nguyên; trình kết quả phân đoạn thực tế và hỏi cần chỉnh gì không. Các phân đoạn khác chỉ làm tiếp trong phạm vi tiêu tốn tài nguyên đã duyệt, không gửi riêng yêu cầu cho từng cảnh quay bên trong.
5. Dùng `fitCanvas` để trình bày kết quả; sắp xếp cục bộ bằng `moveNodes`; chỉ gọi `arrangeCanvas` khi người dùng yêu cầu sắp xếp lại toàn bộ bảng vẽ. Không tự động nối dây giữa nhiều phân đoạn chỉ vì thứ tự thời gian; khi chưa cắt ghép phải nêu rõ là bàn giao từng phân đoạn video.

## 7. Đối chiếu bàn giao bảng vẽ

Sau khi hoàn tất, dùng `getCanvasNodes` / `getCanvasEdges` đối chiếu lại các nút bị ảnh hưởng, văn bản hoặc câu lệnh, các kết nối cục bộ và đầu ra; gọi `fitCanvas` nếu cần để hiển thị phạm vi vừa làm. Kiểm tra cảnh báo cắt ngắn dữ liệu và đọc bổ sung theo từng đoạn `path` khi cần. Không biến bước đối chiếu bàn giao thành thao tác tự sắp xếp lại toàn bộ bảng vẽ; nếu đã gọi `arrangeCanvas` theo yêu cầu người dùng thì góc nhìn đã tự căn chỉnh, không cần sắp xếp lại hay căn khung thêm. Tiêu đề hoặc vị trí nút không thể thay thế cho việc kiểm tra nội dung thực tế.

Báo cáo tách bạch rõ các phần: đã ghi nội dung, đã thiết lập tham chiếu, đã gửi yêu cầu tạo, đã có sản phẩm mới, đã kiểm tra nghiệm thu và đã ghép hoàn chỉnh. Khi chỉ có công cụ tệp thì không được tự sửa thẳng tệp bảng vẽ để giả làm thao tác trực tiếp; nếu thiếu công cụ bảng vẽ thì giữ lại thành quả sáng tạo và nêu rõ cần mở bảng vẽ đích hoặc bật khả năng tương ứng.

## Căn cứ tham khảo

Nguồn công khai của phương pháp sáng tạo xem tại [Thuyết minh nguồn tham khảo sản xuất](../../script/references/sources.md). Khi thao tác chỉ sử dụng sổ tay này, các hướng dẫn sản xuất cục bộ đã cài đặt và giá trị trả về thực tế từ công cụ, không cần truy cập tài liệu bên ngoài.
