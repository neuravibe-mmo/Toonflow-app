# Cấu trúc Prompt Seedance

Định dạng Prompt video Seedance: thứ tự khối, nhãn, liên kết tham chiếu, đánh dấu cảnh quay, câu khóa, dung lượng, ghép nhiều đoạn. Chỉ quản lý định dạng, không can thiệp vào việc quyết định hình ảnh của từng cảnh quay.

## I. Quy ước viết

| Phần | Quy tắc |
|---|---|
| Ngôn ngữ nội dung chính | Tiếng Trung |
| Nhãn khối | Tiếng Trung đặt trong dấu 【】：`【场景背景】` (Bối cảnh cảnh quay); thống nhất toàn bài. Khi dự án đã có mẫu tiếng Anh có thể dùng tiếp nhãn tiếng Anh, nhưng một clip chỉ dùng một loại |
| Phong cách hình ảnh | Không viết. Phong cách hình ảnh được đưa vào qua ảnh tham chiếu (ảnh tài sản đã được xuất cố định theo đúng phong cách); chỉ khi clip này hoàn toàn không có ảnh tham chiếu mới thêm một khối `【Phong cách hình ảnh】` ở đầu tiên, nội dung chính là nguyên văn đoạn mô tả phong cách trong `AGENTS.md`, không tính vào 13 khối bên dưới |
| Lời thoại, lời bài hát, chữ trên màn hình | Giữ nguyên ngôn ngữ và nguyên văn gốc, không dịch |
| Con số, thời gian, tỷ lệ | Viết nguyên dạng: `47°`, `0:00–0:03`, `2.39:1` |
| Tham số tạo | Độ phân giải, model được thiết lập trên nền tảng, không đưa vào nội dung chính |

## II. Thứ tự khối (13 khối)

13 khối được viết theo thứ tự, khối nào không dùng đến thì xóa toàn bộ khối đó, không để lại tiêu đề trống. Đằng sau thứ tự là bốn tầng: trước tiên xác lập danh tính (ai, ở đâu, quay thế nào), tiếp theo viết quang học và cơ thể (nhìn thế nào, chuyển động thế nào, sáng thế nào), sau đó viết mô phỏng (vật lý và âm thanh), cuối cùng là cưỡng chế (khóa và ràng buộc).

| # | Khối | Viết gì | Khi nào có thể lược bỏ |
|---|---|---|---|
| 1 | Bối cảnh cảnh quay | Hai câu: chuyện gì xảy ra + clip này cần bàn giao điều gì | Không bỏ |
| 2 | Tham chiếu kích hoạt | Tổng hợp tham chiếu + vai trò từng ảnh/tài nguyên (xem phần IV) | Bỏ khi không có tham chiếu |
| 3 | Chế độ quay | Bao nhiêu cảnh quay, cắt ở giây nào, tổng thời lượng; khung hình xem bên dưới | Không bỏ |
| 4 | Địa lý không gian | Chín hạng mục bản đồ: vị trí máy, hướng quay, tiền/trung/hậu cảnh, mốc cảnh quan, vị trí nhân vật, đường di chuyển, hướng sáng | Có thể viết gọn khi là một không gian khép kín duy nhất và không có di chuyển vị trí |
| 5 | Trạng thái mở đầu | Mỗi cảnh quay một đoạn: vị trí của từng người, hướng quay (mặt, thân hướng về phía nào của khung hình; các vật có hướng như xe, cửa hướng về phía nào), trên tay có gì, trọng tâm; câu khóa vị trí "Tất cả chủ thể đã vào vị trí, sau đó không còn ai bước vào khung hình" | Không bỏ |
| 6 | Ống kính quang học | Góc nhìn từng cảnh + khoảng cách máy quay + kết quả nhìn thấy được + khóa ống kính | Bỏ khi không có yêu cầu về ngôn ngữ ống kính |
| 7 | Phong cách | Giá trị riêng của clip này: tỷ lệ màu, chất cảm của cảnh này; không lặp lại phong cách hình ảnh tổng thể, những gì ảnh tham chiếu đã mang vào thì không viết | Bỏ khi ảnh tham chiếu đã bao phủ |
| 8 | Chuyển động máy | Chuyển động máy từng cảnh (mỗi cảnh một trục chính), hoặc "Máy quay cố định" | Không bỏ |
| 9 | Dòng thời gian hành động | Mỗi cảnh một đoạn liền: đầu đoạn khóa vị trí máy, trong đoạn gồm 2–5 vi sự kiện kèm số giây, điểm cắt xuống dòng riêng | Không bỏ |
| 10 | Ánh sáng | Tám hạng mục: nguồn sáng chính, hướng, máy quay ở phía nào của ánh sáng, vùng sáng tối của chủ thể, độ sáng hậu cảnh, ưu tiên phơi sáng, vùng highlight cho phép, tỷ lệ sáng tối | Không bỏ |
| 11 | Vật lý | Câu hành vi theo từng chất liệu: viết tách bạch ướt và khô, điểm tiếp xúc, trọng lượng, hệ quả để lại cho cảnh tiếp theo | Có thể bỏ đối với cảnh tĩnh vật không có người |
| 12 | Âm thanh | Tiếng ồn nền + sự kiện âm thanh kèm số giây + xa gần + kết thúc | Không bỏ (không có lời thoại vẫn phải viết âm thanh hiện trường) |
| 13 | Positive Lock (Khóa tích cực) | Phòng ngừa lỗi cho clip này, 10–20 câu ngắn, phân tách bằng `·` | Không bỏ | Phần VI, VII của tài liệu này |

