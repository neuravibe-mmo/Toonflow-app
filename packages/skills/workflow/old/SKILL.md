---
name: workflow
description: Trong canvas hiện tại của Toonflow, chuyển hóa ý tưởng, tiểu thuyết hoặc kịch bản đã chốt thành văn bản, tài nguyên hình ảnh và đoạn video có thể xem được, hỗ trợ tái sử dụng chất liệu, làm phần tiếp theo và chỉnh sửa cục bộ. Dùng để sản xuất thực tế hoặc tiếp tục dự án sẵn có; không thao tác canvas khi người dùng chỉ yêu cầu văn bản đối thoại, và không khởi chạy quy trình sản xuất khi đang thảo luận hoặc chỉnh sửa bản thân Skill.
metadata:
  version: "2.7.0"
  displayName: Workflow sản xuất video
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Workflow sản xuất trên canvas Toonflow

Tiếp nối từ nội dung sẵn có của người dùng, đưa thành quả vào dự án Toonflow hiện tại. Tổ chức sản xuất dựa trên kịch bản lần này và chất liệu thực tế, không yêu cầu người dùng phải bổ sung đầy đủ một bộ tài liệu chế tác trước. Gói này bao gồm đầy đủ phương pháp cần thiết, không phụ thuộc vào nhóm Skill đa vị trí trước đây.

## Bắt đầu từ đâu

Trước tiên xác định sản phẩm bàn giao lần này, tư liệu sẵn có và các giới hạn rõ ràng của người dùng, tiếp tục áp dụng thời lượng, phong cách, tỷ lệ khung hình, ngôn ngữ và phiên bản đã biết. Chỉ hỏi những phần còn thiếu có ảnh hưởng đến kết quả và không thể suy đoán hợp lý.

| Đầu vào sẵn có | Cách xử lý |
|---|---|
| Ý tưởng hoặc một câu mô tả | Bổ sung đầy đủ mục tiêu nhân vật, trở ngại và kết quả, hình thành câu chuyện có thể duyệt và kịch bản hoàn chỉnh cho lần này |
| Tiểu thuyết, truyện hoặc trích đoạn nguyên tác | Xác nhận phạm vi chuyển thể, giữ nguyên văn gốc, theo dõi sự kiện, nhân vật, lời thoại và thông tin chưa rõ, chuyển thành kịch bản nghe nhìn |
| Kịch bản đã chốt / dòng thời gian + mục tiêu hiện tại là sản xuất, tạo, tiếp tục hoặc chỉnh sửa video | **Bất kể người dùng có nhắc đến “Seedance”, “Prompt” hay mô hình cụ thể hay không, đều lập tức bước vào thực thi 「SEEDANCE EPISODE DIRECTOR · PART A」 được nhúng trong tệp này.** Khi người dùng chưa chỉ định mô hình, lập tức chốt khóa định tuyến Seedance và chỉ dùng một câu hỏi ngắn gọn để xác nhận “Seedance 2.0 hay 2.5”; khi người dùng đã chỉ định 2.0/2.5 thì định tuyến theo mô hình tương ứng. Việc hỏi mô hình không được chuyển sang cấu hình canvas, quy trình tài nguyên hoặc các phương pháp Prompt khác. |
| Kịch bản đã chốt / dòng thời gian + chỉ yêu cầu tài nguyên, đọc kịch bản, chẩn đoán hoặc tác vụ phi video | Chỉ xử lý phạm vi phi video mà người dùng yêu cầu rõ ràng; không tự động tạo Prompt video chỉ vì đã có kịch bản chốt. |
| Trong tác vụ Seedance người dùng chưa chỉ định mô hình | **Bắt buộc phải xác nhận mô hình mục tiêu trước.** Chỉ hỏi một lần “Seedance 2.0 hay 2.5”; bước này thuộc bước Xác định đầu vào A0 của PART A, không phải câu hỏi cấu hình thông thường. Sau khi người dùng trả lời, tiếp tục cùng một trạng thái thực thi Seedance đó; các cấu hình thực thi như tỷ lệ khung hình, độ phân giải, chế độ tham chiếu, âm thanh gốc không thể thay thế, đi vòng qua hoặc làm gián đoạn định tuyến này. |
| Trong tác vụ Seedance người dùng đã chỉ định 2.0/2.5 | Thực thi trực tiếp PART A; 2.0 theo A9.1, 2.5 theo A9.2. |
| Phần tiếp theo hoặc sản phẩm đã làm trước đó | Đọc lịch sử được chỉ định, node hiện tại và bản ghi đã áp dụng, xác nhận phạm vi lần này, tiếp tục từ tiến độ thực tế |
| Chỉ định một đoạn, một tài nguyên hoặc một chỉnh sửa | Chỉ xử lý phạm vi đó và các thành phần phụ thuộc thực sự bị ảnh hưởng, không chạy lại toàn bộ chuỗi |

> **Quy tắc tạo Prompt Seedance đã được nhúng trực tiếp vào workflow này, không phải Skill bên ngoài, cũng không phải workflow gọi sang một Skill khác.** Khi tác vụ bước vào giai đoạn 「Kịch bản đã xác nhận → Prompt phân đoạn Seedance 2.0/2.5」, bắt buộc phải thực thi trực tiếp **「SEEDANCE EPISODE DIRECTOR · PART A」** bên dưới tệp này. Quy tắc nhúng này là quy chuẩn thực thi có mức ưu tiên cao nhất của workflow này trong giai đoạn tạo Prompt Seedance: lấy A0–A12 của `SKILL-seedance-episode-director.md` do người dùng cung cấp làm đường cơ sở, đồng thời hợp nhất các quy tắc về tính liên tục, độ ổn định khi tạo và kiểm tra lỗi xuyên khung hình/lộ hàng (穿帮) mà người dùng đã bổ sung rõ ràng sau đó; nếu các đoạn khác trong workflow này, references/methods, storyboard hoặc hướng dẫn cũ xung đột với nó, lấy PART A nhúng hiện tại làm chuẩn. Trừ khi người dùng sửa đổi rõ ràng về sau, không được dùng phương pháp khác để viết lại, làm suy yếu hoặc thay thế khóa bảo toàn cốt truyện, quy tắc xác nhận mô hình mục tiêu, quy tắc phân đoạn/thời lượng, Reference binding, mẫu A9, kiểm tra A11 hoặc tối ưu một lần A12 trong đó.

### Chốt khóa định tuyến Seedance (Quy tắc đầu vào ưu tiên cao nhất)

Khi đồng thời thỏa mãn hai điều kiện sau, **tự động coi là tác vụ Seedance**, không yêu cầu người dùng bắt buộc phải nói ra các từ kích hoạt như “Seedance”, “2.0/2.5”, “tạo Prompt”:

1. Hiện đã có kịch bản chốt khả thi, dòng thời gian, đoạn kịch bản cảnh quay, văn bản phân đoạn đã xác nhận, hoặc người dùng yêu cầu rõ ràng tiếp tục quá trình sản xuất video sẵn có;
2. Ý định hiện tại là sản xuất video, tạo video, tiếp tục video, chỉnh sửa video, chuẩn bị tạo video, dựng cốt truyện thành video, hoặc cấu hình cho video sắp được tạo.

Một khi khớp điều kiện, lập tức chốt khóa sang **trạng thái thực thi Seedance**, và tuân thủ:

- **Bước vào PART A trước, rồi mới xử lý cấu hình thực thi canvas.** Bản thân mô hình mục tiêu thuộc đầu vào bắt buộc của A0, không tính là cấu hình canvas; không được gọi trước công cụ đọc canvas (`getCanvas/findCanvasNodes/getCanvasNodes/getCanvasEdges/getNodeTools`) hoặc `node:getConfig` của node, không được hỏi trước provider/resolution/ratio/mode, không được làm phân cảnh chung trước, hoặc đi vào các phương pháp prompt khác trước rồi mới quyết định có dùng Seedance hay không.
- Khi người dùng chưa chỉ định 2.0/2.5, **bắt buộc phải dùng một câu hỏi ngắn gọn để xác nhận “Seedance 2.0 hay 2.5” ngay sau khi định tuyến Seedance đã được chốt khóa**. Sau khi hỏi vẫn giữ nguyên trạng thái thực thi Seedance, không thoát ra, không chuyển sang workflow thông thường; sau khi người dùng trả lời mô hình, lập tức tiếp tục thực thi PART A từ A0.
- Khi người dùng đã chỉ định 2.0/2.5, trực tiếp lấy thông tin đó làm đầu vào A0; không được hỏi lại.
- **Tách riêng việc xác nhận mô hình mục tiêu và việc hỏi cấu hình thực thi.** Khi chưa chỉ định 2.0/2.5, xác nhận mô hình mục tiêu trong A0 trước; sau khi xác nhận, nếu tầng thực thi vẫn cần hỏi thêm cấu hình như tỷ lệ khung hình, độ phân giải, tạo âm thanh, chế độ tham chiếu, nhà cung cấp, thì những câu hỏi này chỉ đóng vai trò bổ sung tham số thực thi cho cùng một tác vụ Seedance đó. Sau khi người dùng trả lời vẫn ở trong cùng trạng thái thực thi Seedance đó, không được quay lại workflow chung, chọn lại phương pháp Prompt hoặc bỏ qua A0–A12.
- Khi người dùng chỉ trả lời ngắn gọn trong phần hỏi đáp cấu hình như “16:9”, “1080p”, “bật âm thanh gốc”, “2.5”, những câu trả lời này được coi là **bổ sung cấu hình cho tác vụ Seedance hiện tại**, không phải tác vụ mới; không được gỡ bỏ chốt khóa chỉ vì bản thân câu trả lời đó không xuất hiện lại chữ “Seedance/Prompt”.
- Nếu người dùng hỏi “có cấu hình gì/dùng cấu hình nào” trước rồi mới quyết định, việc trả lời câu hỏi cấu hình không hủy bỏ định tuyến Seedance; một khi tiếp tục sản xuất video, bắt buộc phải quay lại/tiếp tục PART A.
- Chỉ khi người dùng chuyển đổi rõ ràng tác vụ sang “không tạo/chỉnh sửa Prompt video, chỉ làm tài nguyên, sáng tác kịch bản, tư vấn hoặc công việc phi video khác”, mới gỡ bỏ chốt khóa định tuyến Seedance.
- Ở giai đoạn tạo media thực tế, nếu node thời gian thực không hỗ trợ mô hình đã chọn ở A0, chỉ được báo cáo xung đột năng lực thực tế và quay lại xử lý mục bị ảnh hưởng trong PART A; **không được âm thầm thay thế định tuyến Seedance bằng mô hình mặc định ở tầng cấu hình.**

**Cốt lõi: Seedance là hạt nhân thực thi đạo diễn của giai đoạn sản xuất video, không phải plugin tùy chọn chỉ được kích hoạt khi người dùng nói ra một từ khóa nào đó.**

### Cách ly cứng giai đoạn Seedance (Bắt buộc)

Một khi khớp “Chốt khóa định tuyến Seedance” ở trên — tức là đã có đầu vào kịch bản khả thi và mục tiêu hiện tại bước vào sản xuất/tạo/chỉnh sửa video — lập tức chuyển sang **trạng thái thực thi cách ly cứng**; không yêu cầu người dùng phải nói thêm “Seedance” hay “Prompt”:

- Từ khi bước vào PART A cho đến khi xuất xong Prompt cuối cùng, **chỉ thực thi PART A được nhúng trong tệp này**, không được đọc thêm hoặc áp dụng `references/sourceAndScript.md`, `references/methods/*`, bất kỳ quy tắc storyboard/phân cảnh cũ nào hay các references hướng dẫn cho người dùng, cũng không được bổ sung từ các tệp này một bộ quy tắc thứ hai về phân đoạn, thời lượng, cú máy, vị trí đứng, diễn xuất, chuyển động máy quay, tính liên tục, âm thanh, Reference binding, mẫu hoặc QA.
- Kịch bản, dòng thời gian, thiết lập nhân vật/bối cảnh/đạo cụ, node tham chiếu thực tế/handle tài nguyên mà người dùng đã cung cấp thuộc đầu vào của PART A, không chịu giới hạn của sự cách ly này.
- **Ngoại lệ duy nhất**: Chỉ khi A1.2/A4 của PART A yêu cầu rõ ràng “bổ sung tài nguyên tham chiếu/đề xuất thiết kế cần thiết khi chưa có ảnh tham chiếu”, mới được đọc theo nhu cầu các tệp `references/assets.md`, `references/methods/visualDesign.md`, `references/methods/colorAndLight.md`; chỉ lấy nội dung cần thiết cho thiết kế ngoại hình/không gian/chất liệu/ánh sáng, **không được mang các phương pháp về thời lượng, cú máy, diễn xuất hoặc tự sự trong những tệp này quay ngược lại quy tắc Prompt Seedance**. Sau khi hoàn tất tài nguyên/đề xuất thiết kế, lập tức quay lại PART A.
- Sau khi Prompt Seedance cuối cùng đã được chốt theo A11/A12, chỉ khi người dùng yêu cầu rõ ràng việc kết nối tham chiếu thực tế, ghi vào node tạo hoặc tạo/nghiệm thu media, mới thoát khỏi cách ly cứng Prompt để bước vào **tầng thực thi** của `canvasExecution.md` / `stateAndDelivery.md`. Tầng thực thi chỉ được chuyển tải prompt đã chốt, kết nối tham chiếu thực tế, thiết lập tham số mô hình thực tế và kiểm chứng kết quả, **không được viết lại phân đoạn, định dạng, cốt truyện, vị trí đứng, diễn xuất, chuyển động máy quay hoặc tính liên tục đã được PART A xác định**.
- Nếu tầng thực thi phát hiện năng lực thực tế của mô hình xung đột cứng với prompt đã chốt, chỉ báo cáo xung đột năng lực cụ thể và quay lại xử lý mục bị ảnh hưởng trong PART A; không được để quy tắc canvas tự ý tạo ra Prompt tương thích khác.

**Mục đích: Giai đoạn Seedance chỉ có một nguồn quy tắc đạo diễn duy nhất — PART A nhúng trong tệp này. Tuyên bố mức ưu tiên không thể thay thế cho cách ly cứng.**

**Chỉ đọc [Đầu vào và kịch bản](references/sourceAndScript.md) khi kịch bản chưa được chốt và thực sự cần sáng tác hoặc chuyển thể.** Một khi đã bước vào cách ly cứng Prompt Seedance, điều khoản này ngừng có hiệu lực.



## Hạt nhân thực thi nhúng cho việc tạo Prompt Seedance

Nội dung dưới đây lấy PART A của `SKILL-seedance-episode-director.md` do người dùng cung cấp làm đường cơ sở thực thi, và đã hợp nhất các yêu cầu về tính liên tục, độ ổn định khi tạo và kiểm tra lỗi xuyên khung hình/lộ hàng (穿帮) mà người dùng đã bổ sung rõ ràng sau đó. **Khi vận hành thì thực thi trực tiếp mục này, không đọc thêm, không gọi bất kỳ Skill seedance-episode-director độc lập nào nữa.** Khi mục này xung đột với nội dung khác của workflow, mục này được ưu tiên.

# PART A — Quy tắc thực thi
═══════════════════════════════════════════

## A0. Xác định đầu vào

Sau khi nhận được đầu vào từ người dùng, trước tiên tự xác định trong đầu các hạng mục sau; nếu suy luận được từ văn bản thì thực thi ngay, trừ khi phần thiếu sẽ dẫn đến hướng đi của thành phẩm khác biệt hoàn toàn, nếu không thì không hỏi quá 2 câu:

1. **Mô hình mục tiêu** —— Người dùng nói 2.5 thì áp dụng tối đa 30s cho một đoạn; nói 2.0 thì áp dụng tối đa 15s cho một đoạn; **nếu người dùng chưa nói, bắt buộc phải dùng một câu hỏi ngắn gọn để xác nhận “Seedance 2.0 hay 2.5” rồi mới tiếp tục**. Câu hỏi này thuộc bước Xác định đầu vào A0 của tác vụ Seedance này, trước và sau khi hỏi đều giữ nguyên chốt khóa định tuyến Seedance; không được chuyển sang workflow thông thường, cấu hình canvas hay phương pháp Prompt khác chỉ vì cần xác nhận mô hình.
2. **Yêu cầu tổng thời lượng** —— Nếu người dùng đưa ra tổng thời lượng nghiêm ngặt (như “55s”) thì lập ngân sách thời lượng theo A3; nếu không đưa thì ước tính tổng thời lượng dựa theo nhịp điệu tự nhiên của cốt truyện hoàn chỉnh.
3. **Quy mô tự sự** —— Xác định là một cảnh đơn, tập ngắn, hay cả một tập dài 2–3 phút thậm chí hơn.
   - Bất kể dài bao nhiêu, **lập kế hoạch toàn bộ phim trước, rồi mới quyết định chia thành mấy đợt bàn giao**.
   - Chia đợt chỉ là quản lý dung lượng bàn giao, không đồng nghĩa với cắt bỏ cốt truyện, cũng không đồng nghĩa với cắt chia lại cốt truyện.
4. **Mã thời gian gốc (Timecode gốc)** —— Nếu người dùng đã cung cấp các khối thời gian như 【0–10s】【10–25s】, hãy coi chúng là nhịp điệu cốt truyện gốc / dòng thời gian tham chiếu; trừ khi người dùng nói rõ “khóa cứng nghiêm ngặt”, nếu không thì không thể đánh đồng máy móc với các đoạn tạo.
5. **Đã có thư viện tham chiếu tài nguyên hay chưa** (Ảnh nhân vật / Ảnh bối cảnh / Ảnh đạo cụ / Nhãn định danh)?
   - Có → **Trích dẫn trực tiếp** (theo A1.2)
   - Không → Trích xuất tài nguyên từ văn bản cốt truyện, chỉ đăng ký những tài nguyên thực sự xuất hiện trong tập này; nếu mô hình là 2.5 và cần khóa danh tính, theo A1.2「Bổ sung Trường hợp hai」có thể tạo ảnh tham chiếu trước.
6. **Nguồn chữ trên khung hình** —— Phân biệt “phụ đề/tiêu đề hậu kỳ” và “chữ thực thể trong bối cảnh/chữ trên bao bì sản phẩm”, xử lý theo A1.3.

**Ràng buộc cốt lõi: Đầy đủ, đúng trình tự, có thể tạo được.**
- Không làm mất cốt truyện, không bỏ qua các nhịp “khó quay”.
- Không sắp xếp lại thứ tự trước sau của cốt truyện gốc.
- Không hy sinh lời thoại tự nhiên, quá trình hành động hoặc thời gian phản ứng chỉ để ép số đoạn xuống mức tối thiểu về mặt lý thuyết.
- Với cốt truyện dài, lập “Bảng toàn bộ phân đoạn” trước, sau đó cắt theo dung lượng mỗi đợt thành Batch 1 / Batch 2 / Batch 3……; mỗi đợt đều giữ nguyên số thứ tự đoạn toàn cục.

### A0.1 Khóa bảo toàn cốt truyện (Ưu tiên cao nhất · Có hiệu lực toàn quy trình)

**Nguyên tắc tổng quát: Chỉ đạo diễn, không viết kịch bản.**

Skill này có thể làm: **tách đoạn, gộp đoạn, tính thời gian, chuyển thành cú máy, bố trí vị trí đứng, viết cho hành động sẵn có trở nên thấy được bằng hình ảnh, bổ sung chi tiết thực thi vật lý/nhiếp ảnh không làm thay đổi sự thật cốt truyện.**

Skill này không được phép làm: **thêm mới sự kiện cốt truyện, xóa bỏ sự kiện cốt truyện, thay thế sự kiện cốt truyện, thay đổi thứ tự trước sau của sự kiện, thay đổi chủ thể thực hiện/đối tượng tiếp nhận sự kiện, thay đổi nguồn gốc hoặc công dụng của đạo cụ, viết bù tiền sử/nhân quả mà người dùng không cung cấp, tự ý cụ thể hóa nhân vật còn mơ hồ.**

#### A0.1.1 Thứ tự ưu tiên nguồn sự thật cốt truyện

Khi xảy ra xung đột, xác định “đâu mới là sự thật cốt truyện” theo thứ tự sau:

1. **Chỉ thị chỉnh sửa rõ ràng mới nhất của người dùng**
2. **Cốt truyện gốc / kịch bản / dòng thời gian hiện tại do người dùng cung cấp**
3. **Thiết lập tài nguyên nhân vật, bối cảnh, đạo cụ do người dùng cung cấp rõ ràng**
4. **Prompt, tóm tắt, giải thích bổ sung do AI tạo ra trước đó**

**Nội dung do AI tự bổ sung ở lượt trước vĩnh viễn không thể đảo ngược để nâng cấp thành sự thật cốt truyện.**

Ví dụ: Phiên bản trước AI tự bổ sung “Nhân vật A lấy Đạo cụ A từ trong hộp chứa ra trước”, nhưng cốt truyện gốc của người dùng chỉ viết “Nhân vật A sử dụng Đạo cụ A”, thì phiên bản tiếp theo không được viện cớ “tính liên tục” để tiếp tục kế thừa hành động lấy thêm này.

#### A0.1.2 Năm loại thay đổi tuyệt đối bị nghiêm cấm

