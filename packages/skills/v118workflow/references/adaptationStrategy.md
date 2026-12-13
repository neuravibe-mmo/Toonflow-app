# Chiến lược chuyển thể

Giai đoạn này chuyển hóa bộ khung câu chuyện đã được xác nhận thành các nguyên tắc chọn lọc và biểu đạt mà biên kịch có thể tuân theo trực tiếp.

## Đầu vào

- Cấu hình dự án, sự kiện theo chương, bộ khung câu chuyện và đề cương phân tập hoàn chỉnh đã được xác nhận.
- Yêu cầu của người dùng về mức độ trung thành với nguyên tác, phạm vi được phép chỉnh sửa, phong cách, nhân vật, kết cục và đối tượng khán giả mục tiêu.
- Chiến lược chuyển thể và biên bản xác nhận hiện có; giữ lại các quyết định vẫn còn hiệu lực.

## Tài liệu bắt buộc đọc trước khi thực hiện

- Bắt buộc đọc các mục "Chọn lọc chuyển thể và thế giới quan", "Chênh lệch thông tin, hook và cú twist", "Phương pháp kiểm duyệt và phân cấp vấn đề" trong [Phương pháp biên kịch](knowledge/scriptCraft.md), xem lại phương pháp về nhân vật và mật độ khi cần.
- Bắt buộc đọc quy tắc chung cùng thể loại chính/phụ đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md), vận dụng các phương pháp giải phóng thông tin, diễn xuất, âm thanh và khoảng lặng của thể loại đó để lập phương án chuyển đổi phương tiện thể hiện cụ thể; không thể chỉ nén gọn lời thoại cho xong.

## Phương pháp thực hiện

1. Đọc lại bộ khung, sự kiện và chiến lược hiện có theo [Thao tác Canvas](canvasOperations.md), kiểm tra trước xem các xác nhận tiền đề đã hoàn tất hay chưa.
2. Đúc kết 3–5 nguyên tắc chuyển thể cốt lõi, mỗi nguyên tắc ghi rõ mức độ ưu tiên, hướng dẫn tích cực và ranh giới không được vượt qua.
3. Nguyên tắc phải phục vụ hạt nhân câu chuyện, động cơ nhân vật và vòng cung nhân vật đã xác nhận, không dùng những câu chung chung như "tăng cường nhịp độ" để thay thế cho cách làm cụ thể.
4. Chuyển hóa phần tự sự, miêu tả tâm lý và thông tin bối cảnh của nguyên tác thành hành động hữu hình, tình huống, lời thoại cần thiết hoặc OS/VO súc tích.
5. Liệt kê các nội dung dự kiến lược bỏ, nén gọn hoặc gộp lại, lý do và tác động đối với tuyến chính, đồng thời đối chiếu khớp từng hạng mục với quyết định của bộ khung.
6. Thiết kế cách thể hiện thế giới quan từng bước: mỗi thiết lập then chốt xuất hiện vào lúc nào, do ai dẫn dắt, khán giả lúc đó cần biết đến mức nào.
7. Duy trì tính nhất quán về ngôn ngữ, hành vi và nhận diện ngoại hình của nhân vật, đồng thời cân nhắc tỷ lệ khung hình, thời lượng và mức độ khả thi khi tạo bằng AI.
8. Khi người dùng yêu cầu trung thành với nguyên tác, chỉ thực hiện các chuyển đổi phương tiện thể hiện đã được cho phép; trường hợp liên quan đến thiết lập mới, gộp nhân vật hoặc thay đổi kết cục thì liệt kê riêng thành hạng mục chờ xác nhận.

## Ghi vào Canvas kịch bản

Vị trí mặc định là `画布/剧本.json` trong không gian làm việc; chiến lược và toàn bộ kịch bản dùng chung Canvas này.

