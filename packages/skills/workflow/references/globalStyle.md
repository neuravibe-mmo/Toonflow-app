# Xác định phong cách

**Phong cách không phải là một từ ngữ, mà là một tập hợp các giá trị trên các trục.** Việc xác định phong cách chỉ làm đúng một việc: dịch những gì người dùng đưa ra thành một điểm, viết thành một đoạn văn bản cố định, rồi đóng băng.

Tất cả các quy tắc dưới đây đều được suy ra từ câu này, không phải chắp vá từng điều một.

## 1. Mô hình: Phong cách là một không gian trục

Mọi khung hình đều có một vị trí trên mười bốn trục này:

Chất liệu & kỹ nghệ / Cảm giác thời đại / Tạo hình & đường nét / Độ tả thực / Bảng màu / Ánh sáng & bóng đổ / Chất liệu bề mặt & kết cấu / Tỷ lệ hình thể / Không gian & bố cục / Mật độ thông tin / Ngôn ngữ ống kính / Tông điệu / Độ hoàn thiện / Ranh giới

Trục **Ranh giới** quản lý "dễ bị lệch sang phía nào nhất", nhưng phải viết theo hướng khẳng định: nói rõ phía này cần trông như thế nào, không viết "không X". Đoạn văn bản này sẽ được dán nguyên văn lên đầu Prompt của mỗi ảnh tài nguyên; "không 3D", "không rực rỡ" sẽ kéo 3D và sự rực rỡ vào ảnh tham chiếu, rồi theo ảnh tham chiếu đi vào từng đoạn video.

Trục **Ngôn ngữ ống kính** chỉ ghi thói quen góc nhìn và cỡ cảnh của toàn phim (chủ yếu ngang tầm mắt, nhiều cận cảnh, vị trí máy quay ngang tầm mắt người), không ghi chuyển động trong cảnh (camera movement): các động tác đẩy (`DOLLY` in), kéo (`DOLLY` out), lia ngang (`PAN`), dịch chuyển máy (`TRACK`) được định riêng trong từng Prompt, đồng thời phải tuân theo quy tắc của model đã chọn.

**Một bộ phim cụ thể là một điểm trong không gian này.** Một từ khóa phong cách là một vùng lớn trong không gian. Một câu "muốn cảm giác sang trọng cao cấp" là một vùng không rõ phương hướng.

Bất cứ thứ gì người dùng đưa ra — từ ngữ, tên tác phẩm, hình ảnh, tính từ, hay một câu "cứ cái cảm giác đó" — **đều chỉ là con trỏ (pointer), không phải giá trị.**

Do đó nhiệm vụ được ấn định rõ ràng: **dựa theo con trỏ, thu hẹp vùng đó lại thành một điểm, rồi viết điểm đó thành văn bản.**

Bước này không cần viết quy tắc riêng cho việc "người dùng đưa ảnh" hay "người dùng đưa tên đạo diễn". Độ chính xác của con trỏ khác nhau, nhưng cách đọc giống nhau.

## 2. Ba bất biến

**Luật đơn trị.** Mỗi trục chỉ được chốt một giá trị. Chốt hai giá trị tức là chưa chốt xong. Số ước lượng cũng là hai giá trị: "tỷ lệ 7–8 đầu" phải chốt thành "tỷ lệ 7 đầu".

**Luật khả kiến.** Mỗi giá trị đều phải kiểm chứng được trên khung hình — nói ra được nó trông như thế nào. Không nói ra được nghĩa là chưa chốt. "Chừng mực điện ảnh", "nhìn dễ chịu", "chất hoạt hình Trung Quốc" đều không nói ra được trông như thế nào, phải đổi thành ánh sáng chiếu từ đâu, bảng màu gồm mấy màu, khuôn mặt vẽ ra sao.

