# Thiết kế tài nguyên

Giới hạn tối đa về tính nhất quán của video do tài nguyên (asset) quyết định, không phải do Prompt quyết định. Tài liệu này quy định: **những gì đáng làm thành tài nguyên, cách suy luận thiết kế từ kịch bản, cách thiết kế bảng tham chiếu (sheet), cách phân chia vai trò ảnh tham chiếu, cách kiểm thử và cách chỉnh sửa**.

Tài nguyên chỉ phụ trách màu gốc và bề mặt: màu sắc và chất liệu vốn có của trang phục, tóc lông, tường vách, đạo cụ; ánh sáng chiếu vào và chỉnh màu trong từng cảnh quay không thuộc phạm vi tài nguyên.

Trường hợp không cần đọc tài liệu này: tài nguyên hiện có đã đủ dùng để tái sử dụng trực tiếp; cảnh đơn, không dùng ảnh tham chiếu, không cần nhất quán xuyên suốt các cảnh; thuần tạo video từ văn bản (Text-to-Video). Phương pháp này không yêu cầu bổ sung tiểu sử nhân vật, sách concept, cũng không vẽ những góc nhìn không dùng đến.

## 1. Nhận diện: Những gì cần làm thành tài nguyên

**Chỉ làm khi đáp ứng đồng thời ba điều kiện**: thực sự xuất hiện trong khung hình, tham gia vào hành động hữu hình, cần tái sử dụng hoặc tham chiếu riêng.

Không tách riêng thành tài nguyên: người hoặc vật chỉ được nhắc đến trong lời thoại; vật trang trí ngẫu nhiên, người qua đường làm nền; nhân vật chỉ có giọng nói (chỉ giữ danh tính giọng nói, không tạo chân dung); biểu cảm thoáng qua, quay người, cận cảnh cục bộ.

- **Đạo cụ then chốt được xác định theo công dụng, không phải theo động tác.** Một chiếc cốc được nhấc lên không tự động trở thành tài nguyên; chỉ khi kịch bản dựa vào nó để truyền đạt thông tin, kích hoạt sự kiện hoặc hoàn thành tương tác then chốt, và về sau còn dùng lại, thì mới làm.
- **Khi nào cần tạo biến thể**: thay trang phục, vết thương kéo dài, hư hỏng/bẩn rõ rệt, biến đổi cơ thể, mất vật dụng cố định — chỉ những thay đổi ảnh hưởng đến việc nhận diện về sau mới tạo biến thể. Ghi lại dọc theo kịch bản theo dạng "Trạng thái ban đầu → Sự kiện kích hoạt → Trạng thái mới → Khoảng duy trì". Cảm xúc nhất thời không tạo biến thể.
- **Khi nào cần tách riêng địa điểm**: cùng một địa điểm được dùng nhiều lần, góc lấy khung hình lại gần hơn, nhân vật di chuyển qua lại giữa các khu vực thì chỉ cần một bản gốc không gian (spatial master) kèm các tiểu khu vực; chỉ ghi nhận trạng thái riêng khi thực sự xảy ra hư hại, dịch chuyển bài trí hoặc thay đổi thời tiết. Không gộp gượng ép chỉ vì cùng thuộc một tòa nhà, cũng không làm lại từ đầu chỉ vì đổi góc máy.
- **Nhóm nhân vật phải phân cấp trước**: một nhân vật vô danh, một nhóm nhỏ có số lượng xác định, hay một đám đông số lượng lớn. Số lượng nhân vật trong kịch bản và số lượng mẫu thiết kế phải ghi tách riêng.
- **Nhân vật xuất hiện trong một tập**: người chỉ xuất hiện trong một tập phim, có lộ mặt và có diễn xuất, không đưa vào thư viện tài nguyên dùng chung. Nếu xuất hiện xuyên suốt từ hai phân đoạn trở lên, làm một ảnh tham chiếu riêng cho tập đó (đặt tên kèm số tập, ví dụ "Khách hàng - Tập 1") để đảm bảo các phân đoạn này giữ cùng một khuôn mặt; nếu chỉ xuất hiện trong đúng một phân đoạn, không tạo ảnh mà mô tả rõ ngoại hình bằng văn bản trong Prompt. Số lượng phân đoạn xuất hiện phải chờ chia phân đoạn xong mới đếm: nếu bảng tài nguyên được lập trước khi chia phân đoạn, nhân vật một tập tạm ghi "Chờ chốt sau khi chia phân đoạn", sau khi chia xong quay lại bảng tài nguyên sửa theo số phân đoạn thực tế, không để lại trạng thái "Chờ chốt". Nhân vật còn tiếp tục xuất hiện ở các tập sau không tính là nhân vật một tập, mà làm theo quy chuẩn nhân vật thường trực.
- **Các dãy số xuất hiện trong khung hình**: số điện thoại, biển số xe, số nhà, số tòa nhà, mã đơn hàng khi lên hình phải dùng thống nhất một cách viết xuyên suốt toàn phim từ kịch bản, bảng tài nguyên đến Prompt; viết bằng chữ và viết bằng chữ số Ả Rập cũng tính là hai cách viết khác nhau ("bốn không ba" và "403"), phải chọn một.
- **Nhân vật giọng nói**: nhân vật chỉ xuất hiện dưới dạng lồng tiếng ngoài hình (`OS`) hoặc dẫn chuyện (`VO`), giữ lại danh tính giọng nói, trích dẫn lời thoại và mô tả chất giọng (độ tuổi và giọng vùng miền, cao độ và âm sắc, tốc độ nói và cách nhả chữ, biến chuyển cảm xúc). Có lời thoại không đồng nghĩa bắt buộc phải có mẫu âm sắc bên ngoài: khi model hỗ trợ giọng nói gốc, chỉ cần dùng mô tả chất giọng bằng văn bản đã xác nhận là đủ.