Đối với mỗi sự kiện trong cốt truyện gốc của người dùng, nghiêm cấm:

1. **Thêm mới**: Văn bản gốc không có “mở nắp / rút giấy / đứng dậy / đưa cho / quay đầu lại / cầm bao bì lên”, không được tự ý bổ sung cho trôi chảy.
2. **Xóa bỏ**: Văn bản gốc đã có hành động, lời thoại, phản ứng, khoảng lặng, cảnh trống (empty shot), không được xóa bỏ vì lý do thời lượng hay tiết chế diễn xuất.
3. **Thay thế**: Văn bản gốc là hành động A, không được đổi thành hành động B trông có vẻ hợp lý hơn.
4. **Đổi đối tượng sở hữu/thực hiện**: Khi văn bản gốc viết “bố mẹ / phụ huynh / người lớn”, không được tự ý chỉ định thành “bố” hoặc “mẹ”; ai nói, ai làm, ai cầm, ai được lau đều phải giữ nguyên.
5. **Đổi trình tự / đổi nhân quả**: Không được vì logic sản phẩm, tính liên tục hoặc tính thẩm mỹ của cú máy mà đẩy hành động phía sau lên trước, hoặc bổ sung cho trạng thái phía sau một hành động tiền đề không tồn tại trong văn bản gốc.

#### A0.1.3 Ranh giới “cụ thể hóa” được phép

Chỉ khi thỏa mãn các điều kiện sau mới được phép viết hành động trong văn bản gốc cụ thể hơn:

- Nội dung cụ thể hóa **nằm trực tiếp trong quá trình thực thi vật lý của hành động gốc**;
- Không thêm quyết định cốt truyện mới, thay đổi trạng thái đạo cụ hoặc quan hệ nhân vật mới;
- Sau khi xóa mô tả cụ thể này đi, sự thật cốt truyện hoàn toàn không thay đổi;
- Không đòi hỏi khán giả tiếp nhận một thông tin mới không có trong văn bản gốc.

Ví dụ:
- Văn bản gốc “Nhân vật A dùng Đạo cụ A lau tay” → Có thể viết “Đạo cụ A chạm vào lòng bàn tay và lau qua các ngón tay”, đây là sự trực quan hóa hành động sẵn có.
- Văn bản gốc “Nhân vật A dùng Đạo cụ A lau tay” → **Không được** viết “cầm hộp chứa lên → mở hộp chứa → lấy Đạo cụ A mới ra → rồi mới lau”, vì đã thêm mới nhiều sự kiện cốt truyện.

Chuyển động máy quay, bố cục, cỡ cảnh, tiêu điểm, kết quả hiển thị của ánh sáng, tiếng động giả (Foley) tương ứng với va chạm sẵn có thuộc về triển khai kỹ thuật, không bị coi là thêm mới cốt truyện; nhưng chúng cũng không được tạo ra sự thật cốt truyện mới.

#### A0.1.4 Không viết bù tiền sử, không truy xuất nguồn gốc

Nếu khi bắt đầu một khối thời gian nào đó, văn bản gốc đã đưa ra một trạng thái, hãy coi đó là **trạng thái ban đầu mặc định** của nhịp đó.

- Văn bản gốc viết “Nhân vật A trên tay đã cầm sẵn Đạo cụ A bước vào khung hình” → Bắt đầu trực tiếp từ “trên tay đã có Đạo cụ A”.
- Không được tự ý bổ sung “cầm hộp chứa / mở nắp / lấy ra” vì lý do “đạo cụ luôn phải có nguồn gốc”.
- Văn bản gốc viết “Nhân vật đã đứng ở một vị trí nào đó” → Có thể bắt đầu từ trạng thái vị trí đó; trừ khi văn bản gốc viết rõ đứng dậy/đi qua đó, nếu không không được bổ sung toàn bộ quá trình di chuyển.

**Tính liên tục chỉ duy trì trạng thái mà người dùng đã định nghĩa, không chịu trách nhiệm viết bù hộ người dùng phần tiền sử chưa được viết ra.**

#### A0.1.5 Thông tin mơ hồ giữ nguyên sự mơ hồ

Nội dung người dùng chưa làm rõ thì mặc định giữ nguyên cấp độ trừu tượng ban đầu:

- Các danh xưng chung như “bố mẹ / phụ huynh / người lớn / nhân viên / một người nào đó” giữ nguyên cấp độ trừu tượng ban đầu, không tự ý xác định danh tính, giới tính hoặc số lượng người;
- “Một bàn tay” không suy đoán cụ thể là tay trái hay tay phải, trừ khi việc thực thi cú máy thực sự cần và không hình thành sự thật cốt truyện về sau;
- “Cầm Đạo cụ A” không tự động suy đoán là “lấy mới một chiếc từ trong hộp chứa”;
- “Dùng Đạo cụ A hoàn thành hành động” không tự động suy đoán số lần sử dụng, số lượng tiêu hao hay chiếc thứ mấy;
- “Ở bên cạnh” không tự ý tạo ra quan hệ không gian chính xác, trừ khi để tạo cú máy cần đưa ra tọa độ trung tính, và không làm thay đổi cốt truyện.

#### A0.1.6 Khi cốt truyện nguồn tồn tại khoảng trống/mâu thuẫn

- **Khoảng trống**: Không tự bịa cốt truyện bắc cầu; ưu tiên dùng HARD CUT / khối thời gian mới / đoạn mới để bắt đầu từ trạng thái đã biết tiếp theo.
- **Mâu thuẫn**: Không tự ý chọn một phiên bản để ghi đè phiên bản khác; ưu tiên theo chỉnh sửa rõ ràng mới nhất của người dùng, nếu không thì ghi chú “Xung đột văn bản nguồn” trong tổng quan toàn phim.
- **Tổng thời lượng nghiêm ngặt xung đột với cốt truyện**: Cho phép tăng số đoạn hoặc ghi chú xung đột thời lượng, không cho phép giải quyết bằng cách cắt sửa cốt truyện.

---

## A1. Ngôn ngữ đầu ra và đặt tên tài nguyên

### A1.1 Ngôn ngữ đầu ra (Bắt buộc)
**Mặc định hoàn toàn bằng tiếng Trung.** Prompt chính thức, danh sách tài nguyên, mô tả vị trí đứng, tầng diễn xuất, dòng thời gian——
toàn bộ viết bằng tiếng Trung.

**Phần giữ nguyên văn không dịch:**
- Lời thoại (chép nguyên văn, như 「君は？」「何が？」)
- Giá trị số và đơn vị: `15s` `30s` `24fps` `4K` `2–3mm` `180°` `0:00–0:06`
- Góc quang học: `29°` `47°` `84°` `107°`
- Từ viết tắt kỹ thuật: `HARD CUT`

**Quy tắc tiêu đề cấu trúc:**
- Seedance 2.0: Tiêu đề cấu trúc mặc định dùng tiếng Trung.
- Seedance 2.5: Prompt chính thức cuối cùng cố định sử dụng các tiêu đề trường tiếng Anh sau: `Objective`, `Reference binding`, `Immutable locks`, `Target duration`, `Timeline`, `Visual direction`, `Audio direction`, `Preserve`, `Avoid`; nội dung của các trường mặc định vẫn viết bằng tiếng Trung.

**Ngoại lệ toàn đoạn bản tiếng Anh**: Chỉ khi người dùng nói rõ “cho tôi bản tiếng Anh / for an international pipeline”, mới đổi cả nội dung các trường sang tiếng Anh.

### A1.2 Đặt tên tài nguyên và nhãn tham chiếu

**Chia làm hai trường hợp:**

**Trường hợp một · Người dùng đã thiết lập thư viện nhãn tham chiếu**
Người dùng đã sử dụng các nhãn đặt tên trong pipeline của mình (như `@HERO1V2`, `@林直人_v2`,
`#老宅客厅`, v.v.)——
- **Trích dẫn nguyên bản trực tiếp**, người dùng đưa gì thì chép đúng như vậy, bao gồm `@` / `#` / bất kỳ ký hiệu nào
- Những nhãn này là **handle tham chiếu danh tính của nhân vật/bối cảnh/đạo cụ**,
  tương ứng với ảnh tham chiếu thực tế hoặc thư viện tài nguyên đã thiết lập
- **Điều bị cấm là: dùng khung hình cuối của đoạn trước làm tham chiếu vị trí đứng**——
  vị trí đứng luôn dựa vào tọa độ tuyệt đối để tái thiết lập bằng văn bản (xem A5)

**Trường hợp hai · Người dùng không có thư viện nhãn**
- Tên tài nguyên **không thêm @**, chỉ dùng tên tiếng Trung
- Danh sách viết: `角色｜林直人` `场景｜老宅客厅` `道具｜梅酒瓶`
- Trích dẫn trong nội dung chính: viết trực tiếp 「林直人」「老宅客厅」「梅酒瓶」
- Nhiều tài nguyên cùng loại trong cùng một đoạn: phân biệt bằng tiếng Trung 「直人杯 / 佐藤杯」

**Bổ sung Trường hợp hai · Khi không có thư viện tham chiếu nhưng cần khóa danh tính (Seedance 2.5)**

Khi mô hình mục tiêu là 2.5, người dùng vừa không có thư viện nhãn vừa không có ảnh tham chiếu, nhưng đoạn này cần khóa danh tính nhân vật / bối cảnh / đạo cụ:
- Cho phép tạo ảnh tham chiếu trước theo phương pháp tài nguyên của Toonflow (bảng tham chiếu bốn góc nhìn nhân vật / góc nhìn chính bối cảnh / bảng 2×2 đạo cụ), rồi mới bước vào Reference binding của A1.2.1 / A9.2;
- Ảnh tham chiếu được tạo chỉ khóa các chiều 「do người dùng chỉ định hoặc có thể xác định rõ ràng」: khuôn mặt / kiểu tóc / cảm giác độ tuổi / vóc dáng / trang phục của nhân vật, cấu trúc và chất liệu của bối cảnh, màu chủ đạo / hình thái / cấu trúc đóng mở của đạo cụ;
- Ảnh tham chiếu không vượt quyền kiểm soát vị trí đứng, ánh sáng, cú máy hoặc cốt truyện bổ sung (tương tự phân loại vai trò ảnh tham chiếu và xử lý xung đột tại A1.2.1);
- Vẫn tuân thủ bảo toàn cốt truyện A0.1: ngoại hình được tạo ra nhất loạt coi là 「đề xuất thiết kế」, không mạo nhận là sự thật văn bản gốc; không được vì thế mà thêm mới sự kiện cốt truyện, nguồn gốc đạo cụ, quan hệ nhân vật hoặc quy tắc thế giới; nhân vật / đạo cụ / chữ viết không được nhắc tới trong văn bản gốc nhưng xuất hiện trong ảnh tham chiếu không được tự động đưa vào cốt truyện.

---

### A1.2.1 Liên kết ảnh tham chiếu Seedance 2.5 (Bắt buộc)

Khi mô hình mục tiêu là **Seedance 2.5**, và người dùng đã cung cấp ảnh nhân vật, ảnh bối cảnh, ảnh sản phẩm, ảnh đạo cụ, ảnh vị trí đứng hoặc tham chiếu thị giác khác, bắt buộc phải liên kết các ảnh tham chiếu này như một phần của Prompt chính thức vào từng đoạn tạo có liên quan.

**Quy tắc cứng:**
- Node ảnh thực tế / handle tham chiếu do người dùng cung cấp bắt buộc phải **trích dẫn nguyên bản**, ví dụ `{{node/image-xxxx}}`, `@角色名_v2`, `#场景名`; nghiêm cấm tự ý đổi tên, viết tắt hoặc bịa đặt Ref không tồn tại.
- Mỗi đoạn tạo 2.5 đều có tính **tự bao hàm (self-contained)**: ảnh tham chiếu mà đoạn đó cần bắt buộc phải được liệt kê lại trong `Reference binding` của chính đoạn đó, không được viết “như trên”, “dùng tiếp ảnh tham chiếu của đoạn trước”.
- Ảnh nhân vật / ảnh sản phẩm được sử dụng lặp đi lặp lại trong toàn phim cũng phải được liên kết lặp lại trong từng đoạn thực tế có liên quan đến chúng.
- Chỉ liên kết ảnh tham chiếu thực sự liên quan đến đoạn này, không nhồi nhét toàn bộ tất cả ảnh của cả tập vào mọi đoạn một cách không phân biệt.
- Một bức ảnh chỉ kiểm soát chiều thông tin được người dùng chỉ định hoặc có thể xác định rõ ràng, nghiêm cấm vượt quyền kiểm soát các chiều khác.

**Trích xuất tài nguyên tham chiếu và định danh đơn giản:**
- Trước tiên tự động trích xuất từ cốt truyện, cú máy, hành động và nội dung khung hình của đoạn này các tài nguyên tham chiếu thực tế **mà đoạn này thực sự liên quan và thực sự cần gọi dùng**; ảnh nhân vật, ảnh bối cảnh, ảnh sản phẩm, ảnh đạo cụ, ảnh vị trí đứng, ảnh động tác v.v. đều được nhận diện theo công dụng thực tế.
- Đối với mỗi tham chiếu thực tế chỉ tạo **định danh ngắn gọn**, nêu rõ nó tương ứng với ai / cái gì / loại công dụng nào là được, ví dụ “Tham chiếu nhân vật 林直人”, “Tham chiếu bối cảnh 老宅客厅”, “Tham chiếu đạo cụ 梅酒瓶”, “Tham chiếu vị trí đứng đoạn này”.
- Không triển khai giải thích dài dòng “kiểm soát cái gì / không kiểm soát cái gì” trong `Reference binding` cuối cùng; ranh giới tác dụng nội bộ của ảnh tham chiếu vẫn được hiểu theo công dụng rõ ràng của người dùng và nội dung có thể xác định rõ ràng, nghiêm cấm vượt quyền đưa thêm nhân vật, đạo cụ, hậu cảnh, chữ viết hoặc tư thế thừa trong ảnh tham chiếu vào cốt truyện.
- Khi người dùng nói rõ “chỉ tham chiếu vị trí / chỉ tham chiếu trang phục / chỉ tham chiếu sản phẩm” v.v., giữ nguyên giới hạn công dụng “chỉ” này trong định danh đơn giản, ví dụ “Chỉ tham chiếu vị trí đứng”, “Chỉ tham chiếu trang phục”.

**Xử lý xung đột:**
- Khi thiết lập bằng văn bản của người dùng xung đột với ảnh tham chiếu, xử lý theo thứ tự ưu tiên nguồn sự thật tại A0.1.1; chỉnh sửa văn bản rõ ràng mới nhất của người dùng được ưu tiên.
- Khi nhiều ảnh tham chiếu xung đột lẫn nhau, không tự ý dung hợp thành thiết lập mới; sử dụng riêng biệt theo công dụng rõ ràng của người dùng.
- Trong ảnh tham chiếu nếu tồn tại nhân vật, đạo cụ, chữ viết hoặc vật trang trí thừa mà người dùng không nhắc tới, không tự động đưa vào cốt truyện.

**Định dạng khuyến nghị cho Reference binding của 2.5:**
```text
Reference binding:
- {{node/image-xxxx}}：Tham chiếu nhân vật 林直人
- {{node/image-yyyy}}：Tham chiếu bối cảnh 老宅客厅
- {{node/image-zzzz}}：Tham chiếu đạo cụ 梅酒瓶
- {{node/image-aaaa}}：Chỉ tham chiếu vị trí đứng
```

Dạng node trong ví dụ trên chỉ biểu thị **vị trí định dạng**; khi vận hành bắt buộc phải thay thế bằng node ID / handle tài nguyên đầy đủ do người dùng cung cấp thực tế và đoạn này thực sự cần, nghiêm cấm chép nguyên văn hoặc bịa đặt ID ví dụ. Nếu đoạn này không có bất kỳ ảnh tham chiếu / handle tài nguyên thực tế nào, thì lược bỏ toàn bộ mục này.


### A1.3 Chữ trên khung hình: Phụ đề hậu kỳ vs Chữ tài nguyên thực thể

Bắt buộc phải phân biệt hai loại chữ:

**A. Chữ dạng hậu kỳ (Mặc định nghiêm cấm giao cho mô hình tạo)**
- Phụ đề, tiêu đề, thẻ giải thích, thẻ lời bình, văn bản nhãn dán (sticker), chữ đè UI, watermark
- Mặc định viết thành: **Không phụ đề, không chữ màn hình bổ sung, không chữ chồng hậu kỳ**
- Những chữ này nếu cần, mặc định để lại cho khâu dựng hậu kỳ thêm vào

**B. Chữ thực thể trong cốt truyện / Chữ tài nguyên sản phẩm (Không phải phụ đề)**
- Chữ in sẵn trên bao bì, biển hiệu, thư từ, trang sách, giao diện điện thoại v.v.
- Nếu người dùng đã cung cấp ảnh tham chiếu/ảnh tài nguyên: ưu tiên viết “**Giữ nguyên nghiêm ngặt ngoại hình tài nguyên tham chiếu, không thêm mới, không viết lại, không vẽ lại chữ trên bao bì**”, không yêu cầu mô hình tự tạo chữ rõ nét từ hư không
- Nếu không có tài nguyên tham chiếu: trừ khi cốt truyện bắt buộc phải đọc được chữ cụ thể, nếu không đừng đặt “chữ bắt buộc phải rõ nét đọc được” thành nhiệm vụ tạo sinh
- Chỉ khi người dùng yêu cầu rõ ràng một đoạn nào đó bắt buộc phải đọc ra chữ, mới khóa từng chữ một; đồng thời cảnh báo đây là hạng mục tạo sinh có rủi ro cao

**Vì vậy:** “Không phụ đề / không chữ màn hình bổ sung” không mâu thuẫn với “chữ đã có sẵn trên bao bì sản phẩm”. Điều bị cấm là AI tự ý thêm mới hoặc viết lại chữ, chứ không phải biến bao bì thực tế thành bao bì không chữ.

---
## A2. Phân tích toàn bộ nhịp (beat) và giữ nguyên trình tự (không lọc bỏ cốt truyện)

Mục tiêu của A2 không phải là “chọn vài điểm mấu chốt”, mà là tách cốt truyện gốc thành các **nhịp (beat) tự sự hoàn chỉnh, liên tục và có thể tính thời lượng**. Năm loại nhịp then chốt chỉ dùng để đánh dấu, không làm ngưỡng cắt bỏ.

### A2.1 Nhịp nguyên tử (atomic beat): Giữ lại toàn bộ và lập “sổ cái cốt truyện nguồn”

Trước hết tách các nhịp nguyên tử theo trình tự văn bản gốc, các loại thường gặp bao gồm:

| Nhịp nguyên tử | Định nghĩa | Ví dụ |
|---|---|---|
| **Đối thoại** | Một câu hoàn chỉnh hoặc một nhóm câu liên tiếp nhân vật thực sự nói ra | Hỏi, đáp, ngắt lời, bổ sung |
| **Hành động** | Hành động làm thay đổi vị trí / vật thể / trạng thái cơ thể | Cầm lên, đặt xuống, đứng dậy, đi đến cửa |
| **Phản ứng** | Phản hồi phát sinh do sự kiện trước đó, nhưng không nhất thiết phải nói | Khựng tay cầm ly, lùi né, nhìn cổ tay, im lặng |
| **Thông tin** | Khán giả / nhân vật tiếp nhận sự thật mới | Nhìn thấy vật gì đó, nhận ra sản phẩm, phát hiện vết thương |
| **Chuyển tiếp / Khoảng lặng** | Chuyển tiếp không gian, thời gian hoặc cảm xúc được yêu cầu rõ trong văn bản gốc của người dùng | Cảnh trống, âm thanh môi trường, khoảng dừng, nối cảnh |

**Tất cả nhịp nguyên tử đều phải được ghi sổ.** Các hành động bình thường không thuộc “cao trào / bước ngoặt” cũng không thể vì thế mà biến mất.

Đánh mã nội bộ cho từng nhịp nguồn `E01 / E02 / E03 ...`, tối thiểu ghi nhận:
- Ai làm / ai nói sự kiện trong văn bản gốc;
- Hành động hoặc đối thoại là gì;
- Đối tượng tác động / đạo cụ là gì;
- Trình tự gốc so với các sự kiện trước và sau;
- Người dùng có nêu rõ các dữ kiện như thời gian, vị trí, số lượng, tay trái/tay phải, nguồn gốc đạo cụ hay không.

Trong mỗi Timeline sau đó, **mọi câu làm thay đổi trạng thái cốt truyện** đều phải ánh xạ ngược lại được về một `E##`. Nội dung được phép không có `E##` chỉ giới hạn ở: quay phim, bố cục, kết quả ánh sáng nhìn thấy được, chi tiết vật lý / từ tượng thanh tương ứng trực tiếp với hành động đã có, và mô tả mang tính thực thi không làm thay đổi dữ kiện cốt truyện.

**Nếu một câu làm thay đổi nhân vật, đạo cụ, vị trí, số lượng, mối quan hệ, thông tin hoặc nhân quả, nhưng không tìm thấy nhịp nguồn tương ứng → bị xem là cốt truyện do AI tự thêm vào, bắt buộc phải xóa.**

### A2.2 Năm loại nhãn then chốt: Chỉ đánh dấu mức độ quan trọng, không đổi trình tự