**Có viết tỷ lệ khung hình hay không**: Chỉ viết vào chế độ quay khi đảm bảo dòng này luôn khớp với tham số xuất của nền tảng (biến thành hằng số dự án, sửa cùng lúc với cài đặt nền tảng); nếu không đảm bảo thì xóa đi, viết sai còn tệ hơn không viết.

## III. Khối điều kiện

Chèn theo nhu cầu của cảnh quay, không có thì không viết:

| Khối điều kiện | Khi nào thêm | Chèn ở đâu |
|---|---|---|
| Ai là ai | Hai nhân vật trông giống nhau, dễ bị hoán đổi | Trước Trạng thái mở đầu |
| Nhiệm vụ diễn xuất | Trong khung hình có người thật: mục tiêu / trở ngại / chiến thuật / ẩn ý | Sau Trạng thái mở đầu |
| Lời thoại | Có người nói: ai nói, khung thời gian, nguyên văn, khối âm sắc, ai im lặng | Sau Dòng thời gian hành động (hoặc gộp điểm rơi lời thoại vào Dòng thời gian hành động) |
| Chi tiết khuôn mặt | Mắt, chớp mắt, vi biểu cảm trong cảnh đặc tả (CU/ECU) | Sau Dòng thời gian hành động |
| Bố cục | Bố cục có yêu cầu cứng (đối xứng, che chắn tiền cảnh, khoảng trống) | Sau Ống kính quang học |
| Chất liệu | Clip này có chất liệu hoặc chất phim cần nhấn mạnh | Trước Vật lý |
| Tính liên tục | Kế thừa trang phục, vết thương, trạng thái đạo cụ từ clip trước | Trước Positive Lock |
| Khóa một cú máy liên tục (One-take) | Một cảnh quay đơn không cắt | Sau Chuyển động máy |
| Phủ định (Negative) | Chỉ dùng khi cùng một triệu chứng lặp lại từ ba cảnh quay trở lên | Cuối cùng của toàn bài |

## IV. Liên kết tham chiếu

