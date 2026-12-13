# Tùy chọn ưu tiên

Tài liệu này cung cấp **giá trị gợi ý và giải thích trường thông tin**, không phải tùy chọn đã có hiệu lực; thói quen của dự án cụ thể chỉ được ghi vào `AGENTS.md` trong thư mục dự án sau khi người dùng xác nhận từng mục. Quy tắc chung nằm trong `SKILL.md` và `references/sop/`.

## Lưu ở đâu

Tài liệu này là **giá trị gợi ý và giải thích trường thông tin**. Tùy chọn của dự án cụ thể được ghi trong **`AGENTS.md` của thư mục dự án** (cùng cấp với canvas), không ghi ngược lại vào tệp này.

Trong `AGENTS.md` cố định bốn mục: Phong cách hình ảnh, Model, Khung hình, Tùy chọn sản xuất.

```markdown
# AGENTS

## Phong cách hình ảnh
(Văn bản mô tả phong cách hình ảnh sau khi chốt bản, dùng tiếng Trung, dán nguyên văn; không chèn ảnh xác nhận)

## Model
- Hình ảnh: (Chờ xác nhận)
- Video: (Chờ xác nhận)

## Khung hình
- Khung hình chính: (Chờ xác nhận)
- Tỷ lệ: (Chờ xác nhận)
- Biến thể: (Chờ xác nhận)

## Tùy chọn sản xuất
- Tổ chức canvas: (Chờ xác nhận)
- Thư viện tài sản: (Chờ xác nhận)
- Đặt tên: (Chờ xác nhận)
- Duyệt phim: (Chờ xác nhận)
- Âm thanh video: Mặc định bật tạo âm thanh (tạo cùng lượt khi model hỗ trợ)
```

Giữ nguyên các nội dung khác mà người dùng đã viết sẵn trong `AGENTS.md`, chỉ sửa mấy mục này. **Bạn không tự ý thêm mục khác**: mô tả dự án, cốt truyện, thể loại, quyết định dùng một lần (ví dụ "lần này tạm chưa tạo") thì ghi vào bản nháp làm việc hoặc tệp trạng thái trong thư mục dự án, không ghi vào `AGENTS.md`.

## Quy tắc Model và Prompt

Model gợi ý (hỏi người dùng trước, xác nhận xong mới ghi):

| Mục | Gợi ý |
|---|---|
| Model hình ảnh | Bản「全能图片」(Ảnh toàn năng) mới nhất của nhà cung cấp ToonFlow, chọn mức độ phân giải thấp nhất |
| Model video | Seedance mới nhất của nhà cung cấp ToonFlow, chọn mức độ phân giải thấp nhất |

Mức thấp nhất là điểm khởi đầu: khi thành phẩm cần chất lượng hình ảnh cao hơn thì mới nâng, không nâng mặc định.

## Khung hình và Hình thái

Khung hình là tùy chọn kỹ thuật của dự án, không ghi trong SOP. Chốt trước khi khởi công:

| Mục | Ghi gì |
|---|---|
| Dọc/Ngang | Màn hình dọc, màn hình ngang, hay cần cả hai |
| Tỷ lệ chính | 9:16, 16:9, 6:7, 1:1, dự án chỉ chốt một tỷ lệ chính |
| Biến thể | Có cần xuất thêm tỷ lệ cắt clip/phân phối riêng không |
| Mức độ phân giải | Gợi ý mức thấp nhất, cần mới nâng |

Hình thái phổ biến (giá trị xuất phát, không phải quy định cứng): màn hình dọc 9:16, 6:7, màn hình ngang 16:9, bản vuông 1:1. Chọn loại nào do tùy chọn dự án quyết định.

**Định dạng Prompt đi theo model đã chọn.** Video dùng Seedance thì đọc `references/methods/formatRules/seedance.md`, dùng MiniMax H3 thì đọc `references/methods/formatRules/minimaxH3.md`; ảnh tài sản đọc `references/methods/formatRules/assets.md`. Một video chỉ dùng một bộ định dạng video, không chạy song song hai loại. Khi đổi sang model khác mà chưa có tệp tương ứng, hãy tham chiếu bản gần nhất để viết, và báo cho người dùng biết model này chưa có quy tắc định dạng sẵn, trước khi tạo hàng loạt cần thử trước 1 clip.

## Cách sử dụng

