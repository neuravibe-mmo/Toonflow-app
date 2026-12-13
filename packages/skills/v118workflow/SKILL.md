---
name: v118workflow
description: Kết hợp phương pháp biên kịch của Toonflow v1.1.8, 12 thể loại kỹ pháp tự sự, 11 phong cách mỹ thuật cùng kiến thức về asset, Storyboard, hình ảnh và Prompt video để sản xuất và xác nhận tiểu thuyết hoặc kịch bản theo từng giai đoạn. Quản lý thống nhất Canvas kịch bản, Canvas asset và Canvas sản xuất từng tập; dùng cho việc tái hiện quy trình bản cũ, sản xuất theo tập hoặc làm tiếp phần dang dở, không khởi chạy sản xuất khi chỉ đang thảo luận hoặc chỉnh sửa chính Skill này.
metadata:
  version: "1.1.0"
  displayName: Quy trình sản xuất theo tập v1.1.8
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Quy trình sản xuất theo tập v1.1.8

Chuyển đổi "quy trình biên kịch + quy trình sản xuất + bàn làm việc video" của phiên bản cũ sang thao tác trên Canvas của Toonflow hiện tại. Thứ tự thực hiện mỗi bước là: **Đọc đầu vào đã xác nhận → Hoàn thành giai đoạn hiện tại → Lưu vào Canvas chỉ định → Đọc lại và kiểm tra → Hiển thị kết quả → Chờ người dùng xác nhận**. Tóm tắt trong hội thoại không thể thay thế kết quả trên Canvas, việc khởi chạy tác vụ không đồng nghĩa với việc media đã tạo thành công.

Skill này đồng thời bao gồm các quy trình con và kiến thức chuyên môn cần thiết để hoàn thành chúng. Trước tiên đọc reference của giai đoạn hiện tại, sau đó đọc phương pháp chung và thể loại/phong cách đã chọn trong `references/knowledge/` theo đúng yêu cầu trong đó; không được chỉ điền vài dòng tóm tắt theo bảng quy trình rồi tuyên bố hoàn thành, cũng không áp dụng toàn bộ mọi thể loại và phong cách vẽ cùng một lúc. Căn cứ của phiên bản cũ và các lựa chọn điều chỉnh khi chuyển đổi xem tại [Ánh xạ nguồn](references/sourceMap.md); không gọi cơ sở dữ liệu bản cũ, không ghi XML hay gọi interface riêng cho sub-Agent, và không tự động áp dụng luồng định tuyến model của Workflow khác.