- Mỗi tham chiếu viết `{{ref N}}`; ảnh, video, âm thanh **dùng chung một bộ đánh số**, đánh số liên tiếp theo thứ tự liên kết, mỗi số chỉ dùng một lần. Mỗi clip tự đánh số lại từ `{{ref 1}}`, không dùng tiếp số thứ tự của bảng tài sản toàn phim.
- Dòng tổng hợp: `Đoạn này có tổng cộng {N} tham chiếu: {{ref 1}} {là gì}, {{ref 2}} {là gì}.`
- Câu phạm vi (ngay sau dòng tổng hợp, chỉ viết một lần): `Tham chiếu ảnh và video chỉ kiểm soát danh tính, hình khối và ngoại hình, không kiểm soát bố cục, cắt khung, độ cao và góc đặt máy quay.`
- Vai trò từng tấm, một đến ba câu, viết rõ nó sở hữu gì và không sở hữu gì:
  - Ảnh: `{{ref N}}——Tham chiếu {Tên tài sản}: chỉ cung cấp {khuôn mặt / kiến trúc và chất liệu / cấu trúc vật thể}; {vị trí máy quay và hành động} do prompt quy định.`
  - Video: `{{ref N}}——Tham chiếu {Tên tài sản}: chỉ cung cấp {nhịp điệu hành động / chuyển động máy}; phần còn lại do prompt quy định.`
  - Âm thanh: `{{ref N}}——{Loại âm thanh}: chỉ cung cấp {âm sắc / nhịp điệu}; hành động hình ảnh đối vị theo nó, không làm ngược lại.`
- Tham chiếu video, âm thanh cần ghi rõ cách dùng: `Sao chép` (lấy nguyên bản) hoặc `Tham khảo` (chỉ lấy đặc trưng).
- Thứ tự ưu tiên: Danh tính > Không gian và hành động > Quang học và ánh sáng > Phong cách. Tham chiếu địa điểm không ghi đè vị trí máy quay của cảnh này, tham chiếu phong cách không ghi đè danh tính và ánh sáng.

## V. Đánh dấu cảnh quay, điểm cắt và khóa ống kính

| Thành phần | Cách viết |
|---|---|
| Số thứ tự cảnh quay | `Cảnh 1 —`, `Cảnh 2 —` |
| Thời lượng và điểm cắt | Số giây tuyệt đối: `HARD CUT tại 0.0 giây / 3.5 giây / 6.5 giây` |
| Loại cắt cảnh | Chỉ dùng sáu loại: Cắt cứng (HARD CUT), Cắt xung lực (Impact Cut), Cắt khớp (MATCH CUT), Cắt chèn (Insert Cut), Cắt phản đả (Shot-Reverse-Shot Cut), Cắt vẩy máy (Whip Cut) |
| Tuyên bố kết thúc | `Tổng thời lượng khoảng {S} giây. Số cảnh quay {N}. Số lần cắt {M}.` |
| Cách viết đại lượng | Vị trí dùng phần trăm khung hình (`x36% / y64%`) hoặc quy tắc một phần ba; khoảng cách dùng mét; nhiệt độ màu dùng K |

**Khóa ống kính**: Đầu mỗi cảnh quay viết `Khóa ống kính: góc nhìn chéo khoảng X°`, cuối cảnh viết `Kiểm tra ống kính: duy trì X°, không trôi`, hai chữ X cùng một giá trị. Đổi góc nhìn chỉ xảy ra ở điểm HARD CUT. **Trong một cảnh không DOLLY IN, không DOLLY OUT, không ZOOM**: muốn khung hình rộng hơn, chỉ cho máy quay lùi ra sau, giữ nguyên một tiêu cự; những đoạn đẩy/kéo muốn có trong thiết kế cảnh quay, ở đây đổi thành "HARD CUT + dịch chuyển vị trí máy trước/sau", hoặc tách thành hai lần tạo.

Chọn một khóa theo tiêu cự, dán nguyên văn từng chữ:

| Khóa | Câu mẫu |
|---|---|
| Khóa tiêu cự dài (Telephoto) | Toàn bộ đoạn này khóa ống kính tiêu cự dài, không đổi ống kính, không trôi tiêu cự. Muốn khung hình rộng hơn, chỉ lùi máy quay ra sau, giữ nguyên tiêu cự đó; hậu cảnh ở mọi khung hình đều duy trì độ nén và độ xóa phông. |
| Khóa góc rộng (Wide-angle) | Toàn bộ đoạn này khóa ống kính góc rộng, không có bất kỳ phần nào biến thành chân dung tiêu cự dài. Môi trường xung quanh chủ thể luôn nhìn thấy được, máy quay luôn bám sát, duy trì độ mở rộng không gian và chiều sâu của góc rộng. |
| Khóa tiêu chuẩn (Standard) | Phối cảnh mắt người tự nhiên, chân thực trung tính, không bị méo góc rộng cũng không bị nén tiêu cự dài. |
| Khóa đa cảnh | Toàn bộ clip dùng cùng một ống kính, góc nhìn chéo khoảng X°; tiêu cự không đổi trong từng đoạn và giữa các đoạn. |

