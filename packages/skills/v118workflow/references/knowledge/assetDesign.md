# Phương pháp thiết kế tài sản, biến thể và Prompt

Tài liệu này tích hợp các ràng buộc về nhân vật, bối cảnh, đạo cụ, ba loại biến thể và thị giác hình ảnh/video của các phong cách vẽ trong v1.1.8. Trước khi thực hiện trích xuất tài sản, hãy đọc mục "Cơ sở thiết kế và bản ghi canvas"; khi sản xuất loại tài sản nào thì đọc tiếp chương, mẫu và hạng mục nghiệm thu tương ứng. Về lựa chọn và sự khác biệt giữa các phong cách vẽ, xem [visualStyles.md](visualStyles.md); về thao tác công cụ canvas thực tế, xem [canvasOperations.md](../canvasOperations.md).

## Cơ sở thiết kế và bản ghi canvas

Bản ghi chính duy nhất của tất cả tài sản được đặt tại `画布/资产.json`; `画布/剧本.json` cung cấp nguồn sự thật, còn canvas sản xuất theo tập chỉ tham chiếu phiên bản đã xác nhận. Tài liệu kiến thức cung cấp phương pháp thiết kế, không tự ý thêm nhân vật, đạo cụ hay tình tiết thay cho kịch bản.

Trước tiên cần phân biệt rõ ba loại thông tin: sự thật được nêu rõ trong kịch bản, tài liệu tham chiếu do người dùng cung cấp, và lựa chọn mỹ thuật chờ xác nhận. Với kiểu tóc, trang phục hoặc cấu trúc chưa xác định, có thể đề xuất phương án cụ thể nhưng phải đánh dấu là đề xuất. Phong cách vẽ không thể thay thế cá tính nhân vật, càng không thể áp đặt các giá trị mặc định về giới tính, chiều cao, màu da và ngũ quan từ mẫu cũ cho mọi nhân vật.

Mỗi node mô tả tài sản cần lưu tối thiểu thẻ thiết kế dưới đây; đây là các yêu cầu về nội dung, không phải các trường node tự bịa ra.

| Hạng mục | Nội dung ghi nhận |
|---|---|
| Danh tính và nguồn gốc | Tên/bí danh duy nhất, phân loại, tập/cảnh xuất hiện, cơ sở kịch bản hoặc tham chiếu từ người dùng |
| Nhận diện cốt lõi | Khuôn mặt/kiểu tóc/đường nét nhân vật, bố cục và cột mốc nhận diện của bối cảnh, hình dáng và công năng của đạo cụ |
| Quy ước thị giác | Phong cách sử dụng, bảng màu cụ thể, cách thể hiện chất liệu, phông nền và phương thức trình bày |
| Nguồn sáng và bố cục | Vị trí ánh sáng cơ bản, độ gắt/mềm, quan hệ sáng tối, góc nhìn/góc máy và các chi tiết cần nhìn rõ |
| Sự thật và đề xuất | Những yếu tố nào đã xác nhận, những yếu tố nào là lựa chọn chờ xác nhận để bổ sung thông tin thị giác |
| Biến thể | Tham chiếu thực tế đến tài sản cha và ảnh gốc (parent image), hạng mục bất biến, phần duy nhất được phép thay đổi, tập/cảnh áp dụng |
| Thực thi và tuyển chọn | Prompt cuối cùng, đầu vào tham chiếu thực tế, phạm vi thông số đã xác nhận, tham chiếu ảnh ứng viên và ảnh được chọn, trạng thái |

Hãy xác nhận thiết kế có thể tái sử dụng trước rồi mới viết prompt tạo ảnh. Việc thay đổi nhân vật cơ bản, bố cục không gian hoặc phong cách sẽ ảnh hưởng đến các bước sau: cần ghi lại các biến thể và storyboard bị ảnh hưởng, quay lại điểm xác nhận tương ứng để xử lý, không được ghi đè bản ghi chính rồi giả vờ như các bước sau vẫn còn hiệu lực.

## Nhân vật: Nhận diện trước, tạo hình sau

### Xây dựng nhân vật cơ bản có sự khác biệt

Dùng thân phận, giai đoạn độ tuổi, môi trường sống, tính cách và chức năng kịch bản để suy luận ngoại hình, không dùng "xinh đẹp/tuấn tú/chất lượng cao" để thay thế thiết kế. Cần xác định tối thiểu hai đến ba đặc điểm có thể nhận diện xuyên suốt các góc độ, tránh việc nhiều nhân vật dùng chung một khuôn mặt mẫu.

| Khía cạnh | Lựa chọn có thể quan sát |
|---|---|
| Đường nét đầu và mặt | Dài/tròn/vuông, mối quan hệ giữa gò má và xương hàm, độ rộng trán, hình dáng cằm; không chỉ thay mỗi tên gọi |
| Cấu trúc ngũ quan | Dáng lông mày, khe mắt và khoảng cách hai mắt, độ gãy sống mũi, hình dáng môi, vành tai; giữ sự kết hợp đặc trưng thay vì nhồi nhét từ "tinh xảo" |
| Đặc điểm da và tóc | Màu da được xác định theo thiết lập, đường chân tóc, màu tóc, độ dài, ngôi tóc, độ xoăn/thẳng, râu, nốt ruồi nhỏ hoặc vết sẹo |
| Hình thái cơ thể | Tương quan chiều cao, vóc dáng, vai cổ, trọng tâm và dáng đứng tự nhiên; trẻ em, người cao tuổi... phải tuân theo độ tuổi thực tế |
| Trang phục cơ bản | Quần áo và giày dép hoàn chỉnh phù hợp với thời đại, thân phận, nghề nghiệp và trạng thái thường ngày, thuận tiện cho việc thay trang phục về sau |
| Khí chất | Thể hiện qua ánh nhìn, mức độ thả lỏng của lông mày và mắt, khóe miệng và dáng đứng; ảnh cơ bản chủ yếu dùng biểu cảm nhẹ trung tính |

