# MV Lyric (Phiên bản Lời bài hát)

Chủ thể khung hình là **chính phần chữ (text)**: không có diễn viên, không có bối cảnh; cỡ chữ, độ đậm (font weight) và cách xuất hiện chính là cỡ cảnh và chuyển động máy quay (camera movement). Tiêu chí đánh giá: tạm dừng ở bất kỳ frame nào cũng phải đọc rõ chữ, khớp đúng lời và không bị tràn lề.

## I. Phù hợp / Không phù hợp

- Phù hợp: bản lyric chính thức của ca khúc; đoạn cắt điệp khúc trước khi phát hành (15–30 giây); lyric card tỷ lệ dọc; các phiên bản đa tỷ lệ cho cùng một ca khúc.
- Không phù hợp: có diễn xuất của diễn viên và tự sự → `musicVideo.md`; cần khớp khẩu hình (lip-sync) → `musicVideo.md`; dựng cắt theo nhịp bằng footage → `beatSyncedMontage.md`; intro thương hiệu → `titleSequence.md`.
- **Nguyên tắc cốt lõi: đổ toàn bộ một đoạn phiên khúc (verse) lên kín màn hình cùng lúc không phải là thiết kế.** Chữ là nhân vật chính, chuyển động là dấu câu.

## II. Câu hỏi bắt buộc khi khởi động

Hỏi từng câu một.

1. Làm cả bài hay chỉ một đoạn cắt điệp khúc? — Quyết định thời lượng và khối lượng dàn trang (typography).
2. Cần mấy tỷ lệ khung hình? — Mỗi tỷ lệ phải dàn trang lại riêng, không phóng to/thu nhỏ (scale).
3. Có cần phụ đề song ngữ không?
4. Đâu là 2–3 từ khóa đắt giá nhất trong điệp khúc muốn nhấn mạnh? — Quyết định cấp độ nhấn mạnh (emphasis level).

Nếu khách hàng nói "tùy bạn quyết định", chốt phương án: 1 đoạn cắt điệp khúc 27 giây, khung dọc, đơn ngữ, bản cả bài sẽ dàn riêng; ghi chú rõ có thể thay đổi.

## III. Quy cách kỹ thuật

| Hạng mục | Giá trị khởi điểm | Ghi chú |
|---|---|---|
| Đoạn cắt điệp khúc | 15–30 giây; ở mức 100 BPM khoảng 27 giây | Mỗi clip chỉ làm một đoạn điệp khúc |
| Cả bài | Theo độ dài ca khúc, thường 3–5 phút | |
| Chiều cao chữ | Chế độ từng từ (word-by-word) chiếm 18–28% chiều cao khung hình (dọc), 22–32% (ngang); chế độ từng dòng 6–8% / 7–9% | Không đổi cấp cỡ chữ trong cùng một clip |
| Độ rộng dòng | Khung dọc ≤ 24 ký tự; khung ngang ≤ 20 ký tự | |
| Độ trễ/sớm khi vào hình | Chữ hard cut vào sớm 1–2 frame; chữ trượt vào (slide), thu phóng (scale) sớm 3–5 frame | Chữ hiện muộn hơn tiếng hát là nguyên nhân số một gây cảm giác nghiệp dư |
| Độ tương phản | Chữ với nền ≥ 4.5:1; khi đè lên footage ≥ 7:1 | Nếu chưa đủ thì thêm lớp nền đen 20–30% hoặc đổ bóng (drop shadow) |
| Vùng an toàn (Safe Zone) | Chữ khung dọc nằm trong khoảng ngang 8–88%, dọc 15–75%; khung ngang chừa lề 5%; khung vuông 6% | Tránh chữ ở rìa bị giao diện nền tảng che mất |
| Lời bài hát & trình bày | Không sửa một chữ nào trong lời; giữ nguyên dấu câu, viết hoa/viết thường và các đoạn lặp lại | |

## IV. Cấu trúc

Chuẩn đoạn cắt điệp khúc 27 giây (100 BPM, 11 ô nhịp):

| Phân đoạn | Thời lượng | Tỷ lệ | Phần chữ cần làm gì |
|---|---|---|---|
| Giữ tên bài hát | 0–2.4 giây | 0–9% | Tên ca khúc và ca sĩ, chữ nhỏ, đứng yên |
| Phiên khúc (verse) từng câu | 2.4–12 giây | 9–44.4% | Mỗi câu một dòng, hiện lần lượt từng câu; cỡ chữ ổn định |
| Điệp khúc (chorus) từng từ | 12–21.6 giây | 44.4–80% | Từ khóa phóng to gấp 1.6–2 lần, cho phép đổi màu, đảo màu (invert), đập mạnh xuống |
| Giữ câu kết | 21.6–27 giây | 80–100% | Dòng cuối cùng giữ đủ 1.5 giây, kết thúc đúng vào phách cuối |

