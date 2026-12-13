# Ánh sáng & Màu sắc

Phương pháp ánh sáng và màu sắc dùng chung cho Asset và Shot: màu sắc chia thành mấy lớp, ánh sáng đến từ đâu, viết vào Prompt như thế nào, và làm sao để không bị nhảy tông giữa các Shot.

Văn bản phong cách mỹ thuật được khóa cứng trong `AGENTS.md` của dự án quy định "bộ phim này trông như thế nào"; tài liệu này quy định "ánh sáng và màu sắc của Shot này được triển khai ra sao trong khuôn khổ phong cách đó", không thay đổi phong cách mỹ thuật.

## Một. Tách biệt ba lớp: Màu gốc, Chiếu sáng, Chỉnh màu

| Lớp | Quyết định điều gì | Viết ở đâu |
|---|---|---|
| Màu gốc & bề mặt của Asset | Màu sắc cố hữu, kết cấu, độ nhám hoặc độ xuyên sáng của quần áo, lông tóc, tường, đạo cụ | Điểm neo Asset & hạng mục cần giữ nguyên |
| Ánh sáng môi trường & phản ứng vật liệu | Ánh sáng đến từ đâu, chiếu tới đâu, quan hệ sáng tối; cùng một bề mặt phản xạ hay xuyên sáng như thế nào | Trạng thái bối cảnh, không gian & chiếu sáng của Shot |
| Xử lý màu sắc cuối cùng | Cân bằng trắng, thiên hướng màu tổng thể, quan hệ sáng tối & độ bão hòa, độ tương phản, chất liệu hình ảnh | Văn bản phong cách trong ảnh Asset (được đưa vào video qua ảnh tham chiếu) + khối phong cách của Shot |

**Xác định màu gốc trước, tiếp theo đọc khung giờ hiện tại và nguồn sáng thực tế, cuối cùng mới quyết định màu sắc tổng thể.** Áo sơ mi trắng dưới ánh đèn ấm có thể trông ngả ấm, nhưng bản chất Asset vẫn là màu trắng; không được lấy sắc xanh lam trong ảnh tham chiếu cảnh đêm viết thành màu gốc của quần áo. Việc xử lý nóng lạnh ở hậu kỳ không thể tự dưng tạo ra cửa sổ hay thay đổi sự kiện bật đèn; biến đổi ánh sáng thực tế cũng không nhất thiết phải nhuộm toàn bộ quần áo và màu da thành cùng một màu.

Trong một Shot, ba lớp hợp nhất thành một bộ mô tả tương thích với nhau, không đưa ra hai chỉ thị chiếu sáng và chỉnh màu cạnh tranh lẫn nhau.

## Hai. Viết nhiệm vụ thị giác trước, chọn phương tiện xử lý sau

"Chất điện ảnh", "ngột ngạt", "ấm áp" chỉ là định hướng, cần viết lại thành nhiệm vụ thị giác: "nhìn thấy cô ấy nắm chặt phong bì trước, rồi mới nhận ra sau cánh cửa còn có người". Sự thật kịch bản (thời gian, thời tiết, sự kiện bật đèn, màu nhận diện nhân vật, cấu trúc không gian) không được phép bị từ ngữ phong cách sửa đổi.

Trước tiên phải quyết định mối quan hệ giữa ánh sáng màu sắc và cảm xúc kịch bản: nương theo cảm xúc để làm nền, dùng khung hình sinh hoạt thường nhật sáng sủa để phản chiếu ngầm sự bất ổn (ví dụ cả nhà đang ăn cơm trong căn bếp ấm áp sáng sủa, dưới gầm bàn có người nhét giấy thông báo thôi học vào túi), giữ sự tiết chế trung lập, hay bước vào cảm nhận chủ quan của nhân vật. **Không gắn bộ lọc màu theo cảm xúc** — không vì cãi vã mà đánh đèn đỏ, không vì buồn bã mà nhuộm xanh, càng không được trong cùng một cảnh phim mà đổi tông màu theo từng câu thoại. Sau đó mới chọn phương tiện xử lý theo vấn đề của khung hình:

- **Thông tin cần thiết không nhìn rõ** → Xử lý sáng tối trước: bàn tay, khuôn mặt, đồ vật có bị hòa lẫn vào cùng một mức độ sáng với hậu cảnh không; điều chỉnh tương phản cục bộ, mật độ vùng tối hoặc chuyển tiếp vùng sáng chói, chứ không tăng đồng loạt độ tương phản toàn khung hình. Khi vùng bóng đổ có thiên hướng màu, cần tách riêng "độ tối" và "độ lệch màu" khi viết (ví dụ: "giữ nguyên độ tối dưới gầm tủ, giảm bớt sắc xanh lạnh ám lên bề mặt đồng thau"); nâng mức đen quá cao sẽ làm nhạt đường nét, còn ép vùng sáng quá gắt sẽ nuốt mất cảm giác tự phát sáng của bản thân đèn.
- **Nhìn rõ nhưng nhìn nhầm trọng tâm** → Xử lý sự cạnh tranh màu sắc: tìm mảng màu đang cướp sự chú ý, hạ độ bão hòa hậu cảnh, hoặc tách một lượng nhỏ màu có sẵn ra khỏi màu chủ đạo, cũng có thể giải quyết bằng bố cục. Màu chủ đạo và màu phụ quản lý tỷ lệ chiếm dụng và đối chiếu trên khung hình, không phải việc tùy tiện đổi màu quần áo nhân vật giữa chừng; nếu chỉ chỉnh một vùng thì phải viết rõ phạm vi, tránh rút luôn cả màu da và màu nhận diện.
- **Một Shot bình thường, chuyển Shot bị đổi màu** → Tìm điểm tham chiếu chung: dùng biểu hiện của cùng một chất liệu dưới ánh sáng tương đồng để phân biệt sự thay đổi nguồn sáng thực tế với hiện tượng trôi cân bằng trắng. Nóng lạnh trước tiên phải định rõ vật thể xám trung tính/trắng trong hình hiển thị màu gì, rồi mới bàn đến độ lệch màu tổng thể, không lấy thẳng nhiệt độ màu của đèn làm cân bằng trắng của cả phim.

Mỗi lựa chọn đều chốt lại bằng một câu có thể kiểm chứng: "biên giới dụng cụ trong vùng tối vẫn phân biệt được, vùng sáng ấm trên mặt tủ được giữ lại, bao bì màu đỏ ở hậu cảnh giảm bớt sự hiện diện". Khi cần thêm độ dày midtone, hạt phim (grain) hoặc làm mềm, phải xác nhận trước là không che lấp động tác, chữ viết trong khung hình và sự khác biệt chất liệu.

## Ba. Sáu bước bố trí ánh sáng

1. **Tìm căn cứ**: cửa sổ, cửa ra vào, đèn, lửa, vật phát sáng và trạng thái công tắc đã có sẵn; nguồn sáng ngoài khung hình khi có thể suy luận hợp lý thì đánh dấu là đề xuất
2. **Định trọng tâm quan sát**: khoảnh khắc này cần nhận diện khuôn mặt, bàn tay, đường nét động tác, lối thoát hay đồ vật — không phải lúc nào khuôn mặt cũng sáng nhất
3. **Tổ chức sáng tối**: vùng sáng chính, vùng tối cần thiết, phân lớp hậu cảnh; chi tiết không liên quan có thể lùi về sau
4. **Chọn mềm cứng**: cần bóng đổ rõ nét hoặc phân tách khối mạnh thì dùng cạnh cứng, cần chuyển tiếp dịu thì dùng cạnh mềm
5. **Kiểm tra nhất quán không gian**: hướng sáng dùng các điểm neo thực tế như phía cửa sổ, ngoài cửa, gần đèn bàn; đổi góc máy không được dời nguồn sáng sang phía đối diện
6. **Kiểm tra phạm vi hành động**: nhân vật đi từ chỗ sáng vào chỗ tối, ánh sáng nhận được thay đổi theo vị trí; mở cửa, che chắn, tắt đèn có trình tự trước sau và trạng thái cuối. Nếu sau khi tắt đèn vẫn cần nhìn rõ một động tác nào đó (như nhét chìa khóa vào ngăn kéo), phải kiểm tra trước xem trong không gian có sẵn căn cứ như khe sáng qua cửa, đèn đường ngoài cửa sổ hay không, hoặc dời động tác lên trước lúc tắt đèn; không được tự ý thêm một ô cửa sổ hay một vầng trăng trong Prompt tạo sinh để cứu nguy

