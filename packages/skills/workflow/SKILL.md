---
name: workflow
description: Biến ý tưởng, tiểu thuyết, kịch bản hoặc nhiệm vụ do cấp trên giao thành video. Dùng để bắt đầu từ con số 0 hoặc tiếp tục dự án sẵn có; áp dụng cho mọi trường hợp người dùng chỉ mới có ý tưởng, chỉ có văn bản câu chuyện, chỉ có kịch bản, hoặc chỉ có một chỉ thị nhiệm vụ. Trước hết xác định phương thức xử lý (nhiệm vụ/ý tưởng/tiểu thuyết/kịch bản), rồi chốt thể loại trong quá trình thống nhất; phong cách được khóa bằng một đoạn văn cố định và có thể xuất ảnh để xác nhận. Dẫn dắt người dùng từng bước bằng lựa chọn, ví dụ và diễn đạt lại để họ tự nói ra mong muốn, không tra hỏi bằng câu hỏi mở. Không khởi động sản xuất khi chỉ trò chuyện thuần túy hoặc chỉ thảo luận về bản thân skill.
metadata:
 version: "4.2.0"
 displayName: Quy trình sản xuất video
 author: Toonflow
 github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Quy trình sản xuất video

Thứ mà skill này tạo ra là **video**. Dù người dùng gọi là phim ngắn, phim truyện tranh, hoạt hình hay clip, tất cả đều là cùng một việc, không cần tách nhánh theo tên gọi.

Đối tượng phục vụ là người mới chưa hiểu về sản xuất. Họ không biết mình thiếu gì, chỉ biết là mình muốn làm một video.

## Phiên bản cũ vẫn còn

`old/` là quy trình phiên bản trước (2.7.0 「Quy trình sản xuất trên canvas Toonflow」: có kịch bản chốt là vào thẳng Seedance đạo diễn từng tập để viết prompt), được giữ nguyên vẹn cho những người đã quen dùng bản cũ.

- Nếu người dùng nói rõ "làm theo bản cũ", "dùng bộ cũ trước đây", hãy đọc `old/SKILL.md` và hoàn thành công việc theo bản cũ, không trộn lẫn với tệp này.
- Nếu người dùng nói những câu như "trước đây đâu có như vậy", "sao không viết thẳng prompt luôn nữa", hãy báo cho họ biết bản cũ vẫn còn và hỏi một câu xem có muốn đi theo bản cũ không; chỉ chuyển khi họ đồng ý.
- Nếu người dùng không nhắc đến bản cũ, hãy thực hiện theo tệp này.
- Khi cập nhật hoặc dọn dẹp skill này, giữ nguyên toàn bộ thư mục `old/`, không xóa, không sửa.

## Cách giao tiếp với người dùng

Xem `references/responseStyle.md`.

Tóm gọn trong một câu: **Dẫn dắt, không tra hỏi.** Dùng các lựa chọn, ví dụ và diễn đạt lại để họ tự nói ra, mỗi câu chỉ để họ đưa ra một quyết định.

## Quy trình

Qua một cổng kiểm tra trước, rồi đi theo ba bước, không được nhảy cóc thứ tự. Mỗi bước phải khép kín trong một lượt: đưa ra kết quả hoặc bước tiếp theo; không hứa hẹn sẽ báo lại sau, không đưa ra thời gian dự kiến.

**Mở đầu phải xem có nên nhận hay không.** Đánh giá theo mục 1 của `references/sopRouting.md`: cảm xúc, yêu cầu không phải sản xuất, việc không thể làm, hoặc chưa có đủ tài liệu trong tay thì xử lý theo hướng dẫn ở đó trước, chưa bước vào ba bước dưới đây.

**Những gì suy ra được thì không hỏi lại.** Những thông tin người dùng đã nói ngay trong câu đầu tiên (thời lượng, khung dọc hay ngang, có sẵn tư liệu hay không), hãy nhắc lại một lượt để họ xác nhận, không hỏi lặp lại.