- Trước khi khởi công đọc `AGENTS.md` của dự án; nếu chưa có thì tạo một bản mẫu **Chờ xác nhận**, không điền sẵn giá trị mặc định.
- **Không được tự ý mặc định ngầm.** Ba phần model, khung hình, tài sản và canvas phải hỏi từng mục một, mỗi lần một câu; những gì người dùng đã nói rõ thì nhắc lại một lượt để họ xác nhận coi như đã hỏi; xác nhận mục nào ghi mục đó, mục chưa xác nhận ghi "Chờ xác nhận". Chỉ khi họ nói "tùy bạn quyết" thì mới chốt theo giá trị gợi ý, đồng thời nêu rõ đã chọn gì và có thể lật lại; câu này chỉ áp dụng cho mục đang hỏi hiện tại, mục tiếp theo vẫn hỏi như bình thường.
- Những phần còn thiếu hoặc chưa chắc chắn thì hỏi từng câu một, không tung ra năm câu cùng lúc.
- Thứ tự ưu tiên: điều người dùng nói rõ ngay tại chỗ > bản tùy chọn này > mặc định của phương pháp luận.
- Khi người dùng đổi cách làm: làm theo cách mới trước, làm xong thì sửa lại mục này và ghi ngày tháng.
- Không ghi nội dung dự án, cốt truyện, quyết định dùng một lần vào đây. Ở đây chỉ ghi những thói quen sẽ dùng lặp lại.

## I. Tài sản và Canvas

**Mặc định: đặt tất cả trong một canvas.** Tài sản, node phong cách hình ảnh, thẻ shot và node video của từng tập (hoặc từng clip) đều nằm trong cùng một canvas, phân chia theo khu vực. Khi hỏi về tổ chức canvas hãy đề xuất cách này trước; nếu người dùng nói "sao cũng được", "tùy bạn quyết", thì chốt phương án này.

| Cách làm | Bố trí thế nào | Khi nào dùng |
|---|---|---|
| Tất cả trong một canvas (mặc định) | Khu tài sản, node phong cách hình ảnh, khu vực từng tập nằm chung trong một canvas | Phần lớn dự án; video đơn lẻ hay phim dài tập đều giống nhau |
| Tài sản một canvas + Mỗi tập một canvas | Tài sản gom vào một canvas, mỗi tập tách riêng một canvas, canvas của tập tham chiếu đến tài sản | Chỉ dùng khi người dùng chọn cách này, ví dụ số tập nhiều và họ muốn quản lý tách biệt |

Thư viện tài liệu: tài sản đưa vào thư viện trước, lưu một bản; trong canvas chỉ giữ tham chiếu, không sao chép thành nhiều bản.

## II. Bố cục Canvas

- Node văn bản phong cách hình ảnh đặt ở trên cùng, khu tài sản nằm bên dưới nó; mỗi tập một khu vực riêng, xếp theo số tập từ trái sang phải, trong khu vực đó thẻ shot ở bên trái, node video ở bên phải. Khi tách thành nhiều canvas, trong canvas của từng tập cũng đặt thẻ shot bên trái, node video bên phải.
- Nối dây: thẻ shot nối theo thứ tự tới node video; node phong cách hình ảnh đặt riêng, không nối dây.
- Khi nội dung nhiều lên thì phân chia theo khu vực và thu phóng để xem, không tự ý tách canvas; chỉ khi người dùng yêu cầu tách mới tách.
- Khi nào đưa lên canvas: chốt phong cách hình ảnh xong thì tạo node văn bản phong cách hình ảnh; chốt kịch bản, bảng tài sản xong thì tạo node văn bản tương ứng; mỗi Prompt chốt xong thì tạo một node văn bản thẻ shot. Chỉ khi không ghi được vào canvas (công cụ báo lỗi, không có công cụ canvas) thì mới chỉ ghi vào bản nháp làm việc, và nói một câu trong phần phản hồi; các lý do như "chưa đến bước đó", "tạm lưu bằng chữ trước" không tính là không ghi được. Khi dùng được lại thì chuyển lên canvas.

## III. Đặt tên

- Canvas: mặc định một canvas, dùng tên dự án; các khu vực gọi là `Tài sản`, `Tập N`. Khi người dùng chọn tách riêng, canvas mới gọi là `Tên dự án-Tài sản`, `Tên dự án-Tập N`.
- Node: nhân vật dùng tên nhân vật, bối cảnh dùng tên bối cảnh, thẻ shot dùng số hiệu shot.
- Tài sản: `Nhân vật-Trạng thái-Phiên bản`; trạng thái mới đặt tên mới, không ghi đè tệp cũ.
- Phiên bản: `v1`, `v2`; không viết `final`, mới nhất, đã sửa.

## IV. Thư viện tài liệu và Tham chiếu

- Tài sản vượt qua 10 lần kiểm thử mới đưa vào thư viện; chưa đạt thì không đưa vào thư viện.
- Trong canvas dùng tham chiếu, không sao chép node; cùng một tài sản chỉ bảo trì một bản duy nhất.
- Trong Prompt dùng mã số hoặc tên trong thư viện, giữ thống nhất với thư viện.
- Khi tài sản trong thư viện sửa đổi phiên bản, chỉ làm lại các tập tương ứng theo phạm vi ảnh hưởng, không chạy lại toàn bộ phim.

