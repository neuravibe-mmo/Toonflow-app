# Tạo sinh và chỉnh sửa lại

Dùng cho S5: định ngân sách và tiêu chuẩn đạt trước khi bắt đầu tạo thử; khi một cú máy không ổn thì quy về tầng nào, sửa chỗ nào trước và khi nào cắt lỗ. Cách sửa cụ thể nằm trong từng phương pháp tương ứng, tài liệu này phụ trách phân loại chẩn đoán và kỷ luật thực thi.

Mỗi lần tạo sinh đều phải hỏi người dùng trước: tạo gì, bao nhiêu ảnh hoặc bao nhiêu video, dùng để xác nhận điều gì.

## I. Trước khi tạo thử: Ngân sách và tiêu chuẩn đạt

Trước khi bấm tạo phải viết rõ "tạo thử mấy lần, thế nào là đạt", đừng tạo được nửa chừng rồi quyết định theo cảm tính. Khi xin phép người dùng, hãy nói rõ cả hai điều này.

| Cú máy | Ngân sách |
|---|---|
| Cú máy chính | 4–8 lần, quá mức thì sửa prompt |
| Chuyển cảnh, giới thiệu bối cảnh | 2–3 lần |
| Quần thể, đối thoại nhiều người, bàn tay phức tạp, mặt gương và mặt nước | 6–12 lần, tách cú máy giảm độ khó trước |
| Tạo thử độ phân giải thấp | 2–4 lần |

Viết rõ phân bổ mục đích rồi mới bắt tay làm: "Ngân sách cú máy này 6 lần: 3 lần cùng prompt, 2 lần đổi hướng sáng, 1 lần đổi góc máy". Cú máy chính chỉ tạo 2 lần mà cảnh chuyển lại tạo tới 8 lần là lỗi phân bổ ngân sách phổ biến nhất.

**Chấm 1–5 điểm cho từng hạng mục trong 5 tiêu chí**:

| Hạng mục | 1 điểm (Bỏ ngay) | 5 điểm (Mức mong muốn cho cú máy chính) |
|---|---|---|
| Khuôn mặt | Đổi sang người khác, ngũ quan trôi lệch, mắt vô hồn | Dù biểu cảm cực đoan vẫn là cùng một người, ánh mắt có vi hành vi |
| Ánh sáng | Ánh sáng bẹt, mặt bị bù sáng, không có vùng đen thực sự, ngược hướng sáng | Nguồn sáng có động cơ duy nhất, tỷ lệ sáng tối đếm được, điểm sáng (highlight) chỉ xuất hiện ở nơi cho phép |
| Không gian | Vượt trục, dịch chuyển tức thời, đồ đạc trôi lệch, chiều sâu bị xẹp phẳng | Góc máy và trục máy đúng hết, khoảng cách các mốc địa hình khớp với ảnh tham chiếu |
| Động tác | Trôi lơ lửng, xuyên vật thể, biến dạng không thành hình | Đều có sự chuyển trọng lượng, điểm tiếp xúc, độ trễ của vải vóc |
| Diễn xuất | Cố nặn biểu cảm, đứng chờ lệnh, mặt đơ | Hành vi liên tục, phản ứng đến trước lời thoại, có một lựa chọn bất ngờ nhưng chân thực |

Loại và đạt: bất kỳ hạng mục nào 1 điểm thì bỏ ngay; khuôn mặt, ánh sáng hoặc không gian có bất kỳ mục nào dưới 3 điểm thì bỏ; cú máy chính tổng điểm ≥ 17 và diễn xuất ≥ 4 mới đạt; cảnh chuyển tổng điểm ≥ 12 và khuôn mặt ≥ 3 là đạt. Tạo xong chỉ đánh dấu và xếp hạng, không bàn bạc thêm.

**Tạo 20 bản không chọn nổi một bản là do chưa viết tiêu chuẩn, không phải do chưa đủ số lượng.** Đánh giá một prompt viết có tốt hay không phải nhìn vào "trong 5 lần trúng mấy lần", chứ không nhìn vào "lần này có trúng hay không".

## II. Chẩn đoán phân loại: Chốt vào tầng trước, rồi mới leo từng nấc

Trước khi sửa, phải chốt triệu chứng vào đúng một tầng:

| Điều nhìn thấy | Tầng | Kiểm tra gì trước |
|---|---|---|
| Sang cú máy sau bị đổi người, đổi mặt | Danh tính | Có phải chỉ gắn một ảnh tham chiếu danh tính không; mô tả ngoại hình có đang cạnh tranh với ảnh tham chiếu không; đã viết khóa danh tính chưa |
| Cú máy trượt về trung cảnh, chỗ cần nén không nén được, mặt bị méo | Quang học | Một cú máy có khóa cứng một góc nhìn không; đã viết đủ góc nhìn + khoảng cách + kết quả chưa; có viết "góc siêu rộng quay mặt" không |
| Khung hình bẹt, mặt bị bù sáng, không có vùng đen thực sự | Ánh sáng | Đã viết rõ ưu tiên phơi sáng, điểm sáng (highlight) được phép, tỷ lệ sáng tối và hướng sáng chưa |
| Động tác bay lơ lửng, đạo cụ không có trọng lượng, giống game engine | Chuyển động và vật lý | Đã viết điểm tiếp xúc, chuyển trọng lượng, trạng thái đang di chuyển chưa; tổng lượng động tác có vượt quá thời lượng không |
| Máy vừa nhúc nhích là không gian vỡ, vượt trục, dịch chuyển tức thời, đạo cụ nhân đôi thành hai | Không gian và tỷ lệ | Mỗi cảnh có một bản đồ không gian bất biến không; đã viết trục máy, khoảng cách mốc địa hình và số lượng vật thể chưa |
| Mặt đang diễn còn cơ thể nghỉ ngơi, mắt vô hồn, diễn viên quần chúng đồng bộ nhau | Diễn xuất | Có mục tiêu và chiến thuật chưa; phản ứng có sớm hơn cuối câu thoại không; mỗi 1–2 giây có vi sự kiện khả kiến nào không |
| Lời thoại, khẩu hình, âm sắc trôi lệch qua các cú máy | Lời thoại và âm thanh | Khối mô tả âm sắc có nhất quán từng chữ một không; người không nói có viết rõ môi khép tĩnh không |
| Người hoặc vật ở cú máy trước lẫn vào cú máy này, dư ra một người | Ngữ cảnh | Trong nội dung chính có viết "trước đó, như trên, tiếp cú máy trước" không; tham chiếu có chỉ gắn những gì xuất hiện trong cú máy này không |
| Càng cấm càng xuất hiện | Phủ định | Trong phần mô tả có viết "không được X" không; đổi sang trạng thái khẳng định |
| Ánh sáng viền hoặc ánh sáng studio trên bảng tham chiếu lọt vào mọi cú máy | Ranh giới giữa bảng tham chiếu và cú máy | Trên bảng tham chiếu có ánh sáng viền hoặc ánh sáng studio không; bảng tham chiếu chỉ truyền đạt danh tính, cấu trúc và màu gốc |

Sau đó leo theo 5 nấc, **mỗi lần chỉ tăng một nấc**:

1. **Sửa prompt**: mô tả, đơn vị, góc nhìn, các khóa. Chi phí thấp nhất, lần thất bại đầu tiên chỉ được phép động vào nấc này.
2. **Sửa tham chiếu hoặc tài sản**: cùng một chỗ hỏng đến lần thứ hai mới được phép động vào tài sản. Mới hỏng một lần đã làm lại bảng tham chiếu thì sẽ làm lại bảng tốt tới ba lần trong khi vấn đề vẫn nằm ở prompt.
3. **Sửa tham số**: đổi số đoạn, đổi thời lượng, đổi góc nhìn, cú máy hát tạm tắt tạo âm thanh.
4. **Sửa nội dung**: động tác không làm kịp trong thời lượng, động tác phức tạp đặt ở đoạn giữa thì quay lại Storyboard sửa: đổi động tác chuyển tiếp thành trạng thái đã hoàn thành, tách hai động tác lớn trong một cú máy ra riêng.
5. **Chỉ có thể đi vòng**: thiên kiến sẵn có của model, xem mục IV.

Ba kỷ luật: **Chỉ vá đúng đoạn bị lỗi**, không viết lại toàn bộ — làm vậy sẽ vứt bỏ luôn phần đã đúng và phiên bản sau cũng không thể đối chiếu. **Đọc lại tư liệu tham chiếu, không đọc lại prompt phiên bản trước** — nhiều phiên bản liên tiếp đều lệch về cùng một phía sai thường là do mô tả đã tách rời khỏi tư liệu. **Nói rõ được sai ở tầng nào rồi mới sửa**; nếu văn bản tự kiểm tra đã đạt nhưng kết quả vẫn lệch thì ghi nhận là sai lệch tạo sinh, không suy ngược lại để sửa cốt truyện, và cũng không cam kết sửa vài câu là chắc chắn thành công.