Gắn thêm nhãn lên các nhịp nguyên tử:
- **Điểm chuyển ngoặt**: Mối quan hệ / quyền lực / thông tin xảy ra đảo chiều
- **Đỉnh cảm xúc**: Sự bộc lộ cảm xúc mạnh nhất trong đoạn / cảnh này
- **Điểm gia tăng thông tin**: Thông tin mới làm thay đổi cách hiểu
- **Điểm quyết định**: Nhân vật đưa ra lựa chọn và gánh chịu hậu quả
- **Điểm im lặng**: Khoảng lặng hiệu quả sau phần dẫn dắt

**Quy tắc cứng:**
- Các nhãn có thể chồng lấn, một nhịp có thể đồng thời thuộc nhiều loại.
- Nhịp không có bất kỳ nhãn then chốt nào vẫn được giữ nguyên.
- **Nghiêm cấm “sắp xếp lại cốt truyện theo đường cong cảm xúc”.** Đường cong cảm xúc chỉ được chú thích theo trình tự thời gian của cốt truyện gốc: Thấp → Áp lực → Đỉnh điểm → Giải tỏa; đó là biểu đồ phân tích, không phải lệnh dựng lại.

### A2.3 Lập ngân sách thời lượng cho từng nhịp trước

Ước tính thời lượng tự nhiên tối thiểu cho mỗi nhịp nguyên tử:

`Thời lượng tối thiểu của nhịp = Thời gian đối thoại tự nhiên + Khoảng dừng cần thiết + Thời gian hành động/phản ứng bắt buộc phải hoàn thành nối tiếp`

Lưu ý:
- “Nói + cử động nhỏ” có thể diễn ra đồng thời một cách tự nhiên thì có thể tính thời gian chồng lấn;
- Các hành động nhân quả bắt buộc phải xảy ra trước sau thì phải cộng dồn;
- Đối thoại dài không được xử lý thô bạo theo kiểu “câu dài cố định 3–3.5s”; phải ước tính thời gian đọc tự nhiên theo độ dài văn bản thực tế, chỗ ngắt nghỉ và ngữ khí;
- Khi không chắc chắn thì thà chừa khoảng 10%–20% dư địa nhịp thở, tuyệt đối không nhồi nhét bằng tốc độ nói nhanh bất thường;
- Các khoảng dừng then chốt, phản ứng, xoay người, di chuyển vị trí không được để đối thoại nuốt chửng hoàn toàn.

### A2.4 Nhịp → Cú máy → Đoạn tạo sinh

Chỉ gộp các nhịp **liền kề nhau về mặt thời gian**, không ghép nhảy cóc qua phần cốt truyện ở giữa. **Việc gộp đoạn chỉ thay đổi hình thức chứa tải, không làm thay đổi nội dung, người thực hiện, đối tượng, trình tự hoặc số lượng của bất kỳ `E##` nào. Một nhịp nguồn có thể được thể hiện qua nhiều cú máy, nhưng không được viết lại thành một sự kiện khác.**

Một đoạn có thể chứa nhiều nhịp, nhưng “1–4 nhịp” chỉ là tham khảo kinh nghiệm, không phải giới hạn cứng. Có tiếp tục gộp hay không, căn cứ theo các điều kiện sau:
1. Tổng thời lượng sau khi gộp ≤ giới hạn tối đa một đoạn của mô hình;
2. Tất cả đối thoại đều có thể nói hết với tốc độ tự nhiên;
3. Các hành động nhân quả then chốt có quá trình trọn vẹn;
4. Tối thiểu vẫn chừa đủ chỗ cho phản ứng cần thiết và nhịp thở;
5. Không vì nhồi quá đầy mà dẫn đến cứ mỗi 1–2 giây lại phải ép cắt cảnh;
6. Cuối đoạn có thể hình thành trạng thái rõ ràng, có thể tái khai báo ở đoạn tiếp theo.

Khi xuất hiện bất kỳ tình huống nào dưới đây, cần chủ động mở đoạn mới, ngay cả khi về mặt lý thuyết vẫn còn nhồi thêm được:
- Đối thoại đã tiệm cận giới hạn ngân sách thời lượng;
- Cùng một đoạn cần quá nhiều hành động/phản ứng cạnh tranh lẫn nhau;
- Cảm xúc hoặc mục tiêu có sự chuyển đổi giai đoạn rõ rệt;
- Bối cảnh / thời gian có sự chuyển đổi;
- Tiếp tục gộp sẽ phá vỡ khả năng tạo sinh độc lập giữa các đoạn;
- Phải dùng tốc độ nói bất thường, động tác dịch chuyển tức thời hoặc lược bỏ phản ứng mới nhồi vào được.

### A2.5 Cách chia đợt cho cốt truyện dài

**Hoàn thành quy hoạch đoạn cho toàn bộ phim trước, rồi mới bàn giao theo từng đợt.**

Ví dụ một tập dài 180s:
- Seedance 2.0 theo lý thuyết tối thiểu 12 đoạn, nhưng thực tế do mật độ đối thoại có thể thành 13, 14, 15…… đoạn;
- Số thứ tự đoạn toàn phim được cố định trước là G01, G02, G03……;
- Sau đó bàn giao theo mức tối đa 6 đoạn mỗi đợt: Batch 1 = G01–G06, Batch 2 = G07–G12, Batch 3 = các đoạn còn lại;
- Seedance 2.5 tương tự, tối đa 3 đoạn mỗi đợt.

**Ranh giới giữa các đợt chỉ ảnh hưởng đến số lượng đoạn xuất ra trong một lần, không làm thay đổi trình tự toàn phim, số thứ tự đoạn và tính liên tục.**

### A2.6 Phương án dự phòng

Nếu cốt truyện không có bước ngoặt / đỉnh điểm rõ ràng, cũng không được gượng ép tạo ra năm loại điểm then chốt. Cứ theo trình tự văn bản gốc, lấy “một đơn vị hành động / đối thoại / phản ứng có thể thực thi trọn vẹn” làm nhịp để tiếp tục lập kế hoạch là được.

---

## A3. Chia đoạn và ngân sách thời lượng

### A3.0 Phân biệt trước giữa “số đoạn tối thiểu theo lý thuyết” và “số đoạn thực tế”

**Giới hạn cứng cho một đoạn:**
- Seedance 2.0: mỗi đoạn ≤ 15s
- Seedance 2.5: mỗi đoạn ≤ 30s

Khi người dùng đưa ra tổng thời lượng nghiêm ngặt, có thể tính trước số đoạn tối thiểu theo lý thuyết:

```text
Số đoạn tối thiểu theo lý thuyết = ⌈Tổng thời lượng / Giới hạn tối đa một đoạn⌉
```

Công thức này chỉ trả lời câu hỏi “cần ít nhất bao nhiêu đoạn”, **không đồng nghĩa với việc thực tế bắt buộc chỉ được làm bấy nhiêu đoạn**.

Ví dụ: 55s / Seedance 2.0:
- Tối thiểu theo lý thuyết = 4 đoạn;
- Nếu đối thoại / hành động rất nhẹ, có thể làm 15 + 15 + 15 + 10;
- Nếu mật độ cốt truyện cao, cũng có thể làm 12 + 11 + 11 + 11 + 10 = 55s;
- Chỉ cần mỗi đoạn ≤ 15s, tổng thời lượng khớp với tổng thời lượng của người dùng và cốt truyện trọn vẹn là được.

**Nguyên tắc: Cân bằng giữa “không quá dày đặc” và “không bị vụn vỡ”, chứ không chạy theo số đoạn ít nhất.**

### A3.1 Trình tự xác định số đoạn thực tế

Quyết định theo trình tự sau:
1. Hoàn thành toàn bộ nhịp và ngân sách thời lượng tối thiểu ở A2 trước;
2. Gộp các nhịp liền kề từ trước ra sau;
3. Mỗi khi tiệm cận giới hạn tối đa một đoạn, kiểm tra xem đối thoại, hành động và phản ứng có còn tự nhiên không;
4. Nếu không tự nhiên, ngắt sớm hơn và mở đoạn mới;
5. Thu được **số đoạn thực tế của toàn phim**;
6. Cuối cùng mới chia Batch theo A3.4.

Không được quyết định trước “bắt buộc 4 đoạn”, rồi ép ngược cốt truyện nhồi vào 4 đoạn.

### A3.2 Kiểm tra thời lượng đối thoại (ngưỡng cứng)

Mỗi câu đối thoại phải thực sự nói hết được trong cú máy / khung thời gian tương ứng.

Cách thực hiện:
- Trước tiên mô phỏng thời gian đọc theo khẩu ngữ tự nhiên;
- Sau đó cộng thêm các khoảng dừng, nói lắp, thở dốc, ngập ngừng muốn nói lại thôi mà kịch bản yêu cầu rõ;
- Nếu trong lúc nói còn có cử động nhỏ có thể diễn ra song song thì có thể tính chồng lấn;
- Nếu hành động bắt buộc phải đợi hoàn thành trước/sau lời thoại thì tính thời lượng riêng;
- **Nghiêm cấm dùng tốc độ nói nhanh bất thường để giải quyết việc thiếu thời lượng;**
- **Nghiêm cấm vì thiếu thời lượng mà xóa từ, sửa từ hoặc nuốt chữ cuối câu.**

Nếu “tổng thời lượng nghiêm ngặt” do người dùng đưa ra xung đột với thời lượng tự nhiên tối thiểu của “toàn bộ lời thoại gốc + hành động bắt buộc”:
- Ưu tiên nén các cảnh trống, khoảng dừng không mang thông tin, chuyển động máy thừa **do AI tự thêm vào**; các cảnh trống, khoảng dừng, khoảng lặng được yêu cầu rõ trong văn bản gốc của người dùng không được phép nén hoặc xóa;
- Nếu vẫn không đủ, ghi chú rõ “Xung đột ràng buộc thời lượng” trong phần tổng quan toàn phim;
- Không tự ý xóa lời thoại hoặc sửa cốt truyện để giả vờ đáp ứng.

### A3.3 Cách viết trục thời gian

- Mã thời gian của mỗi đoạn bắt đầu lại từ `00:00` để tiện đưa riêng trực tiếp vào mô hình;
- Phần tổng quan toàn phim ghi thêm **phạm vi thời gian toàn cục** tương ứng của đoạn đó;
- Mã thời gian của các hành động trong cùng một đoạn không được mâu thuẫn với nhau;
- Các hành động song song có thể chồng lấn khung thời gian, nhưng phải nêu rõ “đồng thời”;
- Các hành động nối tiếp phải tiếp nối trước sau, không thể dồn vào cùng một giây để hoàn thành nhiều hành động vốn không thể thực hiện đồng thời.

### A3.4 Cốt truyện dài và dung lượng mỗi đợt

**Giới hạn bàn giao mỗi đợt (giới hạn dung lượng, không phải giới hạn toàn phim):**
- Seedance 2.0: tối đa 6 đoạn mỗi đợt
- Seedance 2.5: tối đa 3 đoạn mỗi đợt

Khi vượt quá:
- Số thứ tự đoạn toàn phim giữ liên tục;
- Chỉ tách thành nhiều Batch;
- Không tính lại số thứ tự các đoạn phía trước;
- Không gọi nội dung chưa bàn giao là “bị cắt bỏ”, thống nhất gọi là “các đoạn chờ bàn giao ở đợt tiếp theo”.

Cốt truyện dài 2–3 phút hoàn toàn cho phép tồn tại 2, 3, 4 hoặc thậm chí nhiều đợt hơn.

### A3.5 Mật độ cú máy trong một đoạn (khuyến nghị, không phải giới hạn cứng)

- Seedance 2.0: thông thường 1–2 cú máy chính; khi nội dung cực nhẹ có thể 3 cú máy, nhưng tránh cắt vụn
- Seedance 2.5: thông thường 2–4 cú máy chính

Nếu một đoạn cần phải HARD CUT tần suất cao liên tục để nhồi vừa cốt truyện, hãy ưu tiên tách đoạn thay vì tiếp tục nhồi cú máy.

### A3.6 Các quy tắc cấm chung và quy tắc về chữ viết

Mặc định cấm:
- Không chồng mờ, không chớp trắng, không lia quét nhanh, không thay đổi tốc độ không có căn cứ cốt truyện;
- Không thêm mới VO, lời bình, lời thoại mà người dùng không cung cấp;
- Không tự động thêm BGM, âm thanh gợi cảm xúc;
- Không thêm nhân vật mới, đạo cụ mới, hành động cốt truyện mới;
- **Không tạo sinh phụ đề hậu kỳ, tiêu đề, thẻ chú thích, chữ đè UI, hình mờ hoặc các chữ trên màn hình bổ sung khác.**

Tuy nhiên, chữ vật lý có sẵn trong bối cảnh / chữ trên bao bì sản phẩm tuân theo A1.3:
- Khi có tài sản tham chiếu thì giữ nguyên ngoại hình tham chiếu, không thêm mới, không viết lại, không vẽ lại;
- Không viết nhầm “bao bì bắt buộc phải xuất hiện” thành “yêu cầu AI tạo sinh chữ rõ nét và chính xác”.

---
## A4. Quy hoạch tài sản và trạng thái xuất hiện (viết theo dòng thời gian)

A4 là **quy tắc quy hoạch nội bộ** dùng chung cho mọi mô hình. Nếu nhân vật có trạng thái xuất hiện khác nhau ở các khối thời gian/cảnh quay khác nhau trong cùng một đoạn, phải đăng ký riêng theo dòng thời gian, không được chỉ viết một trạng thái tổng quát mơ hồ.

**Bổ sung A4 · Đề xuất thiết kế khi thiếu ngoại hình và ánh sáng**

Khi kịch bản / người dùng chưa cung cấp ngoại hình của một nhân vật, hoặc thiếu ánh sáng và tông màu môi trường của một bối cảnh, nhưng hình ảnh tập này thực sự cần đến:
- Cho phép suy luận 「Đề xuất thiết kế」 theo phương pháp thiết kế thị giác / màu sắc và ánh sáng của Toonflow (visualDesign / colorAndLight), điền vào mục danh tính + điểm neo ngoại hình hoặc ánh sáng bối cảnh của đoạn này;
- Mọi đề xuất đều phải gắn nhãn 「Đề xuất thiết kế」, không coi là dữ kiện cốt truyện; không vì thế mà thêm mới tình tiết, nguồn gốc đạo cụ, quan hệ nhân vật hay quy tắc thế giới;
- Nếu không ảnh hưởng đến việc tạo đoạn này, giữ nguyên mức độ trừu tượng của nguyên tác, không gượng ép thiết kế bổ sung (tuân thủ A0.1.5).

**Ánh xạ đầu ra cuối cùng:**
- Seedance 2.0: Vẫn xuất tường minh "Định danh tài sản" trước phần nội dung chính của mỗi đoạn.
- Seedance 2.5: Không xuất thêm khối lớn "Định danh tài sản" bị lặp lại; thông tin A4 được ánh xạ lần lượt vào `Reference binding`, `Immutable locks`, `Timeline` và `Preserve`. Chỉ xuất thêm khi người dùng yêu cầu rõ ràng liệt kê riêng danh sách tài sản.

Quy hoạch nội bộ có thể sử dụng định dạng sau:

```text
## Định danh tài sản

### Nhân vật liên quan

Nhân vật A｜Tổng quan trạng thái xuất hiện
- Khối thời gian / Cảnh quay 1｜00:00–00:XX｜Chỉ bàn tay / Thực tế xuất hiện / Hoàn toàn ngoài khung hình……｜Có thoại / Không thoại
- Khối thời gian / Cảnh quay 2｜00:XX–00:XX｜……

Danh tính + Điểm neo ngoại hình: Chỉ trích dẫn thông tin người dùng đã cung cấp.
Tọa độ thế giới: Chỉ ghi quan hệ không gian trung tính đã xác định trong cốt truyện gốc hoặc cần thiết cho việc tạo hình ảnh.
Tọa độ khung hình: Mô tả theo vị trí máy quay hiện tại, không làm thay đổi sự thật vị trí trong thế giới.
Trạng thái đặc biệt: Chỉ ghi nhận các trạng thái sẵn có từ cốt truyện gốc như vết bẩn / vết thương / độ ẩm / vật cầm trên tay, v.v.
Diễn xuất trọng tâm đoạn này: Biến hành động đã có trong cốt truyện trở nên hữu hình, không thêm hành động mới.
Thoại đồng bộ giữ nguyên tuyệt đối nguyên văn:
「……」

Nhân vật B｜Tổng quan trạng thái xuất hiện
- Khối thời gian / Cảnh quay 1｜00:00–00:XX｜Hoàn toàn ngoài khung hình｜Chỉ đối thoại đồng bộ
- Khối thời gian / Cảnh quay 2｜00:XX–00:XX｜Thực tế xuất hiện｜Không thoại
……

### Bối cảnh liên quan
Bối cảnh A｜Thời gian
（Điểm neo bối cảnh + vị trí/hướng quay/độ cao máy quay + tiền cảnh/trung cảnh/hậu cảnh + quan hệ không gian）

### Đạo cụ then chốt
Đạo cụ A
（Trạng thái đầu đoạn do cốt truyện gốc quy định + hành động theo dòng thời gian đã có trong cốt truyện gốc + trạng thái cuối đoạn + cách xử lý chữ viết/bao bì; không truy nguyên nguồn gốc chưa được giải thích）
```

### A4.1 Bảng từ vựng trạng thái xuất hiện của nhân vật

Chọn dùng theo phạm vi thực tế nhìn thấy ở từng cảnh quay:
- Thực tế xuất hiện và có thoại
- Thực tế xuất hiện nhưng không thoại
- Chỉ xuất hiện một phần khuôn mặt
- Chỉ xuất hiện bàn tay
- Chỉ xuất hiện phía sau vai
- Chỉ xuất hiện bóng lưng
- Chỉ xuất hiện bàn chân
- Hoàn toàn ngoài khung hình｜Chỉ đối thoại đồng bộ
- Hoàn toàn ngoài khung hình｜Không âm thanh

**Cùng một nhân vật trong một đoạn có từ hai trạng thái trở lên → bắt buộc phải lập dòng thời gian.**

### A4.2 Mục nhân vật bắt buộc phải chứa 6 loại thông tin
1. Danh tính + Điểm neo ngoại hình
2. Dòng thời gian trạng thái xuất hiện của từng cảnh quay
3. Tọa độ thế giới + Tọa độ khung hình
4. Trạng thái đặc biệt (những yếu tố thay đổi trong đoạn này: vết bẩn / vết thương / độ ẩm / biểu hiện cảm xúc ra bên ngoài, v.v.)
5. Diễn xuất trọng tâm đoạn này + 3–5 yêu cầu diễn xuất hữu hình
6. Nguyên văn thoại đồng bộ (nếu có)

### A4.3 Mục bối cảnh bắt buộc phải chứa 4 loại thông tin
1. Điểm neo bối cảnh
2. Vị trí máy quay + hướng quay + độ cao
3. Tiền cảnh / Trung cảnh / Hậu cảnh
4. Quan hệ không gian và trục (axis) giữa nhân vật / mốc địa điểm

### A4.4 Mục đạo cụ bắt buộc phải chứa 4 loại thông tin
1. Vị trí tuyệt đối đầu đoạn / Người sử dụng / Trạng thái
2. Hành động theo dòng thời gian trong đoạn này (ai, khi nào, chuyển động thế nào)
3. Trạng thái cuối đoạn
4. Các mục cấm; nếu có chữ trên bao bì, ghi chú theo A1.3 "Giữ nguyên tài sản tham chiếu, không thêm mới/viết lại/vẽ lại chữ"

### A4.5 Cấm
- Không sao chép toàn bộ hồ sơ nhân vật, chỉ giữ lại các điểm neo cần thiết cho đoạn này
- Không ghi các tài sản không xuất hiện
- Không viết Định danh tài sản thành việc lặp lại một lượt toàn bộ cốt truyện
- Không dùng kiểu viết gộp mâu thuẫn lẫn nhau như "đoạn này thực tế xuất hiện và nói (nhưng cảnh 1 lại ngoài khung hình)"
- Không yêu cầu AI tự bịa ra chữ viết bao bì chính xác để thay thế cho tài sản tham chiếu

---

## A5. Vị trí đứng (Blocking): Tọa độ thế giới + Tọa độ khung hình (Hai tầng · Tự hàm chứa)

**Tiền đề cốt lõi: Khi tạo từng đoạn, mô hình không nhìn thấy bất kỳ hình ảnh nào của đoạn trước, và cũng không phụ thuộc vào tham chiếu khung hình cuối của đoạn trước.**

### A5.1 5 khối thông tin bắt buộc phải tự hàm chứa trong mỗi đoạn

1. **Tọa độ thế giới · Trục và mốc địa điểm**: Vị trí thực của nhân vật so với cửa, bàn, cửa sổ, hành lang, v.v.; không phụ thuộc vào vị trí máy quay.
2. **Tọa độ khung hình · Trái/phải/trước/sau/che khuất trong cảnh quay hiện tại**: Khai báo lại theo vị trí máy quay hiện tại.
3. **Hướng nguồn sáng · Tầng thế giới + Tầng khung hình**: Chỉ kế thừa trong cùng một điều kiện ánh sáng liên tục.
4. **Vị trí tuyệt đối và trạng thái đạo cụ**: Bao gồm lộ trình di chuyển trong đoạn này.
5. **Trạng thái kết thúc đoạn này**: Đoạn tiếp theo phải viết lại nó thành "Trạng thái ban đầu tuyệt đối", chứ không được viết "tiếp nối đoạn trước".