Phim đô thị người thật có thể dùng các hướng quan sát như thanh lạnh kiềm chế, dịu dàng lắng nghe, sắc sảo gọn gàng, trẻ trung thẳng thắn, từng trải đời thường...: lần lượt thay đổi cấu trúc xương, ánh mắt, biểu cảm và dấu vết cuộc sống; không được gán cứng những hướng này với một giới tính, màu da hay chiều cao nhất định. Giữ lại kết cấu da tự nhiên, tóc con và sự bất đối xứng vừa phải, tránh biến mọi nhân vật thành người mẫu quảng cáo được chỉnh sửa kỹ lưỡng.

### Cận cảnh khuôn mặt kèm bảng ba góc nhìn hoàn chỉnh

Cùng một khung hình hiển thị từ trái sang phải: cận cảnh khuôn mặt, toàn thân chính diện, toàn thân góc nghiêng, toàn thân phía sau. Cận cảnh lấy từ trọn vẹn đỉnh đầu đến ngang xương đòn, khuôn mặt đủ lớn; ba hình toàn thân lấy đầy đủ từ đỉnh đầu đến lòng bàn chân, không cắt mất phụ kiện tóc, vạt áo và giày. Góc nghiêng khoảng 90°, phía sau khoảng 180°, các đặc điểm trước-sau-trái-phải khớp với nhau.

- Cùng một người, cùng một kiểu tóc, cùng một vóc dáng, cùng một bộ trang phục; vị trí khuy áo, vạt áo, hoa văn, túi áo, thắt lưng, giày và phụ kiện phải nhất quán.
- Phông nền đơn giản có độ chênh lệch sắc độ với chủ thể, ánh sáng đồng đều nhưng vẫn giữ được khối cấu trúc. Thường dùng xám nhạt; hoạt hình phong cách Nhật có thể dùng trắng ngà, 2D phong cách Trung Hoa có thể dùng trắng ánh trăng (nguyệt bạch), đất sét có thể dùng kem ấm, phim đô thị người thật có thể dùng giấy phông nền xám trung tính.
- Nhánh người thật được hiểu là bản ghi bốn góc độ trong cùng một buổi chụp studio nhân vật, giữ trọng tâm tự nhiên, không đứng nghiêm cứng nhắc như ma-nơ-canh; nhánh 3D/2D sử dụng cách diễn đạt theo chất liệu tương ứng, không được trộn lẫn thuật ngữ nhiếp ảnh.
- Khung hình rộng thuận tiện để xếp hàng ngang, nhưng chỉ chọn tỷ lệ mà model hiện tại thực sự hỗ trợ. Nếu một lần xuất không thể chứa rõ ràng, cần giải thích và xác nhận phương án tách ảnh trước, vẫn phải đảm bảo đủ hồ sơ khuôn mặt và toàn thân chính diện - nghiêng - sau lưng hoàn chỉnh.
- Mẫu cơ bản cũ của phong cách Quốc phong Cyberpunk chỉ có đặc tả siêu cận cảnh khuôn mặt; quy trình này giữ lại phương pháp "khuôn mặt có tính phân biệt" của mẫu đó, sau đó bổ sung đầy đủ hồ sơ toàn thân đồng bộ, không thể coi một gương mặt là bản thiết lập nhân vật hoàn chỉnh.

### Phân tầng tạo hình nhân vật và biến thể

| Tầng | Quyết định thiết kế | Ranh giới cần giữ |
|---|---|---|
| Danh tính cơ bản | Khuôn mặt, vóc dáng, điểm nhận diện da/tóc và dáng đứng chuẩn đã được xác nhận | Thay trang phục không được biến thành người khác; nếu có nhu cầu biến hình rõ ràng thì phải ghi chú riêng phần cấu trúc được phép thay đổi |
| Trang điểm | Da mộc, hằng ngày, dự tiệc/sự kiện, lễ hội lớn hoặc trạng thái theo kịch bản; thay đổi cụ thể ở lông mày, mắt, má, môi | Đạo cụ, thời tiết, từ chỉ hành động không tự động kích hoạt trang điểm đậm; sau khi trang điểm vẫn phải nhận ra được nhân vật |
| Kiểu tóc/Phụ kiện tóc | Chải gọn, buộc túm, búi cao, tết tóc và phụ kiện tóc cần thiết | Đường chân tóc, màu tóc và độ dài chưa được cấp phép không đổi; cấu trúc góc nghiêng và phía sau phải tương ứng được |
| Lớp mặc trong | Cổ áo, độ dài tay áo, chất liệu vải và màu sắc của lớp mặc sát người | Quan hệ giữa các lớp hợp lý, không bị xuyên thấu hay lơ lửng |
| Trang phục chính/Áo khoác | Phom dáng và đường cắt may do thời đại, bối cảnh sự kiện, nhiệt độ, thân phận quyết định | Chính diện, nghiêng, sau lưng là cùng một bộ đồ; trọng lượng và nếp gấp phù hợp với chất liệu |
| Giày và phụ kiện | Kiểu giày hoàn chỉnh, thắt lưng, trang sức, kính mắt, mũ nón, túi xách | Không để thiếu giày; phụ kiện ôm sát cơ thể, không lơ lửng vô căn cứ hoặc lún vào da |

