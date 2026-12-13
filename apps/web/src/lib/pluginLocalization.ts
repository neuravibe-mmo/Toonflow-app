import { locale } from "@toonflow/i18n/vue";
import type { PluginType } from "@/components/settings/panels/pluginMarket/types";

interface PluginConfigRuleLocale {
  title?: string;
  info?: string;
  placeholder?: string;
  options?: Record<string, string>;
}

interface PluginLocaleEntry {
  displayName?: string;
  description?: string;
  readme?: string;
  configRules?: Record<string, PluginConfigRuleLocale>;
}

const vietnamesePlugins: Record<string, PluginLocaleEntry> = {
  // === Nút (9) ===
  "node:audioGenerationNode": {
    displayName: "Tạo âm thanh",
    readme: `# Nút tạo âm thanh

Tạo âm thanh từ câu lệnh (prompt), văn bản cùng ảnh hoặc âm thanh tham chiếu tùy chọn. Danh sách mô hình lấy từ phần cài đặt Mô hình media và chỉ hiển thị mô hình âm thanh.

## Cách sử dụng

1. Chọn nút, chọn mô hình âm thanh và nhập nội dung văn bản hoặc mô tả hiệu ứng âm thanh.
2. Kết nối nút tham chiếu khi cần. Không giới hạn số lượng văn bản; ảnh và âm thanh loại trừ nhau, tổng cộng kết nối tối đa một nguồn.
3. Mở cài đặt tạo âm thanh, chọn ngôn ngữ, tần số lấy mẫu và định dạng đầu ra; phạm vi hỗ trợ cụ thể do nhà cung cấp xác định.
4. Bấm tạo, nếu cần hủy hãy bấm dừng; khi thất bại hoặc hủy vẫn giữ lại đầu ra trước đó.
5. Sau khi tạo xong có thể phát nghe thử, tải xuống, cắt ghép âm thanh, chỉnh tốc độ phát hoặc thay thế âm thanh giống như nút âm thanh thông thường.

Âm thanh được tạo dùng chung menu "Thêm" với nút âm thanh thông thường. Ví dụ: trong "Thêm → Cắt ghép âm thanh → Tách âm thanh" có thể đặt điểm cắt trên dạng sóng để mỗi đoạn tạo ra một nút WAV riêng. Trong "Thêm → Giọng nói & Phụ đề → Chuyển giọng nói thành phụ đề" có thể chọn ngôn ngữ lời thoại và tạo phụ đề. Cần bật plug-in nút âm thanh khi xử lý. Tệp PCM thô cần nhập trước tần số lấy mẫu, số kênh và định dạng mẫu.

<details>
<summary>Giấy phép thành phần xử lý phổ demucs-web</summary>

MIT License

Copyright (c) 2024

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

</details>`,
  },

  "node:audioNode": {
    displayName: "Âm thanh",
    readme: `# Nút âm thanh

Đưa tài nguyên âm thanh lên bảng vẽ để nghe thử và truyền sang các nút phía sau có hỗ trợ tham chiếu âm thanh.

## Đầu vào & Đầu ra

- Nhập tệp âm thanh từ máy, mỗi tệp không được rỗng và tối đa 100 MB.
- Xuất tài nguyên âm thanh hiện tại, có thể nối sang các nút hỗ trợ đầu vào âm thanh.

## Cách sử dụng

1. Bấm nút tải lên và chọn tệp âm thanh.
2. Sau khi tải xong, dùng trình phát ngay trong nút để nghe thử, tạm dừng hoặc tua tiến độ.
3. Nối đầu ra âm thanh tới nút cần dùng tài nguyên này.
4. Khi muốn đổi tài nguyên, di chuột lên nút và bấm "Thay thế âm thanh".
5. Trong "Thêm → Cắt ghép âm thanh" chọn "Ghép âm thanh" để nối nhiều đoạn theo thứ tự. Chọn "Tách âm thanh", bấm lên dạng sóng để thêm điểm cắt và bấm lại vạch chia để xóa. Mỗi đoạn có thể nghe thử riêng, sau khi xác nhận sẽ tạo thành từng nút âm thanh. Nếu muốn giữ lại vài đoạn trong cùng bản ghi, bấm "Cắt âm thanh" trên thanh công cụ.
6. Trong "Thêm → Giọng nói & Phụ đề" có thể thay một đoạn thoại, rút ngắn khoảng lặng hoặc chuyển giọng nói thành phụ đề. "Tách giọng hát và nhạc nền" sẽ tạo ra hai bản WAV; nếu thiếu mô hình sẽ mở cửa sổ cài đặt. Tính năng này dùng Demucs và [demucs-web](https://github.com/timcsy/demucs-web).
7. Khi bản ghi có tiếng ồn nền liên tục, vào "Thêm → Khử ồn" chọn "Giảm tiếng ồn nền". Khi có tiếng ù trầm hoặc tiếng rít, chọn "Giảm tiếng ù và tiếng rít". Khi lời thoại chưa rõ, thử "Làm rõ giọng nói".
8. Trong "Thêm → Âm lượng & Nhạc nền" có thể cân bằng âm lượng toàn đoạn, tạo hiệu ứng vào/ra êm dần (fade in/out), hoặc tự giảm nhạc nền khi có người nói. "Thêm → Đổi giọng & Hiệu ứng" cho phép chỉnh âm trầm/trung/cao, đổi cao độ hoặc thêm vang không gian. Bấm "Nghe thử hiệu ứng" để nghe trước tối đa 8 giây; xác nhận sẽ xử lý toàn bộ trong nút mới và có thể xem tiến độ hoặc hủy.

<details>
<summary>Giấy phép thành phần xử lý phổ demucs-web</summary>

MIT License

Copyright (c) 2024

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

</details>`,
  },

  "node:frameAnalysisNode": {
    displayName: "Phân tích từng khung hình",
    readme: `# Phân tích từng khung hình

Bấm "Phân tích từng khung hình" phía trên nút video hoặc nút tạo video để tạo nút phân tích và tự động nối với video hiện tại; cũng có thể thêm nút độc lập rồi chọn video. Sau khi bắt đầu, nút sẽ trích xuất khung hình chính (keyframe), các đoạn video theo cảnh và bản âm thanh gốc thành các nút tài nguyên riêng trên bảng vẽ. Có thể bật thêm phân tích hỗ trợ AI để tạo mô tả từng cảnh và tóm tắt toàn video theo trọng tâm bạn nhập.

- **Khung hình chính:** Mỗi cảnh xuất một ảnh JPG độ phân giải gốc gần thời điểm giữa cảnh.
- **Đoạn video:** Xuất MP4 (H.264/AAC) theo điểm chuyển cảnh đã phát hiện, giữ nguyên âm thanh từng đoạn.
- **Âm thanh gốc:** Trích xuất rãnh âm thanh đầu tiên của video ra tệp MP3 gồm lời thoại, nhạc và âm thanh môi trường (không tách nhạc nền).
- **Danh sách cảnh:** Tải tệp JSON trong báo cáo khi bấm "Xem kết quả" ở khay trên, chứa điểm cắt, tham số, đường dẫn tệp và mô tả AI đã hoàn tất.

Nút phân tích từng khung hình chỉ có cổng đầu vào video, không có cổng đầu ra bên phải. Các nút ảnh, video, âm thanh tạo ra có thể nối tiếp vào quy trình khác và được nhóm theo loại cùng thứ tự cảnh.

## Phát hiện cảnh tại máy (Local)

Không cần Python, mô hình thị giác hay API mô hình. Mỗi khung hình giải mã được phân tích theo dấu thời gian thực, thu nhỏ cạnh dài về 256 pixel mà không giảm tốc độ khung hình.

Điểm phát hiện gồm **75% khác biệt không gian RGB + 25% khác biệt biểu đồ màu làm mịn**, phạm vi 0–100:

- **Tự động điều chỉnh (Adaptive):** Ước lượng nền chuyển động bằng trung vị điểm biến đổi trong 1,2 giây gần nhất (tối đa 180 khung hình); ngưỡng kích hoạt là \`max(4, trung vị) × hệ số biến đổi\`, mặc định hệ số là 3.
- **Giá trị cố định (Content):** Dùng trực tiếp điểm biến đổi tuyệt đối, ngưỡng mặc định là 27.
- **Độ dài cảnh tối thiểu:** Mặc định 0,6 giây. Các khung lóe ngắn sẽ bị lọc bỏ và đoạn cuối ngắn hơn mức tối thiểu sẽ gộp vào cảnh trước.

Giảm ngưỡng sẽ tạo nhiều điểm cắt hơn, tăng ngưỡng sẽ giảm bớt; nếu không có điểm cắt thì cả video tính là một cảnh.

## Phân tích hỗ trợ AI

Nút mới mặc định tắt AI và chỉ tách cảnh tại máy. Khi bật thủ công, chọn mô hình ngôn ngữ có hỗ trợ hiểu hình ảnh từ cấu hình sẵn có và bật tùy chọn "Khung hình chính" hoặc "Đoạn video". Có thể nhập tối đa 2000 ký tự trọng tâm phân tích (bố cục, chuyển động máy quay, nhịp dựng...).

Sau khi lưu kết quả tách cảnh tại máy, AI lần lượt phân tích từng cảnh (tối đa 200 cảnh mỗi lần chạy AI; phần tách cảnh tại máy không giới hạn số cảnh), rồi tổng hợp tóm tắt toàn video. Nếu AI lỗi hoặc bị hủy, kết quả tại máy vẫn được giữ lại để bạn chạy bổ sung hoặc thử lại phần tóm tắt mà không phải cắt lại video. AI không nhận rãnh âm thanh nên không phân tích âm thanh, nhạc nền hay lời thoại.`,
  },

  "node:imageGenerationNode": {
    displayName: "Tạo hình ảnh",
    readme: `# Nút tạo hình ảnh

Tạo hình ảnh theo câu lệnh (prompt), đồng thời hỗ trợ dùng ảnh và văn bản sẵn có làm tham chiếu để tạo nhân vật, bối cảnh hoặc ảnh phân cảnh (storyboard).

## Đầu vào & Đầu ra

- Hỗ trợ đầu vào hình ảnh và văn bản; văn bản nối vào sẽ trở thành một phần yêu cầu tạo ảnh.
- Xuất ra một hình ảnh mới, có thể nối tiếp làm ảnh tham chiếu cho nút tạo ảnh hoặc tạo video.

## Cách sử dụng

1. Chọn nút và chọn mô hình tạo ảnh bên dưới; nếu chưa có, hãy thêm mô hình ảnh trong phần Cài đặt.
2. Nhập mô tả hình ảnh, kết nối thêm ảnh hoặc văn bản tham chiếu nếu cần và nhắc tới chúng trong câu lệnh.
3. Bấm khu vực tỷ lệ & độ phân giải để chọn các tùy chọn mô hình hỗ trợ.
4. Bấm "Tạo hình ảnh"; trong lúc chạy có thể bấm "Dừng tạo".
5. Khi hoàn tất, xem trực tiếp kết quả trong nút; chọn nút để tải xuống hoặc phóng to xem trước từ thanh công cụ phía trên.

Có thể đổi thứ tự hoặc gỡ bỏ tài nguyên tham chiếu ở khu vực đầu vào. Các nút được nối phải đã có nội dung; sau khi sửa câu lệnh hoặc thiết lập cần bấm tạo lại để sinh ảnh mới.`,
  },

  "node:imageNode": {
    displayName: "Hình ảnh",
    readme: `# Nút hình ảnh

Hiển thị hình ảnh trên bảng vẽ để làm ảnh tham chiếu nhân vật, bối cảnh, đạo cụ hoặc phân cảnh.

## Đầu vào & Đầu ra

- Nhập tệp ảnh từ máy, mỗi tệp không được rỗng và tối đa 100 MB.
- Xuất tài nguyên ảnh hiện tại để nối tới nút tạo ảnh, tạo video và các nút hỗ trợ đầu vào hình ảnh.

## Cách sử dụng

1. Bấm nút tải lên và chọn tệp hình ảnh.
2. Sau khi tải xong, nút tự hiển thị bản xem trước đúng tỷ lệ ảnh.
3. Nối đầu ra hình ảnh sang nút cần dùng ảnh tham chiếu.
4. Chọn nút rồi dùng thanh công cụ phía trên để tải xuống, xem phóng to hoặc thay thế ảnh.`,
  },

  "node:textNode": {
    displayName: "Văn bản",
    readme: `# Nút văn bản

Viết, lưu và tạo nội dung văn bản bằng Markdown, phù hợp cho kịch bản, mô tả phân cảnh hoặc phân tích tài nguyên.

## Đầu vào & Đầu ra

- Hỗ trợ tham chiếu văn bản, hình ảnh và video.
- Xuất chuỗi Markdown đầy đủ hiện tại của nút để nối tới các nút phía sau có đầu vào văn bản.

## Cách sử dụng

1. Nút hiển thị xem trước Markdown; bấm "Chỉnh sửa" để mở trình soạn thảo văn bản định dạng hoặc chuyển sang chế độ mã nguồn Markdown.
2. Khi cần AI tạo nội dung, chọn nút, nhập yêu cầu bên dưới và chọn mô hình (thêm mô hình trong Cài đặt nếu chưa có).
3. Có thể nối nút tham chiếu và ghi rõ cách dùng tài nguyên đó trong câu lệnh.
4. Bấm nút tạo để nội dung hiện dần; nội dung mới tạo sẽ thay thế đầu ra văn bản hiện tại.
5. Sau khi tạo xong có thể chỉnh tay tiếp rồi nối đầu ra sang các nút sản xuất kế tiếp.

Nội dung tự động lưu vào \`content.md\` của nút và tải xuống dưới định dạng \`.md\`. Khả năng hiểu ảnh và video tham chiếu phụ thuộc vào mô hình bạn chọn.`,
  },

  "node:trumanMap": {
    displayName: "Mô phỏng 3D TrumanMap",
    readme: `# Mô phỏng 3D TrumanMap

Dựng bối cảnh 3D dạng mô hình trắng (previs) ngay trên bảng vẽ: dùng AI, bộ bối cảnh dựng sẵn hoặc kho vật thể để bố trí không gian, sắp xếp di chuyển nhân vật & lời thoại, tự động chia cảnh/góc máy và xuất video nháp, bảng cảnh quay (shot list) cùng ảnh phân cảnh trước khi sản xuất chính thức.

## Đầu vào & Đầu ra

- Hỗ trợ đầu vào kịch bản hoặc mô tả văn bản; khi nối vào, AI và tính năng chia cảnh theo lời thoại sẽ bám theo nội dung này. Khi bối cảnh còn trống có thể dùng "Mô phỏng 1 chạm theo kịch bản".
- Nút "Xuất" ở góc trên bên phải cho phép xuất video mô phỏng (MP4 720p/1080p), bảng cảnh quay (trang web kèm ảnh từng cảnh, có thể in hoặc lưu PDF) và xuất phân cảnh ra bảng vẽ.
- Xuất phân cảnh ra bảng vẽ sẽ tạo lần lượt các nút ảnh ở bên phải nút để nối tiếp vào tạo ảnh/video (cần bật plug-in nút hình ảnh).

## Cách sử dụng

1. Bấm ảnh bìa của nút để mở trình chỉnh sửa bối cảnh 3D.
2. Dựng cảnh: chọn bộ cảnh dựng sẵn, dán kịch bản, hoặc mô tả trong khung chat để AI dựng; cũng có thể kéo công trình, nội thất, nhân vật từ kho vật thể và dùng cọ vẽ địa hình, đường, sông.
3. Diễn xuất: kéo vòng tròn xanh dưới chân nhân vật để vẽ lộ trình di chuyển, bấm điểm neo để chỉnh thời gian, tốc độ và điểm dừng; hoặc nhờ AI sắp xếp hành động.
4. Chia cảnh: bấm "Phân cảnh" trên thanh thời gian để tự động bố trí góc máy hoặc chia theo lời thoại; chỉnh cỡ cảnh, tiêu cự và chuyển động máy trong khung ngắm.
5. Ánh sáng: vào "Thế giới → Ánh sáng" để chuyển nhanh cảnh ngày, hoàng hôn, đêm, trời âm u hoặc đêm mưa rồi tinh chỉnh thêm.
6. Bấm \`Ctrl+S\` để lưu (tự lưu khi đóng cảnh), sau đó xuất sản phẩm ở góc trên bên phải.

## Thao tác điều khiển

- Lăn chuột để phóng to/thu nhỏ theo vị trí con trỏ; giữ chuột phải để xoay góc nhìn, dùng phím \`WASD\` để bay tự do và lăn chuột để chỉnh tốc độ di chuyển.
- Giữ chuột kéo trực tiếp vật thể; khoanh vùng chọn nhiều vật thể để kéo cùng lúc, lăn chuột hoặc bấm \`R\` để xoay, giữ \`Shift\` để nâng cao, \`Ctrl+D\` để nhân bản.
- Hỗ trợ hoàn tác (Undo) và làm lại (Redo).

## AI

- Khung chat dùng mô hình văn bản cấu hình trong Toonflow Agent (cần hỗ trợ gọi công cụ / tool calling), đính kèm tối đa 4 ảnh tham chiếu mỗi lượt.
- Tạo vật thể mới bằng công cụ "Mô phỏng 3D TrumanMap" tích hợp sẵn; lần đầu dùng cần có mạng để tải bộ dựng mô hình và máy chủ cần Node.js 22.2 trở lên.

Bối cảnh lưu tại \`assets/<ID nút>/scene.json\` trong không gian làm việc; plug-in không tự xóa tác phẩm hay bộ nhớ đệm.

## Giấy phép

Tài nguyên cục bộ là hình học sinh thủ tục nguyên bản. Phần AI phát triển từ Holodeck (MIT, dữ liệu mẫu CC0) và bộ chuyển động nhân vật từ Quaternius Universal Animation Library (CC0 1.0 Universal), sử dụng \`fzstd\` (MIT) và \`SunCalc\` (BSD-2-Clause).`,
  },

  "node:videoGenerationNode": {
    displayName: "Tạo video",
    readme: `# Nút tạo video

Tạo video từ câu lệnh (prompt) và tài nguyên tham chiếu, hỗ trợ các chế độ văn bản thành video, một ảnh, khung đầu-cuối hoặc tham chiếu kết hợp tùy theo mô hình đã chọn.

## Đầu vào & Đầu ra

- Hỗ trợ đầu vào văn bản, hình ảnh, video và âm thanh; tổ hợp dùng được phụ thuộc vào mô hình và chế độ tạo.
- Xuất ra video hoàn chỉnh; trình phát còn hỗ trợ chụp khung hiện tại, khung đầu hoặc khung cuối thành nút hình ảnh.

## Cách sử dụng

1. Chọn nút và chọn mô hình video; nếu chưa có, hãy thêm mô hình video trong phần Cài đặt.
2. Nhập mô tả hành động, góc máy và âm thanh, kết nối tài nguyên tham chiếu và sắp xếp thứ tự tham chiếu khi cần.
3. Mở cài đặt tạo video để chọn chế độ, thời lượng, độ phân giải và tỷ lệ khung hình; bật/tắt "Tạo âm thanh" nếu mô hình hỗ trợ.
4. Với chế độ khung đầu-cuối, ảnh được phân bổ theo thứ tự tham chiếu; chế độ "Khung đầu tùy chọn" nếu chỉ có 1 ảnh sẽ dùng làm khung cuối.
5. Bấm "Tạo video", nếu cần hủy hãy bấm "Dừng tạo".
6. Khi xong có thể phát lại, tua tiến độ, chỉnh âm lượng, tải xuống hoặc xem toàn màn hình.

Tính năng chụp khung hình yêu cầu bật nút hình ảnh.`,
  },

  "node:videoNode": {
    displayName: "Video",
    readme: `# Nút video

Nhập và phát tài nguyên video, đồng thời cung cấp video hoặc ảnh chụp khung hình cho các bước sản xuất tiếp theo.

## Đầu vào & Đầu ra

- Nhập tệp video từ máy, mỗi tệp không được rỗng và tối đa 100 MB.
- Xuất tài nguyên video hiện tại để nối tới các nút hỗ trợ đầu vào video.
- Ảnh chụp khung hình sẽ xuất hiện trên bảng vẽ dưới dạng nút hình ảnh mới.

## Cách sử dụng

1. Bấm nút tải lên để chọn video; dùng trình phát để phát, tạm dừng, tua tiến độ hoặc chỉnh âm lượng.
2. Nối đầu ra video sang nút cần tham chiếu video.
3. Bấm "Chụp khung hình video" để chọn khung hiện tại, khung đầu hoặc khung cuối (yêu cầu bật nút hình ảnh).
4. Khi muốn đổi video, di chuột lên nút và bấm "Thay thế video".`,
  },

  // === Tiện ích mở rộng cho tệp (5) ===
  "ext:ext-canvasNode": {
    displayName: "Nút bảng vẽ",
    readme: `# Tài liệu Nút bảng vẽ

Hiển thị khay trên, nội dung và khay dưới của nút bảng vẽ gốc ngay trong tab tài liệu, tái sử dụng thực thể đang chạy và trạng thái tạo sinh của nút.

Chạy \`bun run build\` để tạo \`build/ext/canvasNode.ext.js\`, có thể xuất, cài đặt và cập nhật tại trang Đã cài đặt của Thị trường plug-in.`,
  },

  "ext:ext-image": {
    displayName: "Trình xem ảnh",
    readme: `# Xem trước hình ảnh

Hỗ trợ JPG, JPEG, PNG, WebP, GIF, BMP, SVG, AVIF và ICO. Đọc tài nguyên thông qua URL tệp dùng chung của host và tự giải phóng URL khi chuyển hoặc đóng tab.

Biểu tượng do tiện ích tự khai báo; thiết lập "Ảnh vừa khít cửa sổ" mặc định bật, khi tắt sẽ hiển thị theo kích thước gốc và hỗ trợ cuộn.

ID tiện ích là \`ext-image\`, tên gói là \`@toonflow/ext-image\`. Chạy \`bun run --cwd packages/ext/image build\` tại thư mục gốc của kho mã nguồn, sản phẩm đầu ra là \`build/ext/image.ext.js\`. Hướng dẫn phát triển tiện ích và giao diện context xem tại \`packages/extScaffold/readme.md\`.`,
    configRules: {
      fitToWindow: { title: "Ảnh vừa khít cửa sổ" },
    },
  },

  "ext:ext-md": {
    displayName: "Markdown",
    readme: `# Tiện ích mở rộng tài liệu Markdown

Hỗ trợ các tệp \`.md\`, \`.markdown\`, mã định danh tiện ích là \`ext-md\`.

Gói này tự cài đặt riêng trình soạn thảo Tiptap 3.31.3, mặc định ở chế độ văn bản định dạng (rich text) và có thể chuyển sang mã nguồn gốc. Thanh công cụ, tìm kiếm, dán và kéo thả ảnh, ảnh đường dẫn tương đối cùng liên kết đều do gói này quản lý. Tiptap, marked, DOMPurify tái sử dụng phụ thuộc của host qua \`external\` của scaffold, không đóng gói trùng lặp và không chia sẻ component trình soạn thảo.

Nội dung chính ràng buộc với \`context.text\`, khi chỉnh sửa gọi đồng bộ \`context.updateText\`. Tự động lưu, xung đột phiên bản, thử lại khi lỗi và đóng tab vẫn do host tài liệu quản lý; gói này không giữ bản nháp độc lập hay trì hoãn gửi dữ liệu. Thao tác tệp, mở liên kết, clipboard, định vị tìm kiếm và trạng thái hiển thị chế độ xem đều dùng năng lực do host truyền vào.

Sản phẩm biên dịch gồm metadata của tiện ích, trình soạn thảo riêng và style; host sẽ tải theo nhu cầu các phụ thuộc dùng chung trước khi chạy tiện ích. Các định dạng gạch chân, đánh dấu sáng, chỉ số trên/dưới, căn lề đoạn và bảng phức tạp của tài liệu cũ vẫn được lưu dưới dạng HTML kết hợp; chỉ mở tệp hoặc chuyển chế độ sẽ không tự động viết lại mã nguồn gốc.

Sau khi cài đặt phụ thuộc tại thư mục gốc kho mã nguồn, có thể chạy \`bun run typecheck\` trong thư mục \`packages/ext/md\`; chạy \`bun run build\` ở môi trường production sẽ xuất sản phẩm tại \`build/ext/md.ext.js\` ở thư mục gốc. Bản build dev hoặc \`watch\` sẽ đồng bộ sản phẩm sang \`data/ext\`.`,
  },

  "ext:ext-media": {
    displayName: "Âm thanh & Video",
    readme: `# Xem trước Âm thanh & Video

Mở MP4, MP3, WAV, PCM và Opus trên trang tài liệu, phần mở rộng không phân biệt chữ hoa/thường. Cung cấp điều khiển phát, tạm dừng, tiến độ và âm lượng; video hỗ trợ toàn màn hình; tự động tạm dừng phát khi ẩn tab.

MP4, MP3, WAV và Opus trong container Ogg dùng khả năng giải mã gốc của client. Bộ mã hóa không hỗ trợ hoặc tệp hỏng sẽ hiển thị thông báo phát thất bại.

PCM thô mặc định dùng 24000 Hz, đơn kênh (mono), số nguyên 16-bit little-endian; có thể chọn ở phía trên khung xem trước tần số mẫu thực tế, đơn/đôi kênh, 8-bit không dấu hoặc số nguyên 16/24/32-bit, dấu phẩy động 32-bit và thứ tự byte (endianness). Dữ liệu đa kênh phải sắp xếp xen kẽ (interleaved) và phải chứa trọn khung mẫu. Các định dạng có dấu và dấu phẩy động được chuyển sang WAV 16-bit để phát, giá trị dấu phẩy động không hữu hạn được xử lý như im lặng. Việc xem trước chỉ chuyển đổi trong bộ nhớ, không ghi đè tệp gốc.

\`\`\`sh
bun run --cwd packages/ext/media typecheck
bun run --cwd packages/ext/media build --mode development
\`\`\`

Bản build dev đồng bộ sang \`data/ext/media.ext.js\`; bản build production xuất ra \`build/ext/media.ext.js\` và phát hành cùng quy trình đóng gói tiện ích hiện có.`,
  },

  "ext:ext-txt": {
    displayName: "Trình soạn thảo văn bản",
    readme: `# Trình soạn thảo văn bản

Cung cấp tính năng chỉnh sửa tệp văn bản thuần túy; việc đọc tệp, hàng đợi lưu và lưu trước khi đóng do host tài liệu quản lý. Component nhận văn bản qua \`context.text\` và gửi thay đổi qua \`context.updateText(text)\`.

Tiện ích tự khai báo biểu tượng tệp, thiết lập cỡ chữ và tự động xuống dòng, đồng thời đọc cấu hình hiện tại qua \`context.config\`.

Chạy \`bun run --cwd packages/ext/txt build\` tại thư mục gốc kho mã nguồn, sản phẩm đầu ra là \`build/ext/txt.ext.js\`. Hướng dẫn phát triển tiện ích và giao diện context xem tại \`packages/extScaffold/readme.md\`.`,
    configRules: {
      fontSize: { title: "Cỡ chữ" },
      wordWrap: { title: "Tự động xuống dòng" },
    },
  },

  // === Kỹ năng (3) ===
  "skill:canvas": {
    displayName: "Sổ tay thao tác bảng vẽ",
    description: "Sổ tay thao tác bảng vẽ Toonflow. Dùng công cụ bảng vẽ để tạo, chuyển và đổi tên bảng vẽ; thêm, di chuyển, đổi tên, kết nối và xóa nút; tự động sắp xếp bố cục, chỉnh góc nhìn và gọi hàm của nút.",
  },

  "skill:v118workflow": {
    displayName: "Quy trình sản xuất theo tập v1.1.8",
    description: "Kết hợp phương pháp biên kịch Toonflow v1.1.8, 12 thủ pháp kể chuyện, 11 phong cách mỹ thuật cùng kiến thức về tài nguyên, phân cảnh và câu lệnh tạo ảnh/video để chuyển tiểu thuyết hoặc kịch bản thành từng tập có bước xác nhận.",
  },

  "skill:workflow": {
    displayName: "Quy trình sản xuất video",
    description: "Biến ý tưởng, tiểu thuyết, kịch bản hoặc yêu cầu công việc thành video hoàn chỉnh. Phù hợp khi bắt đầu từ con số 0 hoặc tiếp tục dự án sẵn có, dẫn dắt từng bước từ định hướng nội dung, khóa phong cách đến tạo sản phẩm.",
  },

  // === Công cụ (12) ===
  "tool:askUser": {
    displayName: "Hộp thoại đặt câu hỏi",
    description: "Đặt một hoặc nhiều câu hỏi cho người dùng trong cùng một lượt, hỗ trợ trả lời hoặc bỏ qua.",
    readme: `# Hộp thoại đặt câu hỏi

Cho phép Agent hiển thị thẻ câu hỏi tương tác ngay trong cuộc trò chuyện khi cần bạn bổ sung thông tin hoặc đưa ra lựa chọn.

## Cách sử dụng

Sau khi mở dự án, hãy nói với Agent những điểm cần hỏi trước, ví dụ: "Trước khi làm, hãy hỏi tôi mục đích video, phong cách và thời lượng."
Khi thẻ câu hỏi hiện ra, bạn điền câu trả lời rồi bấm gửi, hoặc bấm bỏ qua.

## Tính năng hỗ trợ

- Câu hỏi đơn hỗ trợ nhập văn bản, chọn tối đa 8 phương án và ghi chú bổ sung.
- Biểu mẫu nhiều câu hỏi gồm tối đa 12 mục: văn bản ngắn/dài, chọn một, chọn nhiều, danh sách thả xuống, số và công tắc bật/tắt.
- Hỗ trợ đánh dấu trường bắt buộc; nếu bỏ qua toàn bộ nhóm câu hỏi, hệ thống sẽ ghi nhận rõ là đã bỏ qua chứ không tự hiểu là đồng ý.

Công cụ này không cần cấu hình và không cần API Key.`,
  },

  "tool:assetOperator": {
    displayName: "Quản lý tài nguyên chung",
    description: "Tra cứu, đọc và quản lý kho tài nguyên chung; nhập tài nguyên vào không gian làm việc hoặc lưu trữ kết quả đã tạo vào kho.",
    configRules: {
      readOnly: {
        title: "Chế độ chỉ đọc",
        info: "Khi bật sẽ không cho phép chỉnh sửa kho tài nguyên chung; vẫn có thể tra cứu, đọc và sao chép tài nguyên vào không gian làm việc hiện tại.",
      },
    },
    readme: `# Quản lý tài nguyên chung

Tra cứu, đọc và quản lý kho tài nguyên dùng chung qua công cụ \`assetOperator\`. Giúp Agent tìm tham chiếu nhân vật, bối cảnh, đạo cụ, nhập tài nguyên đã chọn vào không gian làm việc hiện tại hoặc lưu kết quả hoàn chỉnh vào kho.

| action | Công dụng | Tham số |
| --- | --- | --- |
| \`list\` | Liệt kê tài nguyên và thư mục theo trang | Tùy chọn \`path\`, \`query\`, \`cursor\`, \`limit\` (tối đa 50 mục/trang) |
| \`read\` | Đọc tệp văn bản và ảnh hỗ trợ; định dạng khác trả về thông tin tệp kèm \`revision\` | \`path\`; văn bản hỗ trợ \`offset\`, \`limit\` (tối đa 2000 dòng/lần) |
| \`create\` | Tạo tệp mới, không ghi đè tệp đã có | \`path\`, chọn 1 trong 2: \`content\` hoặc \`sourcePath\` |
| \`update\` | Thay thế tệp hiện có (từ chối nếu tệp đã thay đổi sau lần đọc cuối) | \`path\`, \`revision\`, cùng \`content\` hoặc \`sourcePath\` |
| \`mkdir\` | Tạo thư mục mới | \`path\` |
| \`move\` | Di chuyển hoặc đổi tên tài nguyên/thư mục, không ghi đè đích | \`path\`, \`target\` |
| \`delete\` | Xóa tệp hoặc thư mục (xóa đệ quy nội dung bên trong) | \`path\` |
| \`import\` | Sao chép tài nguyên chung sang không gian làm việc hiện tại, không sửa bản gốc | \`path\`, tùy chọn \`target\` |

Giới hạn kích thước mỗi tệp tài nguyên là 100 MB (nội dung văn bản tối đa 200.000 ký tự). Trong phần cấu hình plug-in có thể bật "Chế độ chỉ đọc" (mặc định tắt) để chặn mọi thao tác thêm, sửa, di chuyển hoặc xóa trên kho chung trong khi vẫn cho phép \`list\`, \`read\` và \`import\`.`,
  },

  "tool:browser": {
    displayName: "Trình duyệt web",
    description: "Tìm kiếm, duyệt và thao tác trực tiếp trên trang web bằng trình duyệt riêng trên máy, đồng thời xem trực tiếp màn hình trình duyệt.",
    configRules: {
      executablePath: {
        title: "Đường dẫn chương trình trình duyệt",
        placeholder: "Để trống để tự tìm Chrome hoặc Edge trên máy",
      },
    },
    readme: `# Trình duyệt web

Cho phép Toonflow Agent điều khiển Chrome hoặc Edge trên máy của bạn và hiển thị trực tiếp trang web đang thao tác ngay trong không gian làm việc.

## Cách sử dụng

1. Bật "Trình duyệt web" trong cài đặt công cụ. Công cụ sẽ tự tìm Chrome/Edge trên máy, hoặc bạn có thể nhập đường dẫn tuyệt đối tới tệp chạy trình duyệt.
2. Yêu cầu Agent mở trang web, tìm kiếm hoặc đọc thông tin trong khung trò chuyện.
3. Khi Agent mở trình duyệt lần đầu, một khung xem trước nhỏ sẽ hiện dưới thanh công cụ của tin nhắn đó và cập nhật liên tục theo từng bước thao tác. Bạn có thể di chuột, bấm, cuộn, gõ chữ trực tiếp hoặc bấm phóng to để xem chi tiết và thao tác thủ công (ví dụ khi cần đăng nhập hoặc xác thực).

Mỗi cuộc trò chuyện dùng một phiên trình duyệt độc lập với hồ sơ tạm (không đọc dữ liệu đăng nhập của trình duyệt cá nhân) và tự dọn dẹp khi đóng ứng dụng. Bấm dừng giữa lúc chạy sẽ đóng phiên trình duyệt hiện tại.`,
  },

  "tool:canvas": {
    displayName: "Thao tác bảng vẽ",
    description: "Tạo mới, chuyển đổi, đổi tên và tự động sắp xếp bảng vẽ; thao tác nút, đường nối, góc nhìn và gọi hàm của nút.",
    readme: `# Thao tác bảng vẽ

Cho phép Agent trực tiếp thao tác trên bảng vẽ đang mở trong dự án để xây dựng và sắp xếp luồng nút.

## Cách sử dụng

Mở bảng vẽ của dự án rồi mô tả thao tác bạn muốn cho Agent, ví dụ: "Sắp xếp lại bảng vẽ cho gọn", "Thêm nút văn bản ghi phân cảnh này", hoặc "Nối ảnh tham chiếu này vào nút tạo video".

Có thể thao tác song song nhiều bảng vẽ trong cùng dự án mà không làm nhảy giao diện hiện tại (Agent lấy danh sách bằng \`getCanvas({include:["canvases"]})\` và truyền \`canvasId\` khi gọi công cụ).

## Tính năng hỗ trợ

- Tạo mới, chuyển đổi và đổi tên bảng vẽ.
- Thêm nút; di chuyển, đổi tên, chọn và xóa hàng loạt nút.
- Kết nối hàng loạt cổng nút tương thích và xóa đường nối chỉ định.
- Tự động sắp xếp toàn bộ bảng vẽ theo kích thước/kết nối hoặc điều chỉnh góc nhìn tới nút cần xem.
- Gọi chức năng do nút cung cấp như sửa văn bản, điền câu lệnh hoặc khởi chạy tạo media.

Công cụ này không có mục cấu hình riêng và không cần API Key.`,
  },

  "tool:ffmpeg": {
    displayName: "Xử lý media FFmpeg",
    description: "Dùng FFmpeg trên máy để xử lý âm thanh, video, hình ảnh trong không gian làm việc và tra cứu thông tin media bằng FFprobe.",
    readme: `# Xử lý media FFmpeg

Cung cấp cho Agent hai công cụ \`ffmpeg\` và \`ffprobe\`, dùng chung chương trình FFmpeg đã cấu hình trong Thị trường plug-in.

## Cách gọi

- \`ffprobe\` nhận đường dẫn tệp cùng các tham số gốc tùy chọn, ví dụ: \`{ "path": "assets/input.mp4", "options": ["-count_frames"] }\`.
- \`ffmpeg\` chạy tuần tự mảng \`steps\` và kết thúc bằng \`operation\` (mặc định \`run()\`), đồng thời hỗ trợ \`save\`, \`screenshots\`, \`concat\` hoặc tra cứu \`availableEncoders\`, \`availableCodecs\`, \`availableFormats\`, \`availableFilters\`.

## Đặc điểm thực thi

- Không giới hạn danh sách tham số FFmpeg, hỗ trợ chuỗi ảnh, phân đoạn HLS/DASH và nhiều đầu vào/đầu ra theo đúng cơ chế gốc của FFmpeg.
- Giữ nguyên kiểm tra ranh giới thư mục không gian làm việc, nhắc cài đặt khi thiếu FFmpeg và hỗ trợ hủy tác vụ đang chạy.`,
  },

  "tool:pluginDeveloper": {
    displayName: "Phát triển plug-in",
    description: "Viết, biên dịch và cài đặt plug-in nút hoặc công cụ ngay trong không gian làm việc hiện tại, đồng thời hỗ trợ chuẩn bị tải lên thị trường.",
    readme: `# Công cụ phát triển plug-in

Đây là công cụ tích hợp sẵn của Toonflow (mã nguồn tại \`packages/tools/pluginDeveloper\`) giúp viết, biên dịch và cài đặt các plug-in nút và công cụ mới ngay trong không gian làm việc.

- Lệnh \`guide\` đọc trực tiếp tài liệu SDK tích hợp sẵn.
- Các thư viện thông dụng được đóng gói sẵn trong tệp \`.tool.js\` và tự giải nén vào thư mục bộ nhớ đệm \`pluginResources/pluginDeveloper/\` ở lần build đầu tiên để hỗ trợ biên dịch ngoại tuyến.
- Lỗi cú pháp và lỗi kiểm tra đường dẫn sẽ được trả về trực tiếp để sửa nhanh.`,
  },

  "tool:sandbox": {
    displayName: "Sandbox chạy mã",
    description: "Chạy Bash, JavaScript và Python trong hệ thống tệp bộ nhớ độc lập, và lưu tệp kết quả khi cần.",
  },

  "tool:skillOperator": {
    displayName: "Trình quản lý Skill",
    description: "Liệt kê, đọc, tạo mới và chỉnh sửa thống nhất các kỹ năng (Skill) trong không gian làm việc và toàn cục.",
    configRules: {
      allowRead: {
        title: "Cho phép đọc",
        info: "Cho phép đọc nội dung kỹ năng và các tài liệu đính kèm.",
      },
      allowCreate: {
        title: "Cho phép tạo mới",
        info: "Cho phép tạo mới kỹ năng và tệp tài liệu, không ghi đè tệp đã có.",
      },
      allowUpdate: {
        title: "Cho phép chỉnh sửa",
        info: "Cho phép chỉnh sửa kỹ năng hiện có và các tệp tài liệu đính kèm.",
      },
    },
    readme: `# Trình quản lý Skill

Quản lý thống nhất việc liệt kê, đọc, tạo mới và chỉnh sửa kỹ năng thông qua công cụ \`skillOperator\`.

Ba công tắc cấu hình (Cho phép đọc, Cho phép tạo mới, Cho phép chỉnh sửa) mặc định đều bật; khi tắt quyền nào, thao tác tương ứng sẽ bị chặn. Thao tác liệt kê danh sách luôn khả dụng.

| action | Công dụng | Tham số |
| --- | --- | --- |
| \`list\` | Liệt kê tên, mô tả, nguồn và đường dẫn kỹ năng theo thời gian thực | Tùy chọn \`scope\` |
| \`read\` | Đọc nội dung kỹ năng hoặc tài liệu đính kèm | \`name\`, tùy chọn \`scope\`, \`path\` |
| \`create\` | Tạo kỹ năng mới hoặc tệp tài liệu (không ghi đè) | \`name\`, \`content\`, tùy chọn \`scope\`, \`path\` |
| \`update\` | Cập nhật toàn bộ nội dung tệp hiện có | \`name\`, \`content\`, tùy chọn \`scope\`, \`path\` |

\`scope\` hỗ trợ \`workspace\` (thư mục \`skill/\` của dự án) hoặc \`global\` (thư mục \`data/skills/\`). Kỹ năng mới cần tạo \`SKILL.md\` có frontmatter YAML hợp lệ với \`name\` trùng tên kỹ năng và \`description\` không rỗng.`,
  },

  "tool:trumanMap": {
    displayName: "Mô phỏng 3D TrumanMap",
    description: "Cho phép AI tạo và chỉnh sửa mô hình 3D theo mô tả trong bối cảnh mô phỏng 3D.",
    readme: `# Công cụ Mô phỏng 3D TrumanMap

Khi kho vật thể của Mô phỏng 3D chưa có đồ vật phù hợp, AI có thể tự tạo mô hình 3D mới theo mô tả của bạn và chỉnh sửa nhiều lượt dựa trên ảnh kết quả.

## Cách sử dụng

Mô tả vật thể bạn cần trong khung chat của trình chỉnh sửa bối cảnh 3D (ví dụ: "Tạo một quầy báo ven đường có mái che"). AI sẽ dựng mô hình, kiểm tra góc nhìn và chỉnh sửa đến khi đạt yêu cầu rồi đưa vào cảnh.

Lần đầu sử dụng cần có mạng để tải bộ dựng mô hình và máy chủ cần Node.js 22.2 trở lên.

## Lưu ý

- Mô hình tạo ra lưu tại \`assets/trumanMap/kiln/\` trong không gian làm việc, không ghi đè hay xóa sản phẩm sẵn có.
- Mỗi mô hình tối đa 50.000 tam giác; vật thể quá phức tạp nên tách nhỏ hoặc đơn giản hóa.
- Bộ dựng mô hình Kiln sử dụng giấy phép MIT (Copyright Matthew Kissinger) và được tải khi dùng lần đầu.`,
  },

  "tool:webFetch": {
    displayName: "Đọc nội dung trang web",
    description: "Đọc trang web công khai, văn bản thuần và JSON, tự động trích xuất nội dung tĩnh.",
    configRules: {
      timeoutMs: { title: "Thời gian chờ (ms)" },
      maxChars: { title: "Số ký tự nội dung tối đa" },
    },
    readme: `# Đọc nội dung trang web

Cho phép Agent đọc nội dung chính của một địa chỉ web công khai, phù hợp để tóm tắt bài viết, đối chiếu tài liệu hoặc phân tích văn bản/JSON.

## Cách sử dụng

Cung cấp đường dẫn và yêu cầu trong khung trò chuyện, ví dụ: "Đọc trang web này và tóm tắt các ý chính về sản xuất video, kèm nguồn dẫn." Nếu cần tìm nguồn trước, hãy kết hợp với công cụ "Tìm kiếm web".

## Tính năng hỗ trợ

- Trích xuất chữ từ HTML tĩnh, đồng thời đọc văn bản thuần và JSON.
- Trả về URL thực tế, mã trạng thái HTTP và nội dung (có đánh dấu nếu bị cắt bớt do vượt giới hạn).
- Không chạy mã JavaScript của trang web, không cho phép kèm tên đăng nhập/mật khẩu trong URL, theo tối đa 5 lần chuyển hướng và đọc tối đa 2 MiB nội dung giải nén.

## Cấu hình

Vào "Cài đặt → Thị trường plug-in → Đã cài đặt" tìm "Đọc nội dung trang web" và bấm "Cấu hình":

- **Thời gian chờ (ms):** Mặc định 20000 (phạm vi 1000–60000).
- **Số ký tự nội dung tối đa:** Mặc định 40000 (phạm vi 1000–100000).

Không cần API Key. Trang web phụ thuộc vào JavaScript để hiển thị nội dung có thể không đọc được đầy đủ.`,
  },

  "tool:webSearch": {
    displayName: "Tìm kiếm web",
    description: "Mặc định tìm kiếm web không cần API Key, có thể chuyển sang DeepSeek hoặc Tavily; trả về tiêu đề, liên kết và tóm tắt.",
    configRules: {
      provider: {
        title: "Dịch vụ tìm kiếm",
        options: {
          duckduckgo: "DuckDuckGo (Không cần Key)",
          deepseek: "DeepSeek",
          tavily: "Tavily",
        },
      },
      apiKey: {
        title: "DeepSeek API Key",
        placeholder: "Nhập DeepSeek API Key chính thức",
      },
      tavilyApiKey: {
        title: "Tavily API Key",
        placeholder: "Nhập Tavily API Key",
      },
      maxResults: { title: "Số kết quả tối đa" },
      timeoutMs: { title: "Thời gian chờ (ms)" },
    },
    readme: `# Tìm kiếm web

Tìm kiếm trên web công khai và trả về tiêu đề, đường dẫn nguồn cùng đoạn tóm tắt cho Agent. Mặc định dùng DuckDuckGo không cần đăng ký hay API Key, và hỗ trợ chuyển sang DeepSeek hoặc Tavily.

## Cách sử dụng

Nhập yêu cầu tra cứu trực tiếp trong cuộc trò chuyện, ví dụ: "Tìm các tài liệu mới về sản xuất video AI, liệt kê nguồn và ý chính." Khi cần đọc toàn văn bài viết, hãy kết hợp thêm công cụ "Đọc nội dung trang web".

## Cấu hình

Vào "Cài đặt → Thị trường plug-in → Đã cài đặt" tìm "Tìm kiếm web" và bấm "Cấu hình":

- **Dịch vụ tìm kiếm:** Mặc định DuckDuckGo (Không cần Key), có thể chọn DeepSeek hoặc Tavily.
- **DeepSeek API Key:** Bắt buộc nếu chọn DeepSeek (dùng khóa chính thức từ DeepSeek).
- **Tavily API Key:** Bắt buộc nếu chọn Tavily.
- **Số kết quả tối đa:** Mặc định 8 (phạm vi 1–20).
- **Thời gian chờ (ms):** Mặc định 30000 (phạm vi 1000–60000).

DuckDuckGo có thể gặp giới hạn tốc độ hoặc CAPTCHA tùy mạng; khi lỗi sẽ thông báo để bạn tự chuyển dịch vụ nếu muốn, không tự động chuyển sang dịch vụ trả phí.`,
  },

  "tool:workspace": {
    displayName: "Tệp không gian làm việc",
    description: "Đọc, liệt kê và chỉnh sửa tệp trong không gian làm việc hiện tại; tìm nội dung tệp, tìm tệp và tải ảnh từ xa vào dự án.",
    configRules: {
      readOnly: {
        title: "Chế độ chỉ đọc",
        info: "Khi bật chỉ cho phép đọc tệp, liệt kê thư mục và tìm kiếm trong không gian làm việc.",
      },
    },
    readme: `# Tệp không gian làm việc

Cho phép Agent đọc, liệt kê, tìm kiếm và chỉnh sửa các tệp trong không gian làm việc của dự án hiện tại, cũng như tải ảnh công khai từ internet về dự án.

## Cách sử dụng

Mở dự án rồi nêu rõ tên tệp và yêu cầu, ví dụ: "Đọc tệp kichban.md và tóm tắt" hoặc "Lưu phần thiết lập nhân vật này vào nhanvat.md". Đường dẫn tính tương đối theo không gian làm việc hiện tại.

## Tính năng hỗ trợ

- Liệt kê nội dung thư mục, đọc và tìm kiếm tệp.
- Tạo mới, ghi hoặc chỉnh sửa nội dung tệp trong dự án.
- Tải ảnh HTTP(S) công khai về \`assets/chatImages/\` (hỗ trợ PNG, JPEG, WebP, GIF, AVIF, BMP tối đa 20 MB; không hỗ trợ SVG, ảnh cần đăng nhập hoặc địa chỉ nội bộ).
- Đọc các kỹ năng toàn cục và tài liệu đính kèm (chỉ đọc).

## Cấu hình

Vào "Cài đặt → Thị trường plug-in → Đã cài đặt" tìm "Tệp không gian làm việc" và bấm "Cấu hình". "Chế độ chỉ đọc" mặc định tắt; khi bật chỉ cho phép đọc và liệt kê thư mục, không cho phép ghi, sửa hay tải ảnh. Công cụ không hỗ trợ xóa tệp, đổi tên hay chạy lệnh terminal.`,
  },
};

