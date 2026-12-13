# Thực thi Canvas

Mọi thao tác đều lấy schema công cụ và node thực tế được cung cấp trong lượt này làm chuẩn. Dưới đây là cách sử dụng đã được kiểm chứng trên host hiện tại; khi thiếu công cụ cần nêu rõ phần thiếu, không lấy XML bản cũ, cơ sở dữ liệu cũ hay việc tự viết tay JSON của Canvas làm đường dẫn thực thi thay thế.

## Đọc và định vị

1. `getCanvas({ include: ["canvases"] })` liệt kê các Canvas, đối chiếu ID thực tế trong chỉ mục dự án theo kết quả phân trang. ID có liên quan đến đường dẫn tệp, không đoán ID theo tiêu đề; dùng khả năng đọc tệp/liệt kê thư mục để đối chiếu đường dẫn tương đối thực tế.
2. Chỉ có thể thao tác trên Canvas đang kích hoạt/được gắn kết trong lượt này. Muốn sang Canvas khác trước tiên gọi `switchCanvas({ canvasId })`, chờ lưu xong và sử dụng ID mới được trả về; `canvasId` của năm công cụ đọc là mục tiêu đối chiếu kiểm tra, không thể dùng nó để đọc trực tiếp Canvas chưa được kích hoạt.
3. Dùng `findCanvasNodes` để tra cứu node có sẵn; khi đã biết ID thì gọi trực tiếp `getCanvasNodes({ nodeIds, fields: ["label", "data", "outputs", "ports"] })`. Mỗi lần lấy chi tiết tối đa 20 node, tránh kéo toàn bộ đồ thị.
4. `hasMore/nextCursor` biểu thị tiếp tục cùng một truy vấn. Giá trị `truncated` của node cần đọc phân đoạn theo `path/nextOffset` trả về, không được coi kịch bản hay Prompt bị cắt đoạn là toàn văn. Văn bản dài có thể dùng `path: ["outputs", "text", "value"]` và offset trả về để đọc tiếp, lấy đầu ra thực tế của node làm chuẩn.

Sau khi công cụ tạo/chuyển đổi thành công, các lệnh gọi tiếp theo trong lượt này sẽ chuyển hướng sang Canvas vừa trả về. Khi ngữ cảnh bị vô hiệu do người dùng tự sửa dự án, di chuyển tệp hoặc tải lại trang, hãy ngừng dùng tiếp ID cũ và mời người dùng gửi lại tin nhắn ngay trên Canvas mục tiêu. Việc chuyển hiển thị bình thường không đồng nghĩa với hủy tạo sinh, vẫn cần truy vấn trạng thái thực tế.

## Tạo và lưu trữ Canvas

`addCanvas({ name: "剧本" })` tạo Canvas trống và chuyển sang đó, cách triển khai hiện tại sẽ ghi vào **thư mục gốc của workspace**. Tên không kèm `.json`, không được chứa dấu phân cách đường dẫn; không có tham số `path/directory`. `renameCanvas` chỉ đổi tên, không thể chuyển sang thư mục con, và sau khi đổi tên thì ID sẽ thay đổi.

Công cụ workspace tích hợp sẵn hiện có các khả năng đọc, liệt kê thư mục, ghi văn bản..., chưa cung cấp công cụ di chuyển thư mục được điều phối bởi host của Canvas. `workspaceFiles.rename` nguyên bản của MCP cũng không đồng nghĩa với di chuyển trên cây tệp: Canvas vừa chuyển ra ngoài có thể vẫn nằm trong bộ nhớ, đổi tên tệp trực tiếp sẽ không đồng bộ được ID/thực thể lưu của nó. **Nghiêm cấm dùng thao tác di chuyển tệp thô, shell hoặc ghi thẳng JSON để đi vòng qua host của Canvas.**

Quy trình đáng tin cậy:

1. Sau khi kiểm tra trùng lặp, tạo các Canvas trống cần cho giai đoạn này, ghi lại tệp ở thư mục gốc cùng ID do công cụ trả về.
2. Trình bày danh sách lưu trữ cụ thể vào thư mục, ví dụ `剧本.json → 画布/剧本.json`, `资产.json → 画布/资产.json`, `第001集.json → 画布/分集/第001集.json`.
3. Nếu trong lượt này thực sự có sẵn năng lực lưu trữ công khai và được điều phối rõ ràng với thực thể Canvas/trạng thái lưu, hãy thao tác và kiểm chứng theo schema của nó; khi công cụ tích hợp hiện tại chưa có năng lực này, hãy mời người dùng tạo thư mục mới từ danh sách thả xuống Canvas ở góc trên bên trái, chọn "Di chuyển đến" trong menu "Thêm" hoặc menu chuột phải của Canvas, sau đó mở Canvas mục tiêu của giai đoạn này rồi phản hồi đã hoàn tất. Thao tác trên cây tệp sẽ chờ lưu xong và đồng bộ đường dẫn Canvas.
4. Liệt kê lại thư mục, truy vấn lại danh sách Canvas, đăng ký đường dẫn thực tế và ID sau khi di chuyển, rồi mới ghi node. Khi chưa kiểm chứng việc đưa vào đúng vị trí thì giữ trạng thái khởi tạo chưa hoàn tất, không tạo nội dung chính thức tạm thời hoặc âm thầm quay về bố cục thư mục gốc.