Khi mới thức dậy ở nhà có thể dùng da mộc và kiểu tóc buông xõa tự nhiên; đi làm dùng trang phục chỉnh tề vừa vặn; gặp mặt trang trọng tăng cường đường cắt may và trang điểm nhẹ từng phần; lễ cưới/đại lễ có thể trang điểm và làm tóc hoàn chỉnh. Trên đây là phương pháp đề xuất, không tự động thêm lớp trang điểm hay phụ kiện cho mọi nhân vật. Việc phối nhiều lớp ở trang phục hiện đại phải có lý do về thời tiết/bối cảnh; trang phục truyền thống chú trọng hình thức cổ áo, vạt áo, thắt lưng, váy/áo bào và giày; biến thể cyberpunk phải làm rõ vật thể mang tính truyền thống kết nối với linh kiện chức năng như thế nào.

Biến thể nhân vật lấy ảnh gốc đã xác nhận làm đầu vào thực tế, ghi rõ hạng mục giữ nguyên và hạng mục thay đổi. Ảnh thiết lập trang phục không thêm điện thoại cầm tay, cốc cà phê, vũ khí hay hành động diễn xuất theo nền kịch bản; những yếu tố này được tích hợp thông qua đạo cụ độc lập và storyboard. Biến hình rõ rệt có thể làm thay đổi cấu trúc cơ thể đã được xác nhận, nhưng bắt buộc phải ghi nhận tính liên tục trong nhận diện và ranh giới mới.

## Bối cảnh: Xây dựng không gian có thể tái sử dụng

### Thiết kế bối cảnh cơ bản

Trước tiên xác định công năng của địa điểm này, thời đại và vùng miền, trong nhà hay ngoài trời, người sử dụng chính và tuyến di chuyển theo kịch bản, sau đó mới thiết kế cấu trúc. Phần lớn phong cách dùng một khung hình chính đại diện duy nhất, nhìn rõ lối vào, lối ra, khu vực hoạt động chính và các cột mốc cố định; Quốc phong Cyberpunk sử dụng thiết lập bốn hướng nêu dưới đây, không được dùng một góc đẹp cục bộ để thay thế cho toàn bộ không gian.

| Tầng lớp | Nội dung thiết kế |
|---|---|
| Bộ khung cố định | Vị trí và mối quan hệ giữa tường, cửa ra vào, cửa sổ, cầu thang, cột trụ, đường đi, bờ nước...; có thể hỗ trợ nhân vật đi lại thực tế |
| Nội thất chính | Công dụng, chất liệu và hướng đặt của bàn, tủ, giường, bình phong, quầy bar, bàn làm việc... |
| Tiền cảnh - Trung cảnh - Hậu cảnh | Khung cửa/cành cây/cạnh đồ nội thất làm tiền cảnh, khu vực hoạt động ở trung cảnh, hành lang/ngoài cửa sổ/núi xa làm phần mở rộng hậu cảnh |
| Nguồn sáng | Cửa sổ hướng nào, ngọn đèn nào, vị trí mặt trời và thời điểm trong ngày, nơi nào tạo ra bóng đổ và phản xạ |
| Môi trường | Mùa, thời tiết, thảm thực vật, trạng thái bề mặt đất; chủng loại cây khớp với vùng miền và mùa |
| Dấu vết sinh hoạt/lịch sử | Sự mài mòn, sửa chữa, bày biện, bụi bặm liên quan đến lịch sử của địa điểm; không mặc định toàn bộ cảnh đều cũ nát |

Bối cảnh dạng tài sản không được xuất hiện nhân vật, bóng người, đường nét cơ thể người hay bóng đen dáng người. Không gian trống vẫn có thể kể chuyện: một chiếc ghế chưa đẩy vào, nửa cốc nước biểu thị vừa mới rời đi; những chiếc ghế xếp ngay ngắn và máy chiếu đang bật biểu thị sắp bắt đầu; móc treo trên tường và vệt hằn cũ trên sàn biểu thị vừa dọn đi. Chi tiết phải khớp với kịch bản, không tự ý gợi ý những sự kiện chưa từng xảy ra.

Không gian trong nhà hiện đại có thể chọn cấu trúc công năng từ căn hộ, văn phòng, phòng họp, quán cà phê, cửa hàng tiện lợi, bệnh viện, lớp học; ngoài trời chọn bộ khung không gian từ đường phố, ngõ cũ, khu dân cư, sân thượng, cửa ga tàu điện ngầm, bờ sông... Không gian truyền thống chú trọng sân vườn, hành lang có mái che, điện đường, chấn song cửa sổ, mái hắt cong và kết cấu gỗ đá. Không gian cyberpunk cần có kết cấu Trung Hoa nhận diện được trước rồi mới đưa hệ thống kỹ thuật vào, không dùng đèn neon để thay thế cho kiến trúc.

Bố cục lấy góc ngang tầm mắt hoặc góc nhìn thể hiện rõ mặt bằng tổng thể làm điểm khởi đầu. Phim đô thị người thật có thể dùng góc rộng/tiêu chuẩn kiểu 24–35mm với vùng nét sâu rộng; phong cách mảng phẳng dùng sự che chắn của mảng màu và tương quan tỷ lệ; đất sét dùng mô hình thu nhỏ và độ sâu trường ảnh vừa phải. Thông số ống kính là cách diễn đạt mỹ thuật, thông số thực tế lấy theo công cụ hiện hành.