Ánh sáng chính phụ trách tạo khối, ánh sáng môi trường hoặc ánh sáng phản xạ giữ lại thông tin vùng tối; có thêm ánh sáng tách nền hay không do tính dễ đọc quyết định, không mặc định dùng chiếu sáng 3 điểm. Nhân vật tối màu không nhất thiết phải có ánh sáng viền, có thể phân tách bằng độ sáng hậu cảnh, tư thế, khoảng trống. Độ rọi thấp không đồng nghĩa với việc ép đen toàn bộ, độ tương phản thấp cũng không đồng nghĩa với cả khung hình sáng đều như nhau; độ mềm cứng của ánh sáng nhìn vào sự chuyển tiếp ở rìa bóng đổ, không lấy nóng lạnh hay sáng tối thay thế, cũng không coi "ánh sáng mềm" là công thức tất yếu cho cảnh vui tươi.

## Bốn. Hợp đồng chiếu sáng: Tám hạng mục đưa vào Prompt

Sáu bước bố trí ánh sáng là tư duy; khi viết vào khối chiếu sáng của Prompt video, hãy viết đủ tám hạng mục này:

| Hạng mục | Ví dụ cách viết |
|---|---|
| Nguồn sáng chính | Ánh sáng bầu trời âm u ngoài cửa sổ / Một chiếc đèn bàn dây tóc vonfram trên bàn |
| Hướng sáng | Chiếu từ phía sau bên phải khung hình, góc ngẩng khoảng 8°, bóng đổ về phía trước bên trái |
| Máy quay ở phía nào của ánh sáng | Máy quay ở phía tối (ngược sáng chếch) / Máy quay ở phía sáng (thuận sáng) |
| Mặt sáng tối của chủ thể | Nửa trái khuôn mặt nằm trong ánh sáng, nửa phải chìm vào bóng tối |
| Độ sáng hậu cảnh | Hậu cảnh sáng hơn chủ thể một nấc / Hậu cảnh ép tối chỉ còn lại đường viền |
| Ưu tiên phơi sáng | Phơi sáng theo ngoài cửa sổ, cho phép khuôn mặt chìm vào bóng tối sâu / Phơi sáng theo khuôn mặt |
| Vùng sáng chói cho phép | Liệt kê từng mục: mép đường ướt, cạnh ống thép, một điểm bắt sáng trong mắt |
| Tỷ lệ sáng tối | Mặt sáng và mặt tối khoảng 2:1 (dịu) hoặc 4:1 (mạnh) |