## 2. Kiểm kê và Bảng tài nguyên

Khi kiểm kê, tiện tay làm luôn bốn việc: gộp các tên gọi khác nhau của cùng một danh tính; ghi lại xuất xứ (cảnh, sự kiện, phân đoạn) và phạm vi áp dụng; đánh dấu phần nào đã có trong nguyên tác, phần nào là đề xuất bổ sung; đánh dấu ảnh cũ nào sẵn có dùng được. Ảnh cũ nếu rõ ràng, đọc được đúng đặc điểm và đủ dùng thì tái sử dụng trực tiếp, không vẽ lại chỉ để đồng nhất bố cục. Không thể chỉ chuẩn bị xong cho phân đoạn đầu tiên rồi tuyên bố cả phim đã đầy đủ tài nguyên.

Bảng tài nguyên có thể gộp vào tài liệu sản xuất hiện có, mỗi mục tối thiểu phải có các trường sau:

| Trường | Nội dung |
|---|---|
| Mã định danh và tên | ID ổn định, tên gọi |
| Loại và trạng thái | Nhân vật / Bối cảnh / Đạo cụ; bản gốc hoặc biến thể |
| Xuất xứ và phạm vi | Cảnh, sự kiện, phân đoạn hoặc mục đích thiết kế chỉ định |
| Điểm neo và mục giữ cố định | Điểm neo ngoại hình hoặc cấu trúc; phần bắt buộc giữ nguyên, phần cho phép thay đổi |
| Tệp hiện có | Đường dẫn thực tế; nếu thiếu ghi là thiếu |
| Hướng xử lý đợt này | Tái sử dụng / Bổ sung ảnh / Tạo biến thể |
| Trạng thái | Chờ thiết kế / Chờ tạo ảnh / Chờ nghiệm thu / Đã áp dụng |

Mỗi mục thiết kế cô đọng thành một câu: **danh tính đối tượng, điểm neo nhận diện, quan hệ cấu trúc, trạng thái hiện tại, phạm vi cho phép thay đổi**. Quá trình suy luận giữ lại trong mục tài nguyên, không nhồi nguyên đoạn vào Prompt tạo ảnh.

