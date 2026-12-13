# Kiến thức thiết kế cảnh quay, diễn xuất và kiểm duyệt

Dùng cho lập kế hoạch đạo diễn, bảng Storyboard và kiểm tra tính liên tục trong cùng một cảnh (scene). Giai đoạn đạo diễn chỉ áp dụng phần "Căn cứ phân cảnh và diễn xuất", các phương pháp còn lại áp dụng ở giai đoạn Storyboard; tài liệu này không cấp quyền tạo trước node sản xuất hoặc viết lại kịch bản đã chốt. Tham số, node thực tế và năng lực tạo sinh vẫn đọc theo [Thao tác canvas](../canvasOperations.md).

Thứ tự đọc: Căn cứ phân cảnh và diễn xuất → Ngữ pháp cảnh quay → Không gian và tính liên tục → Thoại và thời lượng → Kiểm duyệt. Khi liên quan đến phong cách vẽ cụ thể, đọc phong cách hiện đã xác nhận trong [Phong cách thị giác](visualStyles.md), không biến ví dụ phong cách thành dữ kiện kịch bản.

## Căn cứ phân cảnh và diễn xuất

Một cảnh (scene) là một đoạn diễn liên tục trong cùng một không gian và thời gian. Ưu tiên dùng lại đánh dấu cảnh của kịch bản chính thức; khi không có đánh dấu cảnh thì cắt cảnh theo thay đổi địa điểm, bước nhảy thời gian, hoặc điểm kết thúc của đoạn diễn liên tục. Ghi chép theo từng cảnh:

- Số câu thoại và số ký tự nguyên văn, bao gồm đối thoại, độc thoại, OS, VO; không có thoại thì ghi 0. Giai đoạn đạo diễn chỉ thống kê, không ấn định trước số lượng cảnh quay (shot); giai đoạn Storyboard đọc lại nguyên văn để tính thời lượng, không lấy bản tóm tắt thống kê làm lời thoại hoàn chỉnh.
- Cường độ cảm xúc 0–10, tông cảm xúc chủ đạo và sự biến chuyển, ví dụ "thăm dò → thất vọng → quyết đoán". Cường độ là đánh giá để lập kế hoạch, không phải bắt buộc diễn viên phải diễn cường điệu tới một mức điểm nào đó.
- Khoảnh khắc cảm xúc cần được khán giả nhìn thấy nhất, thân phận nhân vật và trạng thái đạo cụ, khoảng cách không gian then chốt, nguồn âm thanh môi trường cụ thể và điểm khó khi quay.
- Chỉ đề xuất cầu nối hành động, cảnh trống (empty shot) hoặc chuyển cảnh mờ dần (fade in/out) cho những chuyển tiếp giữa các cảnh thực sự cần kết nối. Cảnh chuyển tiếp mới thêm phải được đánh dấu là dự kiến bổ sung và chờ xác nhận, không thêm cảnh trống một cách máy móc giữa mỗi hai cảnh.

Khi chuyển cảm xúc thành diễn xuất hữu hình, trước tiên tìm hành động đã có trong kịch bản, sau đó dùng biên độ, tốc độ, nhịp thở, ánh nhìn và tư thế để diễn giải hành động đó, không tự bịa thêm hành động kịch bản. Có thể dùng các tương ứng dưới đây để chi tiết hóa phần diễn xuất đã xác nhận:

| Mục tiêu diễn xuất | Căn cứ hữu hình | Không nên thay thế thành |
|---|---|---|
| Kiềm chế phẫn nộ | Hàm siết chặt, tay nắm dần chặt lại, ánh nhìn không dời, khựng lại ngắn trước khi cất tiếng | Ném đồ, gào thét không có căn cứ |
| Đau buồn nhưng cố nén | Chớp mắt chậm lại, nhịp thở ngắt quãng, môi mím chặt, cúi đầu tránh nhìn thẳng | Cảnh nào cũng rơi nước mắt hoặc suy sụp đột ngột |
| Thăm dò và chần chừ | Nhìn sang đối phương trước khi nói, cử chỉ tay dừng giữa chừng, trọng tâm chưa dồn hẳn về phía trước | Thêm một lượt đối thoại mới |
| Quyết tâm | Ánh nhìn ổn định, động tác thu gọn dứt khoát, tư thế rõ ràng, cuối câu hạ giọng chắc chắn | Viết sáo rỗng "kiên nghị, mang cảm giác sử thi" |
| Khinh miệt | Cái cười lạnh đã xác nhận, hất cằm, liếc xéo thoáng qua và khoảng cách tương tác | Đổi cái cười lạnh sẵn có thành "sắp nhếch mép" |

