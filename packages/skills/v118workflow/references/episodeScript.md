# Kịch bản từng tập

Giai đoạn này viết kịch bản có thể đưa vào sản xuất cho từng tập; kịch bản chính thức của tất cả các tập được lưu thống nhất tại canvas tổng kịch bản.

## Đầu vào

- Cấu hình dự án, khung xương câu chuyện, đề cương phân tập và chiến lược chuyển thể đã được xác nhận.
- Nguyên tác và sự kiện tương ứng với tập hiện tại, cùng với kịch bản đã xác nhận và trạng thái nhân vật ở cuối tập trước.
- Số hiệu tập cần xử lý rõ ràng lần này; kịch bản hiện có của tập này, ý kiến chỉnh sửa của người dùng và hồ sơ xác nhận.

## Tài liệu bắt buộc đọc trước khi thực hiện

- Bắt buộc phải đọc các mục "Cảm xúc, hành động và lời thoại của một tập", "Mẫu thành quả có thể điền trực tiếp", "Phương pháp kiểm duyệt và phân cấp vấn đề" trong [Phương pháp biên kịch](knowledge/scriptCraft.md), đồng thời đọc lại các quyết định về chênh lệch thông tin/cú lật đã áp dụng cho tập này.
- Bắt buộc phải đọc quy tắc chung và thể loại chính/phụ sử dụng cho tập này trong [Thể loại tự sự](knowledge/narrativeGenres.md). Chuyển hóa nhịp điệu, diễn xuất, cách nhả thông tin, âm thanh và các điều cấm kỵ của thể loại đó thành cảnh quay thực tế, không được chỉ viết chung chung "áp dụng phong cách thể loại nào đó".

## Phương pháp thực hiện

1. Đọc lại đầu vào và tiến độ hiện tại theo [Thao tác canvas](canvasOperations.md), định vị tập chỉ định vẫn cần viết hoặc chỉnh sửa.
2. Mỗi lần tập trung vào một tập, trích xuất nguồn gốc, chức năng kịch tính, hạt nhân bối cảnh, quyết định lược bỏ và điểm kết thúc của tập đó; tập cuối thu gọn theo cái kết đã xác nhận, không cố tình tạo tình tiết câu khách cho tập tiếp theo.
3. Tiếp nối thời gian, địa điểm, mối quan hệ nhân vật, ngoại hình và trạng thái đạo cụ then chốt của tập trước; không tạo lại toàn bộ các kịch bản đã hoàn thành.
4. Tổ chức các cảnh cụ thể, để hành động, đối thoại và sự thay đổi bối cảnh thúc đẩy cốt truyện; miêu tả tâm lý phải chuyển thành hành vi có thể diễn xuất hoặc OS/VO cần thiết.
5. Ghi rõ số hiệu cảnh, địa điểm, thời gian/nội-ngoại cảnh, nhân vật trong cảnh, hành động và biểu cảm, lời thoại, âm thanh cần thiết và chuyển cảnh.
6. Ước tính thời lượng theo cấu hình; mức khoảng 150 chữ/phút chỉ dùng làm tham khảo cho đối thoại, hành động và khoảng lặng phải tính riêng, không được coi việc quy đổi số chữ là thời lượng đo thực tế.
7. Kiểm tra thông tin mới, sự biến đổi xung đột và kỳ vọng ở đoạn kết của tập này; phần thiết kế kỹ thuật góc máy để dành cho giai đoạn đạo diễn và Storyboard tiếp theo.
8. Khi chỉnh sửa tập này chỉ cập nhật nội dung được chỉ định, đồng thời rà soát lại sự kết nối với tập trước và đề cương tập sau.
9. Cảnh hành động cần làm rõ mục tiêu/trở ngại/lựa chọn/kết quả; cảnh đời thường, chuyển tiếp và khoảng lặng cần ghi nhận tác dụng thực tế về mối quan hệ, thời gian, thông tin hoặc cảm xúc, không gượng ép tạo ra trở ngại và lựa chọn. Chọn kênh biểu đạt cảm xúc và viết ra hành động diễn được, kiểm tra lời nói bề mặt so với ý định thực sự của lời thoại, ai biết điều gì, khi nào nhả thông tin, giữ lại những khoảng im lặng và sinh hoạt đời thường mang chức năng của thể loại.

## Ghi vào canvas kịch bản

Vị trí mặc định là `画布/剧本.json` trong không gian làm việc; mỗi tập là một node kịch bản chính thức rõ ràng và có thể định vị được.