## V. Prompt và Tạo sinh

- Phong cách hình ảnh: lấy `## Phong cách hình ảnh` trong `AGENTS.md` làm nguồn duy nhất, lấy nguyên văn, không viết lại, không dựa theo trí nhớ. Node văn bản phong cách hình ảnh trên canvas là bản sao nguyên văn của nó; khi hai nơi không khớp thì lấy `AGENTS.md` làm chuẩn và đồng bộ lại node. Đầu Prompt ảnh tài sản dán nguyên văn đoạn này; Prompt video không dán phong cách hình ảnh, phong cách hình ảnh sẽ được đưa vào thông qua ảnh tham chiếu đã cố định; chỉ khi một video hoàn toàn không có ảnh tham chiếu nào thì mới dán văn bản phong cách hình ảnh ở phần đầu.
- Tài sản: lấy theo tham chiếu, không mô tả lại ngoại hình.
- Model tạo sinh: theo「Quy tắc Model và Prompt」; âm sắc TTS, nguồn nhạc: chưa chốt, chốt xong mới ghi.
- **Tạo âm thanh cho video: mặc định bật** (tạo âm thanh cùng lượt khi model hỗ trợ). Trong Prompt vẫn viết như bình thường tạp âm nền, sự kiện âm thanh theo giây và「không viết nhạc」, không được lược bỏ khối âm thanh chỉ vì đang bật mặc định. Chỉ tắt tạm thời với shot hát, và thuộc diện xử lý lỗi chứ không phải mặc định: thu track trước rồi khóa khẩu hình — cách làm xem mục một trong `references/methods/sound.md`.

## VI. Duyệt phim và Bàn giao

- Gợi ý làm bản nháp trước, thành phẩm sau; khi khách hàng yêu cầu ra thẳng thành phẩm thì làm theo khách hàng.
- Người duyệt phim, số vòng sửa tối đa: chưa chốt.
- Điền ngược lại vào node nào, xuất ra đâu, lưu trữ ở đâu: chưa chốt.

## VII. Tùy chọn gợi ý: Phim ngắn / Truyện tranh động (chỉ có hiệu lực sau khi xác nhận)

Dưới đây chỉ là gợi ý, chưa có hiệu lực; hỏi qua từng mục, người dùng gật đầu mới ghi vào `AGENTS.md`:

1. Đặt tất cả trong một canvas: node phong cách hình ảnh ở trên, khu tài sản chia theo nhân vật, bối cảnh, đạo cụ, mỗi tập một khu vực riêng.
2. Tài sản làm xong đưa vào thư viện trước, trên canvas giữ tham chiếu.
3. Khu vực mỗi tập chỉ đặt: thẻ shot của tập đó, node video.
4. Giữa các tập không sao chép node tài sản, chỉ tham chiếu; tránh cùng một nhân vật xuất hiện hai phiên bản.
5. Chỉ khi người dùng muốn quản lý tách riêng tài sản và các tập thì mới đổi thành "tài sản một canvas + mỗi tập một canvas".

## VIII. Chờ xác nhận

Chưa chắc chắn thì hỏi trước, không tự ý quyết thay người dùng:

- Thư viện tài liệu có cho phép cùng một tài sản được nhiều tập tham chiếu đồng thời hay không
- Khu vực mỗi tập đặt tên theo số tập hay theo tiêu đề
- Âm sắc TTS, nguồn nhạc
- Giới hạn số vòng duyệt phim, vị trí lưu trữ bàn giao

## IX. Định dạng ghi chép

Trong `AGENTS.md` liệt kê bằng câu ngắn, không kẻ bảng dài. Khi thay đổi thì bổ sung ngày tháng vào cuối mục:

```markdown
## Model
- Hình ảnh: ToonFlow bản「全能图片」(Ảnh toàn năng) mới nhất, độ phân giải thấp nhất
- Video: ToonFlow bản Seedance mới nhất, độ phân giải thấp nhất

## Khung hình
- Khung hình chính: Màn hình dọc / Màn hình ngang
- Tỷ lệ: 9:16 / 16:9 / 6:7 / 1:1 (dự án chốt một tỷ lệ chính)
- Biến thể: Có cần xuất thêm tỷ lệ cắt clip hay không

## Tùy chọn sản xuất
- Tổ chức canvas: Tất cả trong một canvas, khu tài sản chia theo nhân vật/bối cảnh/đạo cụ, mỗi tập một khu vực (xác nhận ngày 2026-11-26)
- Tạo âm thanh cho video: Mặc định bật (xác nhận ngày 2026-11-26)
```

## X. Không ghi vào

- Cốt truyện cụ thể, lời thoại, tên khách hàng
- Quyết định dùng một lần (lần này làm trước 30 giây)
- Phỏng đoán chưa được xác nhận
- Quy tắc chung (những phần đó nằm trong SKILL và SOP)
