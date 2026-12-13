# Trạng thái, Chỉnh sửa và Bàn giao

> **Ranh giới sử dụng Seedance:** Tệp này chỉ ghi lại phiên bản, kết quả tạo sinh thực tế, việc duyệt dùng và bàn giao. Nó không thể viết lại các quy tắc prompt đã được xác định ở PART A trong `SKILL.md` chính; mọi chỉnh sửa Seedance prompt đều phải quay về PART A.

Sản xuất đa giai đoạn hoặc qua nhiều vòng sử dụng một tệp trạng thái ngắn gọn và một node văn bản tổng quan trên canvas. Ưu tiên tiếp tục sử dụng sổ theo dõi hiện có của dự án cùng đường dẫn chính xác, bao gồm bản cũ `production-state.md`; dự án mới có thể dùng `productionState.md`, nhiều tập thì lưu trong từng thư mục con riêng bên trong dự án. Nhiệm vụ văn bản đơn lẻ đơn giản không bắt buộc phải lập cả bộ trạng thái sản xuất.

Tệp trạng thái ghi lại sự thật và chỉ mục, bảng tổng quan chỉ hiển thị phạm vi hiện tại, thành quả hợp lệ, tiến độ, hạng mục còn thiếu và bước tiếp theo. Nội dung chuyên môn chính vẫn nằm ở từng node văn bản riêng, không sao chép vào toàn bộ sổ theo dõi. Chỉ thêm bản ghi khi có thành quả thực tế, không tạo sẵn hàng loạt bảng trống hoặc thư mục rỗng.

## Tối thiểu cần ghi những gì

```markdown
# Trạng thái sản xuất

Mục tiêu và phạm vi lần này:
Đường dẫn canvas và tệp trạng thái hiện tại:
Phiên bản kịch bản gốc hoặc nguyên bản, phạm vi áp dụng:
Giai đoạn hiện tại, phạm vi sản xuất liên tục đã được cấp quyền, các việc cần xử lý:

## Thành quả
| Mã định danh | Mục đích / Phân cảnh | Phiên bản | Canvas / Node | Đường dẫn nội dung chính hoặc media hiện tại | Phiên bản cố định được duyệt dùng | Phụ thuộc đầu vào | Trạng thái và căn cứ xác nhận |
|---|---|---|---|---|---|---|---|

## Lần thử tạo sinh
| Mã lần thử cục bộ | Tài sản / Phân đoạn, Node | Bản chụp Prompt (Snapshot) | Model và đầy đủ tham số hiệu lực | Tệp tham chiếu, phiên bản, thứ tự và mục đích | Đầu ra trước khi gọi | Phạm vi cấp quyền và số lượt còn lại | Kết quả trả về và tệp thực tế |
|---|---|---|---|---|---|---|---|

## Duyệt dùng phân đoạn
| Phân đoạn và phạm vi cốt truyện | Video lần này và lần thử tạo sinh | Quyết định duyệt dùng và khoảng dự kiến sử dụng | Trạng thái kết thúc thực tế và nguồn gốc | Mục Agent đã kiểm tra / chưa kiểm tra | Phụ thuộc tiếp theo |
|---|---|---|---|---|---|

## Bàn giao
Tệp bàn giao thực tế và chỉ mục:
Phạm vi đã tạo / đã duyệt dùng / đã tổng hợp / đã tập hợp:
Hạng mục còn thiếu và đầu vào cần thiết để tiếp tục:
```

Lấy trường dữ liệu theo nhiệm vụ, không bắt buộc mỗi lần phải điền kín toàn bộ các bảng. Phong cách sản xuất, phương án âm thanh và quy cách có thể đặt trong bản tóm tắt và lập chỉ mục tại đây. Mã lần thử là bản ghi cục bộ, không được coi là task ID mà hệ thống chủ chưa trả về. Đường dẫn được tuyên bố là tồn tại phải xuất phát từ việc đọc, ghi thực tế hoặc giá trị trả về của node.

## Phiên bản xác nhận không được chỉ trỏ vào nội dung có thể thay đổi

Khi chuẩn bị gửi để duyệt, lưu một bản chụp lịch sử độc lập của phiên bản nội dung đó và hiển thị phiên bản cụ thể này; xác nhận của người dùng sẽ gắn chặt với bản chụp này. Khi người dùng đã chỉ định rõ nguyên bản chốt cuối thì có thể cố định trực tiếp nguyên bản đó. Bản chụp chỉ đóng vai trò làm căn cứ lịch sử, không chỉnh sửa hai chiều, và không đợi đến trước khi Agent sửa mới lưu bù.

Sau khi nhận được xác nhận, đọc lại node hiện tại. Nếu nội dung bị người dùng chỉnh sửa trong lúc chờ, xác nhận ban đầu vẫn tương ứng với phiên bản đã gửi duyệt, không thể tiện thể phê duyệt luôn nội dung sửa sau đó; liệt kê rõ các điểm khác biệt và xử lý theo ý định của người dùng, bản chụp lịch sử vẫn giữ nguyên. Khi tệp đã xác nhận ban đầu không có bản chụp, đối chiếu trước nội dung xác nhận có thể thu thập được, phần lịch sử không thể khôi phục gắn nhãn "căn cứ phiên bản chờ xác minh", không lấy tệp hiện tại mạo danh bản cũ.