- **Nhiệt độ màu viết bằng con số**: ánh sáng chính 3400K, ánh sáng trời phía bóng tối 6800K, đèn natri khoảng 2000K (đổi theo nguồn sáng thực tế). Khi hai nhiệt độ màu xuất hiện cùng lúc (ví dụ đèn ấm trong nhà kết hợp ánh sáng trời lạnh ngoài cửa sổ), viết rõ mỗi nguồn chiếu vào phía nào và giao nhau chuyển tiếp ở đâu.
- **Sáng tối viết bằng tỷ lệ**: chỉ viết "tương phản cao" thì coi như chưa viết.
- **Viết đủ độ dày cho tám hạng mục**: khối chiếu sáng trong Prompt video thường phải viết đủ một đoạn văn hoàn chỉnh (nếu chỉ viết một câu "hoàng hôn, ngược sáng, rất ấm", kết quả ra chỉ là ánh sáng phẳng cộng thêm một lớp filter màu cam).
- **Các lỗi chiếu sáng cần phòng tránh** (ánh sáng phẳng, đèn bù sáng làm đẹp, ánh sáng chính kiểu đèn studio, vùng bóng loáng giả nhựa) không tính vào tám hạng mục, không đưa vào phần mô tả chiếu sáng chính văn: trước hết hãy khóa chặt bằng trạng thái khẳng định ngay trong khối chiếu sáng ("khuôn mặt giữ trong bóng tối sâu, chỉ lộ chi tiết nhờ ánh sáng viền và ánh sáng hắt từ mặt đất; toàn bộ ánh sáng đều xuất phát từ nguồn sáng nhìn thấy trong khung hình; điểm sáng chói chỉ rơi trên bề mặt ướt thực tế và cạnh kim loại"), khi thực sự cần giới hạn phủ định mới đưa vào vị trí ràng buộc, và tuyệt đối không tự mâu thuẫn (một bên đòi bóng đen silhouette, một bên trong phần khóa lại viết "mặt mọi người đều nhìn rõ").
- **Một cảnh một hướng sáng**, cảnh quay ngược (shot đáp) cũng vậy: tiêu chí phán đoán là trong cảnh quay ngược, nguồn sáng có còn nằm cùng phía không gian hay không. Cảnh quay ngược đã đổi hướng quan sát, ánh sáng so với các mốc cố định trong phòng không đổi, nhưng so với máy quay và trái/phải khung hình thì phải quy đổi theo (khi quay thuận, ánh sáng cửa sổ chiếu từ bên trái khung hình làm sáng nửa mặt trái của anh ta; khi quay ngược nhìn người đối diện, chính ô cửa sổ đó nằm ở bên phải khung hình, chiếu sáng nửa mặt phải của người đối diện), không được máy móc sao chép "nửa mặt trái nhận sáng" sang cảnh quay ngược.
- **Tách làn giữa ảnh Asset tĩnh và video động**: ảnh tĩnh có thể dùng tên thân máy, ống kính hoặc tên phim nhựa để neo chất liệu hình ảnh khi cần; model video hầu như không phản hồi với từ ngữ thiết bị, chiếu sáng và chất liệu hình ảnh nhất loạt viết thành kết quả sáng tối, nhiệt độ màu, độ suy giảm và điểm sáng chói nhìn thấy được trên khung hình. Hạt phim (grain) và chất liệu chỉ viết một dòng, chồng ba dòng sẽ đánh nhau với chất liệu có sẵn của model.

**Model có thiên kiến bù sáng rất mạnh**: không viết ưu tiên phơi sáng, khuôn mặt chắc chắn sẽ bị đánh sáng bù. Muốn ngược sáng thì phải viết khóa cứng:

> Chủ thể luôn nằm giữa máy quay và hậu cảnh sáng hơn, máy quay ở phía bóng tối của chủ thể. Phơi sáng theo hậu cảnh, khuôn mặt giữ trong bóng tối sâu, chỉ dựa vào ánh sáng viền, độ bóng ẩm và một chấm sáng nhỏ trong mắt để thể hiện chi tiết. Thứ nâng đỡ khung hình là bóng đen (silhouette) và đường viền.

Nếu bản chạy trước vẫn ra ánh sáng phẳng, khuôn mặt bị bù sáng, thì ở bản tiếp theo hãy thêm thẳng một câu khóa cứng vào mục ưu tiên phơi sáng: **"Toàn bộ Shot phơi sáng theo ngược sáng và vùng sáng hậu cảnh, không bù sáng cho khuôn mặt; cho phép khuôn mặt chìm vào bóng tối sâu được nén chặt, dựa vào bóng đen (silhouette) và đường viền để nâng đỡ khung hình."**

Muốn ánh sáng thấp tự nhiên:

> Chỉ có ánh sáng tự nhiên: [Khung giờ / Nguồn sáng], tối và lạnh, bóng tối sâu, độ suy giảm thực tế, tương phản sáng tối mạnh, tổng thể low-key hơi thiếu sáng nhẹ. Mỗi nguồn sáng đều nhỏ và thu gọn trong phạm vi riêng của nó, ánh sáng chỉ rơi lên bối cảnh.

## Năm. Tỷ lệ màu & Bảng màu