**Luật khử con trỏ.** Văn bản chốt bản cuối, khi bỏ con trỏ ban đầu đi vẫn phải đứng vững. Bỏ đi mà rã ra thì chứng tỏ thứ được viết là con trỏ, không phải giá trị.

Ba bất biến này chi phối toàn bộ phần phía sau. Nếu thực sự gặp đầu vào chưa từng thấy, mang ba điều này ra đối chiếu sẽ nhanh hơn là lật danh sách.

## 3. Bốn bước chuyển dịch

**Một, Đọc giá trị.** Lần theo con trỏ, đọc ra toàn bộ những giá trị có thể đọc được từ mười bốn trục. Con trỏ càng cụ thể thì đọc được càng nhiều: hình ảnh đọc được nhiều hơn tên tác phẩm, tên tác phẩm đọc được nhiều hơn từ ngữ, tính từ hầu như không đọc được gì.

**Hai, Điền khuyết.** Các trục không đọc được thì hoặc bổ sung một giá trị an toàn, khả thi nhất theo phán đoán chuyên môn, hoặc hỏi (tiêu chí hỏi xem ở mục tiếp theo).

**Ba, Hội tụ.** Hợp nhất con trỏ hiện hữu, các giá trị đọc được và các giá trị điền thêm thành một điểm. Hợp nhất xong phải đọc lại một lượt: mười bốn giá trị này đặt cạnh nhau có thể cùng đứng vững một lúc không.

**Bốn, Khử con trỏ.** Xóa sạch từ khóa phong cách, tên tác phẩm, hình ảnh, tên đạo diễn khỏi văn bản rồi đọc lại một lượt. Vẫn đứng vững thì coi như chuyển dịch hoàn tất.

Đọc giá trị là sao chép lại, điền khuyết là phán đoán, hội tụ là tổng hợp, khử con trỏ là nghiệm thu. Thiếu một trong bốn bước, thứ tạo ra chắc chắn là mức trung bình nhạt nhòa hoặc nồi lẩu thập cẩm.

## 4. Hỏi gì

**Chỉ hỏi một loại câu hỏi: trục không đọc ra được và nếu trả lời sai sẽ biến thành một bộ phim khác.**

Tiêu chuẩn phán đoán chỉ có một: **trục này trả lời sai thì là "một bộ phim khác", hay chỉ là "một chi tiết khác"?**

- Là một bộ phim khác → Hỏi
- Chỉ là khác biệt chi tiết → Tự quyết định

Vì vậy "làm cho ai xem" phải hỏi — làm cho trẻ em và làm cho khách hàng doanh nghiệp là hai bộ phim khác nhau. "Màu thứ 3 của bảng màu là màu đất son hay đỏ gạch" không cần hỏi — đó là chi tiết.

Tiêu chí này không phụ thuộc vào tên trục. Sau này trục có thêm hay đổi, tiêu chí cũng không cần sửa.

**Tả thực hay phi tả thực, hầu như lúc nào cũng biến thành một bộ phim khác.** Nếu người dùng chưa nói, hãy đưa ra hai phương án trên trục này (một bản tả thực, một bản phi tả thực), không đoán thay họ trước khi chốt phong cách hình ảnh.

Nhịp độ đặt câu hỏi và các ngoại lệ (mặc định mỗi lần một câu, ba trường hợp có thể liệt kê ba mục một lúc, cùng một mục hỏi hai lần là chốt giá trị) xem tại `references/responseStyle.md`.

**Cùng một trục hỏi hai lần mà vẫn trả lời "tùy": đối với trục chỉ mang tính chi tiết, chốt một giá trị an toàn khả thi nhất, nêu rõ lý do và báo cho họ biết có thể bác bỏ; đối với trục sẽ biến thành một bộ phim khác, viết hai đoạn phiên bản văn bản khác nhau, mỗi đoạn dùng một câu mô tả trông giống cái gì để họ chọn một đoạn, chọn xong mới xuất 1 ảnh xác nhận đó.** Không hỏi dồn lần thứ ba: hỏi gặng đến lần thứ ba không còn là hỏi thông tin nữa, mà là làm khó họ.