### Thiết lập bốn hướng cho bối cảnh Quốc phong Cyberpunk

`3D_guofeng_cyber` là ngoại lệ về cách trình bày bối cảnh trong số 11 phong cách vẽ phiên bản cũ, cả bối cảnh cơ bản và biến thể đều giữ hồ sơ bốn hướng. 10 phong cách còn lại vẫn mặc định một khung hình đơn, không áp dụng bố cục này cho mọi phong cách.

- Cùng một điểm trung tâm, cùng một độ cao góc nhìn, chỉ thay đổi hướng nhìn: góc trên bên trái là phía trước 0°, góc trên bên phải là bên phải 90°, góc dưới bên trái là phía sau 180°, góc dưới bên phải là bên trái 270°, xếp thành lưới 2×2. Không phải đi vòng quanh bên ngoài công trình để chụp bốn mặt tiền.
- Không gian nhỏ có thể dùng góc ngang tầm mắt người, đô thị quy mô lớn có thể dùng điểm nhìn trung tâm trên cao đã được xác nhận; một khi ảnh gốc đã được xác nhận, biến thể kế thừa điểm trung tâm và độ cao đó, không đột ngột hạ ảnh gốc trên cao xuống mức mặc định 1.6 mét của mẫu biến thể cũ.
- Công trình, lối vào, lối đi, thiết bị cyberpunk và nội thất cố định phải có vị trí duy nhất trong cùng một thế giới; ranh giới, chất liệu, mùa và thời tiết ở các hướng liền kề phải khớp được với nhau. Ánh sáng tự nhiên và nguồn sáng nhân tạo như đèn neon giữ nguyên vị trí trong thế giới thực tế ảo đó, vùng đón sáng và bóng đổ thay đổi hợp lý theo hướng quan sát, không yêu cầu ô nào cũng sáng ở cùng một phía khung hình.
- Tỷ lệ 1:1 của phiên bản cũ phù hợp để bố trí 2×2, tỷ lệ và độ phân giải thực tế phải được model hỗ trợ và được xác nhận. Nếu lưới bốn ô không thể hiển thị rõ ràng, hãy nêu rõ điểm khuyết và xác nhận tách thành bốn ảnh hồ sơ của cùng một bối cảnh; bốn ảnh này cùng thuộc về một bối cảnh và một phiên bản trên canvas tài sản, không được tuyên bố một ảnh đơn hướng đã hoàn thiện hồ sơ.
- Khi tham chiếu vào storyboard, cần ghi rõ sử dụng hướng nào và mối quan hệ không gian của nó, đầu ra vẫn là một khung hình đơn cho cảnh quay đó, không mang bố cục lưới bốn ô của hồ sơ tài sản vào storyboard hay video.

### Biến thể bối cảnh

| Biến thể | Bắt buộc giữ nguyên | Có thể thay đổi và tác động dây chuyền đi kèm |
|---|---|---|
| Thời điểm trong ngày | Cấu trúc địa điểm, vị trí nội thất, góc máy và độ mài mòn đã có | Độ cao/hướng mặt trời, tông nóng lạnh, độ dài bóng đổ, độ sáng ngoài cửa sổ, trạng thái bật/tắt của đèn nhân tạo và phân tầng nguồn sáng |
| Thời tiết | Cùng một địa điểm, bố cục chính, các vật thể không bị ảnh hưởng | Hạt mưa, vệt nước trên kính, phản xạ trên mặt đất ướt, vị trí tuyết đọng, lớp sương mù xa gần; biến đổi bề mặt phù hợp chất liệu |
| Góc máy/Tiêu cự | Cấu trúc thế giới, vị trí vật thể thực tế, thời điểm thời tiết, nguồn sáng thế giới | Phạm vi lấy khung, phối cảnh và quan hệ che khuất, độ sâu trường ảnh; không được biến việc đổi góc nhìn thành đổi địa điểm khác |
| Trạng thái kịch bản rõ ràng | Bộ khung không gian vẫn nhận diện được và các manh mối liên tục | Chỉ bao gồm sự sửa chữa, hư hại, trang trí, sắp đặt... đã được xác nhận, kèm giải thích nguyên nhân và cảnh quay áp dụng |

SOP của v1.1.8 mặc định tự động trích xuất biến thể thời điểm tại cùng một địa điểm; thời tiết, góc máy, hư hại... chỉ được đưa vào phạm vi thiết kế độc lập sau khi người dùng nêu rõ nhu cầu. Tài liệu kiến thức có những phương pháp này không đồng nghĩa với việc quy trình tự động mở rộng phạm vi. Biến thể kế thừa phương thức trình bày của bối cảnh cha: bối cảnh thông thường là ảnh đơn, Quốc phong Cyberpunk là thiết lập bốn hướng; cả bốn hướng thay đổi đồng bộ trạng thái đã xác nhận, không thể để một ô là ban ngày còn ô kia là ban đêm.

Chuyển từ ngày sang đêm không thể chỉ thay bầu trời: ánh sáng tự nhiên yếu đi, đèn đường/đèn trong nhà trở thành nguồn sáng chính, phản xạ và bóng đổ thay đổi đồng bộ. Chuyển từ nắng sang mưa không thể chỉ thêm nét mưa: mặt đất ẩm ướt, mặt kính đọng nước, không khí và ánh sáng qua cửa sổ thay đổi. Khi thay đổi góc nhìn cần giữ nguyên vị trí nguồn sáng trong thế giới, tính toán lại hướng đón sáng trong khung hình.