## VI. Khóa danh tính và khóa địa điểm

Khóa danh tính gồm bốn cấp, mỗi clip chỉ chọn một cấp, không viết chồng lên nhau:

| Cấp | Dùng ở | Câu mẫu |
|---|---|---|
| 1 | Một cảnh một tham chiếu | Hoàn toàn khớp với tham chiếu. |
| 2 | Xuyên suốt nhiều cảnh, toàn clip cùng một cỡ cảnh | Hoàn toàn khớp với tham chiếu——khuôn mặt này thuộc về tham chiếu. |
| 3 | Xuyên suốt nhiều cảnh và có đổi cỡ cảnh (qua lại giữa cận và đặc tả) | Hoàn toàn khớp với tham chiếu——khuôn mặt này thuộc về tham chiếu, ở mọi cỡ cảnh đều thuộc về nó. |
| 4 | Vị trí máy quay cũng phải khóa cứng (cắt phản đả, one-take), hoặc bố cục ảnh tham chiếu đang lấn át khung hình | Hoàn toàn khớp với tham chiếu——tham chiếu chỉ sở hữu khuôn mặt này, không sở hữu vị trí máy quay; vị trí máy quay viết riêng, không kế thừa từ tham chiếu. |

Trong vòng một hai câu sau tham chiếu địa điểm bắt buộc phải nối thêm một câu: `Không kế thừa góc máy quay——ảnh bối cảnh chỉ cung cấp "nơi này", không cung cấp máy quay.` Nếu không viết, mỗi cảnh quay sẽ giống như cắt ra từ cùng một tấm ảnh địa điểm, nhân vật mãi mãi quay về cùng một hướng.

Cũng có thể không dùng câu khóa, chỉ dựa vào câu vai trò từng ảnh ở phần IV để khóa cùng một chức năng; chọn một trong hai cách, thống nhất toàn clip.

## VII. Vị trí của Positive Lock và Phủ định (Negative)

- Positive Lock đặt ở cuối cùng trong 13 khối, gồm 10–20 câu ngắn, mỗi câu là một sự thật có thể kiểm chứng: ai ở phía nào, nguồn sáng ở đâu, có mấy vật thể, trong khung hình có mấy người.
- Viết thành trạng thái khẳng định: "Máy quay luôn ở phía nam đường nối hai người", không viết "Không vượt trục".
- Mặc định không mở khối Phủ định (Negative); chỉ mở khi cùng một triệu chứng lặp lại từ ba cảnh quay trở lên, đặt ở cuối cùng của toàn bài, các cụm từ ngăn cách bằng `·`, chỉ liệt kê những vấn đề thực sự đã xảy ra trong clip này.
- Bảng điều cấm, phân tích, nhật ký lỗi dùng để tự kiểm tra không dán vào nội dung chính.

## VIII. Dung lượng (có tính thời điểm)

Bảng dưới đây là giá trị khởi điểm tại thời điểm viết, dựa theo nó để tính số đoạn; nếu người dùng hoặc giao diện nền tảng đưa ra con số khác, tính theo con số mới.

| Hạng mục | Giá trị khởi điểm |
|---|---|
| Thời lượng tạo một lần | Seedance 2.0 khoảng 4–15 giây chẵn; Seedance 2.5 khoảng 4–30 giây chẵn |
| Giới hạn tham chiếu | Căn cứ theo hiển thị trên giao diện nền tảng; video và âm thanh tham chiếu mỗi đoạn còn có giới hạn thời lượng riêng |
| Số lượng tham chiếu và chế độ | 1 ảnh đi theo Image-to-Video, 2 ảnh đi theo First-Last Frame (khung hình đầu-cuối), từ 3 ảnh trở lên đi theo Reference-to-Video; một số nền tảng có thể coi 1–2 ảnh là tham chiếu thay vì khung hình đầu-cuối |
| Độ phân giải | 480p / 720p / 1080p, bắt đầu từ mức thấp nhất theo tùy chọn dự án |
| Giới hạn số ký tự Prompt | Căn cứ theo hiển thị trên giao diện nền tảng; nếu vượt quá thì cắt giảm theo khối: xóa chi tiết vật lý và các khối điều kiện tùy chọn trước, không xóa Trạng thái mở đầu, Dòng thời gian hành động, Ánh sáng và Positive Lock |
| Tỷ lệ khung hình | 16:9, 9:16, 1:1, 4:3, 3:4, 21:9, Tự thích ứng |
| Âm thanh | Tạo cùng lượt khi model hỗ trợ |