## 3. Thiết kế: Suy luận từ dữ kiện kịch bản

Điểm khởi đầu không phải là "điền kín mọi trường ngoại hình cho từng người", mà là **khán giả cần nhận ra điều gì, nhân vật thực tế phải làm gì**. Triển khai theo ba tầng:

| Tầng | Tìm từ tài liệu gốc | Cách sử dụng |
|---|---|---|
| Dữ kiện | Độ tuổi, ngoại hình, trang phục, đồ vật, vết thương, không gian, sự kiện đã viết rõ | Kế thừa trực tiếp, ghi rõ xuất xứ |
| Ràng buộc | Thời đại, vùng miền, chất liệu thể hiện, quan hệ thân phận, phương thức hành động, giới hạn năng lực | Loại trừ các phương án không tương thích, không tự ý bịa thêm tiểu sử mới |
| Đề xuất | Đường nét khối dáng, cấu trúc, phối màu, chất liệu bắt buộc bổ sung để dễ nhận diện, hành động hoặc sản xuất | Ghi rõ là đề xuất kèm lý do, không thêm năng lực, bí mật hay manh mối kịch bản mới |

Mỗi chi tiết thiết kế giữ lại một câu căn cứ ("Vạt áo ngắn: thuận tiện cho cảnh leo trèo đã viết trong kịch bản, đề xuất").

### Nhân vật

Trước tiên dùng một câu nói rõ chức năng của nhân vật trong phân cảnh hiện tại ("Chịu trách nhiệm dẫn đường, nhưng lại không chịu giao chìa khóa"), không lấy tiêu chí người tốt hay kẻ xấu để quyết định ngoại hình. Sau đó suy luận theo trình tự, bước sau phải giải thích được cho bước trước:

1. **Nhu cầu hành động**: cần chạy, leo trèo, ẩn nấp, ngồi lâu hay thao tác tinh vi; vạt áo, cổ tay áo, giày dép, vị trí mang đồ có đáp ứng được không
2. **Nhận diện từ xa**: tỷ lệ, đường nét tổng thể (silhouette), kiểu tóc hoặc đặc điểm vùng đầu, có nhận ra được ở các cỡ cảnh thường dùng không
3. **Nhận diện từ gần**: một lượng nhỏ đặc điểm ổn định trên gương mặt, bề mặt da hoặc tóc lông; không dùng cách chồng chất trang sức và sẹo để tạo danh tính
4. **Thân phận và môi trường**: tầng lớp trang phục, kỹ nghệ chế tác, dấu vết sử dụng phải khớp với thời đại, lối sống và môi trường địa phương
5. **Quan hệ đồng khung hình**: đặt những nhân vật thường đứng chung một khung hình cạnh nhau để xem đường nét khối dáng, tỷ trọng cơ thể, độ sáng tối và mảng màu có bị lẫn vào nhau không
6. **Thích ứng chất liệu thể hiện**: phong cách 2D giữ độ rõ của khối dáng và mảng màu; 3D nhấn mạnh thể tích và sự khác biệt chất liệu; phong cách tả thực xem xét độ tin cậy của đường cắt may và cách đeo mang phụ kiện

Thông thường hãy cải thiện yếu tố ảnh hưởng mạnh nhất đến khả năng nhận diện trước, không cần đồng thời phóng đại khối dáng, tăng độ bão hòa màu và gắn thêm phụ kiện. Tính cách chỉ ràng buộc sự lựa chọn, không đồng nghĩa với đặc điểm cơ thể: thận trọng không nhất thiết phải gầy gò, cứng rắn không nhất thiết phải mặt vuông. Sự căng thẳng, ánh mắt giận dữ, dáng khom lưng tại thời điểm diễn xuất thuộc về phần diễn xuất của cảnh quay, không đưa vào tài nguyên.