Việc nghiệm thu giai đoạn thực hiện đối chiếu nội dung, số lượng, ánh xạ nguồn và trạng thái theo [Đối chiếu giao ước đầu ra](references/sourceMap.md#đối-chiếu-giao-ước-đầu-ra-theo-giai-đoạn). Quy trình này giữ lại các sản phẩm cốt lõi cùng hai lộ trình sản xuất của phiên bản cũ, còn lưu trữ trên Canvas, xác nhận từng bước và nghiệm thu kết quả tạo sinh là các yêu cầu khi chuyển đổi; không được coi việc tên giai đoạn giống nhau hoặc tệp đã được tạo là đầu ra nhất quán, và cũng không cam kết hai lần tạo sinh AI sẽ giống nhau từng chữ hay từng khung hình.

## Định vị tiến độ và Canvas trước tiên

1. Xác nhận dự án hiện tại, mục tiêu lần này của người dùng, đầu vào sẵn có và kết quả đã xác nhận. Khi đã có kịch bản chốt hoàn chỉnh, trước tiên lưu nguyên văn vào node chính thức trên Canvas kịch bản tổng theo các bước khởi tạo, rồi mới bước vào sản xuất asset cơ bản hoặc tập mục tiêu, không suy ngược ra tiểu thuyết hư cấu, bảng sự kiện hay khung xương; nếu làm tiếp phần dang dở thì tiếp tục từ giai đoạn đầu tiên chưa được xác nhận.
2. Đọc [Khởi tạo dự án và lưu trữ vào thư mục](references/projectSetup.md) và [Thực thi Canvas](references/canvasOperations.md) trước để kiểm tra công cụ, vị trí tệp và các node hiện tại. Tiếp tục dùng các cấu hình đã xác nhận, chỉ bổ sung các mục còn thiếu có ảnh hưởng đến bước hiện tại.
3. Tất cả Canvas đều nằm trong **workspace dự án do người dùng chọn**, không nằm trong thư mục cài đặt Skill. Cấu trúc mặc định như dưới đây; dự án có sẵn có thể tiếp tục dùng thư mục và tên đã được người dùng xác nhận, nhưng vẫn phải duy trì một Canvas kịch bản tổng, một Canvas asset tổng và mỗi tập một Canvas sản xuất.

```text
Workspace dự án/
└─ 画布/
   ├─ 剧本.json
   ├─ 资产.json
   └─ 分集/
      ├─ 第001集.json
      ├─ 第002集.json
      └─ …
```

| Canvas | Nội dung chính thức duy nhất |
| --- | --- |
| Kịch bản | Cấu hình dự án, chỉ mục nguồn, sự kiện chương, khung xương câu chuyện và đề cương từng tập, chiến lược chuyển thể, kịch bản chính thức từng tập, chỉ mục đường dẫn Canvas |
| Asset | Asset cơ bản và biến thể toàn phim, quan hệ cha-con, thiết lập thị giác, Prompt, hình ảnh đã chọn, số tập sử dụng |
| Tập N | Nguồn kịch bản/ảnh chụp làm việc của tập này, hoạch định đạo diễn, bảng Storyboard, node tư liệu tham chiếu, ảnh Storyboard, video, bản ghi chọn dùng và bàn giao |

Hình ảnh trong Canvas từng tập là tham chiếu cục bộ tới cùng một tệp asset, không phải một kho asset chính thức khác. Không thể nối cạnh trực tiếp xuyên Canvas; trước tiên chuyển sang đọc đầu ra asset thực tế, rồi mới tạo node tham chiếu trong tập này. Tệp tư liệu giữ nguyên tại vị trí do host trả về, không được di chuyển kết quả tạo sinh trong `assets/` chỉ để sắp xếp thư mục Canvas.

`addCanvas` hiện tại không có tham số thư mục. Bắt buộc phải hoàn tất việc đưa vào đúng vị trí trên cây tệp, phát hiện lại đường dẫn/ID thực tế theo [Cách lưu trữ Canvas vào thư mục](references/canvasOperations.md#tạo-và-lưu-trữ-canvas) rồi mới điền sản phẩm vào, không thể để tất cả Canvas ở thư mục gốc mà đã tuyên bố lưu trữ hoàn tất.

## Quy trình chính và các cổng xác nhận

Mỗi dòng là một giai đoạn độc lập, trước khi thực thi cần đọc reference của dòng đó cùng kiến thức được chỉ định. Sản phẩm đã có xác nhận rõ ràng có thể tái sử dụng và ghi nhận nguồn gốc; việc "bỏ qua" phải có lý do phù hợp và lựa chọn rõ ràng của người dùng. Khi dự án không liên quan đến chuyển thể nguyên tác, các phần sự kiện chương, khung xương hoặc chiến lược có thể rút gọn hoặc bỏ qua tùy theo đầu vào sẵn có, không được bịa đặt thêm diễn biến từ hư không.

| Bước | Quy trình con | Điểm lưu sản phẩm và kết quả cần xác nhận đợt này |
| --- | --- | --- |
| 0 | [Khởi tạo dự án](references/projectSetup.md) | Canvas kịch bản: cấu hình dự án, phạm vi, thư mục và chỉ mục Canvas |
| 1 | [Nguồn và sự kiện chương](references/sourceEvents.md) | Canvas kịch bản: các chương thực tế và bảng sự kiện; xác nhận độ phủ nguồn và sự kiện thực tế |
| 2 | [Khung xương câu chuyện](references/storySkeleton.md) | Canvas kịch bản: hạt nhân câu chuyện, vòng cung nhân vật, đề cương từng tập, bản ghi cắt giảm; xác nhận phương án chia tập |
| 3 | [Chiến lược chuyển thể](references/adaptationStrategy.md) | Canvas kịch bản: nguyên tắc và ranh giới chuyển thể; xác nhận sự chọn lọc cắt giữ |
| 4 | [Kịch bản từng tập](references/episodeScript.md) | Canvas kịch bản: kịch bản hoàn chỉnh của tập này; mặc định xác nhận từng tập một, rồi mới quyết định viết tiếp tập nào |
| 5 | [Trích xuất asset cơ bản](references/baseAssets.md) | Canvas asset: nhân vật/bối cảnh/đạo cụ và tập xuất hiện; xác nhận tái sử dụng, tạo mới và thiết lập thị giác |
| 6 | [Sản xuất ảnh asset](references/generateAssets.md) | Canvas asset: Prompt và hình ảnh asset cơ bản; xác nhận phương án tạo sinh trước, rồi mới xác nhận hình ảnh áp dụng |
| 7 | [Hoạch định đạo diễn](references/directorPlan.md) | Canvas tập hiện tại: phân cảnh, thống kê lời thoại, cảm xúc, chuyển cảnh và lưu ý |
| 8 | [Phân tích asset biến thể](references/deriveAssets.md) | Canvas asset: danh sách biến thể của tập này và asset cha; xác nhận toàn bộ, một phần, điều chỉnh hoặc bỏ qua |
| 9 | [Sản xuất ảnh asset](references/generateAssets.md) | Canvas asset: ảnh biến thể đã chọn; khi không có nhu cầu biến thể thì ghi nhận rõ là bỏ qua |
| 10 | [Bảng Storyboard](references/storyboardTable.md) | Canvas tập hiện tại: cảnh → đoạn → shot, ánh xạ asset thực tế và kết quả kiểm tra |
| 11 | [Bố trí panel Storyboard](references/storyboardPanel.md) | Canvas tập hiện tại: tạo các node văn bản, tham chiếu, hình ảnh/video theo chế độ thực tế; xác nhận số lượng, thời lượng và nối dây |
| 12 | [Hình ảnh Storyboard](references/storyboardImages.md) | Canvas tập hiện tại: ảnh Storyboard cho chế độ khung hình đầu; chế độ đa tham chiếu thuần văn bản có thể bỏ qua, phải ghi rõ lý do |
| 13 | [Video và bàn giao](references/videoProduction.md) | Canvas tập hiện tại: Prompt/cấu hình video → kết quả tạo sinh → chọn dùng và bàn giao, ba cổng xác nhận độc lập |

Bước 7–13 lặp lại theo từng tập. Sau khi hoàn thành tập này hãy để người dùng chọn tiếp tục tập nào; không được hiểu nhầm "hoàn thành một tập" là toàn bộ phim đã hoàn thành. Asset cơ bản có thể bổ sung theo từng đợt dựa trên kịch bản đã xác nhận, vẫn quản lý thống nhất trên cùng một Canvas asset xuyên suốt các tập.

## Cách sử dụng kiến thức theo quy trình

| Nội dung công việc | Kiến thức bắt buộc phải đọc | Kết quả bắt buộc phải cụ thể hóa |
| --- | --- | --- |
| Khung xương câu chuyện, chuyển thể, kịch bản từng tập | [Phương pháp biên kịch](references/knowledge/scriptCraft.md) + thể loại của dự án này trong [Loại hình tự sự](references/knowledge/narrativeGenres.md) | Canvas kịch bản: dục vọng và trở ngại của nhân vật, vòng cung nhân vật, tiến triển cảm xúc, cách nhả thông tin, cú ngoặt/phục bút và lựa chọn chuyển thể cụ thể |
| Thiết kế và Prompt asset cơ bản/biến thể | [Thiết kế asset](references/knowledge/assetDesign.md) + phong cách đã chọn trong [Phong cách mỹ thuật](references/knowledge/visualStyles.md) | Canvas asset: điểm neo nhận diện nhân vật, không gian và ánh sáng-màu sắc bối cảnh, cấu trúc đạo cụ, khác biệt biến thể, Prompt thực thi được và phiên bản chọn dùng |
| Hoạch định đạo diễn và Storyboard | [Thiết kế góc máy](references/knowledge/shotCraft.md) + loại hình tự sự của dự án này; khi liên quan đến biểu đạt thị giác thì đọc thêm phong cách mỹ thuật đã chọn | Canvas tập này: ý đồ góc máy, phạm vi thông tin hữu hình, vị trí đứng và trục nhìn, nhịp điệu và tính liên tục, đưa vào hoạch định đạo diễn và từng shot cụ thể |
| Prompt và nghiệm thu ảnh Storyboard | [Prompt hình ảnh](references/knowledge/imagePromptCraft.md) + phong cách mỹ thuật đã chọn | Canvas tập này: trạng thái khung hình đầu, cỡ cảnh/hướng mặt, ánh xạ tham chiếu thực tế, Prompt tương thích với model và kết quả kiểm tra |
| Prompt và nghiệm thu video | [Prompt video](references/knowledge/videoPromptCraft.md) + phương pháp thể hiện video của phong cách mỹ thuật đã chọn | Canvas tập này: trình tự thời gian/động tác/âm thanh viết theo chế độ đã chọn, gắn kết tham chiếu thực tế, tính liên tục động và nghiệm thu từng đoạn |

Loại hình tự sự quyết định cách tổ chức thông tin, cảm xúc và góc máy; phong cách mỹ thuật quyết định hình thái, chất liệu, ánh sáng-màu sắc và cách thức biểu đạt. Hai yếu tố này được chọn độc lập, không đánh đồng "trinh thám giật gân" làm phong cách vẽ hoặc "đất sét" làm thể loại cốt truyện. Nếu người dùng đã có lựa chọn rõ ràng thì tiếp tục áp dụng; khi chưa chọn thì căn cứ vào nội dung để đề xuất phương án có lý do rõ ràng, sau khi xác nhận mới ghi vào cấu hình dự án.

Kiến thức không phải là quyền bổ sung cốt truyện ngoài ý muốn. Trong giai đoạn biên kịch có thể sử dụng các phương pháp cấu trúc và cú ngoặt trong phạm vi chuyển thể được người dùng cho phép; sau khi kịch bản đã chốt bản cuối, kỹ pháp thể loại chỉ hướng dẫn cách thể hiện các sự kiện đã xác nhận, không được tự ý thêm manh mối đánh lạc hướng, đổi kết cục, hoán đổi thứ tự sự kiện hay tự ý thêm cảnh diễn. Ví dụ về phong cách cũng không thể ghi đè lên danh tính nhân vật, thế giới quan và ảnh tham chiếu đã xác nhận.

Khi phương pháp chung, ngoại lệ theo thể loại và mẫu model lịch sử xảy ra xung đột, trước tiên phải đáp ứng nội dung người dùng đã xác nhận cùng năng lực thực tế của công cụ hiện tại, rồi mới áp dụng phương pháp phù hợp với dự án này. Không áp đặt cứng nhắc các mẫu như nhịp nhanh đơn tuyến của bản cũ, độ dài shot cố định, hay mẫu màu da/chiều cao cho mọi dự án; điều kiện áp dụng cho phim ngắn thương mại, dàn nhân vật tuyến tập thể, khoảng lặng và các biến thể đặc biệt xem trong từng tệp kiến thức.

Mỗi lần chỉ ghi **phương pháp thực tế dự án này áp dụng cùng kết quả tương ứng** vào Canvas tương ứng: ví dụ cảnh này giấu manh mối nào, vì sao nhân vật giữ tư thế nhìn nghiêng, nguồn sáng chính của bối cảnh đến từ đâu, những đặc điểm nào của ảnh cha giữ nguyên không đổi. Không sao chép toàn bộ tài liệu kiến thức thành node, cũng không chỉ ghi chung chung là "đã tham khảo một Skill nào đó" mà thiếu các quyết định sản xuất có thể rà soát được.

## Cách xác nhận ở mỗi bước

- Trước tiên ghi đầy đủ kết quả có thể rà soát của giai đoạn này vào Canvas, đọc lại qua công cụ để xác nhận đã lưu; văn bản dài có thể tách node theo chương, tập, cảnh, không cắt xén nội dung chính thức. Dùng `fitCanvas` để trình bày kết quả đợt này.
- Trong node văn bản "Ghi chép giai đoạn" trên Canvas hiện tại, ghi rõ giai đoạn/số tập, phiên bản đầu vào, ID node đầu ra, kết quả kiểm tra, trạng thái và các mục chờ quyết định. Trạng thái phân biệt rõ: `Nháp`, `Chờ xác nhận`, `Đã xác nhận`, `Đang tạo sinh`, `Thất bại`, `Chờ rà soát lại`, `Đã bỏ qua`.
- Trình bày tên Canvas cùng đường dẫn tương đối, tóm tắt sản phẩm, các vấn đề cụ thể và nội dung bước tiếp theo. Dùng `askUser` nếu khả dụng để người dùng chọn "Xác nhận chuyển sang bước tiếp theo / Chỉnh sửa mục chỉ định / Làm lại bước hiện tại"; khi không có công cụ đặt câu hỏi thì hỏi trực tiếp trong hội thoại và chờ. Kết thúc giai đoạn hiện tại trước khi người dùng phản hồi, không tạo trước node sản xuất của giai đoạn sau hay kích hoạt tạo sinh media.
- Sau khi người dùng trả lời thì ghi nhận quyết định của họ. Chỉ chỉnh sửa các mục người dùng chỉ định, đọc lại kết quả đã chỉnh sửa rồi xác nhận lại; không được coi việc kiểm tra đạt, hủy đặt câu hỏi, bỏ qua hỏi đáp, hết thời gian chờ hay sự im lặng là đã phê duyệt. Lệnh "Tiếp tục" chỉ đẩy quy trình sang giai đoạn tiếp theo đang chờ xác nhận.
- Cấu hình, asset hoặc đợt tạo sinh cụ thể đã được người dùng xác nhận rõ ràng vẫn tiếp tục có hiệu lực, không đòi cấp phép lặp lại cho cùng một quyền đó. Nếu người dùng ủy quyền rõ ràng cho nhiều tập thực hiện hàng loạt ở cùng một giai đoạn, có thể thực thi theo phạm vi đó và trình bày tập trung; khi không có sự ủy quyền này thì vẫn xác nhận từng tập một, không coi mục tiêu cả dự án là thông hành cho toàn bộ quy trình.
- Phương án tạo sinh cần bao gồm model/chế độ thực tế, đối tượng và số lượng, Prompt, tham chiếu, thời lượng/tỷ lệ khung hình/độ phân giải cùng chi phí đã biết; chi phí chưa rõ thì ghi rõ là chưa rõ. Chỉ gọi tạo sinh sau khi phạm vi đợt hiện tại đã được xác nhận. Sau khi thất bại cần kiểm tra trạng thái thực tế trước, các phương án ứng viên bổ sung, đổi model hay thử lại có tính phí đều không được vượt quá phạm vi đã xác nhận.

## Tiếp tục làm tiếp, chỉnh sửa và thất bại

Mỗi lần tiếp tục phần dang dở đều lấy nội dung trên Canvas và bản ghi xác nhận của người dùng làm chuẩn, không chỉ dựa vào trí nhớ hội thoại. Khi kết quả sẵn có bị thiếu xác nhận, trước tiên trình bày kết quả sẵn có để xác nhận bổ sung, không tạo sinh lại.

Sau khi chỉnh sửa thượng nguồn cần đánh dấu rõ các phần hạ nguồn bị ảnh hưởng thực tế: thay đổi kịch bản thì kiểm tra đạo diễn/Storyboard/video của tập này, thay đổi phiên bản asset thì kiểm tra các Storyboard/video có tham chiếu asset đó. Đánh dấu chúng thành chờ rà soát lại, giữ nguyên sản phẩm gốc cùng bản ghi chọn dùng, không tự động làm lại toàn bộ phim. Các xác nhận không bị ảnh hưởng vẫn tiếp tục có hiệu lực.

Khi thiếu nguồn, thư mục chưa đưa vào đúng vị trí, thiếu công cụ hoặc ghi thất bại, hãy nêu rõ cụ thể mục chưa hoàn thành và các bước khôi phục. Không được ngụy trang văn bản hội thoại, node trống, đường dẫn tệp giả, đầu ra cũ hoặc việc tác vụ đã khởi chạy thành đã hoàn thành giai đoạn. Chỉ xử lý phạm vi người dùng yêu cầu lần này; không tạo dự án sản xuất khi chỉ tư vấn hoặc chỉnh sửa Skill.
