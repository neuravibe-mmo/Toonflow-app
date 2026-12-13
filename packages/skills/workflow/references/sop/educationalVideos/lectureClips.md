# Biên tập cắt ghép bài giảng livestream (Lecture Clips)

Cắt lại **buổi giảng đã diễn ra xong xuôi đó** thành những nội dung có thể xem độc lập: một buổi livestream, một lần quay màn hình, một đoạn phát lại (replay). Không giảng lại từ đầu, chỉ quyết định nhát dao cắt rơi vào đâu. Tiêu chuẩn đánh giá: Cắt bất kỳ một đoạn nào gửi riêng cho người chưa từng nghe buổi đó, trong vòng 6 giây họ có biết mình đang xem cái gì không? Nếu không biết, đó là do cắt sai ranh giới, chứ không phải do dựng chưa đủ hoa mỹ.

## 1. Phù hợp / Không phù hợp

- Phù hợp: Biên tập tái chế từ replay livestream, khóa học quay màn hình, video đào tạo nội bộ, bài thuyết trình và khóa học công khai; cùng một nguồn tư liệu cần xuất ra đồng thời "bản đầy đủ chia chương" và nhiều clip cắt nhỏ.
- Không phù hợp: Khóa học chưa diễn ra → `courseVideo.md` / `skillTutorial.md`; livestream bán hàng nối mic → `ecommerceAds/livestreamClips.md`; phỏng vấn và tọa đàm bàn tròn → `interviewPodcast.md`.
- Tuyến chính là dựng phim, tạo sinh AI chỉ dùng để bổ sung sơ đồ minh họa và animation trình diễn; khi người dùng chỉ cần dựng phim thuần túy và không cần tạo sinh gì cả, giải thích ranh giới theo mục 1 của `sopRouting.md`.

## 2. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một, mỗi câu đưa ra hai lựa chọn cụ thể.

1. **Lần này cần bàn giao những gì?** "Một bản replay chia chương, 6–10 clip cắt nhỏ, hay cả hai?"
2. **Có slide bài giảng không?** — Có slide bài giảng thì nhát cắt đi theo lúc lật trang; không có thì chỉ có thể đi theo đoạn lời nói.
3. **Clip cắt nhỏ thiên về loại nào: câu nói đắt giá / quan điểm, hỏi đáp, hay ví dụ thực tế & hướng dẫn thao tác?**

Nếu người dùng bảo "tùy bạn sắp xếp" thì chốt: 1 bản replay chia chương + 6 clip cắt nhỏ, cắt theo ranh giới slide bài giảng, ghi chú có thể chỉnh sửa lại sau.

## 3. Quy cách

| Hạng mục | Giá trị xuất phát | Ghi chú |
|---|---|---|
| Tiểu mục replay | 8–15 phút một mục, mỗi mục 1–2 chương | Mỗi mục 2–4 ý kiến thức |
| Chương | 60 phút cắt thành 6–10 chương | Mỗi 6–10 phút một ranh giới, ranh giới rơi vào điểm chuyển trang slide |
| Loại clip cắt nhỏ | Quan điểm đắt giá 30–90 giây; Hỏi đáp 2–5 phút; Tình huống thực tế 5–10 phút; Thao tác mẫu 3–8 phút | Mỗi clip bắt buộc phải xếp vào một loại |
| Phụ đề | Bản ngang mỗi dòng ≤ 20 chữ, một màn hình một dòng; clip dọc phải đặt lại cỡ chữ | Không dùng sai chính tả, chữ dị thể |
| Kỷ luật điểm cắt | Không hạ dao cắt ở giữa câu đang nói dở; tiêu đề viết thành câu hỏi hoặc câu kết luận, không dùng "chấn động", "phải xem" | |

## 4. Cấu trúc

Hai hình thức bàn giao dùng hai bộ cấu trúc riêng, không làm lẫn lộn.

**Bản replay đầy đủ** (theo chương trình buổi học, ranh giới do chương trình quyết định): Phần mở đầu chỉ giữ ≤ 30 giây (giảng viên nói "buổi học này giải quyết vấn đề gì", phần chào hỏi xã giao cắt bỏ); đầu mỗi chương có một trang thẻ chương (số chương + một câu kết luận, 2 giây); trong chương giữ lại phần giảng và minh họa viết bảng, xóa bỏ đoạn chỉnh thiết bị, uống nước, tìm tệp; kết thúc là danh sách tổng kết + bài tập hoặc bước tiếp theo, end-card 5 giây.

**Clip cắt nhỏ** (mốc chuẩn 60 giây):