Phản ứng của người nghe phục vụ cho nội dung lời nói: khi ánh mắt, nhịp thở hoặc thay đổi tư thế nhỏ đã đủ, không thêm động tác tranh giành tiêu điểm. Diễn viên quần chúng chỉ dùng các vi động tác như che, liếc, cúi, siết tay để duy trì phản ứng trong cảnh, không tự ý thêm thoại hoặc nâng cấp thành nhân vật chính thứ hai. Ưu tiên diễn xuất đặc biệt đã chốt bản, không dùng kho từ khóa để nhào nặn lại tính cách nhân vật.

## Ngữ pháp cảnh quay

Trước tiên hãy hỏi "cảnh quay này mang lại thông tin mới gì cho khán giả", rồi mới chọn cỡ cảnh, góc máy và chuyển động máy. Chuyển đổi địa điểm/thời gian, chuyển dịch chủ thể, mốc hành động quan trọng hoặc thay đổi cỡ cảnh có ý nghĩa thì có thể cắt cảnh; các động tác nhỏ trong cùng khung hình, thay đổi biểu cảm tinh tế và đối thoại liên tục không cần cắt vụn từng mục.

Định vị cảnh (establishing) thường hoàn thành bằng 1–2 shot: một toàn cảnh rộng (WS) đẩy máy chậm (slow DOLLY in) đồng thời thể hiện môi trường và chủ thể, hoặc toàn cảnh môi trường nối tiếp toàn cảnh chủ thể. Quay liên tiếp cổng sân, mặt tường, song cửa sổ nhưng không thúc đẩy thông tin thì có thể gộp thành một shot chứa không gian trước-sau. Quy tắc bản cũ "mỗi 50–100 chữ khoảng 1–2 shot" chỉ dùng để kiểm tra xem có chia tách bất thường hay không, không thể sản xuất shot một cách máy móc theo số chữ.

### Cỡ cảnh và công dụng thông tin

| Cỡ cảnh | Căn cứ bố cục | Thông tin phù hợp để truyền tải | Cách diễn đạt tiếng Anh có thể dùng |
|---|---|---|---|
| Đại viễn cảnh (EWS) | Toàn bộ môi trường, nhân vật rất nhỏ | Định vị cảnh, quy mô, sự cô độc, sự chênh lệch giữa con người và môi trường | extreme wide shot / establishing shot |
| Viễn cảnh (WS) | Nhân vật và quan hệ không gian xung quanh rõ ràng | Lộ trình di chuyển, khoảng cách giữa các nhân vật, dẫn nhập không gian | wide shot |
| Toàn cảnh (FS) | Trọn vẹn toàn thân vào khung hình | Xuất hiện, động tác hình thể hoàn chỉnh, quan hệ giữa nhân vật và đạo cụ | full shot / full body |
| Trung cảnh (MS) | Xác định từ thắt lưng hoặc đầu gối trở lên tùy theo động tác cần thiết | Đối thoại, động tác chi trên, quan hệ hai bên | medium shot; khi cần bố cục từ đầu gối thì ghi rõ knee shot |
| Cận trung / bán thân (MCU) | Từ ngực hoặc thắt lưng trở lên, ghi rõ vị trí cắt khung | Biến chuyển cảm xúc, trọng tâm đối thoại, tay và mặt cùng trong khung hình | medium close-up / upper body / half body |
| Cận cảnh (CU) | Khuôn mặt hoặc một phần vật thể then chốt | Quyết định, phản ứng tinh tế, manh mối quan trọng | close-up / face focus |
| Đặc tả (ECU) | Một phần cực nhỏ | Chi tiết mang tính quyết định, nhấn mạnh ngắn gọn cảm xúc cực đoan | extreme close-up / macro detail |
| Cảnh qua vai (OTS) | Vai lưng ở tiền cảnh tạo mối quan hệ với người còn lại | Đối thoại, cảm giác áp bức, hướng quy thuộc của ánh nhìn | over-the-shoulder shot |