- Bảng màu viết thành **tỷ lệ phần trăm + tên màu thực tế**: "60% nâu đất ấm, 30% than đậm, 10% đỏ gỉ sét"; không viết "phối màu giàu không khí". Tỷ lệ trích xuất từ phong cách mỹ thuật đã xác nhận, bản gốc bối cảnh hoặc ảnh tham chiếu, không tự bịa ra một bộ tỷ lệ mới ở mỗi Shot để đánh nhau với màu gốc của Asset.
- Thường dùng 60:30:10: màu chính / màu phụ / màu nhấn. Màu nhấn chỉ dành cho duy nhất một chỗ mà khán giả cần nhìn.
- Khi thống nhất chỉnh màu xuyên suốt các bảng và các Shot, viết một câu quan hệ thay vì một chuỗi tính từ: "độ bão hòa thấp, xám lạnh chủ đạo, [yếu tố màu ấm] là điểm đối lập ấm duy nhất, vùng tối nén chặt, chỉnh màu tự nhiên tiết chế, độ tương phản thấp dịu nhẹ". Câu thuộc phạm vi phong cách mỹ thuật này lẽ ra đã phải viết vào văn bản phong cách; trong Shot chỉ bổ sung tỷ lệ của riêng Shot này.
- Khi người dùng chưa chốt khuynh hướng ánh sáng và màu sắc, có thể chọn hai ba hướng trong bốn nhóm quan hệ cơ bản để họ đối chiếu: **phân tầng tự nhiên tiết chế** (thu gọn độ lệch màu, dựa vào bố cục và động tác để nắm trọng tâm), **vùng sáng và midtone dịu nhẹ** (kìm hãm vùng sáng chói gắt và tương phản cứng, nhưng giữ đường nét không bị bạc trắng), **tách nóng lạnh có giới hạn** (dựa vào chênh lệch màu của nguồn sáng sẵn có để tách chủ thể khỏi hậu cảnh, không quét mọi cảnh đêm thành lối mòn xanh-cam), **vùng sáng ít đi kèm vùng tối dày đặc** (dựa vào đường viền mạnh và trình tự che khuất để kể chuyện, nhưng không được nuốt mất động tác bắt buộc phải thấy). Sau khi chọn xong một quan hệ chính mới thêm một lượng nhỏ chất liệu, không chồng cùng lúc vừa bạc màu, hạt nặng, quầng sáng mạnh và độ sắc nét cao.
- Cần đề phòng "một từ đẩy tông phim thành truyện tranh": kẹp chặt cả hai đầu, viết rõ hai đầu là gì ("chân thực tới mức nhìn thấy lỗ chân lông, nhưng chưa tới mức xám xịt của phim tài liệu lạnh lẽo").

## Sáu. Đổi đối tượng kiểm soát theo phương tiện thể hiện

| Phương tiện | Ưu tiên kiểm soát | Lỗi dùng nhầm phổ biến |
|---|---|---|
| 2D tô phẳng / Cel-shading | Màu chủ đạo nhân vật, nét vẽ (lineart), hình dạng và ranh giới mảng bóng đổ, phân tầng độ sáng giữa chủ thể và hậu cảnh | Thêm tán xạ da thực tế, phản xạ phức tạp, chuyển sắc ngẫu nhiên, làm thành khối nhựa 3D |
| 2D màu nước / Hội họa | Hòa trộn mảng màu, rìa mềm cứng, tính nhất quán của mặt giấy hoặc nét cọ, đường nét then chốt rõ ràng | Coi nét đen cứng và bóng đổ cạnh cứng là thứ bắt buộc cho mọi phong cách 2D |
| 3D (Cách điệu hoặc Chân thực) | Khối lượng, quan hệ nguồn sáng, màu phản xạ, độ nhám & độ bóng, độ xuyên sáng cần thiết | Mọi chất liệu cùng một độ bóng; thêm sương mù, độ sâu trường ảnh, ánh sáng viền không có căn cứ |
| Hình ảnh chân thực | Quan hệ phơi sáng, nguồn sáng đáng tin cậy, sự khác biệt màu da, nhận diện trang phục, chuyển tiếp vùng sáng | Làm mịn da quá đà, đồng nhất màu da, dùng bộ lọc màu nặng để che giấu mâu thuẫn chiếu sáng |