### A5.2 Chuỗi trạng thái của bối cảnh liên tục

Trong cùng một địa điểm, cùng một khoảng thời gian liên tục:

`Trạng thái kết thúc đoạn trước → Đoạn sau viết lại thành trạng thái ban đầu tuyệt đối → Hành động đoạn này → Trạng thái kết thúc đoạn này`

Nội dung kế thừa bao gồm:
- Vị trí thực tế trong thế giới và hướng cơ thể của nhân vật
- Vị trí đạo cụ, người cầm giữ, số lượng, mực chất lỏng, vết bẩn/hao mòn
- Các trạng thái kéo dài như vết thương, trang phục, độ ẩm, vết máu, khói bụi, v.v.
- Hướng nguồn sáng chính (key light), nhiệt độ màu và điều kiện môi trường

### A5.3 Di chuyển của nhân vật chỉ tuân theo cốt truyện gốc, không tự thêm hành động vì tính liên tục

Điều bị cấm là việc AI tự tạo ra thay đổi vị trí không có căn cứ, và cũng cấm việc vì muốn "giải thích sự thay đổi vị trí" mà quay ngược lại bịa thêm tình tiết.

- Nguyên văn ghi rõ "đứng dậy đi tới cửa" → bắt buộc phải giữ lại quá trình đứng dậy, bước đi, đi tới nơi, không được dịch chuyển tức thời.
- Nhịp (beat) tiếp theo trong nguyên văn viết thẳng "nhân vật đã đứng ở cửa", nhưng không viết đi qua bằng cách nào → coi "đứng ở cửa" là trạng thái ban đầu mặc định của nhịp đó, cho phép chuyển vào bằng HARD CUT / đoạn mới; **không được tự ý thêm "đứng dậy, bước qua".**
- Nguyên văn ghi rõ hai người đổi chỗ → thực hiện theo đúng quá trình trong nguyên văn; nguyên văn không viết đổi chỗ → không được vì bố cục khung hình mà để hai người hoán đổi vị trí trong thế giới.
- Vị trí trái phải trên khung hình có thể thay đổi do đổi góc máy hợp lệ, nhưng vị trí trong thế giới không được thay đổi vô cớ.

### A5.4 Quy tắc trục (180° Axis Rule)

- Cùng một cuộc đối thoại liên tục mặc định duy trì trục 180° sẵn có;
- Nếu người dùng yêu cầu rõ ràng quay góc phản hồi (reverse shot) / vượt trục, hoặc cốt truyện cần đổi trục, phải dùng góc máy trung tính, di chuyển qua trục hoặc cảnh toàn thiết lập (establishing shot) để sự thay đổi không gian trở nên dễ hiểu;
- Cấm nhảy trục (jump axis) không báo trước;
- **"Không vượt trục" không đồng nghĩa với việc máy quay vĩnh viễn không thể đổi vị trí.**

### A5.5 Neo lại tọa độ khi chuyển cảnh / nhảy thời gian

Khi bối cảnh, thời gian, thời tiết hoặc nguồn sáng chính có sự thay đổi rõ ràng:
- Bối cảnh mới thiết lập lại tọa độ thế giới, tọa độ khung hình, trục và ánh sáng;
- Không gượng ép kế thừa vị trí máy quay hoặc hướng ánh sáng của cảnh trước;
- Việc trang phục, vết thương, đạo cụ tùy thân của nhân vật có được kế thừa hay không sẽ quyết định theo tính liên tục thời gian của cốt truyện.

Cách làm này hỗ trợ được kịch bản đa bối cảnh dài 2–3 phút hoặc thậm chí lâu hơn, mà không khóa cứng quy tắc vị trí đứng của cảnh đầu tiên cho cả tập phim.

---

## A6. Tầng diễn xuất

### A6.1 Cảm xúc = sản phẩm phụ của hành vi
Không viết "anh ấy rất buồn", hãy viết anh ấy **đang làm gì**. Cảm xúc tiết lộ ra từ những sai lệch nhỏ nhặt trong hành động.

### A6.2 Đối tượng hướng tới của mục tiêu
Chỉ khi từ cốt truyện gốc của người dùng đã có thể nhìn thấy rõ mục tiêu của nhân vật, mới hệ thống nó thành mục tiêu có thể thực thi và hướng vào con người / đồ vật / nhiệm vụ cụ thể. **Không được vì sự trọn vẹn của diễn xuất mà tự suy diễn động cơ nhân vật, mục đích ẩn giấu hay ý đồ trong mối quan hệ.**

### A6.3 Ưu tiên trạng thái, nhưng hành động nhân quả then chốt phải giữ nguyên quá trình
Hành động nhân quả then chốt (cầm lấy / đặt xuống / rót chất lỏng / mở cửa / đổi tay / ngồi xuống / đứng dậy / di chuyển vị trí) không được nhảy cóc tức thời.

### A6.4 Vi biểu cảm phải có căn cứ từ cốt truyện gốc + trigger
Chỉ khi cốt truyện gốc đã tồn tại phản ứng/biểu hiện cảm xúc tương ứng, mới được phép viết vi biểu cảm, và phải viết thành `[Vi biểu cảm hữu hình của phản ứng đã có] + [Điều kiện kích hoạt trong nguyên văn]`. **Không được chỉ vì góc máy gần mà tự ý thêm các phản ứng mới như nhíu mày, mím môi, đỏ mặt, nuốt nước bọt, cười gượng, v.v.**

### A6.5 mask + crack (chỉ khi cốt truyện gốc hỗ trợ)
- **mask**: Chỉ sắp xếp lại trạng thái bề ngoài mà người dùng đã đưa ra, không tự ý gán cho nhân vật sự "ngụy trang".
- **crack**: Chỉ cụ thể hóa phản ứng đã có của người dùng thành một sơ hở hữu hình, không thêm phản ứng mới.
- Trong cùng một cảnh quay không nhồi nhét nhiều crack liên tiếp; khi cốt truyện gốc không có crack thì hoàn toàn có thể không dùng.

### A6.6 Điều chỉnh kênh diễn xuất tương thích (bắt buộc viết)

| Phạm vi nhìn thấy trong cảnh quay | Kênh diễn xuất chính |
|---|---|
| Nhìn thấy khuôn mặt | Ánh mắt + biến đổi cực nhỏ trên khuôn mặt |
| Chỉ nhìn thấy bàn tay | Lực nắm + nhịp điệu động tác + sự chạm |
| Nhìn thấy bóng lưng | Trọng tâm + vai cổ + nhịp thở |
| Nhìn thấy bàn chân | Dáng đi + sự chuyển dịch trọng lượng |
| Toàn cảnh toàn thân | Tư thế + sự chiếm lĩnh không gian |

**Chỉ viết kênh diễn xuất thực sự nhìn thấy được trong cảnh quay này.**

### A6.7 Thời điểm tương đối giữa phản ứng và lời thoại
Phản ứng có thể bắt đầu trước khi lời thoại của đối phương kết thúc, nhưng phải có từ kích hoạt/hành động kích hoạt rõ ràng; không nên quy định máy móc "mọi phản ứng đều đợi nói xong hết lời thoại" hay "mọi phản ứng đều diễn ra trước".

### A6.8 Bùng nổ kiểu kiềm chế
Cảm xúc mạnh có thể lược bỏ bớt **phần tô điểm diễn xuất do AI tự thêm vào**, ví dụ bớt đi một cái nhíu mày thêm thắt, bớt một tiếng thở dài thừa thãi; **không được xóa, thay thế hoặc trì hoãn hành động/đối thoại/phản ứng trong cốt truyện gốc của người dùng.** Có thể dùng biên độ nhẹ hơn, sự kiện diễn xuất ngắn hơn để thể hiện sự kiềm chế, nhưng bản thân sự kiện cốt truyện phải tồn tại nguyên vẹn.

### A6.9 Số lượng sự kiện vi biểu cảm (tham chiếu giới hạn trên, không phải định mức tối thiểu)
- Đoạn ≤15s: Thường không quá 1–2 vi phản ứng sẵn có trong cốt truyện gốc
- Đoạn 16–30s: Thường không quá 2–3 vi phản ứng sẵn có trong cốt truyện gốc

**0 cái là hoàn toàn được phép. Không được vì muốn đủ số lượng mà thêm mới vi biểu cảm.** Nếu cảnh quay chỉ thấy tay/bóng lưng, tuyệt đối không gượng ép viết vi biểu cảm khuôn mặt.

---
## A7. Chuyển động máy quay và nối tiếp giữa các phân đoạn

### A7.1 Đường cong cảm xúc

```text
Thấp ──→ Trung bình ──→ Cao ──→ Giải tỏa
Khởi đầu    Áp lực      Đỉnh điểm   Lắng xuống
```

Đường cong cảm xúc được ghi nhận theo trình tự thời gian của kịch bản gốc, không được dùng để sắp xếp lại cốt truyện.

### A7.2 Vị trí cảm xúc → Chuyển động máy quay
Đỉnh điểm có thể chia thành ba loại: nội tâm, đảo ngược thông tin và hành động bên ngoài; chuyển động máy quay bắt buộc phải tuân theo phong cách do người dùng chỉ định, không được tự động đẩy máy lại gần hoặc tự động cắt sang đại đặc tả chỉ vì đang ở “đỉnh điểm”.

### A7.3 Quy tắc nối tiếp giữa các phân đoạn (ưu tiên tạo độc lập)

**Phạm vi đánh giá: chỉ xét “cảnh cuối của phân đoạn N” và “cảnh đầu của phân đoạn N+1”.**

Thuộc tính cảnh quay chia làm ba nhóm:
- **Chủ thể quay**: hai người / một người / cục bộ / cảnh trống / nhóm đông
- **Cỡ cảnh**: toàn cảnh / trung cảnh / cận cảnh / đặc tả / đại đặc tả
- **Góc máy**: chính diện / góc nghiêng / phía sau / qua vai / góc cao / góc thấp

Để tránh hai phân đoạn tạo độc lập trông giống như khung hình nối tiếp bị lỗi tại điểm cắt dựng, việc nối tiếp giữa các phân đoạn mặc định phải đáp ứng ít nhất một trong các điều kiện sau:
1. Loại chủ thể quay khác nhau;
2. Độ chênh cỡ cảnh ≥ 2 nấc;
3. Độ chênh góc quay ≥ 90°.

Khi không đáp ứng cả ba điều kiện, chỉ được phép điều chỉnh **chủ thể quay/cỡ cảnh/góc máy/bố cục** của cảnh đầu phân đoạn tiếp theo, tuyệt đối không được thay đổi sự kiện kịch bản gốc, thực tế vị trí nhân vật, hành động, đạo cụ hoặc lời thoại tương ứng với cảnh đầu đó.

**Khuyến nghị:**
- Trung cảnh hai người → Đặc tả một người/cục bộ
- Trung cảnh hai người → Cảnh trống
- Trung cảnh một người → Trung cảnh hai người
- Đặc tả cục bộ → Trung cảnh hai người
- Cảnh trống → Trung cảnh hai người
- Trung cảnh góc nghiêng một người → Đặc tả chính diện một người

**Rủi ro cao:**
- Cùng chủ thể + cùng cỡ cảnh + góc máy gần giống nhau nối trực tiếp qua phân đoạn
- Cùng một động tác tay cắt ghép cứng giữa hai phân đoạn tạo độc lập

Lưu ý: Không tồn tại bộ quy tắc thứ hai kiểu “cấm tuyệt đối cục bộ → cục bộ” mâu thuẫn với ba điều kiện trên. Nếu chủ thể/cỡ cảnh/góc máy đã tạo được sự khác biệt đủ lớn thì vẫn có thể dùng; nhưng vẫn phải đảm bảo tính liên tục dễ hiểu cho người xem.

### A7.4 Cắt dựng liên tục động tác

Kỹ thuật match-on-action cho cùng một động tác chưa hoàn thành **ưu tiên chỉ đặt trong cùng một phân đoạn tạo**:
- Khung hình cuối của cảnh A đang thực hiện dở động tác;
- HARD CUT;
- Khung hình đầu của cảnh B tiếp tục hoàn thành động tác đó.

Khi chuyển qua phân đoạn tạo khác, ưu tiên để phân đoạn trước hoàn thành động tác, phân đoạn sau bắt đầu lại từ “trạng thái ổn định sau khi hoàn thành động tác” để giảm sự đứt gãy liên tục giữa các lần tạo của mô hình.

### A7.5 Bảng điều hướng phong cách

| Phong cách | Chuyển động máy quay | Diễn xuất | Ánh sáng | Âm thanh |
|---|---|---|---|---|
| **Tiết chế** | Chủ yếu máy tĩnh / tại đỉnh điểm cũng có thể giữ nguyên không di chuyển | Cảm xúc bộc lộ qua sự sai lệch nhỏ trong hành động | Ánh sáng tự nhiên / độ tương phản thấp | Âm thanh môi trường làm chủ đạo |
| **Hồi hộp** | Chủ yếu máy quay ổn định / khi cần thiết có thể cắt phản cảnh đột ngột | Chênh lệch thông tin làm cốt lõi / phản ứng có thể chậm nửa nhịp | Bóng đổ gắt / ánh sáng ngược nghiêng | Sự im lặng có thể hiệu quả hơn âm nhạc |
| **Hài kịch** | Máy tĩnh / khung hình toàn cảnh cố định thường phát huy hiệu quả | Nhân vật diễn nghiêm túc, sự tương phản tạo ra nét hài hước | Ánh sáng đều, bình thường | Âm thanh môi trường làm chủ đạo |

Khi người dùng đã có phong cách rõ ràng, phong cách của người dùng được ưu tiên ở mức cao nhất.

---

## A8. Kiểm tra tính liên tục xuyên phân đoạn (xác định mối liên hệ trước, kiểm tra đối chiếu sau)

A7.3 là **nguồn quy tắc duy nhất cho việc chuyển đổi loại cảnh quay giữa các phân đoạn**; A8 chỉ phụ trách tính liên tục của nhân vật, đạo cụ, môi trường và các trạng thái kéo dài. **Không được gượng ép nối mọi phân đoạn tạo liền kề thành cùng một không gian liên tục. Phải xác định trước xem hai phân đoạn có thực sự tồn tại quan hệ liên tục hay không, sau đó mới quyết định sẽ kế thừa những gì.**

### A8.1 Xác định trước quan hệ liên tục của các phân đoạn liền kề

Đối với mỗi cặp `trạng thái cuối phân đoạn N → trạng thái đầu phân đoạn N+1`, nội bộ chỉ gắn nhãn một trong ba loại sau:

1. **Liên kết liên tục**: Cùng địa điểm, cùng dòng thời gian liên tục, hoặc kịch bản gốc nêu rõ là “tiếp tục / ngay sau đó / nối tiếp / cùng một lượt đối thoại / cùng một chuỗi hành động”, trạng thái đầu của phân đoạn sau phụ thuộc vào trạng thái cuối của phân đoạn trước.
2. **Liên kết trạng thái cục bộ**: Bối cảnh hoặc thời gian đã thay đổi, nhưng kịch bản gốc yêu cầu rõ ràng một số trạng thái kéo dài vẫn tiếp tục tồn tại, ví dụ cùng một món đạo cụ mang theo người, trang phục bị rách hỏng, vết thương, độ ẩm, vết bẩn, lượng sản phẩm còn lại, v.v. Lúc này chỉ kế thừa những trạng thái kéo dài đó, **không gượng ép kế thừa vị trí nhân vật, vị trí máy quay hay vị trí trái/phải trong khung hình của cảnh trước**.
3. **Không có liên kết liên tục / Neo lại từ đầu**: Bối cảnh, thời gian hoặc đơn vị tự sự đã chuyển đổi, và phân đoạn sau không phụ thuộc vào vị trí nhân vật hay trạng thái cuối của đạo cụ ở phân đoạn trước. Lúc này chỉ kiểm tra trạng thái khởi đầu, hành động và trạng thái kết thúc của chính phân đoạn hiện tại xem có hợp lý hay không; vị trí nhân vật, góc máy, ánh sáng được thiết lập lại theo phân đoạn hiện tại.

Căn cứ xác định chỉ lấy từ chỉ thị rõ ràng mới nhất của người dùng, kịch bản gốc và các trạng thái đã được xác nhận. **Không được tự ý bịa thêm mối liên kết chỉ để “làm cho nó khớp nối được với nhau”.** Nếu kịch bản gốc đưa ra trực tiếp trạng thái đã an bài mới cho phân đoạn tiếp theo mà không có quá trình chuyển tiếp, thì theo A0.1.4 coi trạng thái đó là trạng thái khởi đầu mới, có thể vào bằng HARD CUT / khối thời gian mới, không tự bổ sung tiền sử di chuyển hay trao nhận.

### A8.2 Kiểm tra đối chiếu quan hệ vị trí nhân vật (bắt buộc với các phân đoạn có liên kết liên tục)

Đối với mỗi nhân vật thực sự có liên kết liên tục, nội bộ duy trì một chuỗi trạng thái ngắn gọn:

`Vị trí tuyệt đối/tư thế đầu phân đoạn → Hành động kịch bản gốc → Vị trí tuyệt đối/tư thế cuối phân đoạn → Vị trí tuyệt đối/tư thế khởi đầu của phân đoạn tiếp theo`

Tối thiểu phải đối chiếu:
1. **Vị trí trong không gian thực**: Vị trí tương đối so với cửa ra vào, bàn, cửa sổ, hành lang, xe cộ, đồ nội thất cố định và các điểm mốc khác có nhất quán không;
2. **Quan hệ tương đối giữa các nhân vật**: Ai đang ở phía nào của ai, khoảng cách trước sau, có bị ngăn cách bởi bàn/cửa/quầy hay không — những quan hệ này có bị thay đổi vô cớ không;
3. **Trạng thái cơ thể**: Đứng / ngồi / ngồi xổm / nằm, hướng xoay của cơ thể, đối tượng mà nhân vật hướng về có liên tục không;
4. **Trạng thái bận của tay**: Nếu nhân vật đang cầm giữ đạo cụ then chốt, bàn tay nào/cả hai tay có vẫn đang bị động tác đó chiếm dụng không; nếu văn bản gốc chưa khóa tay trái hay tay phải và góc máy không yêu cầu thì không được tự ý chỉ định cứng, nhưng một khi đã xác định rõ để phục vụ thực thi thì không được đổi tay không có quá trình chuyển tiếp trong các cảnh quay liên quan;
5. **Trong khung hình và ngoài khung hình**: Việc cắt cúp khung hình hoặc đổi vị trí máy quay có thể khiến nhân vật chuyển từ trong khung hình sang ngoài khung hình, nhưng điều này không đồng nghĩa với việc nhân vật biến mất hoặc đổi chỗ trong không gian thực;
6. **Căn cứ di chuyển**: Khi vị trí có sự thay đổi, bắt buộc phải tương ứng được với các sự kiện di chuyển/đứng dậy/ngồi xuống/quay người đã có trong `E##` của kịch bản gốc, hoặc trạng thái khởi đầu mới được kịch bản gốc đưa ra trực tiếp; nếu không có căn cứ thì không được mượn việc cắt cảnh để khiến nhân vật dịch chuyển tức thời.

**Vị trí trái/phải trên khung hình có thể thay đổi do đổi góc máy hợp lệ, nhưng vị trí trong không gian thực không được thay đổi theo.** Khi quay phản cảnh, phải kiểm tra tọa độ không gian thực trước rồi mới tính lại tọa độ khung hình; nghiêm cấm việc ngầm dời chỗ nhân vật chỉ để giữ “luôn ở bên trái/phải khung hình”.

### A8.3 Kiểm tra đối chiếu chuỗi trạng thái đạo cụ (bắt buộc trong phân đoạn + xuyên phân đoạn liên tục)

Đối với các đạo cụ then chốt của kịch bản, sản phẩm và các vật nhỏ có tham gia vào hành động, nội bộ duy trì:

`Người cầm giữ / Tay sử dụng (nếu đã xác định rõ) / Vị trí tuyệt đối / Nhìn thấy được hay bị che khuất / Số lượng / Trạng thái đóng mở / Vật chứa bên trong hoặc mực chất lỏng / Vết bẩn độ ẩm hao mòn / Hành động trong phân đoạn này / Trạng thái cuối phân đoạn`

