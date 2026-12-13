# Mười một phong cách vẽ và quy tắc thị giác

Tệp này tổng hợp tiền tố phong cách, prompt mỹ thuật và quy tắc thị giác đạo diễn của v1.1.8 thành tri thức có thể thực thi ngay. Hãy đọc các quy tắc chung trước, sau đó đọc tiểu mục tương ứng theo phong cách vẽ đã xác nhận; thiết kế tài nguyên (asset) cụ thể và mẫu prompt xem tại [assetDesign.md](assetDesign.md). Không cần truy cập kho lưu trữ cũ, dịch vụ prompt cũ hay model cũ.

## Thiết lập quy ước thị giác dự án trước

Lưu một bản “Quy ước thị giác dự án” tại `画布/资产.json`, ghi lại phong cách đã chọn và các quyết định dưới đây để các tài nguyên và các tập sau cùng tham chiếu một phiên bản.

| Khía cạnh | Quyết định bắt buộc phải đưa ra |
|---|---|
| Thế giới tự sự | Niên đại, khu vực, hiện thực hay hư cấu (giả tưởng), trình độ công nghệ; những yếu tố này quyết định nhân vật và đồ vật nào có thể xuất hiện |
| Chất liệu thể hiện | Cel-shading vẽ tay (2D cel), mảng màu phẳng (flat), 3D cách điệu, đất sét stop-motion hoặc quay người thật (live-action); không viết lẫn các phương thức render xung khắc nhau |
| Tạo hình | Tỷ lệ nhân vật và nhận diện khuôn mặt, độ dày nét vẽ, ngôn ngữ đường viền, kiểu dáng trang phục; không được áp cùng một màu da, chiều cao, khuôn mặt cho tất cả mọi người |
| Màu sắc | Màu nền chủ đạo, màu phụ chính, một lượng nhỏ màu nhấn, cùng sự biến đổi nóng/lạnh ở các phân đoạn then chốt |
| Ánh sáng và bóng đổ | Loại nguồn sáng chính, hướng sáng, độ gắt/mềm, các tầng sáng tối; ảnh thiết lập nhân vật (character sheet) và bối cảnh cốt truyện được phép có cách đánh sáng riêng phục vụ rõ ràng cho từng mục đích |
| Chất liệu | Da, tóc, trang phục, kiến trúc và đạo cụ thể hiện chất liệu trung gian đó như thế nào, dấu vết sử dụng có căn cứ từ câu chuyện hay không |
| Bố cục và chuyển động | Các tầng không gian, góc nhìn thường dùng, chuyển động máy quay và khí chất động tác nhân vật; góc máy cụ thể vẫn phải phục tùng cốt truyện |
| Độ nét và mục cấm | Yêu cầu nhận diện chủ thể, có sử dụng hạt mịn (film grain) hay không, các chất liệu xung khắc cần tránh, chữ chồng hình hoặc chi tiết trang trí thừa |

Mã màu chỉ là tham chiếu phối màu, không phải giá trị pixel cố định cho mọi khung hình; nhiệt độ màu, tiêu cự, tỷ lệ tương phản ánh sáng (lighting ratio) là cách diễn đạt ý đồ nhiếp ảnh hoặc mỹ thuật, không mặc định là tham số chính xác mà model chắc chắn hỗ trợ. Hãy mô tả hiệu ứng nhìn thấy được trước (ví dụ “ánh sáng cửa sổ bên trái chiếu sáng bức tường bên phải”), rồi mới bổ sung con số khi cần. Màu da, màu tóc, vóc dáng do thiết lập nhân vật và thiết kế đã xác nhận quyết định, không lấy máy móc từ bảng màu phong cách.

Tại cùng một địa điểm phải giữ nguyên vị trí nguồn sáng chính trong không gian thế giới, các đồ bày trí cố định và chất liệu. Khi quay phản góc (reverse shot), quan hệ trái/phải của nguồn sáng trong khung hình có thể thay đổi, không được coi “bên trái khung hình sáng” là quy luật bất biến cho mọi góc máy. Mọi thay đổi do thời điểm trong ngày, thời tiết, bật đèn hay chuyển sang không gian khác đều phải có căn cứ.

Bối cảnh thường dùng khung tiền cảnh, chủ thể trung cảnh và độ mở hậu cảnh để thể hiện không gian; phong cách phẳng (flat) dùng sự che khuất, kích thước và phân tầng mảng màu để diễn đạt, không gượng ép làm mờ ống kính (bokeh). Ảnh tài nguyên (asset) cần trình bày rõ danh tính và cấu trúc, còn cảnh phim (shot) mới lựa chọn che khuất, độ sâu trường ảnh (DOF) và khoảng trống (negative space) theo tự sự.

Prompt thuận (positive prompt) ưu tiên viết các đối tượng nhìn thấy được và đặc trưng chất liệu thể hiện; prompt nghịch (negative prompt) chỉ thiết lập riêng khi model hiện tại hỗ trợ, nếu không thì viết lại thành ràng buộc thuận. Cấm đưa “cel-shading” vào đồng thời cả phần thuận lẫn phần nghịch, hoặc viết quay người thật thành render engine PBR. Chủ thể rõ nét không đồng nghĩa với việc cấm toàn bộ nhiễu hạt và nhòe chuyển động: cần phân biệt giữa cấu trúc hạt phim có chủ đích, độ sâu trường ảnh ống kính, vệt nhòe chuyển động video tự nhiên với tình trạng nhiễu mất kiểm soát, mất nét, bệt nhòe toàn khung hình.

Các mục trong mẫu cũ như cấm yếu tố hiện đại, cố định màu da chiều cao nhân vật, cố định vị trí nguồn sáng, bắt buộc dùng một model nào đó không còn được coi là quy tắc xuyên dự án. Lấy thiết lập thế giới, phong cách vẽ đã được người dùng xác nhận và năng lực của model hiện tại làm chuẩn. Biển hiệu, thư từ, chữ trên màn hình có vai trò cốt truyện bên trong khung hình có thể giữ lại; phụ đề, watermark, bảng tiêu đề và các chữ chồng ngoài khung hình chỉ xuất hiện khi có yêu cầu rõ ràng.

## 1. Hoạt hình Nhật Bản thập niên 90 · `2D_90s_japanese_anime`

