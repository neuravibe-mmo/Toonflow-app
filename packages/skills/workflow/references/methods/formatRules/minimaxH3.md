# Cấu trúc Prompt cho MiniMax H3

Định dạng và cách sử dụng prompt video cho MiniMax H3. H3 đọc prompt theo trình tự như một trục thời gian, tạo hình ảnh và âm thanh trong cùng một lượt (same pass). Cảm xúc phải được viết thành bộ phận cơ thể, trình tự và mức độ, tuyệt đối không viết các từ chỉ cảm xúc trừu tượng.

**Tài liệu này là ngoại lệ của nguyên tắc "toàn bộ bằng tiếng Trung"**: tên key, ký hiệu cảnh quay, thẻ (tag), bảng từ vựng, mẫu câu cố định là cú pháp cố định của model, bắt buộc giữ nguyên tiếng Anh, không dịch, không đổi chữ hoa/thường, không tự tạo từ mới. Phần tường thuật bên trong giá trị của key sử dụng tiếng Trung.

## 1. Khi nào chọn H3

Sự khác biệt giữa hai bộ định dạng nằm ở vật chứa cấu trúc: H3 là "key + một trục thời gian liên tục", còn Seedance là "khối (block) + vị trí phân tầng". Một video chỉ dùng một bộ duy nhất.

| Nhu cầu | Chọn |
|---|---|
| Tạo hình và âm thanh cùng lượt, khớp khẩu hình (lip-sync), lời thoại đa ngôn ngữ | H3 |
| Ghi rõ mức độ giữ lại cho từng tham chiếu (giữ hoàn toàn / giữ một phần / chỉ chuyển giao chuyển động) | H3 sáu key |
| Thời lượng đơn lẻ hoặc số lượng tham chiếu vượt quá giới hạn của H3 | Seedance |
| Địa lý không gian, hợp đồng ánh sáng (lighting contract), vật lý từng chất liệu, khóa theo nhóm viết rất chi tiết | Seedance |

Chuyển đổi định dạng giữa chừng chắc chắn sẽ bị mất thông tin, hãy xác nhận phần hao hụt trước khi chuyển:

| Chiều chuyển | Phần bị mất | Cách khắc phục |
|---|---|---|
| H3 → Seedance | Bốn cấp độ từ khóa giữ lại không có từ tương đương | Ghi vào câu trách nhiệm từng ảnh: "chỉ cung cấp X, phần còn lại do prompt chỉ định" |
| H3 → Seedance | Gắn kết người nói, động tác kết thúc câu, câu khóa miệng | Đưa vào khối điều kiện lời thoại của Seedance |
| Seedance → H3 | Khóa thuận chiều (Positive Lock), vật lý từng chất liệu, hợp đồng ánh sáng, địa lý không gian | Nén thành văn xuôi và một ít câu phủ định, độ chính xác chắc chắn giảm |
| Seedance → H3 | Sáu loại chuyển cắt (cut), số thứ tự tham chiếu dùng chung | Đổi thành `[Shot N] At MM:SS.mmm`; đổi sang bốn bộ thẻ Subject / Picture / Video / Audio |

## 2. Dung lượng (có tính thời điểm)

Thực hiện theo các giá trị này; nếu người dùng hoặc giao diện nền tảng cung cấp số liệu khác, tính theo số liệu mới.

| Hạng mục | Giá trị xuất phát |
|---|---|
| Thời lượng | Số nguyên giây từ 4–15 |
| Độ phân giải | 768P hoặc 2K |
| Tốc độ khung hình | 24fps |
| Âm thanh | Tạo cùng lượt với hình ảnh; hỗ trợ tiếng Trung, Anh, Pháp, Đức, Ý, Nhật, Hàn, Bồ Đào Nha, Nga, Tây Ban Nha, Ả Rập |
| Khung hình | adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16; text-to-video thuần bắt buộc phải chỉ định tỷ lệ cụ thể |
| Giới hạn tham chiếu | 9 ảnh / 3 video / 3 audio, tổng số trong một lần không quá 12 tệp; audio không thể là tham chiếu duy nhất |
| Loại trừ chế độ | Neo đơn ảnh loại trừ lẫn nhau với "chủ thể tái sử dụng"; neo hai khung hình đầu cuối chỉ dùng đúng hai ảnh |
| Giới hạn prompt | 7000 ký tự |
| Mặt tham số | Không có seed, negative prompt, guidance; câu phủ định viết thành văn xuôi (xem mục 9); tham số node không đưa vào nội dung chính |