Với 2D, trước tiên hãy thu nhỏ khung hình lại xem các mảng màu còn tách biệt được không; nét vẽ có thể đen, có màu hoặc làm mờ đi, diện tích và rìa mảng bóng đổ phải ổn định xuyên suốt các Shot, khi bị ánh sáng không khí nhuộm màu vẫn phải giữ được màu chủ đạo nhân vật để nhận diện. Với phim hoạt hình/truyện tranh phi chân thực khi gặp cảnh bùng nổ năng lượng cao trào, khí thế hắc ám hoặc xung kích cảm xúc mạnh, ưu tiên kéo giãn độ tương phản diện tích mảng sáng tối, làm đậm bóng đổ cạnh cứng hoặc cắt sang nền đơn sắc tương phản cao, thêm một đường viền sáng sắc bén hoặc điểm neo phát sáng cục bộ, không áp dụng tán xạ ánh sáng mềm của 3D chân thực, cũng không để quầng phát sáng làm nhòe ngũ quan và nét vẽ. Với 3D, trước tiên phải nhìn vào sự khác biệt chất liệu: vải lì và kim loại không thể có cùng điểm sáng chói, vật trong suốt không phải là làm nhạt vật đục đi, độ xuyên sáng chỉ dành cho các chất liệu như da, sáp, lá mỏng. Sương mù, độ sâu trường ảnh, quầng sáng chỉ dùng khi có căn cứ và không che khuất thông tin. Với hướng chân thực, phải giữ được sự khác biệt màu da riêng của từng nhân vật, không quét khuôn mặt mọi người trong cùng một cảnh thành cùng một màu hồng cam.

## Bảy. Ổn định trong cảnh, thay đổi có căn cứ giữa các cảnh

Trước tiên cố định lớp nền chung: chất liệu phương tiện, quan hệ màu sắc tổng thể, dải sáng tối, bảo vệ Asset; sau đó mới thích ứng cần thiết theo ngày/đêm, trong nhà/ngoài trời. Cùng địa điểm, cùng trạng thái thời gian thì kế thừa cùng một lớp nền, các khu vực con và cảnh quay ngược không được tự lập phong cách riêng.

Thống nhất giữa các cảnh là thống nhất về mối quan hệ và cách xử lý, không phải mọi cảnh đều có cùng một độ sáng. Khi thực sự cần thay đổi, viết rõ "Kích hoạt → Trạng thái đầu → Quá trình nhìn thấy được → Trạng thái cuối → Phạm vi ảnh hưởng", phân biệt sự kiện nguồn sáng thực tế với biểu đạt chủ quan. Khi cùng một không gian bị chia thành nhiều đoạn clip liên tiếp, trạng thái đầu của đoạn tiếp theo bắt buộc phải kế thừa trạng thái chiếu sáng đã có hiệu lực ở cuối đoạn trước (ví dụ đoạn đầu nhân vật bước vào dưới ánh đèn khẩn cấp màu đỏ, thì mở đầu đoạn thứ hai phải giữ nguyên ánh đỏ chiếu xuống và vị trí bóng đổ, không được đặt lại về ánh sáng trung tính ở cửa hành lang, cũng không được sửa màu gốc của cánh cửa thành cửa màu đỏ; nếu giữa chừng đèn tắt, phải viết rõ thời điểm tắt và nguồn ánh sáng yếu còn sót lại).

Các đoạn liền kề phải đối chiếu độ sáng, nóng lạnh, bóng đổ và trạng thái nguồn sáng bằng **kết quả thực tế đã được phê duyệt**, chứ không chỉ so sánh các thông số viết trên kế hoạch. Khi quay thực tế hoặc dùng khung hình có sẵn phối hợp với Shot tạo sinh bổ sung, Shot bổ sung sao chép trực tiếp hướng sáng chính, nhiệt độ màu, mật độ vùng tối và hạt phim của khung hình có sẵn, không tự dựng lại từ đầu.

## Tám. Xảy ra vấn đề thì định vị tầng lớp trước

- Màu gốc bị sửa sai → Quay lại thiết kế Asset
- Hướng sáng không đúng → Kiểm tra không gian và chiếu sáng
- Thiên hướng màu tổng thể sai → Chỉnh khối phong cách

