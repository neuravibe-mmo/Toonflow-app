# Kiến thức về Prompt ảnh Storyboard và khung hình đầu (First Frame)

Dùng cho luồng khung hình đầu (First Frame) hoặc các đơn vị sản xuất mà người dùng đã xác nhận cần ảnh Storyboard. Đầu vào là bảng phân cảnh đã xác nhận và ảnh tài sản (Asset) đã áp dụng; đây là việc chuyển đổi cùng một khung hình đó thành mô tả mà model có thể thực thi, không phải sáng tác lại cốt truyện lần thứ hai. Hãy đọc tài liệu này trước; khi liên quan đến phong cách, chỉ đọc các mục đã xác nhận trong [Phong cách thị giác](visualStyles.md); nếu thiếu thiết kế tài sản nhân vật/bối cảnh thì quay lại [Thiết kế tài sản](assetDesign.md) và giai đoạn tài sản.

## Đầu vào và ranh giới của model

Kỹ thuật Prompt tổng quát v1.1.8 cung cấp hai bộ mẫu ảnh tham chiếu gồm đoạn văn tiếng Trung cho Seedream và JSON tiếng Anh cho Nanobanana/Gemini, với điều kiện tiên quyết là đã có ảnh tham chiếu thực tế. Đây là các mẫu viết phiên bản cũ, không đảm bảo các model cùng tên hiện nay hỗ trợ cùng loại đầu vào, trường Negative Prompt hay tham số giống như vậy.

Lựa chọn theo model của node hiện tại và schema đầy đủ: Seedream có thể sử dụng mẫu tiếng Trung bên dưới; Nanobanana/Gemini có thể sử dụng mẫu có cấu trúc; các model tạo ảnh đã xác nhận khác giữ nguyên khung hình và các ràng buộc tính nhất quán tương tự, điều chỉnh sang cách diễn đạt Prompt mà model đó hỗ trợ. Khi chưa chỉ định model, cần đối chiếu các tùy chọn khả dụng trước, không mặc nhiên dùng theo tài liệu cũ là "mặc định Seedream"; không được vì thiếu ảnh mà âm thầm đổi quy trình sản xuất nhất quán theo ảnh tham chiếu thành tạo ảnh từ văn bản (Text-to-Image).

Ảnh tham chiếu phải được truyền vào thực tế thông qua node tư liệu và đường nối của [Thực thi Canvas](../canvasOperations.md). Các tham số cũ như @图N, reference_images, ControlNet chỉ là hướng dẫn tương thích trong tài liệu cũ, không thêm thủ công các tham số này vào yêu cầu Canvas hiện tại. Ví dụ bên dưới sử dụng cú pháp {{ref N}} phổ biến của host; số thứ tự chính thức phải lấy từ kết nối và thứ tự thực tế hiện tại, nếu bộ điều hợp thực tế dùng cú pháp khác thì cần xác minh ánh xạ trước.

## Từ Storyboard đến khung hình đơn

Giữ lại trọn vẹn chủ thể, vật thể then chốt, tầng lớp không gian, mối quan hệ và cảm xúc trong khung hình; về mặt thời gian chỉ lấy trạng thái mà khung hình này có thể biểu đạt, các hành động tiếp theo vẫn để lại trong mô tả video. Khi số lượng từ bị hạn chế, hãy lược bớt từ bổ nghĩa trước, tuyệt đối không được xóa bỏ các thông tin tự sự như thư từ, vật chỉ dẫn, quan hệ tiếp xúc, v.v.