## 3. Cấu trúc key

Thứ tự key là cố định. Sự khác biệt giữa ba key và sáu key không phải là độ chi tiết, mà là **có quan hệ tham chiếu hay không**.

**Ba key** (không có chủ thể tái sử dụng xuyên suốt các cảnh):

```
integrated_multimodal_description: {timeline từng cảnh; người nói (S1) và <d>[ngôn ngữ] lời thoại</d>; âm thanh đồng bộ theo cảnh cũng viết tại đây}
overall_soundscape: {âm thanh môi trường, tiếng động tác, giọng người phi ngôn ngữ; quan hệ tham chiếu audio}
non_diegetic_music: {nhạc cụ, nhịp điệu, biến đổi động; hoặc N/A}
```

**Sáu key** (nâng cấp nếu trúng bất kỳ điều kiện nào sau đây): cùng một nhân vật, bối cảnh hoặc đạo cụ cần tái sử dụng qua nhiều cảnh; cần chuyển giao chuyển động (motion transfer); cần sao chép hoặc tham chiếu audio; cần khai báo loại tác vụ trong summary; cần viết mức độ giữ lại cho từng tham chiếu.

```
subject_definitions:
<Subject 1> {nội dung}, đến từ <Picture 1>, giữ lại {đặc trưng cụ thể}.
<Video 1> đảm nhận {chỉnh sửa / tiếp nối / vai trò cấu trúc} (nếu áp dụng).
<Audio 1> cung cấp copy hoặc reference cho <Subject 1> (S1) (nếu áp dụng).

summary:
{nhãn loại tác vụ + quan hệ tham chiếu chính, một đoạn văn}

retention_analysis:
{cách thức giữ lại của từng tham chiếu}

detailed_description:
{viết từng cảnh theo thứ tự phát, chèn thẻ tham chiếu nội tuyến tại vị trí có hiệu lực}

overall_soundscape:
{âm thanh môi trường, tiếng động tác, giọng người phi ngôn ngữ; quan hệ tham chiếu audio}

non_diegetic_music:
{quan hệ giữa nhạc nền và audio tham chiếu; hoặc N/A}
```

Giữ lại toàn bộ cả sáu key; xóa các dòng `<Video N>` / `<Audio N>` không dùng tới; không có nhạc nền thì viết `N/A`. Không viết summary và retention_analysis như mô tả hình ảnh, nếu không phần nội dung chính sẽ biến thành sách hướng dẫn và chiếm dụng số lượng ký tự.

## 4. Ký hiệu cảnh quay (Shot tag)

| Vị trí | Cách viết |
|---|---|
| Cảnh đầu tiên | `[Shot 1]`, không kèm mốc thời gian |
| Mỗi cảnh tiếp theo | `[Shot N] At MM:SS.mmm` |
| Mốc thời gian | Tăng dần nghiêm ngặt, không vượt quá tổng thời lượng |

Thiếu mốc thời gian hoặc không tăng dần sẽ bị cắt thành trình chiếu ảnh (slideshow). Thay đổi khoảng cách ưu tiên diễn đạt bằng chuyển động máy quay, không cắt cứng (hard cut) sang cảnh mới.

## 5. Thẻ nội tuyến (Inline tag)