Canvas đã được đưa vào đúng vị trí sẵn thì tái sử dụng trực tiếp, không tạo thêm một bộ mới cho quy trình này. Khi người dùng chỉ định rõ thư mục khác thì ghi nhận cấu trúc thực tế; không coi thư mục `references/` của tài liệu Skill là thư mục dự án.

## Thêm mới và điền nội dung node

Chỉ khi cần node mới thì mới gọi `getCanvas({ include: ["nodeTypes"] })`, lấy loại thực tế từ `availableNodeTypes`; dùng `addNode({ type, position: { x, y }, label })` để tạo và lưu lại ID node trả về.

Gọi `getNodeTools({ nodeIds: [nodeId] })` để đọc định nghĩa hàm đầy đủ trước, rồi mới gọi `nodeTools({ nodeId, name, args })`. Giữ nguyên tiền tố `node:` được trả về, điền tham số theo schema của hàm đó. Các năng lực phổ biến hiện tại như sau, không được giả định node bên thứ ba cũng có các hàm này:

| Mục đích | Hàm sử dụng sau khi phát hiện |
| --- | --- |
| Kịch bản, phương án, ghi chép giai đoạn | Node văn bản `node:setText`; đọc lại qua đầu ra văn bản, không chỉ sửa nhãn |
| Tham chiếu hình ảnh cùng workspace | Node tư liệu hình ảnh `node:setImage`, truyền `path` thực tế trong workspace và `mimeType` khớp tương ứng |
| Prompt hình ảnh/video | Node tạo sinh tương ứng `node:setPrompt` |
| Cấu hình và năng lực model | `node:getConfig`, `node:setConfig`; sau khi thay đổi cần đối chiếu lại cấu hình |
| Khởi chạy và theo dõi tạo sinh | Hình ảnh `node:generateImage`, video `node:generateVideo`, trạng thái `node:getGenerationStatus`; chỉ gọi khi node đó thực sự cung cấp |

Tham số của hàm văn bản nguyên bản là `{ text: "完整正文" }`, của hàm Prompt là `{ prompt: "专用提示词" }`. Kết quả trả về của `node:setText` không chứa đường dẫn tệp; khi cần định vị tệp nội dung chính thì đọc thêm `data.textPath` thực tế. Truy vấn năng lực model thông qua `node:getConfig` của node tạo sinh có sẵn; lúc tạo sinh vẫn phải đối chiếu cấu hình thực tế của node mục tiêu. Các cặp `providerId/modelId` trong cấu hình được thiết lập theo cặp; `mode`, thời lượng và độ phân giải sử dụng các giá trị được hỗ trợ trong phản hồi trực tiếp, không tự ghép tên chế độ.

Sau khi xác nhận kết quả ghi, dùng `fitCanvas({ nodeIds })` khi cần thiết. Quy trình cục bộ chỉ sắp xếp vị trí cho đợt node hiện tại, không tự động sắp xếp lại toàn bộ Canvas của người dùng; `arrangeCanvas` là lệnh sắp xếp toàn đồ thị, không nhận phạm vi node cục bộ.

## Tái sử dụng asset xuyên Canvas

Canvas asset tổng là nguồn duy nhất cho thiết lập chính thức và phiên bản được chọn dùng. Bên trong từng tập chỉ tạo tham chiếu tư liệu để phục vụ nối dây:

1. Chuyển sang Canvas asset, đọc `outputs` thực tế của node asset đã xác nhận, lấy đường dẫn trong workspace của hình ảnh được chọn dùng (thường nằm tại `outputs.image.value.url`) và MIME. Ghi nhận đường dẫn/ID Canvas nguồn, ID node asset, phiên bản, số tập sử dụng; mã số asset trong Workflow chỉ là chỉ mục bằng chữ, không thể mạo danh làm ID node thực tế.
2. Chuyển về tập mục tiêu, tìm xem đã có tham chiếu cùng nguồn/phiên bản hay chưa. Khi cần tạo mới thì thêm node tư liệu hình ảnh, rồi gọi `node:setImage({ path, mimeType })` theo schema thực tế để tham chiếu tới cùng một tệp, không tạo sinh lại hay sao chép thiết lập chính thức.
3. Đọc lại đầu ra hình ảnh của node tham chiếu trong tập này, xác nhận đường dẫn tương ứng với phiên bản đã chọn. Ghi vào chỉ mục văn bản của tập này theo mẫu "Tên asset chuẩn → Canvas asset/node nguồn → node tham chiếu của tập này → đường dẫn tệp".
4. Tư liệu bên ngoài trước tiên dùng năng lực nhập công khai của host. Nếu dùng `assetOperator` để `import` từ kho toàn cục, hãy sử dụng **`workspacePath`** trả về làm đầu vào của node; `path` trả về là nguồn gốc trong kho toàn cục, không được dùng lẫn lộn. Khi người dùng không yêu cầu chia sẻ toàn cục thì không tạo thêm bản sao trong kho toàn cục.