- Tiêu đề node đề xuất là "Kịch bản Tập 001｜Tên tập", tiêu đề nội dung chính giữ lại tên tác phẩm, số hiệu tập và tên tập.
- Khi cùng một tập đã có node thì sửa tại chỗ; không được coi "Bản chỉnh sửa", "Bản chốt" là một tập mới để tạo trùng lặp.
- Node kịch bản đã xác nhận đóng vai trò là nguồn sản xuất của tập đó; sau này `画布/分集/第001集.json` sẽ ghi lại định vị nguồn thực tế của nó.
- Giai đoạn này không chuyển kịch bản chính thức sang canvas từng tập, cũng không tạo kho tài sản mới cho mỗi tập.
- Lưu nhịp điệu thể loại của tập này, biến chuyển cảm xúc/thông tin qua từng cảnh, việc giải đáp chi tiết cài cắm, thay đổi khoảng cách mối quan hệ/quyền lực, âm thanh then chốt và căn cứ ước tính thời lượng vào node văn bản "Quyết định sáng tác Tập 001" trên cùng canvas; tham chiếu các quyết định sẵn có, không chèn phần phân tích và tham số model vào nội dung chính kịch bản.
- Kịch bản chính thức hiện thực hóa các quyết định nêu trên thành hành động, đối thoại, khoảng im lặng, âm thanh cần thiết và chuyển cảnh; phương án đạo diễn từng tập sau đó sẽ đọc quyết định sáng tác rồi mới thiết kế góc máy, không được chỉ dựa vào nhãn thể loại để tự viết lại cốt truyện.

Nội dung chính kịch bản tối thiểu phải bao gồm:

```text
Tên tác phẩm EP001: Tên tập
Thời lượng mục tiêu / Khung hình / Phong cách
Tóm tắt cốt truyện: Xung đột chính, bước ngoặt then chốt và biến chuyển cảm xúc của tập này
1-1 Tên bối cảnh Ngày/Nội
Nhân vật: Các nhân vật thực tế xuất hiện trong cảnh này
△Môi trường cụ thể, hành động, biểu cảm và đạo cụ cần thiết
Tên nhân vật: Lời thoại
OS/VO: Độc thoại nội tâm hoặc lời bình ngoài khung hình cần thiết
Chuyển cảnh sang cảnh tiếp theo; Điểm kết thúc tập này
```

## Cổng chất lượng & Xác nhận

- Tập hiện tại nhất quán với đề cương và chiến lược đã xác nhận; không tự ý thêm, bỏ sót hoặc viết lại các tập khác.
- Số hiệu cảnh, nhân vật, thời gian và địa điểm rõ ràng; hành động có thể diễn xuất; lời thoại giữ đúng giọng điệu nhân vật; không có bước nhảy cốt truyện thiếu căn cứ.
- Thời lượng dự kiến phù hợp với mục tiêu; trạng thái nhân vật, đạo cụ và sự kết nối với tập trước/sau liên tục; các chuyển cảnh và âm thanh cần thiết không bị bỏ sót.
- Đối chiếu nội dung chính bằng các điểm kiểm tra cụ thể của thể loại đã đọc: ví dụ hài kịch có phần dẫn dắt/miếng hài/phản ứng hay không, manh mối trinh thám có thể truy vết ngược hay không, tình cảm ấm áp có hiện thực hóa sự quan tâm bằng hành động hay không; không được chỉ kiểm tra định dạng chung chung.
- Sau khi ghi xong phải đọc lại toàn bộ nội dung chính, kiểm tra nội dung không bị cắt xén, gán đúng node rồi mới trình bày tóm tắt và các vấn đề của tập này.
- Sau khi hoàn thành thành quả mỗi tập, chờ người dùng xác nhận rõ ràng rồi mới chuyển sang tập tiếp theo hoặc giai đoạn hạ nguồn; nếu đã có ủy quyền theo lô rõ ràng thì thực hiện theo phạm vi đó.
- Không coi thông báo hoàn thành, sự im lặng của người dùng hoặc việc tự kiểm tra nội bộ đạt yêu cầu là đã xác nhận.

Kịch bản đã xác nhận có thể chuyển sang [Danh sách tài sản cơ bản](baseAssets.md); các tập còn lại tiếp tục quy trình này theo phạm vi đã được ủy quyền.

## Căn cứ phiên bản cũ

`data/skills/script_execution_script.md`, `data/skills/script_agent_decision.md`, `src/agents/scriptAgent/index.ts`.
