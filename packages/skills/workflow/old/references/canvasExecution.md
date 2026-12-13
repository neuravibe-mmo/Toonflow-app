# Thực thi Canvas

> **Ranh giới sử dụng Seedance:** Tệp này chỉ phụ trách thực thi canvas và tham số/tham chiếu model thực tế, không tham gia sáng tạo Seedance prompt. Chỉ cần đã có kịch bản/timeline khả thi và mục tiêu bước vào sản xuất/tạo/chỉnh sửa video, bắt buộc phải đi từ "Chốt định tuyến Seedance" trong `SKILL.md` chính để vào phần nhúng PART A; **không được dùng năm công cụ đọc canvas, `node:getConfig` của node hay hỏi cấu hình làm bước đầu vào trước Seedance.** Prompt chính thức bắt buộc phải được PART A lập kế hoạch/chốt trước; tệp này không được phân đoạn lại, viết lại định dạng A9.1/A9.2, thay thế Timeline, hay bổ sung quy tắc diễn xuất/chuyển động máy quay/tính liên tục. Câu trả lời của người dùng đối với các câu hỏi cấu hình như khung hình, độ phân giải, chế độ, âm thanh chỉ bổ sung tham số cho tác vụ Seedance hiện tại, không hủy bỏ hoặc đặt lại định tuyến Seedance.

Chỉ sử dụng các công cụ thực tế được cung cấp trong lượt này để thao tác trên Toonflow canvas hiện tại. Dưới đây là hợp đồng (contract) hiện tại; `parameters` thời gian thực là căn cứ gọi công cụ, các ví dụ cũ trong tài liệu máy chủ không ghi đè lên nó. Quy trình sản xuất xem tại tệp đầu vào, ghi nhận phiên bản và kết quả xem tại [Trạng thái và bàn giao](stateAndDelivery.md).

## Khám phá và ràng buộc

`getCanvas({})` chỉ trả về tổng quan canvas đang kích hoạt; khi cần danh sách loại node hoặc danh sách canvas thì truyền `include: ["nodeTypes"]` hoặc `["canvases"]`. Dùng `findCanvasNodes` để định vị mục tiêu theo tên, loại hoặc trạng thái chọn; khi đã biết ID node thì dùng trực tiếp `getCanvasNodes` để đọc các trường cần thiết, `getCanvasEdges` để đọc kết nối cục bộ, `getNodeTools` để khám phá hàm và schema đầy đủ. Loại node có thể mang tiền tố runtime, không hardcode.

Năm công cụ đọc canvas bị giới hạn bởi số lượng mục và dung lượng 64 KiB, cần tiếp tục phân trang theo `hasMore` / `nextCursor`; mỗi trang quét tối đa 2000 node và cạnh kết nối, kết quả rỗng nhưng `hasMore: true` vẫn phải tiếp tục. `totalNodes/totalEdges` là tổng lượng của toàn canvas chứ không phải số lượng khớp điều kiện; `selectedOnly` lọc trực tiếp tại thời điểm gọi, không phải snapshot đóng băng. Giữ nguyên tham số truy vấn ban đầu, chỉ thay đổi con trỏ (cursor); nếu con trỏ hết hiệu lực thì truy vấn lại. Tác vụ toàn đồ thị xử lý theo lô (batch), trong ngữ cảnh chỉ giữ lại lô hiện tại, tóm tắt và con trỏ. `getCanvasNodes` mặc định chỉ đọc `label/type/position`, cổng (port), nội dung văn bản và đầu ra phải chọn tường minh `ports/data/outputs`; `dataKeys` chỉ lọc trường khi có chọn `data`. `nodeIds` khi truy vấn chi tiết và hàm tối đa 20 phần tử mỗi lô, phải loại trùng trước; di chuyển, đổi tên, xóa và kết nối tối đa 64 mục mỗi lô.