## 5. Hai kiểu thất bại, hai phương thuốc

Làm hỏng phong cách chỉ có hai kiểu:

**Rung (lệch pha).** Cùng một đoạn văn bản chạy vài lần cho ra kết quả khác nhau. Đây là thất bại về tính ổn định.

**Sai.** Chạy vài lần đều giống nhau, nhưng không giống thứ người dùng muốn. Đây là thất bại về độ trung thực.

Cả hai kiểu đều phải kiểm tra, chỉ kiểm tra một kiểu chắc chắn sẽ sót.

**Nguyên nhân gây rung cũng chỉ có hai loại:**

- Một trục nào đó vẫn còn trống → **Điền giá trị**
- Trên một trục nào đó chốt hai giá trị → **Xóa bớt một cái**

Phân biệt thế nào? **Nhìn biên độ biến đổi.** Chi tiết biến đổi (sắc độ lệch chút, độ hạt nhiều hay ít) là thiếu mục; hệ hình biến đổi (tấm này tả thực tấm kia hoạt hình) là xung đột.

Đơn thuốc cho xung đột là phép trừ. Điền thêm chỉ làm hai giá trị đối đầu cứng hơn, rung càng dữ dội hơn.

## 6. Xung đột và dung hợp là cùng một việc

Vì phong cách là không gian trục, nên:

**Xung đột** = cùng một trục bị chốt hai giá trị. Cách xử lý mặc định là chọn một; không chọn được thì đi theo ba hướng chia để trị bên dưới.

**Dung hợp** = các trục khác nhau lấy giá trị riêng, rồi định trục chính và tỷ lệ. Không phải là "ghép" hai phong cách lại với nhau, mà là **phân bổ nguồn cho từng trục**.

Cả hai đều không cần phương pháp luận chuyên biệt, chúng là hệ quả trực tiếp của mô hình "không gian trục".

**Dung hợp bắt buộc phải ghi rõ tỷ lệ.** Cùng một nhóm trục, neon chiếm một nửa và neon chỉ xuất hiện trên biển hiệu là hai bộ phim khác nhau. Tỷ lệ viết thành câu có thể quan sát được, không viết ký hiệu trọng số.

**Phân bổ từng trục phải lưu ra tệp.** Trục nào lấy từ nguồn nào, viết vào cùng một tệp và quản lý phiên bản cùng với văn bản phong cách. Không lưu tệp thì sang cảnh sau phải dựa vào trí nhớ, mà trí nhớ sẽ bị trôi.

**Không điều hòa được thì dùng chia để trị.** Ba con đường, từ rẻ đến đắt:

- Chia tách: tách thành đoạn riêng theo thời gian (đoạn A / đoạn B) hoặc theo yếu tố (nhân vật / môi trường)
- Phân tầng: phong cách chính một đoạn, số hiệu cảnh chỉ định dán thêm đoạn ngoại lệ riêng, đoạn ngoại lệ tuyệt đối không trộn vào đoạn chính
- Hai phiên bản: khác biệt quá lớn thì làm hai phiên bản cho người dùng chọn, không gượng ép ghép thành thứ thứ ba

## 7. Viết ra sẽ trông như thế nào

"Disney" sau khi chuyển dịch xong đại khái sẽ thành một đoạn như thế này. Mỗi mục đều chốt vào giá trị cụ thể, không có con trỏ và không có câu phủ định (bốn mục tông điệu, cảm giác thời đại, độ tả thực, mật độ thông tin ở đây chưa viết, khi bàn giao thực tế phải bổ sung theo phim):

**Thống nhất dùng tiếng Trung.** Văn bản chốt bản cuối chỉ viết bằng tiếng Trung: không xen thuật ngữ tiếng Anh, Prompt tiếng Anh, tên model, tên nền tảng. Tên tác phẩm đã bị xóa trong quá trình chuyển dịch; yêu cầu khung hình đều diễn đạt rõ ràng bằng tiếng Trung.