| Tính chất đầu vào | Xử lý khung hình đơn | Phần mô tả video giữ lại gì |
|---|---|---|
| Khoảnh khắc tĩnh: dừng bước ngước nhìn, đứng chăm chú nhìn, cười lạnh, cúi đầu viết bên bàn | Giữ nguyên trạng thái đó, không đổi thành "sắp sửa" | Chỉ viết diễn tiến hành động khi sau đó có sự thay đổi |
| Quá trình liên tục: bước qua hành lang dài, vung kiếm chém xuống, quay người bỏ đi | Lấy trạng thái đông cứng khởi đầu thực tế của hành động đã xác nhận, không vẽ trạng thái kết quả hay tư thế chuẩn bị trừu tượng | Quỹ đạo hoàn chỉnh, tốc độ, trạng thái kết thúc và trình tự thời gian |
| Thay đổi cỡ cảnh: Toàn cảnh (WS) → Trung cảnh (MS), Cận cảnh (CU) → Đặc tả (ECU) | Lấy chính xác cỡ cảnh khởi đầu ở bên trái; toàn cảnh không được tự ý nâng cấp thành đại toàn cảnh | Toàn bộ đường đi chuyển động máy (Camera Movement) và điểm dừng khung hình |
| Màn hình đen Fade In, hòa tan (Dissolve) | Phân biệt hiệu ứng chuyển cảnh với ảnh nội dung khả dụng đầu tiên; khi model cần tham chiếu có thể nhận diện thì không lấy ảnh đen tuyền làm tham chiếu danh tính ổn định | Vị trí xảy ra chuyển cảnh đã xác nhận; khi xung đột năng lực model thì hỏi phương án xử lý |
| Khung hình cuối (Last Frame) đã xác định | Sử dụng trạng thái kết thúc đã xác nhận của đơn vị đó, giữ nhất quán về danh tính/không gian với khung hình đầu | Sự thay đổi thực sự xảy ra giữa đầu và cuối |

Chỉ khi phân cảnh mô tả rõ "kiếm đã giơ lên quá đầu sau đó chém xuống" thì khung hình đầu mới chọn trạng thái giơ kiếm; không thể dựa vào từ "vung kiếm" để tự bịa ra cách cầm sai, hướng mũi kiếm hoặc mục tiêu tấn công. Việc chuyển đổi không phải là đẩy lùi mọi động từ về trạng thái chưa bắt đầu.

### Ánh xạ trường dữ liệu

| Thông tin phân cảnh | Vị trí đặt trong Prompt ảnh |
|---|---|
| Bối cảnh, chủ thể, vật thể và mô tả khung hình | Đoạn chính khung hình / scene_and_framing + subject_and_action, giữ lại từng mục một |
| Cỡ cảnh, góc máy | Làm rõ bố cục, phạm vi cắt khung (framing/crop), hướng quan sát; từ vựng xem tại [Kiến thức ống kính](shotCraft.md) |
| Hành động, tư thế, hướng quay, không gian | Dựa theo đánh giá khung hình đầu để giữ lại trạng thái khoảnh khắc đó, đồng thời ghi rõ ai ở bên trái/phải, nhìn ai, đang cầm vật gì |
| Cảm xúc | Biểu cảm, đường mắt, cơ mặt hoặc tư thế đã xác nhận, không đổi sang cảm xúc khác |
| Ánh sáng bối cảnh và phong cách đã áp dụng | Kế thừa từ tham chiếu thực tế, không tự tạo phương án mô tả bằng chữ gây xung đột |
| Chuyển động máy, lời thoại, hiệu ứng âm thanh (SFX) | Giữ lại trong phần mô tả video của tập này, không viết thành phụ đề trên ảnh, ảnh ghép chuyển động hay chữ mô tả âm thanh |
| Nguồn tài sản | Đầu vào media thực tế tương ứng với mục đích sử dụng, văn bản trên Canvas ghi nhận node nguồn / phiên bản / node tham chiếu trong tập này |

Kỹ thuật tổng quát cũ yêu cầu 3 đoạn "Khung hình → Ánh sáng & bóng đổ → Phong cách", nhưng tài liệu bảng điều khiển cuối cùng lại loại bỏ thiết kế ánh sáng độc lập. Tại đây giữ nguyên ưu tiên khung hình và ràng buộc phong cách ngắn, mặc định ánh sáng do ảnh bối cảnh đã áp dụng đảm nhận; chỉ bổ sung khi người dùng/phân cảnh đã xác nhận yêu cầu rõ ràng ràng buộc bằng chữ và khớp với ảnh tham chiếu, không tự ý điền thêm trường ánh sáng của mẫu cũ.

