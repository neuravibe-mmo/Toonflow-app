# Nguyên văn và sự kiện chương

Giai đoạn này sắp xếp tiểu thuyết hoặc câu chuyện do người dùng cung cấp thành bảng sự kiện có thể truy xuất nguồn gốc, làm căn cứ cho khung sườn câu chuyện.

## Đầu vào

- Cấu hình dự án đã xác nhận, cùng phạm vi chuyển thể và các giới hạn như mức độ bám sát nguyên tác, nội dung được phép điều chỉnh, v.v.
- Nguyên văn các chương, văn bản câu chuyện hoặc kịch bản sẵn có do người dùng cung cấp; giữ nguyên nguồn gốc thực tế và số thứ tự ban đầu.
- Chỉ mục nguyên văn, bảng sự kiện và bản ghi xác nhận đã có trên Canvas kịch bản; các xác nhận đã có tiếp tục được giữ nguyên áp dụng.

## Bắt buộc đọc trước khi thực thi

- Bắt buộc phải đọc mục "Thứ tự áp dụng" và "Phán đoán sự kiện và ba loại mật độ" trong [Phương pháp biên kịch](knowledge/scriptCraft.md) trước khi trích xuất nguyên văn; không được dùng đề xuất chuyển thể để thay thế sự thật trong nguyên văn.
- Khi thể loại đã được xác nhận, bắt buộc phải đọc mục "Sử dụng và đưa lên Canvas" cùng thể loại tương ứng trong [Thể loại tự sự](knowledge/narrativeGenres.md) để nhận diện các yếu tố đời thường, khoảng lặng, mối quan hệ, manh mối hoặc hành động cần giữ lại; khi chưa xác định thể loại thì chỉ trích xuất sự thật và ghi lại ứng viên, không tự ý định hình tông giọng.

## Phương pháp thực thi

1. Đọc không gian làm việc và Canvas kịch bản theo [Thao tác Canvas](canvasOperations.md), định vị các thành quả đã có.
2. Đối chiếu nguyên văn và phạm vi chương thực tế có thể đọc được; khi thiếu chương hoặc tệp đính kèm không đọc được, hãy nêu rõ lỗ hổng và bổ sung đầy đủ đầu vào cần thiết cho giai đoạn này trước.
3. Khi dung lượng nguyên văn lớn thì xử lý theo từng chương, giữ nguyên đường dẫn nguồn và chỉ mục chương; không được chỉ dựa vào tóm tắt giới thiệu mà tuyên bố đã đọc toàn bộ nguyên văn.
4. Đầu vào tiểu thuyết được xếp theo đúng thứ tự chương gốc, mỗi chương tương ứng chính xác một dòng sự kiện tổng hợp; trích xuất sự kiện có tác động lớn nhất đến nhân vật chính và tuyến chính, các sự kiện khác chỉ giữ lại nhân quả, quan hệ nhân vật hoặc chi tiết phục bút cần thiết. Các chi tiết của nhiều sự kiện viết riêng vào phần giải thích bổ sung của chương đó, không tăng số dòng của bảng tổng hợp, cũng không gộp các chương khác nhau.
5. Sự kiện cốt lõi viết rõ "ai thực hiện hành động gì, gây ra kết quả gì", khoảng 30–60 chữ; không thuật lại cả đoạn hội thoại.
6. Thống nhất tên gọi chính của cùng một nhân vật và ghi lại tên gọi khác (bí danh); không coi tên gọi khác là nhân vật mới.
7. Đánh dấu quan hệ tuyến chính, mật độ thông tin, cảm xúc và thời lượng dự kiến có thể chuyển thể. Giữ nguyên mức tham khảo ước tính cũ: mật độ cao kèm cảm xúc cao khoảng 45–60 giây, trung bình khoảng 35–45 giây, mật độ thấp khoảng 25–35 giây; mỗi dòng ghi giá trị ước tính cụ thể kèm chữ "giây", cảm xúc dùng thẻ chữ nối với nhau bằng dấu "+". Giá trị này là ước tính chuyển thể cho nội dung chương, không đồng nghĩa một chương là một tập, cũng không phải thời lượng yêu cầu video ở bước sau.
8. Khi người dùng chỉ cung cấp ý tưởng câu chuyện gốc tự sáng tác, có thể sắp xếp theo đoạn văn hoặc đơn vị tình tiết đã xác nhận; nội dung sáng tác thêm mới phải được đánh dấu rõ là đề xuất, không được ngụy trang thành sự thật trong nguyên văn.

## Ghi vào Canvas kịch bản

Vị trí mặc định là `画布/剧本.json` trong không gian làm việc; đường dẫn thực tế và thao tác node tuân thủ [Thao tác Canvas](canvasOperations.md).