## Đạo cụ: Cấu trúc, chất liệu và trạng thái kịch bản

### Đánh giá xem có tách mục riêng hay không và cách trình bày

Chỉ lập tài sản riêng khi đạo cụ có vai trò kịch bản hoặc thị giác độc lập; đồ đạc phông nền thông thường có thể giữ lại trong bối cảnh. Viết rõ công dụng, hình dáng, tương quan kích thước, khớp nối cấu trúc, chất liệu chính/phụ và trạng thái, không dùng cụm "đạo cụ tinh xảo" để thay thế thông tin có thể kiểm chứng.

| Phân loại | Thông tin nhận diện trọng tâm |
|---|---|
| Thiết bị liên lạc/điện tử | Đường nét thân máy, màn hình và phím bấm, cổng kết nối, ốp bảo vệ, trạng thái bật/tắt và giao diện cần thiết |
| Đồ dùng ăn uống | Miệng cốc, quai cốc, dung tích vật chứa, chất liệu, thứ chứa bên trong và hơi nước/cặn thừa theo yêu cầu kịch bản |
| Đồ dùng văn phòng/học tập | Bìa, cách đóng gáy, mép trang, cài bút, thẻ nhân viên...; chữ viết chỉ thiết kế theo nhu cầu kịch bản |
| Đồ dùng di chuyển/mang theo bên người | Răng chìa khóa, nan ô và vải ô, cấu trúc túi xách, dây đeo vai, mép thẻ |
| Trang sức/Kỷ vật | Hoa văn, khảm nạm, móc khóa, vết khắc, vết sứt đặc biệt và lý do vì sao có thể nhận ra nó |
| Đồ gia dụng/Chăm sóc sức khỏe | Bình chứa, miệng mở, chất liệu, cấu trúc cần thiết cho cách sử dụng; không tự bịa thông tin cá nhân có thật |
| Khí cụ truyền thống/Kỳ ảo | Thủ công mỹ nghệ theo thời đại, vật liệu như gỗ/kim loại/ngọc/gốm, hình thức chế tác và cơ chế/hiệu ứng đặc biệt rõ ràng |

Đa số phong cách có thể dùng cách trình bày lưới 2×2 gồm chính diện, mặt bên, mặt sau và chi tiết, chủ thể nguyên vẹn, tỷ lệ đồng nhất, cấu trúc các góc khớp nhau. Nếu một ảnh đơn đã đủ nhận diện hoặc người dùng đã xác nhận cách khác thì chọn theo nhu cầu. **Phim đô thị người thật `realpeople_modern_city` mặc định chụp ảnh tĩnh vật thực tế một khung hình đơn**: giấy nền xám, mặt bàn vân gỗ sáng hoặc trắng kem, có mặt phẳng đỡ thực tế, bóng tiếp xúc mềm mại, không áp dụng bố cục dựng hình bốn ô.

Ảnh đạo cụ độc lập không xuất hiện nhân vật, bàn tay, người đeo hay động tác sử dụng; trang sức có thể đặt nằm phẳng, vũ khí hoặc công cụ có thể đặt nghỉ an toàn. Phông nền đơn giản, đạo cụ nằm trọn vẹn trong khung hình, chi tiết bề mặt không bị xóa nhòa bởi độ sâu trường ảnh. Tên tài sản và công dụng ghi trong phần mô tả trên canvas, không yêu cầu trình tạo ảnh vẽ nhãn chữ vào trong hình.

### Cách chất liệu thể hiện trạng thái

Trước tiên xác định đồ vật còn mới, đang dùng hằng ngày, đã dùng lâu năm, bị hư hỏng hay được niêm phong cất giữ, sau đó mới chọn dấu vết cụ thể. Sự lão hóa và hư hại trên cùng một chất liệu có trình tự nhân quả; không được gán gỉ sét cho đồ gốm, không được tả vết lõm kim loại cho giấy.

| Chất liệu | Cảm quan bề mặt bình thường | Dấu vết thời gian hoặc sử dụng | Hư hại/Biến đổi môi trường dễ nhận biết |
|---|---|---|---|
| Kim loại | Phản xạ xước mờ, rèn hoặc đánh bóng, điểm sáng ở cạnh | Vùng tiếp xúc bị mài bóng, vết xước mảnh, oxy hóa vừa phải | Lõm, cong vênh, vết gãy, gỉ sét; nước mưa đọng thành giọt hoặc màng nước |
| Ngọc/Đá | Sắc trong ấm áp hoặc vân đá, độ bóng khác nhau | Lớp bóng do cầm nắm lâu ngày (nước ngọc/bóng tay), mòn góc cạnh | Vết nứt, sứt mẻ, vỡ mảnh, vẫn giữ nguyên bản sắc vân gốc |
| Thủy tinh | Trong suốt, khúc xạ ở cạnh, phản xạ thực tế | Dấu vân tay, vết đọng nước, vết xước nông | Đường nứt, vỡ vụn, thiếu mảnh; độ ẩm tạo lớp ngưng tụ |
| Gốm sứ | Men bóng dịu, phân biệt giữa cốt gốm và lớp men | Mòn miệng/đáy cốc, rạn men li ti | Mẻ cạnh, nứt, mảnh vỡ, lộ cốt gốm bên trong |
| Gỗ | Vân gỗ, sự khác biệt giữa mặt sơn mài và gỗ trần | Nước gỗ bóng lên do cọ xát, mòn lớp sơn, sậm màu | Tách nứt, vết gãy, lỗ mọt hoặc vết cháy xém, chọn theo kịch bản |
| Giấy | Thớ sợi, nếp gấp, bề mặt hút sáng | Mép trang xù lông, ố vàng, dấu vết lật giở nhiều lần | Rách, mất góc, thấm nước nhăn nhúm, vết mực bị nhòe |
| Vải dệt | Sợi dệt, độ bông mịn, độ rủ và nếp gấp chịu lực | Phai màu, xù lông, vị trí chịu lực bị sờn mỏng | Rách toạc, bung chỉ, thủng lỗ, ướt sũng bám dính hoặc vết bẩn cục bộ |
| Da thuộc | Vân da, độ mềm cứng, đường chỉ khâu và sơn cạnh | Nếp nhăn gập, bóng dầu tay, mòn viền cạnh | Nứt nẻ, rách miệng, bong tróc lớp mặt, phụ kiện kim loại biến đổi riêng |
| Nhựa/Bảng điều khiển điện tử | Đường ghép khuôn đúc, mặt nhám/bóng, phản chiếu màn hình | Xước dăm, bạc màu, vùng phím bấm bị mài bóng | Sứt cạnh, nứt toác, biến dạng, vỡ màn hình, chảy mực hoặc lỗi hiển thị |