**Chất liệu và tạo hình**：Tô phẳng cel-shading vẽ tay, đường viền mảnh và mượt mà, mảng màu đồng đều kết hợp một lượng nhỏ lớp bóng đổ rõ ràng. Cảm giác hoài niệm, đời thường, dịu dàng đến từ phối màu và góc quan sát, không dựa vào làm mờ toàn khung hình hay nhiễu hạt thô. Biểu cảm nhân vật tự nhiên, tránh mắt to vô căn cứ, trẻ hóa quá mức và tỷ lệ cường điệu.

**Bảng màu**：Vàng ấm `#F5E6D0`, trắng ngà `#F5F0E8` làm nền đời thường; hồng `#F4D5D5`, xanh bầu trời `#87AEC9`, tím nhạt `#D0C4D6`, hổ phách `#C9A96E` dùng cho các tầng cảm xúc. Tổng thể độ bão hòa trung bình-thấp, màu nhấn chỉ chiếm cục bộ.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Đời thường, học đường | Ánh sáng tự nhiên dịu nhẹ, cân bằng giữa vàng ấm/trắng ngà với xanh xám; giữ rõ bóng khung cửa sổ và bóng nhân vật |
| Rung động, hoàng hôn | Điểm xuyết sắc hồng hoặc cam nhạt, viền sáng ấm của nắng chiều, hậu cảnh có thể giữ lại một chút xanh lạnh |
| Ban đêm, ở một mình | Môi trường xanh nhạt/tím nhạt tạo khoảng cách với điểm sáng ấm từ cửa sổ hoặc đèn đường |
| Hồi ức | Màu sắc hơi nhạt hơn, độ ấm tăng nhẹ, vẫn giữ khuôn mặt và nét vẽ rõ ràng dễ đọc |

**Chất liệu và tài nguyên**：Trang phục dùng nét nếp gấp và mảng màu để thể hiện vải cotton, đồ dệt kim, đồng phục; vân gỗ, phản quang kim loại được giản lược vừa phải thành vân vẽ tay và đường highlight. Ảnh nền cơ bản có thể dùng nền trắng ngà ấm. Chọn đồng phục, áo sơ mi, áo len dệt kim, trang phục đi làm theo đúng niên đại đã xác nhận, không được nhân danh “hoài niệm” mà tự ý xóa bỏ thiết bị bắt buộc trong kịch bản.

**Không gian và chuyển động**：Cửa sổ, hành lang, sân thượng, đường phố, tàu điện tạo nên không gian đời thường; gió thổi rèm cửa, lá cây, hạt mưa có thể dẫn dắt cảm xúc. Thường dùng góc quan sát ổn định, đẩy máy chậm, quay đầu và đổi hướng nhìn tự nhiên; động tác mạnh tăng thêm theo cốt truyện, không ép buộc mọi cảnh quay đều phải chậm.

**Từ khóa neo thuận (Positive Anchor)**：`Hoạt hình Nhật Bản thập niên 90, tô phẳng cel-shading vẽ tay, nét vẽ mảnh mượt mà, tông màu ấm dịu nhẹ, chủ thể rõ nét, chất cảm đời thường hoài niệm`. Với video có thể dùng `hand-drawn cel animation, soft warm tones, clean line art, nostalgic aesthetic`.

**Cần tránh**：Ảnh chụp tả thực, 3D bóng nhựa, neon tràn lan, nét đứt thô, chuyển sắc phức tạp diện rộng, mảng đen nuốt chửng khuôn mặt. Không dùng nhầm `no cel-shading` làm triệt tiêu phong cách này.

## 2. 2D Anime Quốc phong · `2D_chinese_guofeng`

**Chất liệu và tạo hình**：Kiểu dáng phương Đông và thẩm mỹ Tân Quốc Triều (New Guochao), kết hợp render cel-shading của hoạt hình Nhật Bản; nét bút tinh tế, đường nét sạch sẽ song hành cùng mảng màu rõ ràng. Thần thái cổ điển chủ yếu thể hiện qua kiến trúc, phom dáng trang phục, màu sắc và tư thế, không dựa vào việc nhồi nhét tùy tiện hoa văn mây và đồ trang sức vàng.

**Bảng màu**：Trắng ánh trăng `#E8EAF5`, xanh lục lam `#4A9B8A`, xanh chàm `#2B4C7E` tạo nên các tầng màu chính; đỏ chu sa `#C93752`, vàng kim `#D4AF37`, đỏ yên chi `#A94A5F`, nâu son thổ `#965E3E` làm điểm nhấn theo phân đoạn. Độ bão hòa trung bình, nét mực giữ lại chi tiết.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Đời thường sân viện, ấm áp | Nền trắng ánh trăng, điểm xuyết đỏ yên chi diện tích nhỏ, ánh sáng tạt bên hoặc ánh sáng cửa sổ dịu nhẹ |
| Núi rừng, tiên khí | Xanh lục lam/trắng ánh trăng, một ít viền sáng vàng kim, viễn cảnh sương nhẹ còn cận cảnh rõ nét |
| Cung điện, lễ hội | Đỏ chu sa và vàng kim chủ đạo, xác định rõ nguồn sáng từ cửa ra vào/cửa sổ/đèn nến, tránh ánh vàng rực toàn khung hình |
| Đêm trăng, đối đầu | Xanh chàm, màu mực và trắng ánh trăng lạnh, rìa nhân vật hoặc khuôn mặt có mảng sáng dễ đọc |

**Chất liệu và tài nguyên**：Lụa được thể hiện qua mảng sáng tô phẳng và nếp rủ mềm mại, kim loại thể hiện bằng đường highlight ngắn và chuẩn xác, ngọc bích thể hiện bằng sắc trong mờ và mảng màu dịu; không trộn lẫn lỗ chân lông tả thực và tham số engine 3D. Nền trắng ánh trăng nhạt giúp dễ nhận diện tóc tối màu và tà áo.

**Không gian và chuyển động**：Bình phong, rèm voan, cửa sổ chạm trổ, mái đao cong, hành lang tạo nên sự che chắn và phân tầng; tay áo, dải lụa, mưa hoa, lá trúc tăng độ uyển chuyển. Ống kính có thể đẩy chậm hoặc lia nhẹ, động tác chú trọng tư thế và đường nét tạo hình then chốt, không để trang trí lấn át hành vi nhân vật.