- **Nhận diện thân phận trong 3 giây đầu xuất hiện**: nhân vật chính trong phim ngắn nhiều tập và truyện tranh động (motion comic) phải giúp người xem nhận ra hoàn cảnh và thân phận ngay trong 3 giây đầu tiên lộ diện thông qua dáng bóng (silhouette), cảm giác tầng lớp của trang phục, dấu vết nghề nghiệp hoặc một món phụ kiện đặc trưng, không dựa vào thanh phụ đề giải thích.
- **Phân tầng tương phản trong - ngoài theo trạng thái**: khi nhân vật có "thân phận công khai vs lá bài ẩn giấu" hoặc sự tương phản trong - ngoài, bảng trạng thái thường nhật chỉ vẽ ngoại hình của thân phận công khai, tối đa giữ một chi tiết gài cắm tinh tế không lấn át tổng thể (vết chai cũ ở đốt ngón tay, nếp hằn ở cổ tay áo, món đồ cũ lệch tầng lớp); tạo hình sau khi lật bài tạo riêng thành biến thể, không gộp hai lớp thân phận lên cùng một bảng thường nhật.
- **Màu chủ đạo lệch tông trong truyện tranh động, không đưa hiệu ứng vào bảng thường nhật**: truyện tranh động phi tả thực dựa rất nhiều vào màu tóc, mảng màu chính - phụ và dáng bóng để nhận diện nhân vật, màu chủ đạo của các nhân vật thường trực không được trùng nhau; ánh sáng phát ra, khí trường, hiệu ứng khi kích hoạt năng lực để dành cho từng cảnh quay cụ thể hoặc trạng thái biến thể, không vẽ vào bảng nhân vật thường nhật.

**Khi hai người có ngoại hình giống nhau**, trước hết phải giải quyết vấn đề "ai là ai": dùng các khác biệt hữu hình như vóc dáng, trang phục, vị trí đứng để tách bạch hai người, đồng thời khai báo rõ trong cả tài nguyên lẫn Prompt là không trộn lẫn, không hoán đổi. Đây là chỗ dễ bị tráo mặt nhất.

**Động vật** phải thích ứng theo cấu trúc cơ thể và tư thế tự nhiên vốn có, không để việc áp mẫu khiến động vật mọc thêm bộ phận dư thừa.

### Bối cảnh

Phải có **bản gốc không gian (spatial master)** trước rồi mới bàn đến góc lấy khung hình. Bản gốc cố định đầy đủ ranh giới, cấu trúc và mối quan hệ của địa điểm; tiểu khu vực chỉ trích xuất một phần từ trong bản gốc.

1. Liệt kê các hành động bắt buộc phải diễn ra trong cảnh như đi vào, dừng lại, tương tác, rời đi để xác định nhiệm vụ mà không gian phải đảm nhiệm
2. Dùng các điểm neo ổn định để định hình không gian: lối vào, cửa sổ, quầy hàng, cầu thang, ranh giới địa hình; nếu có nhiều cửa ra vào hoặc cửa sổ thì đặt tên phân biệt được
3. Viết rõ quan hệ liền kề, đối diện, thông nhau, chênh lệch độ cao giữa các điểm neo, sau đó mới đặt đồ bài trí thông thường, giữ đúng số lượng và tỷ lệ kích thước cần thiết
4. Kiểm tra tuyến hành động chính: đồ đạc không được chắn mất lối đi bắt buộc, cũng không được tự ý thêm cửa mới chỉ để tiện di chuyển máy quay
5. Đặt tên các khu vực cục bộ trong bản gốc thành tiểu khu vực, ghi rõ ranh giới, cấp cha và các đồ bài trí được kế thừa
6. Khi thực sự xảy ra hư hại, dịch chuyển bài trí hoặc tác động thời tiết thì ghi nhận thành trạng thái riêng; các vật thể nằm ngoài khung hình vẫn tiếp tục tồn tại