Quy tắc cứng:
- Một người trong chuỗi cảnh liên tục vốn đang cầm một cây bút, và trong kịch bản gốc không có các sự kiện như “đặt xuống / đưa ra / cất đi / làm rơi / rời khỏi khung hình”, thì ở khoảnh khắc tiếp theo **không thể bỗng dưng biến mất**;
- Nếu cảnh tiếp theo cắt mất bàn tay hoặc đạo cụ, hoặc bị cơ thể/đồ nội thất che khuất, thì cho phép trạng thái “tạm thời không nhìn thấy”, nhưng trạng thái trong không gian thực của nó vẫn được giữ nguyên, **không được hiểu “không quay trúng” thành “đạo cụ biến mất”**;
- Nếu chính bàn tay đang cầm vật đó ở cảnh tiếp theo vẫn nhìn thấy rõ ràng, mà không có sự kiện thay đổi trạng thái nào, thì đạo cụ đó phải tiếp tục nằm trong tay;
- Đạo cụ đã đặt xuống không thể tự nhiên quay lại trong tay mà không có quá trình cầm lên, đạo cụ đã giao cho B không thể ở cảnh tiếp theo lại xuất hiện đồng thời trên tay A;
- Số lượng, kích thước, hình dạng, màu sắc, cách thức đóng mở, mực chất lỏng, mức độ hao mòn và vết bẩn không được vô cớ nhân bản, phục hồi hoặc thay đổi;
- Việc đạo cụ đi vào hoặc rời khỏi mép khung hình không đồng nghĩa với việc trạng thái đạo cụ thay đổi, trừ khi trong kịch bản gốc thực sự có sự di chuyển.

### A8.4 Tính liên tục của bối cảnh và môi trường vật lý

Chỉ kiểm tra khi ở trạng thái “liên kết liên tục” hoặc “liên kết trạng thái cục bộ”:
- Trạng thái đóng mở cửa ra vào/cửa sổ, sự dịch chuyển đã xảy ra của ghế/bộ đồ ăn/đồ nội thất;
- Các trạng thái kéo dài như vệt nước trên sàn, vết bẩn, hư hại, khói sương, lượng thức ăn còn lại, v.v.;
- Hướng ánh sáng chính, thời gian trong ngày, thời tiết cũng như trạng thái bật/tắt của nguồn sáng thực tế;
- Trong gương, kính, bề mặt phản chiếu không được xuất hiện bản sao dư thừa mâu thuẫn với trạng thái nhân vật/đạo cụ hiện tại;
- Nhân vật và môi trường cố định không được xảy ra hiện tượng xuyên vật thể, xuyên tường hoặc vượt qua vật cản khép kín một cách vô căn cứ.

### A8.5 Giới hạn chỉnh sửa xuyên phân đoạn

Khi phát hiện vấn đề về tính liên tục, chỉ được phép:
- Chỉnh sửa xung đột câu chữ về tọa độ không gian thực/tọa độ khung hình;
- Chỉnh sửa mô tả xuất hiện trong khung hình/bị che khuất;
- Chỉnh sửa trạng thái cầm giữ, khả năng hiển thị và khóa trạng thái của đạo cụ then chốt;
- Điều chỉnh lượng nội dung cảnh quay đảm nhận, cỡ cảnh hoặc điểm cắt để hành động sẵn có dễ dàng thể hiện trọn vẹn hơn;
- Khi cần thiết, phân cảnh/chia lại phân đoạn tại **ranh giới `E##` đã có**.

**Nghiêm cấm thêm mới các hành động bắc cầu mà người dùng không viết như “đặt bút xuống / lại cầm lên / đi sang phía bên kia / lấy lại một cái khác” chỉ để sửa lỗi liên tục.** Nếu xung đột bắt nguồn từ chính kịch bản gốc, hãy đánh dấu “Xung đột văn bản gốc” theo A0.1.6, không tự ý sửa thành một câu chuyện khác.

**Không được viết “như trên” hoặc “tiếp nối vị trí đứng của phân đoạn trước”. Phân đoạn tiếp theo cần kế thừa bắt buộc phải viết lại kết quả kế thừa thành trạng thái khởi đầu tuyệt đối; phân đoạn không có quan hệ liên tục thì chỉ kiểm tra chính phân đoạn đó.**

---

## A9. Mẫu Prompt theo từng phân đoạn (định tuyến theo mô hình)

A9 chỉ định nghĩa **lớp vỏ bàn giao cuối cùng**, không làm thay đổi bất kỳ logic thực thi nào của A2–A8.

- Seedance 2.0 → Sử dụng A9.1
- Seedance 2.5 → Sử dụng A9.2

Nếu cách diễn đạt của A9 xảy ra xung đột với các quy tắc thực thi của A2–A8, A11–A12, thì lấy quy tắc thực thi làm chuẩn.

### A9.1 Mẫu Prompt phân đoạn cho Seedance 2.0 (Định danh tài sản + Prompt chính thức)

```text
═══════════════════════════════════════════
G0N｜Batch X / Phân đoạn N｜Mô hình mục tiêu: Seedance 2.0｜Thời lượng phân đoạn này: Xs｜Thời gian toàn cục: MM:SS–MM:SS
═══════════════════════════════════════════

## Định danh tài sản

### Nhân vật liên quan
Tên nhân vật｜Tổng quan trạng thái xuất hiện
- Cảnh N-1｜00:00–00:XX｜Chỉ thấy tay / Thực tế xuất hiện trong hình / Hoàn toàn ngoài khung hình……｜Nói / Không nói
- Cảnh N-2｜00:XX–00:XX｜……
(Danh tính + Điểm neo ngoại hình + Tọa độ không gian thực + Tọa độ khung hình + Trạng thái đặc biệt + Diễn xuất trọng tâm phân đoạn này + Yêu cầu diễn xuất + Nguyên văn lời thoại đồng bộ)

### Bối cảnh liên quan
Tên bối cảnh｜Thời gian
(Điểm neo bối cảnh + Vị trí, hướng và độ cao máy quay + Tiền cảnh, trung cảnh, hậu cảnh + Quan hệ không gian)

### Đạo cụ then chốt
Tên đạo cụ
(Vị trí tuyệt đối đầu phân đoạn + Hành động theo trục thời gian + Trạng thái cuối phân đoạn + Các mục cấm; chữ trên bao bì tuân theo A1.3)

─────────────────────────────────────────
【Prompt chính thức】

Tạo một đoạn phim ngắn điện ảnh người thật có tổng thời lượng chính xác là Xs.
(Phong cách hình ảnh / Mô tả tổng quan máy quay / Mô tả tổng quan nguồn sáng)

## Quan hệ không gian nhân vật
(Tọa độ không gian thực + Tọa độ khung hình · Hai lớp; nghiêm cấm chỉ viết “tiếp nối phân đoạn trước”)

## Cảnh N-1｜00:00–00:XX｜XXs｜Chủ thể + Cỡ cảnh + Góc máy
Máy quay và bố cục: ……
Khóa khung hình đầu: ……
Trục thời gian hành động: ……
Diễn xuất: ……
Vật lý: ……

## 00:XX｜HARD CUT

## Cảnh N-2｜00:XX–00:XX｜XXs｜Chủ thể + Cỡ cảnh + Góc máy
……

## Ánh sáng
(Hướng không gian thực của nguồn sáng chính + Hướng trên khung hình + Logic phơi sáng + Tính liên tục với phân đoạn trước/cảnh trước)

## Âm thanh
(Âm thanh môi trường thực tế + Nguyên văn đối thoại đồng bộ; có BGM hay không tuân theo yêu cầu của người dùng)

## Khóa thuận (Positive Lock)
(Vị trí tuyệt đối của nhân vật / Cầm giữ đạo cụ / Ánh nhìn / Trạng thái liên tục / Nhân vật không được xuất hiện trong cảnh này)

## Khóa văn bản (Text Lock)
Không phụ đề, không chữ hiển thị thêm trên màn hình, không chèn chữ hậu kỳ; chữ trên bao bì thực tế/biển hiệu chỉ giữ nguyên theo tài sản tham chiếu, không thêm mới, không viết lại, không vẽ lại.
```

### A9.2 Mẫu Prompt phân đoạn cho Seedance 2.5 (Cấu trúc Objective)

Sản phẩm bàn giao cuối cùng cho Seedance 2.5 sử dụng cấu trúc gọn nhẹ hơn và có thể đưa trực tiếp vào mô hình. **Không lặp lại cả bộ định danh tài sản A4 trước mỗi phân đoạn nữa.** Thông tin của A4 bắt buộc phải được nén sẵn vào trong `Reference binding`, `Immutable locks`, `Timeline`, `Preserve`.

#### A9.2.0 Cổng kiểm soát cứng về định dạng cuối cùng (Bắt buộc)

Khi mô hình mục tiêu là **Seedance 2.5**, bản bàn giao cuối cùng chỉ được phép sử dụng cấu trúc trường dữ liệu của mục A9.2 này. Ngoại trừ thông tin tiêu đề phân đoạn, các trường cấp cao nhất được phép chỉ bao gồm:
- `Objective`
- `Reference binding` (chỉ xuất hiện khi có tài sản tham chiếu thực tế; nếu không có tham chiếu thực tế thì lược bỏ cả mục này)
- `Immutable locks`
- `Target duration`
- `Timeline`
- `Visual direction`
- `Audio direction`
- `Preserve`
- `Avoid`

**Nghiêm cấm dùng trực tiếp bất kỳ bản nháp lập kế hoạch trung gian, mẫu của mô hình khác hoặc lớp vỏ không phải A9.2 làm bản bàn giao cuối cùng cho 2.5.** Ngoại trừ thông tin tiêu đề phân đoạn và các trường trong danh sách cho phép nêu trên, phần nội dung chính thức cuối cùng của 2.5 không được xuất hiện bất kỳ trường cấp cao nào khác, chương mục phân cảnh đánh số hay khối phân tích bổ sung nào.

Phần `Timeline` cuối cùng của 2.5 bắt buộc phải tuân theo A9.2.1, sử dụng các khối thời gian `【0:00-0:XX】` + ngôn ngữ tự nhiên liên tục. Nếu thực sự cần thay đổi cảnh quay, chỉ được lồng ghép vào trong ngôn ngữ tự nhiên của khối thời gian tương ứng, không được lập hệ thống đánh số cảnh quay riêng làm cấu trúc chính.

Nếu bản nháp nội bộ hoặc dữ liệu đầu vào từ bước trước sử dụng cấu trúc khác, bắt buộc chỉ coi đó là **tư liệu nguồn** chứ không phải mẫu cuối cùng: trước tiên phân tích giải mã theo A0–A8/A11, sau đó trước khi bàn giao phải sắp xếp lại vào đúng các trường thuộc danh sách cho phép của A9.2. Chỉ cần phần nội dung cuối cùng xuất hiện cấu trúc cấp cao nằm ngoài danh sách cho phép, sẽ bị kết luận là lỗi định dạng, **không được bàn giao và bắt buộc phải viết lại trực tiếp sang A9.2 ngay trong lượt này**.

```text
═══════════════════════════════════════════
G0N｜Batch X / Phân đoạn N｜Mô hình mục tiêu: Seedance 2.5｜Thời lượng phân đoạn này: Xs｜Thời gian toàn cục: MM:SS–MM:SS
═══════════════════════════════════════════

Objective:
Dùng 1–2 câu nêu rõ: vị trí của phân đoạn này trong toàn bộ tập phim, thời lượng/tỷ lệ khung hình/chất lượng hình ảnh tổng thể, và mục tiêu kịch tính cốt lõi mà phân đoạn này cần hoàn thành. Không thuật lại toàn bộ Timeline.

Reference binding:
- Tự động đọc và phân tích kịch bản, cảnh quay, hành động và nội dung hình ảnh của phân đoạn này, từ đó trích xuất các tài sản tham chiếu mà phân đoạn thực sự liên quan và cần gọi dùng, bao gồm ảnh nhân vật, ảnh bối cảnh, ảnh sản phẩm, ảnh đạo cụ, sơ đồ vị trí đứng, v.v.
- Thực hiện định danh đơn giản cho các tài sản đã trích xuất, chỉ cần nêu rõ đối tượng hoặc công dụng tương ứng của tài sản đó là được, ví dụ: “Tham chiếu nhân vật nam chính”, “Tham chiếu bối cảnh khách điếm”, “Tham chiếu bao bì sản phẩm”, “Tham chiếu đạo cụ dây đỏ”.
- Phàm là hình ảnh tham chiếu thực tế hoặc handle tài sản đã được người dùng cung cấp và phân đoạn này thực sự cần sử dụng, đều phải liệt kê từng mục một, đồng thời giữ nguyên ID node, handle tài sản hoặc ký hiệu trích dẫn khác của nó, không được sửa tên, viết tắt hay đánh số lại.
- Cùng một tài sản tham chiếu dù đã được sử dụng ở phân đoạn trước, chỉ cần phân đoạn này vẫn có liên quan thì bắt buộc phải trích xuất và liệt kê lại ở phân đoạn này; nghiêm cấm viết các cách diễn đạt lược bỏ như “như trên”, “tiếp tục dùng tham chiếu của phân đoạn trước”.
- Chỉ trích xuất các tài sản thực sự liên quan trong phân đoạn này, không đưa máy móc những tài sản không xuất hiện trong kịch bản hoặc khung hình của phân đoạn vào.
- Không cần giải thích chi tiết từng ảnh tham chiếu “kiểm soát cái gì / không kiểm soát cái gì”, chỉ cần định danh danh tính tài sản một cách ngắn gọn, rõ ràng là được.
- Nếu phân đoạn này không có bất kỳ ảnh tham chiếu thực tế, ID node hoặc handle tài sản nào, thì có thể lược bỏ toàn bộ mục này.
- Nghiêm cấm tự ý bịa đặt {{node/image-...}}, mã số tài sản, thẻ trích dẫn hoặc tư liệu tham chiếu không tồn tại dựa theo kịch bản.

Immutable locks:
- Chỉ viết những điều kiện bất biến sẽ ảnh hưởng trực tiếp đến độ ổn định khi tạo video: danh tính/trang phục nhân vật, vị trí không gian thực then chốt và quan hệ trái phải, logic ánh sáng của bối cảnh liên tục, trạng thái đạo cụ then chốt, cấu trúc sản phẩm, nguyên văn lời thoại và khẩu hình, các khóa ngoài khung hình cần thiết, v.v.
- Không chép lại toàn bộ kịch bản của phân đoạn.
- Khi bối cảnh liên tục chuyển qua phân đoạn khác, hãy viết lại trạng thái kết thúc của phân đoạn trước thành trạng thái khởi đầu tuyệt đối của phân đoạn này, không viết “tiếp nối phân đoạn trước”.

Target duration: X seconds

Timeline:
【0:00-0:XX】Dùng một đoạn tiếng Trung tự nhiên liên tục để mô tả khung hình thực sự nhìn thấy trong khối thời gian này: bối cảnh/vị trí đứng cần thiết, trạng thái xuất hiện hiện tại, cỡ cảnh hoặc cắt cảnh, trình tự hành động trước sau, phản ứng diễn xuất then chốt, lời thoại đồng bộ, thay đổi của đạo cụ then chốt và các chi tiết vật lý cần thiết. Viết như mô tả thành phẩm hoàn chỉnh, không tách thành các tiêu đề phụ như “Máy quay / Hành động / Diễn xuất / Lời thoại / Vật lý”.

【0:XX-0:XX】Tiếp tục dùng một đoạn ngôn ngữ tự nhiên liên tục để mô tả khung hình tiếp theo.

【0:XX-0:XX】Tiếp tục theo nhu cầu kịch bản; số lượng khối thời gian không cố định.

Visual direction:
Dùng 1 đoạn văn tự nhiên cô đọng để khái quát chất cảm quay phim tổng thể, ánh sáng, nhiệt độ màu, độ sâu trường ảnh, quan hệ thị giác giữa nhân vật/sản phẩm và chất cảm vật lý cần thiết. Chỉ viết những yêu cầu thị giác thực sự ảnh hưởng đến phân đoạn này.

Audio direction:
- Tiếng động vật lý / Âm thanh môi trường: ……
- Giọng nói đối thoại: ……
- Chỉ viết nhạc nền khi người dùng yêu cầu rõ ràng phải có nhạc nền; khi người dùng không yêu cầu, mặc định là “không có nhạc nền, chỉ giữ lại âm thanh đồng bộ thực tế và âm thanh môi trường”.

Preserve:
Dùng một dòng hoặc một đoạn văn ngắn tự nhiên liệt kê tạo hình nhân vật, điểm neo bối cảnh, cấu trúc sản phẩm, trạng thái đạo cụ then chốt, quan hệ không gian hoặc logic hành động bắt buộc phải giữ nguyên.

Avoid:
Dùng một dòng hoặc một đoạn văn ngắn tự nhiên liệt kê những vấn đề dễ xảy ra lỗi nhất và liên quan trực tiếp đến phân đoạn này; không nhồi nhét một chuỗi dài các từ phủ định chung chung.
```

#### A9.2.1 Cách viết Timeline (Bắt buộc)

`Timeline` bắt buộc phải tham khảo phong cách Prompt thành phẩm Seedance 2.5 mà người dùng thường dùng: **khối thời gian + mô tả khung hình bằng ngôn ngữ tự nhiên liên tục**.

Ví dụ minh họa đúng:

```text
Timeline:

【0:00-0:06】
Trong bối cảnh đã được xác định rõ ở kịch bản gốc, nhân vật A thực hiện hành động gốc của E01. Máy quay cắt từ cảnh thiết lập sang trung cảnh nhân vật A tùy theo nhu cầu; nếu nhân vật B ở nhịp này giữ nguyên ngoài khung hình theo văn bản gốc, thì viết rõ “nhân vật B giữ nguyên ngoài khung hình”. Chỉ bổ sung tư thế, sự tiếp xúc và phản hồi vật lý có thể nhìn thấy trực tiếp, không thêm mới các sự kiện không có trong kịch bản gốc như cầm lấy, mở nắp, di chuyển vị trí, v.v.

【0:06-0:12】
Nối tiếp E02–E03. Nhân vật A đọc lời thoại theo nguyên văn, nhân vật B thể hiện phản ứng sẵn có theo nguyên văn. Có thể viết phản ứng sẵn có thành hành động cụ thể nhìn thấy được, nhưng không được viết mở rộng “phản ứng” thành một hành vi kịch bản mới. Khi cần thiết có thể cắt sang cận cảnh hoặc đặc tả cục bộ, trình tự sự kiện kịch bản không thay đổi.

【0:12-0:18】
Nối tiếp E04. Nếu tại khung hình đầu của khối thời gian này kịch bản gốc đã quy định sẵn một đạo cụ đang nằm trong tay nhân vật, thì bắt đầu trực tiếp từ trạng thái đó, không truy ngược hay viết bù việc đạo cụ đã được cầm lên tay như thế nào. Máy quay chỉ chịu trách nhiệm thể hiện, không chịu trách nhiệm bổ sung tiền sử.
```

**Yêu cầu thực thi:**
- Mỗi khối thời gian thông thường là 1 đoạn văn tự nhiên, đủ thông tin là được.
- Số lượng khối thời gian quyết định tự nhiên theo kịch bản, không cố định là 3 hay 4 khối.
- Có thể viết trực tiếp “cắt sang cận cảnh nam chính / cắt sang đặc tả bàn tay / quay về trung cảnh hai người”, không cần thiết phải lập thêm mã số cảnh quay.
- Chỉ viết vị trí đứng, trái phải, trạng thái ngoài khung hình và tính liên tục có ảnh hưởng thực tế đến khối thời gian hiện tại, không lặp lại máy móc `Immutable locks`.
- Khi nhân vật không được phép xuất hiện, chỉ cần viết ngắn gọn “nữ chính giữ nguyên ngoài khung hình, không tự động đưa vào cảnh quay” là được.
- Lời thoại lồng trực tiếp vào vị trí xảy ra hành động tương ứng, không lặp lại thêm một lần nữa sau Timeline.
- Chi tiết vật lý chỉ viết những gì liên quan trực tiếp đến hành động hiện tại, như chất lỏng sóng sánh, vải áo tiếp xúc, bề mặt đạo cụ ẩm ướt, trọng lượng vật thể, phản hồi va chạm.
- Mỗi khối thời gian ưu tiên duy trì một chuỗi hành động rõ ràng, không nhồi nhét kín từng giây chỉ để chạy theo sự đầy đủ thông tin.
- **Trọng tâm mô tả là “khoảnh khắc này trong thành phẩm thực tế nhìn thấy gì”, không phải giải thích lại quy tắc.**
- Mọi hành động trong Timeline làm thay đổi nhân vật/đạo cụ/vị trí/số lượng/mối quan hệ/thông tin đều bắt buộc phải bắt nguồn từ nhịp gốc `E##` của A2.
- Không vì muốn “mượt hơn”, “đầy đủ hơn”, “có nhân quả hơn” mà bổ sung các hành vi không có trong kịch bản gốc như cầm lấy, đóng mở, rút ra, đưa cho, đứng dậy, đi lại, ngoái đầu, số lần sử dụng, tiêu hao đạo cụ, v.v.
- Nếu kịch bản gốc bắt đầu trực tiếp từ một trạng thái đã an bài, thì viết thẳng trạng thái đó; đừng truy vấn hoặc quay bù xem trước đó nó xảy ra như thế nào.
- Khi văn bản gốc dùng các danh xưng phiếm chỉ như “bố mẹ / phụ huynh / người lớn / ai đó”, Timeline phải giữ nguyên cách gọi phiếm chỉ tương tự, trừ khi chỉ thị rõ ràng mới nhất của người dùng đã chỉ định nhân vật cụ thể.

#### A9.2.2 Reference binding (Quy tắc cứng cho tài sản tham chiếu thực tế của 2.5)