Đừng vừa thấy lỗi là làm lại cả ba lớp.

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Ánh sáng phẳng, mặt bị bù sáng | Thiên kiến bù sáng, chưa viết ưu tiên phơi sáng | Viết khóa cứng ưu tiên phơi sáng, cho phép mặt chìm vào bóng tối sâu; vẫn phẳng thì đổi sang bố cục ngược sáng chếch |
| Không có màu đen thực sự | Thiếu ưu tiên phơi sáng và độ sáng hậu cảnh | Viết đủ tám hạng mục của hợp đồng chiếu sáng |
| Toàn thân bóng nhẫy, điểm sáng chói tràn lan | Điểm sáng chói chưa được liệt kê | Chỉ cho phép đúng mấy chỗ sáng chói đã liệt kê |
| Hướng sáng thay đổi giữa các Shot, quay thuận/ngược trông như hai phim trường | Ánh sáng chưa được coi là sự thật vật lý liên tục, hoặc khi quay ngược chưa quy đổi trái phải khung hình | Một cảnh một hướng sáng không gian; khi quay ngược phải quy đổi theo mốc địa hình xem ánh sáng nằm bên nào khung hình và chiếu sáng nửa mặt nào |
| Sáng tối chênh lệch ngẫu nhiên | "Tương phản cao" chỉ là tính từ | Viết tỷ lệ (như 2:1, 4:1) |
| Hướng bóng đổ đánh nhau, hoặc đêm mưa lại dùng nhiệt độ màu giữa trưa, ánh lửa phát ra màu trắng lạnh | Hướng nguồn sáng và nhiệt độ màu chưa gắn với nguồn vật lý cụ thể | Viết rõ hướng chếch, góc ngẩng, hướng bóng đổ và giá trị K nhiệt độ màu cụ thể của một nguồn sáng chính duy nhất |
| Người và hậu cảnh dính vào nhau, không có chiều sâu | Chủ thể và hậu cảnh có độ sáng tương đương, sắc độ gần nhau | Kéo giãn phân tầng độ sáng giữa hậu cảnh và chủ thể (cảnh sáng ép tối người làm bóng đen silhouette, hoặc cảnh tối nâng sáng mặt đón sáng) |
| Chỉnh màu và ảnh tham chiếu lệch tông như hai lớp tách rời, màu chủ đạo mỗi Shot nhảy loạn | Tỷ lệ 60:30:10 bịa cứng tách rời khỏi tham chiếu | Trích xuất tỷ lệ màu chính/phụ từ bảng tham chiếu và phong cách đã duyệt, dùng xuyên suốt các Shot |
| Hạt phim nặng như nhiễu | Viết chồng chất chất liệu | Chỉ giữ lại một dòng |
| Hai nội cảnh sang trọng trông như cùng một bối cảnh | Chỉ phân biệt bằng chữ "sang trọng" | Phân biệt bằng kỹ thuật chế tác và niên đại: làm cũ đối lập với đánh bóng |
| Mọi Shot đều bị kéo ngược về thời hiện đại | Niên đại chỉ là thiết lập, chưa phải quy tắc | Viết niên đại thành quy tắc, đưa vào phong cách mỹ thuật và từng bảng |

## Chín. Khi nào mới được viết con số

Con số phải đi kèm đối tượng tác động, đơn vị, mốc tham chiếu; "độ tương phản 70" không có định nghĩa, không thể tái sử dụng giữa các phần mềm. Giá trị màu phải ghi rõ đó là thiên hướng màu vùng tối, màu gốc Asset hay màu ánh sáng. Nhiệt độ màu nguồn sáng, cân bằng trắng máy quay, và nóng lạnh cuối cùng của khung hình là ba khái niệm khác nhau, không thể suy ra lẫn nhau. Với 2D tô phẳng không có mô hình đèn thực tế, viết thẳng "ngả lạnh / ngả ấm", không bịa nhiệt độ màu cho từng mảng màu.

Thông số trong Prompt là mô tả mục tiêu, không thể dựa vào đó để tuyên bố kết quả đầu ra đã đạt chuẩn; nghiệm thu phải nhìn vào khung hình thực tế.