| Thẻ | Ngữ nghĩa |
|---|---|
| `<Subject N>` | Nội dung tái sử dụng trích xuất từ asset: người, vật, bối cảnh, trang phục, đạo cụ, giao diện, phong cách, động tác, hiệu ứng |
| `<Picture N>` | Bản thân bức ảnh đóng vai trò khung hình đầu, khung hình cuối, keyframe, điểm neo bố cục hoặc phương án storyboard |
| `<Video N>` | Video nguồn được chỉnh sửa / tiếp nối, hoặc cung cấp cảnh quay, nhịp điệu, cấu trúc thời gian, hoặc đảm nhận chuyển giao chuyển động |
| `<Audio N>` | Audio được sử dụng: sao chép, hoặc tham chiếu âm sắc, âm nhạc, nhịp phách |

- Khi ảnh chỉ dùng để định nghĩa nhân vật, sản phẩm, bối cảnh, trang phục, viết trong định nghĩa của `<Subject N>`, không tách riêng `<Picture N>`; chỉ tách riêng khi bản thân bức ảnh neo một khung hình nào đó.
- Một `<Subject N>` có thể đồng thời tham chiếu ảnh, video, audio.
- Trong mẫu câu cố định viết tên trần `Image 1` / `Video 1`; các vị trí còn lại viết `<Picture N>` / `<Video N>`.

## 6. Đối thoại và khẩu hình

| Hình thức | Cách viết |
|---|---|
| Đối thoại đơn | `(S1)：<d>[ngôn ngữ] {nguyên văn}</d>` |
| Nhiều người nói cùng lúc | `(S1,S2)：<d>[ngôn ngữ] {nguyên văn}</d>` |
| Thoại ngoài hình (OS/VO) | Khai báo off-screen, nhân vật nhìn thấy trong hình khép chặt môi |
| Nói tiếp qua cảnh | `<scenetrans>` |
| Ngắt quãng giữa chừng | `<cutoff>` |
| Không có đối thoại | Viết tường minh "không lời thoại, môi khép chặt suốt quá trình" |
| Chữ trên màn hình | Dùng ngoặc kép tiếng Anh trích nguyên văn: `có ghi "{nguyên văn}"` |

Mã số người nói đánh theo thứ tự phát ra tiếng `(S1)`, `(S2)`, cùng một người ở các cảnh sau tái sử dụng cùng mã số; danh tính, ngữ khí, động tác viết bên ngoài thẻ.

**Khẩu hình phải cấp đúng ngay ở tầng tạo sinh, không để lại cho hậu kỳ**:

1. Mỗi cảnh trong `<d>` tối đa một câu thoại, câu dài phải tách cảnh — câu dài là nguyên nhân hàng đầu gây trôi khẩu hình.
2. Sau câu thoại phải kèm một động tác kết thúc (quay đầu, đặt cốc xuống, cụp mắt) và viết môi khép lại; nếu không nói xong miệng vẫn cử động.
3. Cỡ cảnh của cảnh đối thoại nằm trong phạm vi trung cận cảnh (MCU) trở vào, chủ thể quá nhỏ thì đừng đánh cược vào khẩu hình.
4. Mô tả giọng nói viết rõ ngữ khí và nhịp điệu (trầm thấp, nói chậm rãi); mô tả âm sắc của cùng một nhân vật qua từng cảnh không được sửa một chữ.
5. Khi dùng tham chiếu audio, cắt đúng đoạn mục tiêu, chừa một chút khoảng lặng ở đầu và cuối, độ dài khớp với video.
6. Lời thoại bắt buộc phải đưa vào `<d>`; nếu không nằm trong thẻ/ngoặc, âm thanh sẽ biến thành thoại ngoài hình và miệng không cử động.

## 7. Bảng từ vựng cố định

**Loại tác vụ** (dùng cho summary, có thể kết hợp bằng `+`): `keyframe completion` / `reference generation` / `video editing` / `video continuation` / `audio reuse` / `audio reference`

**Từ khóa giữ lại** (dùng cho retention_analysis):