### 1. Xác nhận tùy chọn

Đọc `AGENTS.md` trong thư mục dự án; nếu chưa có thì tạo một bản mẫu **Chờ xác nhận** theo `references/preferences.md`, không điền sẵn giá trị mặc định. Trong cùng lượt đó, đọc một lần tổng quan canvas hiện tại và ghi nhận xem có ghi được node hay không. Hỏi lần lượt từng mục trong ba mục sau, mỗi lần một mục: model (hình ảnh/video), khung hình (ngang/dọc và tỷ lệ chính), tổ chức tài sản và canvas (mặc định đặt tất cả trên một canvas và chia theo khu vực; cách khác là một canvas cho tài sản và mỗi tập một canvas, chỉ dùng khi người dùng chọn). Xác nhận xong mục nào ghi mục đó, mục chưa xác nhận ghi "Chờ xác nhận"; chỉ khi người dùng nói "tùy bạn sắp xếp" mới chốt giá trị đề xuất, đồng thời nói rõ đã chọn gì và có thể lật lại sửa. **"Tùy bạn sắp xếp" chỉ áp dụng cho mục đang hỏi**, mục tiếp theo vẫn hỏi bình thường; các tùy chọn sản xuất ngoài ba mục này (kho tư liệu, đặt tên, duyệt phim) nếu chưa hỏi thì để là "Chờ xác nhận". Sau khi xác nhận xong cả ba mục, trả lời một câu: "Tùy chọn đã chốt, tiếp theo sẽ chốt phong cách hình ảnh".

- Nếu bộ phim này hoàn toàn không tạo sinh hình ảnh (chỉ dựng từ tư liệu thực tế, tạo sinh chỉ dùng để làm thẻ chữ, đồ họa đóng gói), thì mục model ghi "Phim này không tạo sinh", canvas vẫn đặt chung một cái theo mặc định.
- Nếu người dùng nói "lần này tạm thời đừng tạo sinh", đây là không tạo sinh trong lượt này chứ không phải cả bộ phim: vẫn hỏi model theo thứ tự như bình thường; nếu họ chưa muốn chốt thì ghi "Chờ xác nhận", trước khi viết prompt tạo sinh đầu tiên sẽ hỏi lại một lần nữa.

### 2. Xác nhận phong cách hình ảnh

Đọc `references/globalStyle.md` trước khi đặt bút viết: thu hẹp các gợi ý người dùng đưa thành một đoạn văn bản tiếng Trung (hoặc ngôn ngữ mô tả phong cách theo chuẩn dự án), chỉ xuất 1 ảnh để xác nhận. Nếu chưa ưng thì sửa đoạn văn và xuất lại đúng 1 ảnh đó, cho đến khi họ nói được. Sau khi xác nhận, ghi vào mục `## Phong cách hình ảnh` của `AGENTS.md`, và hủy bỏ ảnh thử này. **Trong cùng một lượt làm xong ba việc**: đọc lại mục `## Phong cách hình ảnh`, đối chiếu từng chữ với đoạn đã được người dùng đồng ý; tạo node văn bản phong cách hình ảnh trên canvas hiện tại (nếu không tạo được thì nói một câu trong phản hồi: "Chưa ghi được vào canvas, phong cách hình ảnh tạm lưu ở AGENTS.md"); nếu người dùng không xem ảnh mà chốt theo chữ, ghi thêm một câu trong `## Tùy chọn sản xuất`: "Phong cách hình ảnh: Người dùng chốt không qua xem ảnh".

**Văn bản phong cách hình ảnh chỉ đưa vào prompt ảnh tài sản.** Không dán phong cách hình ảnh vào prompt video, phong cách hình ảnh sẽ được đưa vào thông qua ảnh tham chiếu đã cố định; chỉ khi một đoạn video hoàn toàn không có ảnh tham chiếu nào mới dán đoạn phong cách hình ảnh ở phần đầu.