Bảng cũ gộp chung trung cảnh (MS) là "từ đầu gối trở lên", nhưng việc cắt khung ở các kho từ khóa model khác nhau không đồng nhất; cần bổ sung thuật ngữ bằng bộ phận bố cục đã xác nhận, không thể chỉ dựa vào một nhãn tiếng Anh. Đặc tả (ECU) không dùng làm trạng thái thường xuyên; mức 2–3 lần toàn phim ở bản cũ là lời nhắc tiết chế, không phải hạn mức bắt buộc tập nào cũng phải gom cho đủ.

Cỡ cảnh có thể siết chặt từ xa đến gần, cũng có thể giải phóng từ gần ra xa. Ba shot liên tiếp cùng một cỡ cảnh mà không có thay đổi về thông tin hoặc mối quan hệ thì cần kiểm tra; lý do tự sự cố ý duy trì cùng một bố cục có thể giữ lại. Cắt đột ngột từ toàn cảnh sang chi tiết then chốt có thể dùng để hé lộ, không tạo thêm shot chỉ để "tăng tiến từng bậc".

### Góc máy, điểm nhìn và chuyển động máy

Góc máy cho biết vị trí quan sát của camera tương đối với chủ thể, chuyển động máy cho biết camera di chuyển thế nào theo thời gian; góc máy cao (high angle) hay góc máy thấp (low angle) tự thân không phải là chuyển động máy.

| Lựa chọn | Công dụng tự sự | Cách viết phải rõ ràng |
|---|---|---|
| Ngang tầm mắt (Eye-level) | Giao tiếp bình đẳng, quan sát khách quan | Mối quan hệ giữa camera và đường tầm mắt nhân vật |
| Góc cao / quay từ trên xuống | Quan hệ không gian, bị áp chế hoặc đứng ngoài quan sát | Ai ở phía trên, nhìn về chủ thể nào; không tự động gán thân phận kẻ yếu cho nhân vật |
| Góc thấp / quay từ dưới lên | Tầm vóc, uy áp, ngước nhìn | Đối tượng quan sát và vị trí máy ban đầu; không dựa vào góc máy để thay đổi quan hệ quyền lực trong kịch bản |
| Qua vai (OTS) / góc đối đáp (reverse shot) | Người quan sát và người được quan sát trong đối thoại | Tiền cảnh là ai, vai lưng ở bên nào, ánh nhìn của nhân vật ở xa |
| POV | Điều nhân vật nhìn thấy | Điểm nhìn thuộc về ai, đối tượng nhìn thấy; không được viết lẫn với góc máy toàn tri bên ngoài |
| Góc máy nghiêng (Dutch angle) | Cảm giác bất ổn đã được xác nhận | Mục đích nghiêng máy; không được nghiêng mỗi shot chỉ để trang trí |
| Đẩy / kéo (DOLLY in/out) | Tập trung phát hiện, siết chặt cảm xúc / hé lộ toàn cảnh, giải phóng quan hệ | Khung hình mở đầu, điểm kết thúc và tốc độ, ví dụ "toàn cảnh đẩy chậm vào cận trung" |
| Lia máy (PAN / TILT) | Tìm kiếm, chuyển hướng ánh nhìn, trình bày không gian | Máy cố định xoay sang trái/phải hoặc lên/xuống và điểm dừng |
| Di chuyển / bám theo (TRACK) | Theo chân nhân vật băng qua không gian | Hướng di chuyển, bám theo ai, đến đâu; không gọi lẫn với ZOOM |
| Nâng hạ / quay vòng (CRANE / ORBIT) | Hé lộ tầng bậc không gian, thay đổi phương vị quan sát | Vị trí máy đầu-cuối, vị trí chủ thể và có vượt trục hay không |
| Cố định (Static) | Để diễn xuất hoặc vật thể đảm nhận sự thay đổi | Ghi "cố định", không thay thế bằng cụm từ mơ hồ như "chất điện ảnh" |