`nextCursor` tầng cao nhất chỉ dùng để giữ nguyên tham số ban đầu nhằm phân trang node tiếp theo. Khi xử lý bất kỳ `truncated` nào của node, chỉ truy vấn riêng node đó, sử dụng đường dẫn và độ lệch (offset) của mục tương ứng, không mang theo `cursor` cũ: `text` dùng `path` và `nextOffset` của mục đó làm `textOffset` để đọc tiếp; `entries` đổi sang dùng `valueOffset`, không có `nextOffset` nghĩa là đường dẫn đó đã đến cuối. `depth/budget` thu hẹp phạm vi theo `path` của mục đó rồi truy vấn lại, không mang theo `cursor` cũ; `valueLimit` của đối tượng/mảng tối đa 100, `textLimit` của chuỗi tối đa 4000, offset dương bắt buộc phải chỉ định `path`. Đường dẫn tối đa 64 tầng và 2048 byte JSON UTF-8, mỗi đoạn tối đa 256 ký tự; `pathDepthLimit/pathBytesLimit/circular` không thể bù đắp bằng cách lặp lại yêu cầu, `keyTooLong` có thể dùng `nextOffset` trả về làm `valueOffset` để bỏ qua khóa đó và đọc tiếp, nhưng giá trị bị bỏ qua vẫn chưa được đọc. Không coi nội dung bị cắt bớt là bằng chứng đầy đủ.

Mặc định tái sử dụng dự án và canvas mục tiêu hiện tại. Khi đã có sổ theo dõi hiện có thì đối chiếu ràng buộc; nếu người dùng đã chỉ định rõ việc chuyển mục tiêu thì thao tác theo ủy quyền của họ, gặp từ "tiếp tục" mơ hồ nhưng khác ràng buộc thì làm rõ trước. Sau khi tạo mới, chuyển đổi hoặc đổi tên thành công, sử dụng ràng buộc trả về, không dùng tiếp ID cũ.

| Công cụ | Hình dạng tham số hiện tại |
|---|---|
| `getCanvas` | `{include?:["canvases","nodeTypes"],cursor?,limit?,canvasId?}` |
| `findCanvasNodes` | `{query?,types?,selectedOnly?,cursor?,limit?,canvasId?}` |
| `getCanvasNodes` | `{nodeIds:[...],fields?:["label","type","position","ports","data","outputs"],dataKeys?,path?,valueOffset?,valueLimit?,textOffset?,textLimit?,cursor?,canvasId?}` |
| `getCanvasEdges` | `{nodeIds?:[...],direction?:"incoming"/"outgoing"/"both",cursor?,limit?,canvasId?}` |
| `getNodeTools` | `{nodeIds:[...],names?,cursor?,limit?,canvasId?}` |
| `addNode` | `{type, position:{x,y}, label?}` |
| `nodeTools` | `{nodeId, name:"node:<tên hàm>", args:{...}}` |
| `connectNodes` | `{connections:[{source,sourceHandle,target,targetHandle}]}` |
| `moveNodes` | `{moves:[{nodeId,position:{x,y}}]}` |
| `renameNodes` | `{renames:[{nodeId,label}]}` |
| `deleteNodes` / `deleteEdges` | `{nodeIds:[...]}` / `{edgeIds:[...]}` |
| `addCanvas` / `switchCanvas` | `{name?}` / `{canvasId}` |
| `renameCanvas` | `{canvasId?,name}` |
| `fitCanvas` / `arrangeCanvas` | `{nodeIds?}` / `{}` |

Sửa đổi hàng loạt cần chia lô theo giới hạn số lượng thực tế. `addNode` không chấp nhận `data` tùy ý, ID chỉ định hoặc nội dung văn bản; dùng `node.id` trả về để truy vấn `getNodeTools`, sau đó điền nội dung bằng `nodeTools` theo schema đầy đủ, phản hồi tạo mới không chứa danh sách hàm. Không gọi các công cụ di chuyển/đổi tên dạng số ít phiên bản cũ, không ghi trực tiếp JSON của canvas.

Phản hồi ID của thao tác cấu trúc có thể bị rút gọn xuống tối đa 100 mục: `arrangeCanvas` trả thêm `arrangedCount`, `fitCanvas` trả `nodeCount`, `deleteNodes` trả `removedEdgeCount`. `truncated` chỉ ảnh hưởng đến danh sách ID trả về, không có nghĩa là chỉ hoàn thành phần xem trước, không lặp lại thao tác chỉ để lấy phản hồi đầy đủ; hãy chuyển sang dùng công cụ chỉ đọc để đối chiếu. `nodeTools` trả về kết quả của hàm nghiệp vụ cụ thể, không chịu ràng buộc giới hạn 64 KiB của năm công cụ đọc nêu trên.

