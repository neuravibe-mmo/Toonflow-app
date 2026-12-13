# Bảng phân cảnh (Storyboard) từng tập và rà soát

Chỉ chuyển đổi kịch bản đã xác nhận và kế hoạch đạo diễn thành phân cảnh có thể thực thi. Thao tác xem tại [canvasOperations.md](canvasOperations.md).

Trước khi bắt đầu, đọc đầy đủ [Kiến thức thiết kế ống kính, diễn xuất và rà soát](knowledge/shotCraft.md) và thể loại đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md), đọc lại phương pháp thể loại được sử dụng trong kế hoạch đạo diễn, áp dụng thực tế các phương pháp về cỡ cảnh/góc máy/chuyển động máy, tính liên tục không gian, định thời lời thoại, tiết lộ thông tin và phân cấp vấn đề trong đó để xử lý tập này. Khi liên quan đến thể hiện phong cách, chỉ tra cứu các mục đã xác nhận trong [Phong cách thị giác](knowledge/visualStyles.md); không được đưa các ví dụ trong tài liệu kiến thức vào làm cốt truyện mới.

## Đầu vào và điểm lưu trữ

- Kịch bản chính thức lấy từ `画布/剧本.json`; kế hoạch đạo diễn lấy từ Canvas tập hiện tại, ví dụ `画布/分集/第001集.json`.
- Tài sản khả dụng và hình ảnh xác nhận lấy từ `画布/资产.json`, đối chiếu tham chiếu node thực tế, trạng thái cơ bản và trạng thái phái sinh.
- Bảng phân cảnh hoàn chỉnh, các vấn đề rà soát và bản ghi xác nhận được lưu tại Canvas tập hiện tại; không sửa đổi kịch bản chính thức hoặc tạo media tại bước này.
- Khi thiếu đầu vào có thể ảnh hưởng đến quá trình thực thi tiếp theo, ghi lại lỗ hổng và quay về giai đoạn tương ứng; không được bịa đặt Asset ID hoặc coi ảnh bị thiếu là ảnh đã có.