Trong cùng một shot chỉ sắp xếp chuyển động có thể thực thi được. Mẫu cũ của Seedance 2.0 yêu cầu mỗi shot một chuyển động máy chính, ràng buộc này áp dụng khi chuyển sang [Prompt video](videoPromptCraft.md); các chế độ khác cũng không chồng chất DOLLY, PAN, xoay máy thiếu căn cứ vào một shot ngắn.

Quay một cú máy liền (one-take / long take) phù hợp để theo chân nhân vật băng qua cùng một không gian, thực hiện động tác liên tục hoặc thay đổi góc quan sát từ từ. Viết rõ khung hình mở đầu, lộ trình, khung hình kết thúc và thông tin mới xuất hiện dọc đường. Kỹ thuật cũ cho phép cú máy dài liên tục cập nhật thông tin kiểu này kéo dài tới khoảng 12 giây; đây không phải mức đảm bảo của model hiện tại. Chỉ áp dụng khi là cảnh quay liên tục đã xác nhận và được model hỗ trợ, không gộp cứng nhiều shot vốn có chỉ để tạo ít node hơn.

## Không gian và tính liên tục

Sau khi giới thiệu rõ ràng không gian lần đầu trong mỗi cảnh, hãy thiết lập mốc chuẩn đơn giản:

~~~text
Cảnh / Phiên bản Storyboard đã xác nhận
Nhân vật A: Trái-trước, 3/4 chính diện hướng phải, nhìn chăm chú Nhân vật B; tay phải cầm thư
Nhân vật B: Phải-sau, 3/4 chính diện hướng trái, nhìn chăm chú Nhân vật A; bàn nằm giữa hai người
Điểm thay đổi: Shot 3, A đặt thư xuống và bước sang bên phải bàn hai bước; Shot 4 dùng tiếp vị trí đứng sau khi thay đổi
~~~

Vị trí sử dụng cách diễn đạt 9 ô trái/giữa/phải × trước/giữa/sau: trái-trước, giữa-trước, phải-trước, trái-giữa, giữa-giữa, phải-giữa, trái-sau, giữa-sau, phải-sau. Trước/sau chủ yếu chỉ độ sâu tính từ ống kính; cao/thấp viết riêng, không thể tự động đánh đồng "quỳ xuống đất" với tiền cảnh. Mốc chuẩn và điểm thay đổi viết trong node văn bản hoặc phần mô tả Storyboard của tập này, không bịa đặt trường dữ liệu của node.