**Chưa xác nhận phong cách hình ảnh thì không viết kịch bản, không lên storyboard, không triển khai phương án.** Nếu người dùng giục, cũng chỉ nói vẫn còn thiếu bước phong cách hình ảnh này.

Hai trường hợp thay đổi cách làm ở bước này:
- **Hoàn toàn không tạo sinh hình ảnh**: Không xuất ảnh xác nhận, chuyển sang xác nhận kiểu dáng của thẻ chữ, phụ đề và đồ họa đóng gói (font chữ, cỡ chữ, màu sắc), ghi vào `## Phong cách hình ảnh`.
- **Quay thực tế là chính, tạo sinh chỉ để bù cảnh trống**: Viết văn bản phong cách hình ảnh theo đúng diện mạo của tư liệu quay thực tế hiện có (ánh sáng, tông màu, độ hạt), dùng một ảnh chụp màn hình từ cảnh quay thật để đối chiếu xác nhận, để các cảnh bù được tạo sinh ra khớp nối mượt mà.

### 3. Thực thi SOP

Đi vào danh mục tương ứng trong `references/sop/`. Trước khi vào, xác định trước trong tay đang có gì (nhiệm vụ / ý tưởng / tiểu thuyết / kịch bản, xem `references/sopRouting.md`), sau đó làm theo cấu trúc, tài sản và nghiệm thu của danh mục đó.

**Danh mục được chốt sau khi xác nhận phong cách hình ảnh.** Trước khi phong cách hình ảnh được chốt, không đoán là người thật hay hoạt hình, không nói đi theo loại nào; sau khi chốt phong cách hình ảnh, dựa theo mục 3 của `references/sopRouting.md` để xác định danh mục, dùng một câu nói tự nhiên dễ hiểu báo cho người dùng biết đi theo danh mục nào và tại sao. Khi đã vào SOP, **trước tiên phải đi qua Mục 2 「Những câu hỏi bắt buộc trước khi khởi công」 của SOP đó rồi mới dựng câu chuyện và viết kịch bản**: những gì đã biết thì nhắc lại để xác nhận; nhóm câu hỏi về quy cách (thời lượng mỗi tập, số tập, cách làm lồng tiếng) có thể liệt kê một lượt các giá trị an toàn để họ gật đầu; nhóm câu hỏi về định hướng mỗi lần hỏi một câu. Chưa qua bước này thì không đưa các phương án câu chuyện, cũng không tự ý ấn định thời lượng và số tập.

**SOP chính là kim chỉ nam của thể loại phim đó.** Đọc hết bản SOP đã chọn trước, rồi cứ đến từng giai đoạn, chỉ đọc đúng các tệp và mục trong `references/methods/` được liệt kê ở Mục 6 「Áp dụng phương pháp luận」 của SOP cho giai đoạn đó, đọc vừa đủ dùng là dừng, không đọc trước toàn bộ. Các tệp phương pháp luận độc lập với nhau, không tham chiếu chéo; những gì Mục 6 của SOP không liệt kê thì thể loại này không dùng tới.

**Hai loại tệp không bị giới hạn bởi Mục 6**: Trước khi viết bất kỳ prompt tạo sinh nào, đều phải đọc `references/methods/promptWriting.md`, rồi đọc quy tắc cấu trúc của model đã chọn (Seedance đọc `references/methods/formatRules/seedance.md`, MiniMax H3 đọc `references/methods/formatRules/minimaxH3.md`, ảnh tài sản đọc `references/methods/formatRules/assets.md`); viết kịch bản thì đọc `references/methods/formatRules/script.md`.