Đặt nội dung, tài sản (asset), phân đoạn từ trái sang phải theo bố cục hiện tại, cùng giai đoạn sắp xếp theo chiều dọc, tránh ghi đè lên node của người dùng. Dùng `fitCanvas` để hiển thị thành quả của lượt này; `arrangeCanvas` sẽ sắp xếp lại toàn bộ các node tầng cao nhất, chỉ gọi khi việc sắp xếp lại toàn bộ khung hình thuộc phạm vi yêu cầu của người dùng. Hiện không có công cụ nhóm (group), không ngụy tạo giao diện nhóm.

## Node nội dung và tài nguyên

- Văn bản sử dụng `node:setText({text})` thực tế đã đăng ký trên node đó. Sau khi thành công, dùng `getCanvasNodes({ nodeIds: [ID mục tiêu], fields: ["data"], dataKeys: ["textPath"] })` để đọc lại đường dẫn, đọc nội dung tương ứng để đối chiếu và ghi nhận; `setText` hiện chỉ trả về nội dung văn bản, không trả về đường dẫn. Khi cần xem nội dung văn bản hiện tại trong bộ nhớ, dùng `path: ["outputs", "text", "value"]` của `getCanvasNodes` để đọc phân đoạn; JSON canvas lưu trữ bền vững không lưu phần nội dung nội tuyến (inline) này, không thể dựa vào đó để phán đoán văn bản bị trống.
- Nội dung văn bản do node chỉnh sửa và lưu, không ghi trực tiếp vào `textPath` của nó để đi vòng qua giao diện. Tệp trạng thái và ảnh chụp nhanh phiên bản (snapshot) được lưu bằng công cụ tệp văn bản thực tế; ảnh chụp nhanh không dùng làm bản nội dung văn bản thứ hai có thể chỉnh sửa.
- Tài nguyên (asset) được gắn thông qua `node:setImage`, `node:setVideo`, `node:setAudio` đã khám phá, hiện thường có dạng `{path,mimeType}`. `path` sử dụng đường dẫn tương đối trong không gian làm việc (workspace), trỏ đến tệp thực sự tồn tại và đọc được trong workspace này, không được điền đầu ra dự kiến hoặc đường dẫn bên ngoài chưa được nhập vào.
- Ảnh mới tạo bằng node tạo ảnh, ảnh đã được thông qua ưu tiên cố định bằng node tài nguyên ảnh. Phiên bản tiếp theo sử dụng node tạo ứng viên mới, giữ lại các node và kết nối đã được thông qua; không thay thế node nguồn vẫn đang được hạ nguồn tham chiếu chỉ để tạo lại.
- Hiện tại node văn bản không có `generateText` để Agent gọi, phần chữ do trợ lý hoàn thành rồi ghi vào. Công cụ tệp không đảm bảo hỗ trợ hiểu video hoặc sao chép nhị phân, ranh giới cụ thể xem tại [Bàn giao](stateAndDelivery.md).

## Tham chiếu thực tế và Prompt

Trước tiên dùng `ports` của `getCanvasNodes` để kiểm tra ID, hướng, loại của cổng nguồn/đích, dùng `getCanvasEdges` để kiểm tra các kết nối hiện có. Chỉ nối media được sử dụng cho đoạn này vào node tạo, không dùng dây nối để biểu thị giai đoạn, phê duyệt hoặc chỉ mục phụ thuộc. Ứng viên ở thượng nguồn đang trong quá trình tạo hoặc chưa được thông qua không thể trở thành tham chiếu chính thức.