**Từ khóa neo thuận (Positive Anchor)**：`2D anime Quốc phong, thẩm mỹ Tân Quốc Triều, kiểu dáng phương Đông, tô phẳng cel-shading, nét bút tinh tế, đường nét rõ ràng, bóng đổ phân tầng cùng tông màu`.

**Cần tránh**：Ảnh người thật, 3D nhựa dày nặng, viền đen thô, bóng đổ đen bẩn, yếu tố kỳ ảo phương Tây hoặc cyberpunk vô căn cứ; trang phục không được chỉ đổi màu để giả làm thay đồ mới.

## 3. Thiết kế 2D phẳng · `2D_flat_design`

**Chất liệu và tạo hình**：Mảng màu thuần, hình học và đường viền đều rõ, giản lược ngũ quan và cấu trúc. Không có bóng đổ thật, chuyển sắc (gradient), texture chất liệu và khối 3D; “phương án ánh sáng bóng đổ” ở đây được chuyển dịch thành tổ hợp mảng màu và vùng sắc độ sáng tối, không được đánh sáng tả thực.

**Bảng màu**：Xanh dương `#3B82F6`, cam `#F59E0B`, trắng, xám làm nền tảng; tím `#C084FC`, hồng `#FB7185`, vàng nhạt `#FDE047`, xanh bạc hà `#5EEAD4` dùng làm điểm nhấn. Có thể bão hòa khá cao, nhưng phải kiểm soát số lượng màu và diện tích mảng màu lớn.

| Tình huống | Phương án mảng màu |
|---|---|
| Đời thường, ấm áp | Cam và trắng ngà chiếm diện tích lớn, xanh dương làm phụ trợ |
| Rung động, nhẹ nhàng | Hồng kết hợp cam hoặc vàng nhạt, một ít họa tiết hình học trang trí |
| Công sở, lý trí | Xanh dương, xám lạnh, trắng, các hình chữ nhật tạo trật tự |
| Cảnh đêm, hồi ức | Xanh đậm/tím phối các chấm nhỏ màu vàng; hồi ức có thể giảm độ bão hòa tổng thể |

**Chất liệu và tài nguyên**：Sự khác biệt giữa kim loại, gỗ, vải được diễn đạt qua đường viền, màu bản thể và cực ít nét ký hiệu, không xuất hiện highlight chuyển sắc, vi vân sợi vải, lỗ chân lông hay khúc xạ trong suốt. Các biến thể giữ nguyên ngôn ngữ hình học gốc, hư hại nứt vỡ dùng ít nét nứt rõ ràng, trạng thái ẩm ướt không tự động thêm ánh sáng khối (volumetric light).

**Bố cục**：Dựa vào sự chồng lớp, kích thước, phân vùng mảng màu và khoảng trống để phân biệt trước sau; hình tròn gợi cảm giác thân thiện, hình tam giác chỉ phương hướng, hình chữ nhật biểu thị sự ổn định. Mối quan hệ đến từ bố cục cụ thể, không cần gán ý nghĩa cảm xúc cố định cho từng loại hình khối.

**Chuyển động**：Dịch chuyển rõ ràng, biến đổi đường viền và động tác then chốt tinh gọn; bố cục cố định hoặc lia máy ngang (pan/truck) sẽ an toàn hơn. Tránh độ sâu trường ảnh ống kính tả thực, bay vòng xuyên cảnh và mô phỏng chất liệu theo trọng lực không có căn cứ.

**Từ khóa neo thuận (Positive Anchor)**：`Thiết kế 2D phẳng, vector art, tạo hình hình học, tô màu thuần, đường nét rõ ràng đồng đều, phân vùng mảng màu, khoảng trống, không bóng đổ không chuyển sắc`.

**Cần tránh**：`3D rendering, photorealism, shadows, gradients, textures, realistic lighting`. Thời đại và đồ vật do dự án quyết định, không được vì mẫu cũ thỉnh thoảng có chữ “cổ phong” mà sửa lại thế giới hiện đại.

## 4. Hoạt hình ngôn tình đô thị trưởng thành · `2D_mature_urban_romance`

**Chất liệu và tạo hình**：Tỷ lệ nhân vật trưởng thành, tô màu cel-shading, nét mảnh rõ ràng và ánh sáng bóng đổ kịch tính tông trầm (low-key). Gương mặt tinh tế và phân lớp chất liệu vải phục vụ cho các cảnh tình cảm đô thị, biểu cảm thể hiện qua những biến đổi nhỏ ở ánh mắt, khóe miệng, đường chân mày; không mặc định phong cách chibi hay cường điệu hài hước.

**Bảng màu**：Xanh nhạt `#B8D4E3`, xanh xám `#7A8B99`, màu mực `#1A1A2E`, bạc `#C0C7CE` làm nền lạnh; hồng sữa `#F2D7D5`, hổ phách `#C9A96E`, trắng ngà làm điểm ấm cảm xúc. Độ bão hòa trung bình-thấp, độ tương phản sáng tối khá mạnh, vùng tối vẫn có phân tầng chi tiết.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Rung động, thân mật | Ánh sáng tạt bên/ánh sáng viền (rim light) ấm dịu trên nền lạnh, tập trung vào ánh nhìn và phản ứng khuôn mặt |
| Công sở, kiềm chế | Ánh sáng cửa sổ cùng chất liệu xanh xám/bạc, phân tách rõ ràng nhân vật và không gian kính |
| Đối đầu, nhẫn nhịn | Ánh sáng tạt bên gắt, bóng đổ sâu hơn, biến đổi căng thẳng ở đường môi hoặc ánh mắt |
| Hòa giải, hồi ức | Tăng dần sắc hổ phách và hồng, giữ tính liên tục màu sắc vốn có |

**Chất liệu và tài nguyên**：Áo vest, sơ mi, áo khoác dài, váy thể hiện nếp gấp đúng form cắt may và sự khác biệt chất liệu; kính, nội thất gỗ, kim loại thể hiện bằng nét vẽ 2D, tránh thêm các từ chất liệu nhiếp ảnh/PBR chỉ để đạt “chi tiết cực độ”.