| Phân đoạn | Thời lượng | Tỷ trọng | Phân đoạn này phải hoàn thành việc gì |
|---|---|---|---|
| Móc câu (Hook) | 0–3 giây | 0–5% | Tung kết luận ra trước, vào thẳng lời nói |
| Dẫn nhập | 3–9 giây | 5–15% | Dùng chung một đoạn dẫn 6 giây, nói rõ "chương mấy, giảng gì" |
| Lập luận | 9–45 giây | 15–75% | Một lý do + một phần trình diễn hoặc số liệu |
| Điểm chốt | 45–60 giây | 75–100% | Một câu có thể áp dụng thực hiện ngay, hoặc "bản đầy đủ xem tại trang chủ" |

Các loại clip khác co giãn đoạn lập luận theo thời lượng, phần móc câu và điểm chốt vẫn chiếm 5% và 25%.

Ràng buộc cứng: nhát cắt đi theo lúc chuyển trang slide, không đi theo khoảng ngừng giọng nói (hạ dao cắt trước điểm chuyển trang 2–3 giây); đầu và cuối mỗi clip cắt nhỏ đều chừa 2–3 giây đệm; đầu mỗi đoạn chỉ đưa đúng một câu ngữ cảnh; tiêu đề viết thành câu hỏi hoặc kết luận; cả lô clip dùng chung một đoạn dẫn nhập, chung một bộ thông số.

## 5. Danh sách tài nguyên

| Tài nguyên | Có cần không | Làm bảng chuẩn | Giải thích |
|---|---|---|---|
| Slide bài giảng & bản chép lời | Bắt buộc | — | Ghi riêng một bản các mốc thời gian lật trang để làm căn cứ đặt điểm cắt; điểm cắt đối chiếu theo bản chép lời |
| Thẻ chương / Thẻ từ khóa | Bắt buộc | Quy chuẩn đồ họa | Một mẫu dùng chung bố cục cho cả lô; một màn hình không quá 8 chữ |
| Intro & Chuyển cảnh | Bắt buộc | Quy chuẩn đồ họa | Thống nhất 3–5 giây, không thiết kế riêng cho từng clip |
| Sơ đồ minh họa / Animation trình diễn | Có điểm khó mới cần | Tùy tình huống | Cơ chế trừu tượng mới làm; quay thực tế minh họa được thì đừng làm animation; hình tạo sinh ghi nhãn "Minh họa" |

## 6. Gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Hạng mục này áp dụng như thế nào |
|---|---|---|
| S1 | [Kịch bản & Lời bình](../../methods/scriptsAndNarration.md) mục 1, 4, 6 | Xuất ra hai bảng: Bảng chương (theo chương trình) + Bảng ứng viên clip cắt nhỏ (chọn vài mục ở mỗi nhóm: kết luận, phản trực giác, con số, câu chuyện, tranh luận) |
| S2–S3 | [Thiết kế tài nguyên](../../methods/assetDesign.md) mục 1; [Ánh sáng & Màu sắc](../../methods/lightingAndColor.md) mục 6 | Phối màu sơ đồ minh họa chốt chết một lần, xuyên suốt các cảnh không bị lệch màu |
| S4 | [Thiết kế cú máy](../../methods/shotDesign.md) mục 7; [Cách viết Prompt](../../methods/promptWriting.md) mục 1 | Chỉ viết cho sơ đồ minh họa và animation trình diễn bổ sung; cảnh minh họa chốt cứng góc nhìn và khoảng cách ("nhìn thẳng từ trên xuống, cách mặt bàn 40 cm"), viết theo ba nhịp "Xuất hiện → Chú thích → Dừng giữ" |
| S5 | [Canvas & Bàn giao](../../methods/canvasAndDelivery.md) mục 3 | Chia chương trước, cắt clip nhỏ sau; cả lô xuất ra một lượt, thông số thống nhất |
| S6 | [Âm thanh](../../methods/sound.md) mục 9; [Kịch bản & Lời bình](../../methods/scriptsAndNarration.md) mục 6 | Cắt bỏ từ đệm cửa miệng và khoảng lặng dài; cả lô đồng nhất độ lớn âm thanh (loudness) |

Hạng mục này không dùng tới: câu chuyện & biên kịch, diễn xuất & chuyển động, phân đoạn & lắp ráp.

## 7. Quy trình sản xuất