Trường `prompt` của node tạo là đầu vào prompt thực thi duy nhất trong lần này, được ghi vào qua `node:setPrompt({prompt})`. Các node văn bản kịch bản đầy đủ và phân cảnh giữ lại làm căn cứ nội dung, không dùng dây nối STRING gắn lặp lại vào node tạo nữa; cách triển khai hiện tại sẽ nối toàn bộ văn bản được kết nối vào cuối prompt. Các tham chiếu STRING không liên quan hiện có sẽ được gỡ bỏ trong phạm vi chỉnh sửa đã được ủy quyền, nếu không thì giải thích ảnh hưởng rồi tạm dừng lượt tạo đó.

Khi giao diện nhà cung cấp/canvas thực tế sử dụng `{{ref N}}` làm tham chiếu truyền tải, `{{ref N}}` chỉ được phép tương ứng với thứ tự và loại kết nối thực tế của lần này, không được lấy thứ tự danh sách kế hoạch làm thứ tự thực tế. **Đây thuộc ánh xạ tầng thực thi, không ủy quyền viết lại handle node/tài sản gốc đã chốt trong `Reference binding` của PART A thành một định dạng prompt hiển thị cho người dùng khác.** Hiện cần đọc dữ liệu tại hiện trường theo lô để khôi phục thứ tự, không tồn tại công cụ `getReferences`:

1. Dùng `getCanvasEdges({ nodeIds: [ID mục tiêu], direction: "incoming" })` để phân trang đọc toàn bộ cạnh đi vào, giữ nguyên thứ tự trả về, lọc lấy các cạnh của cổng đầu vào thực tế. Dùng `getCanvasNodes` chỉ định tường minh `fields: ["ports", "outputs"]` để đối chiếu từng lô các node nguồn, xác nhận cổng nguồn tồn tại và tương thích loại, lấy nội dung thực tế từ `outputs[sourceHandle]`, bổ sung các trường cần thiết theo thông tin bị cắt bớt.
2. Dùng `fields: ["data"], dataKeys: ["referenceOrder"]` của `getCanvasNodes` để đọc thứ tự mục tiêu. Lấy `encodeURIComponent(JSON.stringify([source,sourceHandle]))` làm khóa, sắp xếp ổn định theo vị trí trong `data.referenceOrder[cổng mục tiêu]`; các mục không được liệt kê xếp ở cuối và giữ nguyên thứ tự cạnh đi vào ban đầu. Chỉ dùng thứ tự cạnh đi vào hợp lệ khi trường đầy đủ và thực sự không tồn tại bản ghi sắp xếp.
3. Mục thứ N sau khi sắp xếp tương ứng với `{{ref N}}`, các loại khác nhau dùng chung đánh số. Đầu vào có đầu ra chưa sẵn sàng vẫn giữ chỗ và chặn quá trình tạo, không được xóa mục trống rồi tiếp tục đánh số tiếp. Tính tương thích loại node/cổng lấy theo giá trị trả về tại runtime.

Khi không thể lấy được đầu vào đầy đủ hoặc chứng minh thứ tự, giữ lại bản nháp prompt và nêu rõ các mục chờ xác minh, không đoán số thứ tự.

Canvas hiện tại đánh số thống nhất cho các tham chiếu, trong khi một số bộ điều hợp nhà cung cấp lại tổ chức lại yêu cầu theo hình ảnh, video, âm thanh. Mặc định áp dụng phương án tài sản hình ảnh thực tế kết hợp âm thanh gốc đã xác nhận; khi thực sự cần media hỗn hợp, bắt buộc phải xác minh mối quan hệ tương ứng giữa thứ tự trên canvas và model/bộ điều hợp thực tế. Khi không thể chứng minh tính nhất quán thì dừng ở trạng thái "Chờ xác nhận ánh xạ tham chiếu", nêu rõ xung đột cụ thể; không được âm thầm bỏ qua âm thanh đã chỉ định, đổi chế độ hoặc giả vờ đánh số đúng.

Khung hình đầu (first frame) và khung hình cuối (last frame) có ngữ nghĩa rõ ràng, thay đổi thứ tự có thể làm tráo đổi vai trò. Chỉ sử dụng khi người dùng chọn lộ trình này và năng lực thực tế có hỗ trợ, đối chiếu đúng khe đầu vào cụ thể; không ép buộc trích xuất khung hình cuối cho mọi phân đoạn. Sau khi kết nối hoặc nguồn tham chiếu thay đổi thì phải đối chiếu lại tham chiếu và prompt, ủy quyền cũ không tự động bao phủ phương án thực thi sau khi thay đổi.