Tệp lịch sử chỉ đọc đã có có thể tái sử dụng trực tiếp; công cụ đọc/ghi thông thường không thể đảm bảo người dùng vĩnh viễn không thể sửa bản chụp, khi đọc thấy không khớp vẫn phải đối chiếu tương tự. Khi không có quyền ghi tệp khả dụng nhưng giữ lại được node văn bản độc lập, giữ nguyên node gốc và tạo riêng node ứng viên, đăng ký tách biệt node và đường dẫn thực tế; khi không thể lưu lịch sử thì không ghi đè nội dung vẫn đang được duyệt dùng, đồng thời nêu rõ giới hạn cụ thể.

Trước khi tạo sinh, lưu bản chụp đầy đủ của prompt thực tế, tham số, tham chiếu và cấp quyền; các chỉnh sửa sau này không ghi ngược lại lần thử này. Phiên bản prompt tách biệt với phiên bản kết quả: sửa chữ không có nghĩa là video cũ được tạo ra từ chữ mới. Kiểm tra lại trước khi thực thi cụ thể làm theo [Thực thi trên Canvas](canvasExecution.md).

## Media đã duyệt dùng và chỉnh sửa cục bộ

Tệp đã duyệt dùng được gắn vào node tư liệu độc lập, ghi nhận đường dẫn thực tế và mục đích sử dụng. Chỉnh sửa ảnh hoặc video thì dùng node tạo sinh ứng viên mới, sau khi duyệt dùng mới cập nhật các nhánh hạ nguồn thực sự cần bản mới; giữ lại tệp đã duyệt dùng cũ, node, prompt và quan hệ lịch sử, không vội chuyển đổi các phân đoạn vẫn đang phụ thuộc vào kết quả cũ.

Mỗi lần thay đổi phải rà soát ảnh hưởng dọc theo phụ thuộc đầu vào thực tế: ngoại hình nhân vật ảnh hưởng đến các phân đoạn dùng trạng thái đó, lời thoại ảnh hưởng đến dung lượng phân đoạn và khẩu hình tương ứng, không gian hoặc động tác ảnh hưởng đến điểm tiếp giáp lân cận. Các kết quả không bị ảnh hưởng tiếp tục có hiệu lực. Khi bản mới tương thích thì chỉ cập nhật quan hệ tương ứng; khi cần tạo sinh lại phải nêu rõ phạm vi bị ảnh hưởng và phương án cụ thể.

Khi xử lý phản hồi thực tế của Seedance, lấy các điều khoản A8, A11.4, A12.18.1 cùng các mục A0–A12 tương ứng trong PART A của `SKILL.md` chính để định vị các vấn đề về tham chiếu, động tác, không gian, âm thanh, diễn xuất, ánh sáng/màu sắc, đạo cụ và vỡ hình; khi cần sửa prompt thì quay lại mục bị ảnh hưởng trong PART A để xử lý. **Nghiêm cấm gọi lại phương pháp cảnh quay/diễn xuất độc lập để dựng lên bộ quy tắc chỉnh sửa thứ hai.** Không xử lý mọi vấn đề bằng cách nhồi thêm tính từ, thiết kế lại tài sản hay chạy lại toàn bộ phim.

Tài sản cũ đã được người dùng duyệt dùng rõ ràng thì tái sử dụng trực tiếp, không yêu cầu làm lại ảnh cho mẫu mới. Khi thiếu sổ theo dõi có thể dựng lại chỉ mục đã biết từ tài liệu người dùng chỉ định và canvas thời gian thực; các thông tin xác nhận, tham số tạo sinh hoặc nguồn gốc chưa biết thì ghi là chưa rõ, không đoán chọn dựa vào tên "bản cuối cùng", thời gian sửa đổi hay số phiên bản lớn nhất.

## Kiểm định và Duyệt dùng

Khi đọc ảnh cần kiểm tra danh tính, số lượng, góc nhìn cần thiết, trang phục và đồ vật, mối quan hệ với môi trường và chữ có thể đọc được. Chỉ riêng việc công cụ chạy thành công không chứng minh ảnh đầu ra đạt yêu cầu; các tư liệu phù hợp đã được người dùng chấp nhận rõ ràng thì không yêu cầu duyệt dùng lại nữa.