Mối quan hệ viết theo điểm neo ("Lối vào đối diện thẳng quầy thu ngân, dưới cửa sổ bên có bàn dài, khoảng cách giữa bàn và quầy đủ để hai người lách qua nhau"), hạn chế dùng trái/phải không có vật quy chiếu. Đổi góc lấy khung hình không được phép biến chiếc bàn dài ban đầu thành bàn tròn chỉ vì lên hình đẹp hơn. **Một bức ảnh chỉ được phép chứa một địa điểm**; khi địa điểm quá rộng, phải khai báo rõ "Đoạn này chỉ xuất hiện phần này trong tổng thể".

### Đạo cụ

1. Trích xuất các công năng đã chốt: khán giả cần nhận ra điều gì, nhân vật bắt buộc sử dụng ra sao, sự thay đổi trạng thái nào thúc đẩy diễn biến sự kiện
2. Suy ngược cấu trúc từ động tác sử dụng: vị trí cầm nắm, cơ chế đóng mở, cách thức liên kết, vùng hiển thị thông tin nhìn thấy được, kích thước cần thiết
3. Chọn chất liệu và kỹ nghệ chế tác phù hợp với thời đại, môi trường và thao tác sử dụng
4. Đặt dấu vết sử dụng ở những vị trí hợp lý: nút hay bấm, mép hay cầm nắm; không rải vết trầy xước đều khắp bề mặt
5. Ghi rõ trạng thái nguyên vẹn và các trạng thái biến đổi cần thiết, các phần còn lại giữ nhất quán

Kiểm tra trước xem đạo cụ đó đã từng xuất hiện trong tạo hình nhân vật hay bài trí bối cảnh chưa, nếu có phải kế thừa cùng một thiết kế. Chỉ ghi mật mã, chữ khắc, con dấu khi kịch bản đã cung cấp sẵn; nội dung bên trong bức thư chưa hé lộ không được để bộ phận mỹ thuật tự ý điền thành đáp án. Mức độ nổi bật của đồ vật phải tuân theo thời điểm tiết lộ, không làm lộ sớm bằng chứng lẽ ra đang phải giấu kín.

### Quần thể / Nhóm nhân vật

Trước hết chốt các điểm chung: thân phận, niên đại trang phục, chất liệu chế tác, dải phối màu, mối quan hệ với nhân vật chính; sau đó chọn ra các mẫu đại diện bao phủ được sự khác biệt thực tế (độ tuổi, vóc dáng, trang phục theo nhiệm vụ). Trong nhóm nhỏ, những ai cần được nhận diện xuyên suốt thì cấp dấu hiệu nhận biết ổn định và tài nguyên cá nhân; với đám đông lớn chỉ định nghĩa dải ngoại hình được phép xuất hiện, không để ba mẫu thiết kế biến thành toàn bộ quân số của kịch bản.

## 4. Thiết kế bảng tham chiếu (Sheet)

Ba loại bảng phụ trách riêng từng việc, trộn lẫn vào nhau sẽ gây nhiễu chéo: **bảng nhân vật chỉ giao nộp danh tính, bảng địa điểm chỉ giao nộp không gian, bảng đạo cụ chỉ giao nộp đồ vật.** Ảnh tài nguyên là tài liệu tham chiếu dài hạn xuyên suốt nhiều cảnh quay, không phải khung hình đầu (`first frame`) của một cảnh quay cụ thể; một bộ tài nguyên chỉ có một phiên bản cố định, mọi cảnh trong toàn phim đều tham chiếu cùng một ảnh đó.

### Bảng nhân vật

Bố cục mặc định: một bảng xếp ngang gồm cận cảnh đầu, toàn thân chính diện, toàn thân góc nghiêng phải 90°, toàn thân mặt sau. Các điểm trọng yếu khi thiết kế:

- Nhiều ô hình trên bảng là cùng một danh tính, cùng một trạng thái, đổi góc nhìn vẫn phải là cùng một người.
- Cận cảnh cung cấp hai tấm: một tấm không biểu cảm, một tấm mỉm cười, **cùng một hàm răng và xương hàm dưới**, nếu không cứ cười lên là đổi thành người khác.
- Phong cách tả thực và 3D dùng nền xám trung tính liền mạch, ánh sáng khuếch tán dịu nhẹ và đồng đều; 2D dùng nền tô phẳng phù hợp với nét vẽ. Không viết từ "studio chụp ảnh" để tránh việc đèn đóm, thiết bị và nguồn sáng chính bị vẽ vào khung hình.
- **Tuyệt đối không dùng ánh sáng viền (rim light) trên bảng tham chiếu.** Vòng sáng đó sẽ bị mang theo vào mọi cảnh quay, khiến nhân vật không còn phản ứng đúng với nguồn sáng thực tế của cảnh nữa.
- **Hai tay để trống.** Đạo cụ sinh ra ngay trên bảng nhân vật sẽ không bao giờ bỏ xuống được; mỗi món đạo cụ là một tài nguyên độc lập.
- Mẹo xử lý cá biệt khi đã xảy ra lỗi tráo mặt: bỏ phần đầu ở các ô toàn thân, để ảnh cận cảnh trở thành nguồn tham chiếu khuôn mặt duy nhất. Mặc định không làm cách này, nếu buộc phải dùng phải ghi rõ ngoại lệ trong phần mô tả bố cục.

### Bảng địa điểm

- Dùng góc nhìn rộng 3/4, không dùng góc chính diện; góc chính diện không đọc được khối thể tích, cứ đổi góc máy là thành căn phòng khác.
- Để lại một điểm neo dễ bám víu (cột trụ, đèn, ghế đặt nghiêng) để có chỗ neo tuyến di chuyển (blocking) của nhân vật.
- **Một logic ánh sáng duy nhất**: một nguồn sáng chính, một hướng đổ bóng.
- Không có người, không có vũ khí; bề mặt chân thực (gỉ sét, vết nứt, băng keo, vết dầu, vết nước).

### Bảng đạo cụ

- Dùng ngôn ngữ ảnh chụp sản phẩm: nền xám trung tính, ánh sáng dịu đều, chất liệu chân thực.
- Chữ viết chỉ có hai cách xử lý hợp lệ: cung cấp chính xác nội dung chữ kèm phông chữ, độ đậm, màu sắc; hoặc ghi rõ là để trống, không nhãn hiệu. Viết mơ hồ kiểu "thêm chữ" sẽ bị nhòe; hễ nhắc tên thương hiệu là sẽ bị vẽ lên vật thể.

### Bảng tham chiếu không quyết định ánh sáng và chỉnh màu của cảnh quay

Bảng tham chiếu chỉ bàn giao danh tính, cấu trúc, màu gốc chất liệu và bề mặt. Kiểu ánh sáng, độ lệch màu, độ sâu trường ảnh trên bảng không được phép kế thừa sang cảnh quay — ánh sáng chụp sản phẩm của bảng đạo cụ không thể làm ánh sáng của bối cảnh. Ánh sáng và chỉnh màu để dành cho từng cảnh quay cụ thể.

### Prompt ảnh ngắn, Prompt video dài

Tài nguyên ảnh là "một ca phẫu thuật", mỗi Prompt chỉ giải quyết một mục tiêu; chỉ có Prompt video mới đưa đầy đủ không gian, ánh sáng và diễn xuất vào. Dùng lối viết Prompt video cho ảnh tài nguyên sẽ làm loãng chỉ dẫn. Tỷ lệ khung hình được quyết định bởi "cần hiển thị trọn vẹn thứ gì": bảng nhân vật phải chứa đủ toàn thân, bảng địa điểm phải chứa đủ thể tích không gian, bảng đạo cụ phải nhìn rõ cấu trúc. Lựa chọn model tuân theo `AGENTS.md` của dự án; khi cần hiển thị chữ trong khung hình, chỉnh sửa theo nhiều ảnh tham chiếu hoặc khung hình rộng, cần kiểm tra trước xem model hiện tại có hỗ trợ hay không.

## 5. Vai trò và thứ tự ưu tiên của ảnh tham chiếu