- Hình ảnh: `fully_preserved` (liệt kê cụ thể các đặc trưng bất biến) / `partially_preserved` (ghi rõ phần nào bị thay đổi) / `attribute_transfer` / `weak_reference` (chỉ tương đồng về hạng mục)
- Âm thanh: `fully_copy` / `partially_copy` / `reference` / `weak_reference`

**Chuyển động máy quay (Camera movement)**:

| Loại | Từ khóa |
|---|---|
| Thu phóng tiêu cự | Zoom In / Zoom Out |
| Tiến lùi theo chiều sâu | Push In / Pull Out |
| Trượt ngang | Truck Left / Truck Right |
| Nâng hạ | Pedestal Up / Pedestal Down |
| Lia máy | Pan Left / Pan Right / Tilt Up / Tilt Down |
| Quay vòng quanh | Arc Shot |
| Bám theo | Tracking Shot |
| Góc nhìn thứ nhất | POV |
| Xoay nghiêng | Roll Clockwise / Roll Counterclockwise |
| Rung lắc | Shake Slightly / Shake Strongly |
| Tĩnh | Static Shot |

Bổ ngữ nối ngay sau từ khóa chuyển động máy: biên độ `with small amplitude` / `with large amplitude`, tốc độ `at slow speed` / `at fast speed` (mức trung bình không cần viết). Chuyển động máy viết thành câu hoàn chỉnh, không dùng chỉ lệnh trong ngoặc đơn. Muốn khóa khung hình bắt buộc phải viết `Static Shot`.

## 8. Mẫu câu cố định

Sử dụng nguyên bản, không thêm bớt từ. Câu căn chỉnh chiếm riêng một dòng, viết trước các key nội dung chính.

```
Neo đơn ảnh (khung hình đầu):
For the target video, at 0.00 seconds, <Picture 1> from [Shot 1] is fully referenced.

Neo song ảnh (khung hình đầu + khung hình cuối):
Picture 1 from [Shot 1] aligns to 0.00 seconds; Picture 2 from the actual final [Shot N] aligns to the exact S.SS-second end time.

Neo đơn ảnh (chỉ khung hình cuối):
<Picture 1> from the actual final [Shot N] aligns to the exact S.SS-second end time.

Neo khung hình giữa chừng:
At {MM:SS.mmm}, the composition aligns to <Picture N>.

Chuyển giao chuyển động:
Use Image 1 for the subject's appearance and identity.
Use Video 1 for the body movement only.
The subject from Image 1 performs the same movement as Video 1,
in a plain studio with soft even lighting, full body in frame.
```

Khi không có neo ảnh thì không có dòng căn chỉnh, nội dung chính bắt đầu từ `integrated_multimodal_description:`. Khai báo giữ lại của chuyển giao chuyển động viết vào retention_analysis: `Chuyển động cơ thể, nhịp điệu và di chuyển vị trí của Video 1 được attribute_transfer sang <Subject 1>, giữ lại trình tự thời gian diễn xuất nhưng không sao chép khung hình.`

## 9. Phủ định và ranh giới năng lực tham chiếu

**Không có negative prompt, phủ định dạng văn xuôi là công cụ kiểm soát nghịch hướng duy nhất**, viết ở cuối detailed_description hoặc tách thành một dòng riêng. Bắt buộc phải khóa ba nhóm sau:

- **Vật phẩm nhắc trong lời thoại không đồng nghĩa với vật phẩm trong khung hình**: lời thoại nói "tôi nhớ khẩu súng đó", thì trong khung hình không được xuất hiện khẩu súng.
- **Không cần nhạc nền thì phải viết tường minh "không có nhạc nền"**; cần nhạc nền thì viết nhạc cụ, nhịp điệu, biến đổi động, không được đồng thời vừa viết nhạc vừa viết `N/A`.
- **Nhân vật hoặc đám đông không được phép xuất hiện phải viết thành một điều riêng.**

Tự hỏi theo từng mục: model có khả năng vẽ thừa cái gì, thiếu cái gì, làm động đạo cụ nào, đổi bộ quần áo nào nhất. Phủ định mà viết thành "không có thứ kỳ quặc", model sẽ không biết phải khóa cái gì.