Kịch bản cũng tương tự: văn bản chính thức chỉ bảo trì trên Canvas kịch bản tổng; ảnh chụp làm việc của từng tập phải ghi rõ node nguồn, phiên bản và phạm vi. Khi sửa cốt truyện cục bộ cần quay về xác nhận trên kịch bản chính thức trước, rồi mới cập nhật các ảnh chụp làm việc bị ảnh hưởng.

## Nối dây và thứ tự tham chiếu

Dùng `ports` của `getCanvasNodes` để lấy cổng thực tế, `connectNodes({ connections: [{ source, sourceHandle, target, targetHandle }] })` chỉ nối từ cổng đầu ra đến cổng đầu vào trong cùng một Canvas. Dùng `getCanvasEdges` để đọc lại kết nối, không được tham chiếu node nguồn xuyên Canvas để tạo cạnh.

Kết nối các media thực sự sử dụng đợt này, sau đó đối chiếu lại trình tự đầu vào thực tế của mục tiêu, rồi mới viết Prompt theo ánh xạ `{{ref N}}` thực tế. Thứ tự của node tạo sinh nguyên bản hiện tại có thể kiểm chứng theo cách sau: đọc toàn bộ cạnh đi vào mục tiêu, lọc theo cổng mục tiêu thực tế; với mỗi cạnh đọc `outputs[sourceHandle]` của node nguồn, dùng `encodeURIComponent(JSON.stringify([sourceId, sourceHandle]))` để lấy khóa tham chiếu, sắp xếp theo `data.referenceOrder[targetHandle]` của mục tiêu, các mục chưa đăng ký được nối thêm theo đúng thứ tự cạnh đi vào. Các loại media khác nhau dùng chung đánh số của trình tự đầu vào này, mục chưa sẵn sàng vẫn chiếm chỗ và chặn quá trình tạo sinh.

Chỉ sử dụng schema của công cụ điều chỉnh thứ tự khi công cụ thực tế có cung cấp năng lực đó; không được chỉ sửa số thứ tự trong Prompt mà không sửa tham chiếu thực tế. Không được âm thầm lọc bỏ tham chiếu bị thiếu rồi tiếp tục dùng số thứ tự cũ. Node câu chuyện/kịch bản hoàn chỉnh dùng để rà soát, không nối văn bản kịch bản dài vào đầu vào hình ảnh/video để thay thế Prompt chuyên dụng; node tạo sinh hiện tại sẽ nối thêm toàn văn STRING được kết nối vào trong Prompt.

## Tạo sinh và nghiệm thu

Trước khi tạo sinh cần đọc lại cấu hình thực tế, Prompt, đường dẫn và thứ tự tham chiếu, đối chiếu xem đợt hiện tại đã được xác nhận hay chưa. `node:generateImage` / `node:generateVideo` trả về `{ status: "generating" }` chỉ biểu thị đã khởi chạy; kiểm tra qua `node:getGenerationStatus` của node đó, trạng thái của nó gồm `idle/running/succeeded/failed`, đồng thời trả về `outputs` và `error` nếu có. Sau khi hoàn tất mới đọc đầu ra thực tế và kiểm tra media. Khi không có hàm trạng thái thì kiểm chứng theo đầu ra thực tế khả dụng hoặc trên giao diện, không được đoán interface.

Trạng thái có thể chỉ thuộc về phiên làm việc sau khi mở node lần này. Sau khi tải lại trang, `idle` không chứng minh chưa từng tạo sinh, và việc có sẵn đầu ra lịch sử cũng không chứng minh tác vụ lần này thành công; cần kết hợp trạng thái tác vụ, thời gian bắt đầu/kết thúc, đường dẫn đầu ra, yêu cầu hiện tại và bản ghi chọn dùng để phán đoán. Sau khi hết thời gian chờ cần kiểm tra trạng thái trước, tránh khởi chạy lặp lại; khi thất bại vẫn giữ lại phiên bản đã chọn dùng trước đó, báo cáo lỗi cụ thể, không lấy ảnh cũ hay video cũ làm kết quả mới.

Chỉ báo cáo đúng cấp độ đã kiểm chứng: Prompt sẵn sàng, đang tạo sinh, tạo sinh thành công chờ rà soát, đã chọn dùng, bàn giao đoạn hoặc bàn giao thành phẩm hoàn chỉnh. Khi chưa có tệp ghép nối thực tế và tệp thành phẩm hoàn chỉnh thì không được tuyên bố đã hoàn thành toàn phim.