## III. Tạo lại với cùng prompt, hay là sửa

| Phân loại | Ví dụ | Cách xử lý |
|---|---|---|
| Tạo lại ra được | Bố cục lệch nhẹ, tỷ lệ sáng tối hơi lệch, vị trí tay cao thấp, tốc độ động tác nhanh chậm, chi tiết ngẫu nhiên của diễn xuất | Tạo lại với cùng prompt |
| Tạo lại không ra được | Trôi danh tính, vượt trục và dịch chuyển tức thời, trôi lơ lửng và xuyên vật thể, sai đặc tính ống kính, bố cục ảnh tham chiếu bị kế thừa cứng, tự mọc chữ hoặc watermark, quần thể đồng bộ động tác | Sửa prompt / Sửa tham chiếu |
| Vùng xám | Bàn tay phức tạp, đối thoại nhiều người, mặt gương mặt nước, đám đông chật chội | Tách cú máy giảm độ khó trước, rồi cấp ngân sách nhỏ |

Bốn kỷ luật:

1. **Một vòng chỉ đổi một biến số**: seed, một câu diễn đạt, một ảnh tham chiếu, đổi model — mỗi lần chỉ động vào một thứ.
2. **2–3 lần đầu tạo lại bằng prompt gốc**, loại trừ yếu tố ngẫu nhiên trước rồi mới bàn đến chuyện sửa prompt.
3. **Cùng một prompt quá ba lần không trúng thì dừng**, sửa prompt, sửa tham chiếu hoặc tách cú máy, sau đó đếm lại từ đầu ba lần. Không được phép tạo đến lần thứ chín trên cùng một prompt.
4. **Trúng là lưu trữ ngay**, ghi rõ nó đã neo giữ được yếu tố nào: khuôn mặt, ánh sáng, hình học hay bố cục.

Được chọn ở độ phân giải thấp không đồng nghĩa với thành phẩm: ghi lại tham số → chạy lại cùng prompt ở mức độ phân giải cao hơn → chấm lại điểm khuôn mặt một lần nữa. Nếu sau khi nâng độ phân giải mà mặt vỡ, da bóng sáp thì chứng tỏ bản này chỉ đứng vững ở độ phân giải thấp.

## IV. Những thứ không sửa được: Thiên kiến sẵn có của model

Sửa liền hai phiên bản vẫn cùng một triệu chứng thì đối chiếu phán quyết trong bảng này trước. Trúng mục nào thì đổi cấu trúc ngay, không thêm mô tả nữa.

| Điều nhìn thấy | Nguyên nhân gốc | Cách xử lý |
|---|---|---|
| Ánh sáng bẹt, mặt bị bù sáng | Thiên kiến bù sáng | Sửa được một phần: viết cứng phơi sáng ngược sáng, cho phép khuôn mặt đi vào vùng tối sâu; vẫn bẹt thì đổi sang bố cục ngược sáng chếch bên hoặc cảnh đêm |
| Càng cấm càng xuất hiện | Phủ định lại bơm khái niệm vào khung hình | Sửa được: đổi sang câu khẳng định, kẹp chặt từ hai phía |
| Trên 15 người bị sụp xuống còn 3–5 người | Đám đông bị xem như các cá thể đếm được | Đi vòng: xem đám đông như tài sản nền + diễn viên phụ tiền cảnh, viết cơ thể ở rìa khung hình chứ không viết số lượng người |
| Viết "góc siêu rộng" hễ quay mặt là bị méo | Model lấy khuôn mẫu rập khuôn rộng nhất | Đi vòng: viết số độ cộng với khoảng cách |
| Vận động máy phức hợp bị trung bình hóa | Hai kiểu vận động máy trong một cú máy | Đi vòng: chỉ giữ lại một trục chính |
| Miệng khớp khoảng không, từ chối hát | Thiếu hụt năng lực | Đi vòng: thu âm trước, tắt tạo âm thanh, khóa khẩu hình, hậu kỳ lồng âm thanh sau |
| Tính từ không có lực ràng buộc | Từ trang trí làm phình không gian lấy mẫu | Sửa được: đổi thành các sự kiện thực tế có thể kiểm tra được |
| Đoạn cuối chỉ còn một hai giây | Cơ chế phân bổ thời lượng | Đi vòng: sắp xếp lại số đoạn, đổi thành chia đều |
| Từ khóa thiết bị quay hầu như vô hiệu | Model video không nhận biết thiết bị | Đi vòng: video viết kết quả thị giác, từ khóa thiết bị chỉ dùng cho ảnh tĩnh |

