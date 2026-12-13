# Phim ngắn khung hình dọc

Phim truyền hình dài tập khung hình dọc mỗi tập 60–90 giây, kéo dài hàng chục tập, dựa vào việc tập nào cũng có điểm móc (hook) để khiến khán giả muốn xem tập tiếp theo. Tiêu chuẩn đánh giá chỉ có một: cuối mỗi tập đều để lại một câu hỏi do chính nhân vật tự gây ra và bắt buộc phải trả lời.

## I. Phạm vi áp dụng / Không áp dụng

- Áp dụng: phim ngắn người thật hoặc AI mô phỏng người thật khung hình dọc, mỗi tập 60–90 giây, theo chuỗi dài tập (40–80 tập); trong tay đang có tiểu thuyết, kịch bản hoặc một "thiết lập điểm sảng khoái", cần tách thành phim dài tập nối tiếp nhau từng tập.
- Không áp dụng: phim dài tập khung hình ngang mỗi tập trên 5 phút → `landscapeDrama.md`; phong cách vẽ phi hiện thực như anime/2D, hoạt hình Trung Quốc, anime Nhật → `aiComicDrama.md` (xét theo phong cách vẽ, không xét có phải AI tạo hay không); khung hình tĩnh cộng chuyển động dịch chuyển → `motionComic.md`; chỉ có một video duy nhất, mục đích là để người xem biết đến hoặc mua hàng → `promotionalVideos/`, `ecommerceAds/`.
- **Tiêu chuẩn đánh giá trong một câu: hai tập liền kề có đổi chỗ cho nhau được không?** Nếu đổi được, thứ bạn đang viết là phim tình huống độc lập theo tập, hãy chuyển sang `episodicSitcom.md`; nếu không đổi được, mới làm theo kiểu hook nối tiếp của tệp này.

## II. Câu hỏi bắt buộc trước khi khởi công

Hỏi mỗi lần một câu, trả lời xong mới hỏi câu tiếp theo, những thông tin đã biết thì bỏ qua.

1. Một tập dài bao lâu, tổng cộng bao nhiêu tập? —— Quyết định số đoạn clip và khối lượng sản xuất.
2. Nhân vật chính hiện đang ở trong tình thế nào, sợ mất thứ gì nhất? —— Quyết định hook mở màn có đứng vững được hay không.
3. Đối thủ dùng thứ gì để chèn ép nhân vật chính, cuối tập 1 muốn khiến người xem sảng khoái hay treo lơ lửng hồi hộp? —— Quyết định hướng đi xung đột của tập đầu tiên.
4. Phần lồng tiếng xuất ra bằng cách nào: âm thanh gốc của model, hay TTS bên ngoài hoặc người thật thu âm? —— Quyết định cách viết các cú máy khẩu hình.

Hỏi hai lần mà vẫn trả lời "sao cũng được", thì chốt theo giá trị bảo thủ: 90 giây, 60 tập, âm thanh gốc, kèm ghi chú có thể lật lại chỉnh sửa; nếu không hỏi ra được tình thế nhân vật chính và hướng xung đột, hãy đưa hai phương án cụ thể để người dùng chọn.

## III. Quy cách