| Ảnh tham chiếu | Quyền quyết định (Sở hữu) | Không quyết định (Không sở hữu) |
|---|---|---|
| Nhân vật | Khuôn mặt, cơ thể, độ tuổi, tỷ lệ, trang phục, điểm neo đặc trưng | Góc máy, bố cục khung hình |
| Địa điểm | Kiến trúc, chất liệu, địa hình, cột mốc, hướng sáng | Góc máy, cỡ khung hình, cắt cúp |
| Đạo cụ | Hình dáng, kích thước, chất liệu, trạng thái | Vị trí đặt trong khung hình, do ai cầm |
| Phương tiện | Mẫu mã, lớp sơn, biển số xe, cửa xe, vết hư hại | Góc máy và chuyển động máy quay |
| Phong cách | Chất cảm bề mặt, sắc độ bóng tối, hạt phim (grain), chỉnh màu | Danh tính, tuyến di chuyển, hành động, quang học, ánh sáng |

Thứ tự ưu tiên cố định tuyệt đối: **Danh tính > Không gian và hành động > Quang học và ánh sáng > Phong cách**. Ảnh tham chiếu địa điểm không ghi đè góc máy của cảnh quay; ảnh tham chiếu phong cách không ghi đè danh tính, tuyến di chuyển và ánh sáng.

**Ảnh tham chiếu là chân lý về danh tính, văn bản chỉ bổ sung các điểm neo cần thiết cho cảnh quay hiện tại.** Mô tả ngoại hình dài dòng sẽ cạnh tranh với ảnh tham chiếu, kết quả cuối cùng bị lấy trung bình cộng, càng viết nhiều lại càng không giống. Một khuôn mặt chỉ giữ một nguồn tham chiếu duy nhất.

## 6. Kiểm thử 10 lần, phê duyệt sử dụng và nghiệm thu

Một bảng tham chiếu đẹp mắt không chứng minh được điều gì cả, tài nguyên phải sống sót được trong chuyển động mới tính là đạt.

**Kiểm thử 10 lần**: với các hành động khác nhau, cỡ cảnh khác nhau, địa điểm khác nhau, tạo thử 10 lần, cả 10 lần đều phải nhận ra là cùng một đối tượng. Đặt nhân vật vào chính địa điểm của nhân vật đó để kiểm thử chung. Riêng nhân vật phải thêm bốn bài kiểm tra áp lực: **khóc, cười, nói chuyện, nghe điện thoại** — cảnh cận tĩnh bình lặng trông giống nhất, nhưng cũng dễ đánh lừa nhất. Kiểm thử là thao tác tạo sinh, mỗi đợt đều phải hỏi ý kiến người dùng trước; có thể chạy thử 3 lần trước, đạt rồi mới chạy nốt cho đủ.

Hỏng thì sửa Prompt trước; **cùng một lỗi lặp lại lần thứ hai mới dựng lại tài nguyên**.

Nghiệm thu tích kiểm từng mục:

- [ ] Danh tính và cấu trúc chính xác
- [ ] Cơ thể trọn vẹn: không cắt đầu, không cụt thân, không xén chân
- [ ] Thứ tự các ô hình hoặc góc nhìn khớp với trạng thái
- [ ] Bố cục không gian đi lại thông suốt hợp lý
- [ ] Không lọt chủ thể lạ (bảng nhân vật không có căn phòng, bảng địa điểm không có người)
- [ ] Đối chiếu ngược kịch bản: nhân vật làm được động tác trong kịch bản, bối cảnh di chuyển thông suốt, đạo cụ cầm dùng được

Kiểm thử phải lưu nhật ký: hành động, cỡ cảnh, địa điểm, số lần đạt; kết luận chọn một trong ba: **Đạt / Sửa Prompt / Dựng lại**.