Các dấu vết vật lý nêu trên phải được chuyển dịch sang đúng chất liệu thể hiện đã chọn: phong cách Cel (hoạt hình vẽ tay truyền thống) dùng nét vẽ và mảng màu, thiết kế phẳng dùng ký hiệu giản lược, 3D thể hiện bề mặt và phản quang, đất sét giữ lại dấu vết thủ công, người thật tả thực mô tả hành vi vật liệu mà ống kính máy quay nhìn thấy được. Không được thêm kết cấu sợi vải tả thực cho đạo cụ phong cách phẳng.

Biến thể đạo cụ giữ nguyên đường nét, hoa văn cốt lõi và điểm neo cấu trúc ban đầu, cùng với góc máy trình bày, phông nền và nguồn sáng. Sự thay đổi trạng thái phải nhận ra ngay trong nháy mắt và truy được nguyên nhân. Mảnh vỡ quan trọng phải giữ được phần có thể nhận diện; "được trân trọng cất giữ" có thể thể hiện qua lớp bọc và dấu vết đóng mở lặp lại nhiều lần, "vật bất ly thân" có thể thể hiện qua vị trí bóng mòn đặc trưng do hay xoa nắn, không cần thêm bàn tay người cầm. Trạng thái mới tinh và trạng thái mòn nặng loại trừ lẫn nhau; cần phân biệt giữa đèn/màn hình phát sáng bình thường với năng lượng ma thuật vô căn cứ.

SOP không tự động trích xuất biến thể đạo cụ; chỉ áp dụng các phương pháp này cho những nhu cầu trạng thái bổ sung được người dùng nêu rõ, và phải xác nhận phạm vi riêng.

## Mẫu Prompt có thể điền trực tiếp

Điền nội dung đã xác nhận vào trong ngoặc vuông, xóa bỏ các mục không áp dụng; dưới đây là mẫu ngữ nghĩa, không yêu cầu công cụ hiện tại phải có trường trùng tên. Tham chiếu bắt buộc phải gắn kết với đầu vào hình ảnh thực tế, chỉ viết suông "tham chiếu một đường dẫn nào đó" không cấu thành ảnh tham chiếu. Ký hiệu tham chiếu chuyên dụng chỉ sử dụng khi model đã chọn và công cụ hiện tại thực sự hỗ trợ.

### Nhân vật cơ bản

```text
Hồ sơ thiết lập nhân vật của [phong cách vẽ và chất liệu thể hiện đã chọn], [tên nhân vật/thân phận/giai đoạn tuổi].
Nhận diện cốt lõi: [đường nét đầu mặt, tổ hợp ngũ quan, đường chân tóc, kiểu tóc và một số ít đặc điểm riêng biệt]; [vóc dáng và dáng đứng tự nhiên đã xác nhận].
Mặc [trang phục và giày dép cơ bản hoàn chỉnh, hình thức chế tác, màu sắc, chất liệu], biểu cảm trung tính tự nhiên.
Cùng một khung hình lần lượt từ trái sang phải là cận cảnh khuôn mặt, toàn thân chính diện, toàn thân góc nghiêng, toàn thân phía sau; khuôn mặt rõ nét, ba hình toàn thân đầy đủ từ đầu đến chân.
Bốn góc độ là cùng một nhân vật, cùng kiểu tóc, cùng trang phục và dáng đứng, cấu trúc góc nghiêng và phía sau khớp nhau.
[Phông nền đơn giản], [ánh sáng trình bày phù hợp với chất liệu thể hiện]; không thêm bối cảnh kịch bản hay đạo cụ cầm tay, không thêm nhãn chữ chèn đè.
```

Với biến thể nhân vật, đổi câu mở đầu thành "Lấy ảnh gốc đã gắn kết làm tham chiếu danh tính", viết từng mục "Giữ nguyên: [khuôn mặt/vóc dáng/màu tóc/dáng đứng]; Chỉ thay đổi: [trang điểm/kiểu tóc/lớp mặc trong/trang phục chính/giày/phụ kiện]", sau đó dùng lại quy chuẩn góc nhìn. Không thay đổi lại toàn bộ tất cả các tầng.