**Không gian và chuyển động**：Trước cửa sổ căn hộ, vách ngăn văn phòng, quán cà phê, đường phố đêm mưa; khung cửa và hình phản chiếu tạo khoảng cách trong mối quan hệ. Đẩy máy chậm, phản ứng tĩnh, lệch hướng nhìn phù hợp với đối thoại tinh tế; chuyển động nhẹ của tà áo và rèm cửa hỗ trợ cảm xúc.

**Từ khóa neo thuận (Positive Anchor)**：`Hoạt hình ngôn tình đô thị trưởng thành, tô màu cel-shading, đường nét rõ ràng, bố cục điện ảnh, ánh sáng bóng đổ kịch tính tông trầm, nền lạnh điểm ấm, vi biểu cảm kiềm chế`.

**Cần tránh**：Ảnh chụp tả thực, chất cảm nhựa 3D, huỳnh quang mất kiểm soát, khuôn mặt trẻ hóa quá mức, bối cảnh cổ đại giả tạo. Máy tính, điện thoại hiện đại... tồn tại theo kịch bản, không áp dụng lại các mục cấm tự mâu thuẫn với bối cảnh hiện đại trong mẫu cũ.

## 5. Render hoạt hình 3D · `3D_anime_render`

**Chất liệu và tạo hình**：3D cách điệu có khối không gian thực, giữ đường viền rõ ràng kiểu cel-shading, chất liệu chi tiết cao nhưng đã được thiết kế tiết chế. Cảm giác đời sống đô thị ấm áp song hành cùng tạo hình hoạt hình nổi khối; tỷ lệ nhân vật lấy theo thiết kế đã xác nhận, không thể vừa yêu cầu “tỷ lệ cách điệu” vừa “tuyệt đối cấm tỷ lệ hoạt hình”.

**Bảng màu**：Cam ấm `#F5A673`, xanh bầu trời `#87AEC9`, hồng `#F4D5D5`, xanh bạc hà `#9DC2A5`, hổ phách và trắng ngà. Khá tươi sáng nhưng không chói huỳnh quang, chuyển tiếp sáng tối mềm mại, đường viền vẫn rõ.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Sáng sớm, đời thường | Ánh sáng tự nhiên dịu nhẹ, vàng ấm/trắng ngà phối ánh sáng bầu trời lạnh |
| Quán cà phê, tại nhà | Ánh sáng tạt bên ấm, vải vóc và bề mặt gỗ giữ được độ nổi khối phân tầng |
| Làm việc, học đường | Ánh sáng đỉnh đầu trung tính và ánh sáng phụ môi trường, tránh toàn cảnh quá ấm |
| Hoàng hôn, cảnh đêm | Ánh sáng viền hổ phách, hồng cam cục bộ; đèn ấm ban đêm đối chiếu với không gian xanh lam |

**Chất liệu và tài nguyên**：Trang phục có nếp gấp đáng tin cậy, kim loại có highlight cách điệu, đồ ăn có bề mặt ấm mịn; da không làm lỗ chân lông cấp độ ảnh chụp hay bóng loáng như tượng sáp. Độ chi tiết của model tập trung vào khuôn mặt, bàn tay, mép trang phục và đường viền đạo cụ.

**Không gian và chuyển động**：Cửa ra vào, cửa sổ, hành lang, cầu thang tạo chiều sâu không gian khối; mây, đèn xe, rèm cửa có thể chuyển động nhẹ. Động tác tự nhiên mượt mà, trọng tâm hợp lý, chuyển động máy quay có lộ trình không gian rõ ràng, không áp dụng nhịp giật stop-motion của đất sét.

**Từ khóa neo thuận (Positive Anchor)**：`Render hoạt hình 3D, chất cảm cel-shading, đường viền rõ nét, chất liệu cách điệu chi tiết cao, ánh sáng điện ảnh tông ấm dịu, không gian nổi khối`.

**Cần tránh**：Ảnh chụp tả thực, nhựa rẻ tiền, low-poly, bóng đổ đen kịt, phẳng hóa hoàn toàn; không dùng thuật ngữ chất liệu để lấn át mô tả nhận diện nhân vật.

## 6. 3D Quốc phong · `3D_chinese_traditional`

**Chất liệu và tạo hình**：Dựng hình 3D độ chính xác cao, chất liệu PBR đáng tin cậy, bóng tiếp xúc (contact shadow) và chiều sâu không gian; kiểu dáng truyền thống phương Đông là khung xương. Khí chất cổ điển đến từ kết cấu, chế tác và ánh sáng, không phải lấy tranh minh họa 2D rồi thêm độ sâu trường ảnh.

**Bảng màu**：Trắng ánh trăng `#E0E8F0`, xanh lục lam `#4A8C7E`, đỏ chu sa `#B22222`, xanh chàm `#3B4B7C`, vàng kim `#D4AF37`, màu mực. Tổng thể độ bão hòa trung bình, đỏ và vàng kim có thể lộng lẫy nhưng không được lấn át nhân vật và kết cấu bối cảnh.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Cung điện, lễ hội | Đỏ vàng kim và trắng ánh trăng, ánh sáng cửa ra vào/cửa sổ và ánh đèn phân tầng, highlight kim loại không bị cháy sáng |
| Núi rừng, tĩnh lặng | Xanh lục lam/trắng ánh trăng, lớp ánh sáng khối (volumetric light) mỏng, phân biệt rõ chất liệu cận cảnh và lớp không khí viễn cảnh |
| Trong nhà ấm áp | Ánh sáng ấm đỏ yên chi/vàng kim cục bộ, gỗ, lụa, ngọc đều có độ phản quang khác nhau |
| Đêm trăng, đe dọa | Nền lạnh xanh chàm/màu mực, một ít điểm sáng ấm hoặc ánh sáng viền rõ nét |

**Chất liệu và tài nguyên**：Lụa có độ bóng dệt và độ rủ; gỗ có vân và lớp bóng thời gian (patina) hợp lý; kim loại có độ phản xạ và độ nhám (roughness) phân biệt; ngọc bích ấm mịn thấu quang; gốm sứ có lớp men. Chất liệu đa dạng khác nhau, không được đồng nhất thành nhựa. Nền ảnh thiết lập nhân vật có thể dùng xám trung tính để tránh mất đường viền áo trắng.