```
Hoạt hình vẽ tay 2D cổ điển, tô màu cel. Viền nét đen khép kín, độ dày đồng đều, góc chuyển bo tròn, nét vẽ liên tục.
Một nguồn sáng chính chiếu từ phía trên bên trái chếch ra sau góc 45 độ; vùng tối chuyển sắc mềm mại, phần tối nhất dừng ở mức xám trung tính, rìa có ánh sáng viền ấm.
Bảng màu: hổ phách ấm và màu kem làm nền (chiếm khoảng 70% khung hình), xanh ngọc lam làm điểm nhấn, khống chế trong phạm vi 5%; màu da nhạt và đồng đều.
Nhân vật: mắt chiếm khoảng một phần ba khuôn mặt, mỗi mống mắt có hai điểm sáng, mũi nhỏ và tròn, đường nét tứ chi trơn tru đơn giản hóa,
biên độ biểu cảm gấp khoảng hai lần người thật; động vật nhân hóa, đứng thẳng, bàn tay là tay người. Tỷ lệ cơ thể 6.5 đầu.
Hậu cảnh vẽ bằng màu nước dịu nhẹ, hai tầng độ sâu trường ảnh (tiền cảnh rõ nét, viễn cảnh mờ ảo), bố cục dàn cảnh phẳng kiểu sân khấu.
Ống kính: góc nhìn ngang tầm mắt, chính diện, máy quay ngang tầm mắt người, chủ yếu dùng trung cảnh và cận cảnh.
Độ hoàn thiện: sạch sẽ, nét đơn rõ ràng, mảng màu phẳng mịn, ranh giới gọn gàng.
Ranh giới: luôn là vẽ phẳng 2D; da là mảng màu tô phẳng; màu sắc bão hòa và tươi sáng; ngũ quan trên khuôn mặt đơn giản hóa, tỷ lệ hoạt hình;
nét cọ mượt mà; tương phản sáng tối ôn hòa, vùng tối vẫn sáng thoáng.
```

Trong toàn bộ đoạn này không có chữ "Disney", cũng không có những từ kiểu "kinh điển", "cao cấp" — đã vượt qua luật khử con trỏ. Những câu ban đầu định viết như "không 3D, không độ bão hòa thấp" đều đã đổi thành "luôn là vẽ phẳng 2D" và "màu sắc bão hòa và tươi sáng".

Đoạn này chỉ tương ứng với con đường vẽ tay. Nếu muốn 3D, phải thay toàn bộ đoạn văn, không phải sửa vài từ.

## 8. Kiểm chứng

**Tính ổn định (tùy chọn).** Cùng một đoạn văn bản chạy thử hai ba lần xem có ra cùng một điểm không; nếu không ổn định thì quay lại sửa văn bản, không chạy thử nhiều lần để cầu may.

**Xác nhận bằng một tấm ảnh.** Sau khi chốt văn bản chỉ xuất 1 ảnh cho họ xem. Không hài lòng thì sửa văn bản rồi xuất lại đúng 1 ảnh này, cho đến khi họ nói được; không xuất nhiều ảnh một lúc để họ chọn, cũng không đổi ảnh tham chiếu.

**Cách xuất.** Cùng một đoạn văn bản, cùng một chủ thể, xuất 1 ảnh. Mỗi vòng chỉnh sửa chỉ sửa văn bản, không sửa ảnh.

**Sau khi họ xem xong tấm ảnh này.** Đồng ý thì đóng băng; chỉ ra chỗ nào chưa giống thì **sửa văn bản và xuất lại chính tấm này, không đổi ảnh**; nếu không nói rõ được, bảo họ chỉ ra một chỗ không ổn rồi sửa lại một câu.