### Bối cảnh cơ bản và biến thể bối cảnh

Dưới đây là mẫu bối cảnh khung hình đơn; Quốc phong Cyberpunk đổi sang dùng mẫu bốn hướng ngay sau đó, không được viết lẫn lộn yêu cầu "một bức đơn/không ghép nhiều góc nhìn" với yêu cầu lưới bốn ô.

```text
[Phong cách vẽ và chất liệu thể hiện đã chọn], [tên và công năng địa điểm], khung hình chính không gian dạng ảnh đơn, [thời đại vùng miền], [thời điểm/mùa/thời tiết].
Bộ khung không gian: [vị trí lối vào, cửa sổ, lối đi và khu vực chính]; Nội thất cố định: [các vật thể chính và vị trí tương đối].
Tiền cảnh [khung cửa/vật che chắn], trung cảnh [khu vực hoạt động chính], hậu cảnh [phần mở rộng không gian], cấu trúc chủ thể rõ ràng.
Ánh sáng chính đến từ [vị trí và nguồn thực tế], [độ gắt mềm và nóng lạnh]; [ánh sáng phụ, phản xạ và bóng đổ].
[Chất liệu và dấu vết sử dụng cần thiết]; không có người, bóng người hoặc đường nét cơ thể người, không ghép thành nhiều góc nhìn, không thêm chữ chèn ngoài khung hình.
```

Mẫu Quốc phong Cyberpunk:

```text
Thiết lập bốn hướng bối cảnh 3D Quốc phong Cyberpunk, [công năng địa điểm, thời đại vùng miền, kết cấu Trung Hoa và hệ thống kỹ thuật], [thời điểm/mùa/thời tiết thống nhất].
Cố định điểm trung tâm [vị trí] và độ cao điểm nhìn [độ cao đã xác nhận], chỉ xoay hướng quan sát; cùng một khung hình lưới 2×2: trên-trái phía trước 0°, trên-phải bên phải 90°, dưới-trái phía sau 180°, dưới-phải bên trái 270°.
Bộ khung không gian [vị trí tương đối của cửa ra vào, cửa sổ, lối đi, công trình và nội thất trong thế giới]; ranh giới bốn hướng và cột mốc cố định khớp được với nhau, không đổi điểm trung tâm hoặc phóng to thu nhỏ riêng lẻ một ô nào.
Ánh sáng chính [vị trí trong thế giới và nguồn sáng], thiết bị cyberpunk [vị trí cố định và trạng thái phát sáng], việc đón sáng, bóng đổ và phản xạ ở các góc nhìn tuân theo cùng một nhóm nguồn sáng.
[Chất liệu PBR, hình thức chế tác Trung Hoa, linh kiện công nghệ cụ thể và dấu vết sử dụng cần thiết]; mùa và thời tiết ở bốn hướng đồng nhất, không có nhân vật, bóng người, đường nét cơ thể người hay động vật, không thêm nhãn chữ hay watermark ngoài khung hình.
```

Biến thể bốn hướng lấy ảnh gốc đã gắn kết làm tham chiếu, khóa chặt bố cục bốn hướng, điểm trung tâm, độ cao, vị trí công trình và thiết bị, sau đó mới viết các thay đổi đã xác nhận như thời điểm/thời tiết diễn ra đồng bộ ở mọi hướng; thay đổi trạng thái không đồng nghĩa với việc dựng một địa điểm mới.

Ví dụ biến thể bối cảnh: Lấy ảnh gốc "Sân vườn · Cảnh ngày" đã gắn kết làm tham chiếu, giữ nguyên cổng sân, cột hành lang, bàn đá, vị trí cây cối và cùng một góc máy, chỉ đổi sang cảnh đêm; ánh sáng bầu trời yếu đi thành môi trường xanh lạnh, hai chiếc đèn lồng đã bố trí sẵn bên cửa bật sáng, bóng đổ tông ấm trên bàn đá và mặt đất tuân theo vị trí của đèn lồng; vẫn là cùng một sân vườn không có người. Nếu chưa xác nhận trời mưa thì không tự ý thêm phản xạ mặt đất ướt.

### Đạo cụ cơ bản và biến thể đạo cụ

```text
[Phong cách vẽ và chất liệu thể hiện đã chọn], tĩnh vật độc lập [tên/loại đạo cụ], [cấu trúc tương ứng với công dụng], [hình dáng và tương quan kích thước].
[Chất liệu chính/phụ, màu sắc, hoa văn cốt lõi, kỹ thuật chế tác], trạng thái hiện tại [trạng thái đã xác nhận và dấu vết cụ thể nhìn thấy được].
[Bố cục một góc nhìn hoặc chính diện-nghiêng-sau kèm chi tiết đã xác nhận], cấu trúc khớp nhau, trọn vẹn trong khung hình, không có người, không có bàn tay, không có hành động đeo hoặc cầm nắm.
[Phông nền và bề mặt nâng đỡ], [ánh sáng và bóng đổ phù hợp với chất liệu thể hiện], chi tiết then chốt rõ ràng, không thêm nhãn chữ hay watermark.
```

Ví dụ biến thể đạo cụ: Lấy ảnh gốc "Phong bì cũ" đã gắn kết làm tham chiếu, giữ nguyên màu giấy, mép dán, vị trí nếp gấp và cùng một góc máy tĩnh vật, chỉ đổi sang trạng thái sau khi dính mưa; bề mặt giấy thấm nước tối màu cục bộ, mép giấy hơi cong vênh, nét mực sẵn có hơi nhòe nhẹ nhưng vẫn giữ được nét chữ nhận diện được và cấu trúc mép dán; không tự ý thêm vết rách, vết cháy xém hay chữ viết mới.