| Giai đoạn | Hạng mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt hình thức bàn giao và số lượng clip; nhận video gốc, slide bài giảng, bản chép lời | Quy cách |
| S1 | Bảng chương + Bảng ứng viên clip cắt nhỏ | Hai bảng |
| S2 | Kiểm kê video gốc, slide bài giảng, bản chép lời | Bảng tư liệu |
| S3 | Làm thống nhất một bộ thẻ chương, thẻ từ khóa, intro | Template |
| S4 | Prompt sơ đồ minh họa và animation trình diễn (có thể để trống) | Danh sách cảnh bổ sung |
| S5 | Chia chương → cắt clip nhỏ | Replay + Clip cắt nhỏ |
| S6 | Phụ đề, độ lớn âm thanh | Phụ đề + Bản mix |
| S7 | Nghiệm thu riêng bản replay và clip cắt nhỏ; đính kèm danh sách chương và danh sách đoạn đã xóa | Thành phẩm + Tệp đính kèm |

## 8. Danh sách nghiệm thu

- [ ] Xem riêng bất kỳ một đoạn nào, trong 6 giây biết ngay đang giảng nội dung gì
- [ ] Không có đoạn nào bắt đầu từ giữa câu nói dở; đầu và cuối mỗi clip cắt nhỏ đều chừa 2–3 giây
- [ ] Mỗi clip cắt nhỏ thuộc về một trong bốn loại, thời lượng rơi vào đúng khoảng tương ứng
- [ ] Bản replay đầy đủ có thể nhảy theo chương; 60 phút chia làm 6–10 chương
- [ ] Độ rộng dòng phụ đề phù hợp, thuật ngữ và danh từ riêng đã được đối chiếu kiểm tra

## 9. Lỗi thường gặp & Cách khắc phục

| Triệu chứng | Nguyên nhân | Cách khắc phục |
|---|---|---|
| Bấm mở clip cắt nhỏ không hiểu đang nói về cái gì | Cắt theo khoảng ngừng giọng nói, cắt trúng giữa câu dở | Đổi sang cắt theo lúc chuyển trang slide, hạ dao cắt trước điểm chuyển trang 2–3 giây |
| Một lô clip nhìn như tám sự kiện khác nhau | Mỗi clip làm một intro riêng | Cố định một đoạn dẫn nhập 6 giây, dùng chung cho cả lô |
| 30 giây đầu không có thông tin | Giữ nguyên cả phần chào hỏi, chỉnh thiết bị | Bắt đầu từ đúng câu "buổi học này giải quyết vấn đề gì" |
| Tiêu đề thẻ chương là cụm danh từ | Chép nguyên xi tiêu đề PPT | Sửa thành câu hỏi hoặc câu kết luận: "Ngân sách bắt đầu tính từ khoản nào?" |

## 10. Ví dụ

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Yêu cầu: "Một buổi livestream 60 phút 'Người mới lập ngân sách năm như thế nào', có file PPT, muốn dựng bản replay và các clip cắt nhỏ."
- Chốt thông số: 1 bản replay chia chương + 6 clip cắt nhỏ; cắt theo điểm lật trang slide.
- Một câu tóm tắt: Bất kỳ đoạn nào gửi riêng ra ngoài, trong 6 giây đều biết ngay "đây đang giảng bước nào trong việc lập ngân sách".

Bảng chương (cắt theo điểm chuyển trang):

| Chương | Tiêu đề dạng kết luận | Timecode video gốc | Điểm chuyển trang |
|---|---|---|---|
| Mở đầu | Buổi học này giúp bạn lập xong bản ngân sách năm đầu tiên | 00:02:10–00:02:40 | Trang 2 |
| 1 | Ngân sách tính trước từ các khoản chi cố định | 00:02:40–00:10:30 | Trang 3 |
| 2 | Mỗi tháng để lại 10% làm quỹ "bất ngờ" | 00:10:30–00:18:50 | Trang 8 |
| 3 | Chia nhỏ các khoản lớn trong năm về từng tháng | 00:18:50–00:27:20 | Trang 12 |

Ứng viên clip cắt nhỏ:

| Clip cắt nhỏ | Loại | Thời lượng | Nguồn |
|---|---|---|---|
| "Tại sao phải tính chi phí cố định trước" | Quan điểm đắt giá | 50 giây | Từ 00:04:12 Chương 1, hạ dao cắt trước khi chuyển trang 2 giây |
| Học viên hỏi "Lương không cố định thì làm sao" | Hỏi đáp | 3 phút | Từ 00:15:30 Chương 2 |

Chỗ dễ sai nhất: nhát cắt rơi đúng vào chỗ giảng viên ngập ngừng, giây đầu tiên của đoạn mới lại là tiếng "Ừm...". Sửa bằng cách hạ dao cắt trước khi chuyển trang 2–3 giây, ngay giây đầu tiên đã có người đang nói rành mạch.
