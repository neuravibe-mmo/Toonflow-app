# Khởi tạo dự án và lưu trữ vào thư mục

Đầu vào là mục tiêu của người dùng, tiểu thuyết/câu chuyện/kịch bản hiện có, dự án hiện tại và thư mục Canvas. Đầu ra được ghi vào Canvas kịch bản duy nhất; bước này xác nhận phạm vi dự án và điểm lưu trữ, không tạo diễn biến cốt truyện hay media.

## Xác nhận phạm vi sản xuất

Trước tiên đọc các tệp thực tế và Canvas hiện có, chỉ bổ sung các mục chưa rõ gồm tên dự án, số tập mục tiêu, số tập xử lý lần này, thời lượng mỗi tập, phạm vi nguồn, tỷ lệ khung hình, thể loại câu chuyện và phong cách mỹ thuật. Các chương nguyên tác bắt buộc phải tồn tại; không thể thực thi trực tiếp "Chương 1–10" trên đầu vào chỉ có 8 chương. Khi người dùng chưa biết cách chia tập, trước tiên đọc phần tóm tắt nguồn, đưa ra phương án có căn cứ để họ lựa chọn.

Điểm ngắt trả phí chỉ xác nhận khi người dùng có kế hoạch làm phim ngắn thương mại, các dự án khác ghi "Không áp dụng". 150 chữ/phút là quy chuẩn ước lượng thô của việc hoạch định kịch bản bản cũ, không phải cam kết về thời lượng; khi làm Storyboard quay chụp vẫn cần tính lại thời gian dựa trên lời thoại, khoảng dừng và động tác. Kịch bản đã có sẵn chỉ cần đối chiếu phạm vi, tính đầy đủ và trạng thái chốt bản cuối, không ép buộc viết bù giai đoạn chuyển thể.

Model hình ảnh/video trước tiên ghi nhận lựa chọn sẵn có của người dùng; đến trước khi tạo sinh lần đầu mới đối chiếu năng lực thực tế của node hiện tại và xác nhận tham số, không mặc định trước nhà cung cấp hay ép buộc `Seedance`. Khi chỉ cần kịch bản hoặc asset, không khởi chạy các giai đoạn sản xuất không liên quan ở phía sau.

## Chọn kiến thức sử dụng cho dự án này

Đọc phần hướng dẫn lựa chọn và các mục phù hợp với ý định của người dùng trong [Loại hình tự sự](knowledge/narrativeGenres.md) và [Phong cách mỹ thuật](knowledge/visualStyles.md). Bản cũ tách chúng thành sổ tay đạo diễn và sổ tay mỹ thuật, Skill này vẫn ghi nhận tách biệt như vậy: loại hình tự sự phụ trách việc nhả thông tin, nhịp điệu, diễn xuất và mục đích góc máy; phong cách mỹ thuật phụ trách hình thái, chất liệu, màu sắc, ánh sáng và chất cảm chuyển động.

Khi đã có sẵn thể loại hoặc ảnh tham chiếu được chỉ định thì kế thừa nguyên vẹn, không bắt người dùng chọn lại từ đầu từ danh sách mẫu sẵn. Khi cần đề xuất, dùng cảnh cụ thể từ nguồn để giải thích lý do chọn, ví dụ trinh thám giật gân dùng thông tin cục bộ và manh mối có thể truy ngược, đất sét dùng chất liệu thủ công và nhịp dừng-khởi có trọng lượng; đề xuất thể loại chính/phong cách chính cùng các hướng bổ trợ cần thiết, chờ người dùng xác nhận. Với thể loại/phong cách vẽ tùy chỉnh thì dùng phương pháp chung gần nhất và ghi rõ điểm sai lệch, không được giả nhận kho cũ có sẵn mẫu cài đặt đó.

Lưu vào "Cấu hình dự án" theo mẫu `Loại hình tự sự và mục kiến thức tương ứng / Phong cách mỹ thuật và mục kiến thức tương ứng / Điểm chính áp dụng thực tế / Ghi đè tùy chỉnh của người dùng / Hạn chế của mẫu cũ không áp dụng`. Các giai đoạn sau đọc lại các quyết định này, rồi vào tệp kiến thức lấy phương pháp cụ thể mà giai đoạn hiện tại cần; việc chọn phong cách vẽ không đồng nghĩa với cấp quyền thiết kế lại ngoại hình của asset đã có.

## Thiết lập thư mục Canvas

Trước tiên đọc [Thực thi Canvas](canvasOperations.md), liệt kê các Canvas và thư mục hiện có. Mặc định là `画布/剧本.json`, `画布/资产.json`; Canvas từng tập đặt tại `画布/分集/第001集.json` theo tiến độ thực tế, không tạo sẵn toàn bộ các tập.