**Có thể bỏ qua.** Nếu họ nói không cần xem, đang vội hoặc tin tưởng bạn, cứ làm tiếp theo bản văn bản, nói rõ "sau này nhìn thấy ảnh có chỗ nào không ổn cứ báo bất cứ lúc nào", đồng thời ghi chú một câu "Phong cách vẽ: người dùng chưa xem ảnh xác nhận" vào mục `## 生产偏好` (Sở thích sản xuất) trong `AGENTS.md` hoặc bản nháp công việc của dự án; không ghi vào mục `## 画风` (Phong cách vẽ), vì mục đó sẽ được dán nguyên văn vào mọi Prompt.

**Loại trừ nhiễu trước khi phán đoán.** Thống nhất trước độ phức tạp bối cảnh và tính ngẫu nhiên rồi mới phán đoán xem có phải lỗi do Prompt hay không.

## 9. Đóng băng

Sau khi chốt bản cuối, đoạn văn bản này là hằng số của toàn phim. Mỗi lần xuất ảnh tài nguyên đều dán nguyên văn lên đầu tiên, không sửa một chữ; Prompt video không dán đoạn này, phong cách được đưa vào thông qua ảnh tham chiếu đã cố định.

Viết lại bằng từ đồng nghĩa sẽ khiến ràng buộc bị trôi lệch, không đáng để đánh cược cả bộ phim.

**"Cùng một đoạn" chỉ quản lý việc không được sửa đổi, không quản lý được bản thân đoạn đó có đơn trị hay không.**
Một đoạn chứa hai đáp án thì dù dán cùng một đoạn vẫn cứ rung như thường, hơn nữa còn rung ở cấp độ toàn bộ cảnh quay. Tính đơn trị dựa vào luật đơn trị để đảm bảo, không dựa vào đóng băng.

Hai ngôn ngữ chỉ thực thi một bản. Dán song song cả hai bản ra chẳng khác nào cảnh nào cũng đang viết lại.

## 10. Lưu tệp: Ghi vào AGENTS.md trong thư mục dự án

Sau khi chốt bản cuối, văn bản phong cách vẽ được ghi cố định vào **tệp `AGENTS.md` trong thư mục dự án** (cùng cấp với canvas), không để rải rác trong các Prompt hay thẻ phân cảnh.

