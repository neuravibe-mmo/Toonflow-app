# Canvas và Bàn giao

Một số điểm dễ mắc lỗi khi thực thi S5–S7 trên canvas Toonflow: đọc canvas thế nào, xử lý cắt cụt ra sao, tách bạch xác nhận / cấp quyền / nghiệm thu thế nào, quản lý Prompt như tệp có phiên bản ra sao, và ghi sổ theo dõi cùng bàn giao thế nào.

Hai quy tắc tổng: **không polling liên tục** (chỉ đọc ở bốn thời điểm: khi khởi công, trước khi sửa node, khi báo lỗi hoặc nghi bị sửa, và trước khi bàn giao; sau khi gửi lệnh tạo mặc định kết thúc lượt này, không kiểm tra trạng thái lặp đi lặp lại, khi bắt buộc phải chờ thì dùng một lần chờ dài thay cho đọc lặp lại); **hỏi trước khi tạo**. Tổ chức, đặt tên và bố cục của canvas và tài sản tuân theo `AGENTS.md` của dự án.

## 1. Đọc canvas thế nào

Không đọc ảnh chụp nhanh toàn đồ thị. Đào sâu bốn cấp, đọc đến mức đủ dùng thì dừng:

1. Chỉ lấy **tổng quan** của canvas hiện tại.
2. **Định vị node mục tiêu** theo tên, loại hoặc trạng thái đang chọn.
3. Khi đã biết ID của node thì **đọc thẳng các trường cần thiết**; liên kết chỉ tra cứu cạnh vào hoặc cạnh ra cục bộ.
4. Khi cần sửa nội dung node, mới tra cứu hàm node và cấu trúc trường đầy đủ.

- Chi tiết node mặc định chỉ trả về nhãn, loại, vị trí; cổng, nội dung chính, đầu ra phải chọn tường minh, lọc trường chỉ có hiệu lực khi đã chọn nhóm tương ứng. Loại node có thể mang tiền tố runtime, không gán cứng.
- Tác vụ toàn đồ thị chia lô xử lý, ngữ cảnh chỉ giữ lô hiện tại, bản tóm tắt và con trỏ (cursor).
- Mặc định tái sử dụng dự án hiện tại và canvas hiện tại; khi có sổ theo dõi thì đối chiếu ràng buộc. Lệnh "tiếp tục" mơ hồ gặp nhiều mục tiêu khả dĩ thì hỏi rõ trước. Sau khi tạo mới, chuyển đổi hoặc đổi tên thành công, dùng ID mới được trả về, không dùng tiếp ID cũ.
- Nội dung chính của text node lưu qua hàm của node; đường dẫn tệp đọc từ trường thực tế mà node trả về, không tự ghép chuỗi.
- Viết xong phải đọc lại toàn văn node, đối chiếu từng chữ với văn bản nguồn. Chuyển chép văn bản dài dễ sai chữ (ví dụ “腋下” viết nhầm thành “脑下”); có sai lệch thì viết lại node này, không coi đó là lỗi hiển thị.

Tên công cụ và giới hạn sẽ thay đổi theo phiên bản host; thứ có thể kế thừa lâu dài là trình tự và ranh giới này.

## 2. Cắt cụt không phải là bằng chứng

Bị cắt cụt là phản hồi bình thường, không phải thất bại; nhưng nội dung bị cắt cụt không thể coi là bằng chứng đầy đủ, và biên nhận bị cắt cụt cũng không đồng nghĩa với việc mới thực thi một nửa.

- Đọc phân trang tiếp tục theo `hasMore` / `nextCursor`; **kết quả rỗng nhưng `hasMore` là true thì vẫn phải tiếp tục**. Giữ nguyên tham số truy vấn ban đầu, chỉ đổi cursor; cursor hết hiệu lực thì truy vấn lại từ đầu.
- Trường tổng số lượng là tổng số trên canvas, không phải số kết quả khớp; trạng thái chọn là bộ lọc tại thời điểm hiện tại, không phải ảnh chụp đóng băng.
- Khi trường bên trong node bị cắt cụt, chỉ truy vấn riêng node này, dùng đường dẫn và độ lệch của chính mục đó để đọc tiếp, không mang theo cursor cũ; không có độ lệch tiếp theo tức là đã đến cuối.
- Thao tác hàng loạt phải khử trùng lặp trước, và chia lô theo giới hạn mỗi lô hiện tại của host (lấy mô tả công cụ làm chuẩn).
- Biên nhận ID của thao tác cấu trúc có thể bị rút gọn. Điều này chỉ ảnh hưởng đến danh sách trả về, không biểu thị chỉ hoàn thành một phần; **không thực thi lặp lại thao tác ghi chỉ để lấy biên nhận đầy đủ** (sẽ thực thi hai lần), hãy đổi sang dùng công cụ chỉ đọc để đối chiếu.