**Chuyển giao chuyển động là bám theo cấp độ ngữ nghĩa, không phải khóa cấp độ khung xương**: câu chuyển giao phải ghi rõ `body movement only`; retention_analysis dùng `attribute_transfer` và ghi "không sao chép khung hình"; mỗi động tác phải viết rõ ai, làm gì, biên độ, tốc độ, trạng thái kết thúc; xoay vòng hoặc chuyển động máy phức tạp phải thêm neo khung hình giữa chừng; nhiều nhân vật cùng khung hình mỗi người một câu động tác độc lập. Nếu chỉ viết "tham chiếu động tác của video", ngoại hình cũng sẽ bị bê sang theo; nếu mục giữ lại viết thành `fully_preserved`, cả đoạn hình ảnh sẽ bị sao chép nguyên xi.

**Góc máy (Camera placement) viết thành quan hệ không gian**: máy đặt ở đâu, quay về hướng nào, chủ thể quay mặt hướng nào, hậu cảnh là gì — bốn yếu tố này ít nhất phải viết hai yếu tố. Hậu cảnh là điểm neo để kiểm chứng góc máy, khi đổi góc máy thì mô tả hậu cảnh phải thay đổi theo; hai cảnh đánh đối (shot/reverse shot) có hướng ngược nhau, bên đặt máy đi thành từng cặp (quay Giáp từ sau vai phải hướng về Ất, thì quay Ất từ sau vai trái hướng về Giáp). Chỉ viết "quay qua vai (OTS)" sẽ cho ra chiều cao và hướng quay ngẫu nhiên.

## 10. Truy vấn ngược khi bị lỗi

Mỗi lỗi đối chiếu với một dòng bên dưới, chỉ sửa nguyên nhân gốc của dòng đó.

| Hiện tượng | Nguyên nhân gốc | Cách sửa |
|---|---|---|
| Động tác sai, thứ tự lộn xộn | Không viết theo thời gian, một cảnh có nhiều biến đổi chính | Viết từng cảnh từng nhịp (beat), mỗi cảnh một biến đổi chính kèm trạng thái kết thúc |
| Biểu cảm cứng đờ, như tượng | Cảm xúc chưa được vật lý hóa, nhân vật không nói chưa được giao chỉ lệnh | Bổ sung ánh mắt, mí mắt, khóe miệng, nhịp thở, bàn tay |
| Khẩu hình mấp máy loạn, trôi | Không có thoại nhưng chưa khóa miệng, chưa gắn người nói, câu dài chưa tách, sau thoại không có động tác kết thúc | Làm theo 6 điều về khẩu hình ở mục 6 |
| Âm thanh thành thoại ngoài hình, miệng không động | Lời thoại chưa đưa vào `<d>` | Đưa lời thoại vào `<d>` |
| Nhân vật bị trôi, tự đổi trang phục | Mục giữ lại chưa liệt kê đặc trưng cụ thể, trạng thái trang phục chưa khai báo | Bổ sung định nghĩa `<Subject N>` và đặc trưng giữ lại; đổi trang phục thì đổi mô tả |
| Cảnh cắt loạn, thành trình chiếu ảnh | Thiếu mốc thời gian hoặc không tăng dần | Mốc thời gian tăng dần, thay đổi khoảng cách dùng chuyển động máy |
| Muốn khóa khung hình nhưng kết quả lại chuyển động | Chưa viết `Static Shot` | Bổ sung `Static Shot` |
| Âm nhạc không đúng | Dùng từ trừu tượng viết nhạc nền, hoặc các key âm thanh mâu thuẫn nhau | Viết nhạc cụ, nhịp điệu, biến đổi động, hoặc `N/A` |
| Hậu cảnh bị lật ngược | Chuyển động máy xoay vòng chỉ cấp một ảnh tham chiếu hậu cảnh | Thêm neo khung hình giữa chừng |