Với bản cả bài, chia theo cấu trúc ca khúc: Intro (tên bài hát chữ nhỏ đứng yên) → Verse (từng câu) → Chorus (phóng to từ khóa) → Gian tấu (để trống hoặc chỉ giữ lại một từ) → Chorus 2 (mạnh hơn lần đầu) → Outro (dòng cuối giữ tối thiểu 1.5 giây).

Ba ràng buộc cứng: khớp lời trước, thiết kế sau (chỉ dàn trang khi timecode từng từ đã được duyệt chuẩn); mỗi màn hình chỉ 1 đến 2 dòng; chỉ dùng 3 cấp độ nhấn mạnh — 0.5x (hát thì thầm/nhẹ), 1x (bình thường), 1.6–2x (trọng âm điệp khúc).

## V. Danh mục tài nguyên

| Tài nguyên | Bắt buộc không | Ghi chú |
|---|---|---|
| Nguyên văn lời bài hát | Bắt buộc | Không sửa dù chỉ một chữ; giữ nguyên dấu câu, viết hoa/thường và đoạn lặp |
| Bảng timecode từng từ | Bắt buộc | Từ, điểm vào (in-point), điểm ra (out-point), cấp độ nhấn mạnh; đối chiếu theo waveform |
| Font chữ | Bắt buộc | Dùng thống nhất một họ font (font family) xuyên suốt các tỷ lệ |
| Bảng màu | Bắt buộc | Đúng 3 giá trị: màu nền, màu chữ, màu nhấn; không thêm màu thứ 4 |
| Footage nền | Nếu có phải đồng nhất | Hoa văn, hạt (particle), cảnh trống (empty shot); cùng một footage không được áp hai bộ chỉnh màu khác nhau |
| Frame đầu làm ảnh bìa | Bắt buộc | Frame đầu tiên chính là ảnh bìa (cover) |

**Không đưa chữ vào mô hình tạo sinh**: tên bài hát, lời bài hát, nhãn góc màn hình đều phải ghép ở khâu hậu kỳ. Quá trình generate chỉ tạo chất liệu nền (hạt nhiễu grain, vân giấy, đốm sáng, cảnh trống), mỗi clip một yếu tố, các đoạn lặp (loop) phải làm riêng.

## VI. Áp dụng phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách áp dụng cho thể loại này |
|---|---|---|
| S1 | — | Xuất bảng timecode lời bài hát + bảng phân đoạn + phân cấp nhấn mạnh; khớp lời trước, thiết kế sau |
| S2–S3 | [Thiết kế tài nguyên](../../methods/assetDesign.md) I; [Ánh sáng và màu sắc](../../methods/lightingAndColor.md) V, VI | Chỉ dựng đúng một biểu tượng thị giác (visual symbol); làm 2 frame chốt thiết kế (style frame) cho bản verse và bản chorus để xác nhận độ dày nét chữ và độ tương phản |
| S4 | [Ánh sáng và màu sắc](../../methods/lightingAndColor.md) IV; [Cách viết Prompt](../../methods/promptWriting.md) II, IV | Chỉ viết prompt cho footage nền; nền chỉ cần một lớp chất liệu (texture), không tạo "bối cảnh phức tạp"; ánh sáng chỉ làm một lớp, đừng để vùng sáng chói (highlight) nuốt mất chữ; mô tả nền đặt làm hằng số, không trôi lệch giữa các đoạn |
| S5 | [Canvas và bàn giao](../../methods/canvasAndDelivery.md) III | Dựng trước đoạn cắt 27 giây để kiểm tra nhịp độ, sau đó mới triển khai cả bài; toàn bộ điểm vào của chữ gắn trên cùng một timeline chính |
| S6 | [Âm thanh](../../methods/sound.md) VI | Âm thanh dùng bản master gốc, không xử lý lại; phụ đề dùng chung timecode với hình ảnh |

Các phần không dùng cho thể loại này: cốt truyện và biên kịch, phần nhân vật trong thiết kế tài nguyên, diễn xuất và chuyển động.

## VII. Quy trình sản xuất