- Cập nhật node "Chiến lược chuyển thể", bao gồm nguyên tắc cốt lõi, quyết định cắt giảm, cách thể hiện thế giới quan và các ràng buộc biểu đạt thị giác.
- Việc chọn lọc áp theo mẫu tri thức xuống đến chương/cảnh nguồn, ba loại mật độ hoặc chức năng thể loại, phương thức thay thế và nhân vật/chi tiết cài cắm chịu ảnh hưởng; thế giới quan ghi rõ lần xuất hiện đầu tiên, bằng chứng hành động, mức độ giải thích, nhân vật neo, điểm nhìn khán giả và phần bổ sung về sau.
- Cập nhật node "Quyết định phương pháp tự sự", ghi lại cụ thể nhịp cảm xúc được áp dụng, chênh lệch mức độ biết thông tin, hành động then chốt/ẩn ý lời thoại, khoảng lặng và ý đồ âm thanh; tương tác phức tạp giữ lại mục tiêu tình tiết, phương án tạo sinh xác nhận riêng theo năng lực hiện tại.
- Khi chỉnh sửa làm ảnh hưởng đến bộ khung đã xác nhận, phải đánh dấu xung đột cụ thể trước và giải thích các node cần điều chỉnh; không được âm thầm ghi đè lên bộ khung.
- Quyết định mới chờ xác nhận phải được gắn nhãn tách biệt với các nguyên tắc đã xác nhận, tránh để quá trình biên kịch sau đó dùng nhầm.
- Việc đọc/ghi và định vị node thực hiện theo [Thao tác Canvas](canvasOperations.md).

Mẫu nguyên tắc cốt lõi:

| Mức ưu tiên | Nguyên tắc | Cách thực hiện cụ thể | Ranh giới phủ định |
|---|---|---|---|
| Cao/Trung bình/Thấp | Vấn đề chuyển thể cần giải quyết | Nhân vật, bối cảnh hoặc cách thức thể hiện tương ứng | Nội dung không được phép lược bỏ hoặc thay đổi |

Mẫu chọn lọc: `Nguồn → Giữ lại/Nén gọn/Gộp/Xóa → Lý do → Tác động đến tuyến chính và vòng cung nhân vật → Số tập tương ứng`.

## Cổng chất lượng và xác nhận

- Mỗi nguyên tắc đều có cách thực hiện cụ thể và ranh giới rõ ràng, đồng thời không trái với yêu cầu của người dùng.
- Các nội dung được đánh dấu giữ lại trong bộ khung không bị chiến lược tự ý lược bỏ; các phần chọn lọc mới thêm vào liệt kê rõ xung đột và phạm vi ảnh hưởng.
- Phần giải thích thế giới quan được tình tiết dẫn dắt một cách tự nhiên, không có thiết lập bắt buộc nào phải dựa vào đoạn giải thích dài dòng mới hiểu được.
- Hành vi nhân vật, tông cảm xúc, chi tiết cài cắm và cú twist nhất quán với bộ khung; không phá vỡ logic nhân quả chỉ để chạy theo sự kịch tính.
- Đối chiếu với phương pháp và điều kiêng kỵ của thể loại đã đọc, kiểm tra xem việc cắt giảm có vô tình xóa nhầm phần mở đường cần thiết, sự lặp lại đời thường, khoảng lặng, phản ứng then chốt hay cái giá nhân tính hay không; mọi phương án thay thế vẫn phải thực hiện trọn vẹn chức năng của cảnh gốc.
- Bố trí hình ảnh và lời thoại phù hợp với tỷ lệ khung hình và thời lượng mỗi tập đã xác nhận, không mặc định chỉ cho phép khung hình dọc hay định dạng phim ngắn cố định.
- Đọc lại chiến lược sau khi ghi, kiểm tra mối quan hệ tương ứng cụ thể với bộ khung, sau đó hiển thị bản tóm tắt và các quyết định còn bỏ ngỏ.
- Chờ người dùng xác nhận rõ ràng rồi mới viết kịch bản; khi có yêu cầu chỉnh sửa, chỉ xử lý nguyên tắc được chỉ định và các nội dung chịu ảnh hưởng của nó.

Sau khi xác nhận thì chuyển sang [Kịch bản từng tập](episodeScript.md).

## Căn cứ phiên bản cũ

`data/skills/script_execution_adaptation.md`, `data/skills/script_agent_supervision.md`, `data/skills/script_agent_decision.md`.