**Không gian và chuyển động**：Mái đao cong, đấu củng, ngói, chấn song cửa sổ có cấu tạo chuẩn xác; bình phong, màn voan tham gia vào việc xuyên sáng và che chắn. Tay áo, dải lụa bay, cây cối lay động theo gió phải có nguồn gốc rõ ràng; đẩy kéo máy vững vàng hoặc xoay quanh nhẹ để phô diễn không gian, động tác cốt truyện không bị giới hạn bởi “toàn bộ slow-motion”.

**Từ khóa neo thuận (Positive Anchor)**：`3D Quốc phong, dựng hình độ chính xác cao, chất liệu vật lý PBR, màu sắc truyền thống Trung Hoa, kiểu dáng kiến trúc và trang phục phương Đông, ánh sáng khối, bóng tiếp xúc, chiều sâu không gian`.

**Cần tránh**：Model thô (low-poly), texture thô ráp, phản quang nhựa đồng đều, minh họa phẳng, cyberpunk hoặc kỳ ảo phương Tây vô căn cứ; ảnh người thật cũng không phải chất liệu mặc định của nhánh này.

## 7. Đất sét Stop-motion · `3D_clay_stopmotion`

**Chất liệu và tạo hình**：Nhân vật đất sét nặn thủ công, bối cảnh thu nhỏ (miniature) và cảm giác quay stop-motion. Đường nét tròn trịa, vết ấn ngón tay nhỏ, vết khắc dụng cụ và sự không hoàn hảo của chất liệu là đặc trưng phong cách, không nên xem là lỗi để mài phẳng toàn bộ.

**Bảng màu**：Kem `#F5E6D0`, đỏ đất nung `#C96E5A`, xanh bầu trời `#87AEC9`, tím nhạt `#D0C4D6`, hổ phách, xanh bạc hà, trắng ngà. Ấm áp dịu nhẹ, màu sắc có chất cảm của màu vẽ thủ công.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Đời thường, trong nhà | Ánh sáng tạt bên sân khấu dịu nhẹ, màu kem và đất nung, bóng đổ nhẹ nhưng nhìn rõ |
| Tự nhiên, kỳ ảo | Cây cối thu nhỏ và ánh sáng điểm ấm, điểm xuyết cục bộ chứ không phát sáng toàn cảnh |
| Cảnh đêm, hồi ức | Môi trường xanh nhạt và đèn ấm nhỏ, hồi ức có thể giảm độ bão hòa nhưng không xóa mất vân đất sét |

**Chất liệu và tài nguyên**：Tóc được nặn từ các lọn đất sét có vết khắc, không tạo từng sợi tóc cấp độ ảnh chụp. Khuôn mặt, vải áo có thể giữ lại dấu vân tay khi nặn; mảnh vải, gỗ, kim loại thật cỡ nhỏ có thể dùng làm đạo cụ thu nhỏ miễn là tỷ lệ nhất quán với thế giới thủ công. Nền cơ bản có thể dùng màu kem ấm.

**Không gian và chuyển động**：Mặt bàn, chậu hoa, sách vở, tường gạch mang tỷ lệ bối cảnh thu nhỏ; độ sâu trường ảnh nông giúp nhấn mạnh mô hình tiểu cảnh, nhưng mắt, đường nét của nhân vật chính và đạo cụ then chốt phải rõ ràng. Động tác có độ khựng nhẹ kiểu stop-motion và cảm giác tinh chỉnh thủ công, không được biến toàn bộ thành 3D kỹ thuật số mượt mà.

**Từ khóa neo thuận (Positive Anchor)**：`Hoạt hình đất sét stop-motion, nặn thủ công, kết cấu bề mặt đất sét rõ ràng, vết ấn ngón tay nhỏ, bối cảnh thu nhỏ, ánh sáng ấm dịu nhẹ, độ sâu trường ảnh nông rõ chủ thể`.

**Cần tránh**：Đồ chơi nhựa trơn bóng, bề mặt kỹ thuật số quá hoàn hảo, vector phẳng, nét viền cel-shading, neon gắt, mờ nhòe toàn khung hình; lia máy tốc độ cao (whip pan) và xoay liên tục không có căn cứ tự sự sẽ phá hỏng khí chất quay thủ công.

## 8. 3D Quốc phong Cyberpunk · `3D_guofeng_cyber`

**Chất liệu và ranh giới**：3D độ chính xác cao và chất liệu PBR, kiểu dáng Trung Hoa là chủ thể, kết cấu cơ khí công năng (techwear/mecha) và hiệu ứng ánh sáng công nghệ phải có công dụng cụ thể. Tri thức cũ bao hàm đồng thời hai ngữ cảnh thiên truyền thống và cyberpunk rõ nét: khi không có manh mối công nghệ thì không tự ý lắp tay chân giả cơ khí cho nhân vật hay treo đèn neon lên kiến trúc.

**Bảng màu**：Nền truyền thống như trắng ánh trăng, xanh lục lam, xanh chàm; đỏ chu sa/vàng kim làm tầng nghi lễ; phát sáng xanh lơ (cyan) hoặc hồng tím làm điểm nhấn có kiểm soát. Xác định màu chủ đạo của vật phẩm truyền thống trước, sau đó mới xác định màu sắc và độ sáng của bộ phận công nghệ; tránh cả khung hình chỉ còn ánh sáng tràn xanh tím.

| Tình huống | Cách kết hợp kết cấu truyền thống và tầng công nghệ |
|---|---|
| Cung điện, nghi lễ | Cột kèo đỏ chu sa cùng chi tiết kim loại/hologram cục bộ, bản thân kết cấu vẫn dễ nhận diện |
| Hoa viên, nơi ở | Chấn song cửa sổ, bình phong, chất liệu gỗ/ngọc mang thiết bị cảm biến hoặc máy chiếu nhỏ |
| Thương mại đô thị, giao thông | Vách kính Tân Trung Hoa, kết cấu kim loại dạng mộng gỗ, nhà ga và bảng chỉ dẫn mang họa tiết hình học Trung Hoa |
| Chợ đêm mưa, trinh thám | Phố ngõ và đường nét biển hiệu Trung Hoa, dải đèn có kiểm soát phản chiếu trên mặt đường ướt, vùng tối giữ lại chất liệu thật |