- Mở một mục `## 画风` (Phong cách vẽ) trong `AGENTS.md`, phần nội dung chính chỉ đặt đoạn văn bản đã chốt này; không ghi cốt truyện, lời thoại, phân cảnh, tài nguyên, giải thích, cũng không ghi ngày xác nhận, nguyên văn lời người dùng hay các ghi chú kiểu "xác nhận bằng văn bản".
- Phong cách vẽ chỉ lưu văn bản: tấm ảnh dùng để xác nhận không ghi vào `AGENTS.md`, không treo lên canvas, không làm ảnh tham chiếu, không đưa vào thư viện tài nguyên.
- Mỗi dự án một chỗ duy nhất. Nếu đã có `## 画风` thì thay thế mục này, không mở lặp lại.
- Đoạn lưu xuống tệp phải là chính đoạn họ đã xem và đồng ý, không sửa một chữ. Trước khi lưu nếu muốn sửa một câu, phải đưa toàn văn bản đã sửa cho họ xem trước, họ gật đầu mới ghi. Ghi xong đọc lại mục `## 画风`, đối chiếu từng chữ với đoạn họ đã đồng ý, sai một chữ cũng viết lại.
- Đối với phim hoàn toàn không tạo hình ảnh, mục này ghi kiểu dáng của thẻ chữ, phụ đề và đồ họa đóng gói (font chữ, cỡ chữ, màu sắc, vị trí), không xuất ảnh xác nhận.
- Đối với phim quay thực tế là chính, tạo ảnh/video AI chỉ để bù cảnh trống, đoạn văn bản này viết theo tư liệu quay thực tế sẵn có (ánh sáng, tông màu, độ hạt, chất cảm ống kính), khi xác nhận thì đặt tấm ảnh được tạo cạnh một ảnh chụp màn hình cảnh quay thực tế để đối chiếu song song.
- Giữ nguyên các nội dung khác trong `AGENTS.md` (model, khung hình, sở thích sản xuất và nội dung do người dùng tự viết), chỉ sửa mỗi mục phong cách vẽ.
- Đây là nguồn duy nhất cho toàn bộ phim: Prompt của mọi ảnh tài nguyên đều sao chép nguyên văn từ mục này, không lưu bản khác, không viết lại. Prompt video không dán phong cách vẽ, phong cách khung hình được đưa vào qua ảnh tham chiếu đã cố định; chỉ khi một đoạn video hoàn toàn không có ảnh tham chiếu nào mới dán văn bản phong cách vẽ vào phần mở đầu.
- Muốn đổi phong cách chỉ sửa mục này, sau đó làm lại theo phạm vi ảnh hưởng; không đi sửa từng từ trong hàng chục Prompt.
- Trước khi lưu tệp phải kiểm tra sáu việc: có đúng là bản chốt cuối chưa; có còn sót con trỏ không (tên tác phẩm, tên đạo diễn, ảnh tham chiếu, những từ kiểu "chất hoạt hình Trung Quốc"); có bị lẫn phân cảnh hay lời thoại vào không; có câu phủ định không (những câu bắt đầu bằng "không", "chưa", "đừng", "tránh", "không được" thì đổi sang khẳng định); có giá trị nước đôi hay từ ngữ không mô tả được hình dáng không ("tỷ lệ 7–8 đầu", "chất điện ảnh"); có gọi tên cụ thể địa điểm, đạo cụ, nhân vật của phim này không ("cửa cuốn", "xe máy điện", "lông mèo") — phong cách vẽ viết về việc vẽ như thế nào, không viết vẽ cái gì, chất liệu viết theo cách nói tổng quát kiểu "kim loại có gỉ sét và vết xước"; thời tiết (mưa, tuyết), loại địa điểm (cảnh phố, tiệm nhỏ mặt phố), đồ vật cụ thể (thùng carton, màn hình điện thoại, hộp đèn) cũng tính là "vẽ cái gì", viết vào bối cảnh và Prompt, không đưa vào phong cách vẽ.

## 11. Những việc không làm

- Không viết nguyên văn con trỏ vào Prompt (từ ngữ, tên tác phẩm, tên đạo diễn, tên nền tảng, tên tệp)
- Không để một trục chốt hai giá trị
- Không viết câu phủ định trong văn bản phong cách vẽ (nó sẽ được dán nguyên văn vào Prompt của mọi ảnh tài nguyên)
- Không viết chuyển động trong cảnh vào phong cách vẽ (đẩy, kéo, lia, dịch chuyển máy được định trong từng Prompt)
- Không dùng cách điền thêm giá trị để sửa xung đột
- Không dùng hình ảnh để thay thế đoạn văn bản đó (hình ảnh là để lấy chứng cứ và nghiệm thu, không phải vật mang tin)
- Không dùng "cùng một đoạn" để thay thế cho "đơn trị"
- Không thực thi song song hai ngôn ngữ
- Không dựa vào chạy nhiều lần để cầu may
- Không viết phong cách vẽ tản mác vào từng thẻ phân cảnh (trên canvas chỉ lưu một bản, khi xuất ảnh tài nguyên thì sao chép từ node phong cách vẽ)
- Không viết từ khóa phong cách tiếng Anh hoặc Prompt tiếng Anh (phải diễn đạt rõ được bằng tiếng Trung); cú pháp tiếng Anh cố định do model yêu cầu (như tên khóa, nhãn, bảng từ của MiniMax H3) không tính là từ khóa phong cách, viết theo đúng yêu cầu của model
- Không cam kết nhất quán 100%
