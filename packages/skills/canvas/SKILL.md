---
name: canvas
description: Sổ tay thao tác bảng vẽ Toonflow. Dùng công cụ bảng vẽ để tạo, chuyển và đổi tên bảng vẽ; thêm, di chuyển, đổi tên, kết nối và xóa nút; tự động sắp xếp toàn bộ bảng vẽ, điều chỉnh góc nhìn và gọi hàm do nút đăng ký. Dùng khi người dùng yêu cầu thao tác bảng vẽ hiện tại hoặc dựng luồng nút.
metadata:
  version: "2.1.0"
  displayName: Sổ tay thao tác bảng vẽ
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Sổ tay thao tác bảng vẽ

Điều khiển bảng vẽ đang chạy hiện tại thông qua công cụ "Thao tác bảng vẽ" đã được bật. Công cụ chỉ khả dụng khi có ngữ cảnh bảng vẽ; khi thiếu công cụ, hãy nhờ người dùng mở bảng vẽ của dự án đích và xác nhận đã bật công cụ, không chỉnh sửa tệp JSON bảng vẽ để đi vòng qua công cụ.

## Quy trình thao tác

1. Nếu đã biết ID nút thì đọc trực tiếp nút đích; nếu chưa thì dùng `getCanvas({})` để kiểm tra tổng quan bảng vẽ đang kích hoạt và dùng `findCanvasNodes` để tìm theo tên, loại hoặc trạng thái đang chọn. Chỉ gọi `getCanvas({ include: ["nodeTypes"] })` khi cần thêm nút.
2. Chọn các thao tác bên dưới theo yêu cầu của người dùng và chờ kết quả từng bước. Các lượt gọi tiếp theo phải dùng ID do bước trước trả về, không đoán ID, loại nút, cổng hay hàm của nút.
3. Dùng `getCanvasNodes` để đọc đúng các trường cần thiết của nút đích, `getCanvasEdges` để tra cứu kết nối cục bộ; khi cần chỉnh nội dung nút thì dùng `getNodeTools` đọc mô tả và `parameters` đầy đủ của hàm rồi gọi qua `nodeTools`.
4. Sau khi chỉnh xong cấu trúc, gọi `fitCanvas` khi cần để hiển thị kết quả, sau đó dùng `getCanvasNodes` / `getCanvasEdges` chỉ để đối chiếu lại các nút bị ảnh hưởng, tên gọi và đường nối. `arrangeCanvas` đã tự động căn chỉnh góc nhìn nên không cần gọi lại `fitCanvas`. Chỉ báo cáo những thao tác công cụ đã thực sự hoàn tất.