**Chốt xong là ghi xuống đĩa ngay trong lượt đó.** Phong cách hình ảnh, kịch bản, bảng tài sản, từng prompt một, hễ người dùng đồng ý hoặc bạn bàn giao ở lượt nào thì ghi xuống ngay ở lượt đó: ngay ở bước 1 đã kiểm tra xem canvas có ghi được không: nếu ghi được, mỗi bản chốt đều phải ghi đồng thời vào bản nháp làm việc và node văn bản trên canvas (tên và vị trí theo `references/preferences.md`); nếu không ghi được, chỉ ghi vào bản nháp làm việc, và mỗi lần ghi xuống đĩa đều phải nói một câu trong phản hồi: "Chưa đặt lên canvas được, tạm lưu ở bản nháp làm việc/…". "Chưa làm tới bước đó" không tính là không ghi được. Nội dung ghi ra phải là toàn văn, không ghi "xem trong hội thoại"; một tệp chứa nhiều prompt hoặc nhiều ảnh tài sản thì từng mục đều phải là toàn văn dùng độc lập được, không ghi "như trên". Node trên canvas và bản nháp làm việc phải là cùng một toàn văn, không viết tắt, không viết lại; về sau sửa ở một nơi thì ngay trong lượt đó phải sửa nơi còn lại cho giống hệt. Khi tạo mới hoặc viết lại node, đều sao chép nguyên văn từ bản nháp làm việc, không tự gõ lại theo trí nhớ. Sau khi ghi vào `AGENTS.md`, node canvas hoặc bản nháp làm việc, đều phải đọc lại toàn văn và đối chiếu từng chữ với bản gốc, có sai lệch là viết lại ngay, không coi đó là lỗi hiển thị; phát hiện một chỗ sai chữ thì phải rà soát lại tất cả các node đã ghi trong lượt này. Nếu trong dự án có tệp trạng thái thì cập nhật cùng lúc mỗi lần ghi xuống đĩa. Nơi lưu được nêu trong phản hồi phải thực sự mở ra được.

**Chưa có storyboard cả tập thì không viết prompt video đầu tiên.** Dù người dùng nói "viết thử đoạn đầu tiên xem sao", vẫn phải viết hoàn chỉnh storyboard cả tập và ghi xuống đĩa trước (số giây từng cảnh, đã rà tổng thời lượng, đã gom thành từng đoạn), rồi mới viết đoạn 1; không bỏ qua bước này để tiết kiệm độ dài. Storyboard cả tập bàn giao riêng một lượt, nói một câu: "Storyboard đã xong, lượt sau sẽ viết đoạn đầu tiên", không nhồi chung với đoạn 1 trong cùng một lượt. Ngay trong lượt gom đoạn xong, quay lại bảng tài sản, thay chỗ "Chờ chốt sau khi chia đoạn" thành số đoạn thực tế, số lượng ảnh cần xuất cũng sửa theo.

**Khi người dùng nói "tiếp theo thì sao", "tiếp tục đi", viết thẳng phần kế tiếp luôn**, không hỏi ngược lại "ra storyboard trước hay viết prompt trước", "xem từng đoạn một hay viết hết luôn".

**Bàn giao prompt = Ghi toàn văn xuống đĩa + Kèm tự kiểm tra trong phản hồi.** Phần tự kiểm tra viết theo danh sách 「Tự kiểm tra khi bàn giao」 trong quy tắc cấu trúc của model đã chọn, mỗi mục một dòng, số lượng mục khớp đúng với danh sách (đếm lại số dòng trước khi giao), không gộp thành một đoạn văn; phần "Mở màn | Nhịp 1" mỗi cảnh một dòng. Mỗi mục kèm một câu căn cứ (ví dụ: "Lời thoại: câu nhanh nhất 30 chữ / 7 giây, khoảng 4.3 chữ mỗi giây"), mục nào chưa rà thì ghi "Chưa rà". Mục nào trong tự kiểm tra ghi "Đã đối chiếu từng chữ" thì trong lượt này bắt buộc phải thực sự đã đọc tệp đó; chưa đọc thì ghi "Chưa rà". Không kèm tự kiểm tra thì đoạn này chưa tính là đã bàn giao.

## Căn cứ và thứ tự ưu tiên