## IX. Ghép nhiều đoạn

Khi thành phẩm vượt quá giới hạn một lần tạo thì cắt theo đoạn: Số đoạn = ⌈Tổng thời lượng ÷ Giới hạn một lần⌉.

- **Mặc định mỗi đoạn tự viết riêng** hướng sáng, hình học và trạng thái mở đầu, dựa vào prompt để căn chỉnh khớp nhau, không dựa vào nối tiếp (relay).
- Điểm ghép chọn tại điểm dừng hành động hoặc điểm cắt cảnh, không chọn ở giữa chuyển động.
- **Nối tiếp khung hình cuối (Last-frame relay) là có điều kiện, không phải mặc định**: chỉ khi tách đoạn xong thực sự không khớp được, đồng thời điểm nối là cảnh cận (MS/CU), mới lấy khung hình cuối của đoạn trước làm khung hình đầu của đoạn sau; điểm nối cảnh rộng (WS) nối tiếp mang lại lợi ích rất nhỏ, đổi sang viết lại hướng sáng và hình học. Trước khi dùng phải hỏi ý kiến người dùng.
- Khi lấy thẳng bảng tài sản (asset sheet) hoặc một tấm ảnh nào đó làm khung hình đầu, Image-to-Video thường xuất theo tỷ lệ ảnh gốc, không đảm bảo 9:16 hay 16:9. Muốn cố định tỷ lệ khung hình, hãy bù canvas theo tỷ lệ mục tiêu trước rồi mới tạo, hoặc đổi sang dùng chế độ First-Last Frame và ghi rõ tỷ lệ khung hình.

## X. Không đưa vào nội dung chính

| Nội dung | Đặt ở đâu |
|---|---|
| Phân tích, mục tiêu, thuyết minh nền tảng, nhật ký lỗi, ý kiến chỉnh sửa | Bản nháp làm việc |
| Độ phân giải, model | Cài đặt nền tảng |
| Số cảnh, số tập, tiêu đề kịch bản | Tài liệu làm việc |
| Danh sách tự kiểm tra | Không dán vào bản hoàn chỉnh |

## XI. Khi dự án đã có thứ tự khối tự định nghĩa

Nếu trong dự án đã có sẵn một bộ tên khối và số lượng khối riêng (ví dụ mẫu do người dùng hoặc nhóm đúc kết), hãy viết theo thứ tự khối của dự án: **ghi đè toàn bộ 13 khối, không trộn lẫn, không ánh xạ qua lại**; có thể xóa bớt khối, nhưng không đổi thứ tự. Đầu bản thảo ghi chú "Dự án này viết theo thứ tự khối tự định nghĩa". 13 khối chung chỉ dùng để kiểm tra sót.

## XII. Ví dụ khung sườn

Một clip phim ngắn dọc, 2 cảnh quay, 10 giây. Ví dụ chỉ minh họa định dạng, không phải mẫu cố định; phần trong ngoặc vuông là nội dung cần thay thế theo dự án.