Đối với video, kiểm tra cốt truyện, lời thoại và người nói, OS/VO, danh tính và mối quan hệ hiện diện, tiếp xúc động tác, tính liên tục của việc cầm vật và không gian, âm thanh cùng quy cách đầu ra; đồng thời kiểm tra lỗi tạo sinh thực tế: trôi khuôn mặt/kiểu tóc/trang phục nhân vật, thừa hoặc thiếu chi/ngón tay, tay và mặt dính liền, nhân vật hoặc đạo cụ xuyên vật thể, đạo cụ then chốt chợt hiện/biến mất/nhân đôi/đổi tay, kích thước và cấu trúc biến đổi đột ngột, cấu trúc bao bì sản phẩm bị chảy biến dạng, gương/kính/bóng đổ xuất hiện bản sao sai lệch. Với các phân đoạn liên tiếp, trước tiên phán đoán theo nội dung nhúng PART A A8 xem có thực sự liên quan hay không: có liên quan mới so sánh vị trí thế giới, tư thế, hướng quay, vật đang cầm của nhân vật và trạng thái môi trường; không liên quan thì chỉ kiểm tra phân đoạn này. Phạm vi kiểm tra phụ thuộc vào năng lực thực tế trong lượt này: đường dẫn tệp, trình phát, sự tồn tại của tệp hay ảnh tĩnh đều không chứng minh Agent đã xem hết toàn bộ video hay đã nghe track âm thanh. Video do người dùng tải lên cũng phải xác nhận model/công cụ thực tế có thể đọc được, không mặc định có tệp đính kèm đồng nghĩa đã duyệt xong phim.

Khi không có khả năng đọc video, mời người dùng xem trước kết quả hiện tại, báo cáo các vấn đề rõ rệt, quyết định có duyệt dùng hay không, cùng trạng thái kết thúc mà đoạn tiếp theo thực sự phụ thuộc vào. Ghi nhận "người dùng xem trước và duyệt dùng" cùng các mục Agent chưa kiểm định, không yêu cầu bảng khảo sát chất lượng không liên quan. Quyết định duyệt dùng, phản hồi vấn đề và trạng thái kết thúc có thể nhận trong cùng một lần trả lời.

Các phân đoạn liên tiếp phải có căn cứ thực tế: vị trí và hướng quay của nhân vật, vật đang cầm và tiến độ động tác, sự kiện đã xảy ra, thay đổi ngoại hình và âm thanh kéo dài liên tục. Sử dụng video có thể xem được, khung hình nối cảnh thực tế hoặc phản hồi từ người dùng, không lấy trạng thái cuối theo kế hoạch mạo danh trạng thái cuối thực tế. Viết chúng thành các dữ kiện ban đầu rõ ràng cho đoạn tiếp theo; nếu kết quả hiện tại bị lỗi thì xử lý đoạn hiện tại trước, không biến lỗi tạo sinh thành tình tiết mới.

Chỉ trích xuất khung hình hoặc gắn media đoạn trước khi thực sự cần thiết và được công cụ hỗ trợ; không vì quy trình mà yêu cầu người dùng chụp thêm ảnh màn hình vô ích. Các phân đoạn không có phụ thuộc không gian – thời gian có thể triển khai theo kế hoạch đã xác nhận và cấp quyền từng lô cụ thể, kết quả vẫn được kiểm định và duyệt dùng riêng biệt.

## Bàn giao theo phạm vi hoàn thành thực tế

- Chỉ cần văn bản: bàn giao nội dung chữ hiện tại, node tương ứng hoặc tệp thực tế cùng các hạng mục còn thiếu cần thiết.
- Video phân đoạn: bàn giao các phân đoạn đã duyệt dùng, thứ tự, căn cứ tạo sinh thực tế, khoảng dự kiến sử dụng và các hạng mục còn thiếu. Tổng thời lượng tư liệu tạo sinh không bằng thời lượng đo thực tế của bản dựng thành phẩm.
- Một thành phẩm hoàn chỉnh duy nhất: chỉ thực hiện khi có cung cấp thực tế công cụ dựng phim, cắt ghép, hòa âm hoặc xuất tệp và người dùng đã cấp quyền; nếu không thì nêu rõ cần những công việc hậu kỳ nào nữa, không gọi việc ghép nối hai đường dẫn tư liệu là thành phẩm hoàn chỉnh.
- Thư mục bàn giao: chỉ sao chép tư liệu đã duyệt dùng vào thư mục đích bên trong dự án và kiểm định lại khi có khả năng sao chép nhị phân thực sự. Lệnh `write` văn bản thông thường không thể sao chép ảnh hoặc video; khi năng lực không đủ thì bàn giao chỉ mục tệp nguồn và đánh dấu chờ tập hợp.

Khi tập hợp phải giữ lại bản gốc; nếu nội dung bàn giao cũ khác đi thì dùng thư mục phiên bản mới để tránh lẫn tư liệu bị loại. Các phần bàn giao không thay đổi và đã kiểm định thì tái sử dụng trực tiếp, không sao chép lặp đi lặp lại. Bàn giao mặc định không bao gồm đăng tải, tải lên hoặc dọn dẹp tệp nguồn; những việc này thực hiện theo phạm vi thực tế được người dùng chỉ định riêng.

Phản hồi cuối cùng cần nêu rõ đã làm được những gì, node/tệp thực tế nằm ở đâu, những nội dung nào do ai kiểm định, cùng bước tiếp theo duy nhất cần thiết. Việc duyệt dùng toàn bộ phân đoạn, tổng hợp thành phẩm, tập hợp thư mục được đăng ký riêng theo đúng thực tế, không vì bảng tổng quan hoặc danh sách kiểm tra đã xong mà đổi toàn bộ trạng thái thành hoàn thành.