- Đối thoại / đối đầu phải xác định trục tương tác (axis of action) trước. Góc đối đáp thông thường giữ tương ứng trái-phải khung hình với ánh nhìn: nhân vật bên trái nhìn sang phải, nhân vật bên phải nhìn sang trái. Không được vì muốn thấy mặt chính diện của cả hai mà để cả hai quay mặt về phía ống kính không có lý do.
- Quy tắc liên tục 180° ràng buộc không gian để khán giả hiểu được, không phải cấm nhân vật di chuyển vị trí. Việc di chuyển vị trí, quay đầu hay camera vượt trục cần được nhìn thấy quá trình thiết lập trong Storyboard đã xác nhận; các phần sau tiếp tục dùng mốc chuẩn mới.
- Hướng quay mặt lần lượt lấy theo hướng rõ ràng trong khung hình đã xác nhận, đối tượng và không gian tương tác, và mốc chuẩn sẵn có. Tiền cảnh của OTS thường là vai lưng, nhân vật ở xa hướng về phía tương tác; khi thiếu thông tin ảnh hưởng đến ý nghĩa thì lập phương án chờ xác nhận trước, không dựa vào cảm tính để quyết định ép mặt quay về bên nào.
- Các shot liền kề đối chiếu vị trí nhân vật, mức độ hoàn thành động tác, tay cầm đồ, quyền sở hữu đạo cụ, đường tầm mắt và trạng thái trang phục. Shot trước cánh tay đang giơ lên giữa không trung thì shot sau không thể tự nhiên hạ xuống bên hông mà không có chuyển tiếp.
- Không yêu cầu cận cảnh (CU) phải nhồi nhét toàn bộ nhân vật trong cảnh, nhưng sự hiện diện của nhân vật trong cảnh phải có điểm neo hợp lý ở shot liền kề hoặc trong cùng một đoạn (clip): hậu cảnh, một phần cơ thể, qua vai, shot phản ứng hoặc vị trí ngoài khung hình đã thiết lập. Âm thanh có thể thể hiện sự tồn tại ngoài khung hình, nhưng không thể giả làm đã nhìn thấy hình ảnh của nhân vật đó.
- Bóng lưng một phần, bàn tay, bóng dáng có thể nhận diện cũng dùng theo phiên bản asset tương ứng. Nhân vật bị sao chép không có căn cứ, phân thân giống hệt nhau, hoặc bỏ sót người có mặt quan trọng thì phải nêu vấn đề; khi kịch bản nêu rõ có anh/chị/em sinh đôi thì không được áp dụng cứng nhắc "cấm sinh đôi" để xóa nhân vật.
- Thân phận, trang phục, biểu cảm và động tác trong hình phản chiếu phải cùng một thời điểm với thực thể, không coi hình phản chiếu là người thứ hai mới thêm. Dựa vào hướng mặt gương/mặt nước, tư thế thực thể và vị trí camera để phán đoán bộ phận nhìn thấy và quan hệ tương ứng; mặt nước có thể có độ biến dạng phù hợp với chất liệu và gợn sóng, không coi quy tắc văn bản cũ "thực thể hướng phải → mọi hình phản chiếu hướng trái" là quy luật vật lý phổ quát, không được lật ngang một cách máy móc.

Ranh giới giữa các đoạn (clip) có thể nối tiếp qua hành động, cảm xúc, ánh nhìn, nguồn âm thanh. Ghi lại "trạng thái kết thúc thực tế/dự kiến của đoạn trước → trạng thái bắt đầu của đoạn này": nối động (action match) tiếp nối tiến độ động tác, nối tĩnh tiếp nối trạng thái cuối. Bảng Storyboard cũ gợi ý nối động xuyên đoạn, nhưng bảng điều khiển cũ lại giả định động tác liền mạch không vượt nhóm; skill này lấy ranh giới Storyboard đã xác nhận làm chuẩn, không cưỡng ép đóng băng động tác hoặc tự tạo thêm cảnh chuyển tiếp. Trạng thái chưa tạo sinh phải ghi chú "lập kế hoạch", không được tuyên bố là khung hình cuối đã xem.

Trong cùng một cảnh mặc định dùng cắt thẳng (HARD CUT); khi vượt không gian-thời gian hoặc bước nhảy cảm xúc lớn mới dùng cảnh trống, cầu nối âm thanh, hòa trộn hình (dissolve) hoặc fade in/out đã xác nhận. Quy tắc bảng chung cũ "chuyển cảnh bắt buộc thêm 2–3 giây cảnh trống" nhường chỗ cho thỏa thuận "chỉ thêm khi cần thiết" của tài liệu thực thi đạo diễn. Đổi cảnh cho phép thiết lập lại mốc chuẩn vị trí, không nối ép một động tác vật lý xuyên qua các địa điểm khác nhau.

## Thoại và thời lượng

Nguyên văn lời thoại, sự trọn vẹn của nhân vật và các sự kiện đã xác nhận được ưu tiên hơn quy tắc ước lượng thời lượng. Đối thoại, OS, VO, thông báo hệ thống và chữ trên màn hình bắt buộc truyền đạt phải giữ nguyên từng chữ và ghi rõ nguồn. Prompt tiếng Anh cũng không dịch nguyên văn lời thoại trong dấu ngoặc kép. Chữ thuần túy trên màn hình cần ghi riêng nguyên văn và cách thức hiển thị; phương án ở bản cũ chuyển đồng loạt thành VO, sáng dần từng dòng và thêm tiếng tích tắc chỉ là đề xuất sản xuất có thể nêu ra, khi chưa xác nhận thì không biến tin nhắn không tiếng thành lời thuyết minh phụ hoặc thêm SFX.