### Lựa chọn ràng buộc phủ định

Trước tiên loại trừ các nội dung xung đột trực tiếp với tác vụ hiện tại, sau đó mới thêm một lượng nhỏ từ khóa chỉ lỗi thực sự có rủi ro xảy ra. Không dán nguyên cả đoạn các từ khóa phủ định cũ.

| Tác vụ | Hướng ràng buộc phù hợp | Không nên thêm một cách máy móc |
|---|---|---|
| Thiết lập nhân vật | Ghép nhầm người khác nhau, trôi mặt (lệch nhận diện), thiếu góc nhìn, cắt đầu/chân, sai chi tiết chi thể, trang phục thay đổi qua các góc nhìn | Cấm tuyệt đối căn giữa/chụp studio, hoặc quy định mọi nhân vật cùng chiều cao và màu da |
| Tài sản bối cảnh | Nhân vật, bóng người, biến dạng cấu trúc, ánh sáng bóng đổ vô căn cứ, chữ lớn đè lên không gian; nhánh khung hình đơn loại trừ thêm ảnh ghép nhiều góc nhìn | Cấm hồ sơ bốn hướng đã xác nhận của Quốc phong Cyberpunk, hoặc cấm biển chỉ đường, thư từ, thiết bị trong nhà cần cho kịch bản |
| Đạo cụ độc lập | Bàn tay/nhân vật, cấu trúc lơ lửng, các góc nhìn không nhất quán, thay đổi chất liệu vô căn cứ | Cấm các màn hình/đèn vốn dĩ có phát sáng, hoặc đồng thời yêu cầu vừa mới tinh vừa mòn cũ |
| Phong cách vẽ | Từ khóa nhiếp ảnh/3D/2D mâu thuẫn với chất liệu thể hiện đã chọn, cụ thể đến từng nhánh đó | Thêm "cấm Cel" cho phong cách Cel, hoặc cấm tuyệt đối hạt phim (grain) cho phim người thật |

Khi model không hỗ trợ prompt phủ định độc lập, hãy viết các yêu cầu bắt buộc thành điều kiện khẳng định có thể nhìn thấy, ví dụ "bốn góc độ của cùng một nhân vật, đầy đủ từ đầu đến chân, phông nền đơn giản, trang phục đồng nhất". Độ phân giải và tỷ lệ sử dụng thông số thực tế đã xác nhận và được hỗ trợ, chữ "4K/8K" trong văn bản không đồng nghĩa với kích thước xuất thực tế.

## Nghiệm thu trước khi tạo và khi đọc lại kết quả

Trước khi tạo, đối chiếu xem thẻ thiết kế, prompt, ảnh tham chiếu và thông số có thuộc cùng một phiên bản không; giữ đúng phạm vi đã xác nhận, không tự ý thêm lượt tạo chưa được cấp phép. Cần phân biệt rõ bản nháp thiết kế, đang xếp hàng, đang tạo, ứng viên và đã chọn, không được bỏ qua các điểm xác nhận trong quy trình chính.

- Nhân vật: Khác biệt rõ rệt với các nhân vật khác, khuôn mặt và các góc chính diện-nghiêng-sau là cùng một người, quần áo và giày dép đầy đủ, không tự ý sửa đổi độ tuổi, vóc dáng, điểm nhận diện da/tóc; chất liệu người thật, đất sét, mảng phẳng... đều thuyết phục theo đúng nhánh của mình.
- Bối cảnh: Bố cục địa điểm dễ đọc và liên tục, không lén lút xuất hiện bóng người; nguồn sáng giải thích được hợp lý, không gian và chất liệu khớp phong cách, biến đổi thời điểm/thời tiết tạo ra đúng tác động dây chuyền đi kèm. Với Quốc phong Cyberpunk còn phải đối chiếu thứ tự bố trí trước/phải/sau/trái, cùng điểm trung tâm cùng độ cao, độ khớp nối cột mốc ở bốn hướng và trạng thái thống nhất, không thể chỉ nghiệm thu một ô trong đó.
- Đạo cụ: Đường nét, cấu trúc và hoa văn then chốt nhận diện được, chất liệu/trạng thái hợp lý, không có bàn tay hay người cầm; ảnh tĩnh vật đơn của phim đô thị người thật có mặt đỡ và bóng đổ đáng tin cậy.
- Biến thể: Đã thực sự dùng ảnh gốc được xác nhận; chỉ thay đổi những hạng mục được phép; hạng mục bất biến, khác biệt trạng thái và tập/cảnh áp dụng đều có thể đọc lại được.
- Chung: Prompt không có chỉ thị loại trừ lẫn nhau, ảnh thực tế truy cập được; xem kết quả thực tế rồi mới ghi nhận vấn đề và kết luận tuyển chọn, không lấy việc "công cụ trả về thành công" để thay thế cho nghiệm thu thị giác.

Sau khi vượt qua nghiệm thu và được người dùng xác nhận lựa chọn, mới ghi tham chiếu ảnh thực tế vào bản ghi chính của tài sản và các tập bị ảnh hưởng. Việc chỉnh sửa chỉ nhắm vào hạng mục bị lỗi, giữ lại ảnh đã xác nhận và ảnh ứng viên, không mặc định ghi đè toàn bộ tài sản.