- Lưu nguồn, phạm vi bao phủ, tiêu đề chương và tình trạng thiếu hụt tại node "Chỉ mục nguyên văn".
- Lưu bảng sự kiện tại node "Bảng sự kiện chương"; khi nội dung dài thì chia nhóm theo chương thực tế, vẫn đặt trong cùng một Canvas kịch bản.
- Dòng tổng hợp giữ nguyên bảy trường sau; các chi tiết về mục tiêu/trở ngại, thông tin mới và người biết thông tin, đạo cụ quan trọng, thay đổi mối quan hệ và phục bút được đính kèm riêng trong phần giải thích bổ sung của chương, giữ nguyên nguồn gốc thực tế. Phần giải thích bổ sung và bản tổng hợp chương tương ứng được lưu trong cùng một node; khi đọc sự kiện chương ở các bước sau phải đọc cùng lúc cả hai, không chỉ đọc bảng bảy trường. Các mật độ hoặc cách thể hiện thể loại cần tăng cường thì viết riêng vào node văn bản "Ứng viên chuyển thể", không sửa đổi bảng sự thật.
- Khi nguyên văn đã có tệp đọc được thì ưu tiên đăng ký nguồn và cách thức định vị, tránh chất đống lặp lại toàn văn.
- Cập nhật node tương ứng đã có; không được vì quay lại giai đoạn này mà tạo trùng lặp Canvas kịch bản hoặc toàn bộ bảng sự kiện.

Bảng tổng hợp sự kiện tiểu thuyết cố định bảy trường, mỗi chương một dòng; có thể thêm tiêu đề bảng để dễ đọc trên Canvas. Với ý tưởng gốc chưa có chương gốc, sắp xếp theo đơn vị tình tiết đã xác nhận với mỗi đơn vị một dòng, đồng thời nêu rõ không phải chương nguyên tác:

| Chương/Đoạn nguồn | Nhân vật liên quan | Sự kiện cốt lõi | Quan hệ tuyến chính và lý do | Mật độ thông tin | Thời lượng dự kiến (giây) | Cảm xúc |
|---|---|---|---|---|---|---|
| Số thứ tự và tiêu đề thực tế | Tên gọi chuẩn hóa | Hành động và kết quả | Mạnh/Trung bình/Yếu (lý do ngắn gọn) | Cao/Trung bình/Thấp | Ước tính cụ thể như 50 giây | Các thẻ chữ như Xung đột+Bước ngoặt |

## Cổng chất lượng và xác nhận

- Mỗi dòng đều có thể định vị đến nguồn đã đọc; không tồn tại chương hư cấu hoặc nội dung vượt quá phạm vi đã xác nhận.
- Phạm vi đã xác nhận không bị bỏ sót; số dòng tổng hợp tiểu thuyết bằng đúng số chương đã xử lý, số thứ tự tương ứng từng mục một, không được tách ba chương thành nhiều dòng sự kiện rồi tuyên bố vẫn là định dạng tổng hợp bản cũ. Các chương không đọc được hoặc chưa xử lý phải đánh dấu rõ là chưa hoàn thành, không bịa đặt sự kiện để bù cho đủ số dòng.
- Sự kiện trung thành với nguyên văn; cách gọi nhân vật nhất quán; mức độ mạnh yếu của tuyến chính có căn cứ; trích xuất hội thoại phải chốt được vào kết quả.
- Đối chiếu kiểm tra lại theo phương pháp đã đọc: liệu có nhầm lẫn "sự việc xảy ra" thành tình tiết có biến chuyển nhân quả hay không, liệu có vì một dòng có tuyến chính yếu mà bỏ sót các yếu tố đời thường giàu cảm xúc, manh mối hoặc thông tin bối cảnh quan trọng của thể loại đó hay không.
- Đọc lại node sau khi ghi, kiểm tra đối chiếu bảng sự kiện và chỉ mục nguồn thực sự tồn tại và có nội dung đầy đủ.
- Trình bày cho người dùng phạm vi bao phủ, tóm tắt sự kiện và các lỗ hổng cần quyết định, chờ xác nhận rõ ràng.
- Khi người dùng yêu cầu chỉnh sửa, chỉ sửa các chương liên quan và kiểm tra lại; không chạy lại các chương khác đã được xác nhận.

Sau khi xác nhận thì chuyển sang [Khung sườn câu chuyện](storySkeleton.md); không được coi việc hoàn thành trích xuất sự kiện là khung sườn câu chuyện đã được phê duyệt.

## Căn cứ phiên bản cũ

`eventExtraction` trong `src/routes/novel/event/generateEvents.ts`, `src/utils/cleanNovel.ts`, `src/lib/initDB.ts`.