- Tái sử dụng Canvas đã có và đúng mục đích; Canvas trùng tên nhưng khác nội dung phải kiểm chứng trước, không ghi đè.
- Dự án mới lần đầu tạo hai Canvas trống cho kịch bản và asset; nếu lần này chỉ làm kịch bản thì Canvas asset có thể đợi đến giai đoạn asset mới tạo. Tạo tuần tự từng cái, ghi lại ID trả về, không được chuyển đổi song song.
- Khi công cụ hiện tại chưa thể tạo mới bên trong thư mục hoặc điều phối di chuyển Canvas, trước tiên liệt kê vị trí hiện tại và vị trí đích của các Canvas trống đã tạo cho người dùng, rồi mời họ tạo thư mục và đưa vào đúng vị trí thông qua cây tệp của workspace. Giải thích rõ giới hạn xuất phát từ năng lực công cụ hiện tại; sau khi người dùng phản hồi hoàn tất và mở lại Canvas đích, mới đối chiếu lại danh sách tệp và ID Canvas.
- Quy trình đưa vào đúng thư mục tương tự cũng áp dụng khi lần đầu bước vào sản xuất mỗi tập. Khi việc đưa vào đúng thư mục chưa hoàn tất thì không được bắt đầu điền vào Canvas đó hoặc ghi trạng thái lưu trữ thư mục là đã hoàn thành. Không dùng `write` để tự ghép JSON của Canvas, không đưa dấu gạch chéo vào `addCanvas.name`.
- Tệp tư liệu do host lưu tại vị trí trả về. `画布/资产.json` là Canvas quản lý asset, không phải thư mục chứa ảnh tạo ra; không di chuyển tệp trong `assets/` để bắt chước cấu trúc thư mục Canvas.

## Đầu ra trên Canvas

Tạo hoặc cập nhật các node văn bản sau trên Canvas kịch bản:

| Node | Nội dung |
| --- | --- |
| Cấu hình dự án | Tên tác phẩm, loại hình/đường dẫn đầu vào, phạm vi nguồn, số tập toàn phim và đợt này, thời lượng mục tiêu, tỷ lệ khung hình, phong cách tự sự/mỹ thuật và kiến thức áp dụng, ràng buộc thương mại phù hợp |
| Chỉ mục Canvas | Mục đích, đường dẫn tương đối thực tế, ID Canvas mới nhất; chỉ thêm vào sau khi Canvas từng tập đã tồn tại, không điền ID hư cấu |
| Ghi chép giai đoạn | Phạm vi đợt này, giai đoạn đã có/căn cứ xác nhận, điểm dừng hiện tại, tư liệu chờ bổ sung, bước tiếp theo |

Khi đã có sẵn tệp ngoài hoặc kịch bản hoàn chỉnh đã chốt bản cuối được cung cấp trong hội thoại, sau khi đưa thư mục vào đúng vị trí thì **ghi nguyên văn vào các node văn bản chính thức từng tập của Canvas tổng kịch bản**, ghi nhận nguồn gốc ban đầu và căn cứ chốt bản của người dùng, sau đó đọc lại toàn bộ nội dung chính. Nếu đã có node chính thức tương ứng thì đối chiếu và tái sử dụng. Nhánh này không sáng tác lại kịch bản, không yêu cầu làm bù khung xương, cũng không xác nhận lại các nội dung chốt bản mà người dùng đã nêu rõ; các tập không nằm trong phạm vi sản xuất lần này không khởi chạy luồng hạ nguồn.

Ghi dữ liệu qua hàm node, sau đó đọc lại cấu hình và chỉ mục, xác nhận đường dẫn thực tế đã tồn tại và không gộp việc sản xuất nhiều tập vào chung một Canvas. Trình bày cấu hình, thư mục và bước tiếp theo để người dùng xác nhận. Sau khi xác nhận, trường hợp có đầu vào tiểu thuyết thì đi vào [Nguồn và sự kiện chương](sourceEvents.md), trường hợp đã có sẵn kịch bản hoàn chỉnh chốt bản cuối thì sau khi ghi xong node chính thức xuống đĩa sẽ đi vào [Asset cơ bản](baseAssets.md) hoặc giai đoạn sản xuất được chỉ định.

Nguồn: v1.1.8 `data/skills/script_agent_decision.md`, `src/routes/project/addProject.ts`. Cách tổ chức Canvas và thư mục là quy ước chuyển đổi của Skill này, không phải cấu trúc lưu trữ của phiên bản cũ.