| Ngữ khí | Tốc độ nói dự kiến | Cách dùng |
|---|---|---|
| Gấp gáp, tranh cãi | Khoảng 4 chữ/giây | Mốc ước lượng nhanh của tầng thực thi cũ |
| Trình bày bình thường, đối thoại đời thường | Khoảng 3 chữ/giây | Chừa khoảng trống cho phát âm tự nhiên và cuối câu |
| Sâu lắng, đau buồn, trầm ngâm | Khoảng 2 chữ/giây | Chừa thời gian cho nhịp thở, khoảng ngừng và phản ứng |
| Thì thầm, yếu ớt | Khoảng 2 chữ/giây hoặc chậm hơn theo thực tế | Không thể dựa vào việc nén tốc độ nói để xóa bỏ diễn xuất |

SOP mặc định áp dụng mức 4 chữ/giây của tầng thực thi cũ cùng khoảng ngừng và độ dư đầu-cuối của tầng kiểm duyệt; mức 3/2 chữ/giây ở bảng trên xuất phát từ kỹ thuật chung cũ, là tùy chọn dành cho diễn xuất. Khi cần áp dụng phương án tốc độ chậm, dùng theo yêu cầu sẵn có của người dùng, hoặc giải thích trước tác động tới thời lượng và số lượng đoạn (clip) rồi xác nhận. Không thể tự động ghi đè giá trị mặc định của tầng thực thi bằng kỹ thuật chung rồi lại tuyên bố khớp hoàn toàn với số lượng của SOP cũ.

Thời lượng dự kiến tối thiểu có thể tính theo công thức: "số chữ lời thoại ÷ tốc độ nói đã chọn (làm tròn lên) + khoảng ngừng dấu câu cần thiết (mỗi chỗ khoảng 0.3–0.5 giây) + độ dư an toàn đầu-cuối tổng cộng khoảng 1 giây"; khi áp dụng phương án diễn xuất cảm xúc thì cộng thêm độ dư chuyển biến cần thiết (khoảng 0.5 giây). Các khoảng ngừng giống nhau không cộng dồn lặp lại; ưu tiên ngôn ngữ, tốc độ nói thực tế và yêu cầu diễn xuất của người dùng. Ước lượng sơ bộ lời thoại khác với ước tính thời lượng cả tập khoảng 150 chữ/phút ở giai đoạn kịch bản, và cũng không bằng thời lượng thực tế của video đã tạo sinh.

Ví dụ một câu đối thoại 24 chữ theo mặc định 4 chữ/giây sẽ có phần cơ bản khoảng 6 giây, hai chỗ ngừng rõ rệt tổng cộng khoảng 0.8 giây, chừa thêm khoảng 1 giây mở-thu, tổng dự kiến khoảng 8 giây; khi xác nhận dùng mức 3 chữ/giây thì khoảng 10 giây. Cả hai phương án đều không được chỉ cấp thời gian đọc chữ cơ bản rồi cắt mất chữ. Nếu diễn xuất thực tế hoặc năng lực model không đáp ứng được thời lượng đã định, phân chia lại đoạn theo ngữ nghĩa và quay lại Storyboard để xác nhận.