**Chất liệu và tài nguyên**：Lụa có thể dệt kèm mạch điện mảnh, ngọc kết hợp với titan, đồng thanh kết hợp với khớp cơ khí, mũ mão truyền thống kết hợp với linh kiện chức năng nhỏ. Mỗi thiết kế phải nêu rõ vật mang, cách thức kết nối và công dụng; không được dán nổi các ký hiệu phát sáng không liên quan. Ở các góc độ khác nhau phải giữ sự liên tục của cổng kết nối, vị trí phát sáng và các lớp trang phục.

**Mẫu nhận diện nhân vật**：`[Tuổi/thân phận], [hai đến ba đặc điểm khuôn mặt và đường chân tóc giúp phân biệt], [khí chất nhân vật], [tư thế hình thể và kiểu dáng trang phục], 3D độ chính xác cao, biểu cảm trung tính, khuôn mặt rõ nét`. Tệp nhân vật cơ bản cũ chỉ cung cấp hạt giống đặc tả cực cận (ECU) khuôn mặt; quy trình này bổ sung đầy đủ tư liệu nhận diện khuôn mặt cùng toàn thân chính diện - góc nghiêng - phía sau, không nhầm lẫn ảnh cực cận là tài nguyên nhân vật hoàn chỉnh.

**Trường hợp đặc biệt cho tư liệu bối cảnh**：Bối cảnh cơ bản và bối cảnh phái sinh áp dụng thiết lập 4 hướng 2×2 cùng một tâm điểm: trên-trái là phía trước, trên-phải là bên phải, dưới-trái là phía sau, dưới-phải là bên trái. Cả 4 hướng dùng chung cao độ điểm nhìn, vị trí kiến trúc và thiết bị trong không gian thế giới, thời điểm thời tiết và nguồn sáng; biến thể kế thừa bố cục ảnh cha; phương pháp và mẫu cụ thể xem tại [Thiết lập bốn hướng bối cảnh](assetDesign.md#国风赛博场景四方向设定). Đầu ra storyboard là khung hình đơn, không được kế thừa bố cục 4 ô của ảnh thiết lập vào phim thành phẩm.

**Không gian và chuyển động**：Mái đao cong, cửa sổ hoa văn, tạo hình sơn thủy cùng tồn tại với hình chiếu công năng; có thao tác trước rồi mới có phản hồi thiết bị. Tay áo và bộ phận cơ khí đều có trọng lượng riêng, chuyển động máy vững vàng và biến đổi công nghệ phục vụ cho động tác, không rung lắc ngẫu nhiên, nháy màn hình lỗi (glitch) hay lóe sáng bừa bãi.

**Từ khóa neo thuận (Positive Anchor)**：`3D Quốc phong Cyberpunk, dựng hình độ chính xác cao, chất liệu PBR, lấy kiểu dáng Trung Hoa làm cốt lõi, kết hợp chất liệu truyền thống và kết cấu cơ khí công năng, tự phát sáng có kiểm soát, thống nhất màu nền truyền thống và điểm nhấn công nghệ`. Ngữ cảnh thuần truyền thống thì bỏ mô tả cyberpunk và phát sáng.

**Cần tránh**：Đô thị cyberpunk chung chung không có kết cấu Trung Hoa, neon đầy màn hình, cháy sáng tràn che lấp chất liệu, phụ kiện lơ lửng, hiệu ứng năng lượng vô nhân quả. Tệp `prefix.md` cũ chỉ có dòng “không cần bất kỳ tiền tố nào”, do đó quy ước thực thi ở đây xuất phát từ quy tắc mỹ thuật và đạo diễn cùng thư mục, chứ không phải tự bịa ra một tiền tố cũ.

## 9. Người thật cổ phong · `realpeople_ancient_chinese`

**Chất liệu và tạo hình**：Nhiếp ảnh điện ảnh người thật trong thế giới Trung Hoa cổ điển. Kết cấu da tự nhiên, sợi tóc thật và trọng lực vải vóc; trang phục và kiến trúc tuân thủ thời đại đã xác nhận hoặc thiết lập hư cấu; mô tả bằng chất liệu và nguồn sáng có thể quay chụp thực tế, tránh thuật ngữ engine 3D.

**Bảng màu và ánh sáng bóng đổ**：Trắng ánh trăng, xanh chàm, màu mực, xám bạc tạo nền cổ điển; hổ phách/vàng kim/đỏ yên chi tăng độ ấm với lượng nhỏ. Dải nhiệt độ màu trong tiền tố cũ và tài liệu đạo diễn không hoàn toàn đồng nhất, nên không cố định một con số duy nhất áp cho mọi bối cảnh; cụ thể lấy nguồn và hiệu ứng của ánh sáng trời, ánh trăng, ánh sáng cửa sổ, ánh nến làm chuẩn.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Sân viện, ban ngày | Ánh sáng trời khuếch tán tự nhiên, phân tầng rõ ràng giữa nhân vật với kiến trúc gỗ đá |
| Phòng riêng, ấm áp | Chiếu sáng tạt bên từ nến ấm/ánh sáng cửa sổ, lụa và da không bị bóng sáng quá mức |
| Đêm trăng, ở một mình | Môi trường xanh chàm và viền sáng trắng bạc, đèn ấm cục bộ, vùng tối vẫn thấy được đường nét |
| Nghi lễ, đối đầu | Ánh sáng bóng đổ phân mảng qua bình phong hoặc chấn song cửa sổ, tương phản khá mạnh và hướng nhìn rõ ràng |

**Chất liệu và tài nguyên**：Độ rủ và vân dệt của lụa, gai, bông khác nhau; độ phản quang của kim loại, ngọc, gốm sứ khác nhau; sau khi trang điểm vẫn giữ được chất cảm da thật, không được làm mịn thành mặt silicon. Dấu vết tuổi tác và sử dụng do trải nghiệm của nhân vật và đồ vật quyết định, không làm cũ đồng loạt.

**Không gian và chuyển động**：Màn trướng, vòm cửa, hành lang, cây cối sân viện tạo thành khung hình và chiều sâu. Tà áo, sợi tóc, hạt mưa có nguồn tác động vật lý; động tác cảnh tâm lý (văn hí) hàm súc, tốc độ cảnh võ thuật (võ hí) theo cốt truyện, lựa chọn ống kính giúp khán giả nhìn rõ động tác và mối quan hệ.

**Từ khóa neo thuận (Positive Anchor)**：`Nhiếp ảnh điện ảnh người thật cổ phong, chi tiết da tự nhiên, vải vóc và chất liệu thật, hướng nguồn sáng rõ ràng, không gian cổ điển phương Đông, chủ thể rõ nét, bố cục điện ảnh`.

**Cần tránh**：Da nhựa, cà mịn da quá mức, nhân vật game 3D, anime 2D, đồ vật hiện đại lệch thiết lập, cháy sáng mất kiểm soát và filter nặng. Ảnh thiết lập tài nguyên có thể đặt chính giữa, dùng ánh sáng mềm studio, không áp dụng quy tắc “cấm tuyệt đối đặt giữa hoặc chụp studio” trong mẫu storyboard.

## 10. Điện ảnh đô thị người thật · `realpeople_modern_city`

**Chất liệu và nhân vật**：Phim điện ảnh đô thị Trung Quốc đương đại mang phong cách kiềm chế, quan sát. Cảm giác người thường đời thực, dáng đứng bất đối xứng tự nhiên, vi biểu cảm và trọng tâm cơ thể quan trọng hơn tư thế người mẫu hoàn hảo. Giữ lại lỗ chân lông, nếp nhăn mảnh, nốt ruồi nhỏ, tóc con, dấu vết mặc trang phục; đây là những manh mối nhận diện, không được chỉnh sửa xóa hết vì lý do “độ nét cao”.

**Nguồn sáng đi trước**：Màu sắc đến từ ánh nắng thật và hệ thống đèn thực tế. Xám sương, trắng đô thị, xanh tím than là nền phổ biến; ánh nắng sớm, nắng chiều, đèn bàn, đèn đường có thể ấm, còn ánh sáng trời, đèn huỳnh quang, màn hình có thể lạnh. Hãy nêu rõ ánh sáng chính (key light) đến từ đâu trước, rồi mới viết ánh sáng phản xạ và ánh sáng phụ (fill light), không phủ filter xanh-cam (teal & orange) hoặc nâu trà lên toàn bộ bối cảnh.

| Tình huống | Công thức nguồn sáng thực thi được |
|---|---|
| Văn phòng ban ngày, đời sống thư giãn | Ánh sáng cửa sổ diện rộng được làm dịu qua rèm, màn hình hoặc đèn trong nhà chỉ làm ánh sáng phụ cục bộ |
| Nhà ở ấm áp, hơi thở phố thị đời thường | Ánh sáng ấm từ đèn bàn/đèn thả/đèn đường chủ đạo, ánh sáng trắng lạnh của cửa hàng có thể đối trọng cục bộ |
| Đêm mưa ở một mình | Môi trường ánh sáng trời lạnh, đèn đường ấm phản chiếu bóng trên mặt đường ướt, vệt mưa trên kính tán xạ các điểm sáng |
| Trinh thám, yếu lòng lúc đêm khuya | Ánh sáng gắt một bên rõ rệt hoặc một ngọn đèn nhỏ, vùng tối giữ lại hình khối và chi tiết mờ nhạt |
| Hoàng hôn chuyển đêm | Nắng chiều rút dần, bầu trời xanh tím song hành với ánh đèn ấm mới bật, việc bật tắt đèn có logic thời gian |

**Ngữ pháp nhiếp ảnh**：24–28mm có thể nhấn mạnh sự bao bọc của không gian, 35mm phù hợp để con người và môi trường cùng hiện diện, 50mm phù hợp cho cái nhìn quan sát khách quan, 85mm giúp nén hậu cảnh và tập trung vào cảm xúc, ống kính tele thể hiện khoảng cách quan sát từ xa; đây là gợi ý góc nhìn, không phải tham số bắt buộc model hiện tại phải có. Cho phép nhịp thở cầm tay nhẹ (handheld), gimbal bám theo, quan sát cố định và chuyển nét (rack focus).

**Phân biệt tài nguyên**：Nhân vật là bản ghi chụp studio cùng một lần gồm khuôn mặt và toàn thân chính diện - góc nghiêng - phía sau, dáng đứng tự nhiên và nhất quán. Bối cảnh là ảnh chụp không gian đơn chiếc không có người, giữ lại vết mài mòn sàn nhà, dấu vân tay trên kính cửa sổ, nửa ly nước hay chiếc ghế đặt lệch và các manh mối sinh hoạt. Đạo cụ là ảnh chụp tĩnh vật đơn chiếc, có mặt bàn thật/giấy nền xám, bóng đổ tự nhiên đúng hướng rõ ràng; không mặc định trưng bày dạng 4 ô dựng hình.

**Chất liệu và môi trường**：Vết nhăn nhẹ của vải cotton, độ bạc màu của denim, nếp gấp da thuộc, vết xước nhẹ kim loại, vệt nước trên bê tông, phản chiếu kính thể hiện quá trình sử dụng thực tế. Nhận diện địa phương thể hiện qua kiến trúc, đường phố, cây xanh, kiểu dáng đồ vật và biển chỉ dẫn tiếng Trung khi cần thiết; không thể yêu cầu mọi đạo cụ đều tự dưng có thương hiệu hay văn bản dài chính xác. Khi kịch bản yêu cầu đồ mới mua thì cho phép trạng thái mới tinh.

**Chuyển động và hạt phim**：Từ dồn trọng tâm về trước đến đứng dậy, từ cầm ly đến chạm bàn rồi thả ngón tay, viết rõ nhân quả động tác; gió thổi rèm cửa, ánh đèn xe quét qua đều có nguồn phát. Có thể giữ lại lượng vừa phải hạt phim mịn điện ảnh và nhòe chuyển động video tự nhiên, chủ thể vẫn nhận diện được, không để mẫu chung “không nhiễu/không hạt” xóa bỏ.

**Từ khóa neo thuận (Positive Anchor)**：`Nhiếp ảnh điện ảnh đô thị người thật, đô thị Trung Quốc đương đại, ánh sáng tự nhiên và ánh sáng thực cảnh, kết cấu da thật, nếp nhăn quần áo qua sử dụng, dấu vết đời sống, vi biểu cảm kiềm chế`. Bổ sung theo từng cảnh quay `handheld camera breathing`, `film grain texture` hoặc `smooth camera movement`, không cộng dồn tất cả.

**Cần tránh**：CG/PBR/game engine, mặt giả nhựa, cà mịn không lỗ chân lông, căn hộ mẫu mới tinh vô căn cứ, dáng tạo mẫu sàn diễn, neon tràn lan và filter rẻ tiền. Không được gộp nhánh này thành phong cách tả thực ngôn tình ngọt ngào tinh tế ở bên dưới.

## 11. Tả thực đô thị ngọt ngào · `realpeople_urban_modern`

**Chất liệu và tạo hình**：Nhiếp ảnh tả thực người thật, đời sống ấm áp, thể hiện mối quan hệ trực diện, tạo hình hiện đại khá tinh tế cùng độ tương phản sáng tối mạnh. Giữ lại chi tiết da và chất liệu, hướng tới “chân thực nhưng đẹp mắt”; tách biệt với chất đời thường ngẫu nhiên, thô mộc và tính quan sát của nhánh trên.

**Bảng màu**：Trắng kem `#F5F0E8`, xám sang trọng `#8A8A8A`, xanh lạnh `#5E7485` làm nền đô thị; hồng kem `#F4D7D5`, hổ phách `#C9A96E` dùng cho tiêu điểm thân mật; bạc `#C0C7CE` và xám be dùng cho chất liệu hiện đại. Độ bão hòa trung bình-thấp, tương phản mạnh, nền lạnh điểm ấm, chứ không phải kiểu thanh thuần tương phản thấp từ đầu đến cuối.

| Tình huống | Xử lý ánh sáng & màu sắc |
|---|---|
| Lần đầu gặp gỡ, đời thường | Nền trắng kem/xám, ánh sáng ấm cục bộ, chủ thể và hậu cảnh có sự phân tách sáng tối |
| Công việc, xung đột | Xám/xanh lạnh, ánh sáng môi trường trắng lạnh cùng bóng đổ sâu hơn, giữ chi tiết khuôn mặt |
| Rung động, hẹn hò | Ánh sáng tạt bên ấm chiếu vào tiêu điểm mối quan hệ nhân vật, điểm xuyết hồng kem/hổ phách |
| Hòa giải, dạo đêm | Trước lạnh sau ấm; ánh sáng cửa sổ ban đêm hoặc điểm sáng ấm đèn đường song hành cùng hậu cảnh lạnh |

**Chất liệu và tài nguyên**：Đường cắt may vest, chất vải sơ mi, phản chiếu kính, thiết bị kim loại, nội thất gỗ đều phải rõ ràng đáng tin. Lớp tóc phân tách rõ nhưng không giả như tóc giả; màu da và tỷ lệ nhân vật vẫn do nhân vật cụ thể quyết định. Phụ kiện giúp tăng nhận diện, nhưng không tùy tiện thêm bớt theo từng cảnh quay.

**Không gian và chuyển động**：Căn hộ, văn phòng, quán cà phê, tàu điện ngầm, thang máy, hành lang thể hiện nhịp đi làm và những khoảnh khắc dừng lại; khung cửa sổ, kính và vòm cửa thể hiện khoảng cách nhân vật. Đẩy máy chậm dịu dàng, bám theo và cảnh phản ứng (reaction shot) giúp củng cố mối quan hệ, cụ thể hóa động tác then chốt và hướng ánh nhìn.

**Từ khóa neo thuận (Positive Anchor)**：`Nhiếp ảnh tả thực người thật đô thị hiện đại, độ tương phản mạnh, chi tiết da và bề mặt vải rõ nét, cắt may hiện đại, chất liệu thật, nền lạnh điểm ấm, thể hiện mối quan hệ ấm áp`.

**Cần tránh**：Chất liệu hoạt hình/CG, cà mịn da quá mức, tương phản thấp kèm làm mờ mềm (soft focus) nặng phủ lên mọi thứ, ô nhiễm ánh sáng neon gắt, trang phục và kiến trúc cổ đại vô căn cứ. Cho phép biển đèn đô thị cần cho cốt truyện; không được chép lại câu mâu thuẫn trong tài liệu cũ kiểu một bên đưa phương án cảnh đêm neon, một bên lại cấm toàn bộ màu sắc hiện đại.

## Hiện thực hóa phong cách vào tài nguyên và storyboard

1. Chọn chất liệu thể hiện và quy tắc thị giác chính từ các nhánh trên; nếu phối hợp phong cách (hybrid) thì phải nêu rõ phong cách nào là chủ thể, phối trộn ở những khía cạnh nào và trình bày dưới dạng đề xuất chờ xác nhận, không được âm thầm pha trộn.
2. Ghi lại bảng màu cụ thể, ranh giới tạo hình nhân vật, nguồn sáng bối cảnh và cách diễn đạt chất liệu trên canvas tài nguyên; viết rõ “áp dụng những quy tắc nào, những điểm nào điều chỉnh theo thiết lập của phim này”, không được chỉ ghi tên phong cách.
3. Prompt của từng tài nguyên chỉ lấy các quy tắc liên quan đến loại tài nguyên đó. Ảnh thiết lập nhân vật không nhồi nhét cả bộ từ khóa không gian đô thị; tài nguyên bối cảnh không trộn lẫn nhân vật; tài nguyên đạo cụ không dính bàn tay diễn viên.
4. Storyboard kế thừa khuôn mặt, trang phục, không gian và ánh sáng màu sắc nền tảng của tài nguyên đã xác nhận, chỉ điều chỉnh cỡ cảnh, góc máy, động tác và biểu cảm theo từng cảnh quay. Biến đổi màu sắc cảm xúc theo ý đồ đạo diễn phải nêu rõ phân cảnh kích hoạt và tính liên tục.
5. Kiểm tra xem từ khóa thuận và nghịch có xung đột không, tư liệu có bị lệch chất liệu thể hiện không, chi tiết có che lấp đặc điểm nhận diện không; chỉ kết luận phong cách đã đạt sau khi đọc lại hình ảnh thực tế, viết prompt rồi không đồng nghĩa với việc kết quả sinh ra đã làm được.