```text
【Bối cảnh cảnh quay】Đêm khuya dưới chân tòa nhà chung cư, Lão Trần đưa phong bì cho Tiểu Chu. Clip này cần bàn giao: Tiểu Chu phát hiện tiền trong phong bì không đủ.

【Tham chiếu kích hoạt】Đoạn này có tổng cộng 3 tham chiếu: {{ref 1}} Lão Trần, {{ref 2}} Tiểu Chu, {{ref 3}} dưới chân tòa nhà chung cư. Tham chiếu ảnh và video chỉ kiểm soát danh tính, hình khối và ngoại hình, không kiểm soát bố cục, cắt khung, độ cao và góc đặt máy quay.
{{ref 1}}——Tham chiếu Lão Trần: chỉ cung cấp khuôn mặt, kiểu tóc, vóc dáng và trang phục; vị trí máy quay và hành động do prompt quy định.
{{ref 2}}——Tham chiếu Tiểu Chu: chỉ cung cấp khuôn mặt, kiểu tóc, vóc dáng và trang phục; vị trí máy quay và hành động do prompt quy định.
{{ref 3}}——Tham chiếu dưới chân tòa nhà chung cư: chỉ cung cấp kiến trúc, mặt đất và vị trí đèn đường; Không kế thừa góc máy quay——ảnh bối cảnh chỉ cung cấp "nơi này", không cung cấp máy quay.

【Chế độ quay】2 cảnh quay. Bắt đầu tại 0.0 giây, HARD CUT tại 5.0 giây, tổng thời lượng 10 giây.

【Địa lý không gian】Phương vị lấy theo khung hình. Cửa tòa nhà ở phía bên phải khung hình, cạnh cửa có một cây đèn đường. Lão Trần quay lưng về phía cửa tòa nhà đứng dưới đèn đường; Tiểu Chu đứng đối diện ngay trước mặt ông, cách nhau 1 mét. Máy quay ở phía nam đường nối hai người, luôn giữ ở phía này. Đèn đường ở phía trên bên phải sau lưng Lão Trần, bóng đổ về phía trước bên trái khung hình.

【Trạng thái mở đầu】Cảnh 1: Lão Trần ở một phần ba bên phải khung hình, thân hướng về phía Tiểu Chu, tay phải kẹp phong bì giơ trước ngực; Tiểu Chu ở một phần ba bên trái khung hình, hai tay đút trong túi áo khoác, mắt nhìn vào phong bì. Cảnh 2: Tiểu Chu ở chính giữa hơi lệch trái khung hình, hai tay cầm chiếc phong bì đã bóc, cúi đầu nhìn vào miệng phong bì. Tất cả chủ thể đã vào vị trí, sau đó không còn ai bước vào khung hình.

【Ống kính quang học】Cảnh 1: Khóa ống kính: góc nhìn chéo khoảng 47°, máy quay cách hai người 4 mét, cả hai người vào khung hình toàn thân, phối cảnh mắt người tự nhiên. Kiểm tra ống kính: duy trì 47°, không trôi. Cảnh 2: Khóa ống kính: góc nhìn chéo khoảng 29°, máy quay cách Tiểu Chu 5 mét, từ ngực trở lên, đèn đường hậu cảnh được xóa phông. Kiểm tra ống kính: duy trì 29°, không trôi.

【Phong cách】Tỷ lệ màu của clip này: 60% cam ấm đèn natri, 30% xanh lam thẫm của đêm tối, 10% trắng của phong bì.

【Chuyển động máy】Cảnh 1: Máy quay đứng yên tại chỗ, khung hình có một chút rung lắc nhẹ của quay cầm tay. Cảnh 2: Máy quay cố định.

【Dòng thời gian hành động】
Cảnh 1 — (0.0–5.0 giây) Khóa vị trí máy và bố cục. 0.5 giây Lão Trần đưa phong bì về phía trước; 1.5 giây Tiểu Chu rút tay phải ra đón lấy, đầu ngón tay kẹp một góc phong bì; 2.8 giây Tiểu Chu dùng ngón cái tách miệng phong bì nhìn vào trong; 3.6 giây Lão Trần rút tay lại vào túi, ánh mắt dời về phía cửa tòa nhà; 4.5 giây Tay Tiểu Chu khựng lại.
5.0 giây HARD CUT, cắt đúng vào khung hình tay Tiểu Chu vừa khựng lại, chưa kịp ngẩng đầu lên.
Cảnh 2 — (5.0–10.0 giây) Khóa vị trí máy và bố cục. 5.5 giây Ngón cái của Tiểu Chu gảy đếm qua mép xấp tiền giấy; 6.0 giây Tiểu Chu ngước mắt nhìn về phía Lão Trần ở ngoài khung hình bên phải; 7.5 giây Cô gập phong bì lại, các ngón tay miết lên nếp gấp; 9.0 giây Ánh mắt cô rơi trở lại vào phong bì.

【Lời thoại】Tiểu Chu (6.2–7.2 giây, chính giữa hơi lệch trái khung hình): "Chỉ thế này thôi sao?" Lão Trần ở ngoài khung hình, môi khép kín, giữ im lặng.

【Ánh sáng】Nguồn sáng chính: một cây đèn đường natri ở phía trên bên phải sau lưng Lão Trần, khoảng 2000K. Hướng: chiếu xiên từ phía trên bên phải phía sau khung hình, bóng đổ về phía trước bên trái. Máy quay ở phía tối. Vùng sáng tối chủ thể: bên phải khuôn mặt hai người đón sáng, bên trái chìm vào bóng tối. Hậu cảnh: mặt tường tòa nhà chung cư được dìm tối đến mức chỉ còn đường viền. Ưu tiên phơi sáng: phơi sáng theo vùng sáng dưới đèn đường, cho phép bên tối của khuôn mặt chìm vào bóng sâu. Tỷ lệ sáng tối khoảng 4:1. Vùng highlight cho phép: mép phong bì, một điểm sáng trong mắt Tiểu Chu, viền kim loại trên tay lái xe máy điện.

【Vật lý】Giấy phong bì hơi mềm, góc bị kẹp hơi uốn cong nhẹ, sau khi buông tay từ từ đàn hồi lại. Áo khoác là vải bông dày khô ráo, khi giơ tay lên các nếp nhăn ở cổ tay áo dồn lại ở khuỷu tay. Mép tiền giấy khi bị ngón cái gảy khẽ lật lên rồi rơi xuống lại.

【Âm thanh】Tiếng ồn nền: tần số thấp tiếng xe cộ trên con đường lớn phía xa, tiếng dòng điện đèn đường kêu khẽ. 1.2 giây Tiếng giấy phong bì cọ xát; 2.9 giây Tiếng sột soạt nhẹ khi miệng phong bì bị tách ra; 6.2 giây Lời thoại; 8.5 giây Một tiếng còi xe từ xa vọng lại. Xa gần: xe cộ từ xa, vải áo ở trung cảnh, hơi thở sát gần. Ngoại trừ lời thoại đã viết sẵn, tất cả đều là âm thanh đồng bộ hiện trường, nhạc nền thêm vào ở khâu hậu kỳ.

【Positive Lock (Khóa tích cực)】Lão Trần luôn ở phía bên phải khung hình, Tiểu Chu luôn ở phía bên trái · Máy quay luôn ở phía nam đường nối hai người · Đèn đường luôn ở phía trên bên phải sau lưng Lão Trần · Chỉ có duy nhất một chiếc phong bì · Trong khung hình chỉ có hai người · Khi Tiểu Chu nói môi Lão Trần khép kín · Hai cảnh quay cùng một đêm và cùng một hướng sáng.

Tổng thời lượng khoảng 10 giây. Số cảnh quay 2. Số lần cắt 1.
```