| Giai đoạn | Công việc của thể loại này | Đầu ra |
|---|---|---|
| S0 | Chốt thời lượng, tỷ lệ khung hình và đơn/song ngữ | Quy cách |
| S1 | Bảng timecode lời bài hát + bảng phân đoạn + phân cấp nhấn mạnh | Ba bảng dữ liệu |
| S2 | Kiểm kê font chữ, bảng màu, footage nền, ảnh bìa | Bảng tài nguyên |
| S3 | Frame chốt thiết kế (1 bản verse, 1 bản chorus) | Style frame |
| S4 | Prompt cho footage nền | Prompt nền |
| S5 | Kiểm chứng đoạn cắt → bản cả bài; dàn trang lại cho từng tỷ lệ | Thành phẩm |
| S6 | Căn chỉnh phụ đề; song ngữ tách dòng không vượt độ rộng dòng | Phụ đề |
| S7 | Nghiệm thu riêng từng tỷ lệ; xuất ảnh bìa | Gói bàn giao |

## VIII. Danh sách nghiệm thu

- [ ] Tạm dừng ở bất kỳ frame nào cũng đọc rõ chữ, khớp đúng lời và không vượt ra ngoài vùng an toàn
- [ ] Đoạn cắt dài 15–30 giây, bản cả bài 3–5 phút
- [ ] Độ tương phản đạt chuẩn, chỗ nào thiếu đã thêm lớp lót nền
- [ ] Mọi chữ xuất hiện không được muộn hơn thời điểm cất giọng hát
- [ ] Một màn hình không quá 2 dòng, độ rộng dòng hợp lý
- [ ] Lời bài hát không bị sai sót dù một chữ
- [ ] Mỗi tỷ lệ được dàn trang riêng, không dùng cách phóng to/thu nhỏ (scale)

## IX. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Chữ chậm hơn tiếng hát nửa nhịp | Chưa căn chuẩn timecode | So từng từ theo waveform, cho chữ vào sớm 1–5 frame |
| Một dòng đọc không kịp | Đưa cả câu dài lên màn hình | Tách thành 2 dòng, ngắt sau dấu câu hoặc trước từ nối |
| Nhạc nhanh nhưng chữ nháy từng từ kín màn hình | Tốc độ hát trên 3 từ/giây mà vẫn dùng chế độ từng từ | Đổi sang chế độ karaoke cả dòng, tô sáng (highlight) từ đang hát ngay trong dòng |
| Điệp khúc không bùng nổ | Cả bài dùng chung một cỡ chữ và hiệu ứng động | Phóng to từ khóa, thêm một lần đảo màu hoặc hiệu ứng đập mạnh |
| Chữ mảnh đè lên nền hoa văn bị mờ | Nét chữ quá mảnh, nền quá rối | Đổi font dày nét hơn, thêm lớp nền tối |
| Chữ khung dọc bị sát mép hoặc che khuất | Dàn theo vùng an toàn của khung ngang | Dàn trang lại theo chuẩn khung dọc |
| Phụ đề song ngữ bị dồn thành 4 dòng | Mỗi ngôn ngữ bị rớt thành 2 dòng | Giữ 1 dòng tiếng chính, 1 dòng tiếng phụ; quá dài thì tách sang màn hình tiếp theo |
| Footage nền lấn át phần chữ | Nền generate quá rườm rà | Chỉ giữ một lớp chất liệu nền, giảm độ sáng (darken) xuống 20–30% |

## X. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế; lời bài hát dưới đây mang tính minh họa.

- Yêu cầu: "Bài hát mới của tôi sắp phát hành, làm trước một bản lyric video đoạn điệp khúc."
- Chốt thông số: đoạn cắt điệp khúc 27 giây; khung dọc; đơn ngữ.

Bảng timecode từng từ (sản phẩm của S1, trích đoạn điệp khúc):

| Từ | Điểm vào | Điểm ra | Nhấn mạnh |
|---|---|---|---|
| Tôi | 12.00 | 12.40 | 1x |
| không | 12.40 | 12.75 | 1x |
| quay | 12.75 | 13.60 | 1.8x, đảo màu trắng |
| đầu | 13.60 | 14.20 | 1.8x, đảo màu trắng |
| nữa | 14.20 | 14.90 | 0.5x |

Triển khai cấu trúc: 0–2.4 giây giữ tên bài hát và ca sĩ bằng chữ nhỏ; 2.4–12 giây phần verse hiện từng câu một dòng; 12–21.6 giây phần điệp khúc hiện từng từ, hai từ "quay đầu" phóng to đập mạnh xuống; 21.6–27 giây giữ dòng cuối đủ 1.5 giây. Mỗi từ xuất hiện sớm hơn điểm cất giọng 2 frame.

Footage nền: một lớp vân giấy cũ kèm các đốm sáng trôi chậm, generate một đoạn loop 5 giây, giảm sáng 25%.

Chỗ dễ sai nhất: dùng thẳng timecode từ công cụ chuyển giọng nói thành văn bản tự động (auto-transcribe). Auto-transcribe thường bị trễ nửa nhịp, bắt buộc phải rà lại từng từ theo waveform.