- Tự động đọc kịch bản, cảnh quay, hành động và nội dung khung hình của phân đoạn này, chỉ trích xuất các tài sản tham chiếu thực tế mà **phân đoạn này thực sự liên quan và cần gọi dùng** như ảnh nhân vật, ảnh bối cảnh, ảnh sản phẩm, ảnh đạo cụ, sơ đồ vị trí đứng, ảnh động tác, v.v.
- Chỉ trích dẫn node tham chiếu, thẻ hình ảnh hoặc handle tài sản do người dùng cung cấp thực tế, và **giữ nguyên vẹn toàn bộ node / handle**; nghiêm cấm đổi tên, viết tắt, đánh số lại hoặc tự bịa ra trích dẫn không tồn tại dựa theo kịch bản.
- Mỗi tham chiếu thực tế liệt kê thành một dòng riêng, áp dụng cách viết “**Node / handle thực tế: Định danh tài sản ngắn gọn**”; phần định danh chỉ nêu rõ đối tượng hoặc công dụng tương ứng của nó, ví dụ: “Tham chiếu nhân vật nam chính”, “Tham chiếu bối cảnh khách điếm”, “Tham chiếu bao bì sản phẩm”, “Tham chiếu đạo cụ dây đỏ”.
- Không yêu cầu triển khai giải thích dài dòng cho từng tấm ảnh về việc “kiểm soát cái gì / không kiểm soát cái gì”; nhưng ở bước xử lý nội bộ vẫn phải tuân thủ công dụng mà người dùng đã chỉ rõ, không được để ảnh nhân vật vượt quyền làm thay đổi vị trí đứng, để sơ đồ vị trí đứng ghi đè danh tính nhân vật, hay để ảnh bối cảnh tự ý mang thêm nhân vật hoặc đạo cụ vào cảnh.
- Khi người dùng nêu rõ “chỉ tham chiếu vị trí / chỉ tham chiếu trang phục / chỉ tham chiếu sản phẩm”, v.v., thì trong định danh ngắn gọn bắt buộc phải giữ lại giới hạn công dụng đó, ví dụ “Chỉ tham chiếu vị trí đứng”, “Chỉ tham chiếu trang phục”.
- **Mỗi phân đoạn tự bao hàm**: Tham chiếu đã sử dụng ở phân đoạn trước, nếu phân đoạn này vẫn cần đến thì bắt buộc phải liệt kê lại; nghiêm cấm viết “như trên”, “tiếp tục dùng tham chiếu của phân đoạn trước”.
- Chỉ liệt kê những tài sản mà phân đoạn này thực sự cần, không nhồi nhét máy móc kho tham chiếu của cả tập phim vào từng phân đoạn.
- Khi không có tham chiếu thực tế, lược bỏ toàn bộ mục `Reference binding`; nghiêm cấm giả mạo `{{Ref}}`, `{{node/image-...}}`, mã số tài sản hoặc tên tài sản không tồn tại.

#### A9.2.3 Immutable locks

Chỉ giữ lại những thông tin **không được phép trôi lệch**, ví dụ:
- Nam chính mặc áo trắng, nữ chính mặc áo đỏ;
- Nữ chính ở phía nam bàn/bên trái khung hình, nam chính ở phía bắc bàn/bên phải khung hình;
- Cấu trúc nắp bật màu xanh dương của sản phẩm;
- Một nhân vật nào đó giữ nguyên ngoài khung hình trong một khối thời gian cụ thể;
- Lời thoại nguyên văn không đổi từ, không nuốt chữ;
- Hướng ánh sáng và trạng thái đạo cụ của bối cảnh liên tục không bị đặt lại.

Không được viết tất cả hành động thành lock; những hành động có sự biến đổi trong Timeline nên để lại trong Timeline.

#### A9.2.4 Audio direction

- Người dùng yêu cầu rõ ràng có BGM / nhạc nền → viết theo yêu cầu của người dùng.
- Người dùng không yêu cầu → mặc định không có BGM, không có âm thanh gợi cảm xúc, chỉ giữ lại âm thanh môi trường thực tế, tiếng động vật lý và lời thoại đồng bộ.
- Không vì trong ví dụ từng xuất hiện nhạc nền mà biến nhạc nền thành hành vi mặc định của 2.5.

#### A9.2.5 Preserve / Avoid

`Preserve` và `Avoid` bắt buộc phải phục vụ cho việc thực thi của phân đoạn hiện tại:
- `Preserve` viết những tạo hình, không gian, sản phẩm, đạo cụ, logic hành động thực sự không được phép trôi lệch;
- `Avoid` viết những lỗi dễ xảy ra nhất khi tạo video ở phân đoạn hiện tại;
- Cả hai đều giữ ngắn gọn, không viết hàng chục thẻ từ khóa chung chung.

---
## A10. Cấu trúc xuất toàn phim

Kịch bản dài bắt buộc phải phân biệt đồng thời giữa “Quy hoạch toàn phim” và “Bàn giao lô hiện tại”. Tổng quan toàn phim tiếp tục dùng tiếng Trung; còn phần nội dung chính của từng đoạn tạo sinh sẽ được định tuyến tới A9.1 hoặc A9.2 theo mô hình mục tiêu.

```text
═══════════════════════════════════════════
Tổng quan toàn phim
═══════════════════════════════════════════
· Mô hình mục tiêu: Seedance 2.X
· Tổng thời lượng mục tiêu của người dùng: (Nghiêm ngặt / Tham khảo / Chưa chỉ định)
· Giới hạn cứng mỗi đoạn: 15s / 30s
· Số đoạn tối thiểu theo lý thuyết: ⌈Tổng thời lượng / Giới hạn mỗi đoạn⌉ (chỉ là cận dưới)
· Số đoạn thực tế toàn phim: X đoạn (xác định theo mật độ nội dung)
· Bảng đoạn toàn phim: G01 … GXX (gồm thời lượng từng đoạn + phạm vi thời gian toàn cục + nhịp cốt lõi)
· Phương án chia lô: Batch 1 = G01–G0X; Batch 2 = ……
· Lô xuất hiện tại: Batch X
· Các đoạn chờ bàn giao ở lô tiếp theo: GXX–GXX (nếu không có thì ghi “Không”)
· Bảng tổng hợp tài sản
· Bảng tổng hợp ảnh tham chiếu (chỉ áp dụng cho 2.5 và khi người dùng thực tế cung cấp ảnh tham chiếu): liệt kê nguyên trạng từng node ảnh / handle tài sản + mục đích sử dụng; dùng cho quy hoạch toàn phim, không thay thế Reference binding riêng của từng đoạn
· Bảng thay đổi bối cảnh / thời gian
· Trục thế giới của từng bối cảnh liên tục
· Đường cong cảm xúc theo trình tự thời gian gốc
· Thẻ nhịp then chốt
· Phong cách
· Bản đồ tiết tấu vận động máy quay
· Xung đột ràng buộc thời lượng (nếu không có ghi “Không”)
· Trạng thái bảo toàn nguyên tác kịch bản: nên là “Đạt”; nếu bản thân văn bản nguồn có chỗ trống/xung đột, chỉ đánh dấu vấn đề, không tự ý bù đắp tình tiết

─────────────────────────────────────────
Nếu mô hình mục tiêu là Seedance 2.0:
[G01] Dùng A9.1 “Định danh tài sản + Prompt chính thức”
[G02] Dùng A9.1
……

Nếu mô hình mục tiêu là Seedance 2.5:
[G01] Dùng trực tiếp kiến trúc Objective của A9.2, không lặp lại riêng cả khối định danh tài sản nữa
[G02] Dùng A9.2
……
─────────────────────────────────────────
```

**Quy tắc tập dài:** Ngay cả khi hiện tại chỉ bàn giao Batch 1, cũng phải quy hoạch trước các đoạn toàn cục tiếp theo và vị trí của lô hiện tại trong toàn phim, tránh việc mỗi lô lại cắt đoạn lại từ đầu dẫn đến trôi lệch logic trước sau.

**Quy tắc tinh gọn 2.5:** Tổng quan toàn phim chịu trách nhiệm giải thích “tại sao chia như vậy”; Prompt từng đoạn chịu trách nhiệm “đoạn này tạo sinh cụ thể như thế nào”. Không nhồi nhét lặp lại nội dung tổng quan vào từng `Objective` hoặc `Timeline` của 2.5.

---

## A11. Kiểm tra tính hợp lệ cấu trúc (giai đoạn chỉnh sửa cấu trúc duy nhất trước A12)

A11 chịu trách nhiệm cho các vấn đề cấu trúc “có tạo sinh được không, kịch bản có bị chèn ép làm hỏng không”; A12 chỉ đánh bóng câu chữ và tầng thể hiện.

### A11.1 Danh sách kiểm tra
- [ ] Đã thiết lập sổ cái kịch bản nguồn `E01 / E02 / E03...` và lấy chỉ thị rõ ràng mới nhất của người dùng / kịch bản gốc làm nguồn sự thật chưa?
- [ ] Mọi sự kiện làm thay đổi trạng thái kịch bản trong Timeline cuối cùng đều ánh xạ được tới một `E##` nào đó, không có hành động mới vô căn cứ chứ?
- [ ] Không thêm mới, xóa bỏ, thay thế, đổi chủ thể sở hữu hay đảo thứ tự bất kỳ sự kiện kịch bản nào của người dùng chứ?
- [ ] Không tự ý cụ thể hóa các nhân vật mơ hồ như “cha mẹ / phụ huynh / người lớn” thành bố/mẹ/người thứ hai chứ?
- [ ] Không vì tính liên tục mà truy nguyên nguồn gốc đạo cụ, bù thêm tiền sử như mở nắp/rút ra/cầm lấy/di chuyển vị trí chứ?
- [ ] Đã đăng ký toàn bộ nhịp nguyên tử theo đúng thứ tự nguyên văn, chứ không chỉ giữ lại 5 nhóm điểm then chốt chứ?
- [ ] Đường cong cảm xúc không bị dùng để sắp xếp lại kịch bản chứ?
- [ ] Số đoạn tối thiểu theo lý thuyết chỉ dùng làm cận dưới, không ép số đoạn thực tế phải bằng nó chứ?
- [ ] Mỗi đoạn ≤ giới hạn cứng mỗi đoạn của mô hình chưa?
- [ ] Tổng thời lượng các đoạn toàn phim phù hợp với tổng thời lượng nghiêm ngặt của người dùng; nếu không thể đồng thời đáp ứng, đã đánh dấu xung đột một cách tường minh chưa?
- [ ] Toàn bộ lời thoại có thể nói trọn vẹn theo tốc độ nói tự nhiên trong cửa sổ thời gian tương ứng không?
- [ ] Các hành động nối tiếp, phản ứng và khoảng dừng cần thiết đều có thời gian thực tế, không dựa vào dịch chuyển tức thời hay tốc độ nói nhanh bất thường chứ?
- [ ] Kịch bản dài đã có bảng đoạn toàn phim hoàn chỉnh trước rồi mới bàn giao theo dung lượng Batch chưa?
- [ ] Trạng thái xuất hiện khung hình của nhân vật ở A4 đã được quy hoạch theo trục thời gian và khớp với nội dung chính cuối cùng chưa?
- [ ] Đã phán định “liên kết liên tục / liên kết trạng thái cục bộ / không liên kết liên tục” cho từng cặp đoạn tạo sinh liền kề, không cưỡng ép kế thừa các đoạn không liên quan chưa?
- [ ] Vị trí thế giới, quan hệ tương đối, tư thế, hướng quay và trạng thái chiếm dụng tay của nhân vật ở tất cả các đoạn liên kết liên tục có thể chuyển từ trạng thái cuối đoạn trước sang trạng thái đầu đoạn sau mà không mâu thuẫn không?
- [ ] Toàn bộ đạo cụ then chốt đã hoàn tất kiểm tra chuỗi “người giữ / vị trí / số lượng / trạng thái / tính khả kiến”, không có sự biến mất, nhân bản, đổi tay, khôi phục hay dịch chuyển tức thời vô căn cứ chưa?
- [ ] Trạng thái đã thay đổi của cửa ra vào/cửa sổ, nội thất, vết bẩn, mực chất lỏng, hư hại, thời tiết và nguồn sáng trong bối cảnh có được kế thừa hợp lý ở các đoạn liên quan không?
- [ ] Đã thực hiện kiểm tra trước độ ổn định tạo sinh để tránh nhồi nhét đồng thời tương tác cơ thể/bàn tay/đạo cụ rủi ro cao, vận động máy quay phức tạp, che khuất và xung đột đa tham chiếu vào cùng một cảnh quay chưa?
- [ ] Nếu mô hình mục tiêu là 2.0, đã dùng A9.1 “Định danh tài sản + Prompt chính thức” chưa?
- [ ] Nếu mô hình mục tiêu là 2.5, đã dùng kiến trúc `Objective / Reference binding / Immutable locks / Target duration / Timeline / Visual direction / Audio direction / Preserve / Avoid` của A9.2 chưa?
- [ ] Nếu mô hình mục tiêu là 2.5, nội dung chính cuối cùng đã vượt qua cổng cứng định dạng A9.2.0 chưa: ngoài tiêu đề đoạn và các trường danh sách trắng A9.2, không có bất kỳ cấu trúc tầng cao nhất hay khối phân tích bổ sung nào khác?
- [ ] Nếu mô hình mục tiêu là 2.5, `Timeline` có chỉ dùng khối thời gian + ngôn ngữ tự nhiên liên tục, không tự lập hệ thống đánh số cảnh quay làm cấu trúc tổ chức chính không?
- [ ] Nếu người dùng đã cung cấp ảnh tham chiếu, mỗi đoạn liên quan của 2.5 đều đã liệt kê nguyên trạng node ảnh thực / handle tài sản cần thiết trong `Reference binding` riêng của mình chưa?
- [ ] `Reference binding` có chỉ liệt kê tài sản tham chiếu mà đoạn này thực sự cần và áp dụng “node thực / handle + định danh tài sản súc tích” không; các giới hạn mục đích mà người dùng nêu rõ như “chỉ vị trí đứng / chỉ trang phục / chỉ sản phẩm” có được giữ lại không?
- [ ] Đã tránh dùng “như trên / dùng tiếp ảnh tham chiếu của đoạn trước” để thay cho việc liên kết lại trong đoạn này chưa?
- [ ] `Timeline` của 2.5 có đúng là “khối thời gian + ngôn ngữ tự nhiên liên tục”, không bị thoái hóa thành một loạt tiêu đề nhỏ về máy quay/hành động/diễn xuất không?
- [ ] 2.5 đã tránh xuất lặp nguyên khối danh sách tài sản A4, mà nén thông tin cần thiết vào đúng các trường tương ứng chưa?
- [ ] Mỗi đoạn đều tự chứa tọa độ thế giới + tọa độ khung hình độc lập, thay vì ghi “như trên/tiếp nối đoạn trước” chứ?
- [ ] Việc kế thừa trạng thái bối cảnh liên tục và neo lại khi chuyển cảnh có chính xác không?
- [ ] Liên kết giữa các đoạn có đáp ứng A7.3 không?
- [ ] Dựng liên tục hành động có cố gắng giữ trong cùng một đoạn tạo sinh không?
- [ ] Lời thoại có sao chép nguyên văn không?
- [ ] Phụ đề hậu kỳ/chữ chèn đè có đảm bảo không giao cho mô hình tạo sinh không? Chữ trên tài sản thực thể có được xử lý theo A1.3 không?
- [ ] Khi không có kho tham chiếu mà tạo ảnh tham chiếu, ảnh đó có chỉ dùng làm Reference binding, ngoại hình được gắn nhãn là đề xuất thiết kế, và không vượt quyền kiểm soát vị trí đứng/ánh sáng/kịch bản không? (Bổ sung trường hợp hai mục A1.2)

### A11.2 Cơ chế chỉnh sửa hữu hạn (chống vòng lặp vô tận)

Nếu phát hiện vấn đề sau lần kiểm tra đầu tiên:
1. Tổng hợp toàn bộ các mục không đạt trong một lần;
2. **Chỉ thực hiện một vòng chỉnh sửa cấu trúc tập trung**; chỉnh sửa cấu trúc chỉ cho phép điều chỉnh ranh giới phân đoạn, sức chứa cảnh quay, ngân sách thời gian, cách thể hiện quay phim và thông tin khóa, **tuyệt đối không được sửa nội dung sự kiện, chủ thể thực hiện, đối tượng, số lượng, thứ tự hoặc lời thoại của bất kỳ `E##` nào**;
3. Sau khi chỉnh sửa, chỉ đối chiếu lại các mục bị ảnh hưởng và tính liên tục trực tiếp của chúng;
4. Sau đó bước vào kiểm toán bảo toàn nguyên tác kịch bản A11.3 và kiểm tra trước độ ổn định tạo sinh A11.4; sau khi toàn bộ đều đạt mới bước vào A12.

**Cấm đệ quy qua lại A11 ↔ A12.**

Nếu sau một vòng chỉnh sửa tập trung vẫn tồn tại xung đột cứng dạng “các yêu cầu của người dùng không thể đồng thời đáp ứng lẫn nhau” (ví dụ: nghiêm ngặt 30s nhưng lời thoại nguyên văn đọc tự nhiên đã vượt quá 30s), hãy giữ nguyên văn của người dùng và giải thích rõ trong mục “Tổng quan toàn phim | Xung đột ràng buộc thời lượng”, không tiếp tục tính toán lại vô hạn.

### A11.3 Kiểm toán bảo toàn nguyên tác kịch bản (bắt buộc làm trước khi vào A12)

Thực hiện một lần đối chiếu một chiều, không hiển thị sổ cái nội bộ cho người dùng:

1. Đọc theo thứ tự `E01 → E02 → ...` từ sổ cái kịch bản nguồn;
2. Xác nhận mọi `E##` đều xuất hiện trong một đoạn tạo sinh cuối cùng nào đó, và chủ thể thực hiện / đối tượng / lời thoại / thứ tự không thay đổi;
3. Quét ngược toàn bộ các hành động làm thay đổi trạng thái thế giới trong Timeline cuối cùng; nếu không tìm thấy `E##` nguồn, xóa bỏ hành động do AI tự thêm vào đó;
4. Quay phim, bố cục, cỡ cảnh, lấy nét, hệ quả vật lý trực tiếp của hành động sẵn có và âm thanh mô phỏng có thể không có `E##`, nhưng không được tạo ra sự kiện kịch bản mới;
5. Nếu sau khi xóa hành động do AI thêm vào mà nảy sinh thắc mắc “trạng thái từ đâu ra”, xử lý theo A0.1.4: lấy trực tiếp trạng thái do người dùng đưa ra làm trạng thái ban đầu của nhịp đó, không bù tiền sử;
6. Nếu bản thân văn bản nguồn có chỗ hổng hoặc mâu thuẫn, giữ nguyên chỗ hổng/mâu thuẫn và đánh dấu trong tổng quan toàn phim, không tự bịa cầu nối.

**Mục tiêu kiểm toán không phải là làm kịch bản mượt mà hơn, mà là xác nhận Prompt cuối cùng và kịch bản của người dùng là cùng một sự việc.**

### A11.4 Kiểm tra trước độ ổn định tạo sinh (giảm xác suất vỡ hình · Bắt buộc)

Mục này chỉ nhằm giảm thiểu rủi ro tạo sinh, **không thể cam kết đầu ra của mô hình tuyệt đối không bị lỗi vỡ hình**. Mục tiêu là loại bỏ trước gánh nặng Prompt dễ dẫn đến biến dạng nhân vật, lỗi bàn tay, đạo cụ biến mất/nhân bản, tan chảy cấu trúc khung hình và trôi lệch danh tính; không được lấy lý do “ổn định” để cắt bỏ tình tiết hay sửa đổi sự kiện.

#### A11.4.1 Các mục kích hoạt rủi ro cao

Khi bất kỳ cảnh quay nào xuất hiện các tình huống sau, đánh dấu là rủi ro cao và chủ động giảm độ phức tạp:
- Từ 3 chủ thể trở lên đồng thời di chuyển biên độ lớn, che khuất lẫn nhau hoặc phát sinh tiếp xúc;
- Hai tay/nhiều người đồng thời thao tác đạo cụ nhỏ, trao tay, cài cúc, rót chất lỏng, lau chùi và các tiếp xúc tinh vi khác, đồng thời lại yêu cầu vận động máy quay phức tạp;
- Các động tác cơ thể biên độ lớn như nhân vật quay người nhanh, ngồi xổm đứng lên, tiếp đất, mặc/cởi, nhiều người đổi vị trí xảy ra đồng thời với chi tiết bàn tay cận cảnh;
- Bố cục có gương, kính, phản xạ mạnh, vật chứa trong suốt, nhiều bóng đổ dễ làm nhân bản nhân vật/tay chân/đạo cụ;
- Bao bì sản phẩm, chữ nhỏ, ngón tay, chất lỏng hoặc kết cấu cơ khí vừa phải chuẩn xác ở khoảng cách gần, vừa phải di chuyển/xoay tốc độ cao;
- Cùng một cảnh quay đồng thời yêu cầu độ sâu trường ảnh cực nông, che khuất mạnh, vận động máy quay nhanh, tiếp xúc tinh vi và diễn xuất nhiều nhân vật;
- Đoạn này tham chiếu quá nhiều ảnh tham chiếu, và nhiều ảnh tồn tại xung đột tiềm ẩn đối với cùng một nhân vật, trang phục, cấu trúc bối cảnh hoặc hình thái sản phẩm;
- Bản thân Prompt tồn tại yêu cầu loại trừ lẫn nhau, ví dụ “nhân vật hoàn toàn cố định” đồng thời “đổi vị trí nhanh”, “tay luôn cầm bút” đồng thời “cùng cảnh đó tay không thực hiện một hành động khác”.