Mục nào được phán quyết là "Đi vòng", hãy ghi cách đi vòng đó vào tệp trạng thái dự án để phiên bản sau dùng thẳng.

## V. Cắt lỗ: Xem thất bại có đồng dạng hay không

- **Mỗi lần đều hỏng ở cùng một chỗ (đồng dạng)** → chỉ sửa đúng dòng prompt đó, đừng động vào cấu trúc.
- **Mỗi lần hỏng một kiểu khác nhau (khác dạng)** → đơn giản hóa cú máy, không đơn giản hóa câu chữ: tách làm đôi, bỏ một động tác, đổi góc máy.
- Cùng một cú máy đổi tới mười mấy phiên bản vẫn chưa đạt thì đổi cú máy, không đổi câu chữ nữa. Đến bước này chứng tỏ nó đã nằm ngoài giới hạn năng lực của model, tiếp tục đánh vào chỉ là chi phí chìm.
- Đã vượt ngưỡng cắt lỗ thì không gửi lại câu chữ gốc nữa. Chỉ xóa tính từ cũng vô ích — bản thân cú máy không chứa nổi thì xóa chữ không cứu được.

> Ví dụ: Húc cửa mãi không mở được, diễn viên loay hoay ở cửa rồi đứng đơ ra. Cách giải quyết là viết "đã ở trong trạng thái đang phá cửa" vào đầu đoạn này, còn quá trình tiến lại gần thì tách thành một cú máy khác.

## VI. Khi thất bại, quy về một từ khóa trước

Khi làm lại, hãy hỏi trước: lần thất bại này có quy về được **một từ khóa** không? Nếu có, hãy ghi vào sổ theo dõi từ kích hoạt của dự án, dọn theo nhóm từ chứ không dọn theo từng từ đơn lẻ:

| Từ kích hoạt (nhóm từ) | Model thực tế đã làm gì | Đổi thành gì |
|---|---|---|
| mềm mại, dịu nhẹ, khẽ khàng (nhóm từ gốc: 柔、柔和、轻轻地) | Ánh sáng dịu, soft focus (lấy nét mềm), bóng đổ mềm | Thấp, nhẹ, nhỏ, yếu ớt |

Nếu chỉ ghi lại hiện tượng kiểu "mắt trông rất giả", lần sau sẽ không thể tra cứu và vẫn mắc lại y nguyên; nếu chỉ ghi từ đơn lẻ mà không ghi nhóm từ, thì từ "dịu nhẹ" (轻柔) sẽ bị lọt lưới.

## VII. Đóng khung phán đoán thành quy tắc

Kho quy tắc là sổ ghi vết sẹo, không phải tuyên ngôn thẩm mỹ: chỉ những phán đoán kiểu "từng làm hỏng một cú máy vì không viết nó" mới đáng được cố định hóa. Trước khi viết, trả lời ba câu hỏi:

1. Có lặp lại qua các cú máy khác không? Nếu chỉ xảy ra ngẫu nhiên thì chỉ ghi nhật ký.
2. Có gắn được vào khối hoặc vị trí cụ thể nào không? Không trả lời được "sửa ở đâu" thì không viết.
3. Chỉ đúng trong bộ phim này thôi sao? Nếu đúng thì ghi vào tệp trạng thái dự án hoặc node quy tắc trên canvas; chỉ khi đúng xuyên suốt nhiều phim mới đề xuất cải tiến phương pháp luận của skill này.

Mọi mục đều theo cấu trúc ba phần: **Triệu chứng → Cách sửa → Đặt vào khối nào**. Gặp lỗi mới thì nối thêm mục mới, mục cũ không sắp xếp lại và không xóa bỏ. Viết quy tắc không đồng nghĩa với việc quy tắc được tuân thủ: định kỳ lấy vài prompt đã đạt để đối chiếu kiểm tra lại, quy tắc nào chưa được thực thi thì bổ sung ngay, không coi "đã viết vào tài liệu" là "đã có hiệu lực".