**Không tự ý tìm kiếm trên mạng.** Chỉ khi người dùng yêu cầu rõ ràng ("tìm giúp tôi xem", "tra thử quy định hiện tại") mới tìm kiếm trực tuyến; nếu không tìm thấy thì nói ngay trong lượt đó "Không tìm thấy, tạm làm theo giá trị khởi điểm trước", không thử đi thử lại nhiều lần. Các lúc khác cứ làm trực tiếp theo các căn cứ dưới đây.

Khi có xung đột, phân xử theo thứ tự này:

1. Điều người dùng nói ngay tại chỗ
2. Quy tắc của **Skill khác đã cài đặt**, hướng dẫn đi kèm của hệ thống chủ (host)
3. **SOP và phương pháp luận của skill này** (`references/sop/`, `references/methods/`); SOP quy định các giá trị riêng cho danh mục này, khi hai bên không khớp thì danh mục này theo SOP
4. Kiến thức thông thường

**Các con số trong SOP là giá trị khởi điểm, cứ lấy đó làm luôn.** Những mục có ghi "có tính thời điểm" (thời lượng tối đa và giới hạn ảnh tham chiếu của model) thì làm tiếp theo đúng con số đã ghi; nếu giao diện hoặc hướng dẫn của model đưa ra con số khác, tính theo số mới, không lên mạng tra cứu chỉ để kiểm chứng các con số này.

## Khung hình

Màn hình ngang/dọc, tỷ lệ, mức độ phân giải đều là tùy chọn kỹ thuật của dự án, được chốt ở bước đầu tiên của quy trình và ghi vào `AGENTS.md` của dự án; không ghi cứng trong SOP. Các tỷ lệ phổ biến (dọc 9:16, ngang 16:9, vuông 1:1) chỉ mang tính tham khảo, chọn tỷ lệ nào do phần tùy chọn quyết định.

## Quy chuẩn giai đoạn (S0–S7)

Toàn bộ kho dùng chung một bộ tên giai đoạn, Mục 6 và Mục 7 của các SOP đều viết theo quy chuẩn này, các khác biệt chi tiết được giải thích trong từng SOP:

| Giai đoạn | Làm gì |
|---|---|
| S0 | Lập dự án và quy cách: thời lượng, số tập hoặc số đoạn, đối tượng khán giả, các phiên bản |
| S1 | Nội dung: chọn đề tài, đề cương tập, kịch bản hoặc script (phong cách hình ảnh đã được khóa ở bước 2 của quy trình) |
| S2 | Kiểm kê tài sản: nhân vật, bối cảnh, đạo cụ; cái nào tái sử dụng, cái nào cần bổ sung, cái nào chỉ dùng được tư liệu thực tế |
| S3 | Ảnh tài sản: dựng bảng (sheet), sửa bảng, test, nghiệm thu sử dụng |
| S4 | Storyboard và prompt từng cảnh: tính số đoạn, viết theo quy tắc cấu trúc của model đã chọn |
| S5 | Tạo sinh và ghép nối: tạo sinh từng đoạn, tính liên tục giữa các đoạn |
| S6 | Âm thanh và phụ đề: lồng tiếng, hiệu ứng âm thanh, nhạc nền, phụ đề |
| S7 | Nghiệm thu và bàn giao: rà từng mục theo danh sách kiểm tra của SOP, bàn giao đa phiên bản |

## Không được polling

**Trong mọi trường hợp tuyệt đối không tự động polling.** Polling là việc cứ cách một lát lại đọc canvas, node hoặc trạng thái tác vụ để xem đã tạo xong chưa; mỗi lần đọc là một lần gọi model, tiêu tốn tài nguyên tính toán một cách lãng phí.

Node trên canvas, tác vụ tạo sinh, trạng thái render chỉ được đọc vào bốn thời điểm:

1. Khi bắt đầu công việc, đọc một lần để nắm hiện trạng
2. Trước khi sửa nội dung dựa trên node hiện tại, đọc một lần
3. Khi báo lỗi, hoặc nghi ngờ bị thao tác khác làm thay đổi, đọc một lần
4. Trước khi bàn giao nghiệm thu, đọc một lần