Với tác vụ sản xuất câu chuyện hoặc video, hãy đọc trước [Giai đoạn sản xuất và xác nhận](references/videoProduction.md#0-phối-hợp-theo-từng-giai-đoạn). Mặc định chỉ triển khai giai đoạn đã được xác nhận hiện tại; thu thập thông tin từng bước rồi trình bày thành quả giai đoạn và hỏi cần chỉnh sửa không, chờ người dùng xác nhận rõ mới đi tiếp. Không vì người dùng nói "làm một phim ngắn" mà tạo liền toàn bộ phân cảnh và nút tạo, cũng không coi việc đặt câu hỏi thất bại, bị bỏ qua hay im lặng là đồng ý.

Mặc định tạo tài nguyên nhân vật, bối cảnh và đạo cụ từ kịch bản đầy đủ lần này, sau đó tách thành các phân đoạn nhiều cảnh quay; mỗi phân đoạn tương ứng một câu lệnh video và một nút video, tài nguyên đưa trực tiếp vào tạo đa tham chiếu. Trước khi viết câu lệnh tài nguyên hãy đọc [Quy chuẩn ảnh tài nguyên](../script/references/assetGuide.md), trước khi viết câu lệnh video hãy đọc [Hướng dẫn sản xuất phân đoạn](../script/references/productionGuide.md); ảnh cận mặt nhân vật và bản vẽ đủ 3 góc nhìn (chính diện/nghiêng/sau) không được rút gọn thành một ảnh cốt truyện chung chung.

Liên kết trong tài liệu tính tương đối theo thư mục tệp hiện tại. Quy chuẩn `script` liên kỹ năng được định vị theo `location` thực tế trong `available_skills`; khi thiếu tài liệu phụ thuộc phải nêu rõ phần thiếu, chỉ tiếp tục các thao tác cấu trúc không phụ thuộc vào nó và không tự bịa quy chuẩn từ mô tả ngắn.

Cách viết bên dưới biểu thị "tên công cụ (đối tượng tham số)". Gọi trực tiếp công cụ tương ứng, không bọc thêm một lớp `{ name, args }`; chỉ riêng `nodeTools` mới có các tham số `name` và `args`.

## Đọc bảng vẽ

Cả 5 công cụ đọc đều hỗ trợ tham số tùy chọn `canvasId` để xác nhận bảng vẽ đang kích hoạt, không dùng nó để đọc bảng vẽ chưa kích hoạt. Mỗi phản hồi tối đa 64 KiB và không trả về bản chụp toàn bảng vẽ:

| Công cụ | Tham số & Kết quả trả về |
| --- | --- |
| `getCanvas` | Mặc định trả về `id`, số lượng nút, số đường nối, số mục đang chọn và `viewport`. `include: ["canvases"]` tra danh sách bảng vẽ `{ id, name }`, `include: ["nodeTypes"]` tra `availableNodeTypes` gồm `{ type, label }`; cả hai danh sách dùng chung phân trang với `limit` mặc định 30, tối đa 100. |
| `findCanvasNodes` | Lọc theo `query` (ID hoặc tên đầy đủ), `types` (tối đa 20 loại), `selectedOnly`; nếu bỏ trống bộ lọc sẽ liệt kê theo trang. Trả về tóm tắt `nodes`, xem trước tên tối đa 512 ký tự; `limit` mặc định 30, tối đa 100. |
| `getCanvasNodes` | `nodeIds` mỗi lần 1–20 phần tử và không trùng lặp; `fields` mặc định `label/type/position`, có thể thêm `ports/data/outputs`. `dataKeys` giới hạn các thuộc tính riêng của `data` cần lấy (tối đa 20); trả về bản chiếu `nodes`. |
| `getCanvasEdges` | `nodeIds` tùy chọn, tối đa 20 phần tử; `direction` nhận `incoming/outgoing/both`, mặc định `both`, chỉ duyệt phân trang toàn bộ cạnh khi bỏ trống ID. Trả về `edges`; `limit` mặc định 100, tối đa 200. |
| `getNodeTools` | `nodeIds` mỗi lần 1–20 phần tử không trùng lặp, `names` lọc tối đa 20 tên hàm đầy đủ. Trả về `nodeTools` (gồm `nodeId/name/description/parameters`); `limit` mặc định 20, tối đa 50. Schema không bị cắt ngắn, nếu một mục quá lớn sẽ báo lỗi rõ ràng. |

Khi phân trang hãy kiểm tra `hasMore` / `nextCursor`, giữ nguyên toàn bộ tham số truy vấn cũ và chỉ thay `cursor`; việc lọc nút và tra cứu đường nối mỗi lần quét tối đa 2000 mục nên ngay cả khi `nodes` / `edges` hiện tại rỗng, `hasMore: true` vẫn có nghĩa là chưa quét hết. `totalNodes` / `totalEdges` là tổng số của cả bảng vẽ, không phải số kết quả khớp bộ lọc. Không tự phân tích hay tự tạo con trỏ; nếu con trỏ hết hiệu lực hãy truy vấn lại từ đầu. `selectedOnly` lọc theo trạng thái chọn tại thời điểm đọc từng trang, thao tác của người dùng có thể làm đổi kết quả nên không coi phân trang là bản chụp cố định.

Dữ liệu bên trong một nút đơn lẻ cũng có thể rất lớn. `getCanvasNodes` dùng `path` để chọn nhánh con trong bản chiếu, ví dụ `path: ["data", "promptModel"]` hoặc `["outputs", "text", "value"]`, trả về `value` tại đường dẫn đó; phần tử đầu chỉ được thuộc 6 trường bản chiếu và `ports` ứng với `data.handles` của nút. Mảng và đối tượng phân trang bằng `valueOffset` / `valueLimit` (mặc định 0 / 30, tối đa 100 mục); chuỗi phân đoạn bằng `textOffset` / `textLimit` (mặc định 0 / 1000, tối đa 4000 ký tự). Khi `valueOffset` hoặc `textOffset` lớn hơn 0 bắt buộc phải truyền `path` để tránh lệch toàn bộ trường bản chiếu. Đường dẫn chỉ truy cập thuộc tính riêng, không đọc thuộc tính kế thừa.

`path` tối đa 64 tầng, mỗi đoạn tối đa 256 ký tự (cho phép khóa rỗng của đối tượng JSON), tổng độ dài UTF-8 của JSON đường dẫn tối đa 2048 byte. Khi chạm giới hạn độ sâu hoặc dung lượng sẽ trả về `pathDepthLimit` / `pathBytesLimit`, không được hiểu nhầm đó là đã đọc trọn nội dung; khóa quá dài được đánh dấu `keyTooLong` kèm `nextOffset` để đọc tiếp các trường kế sau.

`hasMore/nextCursor` ở cấp ngoài cùng cho biết vẫn còn nút chưa trả về — giữ nguyên tham số cũ để phân trang tiếp; `truncated` trên từng nút cho biết giá trị của nút đó chưa đọc hết. Khi xử lý một mục bị cắt ngắn, chỉ truy vấn riêng nút đó theo đường dẫn và độ lệch của mục đó, không mang theo `cursor` cũ:

- `text`: dùng `path` của mục đó và `nextOffset` làm `textOffset` để đọc tiếp; `entries`: dùng `path` và `nextOffset` làm `valueOffset` để đọc tiếp. Không có `nextOffset` nghĩa là đã đến cuối đường dẫn (dấu cắt ngắn vẫn có thể còn vì lượt này chỉ trả nửa sau).
- `depth/budget`: gửi một truy vấn chi tiết mới bắt đầu từ `path` của mục đó để thu hẹp phạm vi đọc, không mang theo `cursor` cũ.
- `pathDepthLimit/pathBytesLimit/keyTooLong/circular` cho biết không thể bung đầy đủ. Với `keyTooLong` có thể dùng `nextOffset` trả về để bỏ qua khóa đó và đọc các trường tiếp theo, nhưng giá trị bị bỏ qua vẫn chưa lấy được; không thử lại liên tục các giới hạn cứng hay coi đó là nội dung đầy đủ.

Với nội dung nút, đọc các trường cần thiết trước, thấy bị cắt ngắn mới đọc bổ sung theo đường dẫn chứ không mở rộng thành đọc toàn bảng vẽ. Nếu đã có đường dẫn tệp văn bản thì giao cho công cụ đọc tệp; khi đối chiếu toàn văn phải ghép đủ các đoạn đã đọc và đoạn đọc tiếp.

Với tác vụ toàn bảng vẽ, xử lý theo từng trang và ghi nhận tiến độ, chỉ giữ trong ngữ cảnh lô hiện tại, bản tóm tắt tích lũy và con trỏ; không tích lũy toàn bộ chi tiết. Thao tác thêm/xóa trên bảng vẽ có thể làm mất hiệu lực con trỏ duyệt — hãy truy vấn lại và đối chiếu theo ID hoặc kết quả đã xử lý để tránh thực hiện trùng lặp. Sau khi thêm nút, xóa nút hoặc chuyển bảng vẽ, gọi lại `getNodeTools` để nhận diện các hàm liên quan.

## Quản lý bảng vẽ

| Công cụ | Tham số | Hành vi & Kết quả trả về |
| --- | --- | --- |
| `addCanvas` | `{ name? }` | Tạo bảng vẽ trống và chuyển sang đó; nếu bỏ trống tên sẽ tự đặt tên chưa dùng. Trả về tổng quan bảng vẽ mới kích hoạt. |
| `switchCanvas` | `{ canvasId }` | Chờ lưu các thay đổi hiện tại rồi chuyển sang bảng vẽ chỉ định, trả về tổng quan bảng vẽ mới kích hoạt. |
| `renameCanvas` | `{ canvasId?, name }` | Bỏ trống ID sẽ đổi tên bảng vẽ đang kích hoạt, đồng thời đổi tên tệp JSON. Trả về tổng quan bảng vẽ sau thao tác. |

Tên sau khi bỏ khoảng trắng hai đầu dài 1–120 ký tự, không kèm đuôi `.json`, phải là tên tệp hợp lệ (không chứa dấu phân cách đường dẫn, ký tự cấm, ký tự điều khiển, không kết thúc bằng dấu chấm và không dùng tên hệ thống dành riêng). Tệp trùng tên sẽ không bị ghi đè.

ID bảng vẽ gắn với tên tệp, sau khi đổi tên hãy đọc lại ID mới trả về. Đổi tên bảng vẽ không kích hoạt sẽ không chuyển sang bảng vẽ đó. Sau khi tạo hoặc chuyển bảng vẽ thành công bằng các công cụ trên, các lượt gọi tiếp theo trong cùng lượt sẽ tác động lên bảng vẽ đang kích hoạt mới.

## Nút & Đường nối

| Công cụ | Tham số | Hành vi & Kết quả trả về |
| --- | --- | --- |
| `addNode` | `{ type, position: { x, y }, label? }` | Thêm nút mới và trả về thông tin nút; tra cứu hàm bằng `getNodeTools`. Nếu không đặt tên sẽ dùng `label` của loại nút. |
| `moveNodes` | `{ moves: [{ nodeId, position: { x, y } }] }` | Di chuyển hàng loạt, trả về danh sách thông tin `nodes`. Nút không cho kéo sẽ bị từ chối. |
| `renameNodes` | `{ renames: [{ nodeId, label }] }` | Cập nhật tên hiển thị hàng loạt, trả về `nodes`. Không làm thay đổi ID nút. |
| `deleteNodes` | `{ nodeIds: [...] }` | Xóa nút cùng các đường nối liên quan, trả về `nodeIds`, `removedEdgeCount`, tối đa 100 `removedEdgeIds` và `truncated`; `truncated` chỉ ảnh hưởng biên nhận trả về. |
| `connectNodes` | `{ connections: [{ source, sourceHandle, target, targetHandle }] }` | Kết nối hàng loạt cổng đầu ra với cổng đầu vào, trả về `{ edges }`. Nếu kết nối y hệt đã tồn tại sẽ trả về đường nối cũ. |
| `deleteEdges` | `{ edgeIds: [...] }` | Xóa các đường nối chỉ định, trả về `edgeIds` cùng thông tin `nodes` liên quan. |
| `selectNodes` | `{ nodeIds: [...] }` | Thay thế vùng chọn hiện tại, trả về `selectedCount`, tối đa 100 `selectedNodeIds` và `truncated`; mảng rỗng để bỏ chọn toàn bộ. |
| `arrangeCanvas` | `{}` | Tự động sắp xếp toàn bộ bảng vẽ hiện tại: xếp các nút cấp cao nhất từ trái sang phải theo kích thước thực và đường nối, nút con di chuyển theo nút cha, và tự động căn góc nhìn. Trả về `arrangedCount`, tối đa 100 `arrangedNodeIds`, `truncated` và `viewport`; không đổi nội dung, đường nối hay vùng chọn và không kích hoạt tạo. |
| `fitCanvas` | `{ nodeIds?: [...] }` | Điều chỉnh góc nhìn, trả về `fitted`, `viewport`, `nodeCount` và `truncated`; khi truyền `nodeIds` sẽ trả thêm tối đa 100 `nodeIds`, bỏ trống sẽ căn theo toàn bộ nút. |

Trường `truncated` trong kết quả của các thao tác trên chỉ báo danh sách ID bị rút gọn trong phản hồi, không có nghĩa thao tác mới chỉ chạy một phần. Không lặp lại thao tác chỉ để lấy đủ biên nhận; nếu cần hãy dùng công cụ đọc để kiểm tra phạm vi bị ảnh hưởng.

### Ràng buộc tham số

- `position` dùng tọa độ bảng vẽ, không phải pixel màn hình; `x` và `y` phải là số hữu hạn. Khi bật bám lưới, vị trí thêm mới và di chuyển sẽ làm tròn theo lưới — lấy theo `node.position` trả về.
- `label` của nút sau khi bỏ khoảng trắng đầu cuối dài 1–200 ký tự.
- `addNode` chỉ nhận các loại trong `availableNodeTypes` hiện tại, không nhận `data` tùy ý hay ID nút tự đặt. Muốn điền nội dung hoặc chỉnh tham số nút hãy dùng hàm nút đã đăng ký.
- Các thao tác di chuyển, đổi tên, xóa, kết nối nhận 1–64 mục mỗi lô (một mục vẫn phải truyền dưới dạng mảng). Nếu bất kỳ mục nào lỗi kiểm tra thì cả lô không chạy; lỗi xảy ra giữa lúc chạy không có nghĩa tác động đã tạo sẽ tự hoàn tác — cần đọc lại trạng thái trước khi khôi phục.
- Tham số cấp ngoài cùng của công cụ được kiểm tra chặt (strict object), không truyền trường chưa khai báo. `nodeTools.args` còn phải thỏa mãn định nghĩa tham số của hàm nút cụ thể.
- ID nút, ID bảng vẽ và ID đường nối là các mã định danh khác nhau; không dùng tên hiển thị thay cho chúng.

### Quy tắc kết nối

Đọc cổng hai đầu bằng `getCanvasNodes({ nodeIds: [...], fields: ["ports"] })` trước; mỗi cổng có `id`, `type`, `dataType` và có thể có `label`. `source` và `target` là ID nút; `sourceHandle` và `targetHandle` là ID cổng tương ứng bên trong mỗi nút.

- Chỉ nối từ cổng đầu ra `type: "source"` tới cổng đầu vào `type: "target"`.
- Dùng đúng ID cổng thực tế, không đoán theo chữ hiển thị như "đầu vào ảnh". Các nút khác nhau có thể có tên cổng giống nhau nên phải xác nhận đồng thời cả nút chủ quản.
- Công cụ áp dụng đúng quy tắc kiểm tra kết nối của bảng vẽ và nút đích; trùng kiểu dữ liệu không bảo đảm chắc chắn nối được vì nút đích có thể có quy tắc riêng. Khi bị từ chối kết nối, kiểm tra lại cổng mới nhất và mô tả hàm, không sửa JSON để ép nối.
- Văn bản kịch bản và phân cảnh dùng để lập kế hoạch, không nối thẳng làm đầu vào cho nút tạo ảnh hay tạo video. Chốt tài nguyên nhân vật, bối cảnh... trước, rồi chuyển thể toàn bộ cảnh quay của phân đoạn hiện tại thành một câu lệnh video riêng; đường nối chỉ truyền các tài nguyên thực sự dùng trong lượt này.
- Sau khi nối media, đối chiếu thứ tự tham chiếu thực tế trên nút đích rồi mới dùng `node:setPrompt` ghi `{{ref N}}`, tên tài nguyên và công dụng. Nối dây thành công không đồng nghĩa câu lệnh đã gắn đúng tài nguyên; chi tiết đánh số và kiểm tra cấu hình xem tại [mục 3–4 của Chuyển đổi sản xuất video](references/videoProduction.md).
- Tuân thủ lỗi trả về khi nút hoặc đường nối cấm kết nối, chọn, di chuyển hoặc xóa. Muốn xóa nút có nút con phải xóa nút con trước hoặc đưa vào cùng lô xóa; nếu liên quan đến nội dung người dùng chưa yêu cầu xóa, phải nêu rõ phạm vi trước và không tự mở rộng thao tác xóa.

## Gọi hàm của nút

Dùng `nodeTools({ nodeId, name, args })`:

- `nodeId` và `name` phải đến từ cùng một mục trong danh sách hàm; `name` giữ nguyên tiền tố `node:`.
- Tạo `args` theo JSON Schema của `parameters` thuộc mục đó, tuân thủ trường bắt buộc, giá trị liệt kê (enum) và cấu trúc dữ liệu; hàm không có tham số vẫn truyền `{}`.
- Không mặc định mọi nút đều có cùng tập hàm; các khả năng như đặt câu lệnh, nhập tài nguyên, tạo media phải căn cứ đúng theo danh sách hàm thực tế nút đó đăng ký.
- Khi cần đối chiếu hoặc đổi cấu hình tạo, nếu danh sách có `node:getConfig` thì gọi nó để xem cấu hình hiện tại và khả năng mô hình khả dụng; đổi đúng mục cần thiết bằng `node:setConfig` theo mô tả tham số thực tế rồi đối chiếu lại kết quả. Đổi cấu hình không kích hoạt tạo; giữ nguyên các thiết lập hợp lệ người dùng đã xác nhận và không đổi mô hình khi chỉ chỉnh sửa thông thường.
- Trước khi tạo ảnh hoặc video, trình bày mô hình thực tế, đối tượng & số lượng, thông số kỹ thuật, câu lệnh, tham chiếu cùng chi phí, rồi chờ người dùng phê duyệt rõ phương án tiêu tốn tài nguyên; nếu chưa rõ giá thì nêu chưa xác định. Ảnh đơn, bản mẫu, phần bổ sung, tạo lại và thử lại có thể tính phí đều phải nằm trong phạm vi được duyệt; một lô cụ thể có thể xác nhận một lần. Dùng `askUser` khi khả dụng, nếu không có thì hỏi bằng văn bản và chờ trả lời; chưa trả lời không được kích hoạt tạo. Khi chưa chỉ định nhà cung cấp, mặc định chọn theo thứ tự công cụ trả về mô hình Toonflow khả dụng và đáp ứng yêu cầu (lựa chọn người dùng nêu rõ hoặc đã xác nhận được ưu tiên, không coi giá trị tự điền mặc định của nút là lựa chọn của người dùng); nếu không có mô hình Toonflow phù hợp thì giải thích và xác nhận nhà cung cấp/mô hình thay thế.
- Giá trị trả về do hàm nút quyết định (nếu không có giá trị trả về là `null`). Giới hạn 64 KiB của 5 công cụ đọc bảng vẽ không áp dụng cho kết quả hàm nghiệp vụ của `nodeTools`. Gọi thành công không tự động đồng nghĩa tạo media đã xong; cần kiểm tra nội dung trả về và trạng thái nút mới nhất.
- Sau khi tạo nút mới có thể dùng ngay ID trả về để gọi `getNodeTools` và thực thi hàm luôn, không cần kết thúc lượt hội thoại hiện tại.

## Các tác vụ thường gặp

### Chuyển phương án sáng tạo thành bảng vẽ thực thi được

Khi tác vụ kịch bản, tiểu thuyết hoặc sáng tạo cần hiện thực hóa phân cảnh, tài nguyên và câu lệnh thành các nút, hãy đọc [Chuyển đổi sản xuất video sang bảng vẽ](references/videoProduction.md). Tài liệu đó hướng dẫn nội dung nào đặt vào nút văn bản, cách tái sử dụng media, nối phụ thuộc thực và kiểm tra hoàn thành tác vụ chạy nền. Tham số chung vẫn tuân theo sổ tay này và mô tả công cụ trả về.

### Tạo bảng vẽ mới và thêm nút

Gọi `addCanvas({ "name": "Phác thảo phân cảnh" })`, tiếp theo dùng `getCanvas({ "include": ["nodeTypes"] })` để tra `availableNodeTypes`, chọn loại phù hợp yêu cầu người dùng truyền vào `type` của `addNode` (ví dụ vị trí `{ "x": 120, "y": 160 }`, tên theo ý định người dùng). Ghi lại `node.id` trả về, dùng `getNodeTools` tra và gọi hàm điền nội dung nút, cuối cùng gọi `fitCanvas({})`.

### Kết nối hai nút có sẵn

Gọi `findCanvasNodes` để tìm hai nút theo tên hoặc trạng thái chọn người dùng nêu (bỏ qua nếu đã biết ID; nếu trùng tên không phân biệt được thì hỏi làm rõ trước). Dùng `getCanvasNodes` đọc cổng đầu ra và đầu vào rồi điền ID thực tế vào mảng `connections` của `connectNodes`. Kiểm tra hai đầu của `edges` trả về rồi căn góc nhìn vào hai nút đó nếu cần.

### Tìm và đọc phân đoạn chỉ định

Ví dụ người dùng chỉ định G51: gọi `findCanvasNodes({ "query": "G51", "limit": 20 })` và xác nhận nút đích qua kết quả phân trang. Thay `ID đích` bên dưới bằng ID thực tế trả về:

- Kiểm tra câu lệnh và đầu ra: `getCanvasNodes({ "nodeIds": ["ID đích"], "fields": ["label", "data", "outputs"], "dataKeys": ["prompt", "referenceOrder"] })`. Trường mặc định không gồm `ports/data/outputs`, không coi trường chưa yêu cầu là rỗng.
- Đọc câu lệnh dài: `getCanvasNodes({ "nodeIds": ["ID đích"], "path": ["data", "prompt"], "textLimit": 4000 })`; các lượt sau dùng `nextOffset` trả về, không tự cộng độ dài yêu cầu.
- Tra cạnh đi vào nút đích: `getCanvasEdges({ "nodeIds": ["ID đích"], "direction": "incoming", "limit": 100 })`; tra hàm gọi được: `getNodeTools({ "nodeIds": ["ID đích"], "limit": 20 })`.

### Sắp xếp nút hàng loạt

Chỉ khi người dùng yêu cầu rõ ràng sắp xếp lại toàn bộ bảng vẽ hiện tại mới gọi `arrangeCanvas({})` một lần sau khi xác nhận mục tiêu, không tự tính tọa độ từng nút rồi di chuyển thủ công. Công cụ này tái sử dụng chức năng sắp xếp sẵn có của bảng vẽ và không nhận `nodeIds` hay phạm vi cục bộ.

Khi nút cần sắp xếp chưa đo được kích thước hoặc không thể di chuyển, công cụ sẽ báo lỗi rõ ràng; không đoán kích thước hay vượt qua giới hạn di chuyển. Bảng vẽ trống trả về `arrangedNodeIds` rỗng và không đổi bố cục hay góc nhìn.

Nếu chỉ sắp xếp một vài cảnh hoặc nhóm nút cục bộ, đọc vị trí thực tế và phạm vi đích rồi dùng mảng `moves` của `moveNodes` để chỉnh riêng các nút đó, sau đó dùng `fitCanvas({ "nodeIds": [...] })` nếu cần. Nếu chỉ cần nhìn rõ nội dung thì gọi thẳng `fitCanvas`, không xếp lại nút. Không gọi `arrangeCanvas` để làm xê dịch các nút khác của người dùng khi chỉ cần chỉnh cục bộ, và không xóa/tạo lại nút để thay cho thao tác di chuyển.

## Xử lý khi gặp lỗi

- Loại nút chưa bật, cổng không tồn tại, hàm chưa đăng ký: lần lượt dùng `getCanvas({ include: ["nodeTypes"] })`, `getCanvasNodes`, `getNodeTools` để kiểm tra trạng thái mới nhất rồi điều chỉnh thao tác, không đoán hàm thay thế.
- Bảng vẽ đã đóng, người dùng tự chuyển dự án/bảng vẽ, ngữ cảnh lượt này hết hiệu lực: dừng dùng ID cũ và nhờ người dùng gửi lại yêu cầu trên bảng vẽ đích.
- Hết thời gian chờ (timeout), hủy hoặc lưu thất bại không đồng nghĩa thao tác đã được hoàn tác. Khi ngữ cảnh còn hiệu lực, đọc lại trạng thái bảng vẽ mới nhất để kiểm tra xem nút, đường nối hay bảng vẽ đã được tạo hay chưa rồi mới quyết định thử lại nhằm tránh tạo trùng hoặc kích hoạt tạo lặp lại.
- Công cụ sẽ tự chờ các thao tác cần lưu hoàn tất; không tự ghi trực tiếp tệp JSON bảng vẽ. Công cụ hiện không cung cấp giao diện chung để xóa bảng vẽ, ghi tùy ý dữ liệu nút hay đặt tùy ý tham số góc nhìn.