function getPluginEntry(type: PluginType, name: string): PluginLocaleEntry | undefined {
  if (locale.value !== "vi") return undefined;
  return vietnamesePlugins[`${type}:${name}`];
}

export function localizePluginName(type: PluginType, name: string, fallback?: string): string {
  return getPluginEntry(type, name)?.displayName ?? fallback ?? name;
}

export function localizePluginDescription(type: PluginType, name: string, fallback?: string): string {
  return getPluginEntry(type, name)?.description ?? fallback ?? "";
}

export function localizePluginReadme(type: PluginType, name: string, fallback?: string): string {
  return getPluginEntry(type, name)?.readme ?? fallback ?? "";
}

export function localizePluginConfigRules<T extends object>(type: PluginType, name: string, rules: T[]): T[] {
  const ruleMap = getPluginEntry(type, name)?.configRules;
  if (!ruleMap || !rules.length) return rules;
  return rules.map((rule) => {
    const raw = rule as Record<string, unknown>;
    const field = typeof raw.field === "string" ? raw.field : "";
    const localized = field ? ruleMap[field] : undefined;
    if (!localized) return rule;
    const next: Record<string, unknown> = { ...raw };
    if (localized.title) next.title = localized.title;
    if (localized.info) next.info = localized.info;
    if (localized.placeholder && typeof raw.props === "object" && raw.props !== null) {
      next.props = { ...(raw.props as Record<string, unknown>), placeholder: localized.placeholder };
    }
    if (localized.options && Array.isArray(raw.options)) {
      next.options = raw.options.map((option) => {
        if (!option || typeof option !== "object") return option;
        const item = option as Record<string, unknown>;
        const value = typeof item.value === "string" ? item.value : "";
        const label = value ? localized.options?.[value] : undefined;
        return label ? { ...item, label } : option;
      });
    }
    return next as T;
  });
}