#### A11.4.2 Thứ tự giảm rủi ro

Khi gặp rủi ro cao, xử lý theo thứ tự sau cho đến khi Prompt không còn quá tải:
1. **Xóa bỏ kiểm soát không liên quan, không xóa kịch bản.** Xóa thuật ngữ ống kính/cảnh quay không ảnh hưởng đến cảnh này, từ khóa phủ định chung chung, chi tiết chất liệu không liên quan và tham chiếu vô dụng; chỉ giữ lại các khóa mà cảnh hiện tại thực sự cần.
2. **Đơn giản hóa máy quay trước.** Khi có tiếp xúc bàn tay/đạo cụ tinh vi, ưu tiên máy cố định hoặc một chuyển động êm mượt duy nhất; không chồng chéo đẩy/kéo (dolly), quay vòng (orbit), lia nhanh (whip pan), chuyển nét mạnh (rack focus) trong cùng một thời điểm.
3. **Để điểm tiếp xúc then chốt hiển thị trọn vẹn.** Với các hành động như trao tay, cầm lấy, lau chùi, đóng mở, hãy chọn cỡ cảnh có thể thấy đồng thời bàn tay và đạo cụ liên quan, tránh bị mép khung hình, cơ thể hoặc tiền cảnh che khuất hoàn toàn ngay tại điểm tiếp xúc quan trọng nhất.
4. **Giảm xung đột độ sâu trường ảnh.** Khi bàn tay, đạo cụ và bề mặt tiếp xúc then chốt đều phải nhận diện rõ, không dùng độ sâu trường ảnh cực nông làm mờ nhòe hoàn toàn một trong các phía.
5. **Hành động phức tạp và quay phim phức tạp không tranh giành cùng một thời điểm.** Nếu kịch bản nguồn cho phép tách cảnh, hãy phân bổ các tương tác phức tạp khác nhau sang các cảnh riêng tại ranh giới `E##` sẵn có; nếu kịch bản nguồn yêu cầu rõ ràng phải xảy ra đồng thời, hãy giữ nguyên đồng thời nhưng giảm chuyển động máy quay, chuyển động hậu cảnh và độ phức tạp diễn xuất không liên quan.
6. **Ảnh tham chiếu chỉ giữ lại những tấm đoạn này thực sự cần.** Nếu cùng một đối tượng có nhiều ảnh tham chiếu với mục đích khác nhau, hãy nêu rõ phạm vi từng ảnh; khi xung đột lẫn nhau thì xử lý theo A1.2.1, không để mô hình tự ý dung hợp.
7. **Thêm Avoid có định hướng cho đoạn rủi ro cao, thay vì chất đống từ khóa phủ định cho cả phim.** Có thể thêm theo rủi ro thực tế của cảnh này: không xuất hiện thêm cánh tay/ngón tay thừa, dính liền tay chân, trôi lệch danh tính khuôn mặt, nhân bản/biến mất đạo cụ, vật thể xuyên qua tay/xuyên qua bàn, xuyên thấu cơ thể (clipping), tan chảy hình khối, dư người trong gương phản chiếu, v.v.; nếu không có rủi ro này thì không thêm một cách máy móc.
8. **Chỉ khi vẫn quá tải mới phân cảnh/phân đoạn lại.** Chỉ được dùng ranh giới nhịp nguồn sẵn có, không xóa, không thêm mới, không đổi thứ tự, không thay đổi quan hệ xảy ra đồng thời.

#### A11.4.3 Tiêu chuẩn đạt độ ổn định

Xác nhận trước khi vào A12:
- Mỗi cảnh quay có nhiệm vụ quan sát chính rõ ràng;
- Số lượng nhân vật, tiếp xúc cơ thể, số lượng đạo cụ và nhân quả hành động có thể nhìn rõ trọn vẹn ở cỡ cảnh hiện tại;
- Máy quay không có các lệnh chuyển động mâu thuẫn lẫn nhau;
- Không tồn tại yêu cầu gương/phản xạ không cần thiết dễ kích phát lặp chủ thể;
- Reference binding không tranh giành cùng một chiều kích với nhau;
- Danh tính nhân vật chủ chốt, trang phục, cấu trúc sản phẩm và đạo cụ then chốt đều đã được khóa trong trường thích hợp;
- `Avoid` của các đoạn rủi ro cao chỉ nhắm vào rủi ro thực tế, không phải hàng chục từ khóa phủ định chung chung.

---

## A12. Tối ưu trước bàn giao (Đánh bóng cuối cùng · Thực thi một lần)

**A12 chỉ thực thi một lần.** Nó không phải vòng phân cảnh thứ hai, cũng không chịu trách nhiệm tính lại số đoạn, cắt lại nhịp hay quay ngược (rollback) về A11.

Tối ưu không phải viết lại, mà là kiểm tra khả năng thể hiện và tính khả thi thực thi của A12.1–A12.18 trên cấu trúc sẵn có. Phát hiện vấn đề diễn đạt thông thường thì sửa trực tiếp; phát hiện xung đột cứng cấp độ cấu trúc thì xử lý theo A12.19, không quay lại đệ quy.

### A12.1 Khóa khung hình đầu
Đối với khung hình đầu của mỗi cảnh quay, viết rõ theo các “mục áp dụng”:
- Cảnh này có nhân vật hay không; nếu không có người, ghi rõ “Cảnh trống, không có nhân vật”
- Nhân vật đứng / ngồi / ngồi xổm / nằm
- Vị trí trái/phải của nhân vật trong khung hình
- Khoảng cách tương đối giữa các nhân vật
- Hướng quay cơ thể
- Điểm rơi ánh nhìn ban đầu (khi kịch bản nguồn có đối tượng chú ý rõ ràng thì chép đúng theo đó; khi không có thì chỉ dùng điểm rơi trung tính không mang thông tin mới, không suy diễn sự hứng thú/thù địch/mập mờ mới)
- Trong tay cầm gì
- Đạo cụ then chốt đặt ở đâu
- Khoảng cách và độ cao máy quay
- Tiền cảnh / Trung cảnh / Hậu cảnh

Các mục không áp dụng thì không bịa đặt gượng ép.

### A12.2 Khóa xuất hiện khung hình thực thi theo từng cảnh quay
Lấy quy hoạch trạng thái trục thời gian nội bộ ở A4 làm chuẩn; ngay cả khi 2.5 không liệt kê riêng định danh tài sản, cũng bắt buộc phải thể hiện cùng ràng buộc xuất hiện khung hình đó trong Timeline / Immutable locks.

Nhân vật không được phép xuất hiện trong cảnh này, ghi tường minh:
- Hoàn toàn không vào khung hình;
- Không xuất hiện khuôn mặt / cơ thể / vai / bàn tay / hình phản chiếu / bóng đổ / bóng người ngoài vùng nét (chọn theo nhu cầu);
- Nếu chỉ có lời thoại đồng bộ ngoài khung hình, phải ghi rõ “chỉ có âm thanh”.

Đặc biệt là các cảnh góc nhìn chủ quan (POV), cảnh đặc tả bộ phận, cảnh qua vai (OTS), cảnh đơn nhân vật, tránh để mô hình tự động bù thêm một nhân vật khác.

### A12.3 Quang học: Viết kết quả nhìn thấy được, không phụ thuộc vào mã ống kính
- ❌ “85mm f/1.4”
- ✅ “Góc nhìn cảm giác chân dung tiêu cự ngắn, phối cảnh khuôn mặt tự nhiên, hậu cảnh xóa phông nhẹ”

Mã ống kính có thể dùng hỗ trợ, nhưng trọng tâm là kết quả hình ảnh cuối cùng.

### A12.4 Kiểm tra mâu thuẫn máy quay
Mỗi cảnh quay chỉ giữ lại một logic chuyển động máy quay chính.
- ❌ “Máy quay hoàn toàn cố định, đồng thời dịch ngang (truck) chậm rãi”
- ✅ “Máy quay cố định, chỉ thực hiện một lần chuyển nét cực chậm”

### A12.5 Quay phim né tránh trực diện (chỉ áp dụng cho phong cách tiết chế/hàm súc)
Khi phong cách của người dùng thuộc dạng tiết chế, hàm súc, có thể ưu tiên:
- Đặc tả (CU) bàn tay / cái cốc / sợi dây đỏ / mép sàn nhà
- Qua vai / bị cột che khuất / tiền cảnh mờ ngoài vùng nét
- Trung cảnh (MS) hai người / viễn cảnh cố định

Không áp dụng cưỡng ép điều này vào phim hành động, hài kịch cường độ cao, thử nghiệm sản phẩm hoặc các phong cách khác.

### A12.6 Diễn xuất: Hành vi chứ không phải cảm xúc trừu tượng
- ❌ “Anh ấy rất buồn”
- ✅ “Anh ấy vốn đang nâng cốc, động tác khựng lại khoảng 0.4 giây, sau đó tiếp tục uống”

Ưu tiên viết **phản ứng vốn đã tồn tại trong kịch bản nguồn** thành hành động nhìn thấy được. Ánh nhìn dừng lại / ngón tay siết chặt / cốc khựng lại / môi hé mở rồi khép lại / thay đổi nhịp thở / dịch chuyển trọng tâm chỉ được dùng khi nhất quán với phản ứng của kịch bản nguồn, không được dùng làm sự kiện diễn xuất mới do AI tự ý thêm vào.

### A12.7 Mật độ vi biểu cảm
Mỗi nhân vật trong mỗi cảnh quay thường có 0–2 sự kiện vi biểu cảm rõ ràng. Khi máy quay không nhìn thấy khuôn mặt, không viết phản ứng khuôn mặt.

### A12.8 Cụ thể hóa mục tiêu ánh mắt
Chỉ khi kịch bản nguồn đã viết rõ nhân vật đang nhìn ai đó/vật gì đó/hướng nào đó thì mới viết cụ thể mục tiêu. Nếu nguyên văn không có đối tượng chú ý, không được tự ý chọn một mục tiêu mang ý nghĩa kịch bản.

Trình tự hành vi tự nhiên có thể viết thành “mắt chuyển động trước → đầu xoay theo sau”, nhưng chỉ dùng để thể hiện động tác nhìn sang đã có trong nguyên văn, không thêm mới một lần nhìn.

### A12.9 Tránh đồng bộ máy móc ở động tác hai người
Nếu bản thân kịch bản nguồn có chứa hai hành động sẵn có có thể diễn ra song song nhưng không khóa đồng bộ chính xác, có thể làm lệch nhịp nhẹ trên tiền đề không thay đổi thứ tự sự kiện và quan hệ nhân quả. **Không được vì muốn “tự nhiên” mà thêm hành động mới cho bất kỳ nhân vật nào, trì hoãn sự kiện then chốt hoặc thay đổi quan hệ đồng thời vốn được nêu rõ.**

### A12.10 Chuỗi nhân quả hành động
Ưu tiên tổ chức **các nhịp nguồn sẵn có** thành chuỗi nhân quả rõ ràng; nếu nguyên văn của người dùng thực sự chứa nhiều hành động, thì giữ lại toàn bộ, chỉ phân bổ về mặt sức chứa cảnh quay, không được vì nguyên tắc “mỗi cảnh một hành động cốt lõi” mà xóa bỏ bất kỳ sự kiện nguồn nào. Các hành động trang trí do AI tự thêm vào phải xóa bỏ.

### A12.11 Tính liên tục của đạo cụ (trong đoạn + liên đoạn có liên quan)

Đối với mỗi đạo cụ then chốt, tối thiểu phải kiểm tra: **người giữ, tay sử dụng (nếu đã rõ), vị trí tuyệt đối, trạng thái khả kiến/che khuất, số lượng, hướng quay, đóng/mở, mực chất lỏng/vật chứa bên trong, hao mòn, vết bẩn/độ ẩm, hướng đi ở cuối đoạn**.

- Trong nội bộ đoạn, quét theo từng khối thời gian “trạng thái đầu → hành động kịch bản nguồn → trạng thái cuối”; các đoạn liên kết liên tục tiếp tục so sánh trạng thái cuối đoạn trước với trạng thái đầu đoạn sau theo A8.3.
- Một cây bút nếu vẫn đang được nhân vật cầm, và không có `E##` nguồn tương ứng với việc đặt xuống, trao đi, cất vào hoặc làm rơi, thì khoảnh khắc tiếp theo không thể biến mất vô cớ.
- Cảnh tiếp theo do cắt khung hình (crop) hoặc bị che khuất nên không quay trúng đạo cụ, không đồng nghĩa với việc đạo cụ đã biến mất; trạng thái thế giới vẫn tiếp tục được giữ nguyên.
- Nếu cùng một bàn tay đó vẫn nhìn thấy rõ ràng mà đạo cụ biến mất không rõ nguồn gốc, thì coi là lỗi tính liên tục; nếu cả tay và đạo cụ đều nằm ngoài khung hình, chỉ ghi nhận “vẫn do nhân vật đó giữ/vẫn ở vị trí cũ”, không tự ý thay đổi trạng thái.
- Đạo cụ đã đặt xuống không thể tự quay lại tay mà không có quá trình; vật đã giao cho B không thể đồng thời lại xuất hiện trong tay A; số lượng không thể tăng giảm vô cớ.
- Khi văn bản nguồn chưa chỉ định tay trái/tay phải và cảnh quay không cần thiết thì không cưỡng ép khóa tay; một khi Prompt đã xác định rõ một bên tay nào đó để thực thi, thì trong các cảnh liên tục có liên quan không được đổi tay mà không có quá trình.

Cấm khôi phục hoặc đặt lại (reset) vô cớ: cốc đã uống bỗng đầy lại, vết bẩn đã lau bỗng nguyên vẹn lại, cánh cửa đã mở tự đóng lại không có hành động, đạo cụ hư hỏng tự động lành lặn, vật phẩm đã tiêu hao khôi phục lại số lượng.

### A12.12 Tính chân thực vật lý
Trọng tâm kiểm tra quán tính chất lỏng, nếp gấp vải vóc, tiếp xúc giữa tay và đạo cụ, trọng lượng vật thể, rung động mặt bàn, phản hồi va chạm, khúc xạ/phản xạ kính, v.v.

### A12.13 Tính nhất quán ánh sáng
Cùng một bối cảnh liên tục phải giữ nguyên hướng ánh sáng chính (key light), nhiệt độ màu và logic phơi sáng. Khi chuyển cảnh/nhảy thời gian thì thiết lập lại theo A5.5, không cưỡng ép kế thừa.

Cấm việc chỉ vì tình tiết quan trọng mà đột ngột thêm đèn viền (rim light), tăng ánh sáng mắt (catchlight) hoặc thay đổi độ phơi sáng, trừ khi phong cách của người dùng yêu cầu rõ ràng.

### A12.14 Âm thanh
Mặc định chỉ giữ lại lời thoại đồng bộ thực tế và âm thanh môi trường/động tác. Việc có tồn tại BGM, nhạc nền, hiệu ứng âm thanh cảm xúc hay không sẽ lấy yêu cầu của người dùng làm chuẩn; nếu người dùng không yêu cầu thì không tự động thêm vào, mặc định không có nhạc nền.

### A12.15 Nguyên văn lời thoại + Thời lượng
Lời thoại do người dùng cung cấp bắt buộc phải:
- Sao chép nguyên văn
- Không sửa từ / không đổi cấu trúc câu / không thêm trợ từ ngữ khí / không lặp lại / không ứng biến

A12 **không được** giải quyết vấn đề không nhét vừa lời thoại bằng cách “tăng tốc độ nói”; loại vấn đề này phải đã được xử lý ở A11. A12 chỉ tinh chỉnh diễn đạt mô tả khoảng dừng mà không làm thay đổi cấu trúc.

### A12.16 Ưu tiên khóa thuận (Positive Lock)
Ưu tiên viết trạng thái có thể thực thi:
- “Nhân vật A luôn nằm ở bên trái khung hình trong suốt cảnh này”
- “Cái cốc do tay phải nhân vật A cầm giữ”
- “Nhân vật B hoàn toàn ở ngoài khung hình trong cảnh này”

Sau đó mới bổ sung các mục cấm cần thiết.

### A12.17 Khóa văn bản (Text Lock)
Mặc định viết:
- Không phụ đề
- Không chữ bổ sung trên màn hình
- Không tiêu đề hậu kỳ/thẻ chú thích/chữ chèn đè UI/watermark

Nếu cảnh quay có chứa chữ trên tài sản thực thể như bao bì sản phẩm, biển hiệu, thư từ:
- Có ảnh tham chiếu → giữ nguyên tài sản tham chiếu, không thêm mới, không viết lại, không vẽ lại chữ;
- Không yêu cầu mô hình tạo sinh thêm “chữ mới rõ nét chính xác”;
- Chỉ khóa từng chữ một khi người dùng yêu cầu rõ ràng chữ phải đọc được.

### A12.17.1 Tính toàn vẹn liên kết ảnh tham chiếu (Seedance 2.5)
Khi người dùng cung cấp ảnh tham chiếu, A12 chỉ kiểm tra xem liên kết đã đầy đủ và mục đích sử dụng đã rõ ràng chưa, không được thay thế, xóa, gộp hoặc tự ý thêm mới ảnh tham chiếu trong giai đoạn tối ưu.

- Mỗi đoạn liên quan đều bắt buộc phải giữ lại node tham chiếu thực / handle tài sản mà đoạn đó cần;
- Không được xóa khỏi đoạn tiếp theo chỉ vì “đoạn trước đã liên kết rồi”;
- Không được mở rộng “chỉ tham chiếu vị trí đứng” thành tham chiếu ngoại hình nhân vật;
- Không được đưa phông nền, nhân vật lạ hoặc đạo cụ thừa trong ảnh tham chiếu nhân vật vào kịch bản;
- Không được viết lại phần chữ phức tạp trong ảnh tham chiếu sản phẩm thành nội dung bao bì mới.

### A12.18 Giới hạn thống nhất thêm theo nhu cầu
Có thể chọn dùng theo dự án hiện tại:
- Không thêm nhân vật / đạo cụ / lời thoại / hành động kịch bản
- Không vượt trục vô cớ / không hoán đổi vị trí nhân vật mà không có quá trình
- Không dựng cắt nhanh kiểu MV
- Không bù sáng / làm mịn da kiểu quảng cáo khi không có căn cứ phong cách
- Không phóng đại độ sâu trường ảnh / không dùng chuyển động chậm (slow motion) thiếu tự nhiên

**Không dán một cách máy móc các giới hạn không liên quan đến cảnh quay hiện tại.**

### A12.18.1 Kiểm toán tính liên tục cuối cùng và rủi ro lộ lỗi (raccord/sạn hình) (bắt buộc trước khi bàn giao)

Sau khi A12 hoàn tất đánh bóng câu chữ và trước khi xuất kết quả cuối cùng, thực hiện thêm một lần **kiểm toán một chiều**, không quay lại A11, không kích hoạt vòng A12 thứ hai:

1. **Thiết lập ảnh chụp trạng thái đầu / cuối của mỗi đoạn**: vị trí thế giới, tư thế, hướng quay, trạng thái xuất hiện khung hình, trạng thái chiếm dụng tay của nhân vật; người giữ/vị trí/số lượng/trạng thái của đạo cụ then chốt; trạng thái duy trì của cửa ra vào/cửa sổ/nội thất/vết bẩn/nguồn sáng trong bối cảnh.
2. **Chỉ so sánh các cặp đoạn được A8 phán định là “liên kết liên tục / liên kết trạng thái cục bộ”**. Các đoạn liền kề không có quan hệ liên tục thì không cưỡng ép so sánh vị trí nhân vật, chỉ kiểm tra xem bản thân đoạn đó có hợp lý hay không.
3. **Kiểm tra lỗi lộ nhân vật**: dịch chuyển tức thời vô căn cứ, đổi bên vô căn cứ, đứng↔ngồi không có quá trình, cùng một nhân vật tại cùng một vị trí thế giới bị lặp thành hai người, trong khung hình/ngoài khung hình mâu thuẫn với mô tả góc đặt máy.
4. **Kiểm tra lỗi lộ đạo cụ**: biến mất vô căn cứ, nhân bản, đổi tay, quay lại tay, thay đổi số lượng, đặt lại đóng/mở, khôi phục mực chất lỏng/vết bẩn/hư hại; đặc biệt kiểm tra trường hợp “giây trước vẫn đang cầm, giây sau cùng bàn tay đó nhìn rõ mồn một nhưng lại trống không”.
5. **Kiểm tra lỗi lộ không gian**: nội thất cố định bị xê dịch, trạng thái cửa ra vào/cửa sổ nhảy cóc, nhân vật xuyên tường/xuyên bàn, vật thể xuyên tay, tỷ lệ giữa nhân vật và bàn ghế biến đổi đột ngột, trong phản xạ/ảnh gương xuất hiện thêm nhân vật hoặc đạo cụ không tồn tại.
6. **Kiểm tra rủi ro vỡ hình khi tạo sinh**: các cảnh quay rủi ro cao đã được giảm vận động máy quay, che khuất, độ sâu trường ảnh, tiếp xúc đồng thời và xung đột tham chiếu theo A11.4 chưa; đã thêm Avoid có định hướng cần thiết nhắm vào rủi ro thực tế của cảnh này chưa.
7. **Phúc tra bảo toàn nguyên tác kịch bản**: mọi chỉnh sửa chỉ được phép thay đổi cách thể hiện quay phim, thông tin khóa, mô tả che khuất/khả kiến và sức chứa cảnh quay; không được thêm mới các hành động bắc cầu như “đặt bút xuống”, “cầm lại bút”, “đi về chỗ cũ” để che đậy lỗi raccord.