- Lời thoại/VO liên tục trên 20 chữ ưu tiên tách thành các shot liên tiếp tại điểm ngắt ngữ nghĩa, đổi cỡ cảnh hoặc cắt sang shot phản ứng của người nghe, âm thanh vẫn thuộc về người nói ban đầu. Có thể ghi trọn vẹn lời thoại ở dòng đầu tiên và xác định rõ phạm vi tiếp nối âm thanh ở các shot sau, không để model lặp lại cả câu ở mỗi shot.
- Ngữ nghĩa không thể chia cắt có thể giữ trong một shot, dùng biến chuyển biểu cảm, tiến triển hình thể đã có trong kịch bản hoặc chuyển động máy hợp lý để nâng đỡ; không thêm động tác không có căn cứ chỉ vì "bắt buộc phải chuyển động", cũng không xóa chữ để ép cứng thời lượng.
- Shot tĩnh không có thông tin mới đạt khoảng 6 giây thì nên kiểm tra xem có bị lê thê không; đây là quy tắc ước lượng mức độ chú ý ở bản cũ, không phải mọi shot không thoại vượt quá 6 giây đều không dùng được.
- Tham chiếu mật độ hành động: 2–3 giây chứa được khoảng 1 nhịp (beat), 4–6 giây khoảng 2 nhịp, trên 7 giây khoảng 3 nhịp. Một nhịp có thể là một động tác vật lý, một lần chuyển động máy chính hoặc một câu thoại ngắn; động tác tiếp xúc phức tạp cần nhiều thời gian hơn, không thể nhồi nhét đồng thời một cách máy móc.
- Đầu và cuối mỗi bên chừa khoảng 0.5 giây để tránh lời thoại then chốt vừa cất lên đã bị cắt mất. Tổng thời lượng đoạn (clip) vẫn tuân thủ giá trị nhỏ hơn giữa mức 15 giây của quy trình này và giới hạn tối đa của model hiện tại, đồng thời kiểm tra các mức thời lượng rời rạc có thể chọn; mức 8 giây một shot, 12 giây shot dài ở bảng chung cũ chỉ dùng để phát hiện sự dồn nén hoặc lê thê.

Âm thanh chia thành nguồn âm thanh môi trường và nguồn âm thanh hành động, ví dụ "gió lùa khe cửa sổ, đáy cốc chạm mặt bàn". Không dùng "nhạc buồn, không khí hùng tráng" để thay cho âm thanh cụ thể. Mặc định không thêm nhạc nền (BGM); âm nhạc do kịch bản hoặc người dùng yêu cầu rõ ràng thì giữ lại thành yêu cầu chờ thực thi riêng biệt, không thể vì áp dụng danh sách từ cấm cũ mà xóa bỏ tình tiết chính thức hoặc cảnh chơi nhạc cụ thực sự.

## Phương pháp kiểm duyệt và điểm chốt trong tập này

Mỗi lần đọc lại kịch bản thực tế, Storyboard, asset và phiên bản đã xác nhận trên canvas, kiểm tra theo bốn nguyên tắc cốt lõi:

| Nguyên tắc cốt lõi | Phương pháp đối chiếu kiểm tra | Vấn đề cần định vị |
|---|---|---|
| R1 Tham chiếu xác thực | Đối chiếu từng mục tham chiếu đoạn với node thực tế và tệp được chọn trên canvas tài nguyên | ID bịa đặt, sai lệch thứ tự tham chiếu, nhân vật/bối cảnh then chốt xuất hiện nhưng chưa gắn kết |
| R2 Trung thành kịch bản | So khớp từng dòng thoại, sự kiện và trình tự | Sót chữ, sửa lời, sót cảnh, tự thêm sự kiện, viết đề xuất thành bản chốt |
| R3 Nhìn thấy được, nghe thấy được | Đối chiếu động tác hình ảnh, nguồn âm thanh, chi tiết diễn xuất | Chỉ có mô tả không thể thực thi như "rất đau buồn / tôn lên bầu không khí" |
| R4 Trạng thái chính xác | Đối chiếu asset gốc (parent asset), trạng thái kịch bản hiện tại và phiên bản được chọn | Đáng lẽ dùng trạng thái phái sinh lại dùng trạng thái cơ bản, coi hai trạng thái của cùng một người là hai người khác nhau |