## Hỏi cấu hình không được ngắt ngang Seedance

- Việc xác minh cấu hình trong tệp này chỉ được phép diễn ra sau khi `SKILL.md` chính đã chốt định tuyến Seedance và hoàn thành xác nhận model mục tiêu A0; nếu người dùng chưa chỉ định 2.0/2.5, PART A chính phải dùng một câu hỏi ngắn trước để xác nhận "Seedance 2.0 hay 2.5". Câu hỏi xác nhận model này do PART A chính phụ trách, tệp này không được tự ý chọn model mặc định và cũng không được hỏi lặp lại.
- Nếu máy chủ (host) bắt buộc phải xác nhận với người dùng các tham số thực thi như `ratio`, `resolution`, `mode`, `generateAudio`, provider, thì cả câu hỏi và câu trả lời của người dùng đều thuộc phần bổ sung tham số thực thi cho cùng một tác vụ Seedance. Sau khi trả lời, tiếp tục sử dụng prompt đã lập kế hoạch/chốt của PART A, không quay lại quy trình làm việc (workflow) chung.
- Nếu người dùng trong câu trả lời cấu hình chỉ định rõ đổi model sang 2.0/2.5, điều này thuộc cập nhật đầu vào A0: quay lại PART A để định tuyến lại các prompt chính thức bị ảnh hưởng theo model mục tiêu mới, sau đó mới quay lại tệp này để thực thi; không được chỉ đổi model ở tầng cấu hình node mà vẫn tiếp tục dùng vỏ prompt của model khác.
- Nếu năng lực thời gian thực không hỗ trợ model mục tiêu của PART A, báo cáo xung đột năng lực; không được âm thầm sử dụng model mặc định của node.

## Chuẩn bị trước khi tạo

1. Gọi `node:getConfig` của node hiện tại để xác minh model khả dụng, chế độ, loại và số lượng tham chiếu, khung hình, kích thước ảnh hoặc thời lượng/độ phân giải video, âm thanh gốc và khả năng đầu vào âm thanh. Thông số của ảnh và video đánh giá tách biệt, không kế thừa giá trị mặc định không liên quan.
2. Nối tài nguyên thực tế trước, rồi mới đọc chế độ khớp hiện tại. Thiết lập cấu hình qua `node:setConfig`: các trường ảnh dùng theo schema `providerId/modelId/size/ratio`; video dùng `providerId/modelId/duration/resolution/ratio/mode/generateAudio`. Chỉ truyền các trường cần thiết và được hỗ trợ, `providerId` và `modelId` cung cấp theo cặp, `mode` dùng giá trị trả về thực tế.
3. Ghi prompt đầy đủ, sau đó đọc lại cấu hình và canvas để đối chiếu prompt thực tế, tham chiếu, thông số và output trước khi gọi. Thiếu tham chiếu bắt buộc thì dừng lượt tạo đó và tiếp tục phần văn bản; không được âm thầm chuyển image-to-image hoặc đa tham chiếu sang chế độ không tham chiếu.
4. Chốt phương án lần này: đối tượng, số lượng, prompt đầy đủ, tham số, tệp tham chiếu cùng mục đích/thứ tự, số lần thực thi; hiển thị và tiếp tục dùng hoặc xin ủy quyền tiêu hao năng lực tính toán (compute) cụ thể. Khi không thể truy vấn năng lực tính toán thì nêu rõ là chưa xác định, không coi Token hội thoại là mức tiêu hao media.
5. **Kiểm tra lại ngay trước khi thực thi.** Sau khi người dùng phản hồi, đọc lại canvas và cấu hình hiện tại một lần nữa, đối chiếu với phương án đã ủy quyền, bao gồm node, prompt, chế độ, âm thanh, tham chiếu và số lượng. Nếu có thay đổi, tiếp tục dùng các đối tượng vẫn khớp; với các đối tượng bị ảnh hưởng thì hiển thị lại phần chênh lệch và đối chiếu ủy quyền. Không được lấy danh nghĩa "đã xác nhận" để thực thi cấu hình đã bị sửa đổi trên giao diện sau đó.
6. Khi các điều kiện tiên quyết và ủy quyền đã đáp ứng, thông qua `nodeTools` gọi `node:generateImage` hoặc `node:generateVideo` thực tế, tham số hiện tại là `{}`. Không đi vòng qua canvas để chuyển sang dùng công cụ media trực tiếp.