## XIII. Tự kiểm tra trước khi bàn giao

Trước khi bàn giao từng prompt phải đối chiếu từng mục một. Trình bày kết quả trong câu trả lời, mỗi mục một dòng, mỗi mục ghi rõ căn cứ (ví dụ "Đánh số tham chiếu: clip này đánh số liên tiếp 1–3, dòng tổng hợp khớp với nội dung chính"), mục nào chưa chắc chắn thì ghi "Chưa kiểm tra", không viết chung chung "Đạt hết", không gộp thành một đoạn văn; không dán vào nội dung chính của prompt. "Mở đầu | Nhịp đầu tiên" mỗi cảnh quay một dòng, ví dụ:

```
Cảnh 1 | Mở đầu: anh ta ngồi vắt chân lên xe, mặt quay sang trái khung hình, điện thoại áp bên tai phải | Nhịp đầu tiên 0.6 giây: hạ điện thoại từ bên tai xuống
Cảnh 2 | Mở đầu: điện thoại đã úp trên đùi trái | Nhịp đầu tiên 4.5 giây: anh ta ngẩng đầu nhìn sang phải khung hình (điện thoại không cử động nữa)
```

- [ ] Toàn văn prompt đã được lưu lại: node văn bản thẻ cảnh quay trên canvas, hoặc tệp bản nháp làm việc trong thư mục dự án; không chỉ nằm trong hội thoại
- [ ] Một tệp viết nhiều clip thì mỗi clip đều là toàn văn có thể lấy ra dùng độc lập: không viết "giống clip trước", "vai trò như trên", "cùng chỗ với clip trước"
- [ ] Không có khối 【Phong cách hình ảnh】, nội dung chính cũng không lặp lại phong cách hình ảnh (ảnh tham chiếu đã mang theo phong cách); chỉ thêm khối 【Phong cách hình ảnh】 khi clip này hoàn toàn không có ảnh tham chiếu, và phải giống từng chữ với mục `## 画风` trong `AGENTS.md` (lượt này phải đọc lại `AGENTS.md` rồi mới đối chiếu)
- [ ] Nội dung chính không có câu chủ ngữ dạng phủ định; khối Phủ định (Negative) chỉ mở khi cùng một triệu chứng lặp lại từ ba cảnh quay trở lên
- [ ] Viết từng dòng đối chiếu "Mở đầu | Nhịp đầu tiên" cho mỗi cảnh quay: mở đầu là trạng thái trước khi hành động bắt đầu, nhịp đầu tiên là biến đổi đầu tiên xuất phát từ trạng thái này; hành động đã làm xong ở phần mở đầu (điện thoại đã úp trên đùi) thì không làm lại một lần nữa trong dòng thời gian
- [ ] Lời thoại khớp từng chữ với kịch bản, số lời thoại mà clip này cần bao phủ không thừa không thiếu; không thêm lời thoại không có trong kịch bản
- [ ] Khung thời gian của mỗi câu lời thoại đủ để đọc: số chữ ÷ số giây khung thời gian không vượt quá 5 (35 chữ ít nhất 7 giây); tính từng câu ra và ghi vào phần tự kiểm tra, nếu vượt quá thì tách câu, tách cảnh hoặc kéo dài thời lượng
- [ ] Vị trí khung hình (trái, phải, chính giữa) và hướng quay (mặt, thân, đầu xe hướng về phía nào) được viết trong Positive Lock, dòng lời thoại và dòng thời gian hành động nhất quán với nhau; trạng thái có chữ "luôn" trong khóa thì không thay đổi trong dòng thời gian; sau câu "sau đó không còn ai bước vào khung hình" không có người hay xe bước vào khung hình; hành động trong dòng thời gian (đứng dậy, rút điện thoại) đều có nguồn gốc từ trạng thái mở đầu hoặc nhịp trước đó
- [ ] Chỉ diễn các hành động thuộc phạm vi bảng phân cảnh của clip này: việc clip trước đã làm xong không làm lại, hành động của clip sau không làm trước
- [ ] Kiểm tra lại một lượt theo phía đặt máy quay: người quay lưng về phía máy quay không nhìn thấy mặt, không viết ánh sáng và biểu cảm trên mặt; người và động vật có mặt ở clip trước thì ở clip này hoặc ở trong khung hình, hoặc viết rõ đã đi đâu; cùng một vật thể không thể vừa "không chạm vào" lại vừa bị đè lên, đẩy đi; một bàn tay tại cùng một thời điểm chỉ cầm một thứ
- [ ] 【Trạng thái mở đầu】mỗi cảnh quay một đoạn, số đoạn bằng với số cảnh quay trong dòng thời gian hành động
- [ ] Một cảnh quay chỉ có một người mở miệng nói; hai người đối thoại thì tách cảnh, hoặc ghi rõ thứ tự trước sau của điểm rơi lời thoại, người không nói viết rõ môi khép kín
- [ ] Số thứ tự tham chiếu trong clip này đánh liên tiếp từ 1, không nhảy số, số thứ tự trong dòng tổng hợp, câu vai trò và nội dung chính nhất quán với nhau; tham chiếu chưa xuất ảnh thì ghi trong dòng tổng hợp là "{{ref N}} chờ bổ sung: {Tên tài sản}", không coi như đã liên kết
- [ ] Tổng số giây các cảnh quay cộng lại bằng thời lượng clip này; thời lượng clip này là số giây chẵn và nằm trong phạm vi một lần tạo của model đã chọn