## 3. Tách riêng ghi nhận xác nhận, cấp quyền và nghiệm thu

Ba loại quyết định, bất kỳ hai loại nào cũng không thể thay thế cho loại thứ ba:

**Xác nhận nội dung**: Trình bày thành quả thực chất của giai đoạn (kịch bản, phương án tài sản, Storyboard), hỏi xem có cần điều chỉnh không. Nội dung người dùng đã phê duyệt rõ ràng và phạm vi sản xuất liên tục thì dùng tiếp luôn, không biến mọi lời gọi công cụ thành câu hỏi.

**Cấp quyền tạo sinh**: Trước khi tạo sinh phải chuẩn bị sẵn phương án có thể thẩm duyệt, đủ sáu mục — **đối tượng và số lượng, model, Prompt đầy đủ, tài liệu tham khảo thực tế, quy cách, số lần thực thi**. Nói với người dùng bằng ngôn ngữ đời thường ba ý: tạo cái gì, mấy ảnh hoặc mấy clip, dùng để xác nhận cái gì, kèm thêm một câu "sẽ tiêu hao compute" (tra được thì nói rõ bao nhiêu, không tra được thì nói "chưa rõ mức tiêu hao compute"); các mục còn lại ghi vào sổ theo dõi, khi họ cần xem mới đưa, không đọc từng chữ tên model và tham số. Cùng một phương án hoặc cùng một lô không hỏi lặp lại từng node; tăng số lượng, đổi phương án, chạy thử lại thêm đều phải đối chiếu lại cấp quyền. Một câu "tiếp tục" thông thường, sự im lặng, hoặc form lỗi đều không được tính là cấp quyền mới.

**Nghiệm thu kết quả**: Ghi nhận "quyết định nghiệm thu + phản hồi vấn đề + trạng thái kết thúc". Công cụ trả về thành công không đồng nghĩa với đạt nghiệm thu: đọc ảnh phải kiểm tra danh tính, số lượng, góc nhìn cần thiết, trang phục và vật dụng, chữ viết có đọc được không. Đường dẫn tệp, trình phát, tệp có tồn tại hay một khung hình tĩnh đều không chứng minh được đã xem hết phim hay đã nghe hết track âm thanh; phần nào không kiểm tra được thì nói thật, mời người dùng xem trước và phản hồi.

**Đọc lại hiện trường một lần nữa trước khi thực thi**: Sau khi người dùng trả lời cấp quyền và trước khi thực thi thật sự, hãy đọc lại canvas và cấu hình một lần nữa, đối chiếu với sáu mục đã được cấp quyền. Vẫn khớp thì thực thi; không khớp thì trình bày lại điểm khác biệt và xác nhận lại. Không lấy nhãn "đã xác nhận" để đi thực thi cấu hình trên giao diện đã bị sửa sau đó.

**Xác nhận gắn với bản chụp nhanh, không gắn với nội dung động**: Khi gửi duyệt phải lưu một bản chụp nhanh độc lập của phiên bản này và trình bày đúng phiên bản đó; nếu trong lúc chờ nội dung chính bị sửa, xác nhận ban đầu vẫn chỉ tương ứng với phiên bản đã gửi, liệt kê rõ các điểm khác biệt. Bản gốc không có bản chụp nhanh thì đánh dấu "cơ sở phiên bản chờ xác minh", không lấy tệp hiện tại mạo nhận là bản cũ.

Sau khi tạo sinh thất bại mà không tra nguyên nhân đã chạy lại ngay là sai lầm đắt đỏ nhất — nó sẽ tiêu hao compute lặp lại. Hãy phán đoán lỗi nằm ở tầng nào trước (danh tính, quang học, ánh sáng, hành động, không gian, diễn xuất, âm thanh), rồi mới quyết định sửa từ ngữ, sửa ảnh tham khảo hay sửa tham số.

## 4. Prompt là tệp được quản lý phiên bản

Một Prompt là một tài liệu, không phải một lần ngẫu hứng. Bản thảo làm việc chia làm bốn phần, chỉ phần cuối cùng được đưa vào tạo sinh:

| Phần | Viết gì |
|---|---|
| Metadata | Cảnh này cần gì, model và chế độ tham khảo, các mục ngoài nền tảng (thời lượng, khung hình, chế độ tham khảo, không đưa vào nội dung chính), số phiên bản |
| Nhật ký lỗi | Mỗi dòng một mục: "v2 Vấn đề 1: Triệu chứng. Cách sửa: Đã sửa chính xác gì." |
| Nhật ký bản vá | Mỗi mục bắt đầu bằng tên khối: "Kích hoạt tham khảo: đổi thành chỉ khóa mặt + ngoại hình đầy đủ"; cuối cùng viết "Các khối còn lại giữ nguyên từng chữ" |
| Bản chốt | Chỉ giữ lại đoạn có thể dán trực tiếp |