## Vị trí và danh tính

Đọc chuẩn mực và điểm thay đổi của phân cảnh này từ bảng phân cảnh đã xác nhận, kế thừa vị trí trái/phải, trước/sau, hướng quay và quyền sở hữu đạo cụ. Khi thiếu hướng rõ ràng có thể dựa vào đối tượng tương tác để đề xuất phương án, không được quyết định ngẫu nhiên độc lập ở từng ảnh; các thiếu sót ảnh hưởng đến tính liên tục cần quay lại bảng phân cảnh để xác nhận trước.

Cuộc đối thoại giữa hai nhân vật có thể viết "{{ref 1}} đứng ở phía trước bên trái, mặt chính diện 3/4 hướng sang phải nhìn {{ref 2}}; {{ref 2}} đứng ở phía sau bên phải, mặt hướng sang trái"; không thể chỉ viết "hai người đối thoại" để model tự ý hoán đổi danh tính. Góc máy qua vai (OTS) phải nêu rõ ai là vai/lưng ở tiền cảnh, ai đang ở vị trí lấy nét. Việc nhân vật quay người chỉ được xảy ra tại điểm thay đổi đã có trong phân cảnh, sau đó tiếp tục dùng trạng thái mới.

Giữ lại nguồn gốc riêng và các đặc điểm nhận dạng ổn định cho từng nhân vật khác nhau; tránh tạo bản sao giống hệt nhau, nhưng không được xóa bỏ nhân vật giống nhau nếu cốt truyện yêu cầu rõ ràng. Hình ảnh phản chiếu trong gương hoặc mặt nước vẫn thuộc về nhân vật gốc, tuân thủ [Không gian và tính liên tục](shotCraft.md#空间与连续性), không dựa vào "hình ảnh phản chiếu" để thêm một người thật khác, cũng không lật ngược máy móc mọi hình ảnh phản chiếu.

## Mẫu tham chiếu tiếng Trung Seedream

Chỉ điền một phiên bản cho một cú máy (shot) hiện tại, mọi số thứ tự, chủ thể và nội dung phải được thay thế bằng đầu vào đã xác minh. Dưới đây là mẫu nội dung chính của Prompt, không phải tham số API:

~~~text
{{ref 1}} là tham chiếu Nhân vật A, {{ref 2}} là tham chiếu Nhân vật B, {{ref 3}} là tham chiếu bối cảnh này.

【Khung hình】Trong không gian đã xác nhận của {{ref 3}}, [cỡ cảnh khởi đầu và góc máy].
{{ref 1}} ở tại [vị trí rõ ràng], mặt hướng về [hướng/đối tượng], [hành động và biểu cảm tại khoảnh khắc đó];
{{ref 2}} ở tại [vị trí rõ ràng], [trạng thái và quan hệ tương tác].
[Các vật thể then chốt, tầng lớp không gian và thông tin hiển thị khác trong phân cảnh, không xóa không thêm].

【Phong cách và tính nhất quán】[Các điểm neo ngắn cần thiết của phong cách đã xác nhận hiện tại].
Giữ nguyên khuôn mặt, kiểu tóc, trang phục và trạng thái đã định của từng nhân vật tham chiếu; giữ nguyên không gian và ánh sáng đã định của ảnh tham chiếu bối cảnh.
Chủ thể rõ nét, [yêu cầu chất lượng đường nét/chất liệu phù hợp với phong cách vẽ hiện tại]; không có phụ đề ngoài khung hình, watermark hoặc chữ phủ giao diện phát sinh thêm.
~~~

Chủ thể trong phần nội dung chính phải tương ứng rõ ràng thông qua thẻ tham chiếu thực tế và tên gọi phù hợp, không thể chỉ liệt kê tham chiếu ở phần đầu còn trong nội dung chính lại viết mơ hồ là "anh ấy/cô ấy". Không viết thêm một bản diễn đạt lại bằng tiếng Anh gây ra khung hình khác biệt. Mẫu cũ không có đoạn từ phủ định độc lập; hiện tại nếu chỉ mở ra một chuỗi prompt duy nhất thì viết các mục cần loại trừ vào ngay trong nội dung chính, không tự bịa ra tham số negativePrompt.

## Mẫu tham chiếu có cấu trúc Nanobanana/Gemini

Đây là văn bản có cấu trúc được truyền vào prompt; các trường JSON là cách tổ chức nội dung viết, không có nghĩa là API của model hiện tại thực sự tồn tại các tham số này. Ảnh tham chiếu vẫn cần được kết nối thực tế, không thể chỉ viết URL vào trong JSON.

~~~json
{
  "role": "Create the confirmed storyboard frame while preserving the identities and spatial continuity of the supplied references.",
  "character_reference": [
    {
      "image": 1,
      "ref": "{{ref 1}}",
      "description": "Two or three verified identity and wardrobe features of character A."
    }
  ],
  "continuity_rules": [
    "Preserve the confirmed face, hairstyle, wardrobe and prop ownership.",
    "Keep the adopted environment and its established lighting.",
    "Change only the framing, pose and expression specified by this shot.",
    "Do not introduce additional characters."
  ],
  "shot": {
    "scene_and_framing": "Verified scene reference, starting shot size, camera angle and visible spatial layers.",
    "subject_and_action": "Every confirmed visible subject and object; exact starting or static state, screen position, facing direction, eye line and expression.",
    "style": "Only the approved style anchors and appropriate image quality description."
  },
  "negative": "Unrequested subtitles, watermark, UI overlays, identity drift, extra characters, incorrect prop ownership."
}
~~~

Tham chiếu nhân vật có thể có nhiều mục, số thứ tự phải giữ đúng chuỗi đầu vào tổng thể thực tế, không được đánh số lại đầu vào thứ 3 toàn cục thành "Nhân vật 1". Tham chiếu bối cảnh/đạo cụ trong shot phải trỏ rõ tới số thứ tự thực tế, không giả danh nhân vật. Khi thực sự cần ràng buộc ánh sáng bằng chữ đã xác nhận thì có thể thêm trường lighting; nếu không có nhu cầu này thì không thiết kế thêm chỉ để lấp đầy mẫu cũ. negative chỉ là mục loại trừ nằm trong văn bản Prompt; việc có hỗ trợ tham số phủ định độc lập hay không vẫn phải căn cứ theo schema của node.

## Ví dụ chuyển đổi khung hình đơn

Phân cảnh đã xác nhận là: "Lối ra sảnh nhà ga, biển chỉ dẫn bên phải; Nhân vật A đeo ba lô dừng bước ngước nhìn, tay nắm chặt vé tàu, vị trí trước bên trái, mặt chính diện 3/4 hướng sang phải; Toàn cảnh cố định; căng thẳng nhưng đã đưa ra quyết định." Đầu vào thực tế gồm bốn ảnh tham chiếu: nhân vật, ba lô, vé tàu, sảnh nhà ga.

Có thể viết:

~~~text
{{ref 1}} là Nhân vật A, {{ref 2}} là ba lô, {{ref 3}} là vé tàu, {{ref 4}} là sảnh nhà ga.
【Khung hình】Bố cục toàn cảnh tại lối ra của {{ref 4}}, bên phải giữ nguyên biển chỉ dẫn đã xác nhận. {{ref 1}} dừng bước ở vị trí phía trước bên trái, cơ thể hướng chính diện 3/4 sang phải, ngước nhìn biển chỉ dẫn bên phải, đeo {{ref 2}}, tay nắm chặt {{ref 3}}; ánh mắt căng thẳng nhưng kiên định. Giữ nguyên quan hệ không gian trước sau của sảnh nhà ga.
【Phong cách và tính nhất quán】Kế thừa phong cách đã xác nhận cùng tạo hình tham chiếu và trạng thái bối cảnh; chủ thể rõ nét, không có phụ đề, watermark và lớp phủ giao diện phát sinh thêm.
~~~

Không được đổi "dừng bước ngước nhìn" thành "đang chuẩn bị ngẩng đầu", không được bỏ sót vé tàu, không được thêm cánh hoa chỉ để khung hình đẹp hơn, cũng không được viết đám đông hay màu đèn chưa xác nhận thành sự thật. Lời thoại và âm thanh môi trường nhà ga trong video được giữ riêng ở phần mô tả video, không xuất hiện trong Prompt khung hình đơn.

## Kiểm tra chất lượng và tính trung thực

- Đối chiếu ngược từng mục với bảng phân cảnh: chủ thể/vật thể then chốt có đầy đủ không, bối cảnh có cùng một địa điểm không, cỡ cảnh/góc máy khởi đầu có chính xác không, ngữ nghĩa hành động và cảm xúc có nhất quán không, hướng quay có theo đúng chuẩn mực không.
- Từ khóa phong cách và chất lượng ảnh chỉ mang tính bổ trợ; tránh nhồi nhét từ khóa làm lấn át chủ thể khung hình. Kỹ thuật cũ liệt kê film grain, làm mờ mềm (soft focus), mất nét (out of focus) vào nhóm rủi ro giảm chất lượng; khi người dùng xác nhận hiệu ứng hạt phim, phối cảnh khí quyển hoặc làm mềm mang tính phong cách thì giữ lại ý đồ đó, đồng thời nêu rõ chủ thể/chi tiết then chốt phải rõ ràng, không thể quy chụp bản thân phong cách là lỗi.
- Độ sâu trường ảnh có thể viết background bokeh, subject in sharp focus, không để việc xóa phông lan rộng thành mất nét toàn ảnh; sương mù, khói và biến dạng phản chiếu chỉ xuất hiện khi phân cảnh thực sự có nhu cầu.
- Mặc định loại trừ phụ đề ngoài khung hình, watermark, UI; các chữ trên biển hiệu, thư từ, màn hình tin nhắn và văn bản trên đạo cụ trong thế giới câu chuyện nếu là thông tin đã xác nhận thì nguyên văn và cách thức tồn tại phải được giữ lại, không được dùng "no text" để xóa sạch cùng lúc. Khi việc tạo chữ không đáng tin cậy thì ghi lại nội dung cần người dùng đối chiếu kiểm tra.
- Xử lý hàng loạt từng cú máy trong cùng một phân cảnh, không nhảy dòng, không gộp dòng; các điểm neo danh tính/bối cảnh giữ nhất quán, biểu cảm, hành động và bố cục thay đổi theo từng cú máy; khi đổi model/chế độ cần kiểm tra xem xác nhận ban đầu có còn bao phủ được không.

## Ghi vào Canvas của tập này

Mỗi đơn vị thực tế cần tạo ảnh phải giữ lại: nguồn và phiên bản phân cảnh, lý do chọn khung hình đầu/khung hình cuối, cỡ cảnh và trạng thái khởi đầu, mẫu/model hiện tại, Prompt thực thi hoàn chỉnh, ánh xạ tham chiếu thực tế. Prompt được ghi thông qua hàm node, phần giải thích có cấu trúc được ghi vào node văn bản hiện có của tập này; các trường của node lấy theo schema.

Ghi lại kết quả từng mục và các mục chưa được giải quyết vào "Kiểm tra chuyển đổi hình ảnh", đọc lại prompt và tham chiếu của node tạo ảnh. Sau khi tạo thành công còn phải xem ảnh thực tế để xác nhận danh tính, bàn tay, quan hệ tiếp xúc, vị trí hướng quay và chữ viết then chốt, không thể lấy việc kiểm tra Prompt để thay thế nghiệm thu hình ảnh. Khi không có khả năng xem ảnh thì giữ ở trạng thái chờ người dùng xem trước.

Dựa theo production_skills/storyboard_prompt_techniques.md và production_execution_storyboard_panel.md của v1.1.8 (cd3e7c4). Thuật ngữ cỡ cảnh và quan hệ phản chiếu được hiệu chỉnh theo bố cục thực tế; mẫu model cũ, ký hiệu tham chiếu cũ và xung đột trường ánh sáng được chuyển đổi theo ranh giới nêu trên.