Kiểm tra thêm: nhân vật đầu cảnh, tham chiếu đoạn, cấu trúc bảng 7 cột của mỗi shot; tổng thời lượng shot và đoạn; sức chứa giọng nói; âm thanh liên tục của thoại dài; sự hiện diện trong cảnh và tiến độ động tác; cỡ cảnh/góc máy có phục vụ thông tin không; Prompt hình ảnh có bỏ sót yếu tố then chốt không; có tự thêm ánh sáng bóng đổ xung đột với ảnh bối cảnh, nhạc nền không căn cứ hoặc ngoại hình khác biệt không.

Tài liệu giám sát cũ không kiểm duyệt việc thiếu asset cơ bản và trục nhìn là do giới hạn quyền hạn và trường dữ liệu của quy trình cũ. Skill này đã bao gồm kiến thức về asset cơ bản và không gian: phần thiếu hụt phải đăng ký thành phụ thuộc sản xuất và quay về giai đoạn tương ứng, không được bịa đặt; không gian đã xác định rõ ràng mà xảy ra mâu thuẫn thì vẫn chỉ ra bình thường. Không được chỉ vì tìm thấy chữ đơn "ánh sáng/bóng tối" mà xóa sửa từ ngữ liên quan (như "ánh nhìn"), danh từ riêng, nguyên văn lời thoại hoặc nguồn sáng then chốt của kịch bản.

Báo cáo vấn đề ghi lại vào canvas tập này, tối thiểu phải gồm "mức độ nghiêm trọng, cảnh/đoạn/số shot, nguyên văn hoặc tham chiếu thực tế, ảnh hưởng, phương án chỉnh sửa tùy chọn". Chỉ liệt kê vấn đề, các lỗi nhẹ cùng loại gộp chung lại; kiểm tra không có vấn đề không đồng nghĩa với việc người dùng đã xác nhận.

- Nghiêm trọng: Phá vỡ tính trung thành, sai tham chiếu thực tế, không tương thích năng lực đã xác định, sức chứa lời thoại hoặc quan hệ động tác rõ ràng không thể thực thi.
- Trung bình: Diễn xuất, tách câu thoại dài, tiết tấu hoặc quan hệ không gian đã xác nhận làm ảnh hưởng đến mức độ dễ hiểu, cần chỉnh sửa cục bộ.
- Nhẹ: Có phương án dùng được, nhưng trùng lặp cỡ cảnh, cách diễn đạt hoặc định dạng cục bộ có thể cải thiện thêm.

Khi cần dùng lại thang tổng quan A/B/C/D cũ: A là không có lỗi nghiêm trọng và tối đa 2 mục trung bình, B là không có lỗi nghiêm trọng và tối đa 5 mục trung bình, C là 1–2 mục nghiêm trọng, D là ít nhất 3 mục nghiêm trọng; trường hợp không có lỗi nghiêm trọng nhưng vượt quá 5 mục trung bình là tình huống bảng cũ chưa bao phủ, báo cáo trực tiếp phạm vi cần xử lý, không gán ép xếp hạng. Điểm đánh giá không thay thế cho bằng chứng vấn đề hoặc quyết định của người dùng.

Giai đoạn đạo diễn ghi căn cứ cảm xúc, điểm neo không gian và chuyển tiếp dự kiến vào "Kế hoạch đạo diễn"; giai đoạn Storyboard ghi cỡ cảnh/góc máy, tính giờ, tính liên tục và kết luận vấn đề vào "Bảng Storyboard / Nhật ký kiểm duyệt". Không cần tạo thêm số lượng cố định các node kiến thức, chỉ cần cập nhật phần mô tả tương ứng sẵn có của tập này.

## Căn cứ bản cũ và chuyển đổi

Dựa trên v1.1.8 (cd3e7c4): production_skills/storyboard_table_techniques.md, production_skills/storyboard_prompt_techniques.md, production_execution_director_plan.md, production_execution_storyboard_table.md, production_execution_storyboard_panel.md, production_agent_supervision.md. Giữ lại các kỹ thuật có thể thực thi của các tài liệu này, áp dụng cấu trúc "Cảnh → Đoạn → Shot" về sau; các quy định đọc một lần, cấm đọc lặp lại, xuất XML và ngoại lệ quyền giám sát không chuyển sang quy trình canvas hiện tại.