**Sau khi phê duyệt sử dụng**: lưu tách biệt bản đã phê duyệt và các bản ứng viên; video chỉ tham chiếu danh tính, không gian, cấu trúc và màu gốc của tài nguyên, không sao chép lại nền bảng, ánh sáng bảng, lưới chia ô hay số lượng góc nhìn; ghi nhận phiên bản và phạm vi ảnh hưởng, để khi sửa phiên bản biết được những phân đoạn nào cần làm lại theo.

## 7. Chỉnh sửa tài nguyên và biến thể

**Chỉ sửa phần thay đổi.** Kết xuất (render) lại toàn bộ bảng sẽ khiến danh tính đi qua model thêm một lượt và bị suy thoái dần; bản thứ hai vẫn còn giống, đến bản thứ năm là biến thành người khác.

**Biến thể phải sửa từ trạng thái liền trước, không làm lại từ bản gốc.** Bản gốc chỉ dùng để đối chiếu danh tính; thay trang phục, vết thương, vết bẩn phải sửa tiếp từ ảnh của trạng thái gần nhất. Sự xuống cấp chỉ tích lũy thêm chứ không tự hồi phục: vết thương, vết bẩn, hư hại từ cảnh trước phải mang sang.

**Viết biến thể đối chiếu theo ảnh tham chiếu nào**: trước hết xác định ảnh tham chiếu được dẫn đang ở trạng thái nào, sau đó viết đầy đủ toàn bộ sự khác biệt so với bức ảnh đó — các vết thương và hư hỏng từ trước vẫn còn hiệu lực bắt buộc phải ghi lại, nếu không model sẽ mặc định phục hồi như mới. Ví dụ: Cảnh 2 rách tay áo trái, Cảnh 4 rơi mất huy hiệu, Cảnh 6 thay quần áo. Khi Cảnh 4–5 tham chiếu ảnh cơ sở thì phải viết "Giữ nguyên vết rách ở tay áo trái, huy hiệu trước ngực đã bị mất"; nếu chỉ viết "Bỏ huy hiệu", tay áo sẽ bị tiện tay sửa lành lại luôn. Sang Cảnh 6 việc thay quần áo giúp hết hư hại trang phục, nhưng không chữa lành vết thương ở mu bàn tay đang tồn tại song song. Một bức ảnh chỉ biểu thị một trạng thái duy nhất; nếu hai trạng thái liền kề có ngoại hình giống hệt nhau thì gộp lại dùng chung.

**Sửa đến mức nào thì không còn gọi là chỉnh ảnh (inpaint/edit)**: chỉ sửa một chỗ, các phần còn lại giữ nguyên → chỉnh ảnh; phải sửa từ hai chỗ trở lên, hoặc phải động đến bố cục, danh tính, cỡ cảnh → quay lại bước tạo sinh để dựng lại toàn bộ bảng. Lệnh chỉnh ảnh viết thành bốn dòng:

1. Một câu mục tiêu
2. Chỉ sửa: đúng một chỗ này, mô tả chính xác
3. Giữ nghiêm ngặt: khuôn mặt và danh tính, mái tóc, vị trí nốt ruồi và phụ kiện, tư thế, bố cục, trang phục đạo cụ, phông nền, hướng sáng, chỉnh màu, hạt ảnh
4. Viết nhắc lại một lần nữa đúng chỗ cần sửa đó, kết thúc bằng câu "Các phần còn lại hoàn toàn giống hệt"

Mỗi lần chỉ sửa một chủ đề duy nhất. **Khuôn mặt là vùng cấm đụng chạm**: không tái tạo khuôn mặt, không làm đẹp, không cà mịn da, không bóp mặt, không đổi tuổi, không đánh lại ánh sáng — chỉ thay một chiếc áo khoác mà làm mặt bị cà mịn đi là tai nạn thường gặp nhất.

**Trạng thái mới phải đặt tên mới, không ghi đè tệp cũ**. Quy tắc đặt tên tuân theo `AGENTS.md` của dự án (mặc định `nhân vật-trạng thái-phiên bản`); ban ngày, ban đêm, trời mưa của cùng một không gian mỗi loại là một tệp tài nguyên riêng.