| Hạng mục | Giá trị khởi điểm | Ghi chú |
|---|---|---|
| Thời lượng mỗi tập | 60–90 giây | 90 giây là mức thường dùng |
| Số tập | 40–80 tập | 3 tập đầu quyết định tỷ lệ giữ chân; làm xong 3 tập đầu trước rồi mới quyết định triển khai toàn bộ |
| Số phân cảnh mỗi tập | ≤ 3 phân cảnh, xuất hiện ≤ 3 người | Khán giả không cần phải nhớ đến người thứ tư |
| Số đoạn clip | Thời lượng mỗi tập ÷ giới hạn tối đa một lần tạo của model đã chọn, làm tròn lên | Công thức xem phương pháp luận [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục II; định số đoạn clip trước rồi mới viết kịch bản |

## IV. Cấu trúc

Tập đơn 90 giây:

| Phân đoạn | Thời lượng | Tỷ trọng | Phân đoạn này phải hoàn thành điều gì |
|---|---|---|---|
| Mở màn | 0–3 giây | 0–3.3% | Một câu thoại hoặc một hành động đẩy thẳng nhân vật vào xung đột; không giải thích bối cảnh, không chèn thẻ chữ giới thiệu |
| Chuỗi 3 hook liên tiếp | 3–12 giây | 3.3–13.3% | Ba lần tăng tiến thông tin: thân phận lật một lần, động cơ lật một lần, quan hệ lật một lần |
| Leo thang | 12–45 giây | 13.3–50% | Đối thủ tăng thêm sức ép; nhân vật chính lần đầu dùng sai cách, phải trả một cái giá nhìn thấy được |
| Đỉnh điểm | 45–75 giây | 50–83.3% | Bị dồn đến bước đường cùng, đưa ra một lựa chọn sẽ làm thay đổi cục diện |
| Cắt dứt điểm | 75–90 giây | 83.3–100% | Cắt ngay tại điểm va chạm xung kích, không cắt ở điểm dư âm lắng đọng; để lại một câu hỏi bắt buộc phải trả lời |

Bản 60 giây giữ nguyên tỷ trọng tương ứng: 0–2 / 2–8 / 8–30 / 30–50 / 50–60 giây, nhiệm vụ của các phân đoạn không đổi.

Tầng toàn bộ chuỗi tập: 30 giây đầu của tập 1 phải giao rõ tình thế, quy tắc, cái giá phải trả; cứ mỗi 5–10 tập có một lần chốt kết quả giữa chặng (thắng một ván hoặc mất đi một thứ); tập cuối cùng trả lời câu hỏi chính, không mở thêm bí ẩn mới. Luân phiên các kiểu hook cuối tập: đảo ngược thân phận, bước đường cùng, thân phận ẩn giấu, đếm ngược thời gian, vạch trần bí mật.

Ba ràng buộc cứng: mỗi tập xuất hiện ≤ 3 người; cứ mỗi 15 giây có ít nhất một lần thay đổi thông tin (thân phận, động cơ, quan hệ, quân bài tẩy); câu hỏi cuối tập do chính nhân vật tự gây ra, không dựa vào cuộc gọi đến, ngất xỉu hay sự trùng hợp ngẫu nhiên.

## V. Danh sách tài sản

| Loại | Số lượng | Bắt buộc làm bảng thiết kế | Giải thích |
|---|---|---|---|
| Nhân vật chính | 1 | Có | Bản vẽ 4 góc nhìn + đặc tả không biểu cảm + đặc tả mỉm cười |
| Đối thủ | 1 | Có | Đặt cạnh nhân vật chính để kiểm tra xem đường nét, khối lượng cơ thể và độ sáng tối có tách biệt được không |
| Nhân vật phụ thường trực | ≤ 2 | Không, có ảnh cũ thì tái sử dụng | Nhân vật chỉ xuất hiện trong lời thoại thì không làm |
| Bối cảnh chính | 3–5 | Có (bản gốc master) | Nhà, công ty hoặc cửa hàng, đường phố, bệnh viện hoặc nhà hàng; khác khung giờ thì ghi lại trạng thái, không làm lại mới |
| Đạo cụ then chốt | 2–3 | Tùy cốt truyện | Bằng chứng, tín vật, điện thoại; chỉ khi dựa vào nó để truyền thông tin hoặc kích hoạt sự kiện mới làm |
| Biến thể trang phục và vết thương | Theo tập | Không | Sửa từ trạng thái trước đó, trạng thái mới đặt tên độc lập |

Toàn bộ hình ảnh đều do tạo sinh hoàn thành; khi xuất hiện các hình ảnh mang tính sự thật (giấy tờ tùy thân, thông báo, chỉ số xét nghiệm) thì làm theo kiểu dáng thực tế, không bịa đặt thông tin có thể bị hiểu nhầm là thật.

## VI. Gọi dùng phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Mục này áp dụng như thế nào |
|---|---|---|
| S1 | [Câu chuyện và biên kịch](../../methods/storyDevelopment.md) mục I, II hoặc III (có ý tưởng đọc mục II, có tiểu thuyết đọc mục III), IV, V, VI, VIII, XI, XII; [Quy tắc cấu trúc/Kịch bản](../../methods/formatRules/script.md) | Chia tập theo đơn vị thay đổi và điểm chốt trả phí, một tập chỉ giải quyết một việc; cuối tập làm theo phần truy vấn ở mục VI và luân phiên 6 kiểu hook; mỗi tập ≤ 3 phân cảnh |
| S2–S3 | [Thiết kế tài sản](../../methods/assetDesign.md) mục I đến VI | Thực thi nghiêm ngặt ba điều kiện lập tài sản, người mới xuất hiện trong một tập đơn không đưa vào tài sản; ba bảng của nhân vật chính, đối thủ, bối cảnh chính phải vượt qua bài kiểm tra mười lần trước |
| S4 | [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục II, IV, VII, VIII; [Thiết kế cú máy](../../methods/shotDesign.md) mục II, VI; [Diễn xuất và hành động](../../methods/actingAndMovement.md); [Âm thanh](../../methods/sound.md) mục V | Một đoạn clip chứa 3–5 cú máy, mỗi cú máy 4–8 giây; một câu thoại một cú máy để tiện sửa khẩu hình; mặc định dùng trung cận cảnh và đặc tả, chủ thể nằm trong phạm vi 60% chiều rộng chính giữa khung hình |
| S5 | [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục IX; [Tạo và chỉnh sửa lại](../../methods/generationAndRevision.md) | Chạy thông suốt toàn bộ quy trình tập 1 trước rồi mới làm hàng loạt; cú máy cuối tập tách riêng thành một đoạn clip để tiện chạy lại |
| S6 | [Âm thanh](../../methods/sound.md) mục IX; [Kịch bản và lời dẫn](../../methods/scriptsAndNarration.md) mục VI | Lồng tiếng đi trước khẩu hình; điểm va chạm xung kích phải cấp hiệu ứng âm thanh; phụ đề tránh phần đáy và rìa bên phải khung hình |

Mục này không dùng đến: chuỗi bằng chứng và ma trận phiên bản trong Kịch bản và lời dẫn.

## VII. Quy trình sản xuất

| Giai đoạn | Mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt thời lượng mỗi tập, số tập; tính số đoạn clip theo mục III | Bảng quy cách một trang |
| S1 | Viết bảng chia tập trước, rồi mới viết kịch bản 3 tập đầu; không cắt tập theo số chương truyện | Bảng chia tập + kịch bản 3 tập đầu |
| S2 | Chỉ liệt kê những thứ sẽ tái sử dụng; người mới xuất hiện ở một tập đơn không đưa vào kho tài nguyên, nhân vật xuất hiện xuyên suốt từ hai đoạn clip trở lên làm một ảnh tham chiếu riêng cho tập đó | Bảng tài sản (kèm trạng thái và xuất xứ) |
| S3 | Làm trước ba bảng của nhân vật chính, đối thủ, bối cảnh chính; kiểm tra đạt mới khởi công | Tài sản đã được thông qua |
| S4 | Một tập cắt theo số đoạn clip, cú máy cuối tập tách riêng một đoạn clip | Prompt cho từng tập |
| S5 | Tập 1 chạy thông toàn bộ quy trình rồi mới làm hàng loạt; qua các đoạn clip thì viết lại hướng ánh sáng, trang phục, vết thương theo phương pháp luận | Các đoạn clip đã được thông qua |
| S6 | Lồng tiếng, hiệu ứng âm thanh, phụ đề | Bản trộn âm hoàn chỉnh |
| S7 | Nghiệm thu từng tập theo mục VIII | Thành phẩm |

## VIII. Danh sách nghiệm thu

- [ ] Tập đơn 60–90 giây; số đoạn clip khớp với công thức ở mục III
- [ ] 3 giây đầu có xung đột hoặc một câu thoại mạnh, không có cảnh phong cảnh, không có thẻ chữ giới thiệu
- [ ] Cứ mỗi 15 giây có ít nhất một lần thay đổi thông tin
- [ ] Mỗi tập ≤ 3 phân cảnh, xuất hiện ≤ 3 người
- [ ] Cuối tập cắt ngay tại điểm va chạm xung kích, câu hỏi do chính nhân vật tự gây ra
- [ ] Mỗi câu thoại ≤ 38 chữ, phần lồng tiếng có khoảng lấy hơi
- [ ] Mỗi đoạn clip 3–5 cú máy, mỗi cú máy 4–8 giây, điểm cắt ghi theo số giây tuyệt đối
- [ ] Phụ đề không che mặt, không đè lên cạnh dưới và rìa bên phải
- [ ] Liên tục xuyên suốt giữa các tập: trang phục, vết thương, trạng thái đạo cụ, hướng ánh sáng phải kiểm tra đối chiếu ít nhất ba hạng mục

## IX. Các lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| 3 giây đầu là cảnh trống thành phố | Mở màn theo tư duy phim quảng bá | Đổi thành hành động nhân vật đang thực hiện, câu thoại đầu tiên chính là xung đột |
| Nhồi lượng thông tin của 3 phút vào trong 90 giây | Viết một tập thành một cảnh kịch hoàn chỉnh | Cắt gọn xuống còn một việc: một mục tiêu, một lực cản, một lần đảo ngược |
| Đảo ngược tình thế dựa vào trùng hợp hoặc cuộc gọi đến | Không gài quân bài tẩy từ trước | Bổ sung quân bài tẩy của đối thủ và cách giải quyết của nhân vật chính (Câu chuyện và biên kịch mục III) |
| Hook của tập nào trông cũng giống nhau | Chỉ dùng một kiểu hook duy nhất | Luân phiên năm kiểu hook |
| Trong khung hình dọc toàn là đại viễn cảnh | Dùng lại cỡ cảnh của khung hình ngang | Đổi sang trung cận cảnh, dùng quan hệ tiền cảnh – hậu cảnh thay cho thông tin dàn ngang |
| Cuối tập "khép lại êm đẹp thỏa mãn" | Cắt bị muộn | Cắt đứt ngay tại điểm va chạm xung kích, thà bớt đi 5 giây |
| Nhân vật vượt quá 3 người khiến không nhớ nổi | Dàn nhân vật phụ chưa phân cấp | Gộp các nhân vật có cùng chức năng, hoặc hạ một người xuống thành "chỉ được nhắc tên" |
| Câu thoại mở màn mất 3 giây vẫn nói không hết | Lời thoại quá dài | Ép lời thoại mở màn xuống trong vòng 12 chữ, hành động đi trước lời thoại |
| Khoảng tập 8 trở đi tụt người xem hàng loạt | Cứ tăng áp lực mãi mà không chốt kết quả | Cứ mỗi 5–10 tập để nhân vật chính thắng một ván hoặc mất đi một thứ gì đó |
| Nhân vật chính bị bắt nạt suốt mà không phản kích | Chỉ viết sự chèn ép mà không viết cách giải quyết | Mỗi tập cho nhân vật chính một cách xử lý trong giới hạn tài nguyên ít ỏi, kể cả lần này thất bại |

## X. Ví dụ

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu, nội dung dự án viết theo thực tế.

- Yêu cầu: "Muốn làm một bộ phim báo thù kịch tính, nữ chính bị đuổi khỏi nhà, sau này quay lại vả mặt."
- Chốt thông số: 90 giây, 60 tập; giới hạn tối đa một lần tạo của model đã chọn tính theo 15 giây → một tập 6 đoạn clip, cú máy cuối tập tách riêng một đoạn clip.
- Một câu tóm tắt: Câu hỏi cuối tập 1 là "Chữ ký trên bản di chúc đó là do ai ký?"

| Thời gian | Phân đoạn | Hình ảnh và âm thanh |
|---|---|---|
| 0–3 giây | Mở màn | Cửa linh đường, mẹ kế đá văng vali của nữ chính ra khỏi ngưỡng cửa: "Cái nhà này không có chỗ cho mày." |
| 3–12 giây | Chuỗi 3 hook liên tiếp | Lật thân phận: cô giơ thẻ nhân viên văn phòng luật ra, cô chính là luật sư đại diện cho vụ án di sản này; Lật động cơ: cô không đến để làm loạn, mà đến để điều tra nguyên nhân cái chết của cha mình; Lật quan hệ: người đứng bên cạnh mẹ kế chính là vị hôn phu cũ của cô |
| 12–45 giây | Leo thang | Mẹ kế công khai đọc di chúc trước mặt mọi người, toàn bộ tài sản thuộc về con riêng của chồng; cô chất vấn nét chữ ký ngay tại chỗ (lần đầu dùng sai cách), bị đám đông đẩy ra khỏi linh đường, cổ tay bị khung cửa cứa rách |
| 45–75 giây | Đỉnh điểm | Cô quay lại linh đường, trước di ảnh của cha lấy ra một chiếc bút ghi âm cũ — công khai ra ngoài, hay giữ lại uy hiếp riêng mẹ kế? Cô bấm nút phát |
| 75–90 giây | Cắt dứt điểm | Trong đoạn ghi âm cha nói "Di chúc ta vẫn chưa ký", cắt ngay ở khoảnh khắc sắc mặt mẹ kế biến đổi |

Phần mở đầu của prompt cho đoạn clip số 1 (Seedance, trích đoạn):

```text
【Bối cảnh cảnh quay】Chiều tối trước cửa linh đường, mẹ kế đá văng vali của nữ chính ra khỏi ngưỡng cửa. Đoạn clip này phải bàn giao được: cô bị đuổi ra khỏi nhà, nhưng lại giơ thẻ nhân viên văn phòng luật ra.
【Chế độ quay】3 cú máy. Bắt đầu ở 0.0 giây, cắt cứng tại 4.0 giây và 9.5 giây, tổng thời lượng 15 giây.
【Trạng thái mở màn】Cú máy 1: Nữ chính đứng ngoài ngưỡng cửa, ở phần một phần ba bên phải khung hình, tay trái nắm cần kéo vali; mẹ kế đứng trong ngưỡng cửa, ở phần một phần ba bên trái khung hình, chân phải đã áp sát mặt bên của chiếc vali. Toàn bộ chủ thể đã vào vị trí sẵn sàng, sau đó không còn ai đi vào khung hình nữa.
【Trục thời gian hành động】Cú máy 1 — (0.0–4.0 giây) Khóa chặt vị trí đặt máy và bố cục. 0.5 giây Chân phải mẹ kế đạp mạnh một cái, vali trượt ra khỏi ngưỡng cửa; 0.8 giây Mẹ kế: "Cái nhà này không có chỗ cho mày."; 2.6 giây Vali va vào bắp chân nữ chính rồi dừng lại, cô cúi đầu liếc nhìn một cái, không hề lùi bước. Cắt cứng tại 4.0 giây, cắt ngay ở khung hình cô ngước mắt lên.
```

Chỗ dễ viết sai nhất: phần mở đầu lại viết thành toàn cảnh linh đường hoặc cảnh tang lễ dẫn dắt. Ngay giây đầu tiên phải là động tác đá văng vali.