Đọc lại và thực thi không phải thao tác nguyên tử (atomic) do máy chủ cung cấp. Khi vẫn xảy ra chỉnh sửa đồng thời sau lúc kiểm tra lại, đầu ra lần này không thể chỉ quy kết dựa trên prompt hiện tại; giữ lại ảnh chụp nhanh lần thử, đánh dấu căn cứ chờ xác minh, không thể cam kết loại bỏ hoàn toàn tranh chấp đồng thời (race condition).

## Đang tạo và đọc lại kết quả

Node gốc hiện tại sau khi khởi chạy sẽ trả về ngay `{status:"generating"}`; `getConfig` không cung cấp trạng thái kết thúc tác vụ. Ghi nhận mỗi lần thử và đầu ra cũ. Trong cùng một lô đã được ủy quyền, các node khác nếu không phụ thuộc vào kết quả đang chờ tạo thì có thể tiếp tục đối chiếu và khởi chạy; các node phụ thuộc vào ảnh nền, biến thể hoặc kết quả được thông qua ở đoạn trước bắt buộc phải chờ, không coi chuỗi phụ thuộc là lô độc lập.

Sau khi hoàn thành các lượt khởi chạy độc lập có thể thực thi và công việc văn bản trong lượt này, tổng hợp các node đang tạo và các việc chờ phụ thuộc, báo người dùng phản hồi lại sau khi hoàn tất, giữ nguyên canvas hiện tại. Khi không có năng lực trạng thái/chờ đợi thì kết thúc lượt này, không ngụy tạo theo dõi ngầm, lặp vô hạn (polling) hoặc coi tệp cũ là kết quả mới.

Sau khi người dùng báo đã hoàn tất, dùng `getCanvasNodes` để đọc `outputs` và `data` cần thiết của các node liên quan, đối chiếu đầu ra mới, tệp thực tế cũng như xem người dùng có tự tạo thủ công hay thay thế tài nguyên trong thời gian đó không. Đường dẫn mới chỉ là một trong các bằng chứng, không thể tự động chứng minh nó thuộc về phương án lần này; khi không rõ nguồn gốc thì hỏi xem đầu ra này tương ứng với lần tạo nào, tạm thời chưa đưa vào dùng ở hạ nguồn.

Nếu trong lượt này thực tế có cung cấp công cụ truy vấn hoặc chờ tác vụ mới, có thể đọc hoàn thành, thất bại và kết quả theo hợp đồng thực tế của nó, nhưng vẫn giữ lại bước thông qua và kiểm tra chất lượng. Không được dựa vào đoạn mô tả này để bịa ra API, jobId hoặc cơ chế tự động đánh thức.

Khi tạo thất bại, quá thời gian chờ hoặc bị hủy, trước tiên xác nhận trạng thái kết quả và nguyên nhân. Khi công cụ trả về không rõ ràng thì không thử lại mù quáng để tránh tiêu hao năng lực tính toán trùng lặp; khi thay đổi phương án và thử thêm cần đối chiếu phạm vi ủy quyền. Việc người dùng chuyển canvas, dự án hoặc đóng trang có thể gỡ node và ngắt yêu cầu, sau khi khôi phục cần khám phá lại trạng thái, không đảm bảo chạy ngầm tiếp tục.

Khi có thể đọc kết quả thì kiểm tra theo năng lực thực tế; việc thông qua video và nối tiếp phân đoạn kế tiếp xem tại [Trạng thái và bàn giao](stateAndDelivery.md). Chỉ những tệp thực sự được xác nhận thông qua mới cố định thành node tài nguyên; khi năng lực tham chiếu không đủ hoặc người dùng chọn sản xuất bên ngoài, đưa ra yêu cầu nhập tối thiểu cần thiết, không ép buộc nền tảng bên ngoài.