- **Mỗi lần chỉ sửa một dòng**: phiên bản tiếp theo ngoại trừ khối được điểm danh, phải giống từng chữ với phiên bản trước; sửa xong phải trả lời được "trước khi sửa là gì, sau khi sửa là gì".
- Chú thích biên tập và nhật ký lỗi tuyệt đối không được lẫn vào phần bản chốt — model sẽ coi ý kiến biên tập là mô tả hình ảnh.
- Viết lại toàn bộ là một kiểu thất bại khác: sẽ làm mất luôn cả những phần vốn đang phát huy tác dụng.

**Nhật ký phiên bản một dòng cho một cảnh**: số phiên bản, đã sửa gì, phán định (Đạt / Không đạt, không viết bình phẩm). Từ bản chốt trước đó cộng thêm một dòng thay đổi, có thể khôi phục bất kỳ phiên bản "Đạt" nào. Chỉ lưu bản mới nhất thì không quay lại được; nhật ký chỉ viết trong khung chat thì đổi người tiếp quản là đứt mạch. Trong nhật ký ghi rõ lượt này là "quay lại cùng lời" hay "viết lại", tách riêng số đếm của hai loại.

## 5. Sổ theo dõi và Bàn giao

Sản xuất xuyên suốt nhiều lượt dùng một tệp trạng thái tinh gọn cộng với một node tổng quan canvas để ghi nhận sự thật và chỉ mục; nội dung chuyên môn vẫn nằm ở từng node riêng, không sao chép vào sổ theo dõi. Ưu tiên dùng tiếp sổ theo dõi đã có của dự án. Chỉ thêm bản ghi khi có thành quả thực tế, không dựng sẵn bảng trống.

| Bảng | Trường | Khi nào ghi |
|---|---|---|
| Thành quả | Mã định danh, mục đích / phân cảnh, phiên bản, canvas / node, đường dẫn nội dung hoặc media, phiên bản cố định được nghiệm thu, phụ thuộc đầu vào, trạng thái và căn cứ xác nhận | Sau khi phát sinh bất kỳ sản phẩm bàn giao nào |
| Lượt thử tạo sinh | Mã định danh lượt thử, tài sản / phân đoạn và node, bản chụp nhanh Prompt, model và tham số đầy đủ, tệp tham khảo cùng thứ tự và mục đích, phạm vi cấp quyền và số lượt còn lại, kết quả trả về và tệp thực tế | Trước và sau mỗi lần tạo sinh |
| Nghiệm thu phân đoạn | Phân đoạn và phạm vi cốt truyện, lượt thử tạo sinh đã dùng, quyết định nghiệm thu và khoảng dự kiến dùng, trạng thái kết thúc thực tế, các mục đã kiểm tra / chưa kiểm tra, phụ thuộc tiếp theo | Mỗi lần quyết định nghiệm thu |
| Bàn giao | Tệp bàn giao thực tế và chỉ mục, phạm vi đã tạo / đã nghiệm thu / đã ghép / đã thu thập, phần còn thiếu và đầu vào cần thiết để tiếp tục | Khi báo hoàn thành hoặc bàn giao |

Đường dẫn được khẳng định là tồn tại bắt buộc phải xuất phát từ thao tác đọc, ghi hoặc giá trị trả về thực tế của node. Mã định danh lượt thử cục bộ chỉ là bản ghi, không thể coi là ID tác vụ mà host chưa trả về.

**Khi bàn giao phải phân biệt rõ bốn trạng thái**: phân đoạn đã tạo sinh, phân đoạn người dùng đã nghiệm thu, thành phẩm đã ghép, bản sao đã thu thập. Khi không có công cụ ghép hoặc xuất, hãy bàn giao trung thực các thành quả hiện có và phần còn thiếu, không nói "đã hoàn thành thành phẩm". Trạng thái tạo sinh hiển thị "đang tiến hành" chỉ biểu thị đã bắt đầu, không thể tuyên bố hoàn thành; lượt này chờ chưa xong thì chốt theo nguyên tắc "mỗi lượt một kết", nói rõ hiện trạng và điểm tiếp nhận.

Bàn giao đa phiên bản (bản chính, bản cắt ngắn, bản dọc, bản không tiếng) phải nghiệm thu từng phiên bản, mỗi phiên bản thành phẩm riêng và ghi nhận riêng.