Khi người dùng đã chọn tạo một phần hoặc bỏ qua trạng thái phái sinh, hãy phân biệt giữa ảnh khả dụng và trạng thái chưa tạo theo [Quy tắc bàn giao phái sinh](deriveAssets.md#部分生成或跳过后的交接). Có thể giữ lại bản nháp phân cảnh đầy đủ cùng các trạng thái cần thiết, nhưng phần tham chiếu chỉ điền phiên bản thực sự khả dụng; các cú máy bị ảnh hưởng đánh dấu là chờ tư liệu, không đánh giá toàn bộ bản nháp là sẵn sàng sản xuất, cũng không tự ý khởi động lại quá trình tạo đã bị bỏ qua.

Năng lực của model có thể tra cứu qua `node:getConfig` của node video hiện có. Khi chưa có năng lực để tra cứu, hãy viết bản nháp kế hoạch theo định mức 15 giây và ghi rõ "chờ kiểm chứng model", không tạo trước hàng loạt node media chỉ để tra cứu tham số; trước khi chuyển thành node sản xuất phải bổ sung đầy đủ xác nhận model/chế độ, nếu phát hiện xung đột về thời lượng hoặc giới hạn tham chiếu thì chỉnh sửa các phân cảnh bị ảnh hưởng và xác nhận lại.

## Phương pháp chia tách

1. Bao phủ các phân cảnh (scene) và sự kiện then chốt theo đúng thứ tự kịch bản đã xác nhận, cụ thể hóa các khoảnh khắc cảm xúc, điểm neo tính nhất quán và chuyển tiếp đã xác nhận trong kế hoạch đạo diễn vào từng cú máy (shot).
2. Phân chia phân đoạn (clip/segment) theo bước ngoặt cảm xúc, phân đoạn hành động hoặc chuyển đổi người nói; giới hạn tối đa mỗi phân đoạn lấy giá trị nhỏ hơn giữa mức 15 giây của v1.1.8 và giới hạn tối đa của model hiện tại.
3. Khi tái hiện SOP v1.1.8, mặc định ước tính thô theo mức 4 chữ/giây của tầng thực thi, sau đó cộng thêm khoảng dừng cần thiết và tổng khoảng dự phòng đầu-cuối khoảng 1 giây theo tiêu chuẩn rà soát cũ. Mức 3/2 chữ/giây trong kiến thức ống kính là phương pháp tùy chọn cho diễn xuất tiết tấu chậm; nếu người dùng đã có yêu cầu về tốc độ nói/diễn xuất thì giữ nguyên theo đó, nếu không hãy trình bày ảnh hưởng của nó lên độ dài cú máy và số lượng phân đoạn để xác nhận trước, không âm thầm thay đổi tiêu chuẩn mặc định. Nếu thực tế vẫn đọc không hết thì phải báo cáo và điều chỉnh phương án, không được cắt bỏ từ hoặc bỏ qua khoảng dừng để nhồi nhét vào thời lượng.
4. Khi lời thoại dài hoặc VO trong cùng một phân đoạn vượt quá 20 chữ, ưu tiên chia tách thành các cú máy liên tiếp theo nhịp ngắt ngữ nghĩa và thay đổi cỡ cảnh/góc nhìn, có thể dùng cú máy phản ứng của người nghe để đón tiếp âm thanh.
5. Ngữ nghĩa không thể ngắt quãng phải được giữ nguyên vẹn, truyền tải thông qua diễn tiến hành động hoặc chuyển động máy; nếu vượt quá sức chứa của phân đoạn thì phân chia lại phân đoạn, không kéo dài thời lượng một cách tĩnh tại.
6. Lựa chọn cỡ cảnh, góc quan sát và chuyển động máy dựa trên thông tin cần truyền đạt của cú máy này, làm rõ phạm vi cắt khung, khung mở đầu, quỹ đạo và khung kết thúc; phần mô tả khung hình viết các hành động, tư thế, biểu cảm và thay đổi trạng thái có thể nhìn thấy được, còn ngoại hình cố hữu của nhân vật do tài sản đã xác nhận đảm nhận.
7. Mỗi phân cảnh thiết lập chuẩn mực về vị trí trái/phải/trước/sau, hướng quay, đường nhìn và vật cầm tay của nhân vật; khi di chuyển vị trí (blocking)/vượt trục (crossing the line) phải ghi rõ căn cứ thay đổi. Giữ lại vị trí đặt hợp lý dễ hiểu cho các nhân vật có mặt tại hiện trường trong các cú máy hoặc phân đoạn liền kề, không nhồi nhét toàn bộ nhân vật vào cảnh đặc tả; giữa các phân đoạn liền kề cần viết rõ sự tiếp nối về hành động, cảm xúc, đường nhìn hoặc âm thanh.
8. Lời thoại, OS, VO, thông báo hệ thống và văn bản trên màn hình cần truyền đạt phải giữ nguyên từng chữ, ghi rõ nguồn; không thêm mới lời thoại hoặc tình tiết ngoài kịch bản.
9. Hiệu ứng âm thanh (SFX) viết cụ thể âm thanh môi trường và âm thanh hành động theo nhu cầu, không tự ý thêm nhạc nền; giữ nguyên theo ảnh bối cảnh, không viết thêm ánh sáng và bóng đổ gây xung đột với ảnh đó.

## Định dạng đầu ra

Tổ chức theo cấu trúc "Phân cảnh (Scene) → Phân đoạn (Segment) → Cú máy (Shot)", tham chiếu tài sản đặt ở cấp phân đoạn, sử dụng định danh Canvas/node thực tế của host hiện tại.

```markdown
## Phân cảnh 1: Tên bối cảnh ｜ Nhân vật tham gia: Nhân vật A, Nhân vật B
### Phân đoạn 1 (khoảng 10s)
Tên tài sản tham chiếu: Nhân vật A, Nhân vật B, Bối cảnh
Tài sản tham chiếu: Tham chiếu Canvas/node thực tế tương ứng
| STT | Mô tả khung hình | Thời lượng | Cỡ cảnh | Chuyển động máy | Lời thoại | Hiệu ứng âm thanh (SFX) |
|---|---|---|---|---|---|---|
```

Hướng quay, quan hệ không gian, hành động được viết vào phần mô tả khung hình, không yêu cầu các cột riêng lẻ đã bị loại bỏ ở phiên bản cũ.
Thời lượng mỗi cú máy là một con số cụ thể, thời lượng phân đoạn bằng tổng thời lượng các cú máy bên trong, giữ số thứ tự cú máy liên tục và ranh giới phân cảnh rõ ràng.
Cùng một nhân vật trong một phân đoạn sử dụng trạng thái cơ bản hoặc trạng thái phái sinh khớp với cốt truyện, không được nhầm lẫn trạng thái cha-con thành hai người khác nhau.

Bổ sung các căn cứ thiết kế cần thiết vào phần mô tả phân cảnh hiện có của tập này: lý do cú máy then chốt chọn cỡ cảnh/chuyển động máy đó, thông tin sẵn có mà cú máy này cho khán giả biết hoặc tạm thời chưa cho biết, nhịp điệu thể loại được thể hiện như thế nào, số chữ của lời thoại dài cùng ước tính tốc độ nói/khoảng dừng, chuẩn mực không gian và điểm thay đổi của mỗi phân cảnh, trạng thái kết thúc phân đoạn chuyển sang trạng thái bắt đầu phân đoạn tiếp theo. Trạng thái cuối chưa được tạo đánh dấu là kế hoạch; đây là phần giải thích để đọc hiểu, không thêm trường schema công cụ mới, cũng không làm thay đổi cấu trúc bảng bảy cột.

## Rà soát sau khi ghi

1. Đọc lại bảng phân cảnh thực tế trong Canvas và đối chiếu với kịch bản chính thức, kế hoạch đạo diễn và nguồn tài sản, không được chỉ rà soát bản tóm tắt trong đoạn chat.
2. Kiểm tra lời thoại không bị cắt sửa dù chỉ một chữ, bao phủ toàn bộ sự kiện trong các phân cảnh, thứ tự chính xác, mọi trường bắt buộc của từng cú máy đều đầy đủ.
3. Kiểm tra tham chiếu tài sản là thật, liên kết giữa nhân vật có thể nhận diện và bối cảnh chính xác, việc sử dụng trạng thái phái sinh phù hợp cốt truyện, không hư cấu ảnh khả dụng.
4. Kiểm tra tổng thời lượng cú máy, giới hạn tối đa phân đoạn, dung lượng lời thoại, tiết tấu diễn xuất và tính liên tục không gian/hành động theo kiến thức ống kính; các mục vi phạm năng lực thực thi phải được chỉ rõ, không được coi quy tắc kinh nghiệm cũ là cú máy đơn 8 giây / cú máy dài 12 giây như một cam kết của model hiện tại.
5. Báo cáo chỉ liệt kê vấn đề, định vị từng mục theo mức độ Nghiêm trọng / Trung bình / Nhẹ gắn với phân cảnh/phân đoạn/số cú máy, kèm theo nguyên văn hoặc trích dẫn thực tế, mức độ ảnh hưởng và đề xuất chỉnh sửa; ghi báo cáo ngược lại vào tập này, không tự ý sửa đổi kịch bản đã xác nhận. Phần tổng quan A/B/C/D kiểu cũ là tùy chọn, không thể thay thế cho bằng chứng hoặc sự xác nhận của người dùng.

## Điểm xác nhận

Hiển thị bảng phân cảnh và báo cáo vấn đề cho người dùng, ghi lại phạm vi cụ thể của quyết định "Thông qua / Chỉ định sửa / Làm lại".
Sau khi sửa, đọc lại và kiểm tra đối chiếu phần bị ảnh hưởng; sau khi người dùng xác nhận thì lưu bản ghi rồi mới kết thúc giai đoạn này.
Khi bảng phân cảnh chưa được xác nhận, không tạo lô media có thể thực thi, không khởi chạy việc tạo ảnh Storyboard hay video.
Nguồn gốc và sự khác biệt với cấu trúc bảng cũ xem tại [sourceMap.md](sourceMap.md).