Một câu nghiệm thu cuối cùng: nhẩm dựng lại trong đầu từng cảnh một, mỗi cảnh đều phải nhìn thấy hình ảnh, nghe thấy âm thanh và biết máy quay di chuyển thế nào.

## 11. Tự kiểm tra trước khi bàn giao

Trước khi bàn giao mỗi prompt hãy rà soát từng hạng mục. Trình bày kết quả trong câu trả lời, mỗi mục một dòng, mỗi mục ghi rõ căn cứ (ví dụ: “Số thứ tự tham chiếu: bản này đánh số liên tiếp 1–3, định nghĩa khớp với nội dung chính”), mục nào chưa chắc chắn thì ghi “Chưa kiểm tra”, không viết chung chung “Đạt hết”, không gộp thành một đoạn văn; không dán bảng tự kiểm tra này vào nội dung chính của prompt.

- [ ] Toàn bộ prompt đã được lưu đầy đủ: node văn bản thẻ cảnh quay (shot card) trên canvas, hoặc tệp bản thảo công việc trong thư mục dự án; không phải chỉ nằm trong hội thoại
- [ ] Một tệp viết nhiều bản thì mỗi bản đều là toàn văn có thể lấy ra dùng độc lập: không viết “giống bản trên”
- [ ] Trong mô tả không dán văn bản phong cách hình ảnh, không nhắc lại phong cách hình ảnh (ảnh tham chiếu đã mang sẵn phong cách); chỉ khi bản này hoàn toàn không có ảnh tham chiếu mới đặt văn bản phong cách hình ảnh ở đầu key mô tả đầu tiên (`integrated_multimodal_description` của ba key, `detailed_description` của sáu key), và phải khớp từng chữ một với mục `## Phong cách hình ảnh (## 画风)` trong `AGENTS.md`
- [ ] Tên key, thẻ (tag), bảng từ vựng cố định viết tiếng Anh theo đúng tài liệu này, thứ tự key không bị thay đổi
- [ ] Phủ định chỉ xuất hiện dưới dạng văn xuôi ở cuối phần mô tả, toàn bộ phần còn lại của nội dung chính là trạng thái khẳng định
- [ ] Đối chiếu từng cảnh với khung hình mở đầu và nhịp đầu tiên: động tác đã làm xong ở phần mở đầu thì không diễn lại lần nữa trong mô tả; vị trí và hướng quay của nhân vật (khuôn mặt, thân người, đầu xe) nhất quán trước sau
- [ ] Chỉ diễn các động tác nằm trong phạm vi phân cảnh của bản này: việc bản trước đã làm xong thì không làm lại, việc của bản sau không làm trước
- [ ] Rà soát một lượt theo việc camera đang ở phía nào: người quay lưng về phía camera không thể thấy mặt, không viết ánh sáng và biểu cảm trên mặt; người và động vật có mặt ở bản trước thì bản này hoặc ở trong khung hình, hoặc phải viết rõ đi đâu; một bàn tay tại một thời điểm chỉ cầm một món đồ
- [ ] Mốc thời gian tăng dần qua từng cảnh, tổng các cảnh cộng lại bằng thời lượng của bản này; thời lượng của bản này là số nguyên giây, nằm trong giới hạn một lần tạo
- [ ] Lời thoại đưa hết vào `<d>`, khớp từng chữ một với kịch bản; mỗi cảnh `<d>` tối đa một câu; cảnh không có đối thoại phải viết môi khép chặt
- [ ] Cửa sổ thời gian của mỗi câu thoại đủ để đọc: số chữ ÷ số giây cửa sổ thời gian không vượt quá 5; tính ra từng câu một rồi viết vào phần tự kiểm tra, vượt quá thì tách cảnh hoặc kéo dài thời lượng
- [ ] `<Subject N>`, `<Picture N>` đánh số liên tiếp từ 1, định nghĩa khớp với nội dung chính; tham chiếu chưa xuất ảnh thì viết “Chờ bổ sung: {tên asset}”, không coi như đã gắn kết