Nếu lỗi phát hiện là mâu thuẫn do chính bản nháp AI gây ra, chỉnh sửa trực tiếp ngay trong lần A12 này cho nhất quán với trạng thái đã xác nhận; nếu phát hiện bản thân kịch bản nguồn có mâu thuẫn, giữ nguyên văn và đánh dấu “Xung đột văn bản nguồn” trong tổng quan toàn phim.

**Mục này là kiểm toán rủi ro lỗi raccord/sạn hình ở phía Prompt, không đồng nghĩa với việc video tạo sinh thực tế đã không có lỗi. Video thực tế có xuất hiện thừa tay thừa ngón, dính liền chi thể, biến đổi khuôn mặt nhân vật, đạo cụ chớp hiện/biến mất, xuyên mô hình, lỗi phản chiếu gương hay không thì bắt buộc phải nghiệm thu kết quả riêng khi tệp media thực sự đọc được.**

### A12.19 Ranh giới tối ưu và điều kiện dừng (chống vòng lặp vô tận)

A12 không được phép thay đổi:
- Lời thoại nguyên văn của người dùng
- **Hành động, phản ứng, số lượng sự kiện, chủ thể thực hiện, đối tượng chịu tác động, đạo cụ, thông tin và quan hệ nhân quả của bất kỳ `E##` nào trong kịch bản nguồn**
- **Cấp độ danh tính mơ hồ trong nguyên văn của người dùng (như “cha mẹ/phụ huynh/người lớn” không được tự ý cụ thể hóa)**
- Ý đồ cốt lõi của kịch bản
- Thứ tự nhịp đã được xác nhận ở A11
- Số đoạn thực tế toàn phim / thời lượng từng đoạn
- Mã số đoạn toàn cục / quy hoạch Batch
- Danh tính tài sản then chốt
- Logic tọa độ thế giới đã được xác nhận

A12 chỉ cho phép:
- Viết mô tả cụ thể và có tính thực thi cao hơn
- Bổ sung đầy đủ khóa khung hình đầu/khóa xuất hiện khung hình
- Giảm diễn xuất thái quá
- Bổ sung diễn đạt về vật lý, ánh sáng, âm thanh và tính liên tục
- Dọn sạch các cách diễn đạt mâu thuẫn lẫn nhau

**Phân biệt nguồn gốc xung đột:**
- Nếu xung đột là lỗi diễn đạt do chính bản nháp AI tự gây ra (như cùng một cảnh đồng thời viết tay trái/tay phải cầm cốc) → sửa trực tiếp ở A12 cho nhất quán với trạng thái đã xác nhận ở A11;
- Nếu xung đột xuất phát từ chính kịch bản nguồn của người dùng (như cùng một thời điểm ghi rõ hai vị trí loại trừ lẫn nhau) → không tự ý sửa kịch bản, đánh dấu “Xung đột văn bản nguồn” trong tổng quan toàn phim.

**Quy tắc dừng:** Sau khi A12 hoàn tất một lần thì chỉ thực hiện đánh dấu kiểm tra cuối cùng, không quay lại A11, không kích hoạt lần A12 thứ hai.

Đánh dấu kiểm tra cuối cùng:
- [ ] Mọi `E##` của kịch bản nguồn đều xuất hiện và thứ tự, chủ thể thực hiện, đối tượng, lời thoại không thay đổi
- [ ] Trong Timeline không tồn tại hành động kịch bản mới thêm mà không có `E##` nguồn
- [ ] Không bù tiền sử, không bù nguồn gốc đạo cụ, không tự ý cụ thể hóa nhân vật mơ hồ
- [ ] Các mục áp dụng cho khung hình đầu đã đầy đủ
- [ ] Trạng thái xuất hiện khung hình của mỗi cảnh quay nhất quán với A4
- [ ] Không có mâu thuẫn máy quay
- [ ] Diễn xuất nhìn thấy được và không quá tải
- [ ] Mục tiêu ánh mắt cụ thể
- [ ] Đạo cụ / vật lý / ánh sáng liên tục
- [ ] Toàn bộ các đoạn liền kề đã được phán định loại liên kết theo A8; các đoạn có quan hệ liên tục có vị trí/tư thế/hướng quay nhân vật nhất quán, các đoạn không liên quan không bị khóa cứng sai lầm
- [ ] Đạo cụ then chốt không tồn tại sự biến mất, nhân bản, đổi tay, quay lại tay, thay đổi số lượng hay đặt lại trạng thái vô căn cứ; việc cắt khung hình/che khuất không bị phán đoán nhầm thành thay đổi trạng thái thế giới
- [ ] Đã hoàn tất kiểm toán rủi ro lỗi lộ hình (raccord) về không gian/cửa ra vào và cửa sổ/nội thất/phản xạ/ảnh gương/xuyên mô hình, v.v.
- [ ] Các cảnh quay rủi ro cao đã vượt qua kiểm tra trước độ ổn định tạo sinh A11.4 và được giảm độ phức tạp có định hướng
- [ ] Nguyên văn lời thoại không bị chỉnh sửa
- [ ] Không có phụ đề/chữ chèn đè do AI tự thêm
- [ ] Chữ trên thực thể được xử lý theo tài sản tham chiếu
- [ ] Không quay ngược cấu trúc / không lặp vòng
- [ ] Nếu mô hình mục tiêu là 2.5, bản bàn giao cuối cùng chỉ bao gồm các trường được A9.2 cho phép, và không tồn tại bất kỳ vỏ 3 đoạn kiểu cũ, vỏ 2.0 hay cấu trúc chính đánh số cảnh quay nào
- [ ] Ảnh tham chiếu được tạo sinh (nếu có) chỉ dùng cho Reference binding, ngoại hình được gắn nhãn là đề xuất thiết kế, không vượt quyền đưa vào vị trí đứng/ánh sáng/kịch bản (bổ sung trường hợp hai mục A1.2)

**Đánh dấu kiểm tra hoàn tất → Xuất bản cuối cùng.**

---

═══════════════════════════════════════════

---

## Triển khai trên canvas

Việc sản xuất thực tế mặc định được trình bày trên canvas hiện tại, nhưng **định tuyến Seedance được ưu tiên hơn việc khám phá và cấu hình canvas**: nếu đã có kịch bản/trục thời gian khả thi và mục tiêu hiện tại là sản xuất video, tạo sinh, tiếp tục hoặc chỉnh sửa, bắt buộc phải hoàn thành quy hoạch/chốt bản cuối Prompt Seedance tương ứng theo PART A của tệp này trước, rồi mới bước vào [Thực thi trên canvas](references/canvasExecution.md) để đọc tổng quan canvas, node mục tiêu, kết nối cục bộ, cấu hình mô hình, cổng (port) và hàm node theo nhu cầu. Không được vì cần `getConfig`, chọn độ phân giải/khung hình/chế độ hay hệ thống chủ bật hộp thoại hỏi cấu hình mà bỏ qua PART A. Chỉ khi chưa bước vào giai đoạn sản xuất video thì mới khám phá canvas trước theo quy trình thông thường. “Hoàn thành kịch bản và phương án tài sản trước” chỉ giới hạn giai đoạn, vẫn sử dụng node văn bản, không kích hoạt tạo sinh media; chỉ lược bỏ thao tác node khi người dùng yêu cầu rõ ràng bằng văn bản hội thoại, tư vấn hoặc không thao tác canvas. Không gian làm việc sử dụng dự án hiện tại của hệ thống chủ; khi chưa mở canvas thì nêu rõ điều kiện cụ thể và tiếp tục phần văn bản có thể hoàn thành.

| Giai đoạn đã đạt | Thành quả hiện tại | Cần đọc |
|---|---|---|
| 1. Nội dung và phạm vi | Node văn bản nguyên văn hoặc kịch bản; bản tóm tắt sản xuất (production brief) cần thiết | [Đầu vào và kịch bản](references/sourceAndScript.md) |
| 2. Tài sản | Danh sách nhân vật, bối cảnh, đạo cụ trong phạm vi hiện tại và hình ảnh thực tế được áp dụng | [Sản xuất tài sản](references/assets.md) |
| 3. Prompt Seedance | Quy hoạch toàn phim, phân đoạn và Prompt chính thức bao phủ kịch bản lần này; **chỉ thực thi PART A được nhúng trong tệp này** (2.0 đi theo A9.1, 2.5 đi theo A9.2), giai đoạn này không đọc storyboard hoặc methods | **Chỉ PART A được nhúng trong tệp này** |
| 4. Tạo sinh và áp dụng | Node tạo sinh phân đoạn hiện tại, đầu ra thực tế, phản hồi và bản ghi áp dụng | [Thực thi trên canvas](references/canvasExecution.md), [Trạng thái và bàn giao](references/stateAndDelivery.md) |
| 5. Bàn giao hoặc tiếp tục | Kịch bản hợp lệ, tư liệu và chỉ mục phân đoạn, phạm vi hoàn thành thực tế và bước tiếp theo | [Trạng thái và bàn giao](references/stateAndDelivery.md) |

Chỉ tạo các node cần thiết cho giai đoạn hiện tại đã đạt tới. Một phân đoạn kịch bản có thể có nhiều cảnh quay, mặc định tương ứng với một bản Prompt hoàn chỉnh, một node tạo sinh video; không mặc định tạo trước khung hình chính (keyframe) cho từng cảnh quay. Đường nối truyền tải tư liệu thực tế, không đại diện cho sự phê duyệt hay điều phối tự động.

Tài sản chính thức trong sản xuất kịch bản căn cứ theo kịch bản hoàn chỉnh đã được xác nhận lần này; khi thiết kế riêng nhân vật, bối cảnh hoặc đạo cụ, lấy nhu cầu thiết kế được người dùng xác nhận và tư liệu sẵn có làm căn cứ, không yêu cầu viết bù kịch bản. Khi người dùng đồng thời yêu cầu kịch bản và phương án tài sản, có thể trích xuất danh sách tài sản và bản phác thảo thiết kế trong cùng một lượt, đánh dấu rõ kịch bản chờ xác nhận mà chúng phụ thuộc vào, không coi bản phác thảo là sự ủy quyền tạo sinh. Nhân vật không nhất thiết phải có tiểu sử hoàn chỉnh trước, nhân vật chỉ có giọng nói thì không tạo chân dung vô dụng. Phong cách, diễn xuất, hành động và tính liên tục được triển khai trực tiếp vào tài liệu sản xuất và cảnh quay, không bắt buộc viết báo cáo độc lập cho từng mục; khi không có nhu cầu đánh đấm, đạo cụ đặc biệt thì không tạo tài liệu rỗng.

## Đọc phương pháp theo vấn đề sáng tác hiện tại

Quy tắc thực thi quyết định cách lưu, tạo sinh và tiếp tục trên Toonflow; các phương pháp dưới đây **chỉ dùng cho sáng tác/chuyển thể/thiết kế tài sản trước giai đoạn Prompt Seedance, hoặc thực thi media sau khi có thành phẩm Seedance**. Sau khi bước vào vùng cách ly cứng của Prompt Seedance, không đọc bất kỳ phương pháp sáng tác nào trong mục này; trước và sau khi chốt Prompt không được để các phương pháp này ghi đè lên PART A.

| Vấn đề đang giải quyết | Phương pháp cần đọc | Triển khai phán định vào đâu |
|---|---|---|
| Tách kịch bản đã xác nhận thành Prompt phân đoạn Seedance 2.0/2.5 (nhịp, thời lượng, vị trí đứng, diễn xuất, vận động máy quay, tính liên tục, mẫu) | **Nhúng trong tệp này 「SEEDANCE EPISODE DIRECTOR · PART A」** | Quy hoạch phân đoạn, Prompt chính thức từng đoạn (A9.1/A9.2), khóa bảo toàn nguyên tác kịch bản |
| Ý tưởng, động lực nhân vật, nhân quả, đề cương hoặc phần tiếp theo | [Phát triển câu chuyện](references/methods/storyDevelopment.md) | Mệnh đề hành động, chuỗi sự kiện, lựa chọn và kết quả |
| Nghe nhìn hóa tiểu thuyết, bối cảnh, tâm lý, lời thoại và thời lượng | [Chuyển thể kịch bản](references/methods/screenAdaptation.md) | Phân cảnh, hành động và âm thanh hoàn chỉnh, đề xuất chuyển thể và ước tính thời lượng |
| Ngoại hình, không gian, kết cấu đạo cụ và trạng thái duy trì | [Thiết kế thị giác](references/methods/visualDesign.md) | Điểm neo tài sản, bản gốc không gian và biến thể |
| Phong cách, màu gốc chất liệu, hướng tiếp sáng và chỉnh màu | [Màu sắc và ánh sáng](references/methods/colorAndLight.md) | Căn cứ thị giác dùng chung, ánh sáng bối cảnh và ràng buộc phân đoạn |
| Sáng tác/chuyển thể kịch bản ở giai đoạn chưa chốt bản cuối | Chỉ sử dụng các phương pháp phát triển câu chuyện và chuyển thể kịch bản ở trên | Hình thành kịch bản có thể xác nhận; một khi đã chốt bản cuối và bước vào Seedance, lập tức ngừng sử dụng các phương pháp này |
| Thực thi và nghiệm thu media sau khi có Prompt thành phẩm Seedance | [Thực thi trên canvas](references/canvasExecution.md), [Trạng thái và bàn giao](references/stateAndDelivery.md) | Chỉ thực thi prompt đã chốt bản cuối, kết nối tham chiếu thực, kiểm chứng kết quả thực; không được tự viết thêm quy tắc Prompt |

Kết luận của các phương pháp này chỉ đi vào thành quả thiết kế kịch bản/tài sản **trước Seedance**; sau khi bước vào vùng cách ly cứng của Prompt Seedance, bất kỳ kết luận phương pháp nào cũng không thể trực tiếp ghi vào hoặc sửa đổi prompt cuối cùng, bắt buộc phải do PART A xử lý lại từ đầu vào đã xác nhận. Ví dụ phương pháp, tiết tấu thể loại và ứng viên phong cách không thể tự động trở thành sự thật của dự án này.

Chỉ khi chi phí bàn giao và hợp nhất thấp hơn khối lượng công việc phân tích độc lập, mới được dùng `subAgent` để san sẻ việc trích xuất sự kiện nguyên văn trường thiên hoặc tổng hợp tư liệu **trước Seedance**. **Giai đoạn cách ly cứng của Prompt Seedance nghiêm cấm để subAgent độc lập soạn thảo, viết lại hoặc tối ưu prompt phân đoạn**; A0–A12 bắt buộc phải do cùng một chuỗi thực thi chính hoàn thành thống nhất, tránh việc tác vụ con mang theo bộ quy tắc cảnh quay/diễn xuất/tính liên tục thứ hai.

Một ít câu chữ, kiểm kê tài sản, nối dây và bố cục thì hoàn thành trực tiếp, không sắp xếp vị trí cố định hay vòng rà soát bổ sung. Phân công giới hạn ở việc xử lý nội dung độc lập, không thay đổi quy trình xác nhận, tạo sinh và áp dụng tiếp theo; việc tạo sinh đoạn sau phụ thuộc vào kết quả thực tế của đoạn trước vẫn phải chờ kết quả đó.

## Xác nhận và thực thi

- Trình bày thành quả giai đoạn thực chất và xác nhận xem có điều chỉnh hay không; nội dung và phạm vi sản xuất liên tục mà người dùng đã phê duyệt rõ ràng thì tiếp tục áp dụng trực tiếp. Không biến mọi lần gọi công cụ, phân tích nội bộ hoặc bước con không có nhu cầu thành câu hỏi.
- Xác nhận nội dung, ủy quyền tiêu hao năng lực tính toán, và áp dụng kết quả được ghi nhận riêng biệt. Trước khi tạo sinh, trình bày phương án cụ thể có thể thẩm duyệt: đối tượng và số lượng, mô hình, Prompt hoàn chỉnh, tham chiếu thực tế, quy cách và số lần thực thi. Thống nhất gọi với người dùng là “tiêu hao năng lực tính toán”, khi không thể tra cứu thì ghi “chưa rõ mức tiêu hao năng lực tính toán”.
- Nhận ủy quyền thông qua `askUser` của hệ thống chủ hoặc phản hồi rõ ràng. Cùng một phương án cụ thể hoặc lô đã được phê duyệt thì không hỏi lặp lại theo từng node; khi tăng thêm số lượng, thay đổi phương án thực tế hoặc thử lại bổ sung thì đối chiếu xem ủy quyền có bao phủ không. Câu “tiếp tục” thông thường, sự im lặng và lỗi biểu mẫu không cấu thành ủy quyền tạo sinh mới.
- Mô hình mục tiêu Seedance chỉ phán định theo PART A A0; **khi chưa chỉ định, bắt buộc phải hỏi ngắn gọn một lần để xác nhận 2.0 hay 2.5 trước.** Câu hỏi này thuộc về Seedance A0, không thuộc cấu hình canvas, và không được gỡ bỏ chốt định tuyến. Tầng canvas chỉ kiểm chứng xem mô hình/chế độ đó có thực sự thực thi được hay không thông qua cấu hình thời gian thực sau khi mô hình mục tiêu đã được xác nhận và bước vào PART A. Giá trị mặc định của node, giá trị mặc định của hệ thống chủ, biểu mẫu cấu hình, cấu hình lịch sử hoặc câu trả lời của người dùng đối với cấu hình độ phân giải/khung hình v.v. đều không được ghi đè ngược lại hoặc gỡ bỏ định tuyến mô hình của A0; sau khi hỏi đáp cấu hình kết thúc, tiếp tục trạng thái thực thi Seedance hiện tại.
- Có lời thoại không đồng nghĩa với việc bắt buộc phải có mẫu âm sắc bên ngoài. Cách viết âm thanh bên trong Prompt chỉ tuân theo PART A; khi thực thi thực tế, chỉ đối chiếu xem mô hình có hỗ trợ âm thanh gốc (native audio) và đầu vào âm thanh thực hay không thông qua [Thực thi trên canvas](references/canvasExecution.md), không được dựa vào đó để viết lại quy tắc lời thoại/âm thanh của PART A.

## Giới hạn đáy của hoàn thành và khôi phục

Nội dung chính của node văn bản được lưu thông qua hàm node, đường dẫn tệp được đọc từ `data.textPath` thực tế. Quá trình sản xuất qua nhiều lượt sử dụng một bản ghi trạng thái súc tích và một node tổng quan; tiếp tục dùng sổ cái hiện có, không yêu cầu làm lại vì thiếu mẫu cố định.

Văn bản chờ xác nhận hoặc đã áp dụng cần cố định căn cứ phiên bản, việc tạo sinh cần lưu giữ Prompt, tham số, tham chiếu của lần này và đầu ra cũ. Sau khi xác nhận, đối chiếu lại node thực tế một lần nữa, tránh việc chỉnh sửa của người dùng trong thời gian chờ bị coi là đã phê duyệt; tư liệu đã áp dụng ưu tiên cố định tại node tư liệu, chỉnh sửa thì tạo riêng ứng viên. Cách làm cụ thể xem [Trạng thái và bàn giao](references/stateAndDelivery.md).

Việc node media gốc hiện tại trả về `generating` chỉ biểu thị đã bắt đầu, không thể tuyên bố đã hoàn thành. Nếu lượt này không có trạng thái thực hoặc công cụ chờ, sau khi hoàn thành công việc khởi chạy và văn bản đã được ủy quyền và không có phụ thuộc của lượt này, hãy đăng ký và thông báo cho người dùng phản hồi lại sau khi hoàn tất, rồi mới đọc lại node tương ứng; không bịa đặt cơ chế tự động đánh thức hay thăm dò chạy nền (polling). Việc tạo sinh đoạn sau của các phân đoạn liên tục cần chờ đoạn trước được áp dụng và thu được trạng thái giao điểm thực tế, quy hoạch văn bản có thể liệt kê trước trạng thái dự kiến; các tài sản hoặc phân đoạn không có phụ thuộc có thể sắp xếp theo lô đã được ủy quyền rõ ràng.

Có đường dẫn video không đồng nghĩa với việc Agent đã xem video. Chỉ kiểm chứng theo năng lực đọc media thực tế, khi năng lực không đủ thì để người dùng xem trước và báo cáo vấn đề, trạng thái giao điểm cùng quyết định áp dụng, nêu rõ phần mà Agent chưa kiểm chứng. Bàn giao phân biệt giữa phân đoạn đã tạo sinh, phân đoạn người dùng đã áp dụng, thành phẩm đã ghép nối và bản sao đã tập hợp; nếu không có công cụ tương ứng thì bàn giao trung thực thành quả hiện có cùng các mục còn thiếu.