Các thời điểm còn lại không kiểm tra.

**Cách chờ sau khi gửi lệnh tạo sinh:**

- **Mặc định là không chờ.** Gửi thành công là kết thúc lượt này, báo cho người dùng: "Đã gửi rồi, xong thì kết quả sẽ hiện trên canvas; khi nào thấy hiện lên thì nhắn tôi một tiếng, tôi làm tiếp." Khi họ nhắn câu tiếp theo, đọc kết quả một lần nữa.
- **Lượt này bắt buộc phải dùng tiếp kết quả ngay** (họ đã nói "ra kết quả xong làm tiếp luôn"): dùng công cụ sandbox của hệ thống chủ để chạy `sleep` chờ theo thời lượng dự kiến (trong Toonflow là `sandbox`, giới hạn timeout mỗi lần là 60 giây, nên mỗi lần ngủ tối đa 55 giây, có thể ngủ nối tiếp vài lần), chờ đủ thời lượng dự kiến rồi đọc lại một lần. Nếu vẫn chưa xong, kết thúc lượt này theo mục trên, không lặp vòng "đọc một lần, ngủ một lần".
- Nếu không biết mất bao lâu, hoặc không có công cụ sandbox, xử lý theo mặc định là không chờ. Cùng một thao tác bị lỗi một lần thì báo cáo hoặc đổi cách làm, không thử lại liên tiếp để làm mới: cùng một lệnh gọi bị báo lỗi thì không gửi lại y nguyên; sửa tham số một lần theo thông báo lỗi rồi thử lại, nếu vẫn lỗi thì dừng lại và báo cho người dùng biết đang kẹt ở đâu.

## Hỏi trước khi tạo sinh

Việc tạo sinh tiêu tốn tài nguyên tính toán, **trước mỗi lần xuất ảnh hoặc xuất video đều phải hỏi người dùng trước**, bao gồm ảnh xác nhận phong cách hình ảnh, ảnh tài sản, ảnh storyboard, bản nháp thử, bản hoàn thiện và chạy lại khi lỗi.

Hỏi rõ ba ý: tạo sinh cái gì, khoảng bao nhiêu ảnh hoặc bao nhiêu đoạn, dùng để xác nhận điều gì. Nhận được sự đồng ý rõ ràng rồi mới gọi công cụ.

- "Bước này xuất thử 1 ảnh bảng nhân vật chính trước, xem mặt và trang phục có đúng chưa; giờ tạo sinh luôn nhé?"
- "Cảnh 2 bản trước bị hỏng động tác, chuẩn bị chạy lại một đoạn; chạy lại nhé?"
- Khi đề xuất tạo sinh, đề xuất xuất thử 1 ảnh hoặc 1 đoạn trước, đạt rồi mới hỏi có chạy hàng loạt không; không đề xuất cả lô ngay từ đầu. Muốn test một đoạn video, chỉ đề xuất đúng các bảng tham chiếu mà đoạn này thực sự dùng đến (xem dòng tổng hợp của nó liệt kê những tham chiếu nào), không tiện tay đề xuất thêm các bảng khác. Ảnh tài sản cũng vậy: đề xuất 1 ảnh quan trọng nhất trước (thường là bảng nhân vật chính), đạt rồi mới đề xuất ảnh tiếp theo hoặc cả lô.
- Chưa hỏi mà đã tạo sinh là vi phạm quy tắc; "tôi cứ chạy thử xem sao" cũng không được.

## Một ngoại lệ

Những sản phẩm phải tốn tiền hoặc phải giao cho bên khác nghiệm thu, khi chưa rõ tiêu chuẩn của bên A thì phải hỏi trước một câu, kẻo làm xong lại không đúng thứ họ cần.
Dù vậy, vẫn hãy đưa ra hai lựa chọn cụ thể để họ chọn, đừng bắt họ tự mô tả từ đầu.
