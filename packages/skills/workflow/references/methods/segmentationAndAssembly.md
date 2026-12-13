# Phân đoạn và lắp ghép

Dùng khi ước lượng thời lượng ở S0 và tách phân cảnh ở S4: một câu chuyện cần tạo bao nhiêu clip, mỗi clip chứa bao nhiêu shot, cắt ở giây thứ mấy, và các clip nối tiếp với nhau như thế nào. Cách quyết định hình ảnh từng shot và cách sắp xếp block không nằm trong tài liệu này.

## I. Xác định hình thái trước

Người dùng đưa ra bao nhiêu hành động: một = **cảnh đơn**; có đối thoại qua lại = **cảnh (scene)**; có mở – thân – chuyển – kết = **đoạn (sequence)**. Xác định sai hình thái, toàn bộ phần sau đều phải làm lại.

## II. Ước lượng thời lượng và số clip

**Thời lượng = cộng dồn từng hạng mục + song song lấy giá trị lớn hơn + nối tiếp thì cộng lần lượt**, không phải lấy số chữ nhân hệ số. Ước lượng tách riêng 5 yếu tố: nói hết lời thoại, hoàn thành động tác, nhận diện thông tin trong khung hình, khoảng dừng phản ứng, chuyển cảnh. Đoạn chồng lấn có thể vừa nói vừa làm thì lấy giá trị lớn hơn; đoạn bắt buộc phải xem xong mới phản ứng thì cộng dồn lần lượt.

> Ví dụ tính: lời thoại mất 12 giây, vừa nói vừa dán kín thùng trong 8 giây, đoạn chồng lấn tính 12 giây; sau đó đọc niêm phong 4 giây, phản ứng 2 giây, chuyển cảnh 2 giây, tổng cộng khoảng 20 giây. Nếu việc dán thùng bắt buộc phải đợi nói xong thoại mới bắt đầu thì cộng dồn lần lượt.

Khi chỉ có tóm tắt cốt truyện mà chưa có chi tiết, ước lượng khoảng thời lượng theo số nhịp nhìn thấy được (`△` và lời thoại mỗi thứ tính một nhịp): 60 giây khoảng 12–24 nhịp, 90 giây khoảng 18–36 nhịp, 120 giây khoảng 24–48 nhịp; ghi rõ giả định.

Bốn loại thời lượng phải ghi riêng, không suy ngược lẫn nhau: thời lượng cần cho kịch bản, giới hạn tối đa mỗi lần tạo của model, tổng thời lượng footage được tạo, thời lượng dựng cuối cùng.

**Lên storyboard trọn tập trước, rồi mới gom thành các clip.** Đánh giá số giây của từng shot theo nội dung qua từng cảnh, viết thành storyboard hoàn chỉnh của cả tập, sau đó mới gom thành các clip theo giới hạn mỗi lần tạo; không ấn định trước "6 clip × 15 giây" rồi nhồi nội dung đều vào.

**Viết xong storyboard, cộng dồn từng shot để đối chiếu lại tổng thời lượng một lần.** Nếu chênh lệch hơn 10% so với thời lượng tập đã chốt, lập tức cắt bớt hoặc gộp shot ngay tại chỗ, không kéo dài đến lúc viết prompt mới sửa. Khi đã chốt việc gom clip, quay lại bảng tài sản (asset) để cập nhật các hạng mục đang chờ theo số lượng clip.

**Số clip = ⌈Tổng thời lượng ÷ Giới hạn mỗi lần tạo⌉.** Giới hạn mỗi lần tạo dựa theo năng lực của model sử dụng (lấy theo giao diện nền tảng hoặc tài liệu model làm chuẩn); đổi model chỉ đổi giới hạn, công thức giữ nguyên. Đây là công thức ngân sách, không phải công thức chất lượng: nó chỉ trả lời "cần tạo mấy lần", không trả lời "nên cắt vụn đến mức nào".

- n−1 clip đầu điền sát giới hạn tối đa, clip cuối cùng nhận phần dư; nếu phần dư ngắn hơn giới hạn tối thiểu mỗi lần tạo của model (thường là 4 giây) thì đổi sang chia đều.
- Chỉ tách tại điểm chạm giới hạn: 70 giây với giới hạn 30 giây là 30 + 30 + 10, không tách thành 25 + 25 + 20 — thêm một nhát cắt là thêm một lần tái tạo lại thế giới.
- Khi chưa đầy giới hạn thì bù bằng nội dung thực: quay đối đáp (reverse shot), chèn chi tiết (insert), phủ bối cảnh (coverage), khoảng dừng nhịp ngắn; không dựa vào việc làm chậm chuyển động.
- Thiết lập thời lượng tạo đúng bằng độ dài thực tế mà clip này cần, việc chuyển cảnh viết trong phần nội dung chính, không dựa vào công tắc tự động đa cảnh (multi-shot) của nền tảng.

| Tổng thời lượng | Giới hạn mỗi lần tạo | Số clip | Mỗi clip |
|---|---|---|---|
| 15 giây (ba shot 4 + 5 + 6 giây) | 15 giây | 1 | 15 giây, ba shot với hai lần hard cut |
| 70 giây | 30 giây | 3 | 30 + 30 + 10 |
| 90 giây | 15 giây | 6 | 6 × 15 |

Tách ba shot của cùng một cảnh thành ba clip ngắn độc lập đồng nghĩa với cái giá là ba lần khởi tạo lại, ba lần chỉnh sáng, ba lần đổi mặt.

## III. Clip là đơn vị tạo, shot là đơn vị xem

Cảnh (scene) chứa mạch diễn liên tục; clip là một lần tạo; shot là đơn vị người xem tiếp nhận bên trong clip. Một clip có thể chứa nhiều shot, dùng chung một bản prompt, một node video, một lần tạo, không tạo mỗi dòng trên bảng phân cảnh thành một node.

**Ranh giới clip chọn ở 4 điểm sau**: kết quả hành động, phản ứng lượt thoại, hé lộ thông tin, thay đổi mục tiêu chặng. Không lấp đầy giới hạn model một cách máy móc; các màn trao nhận trọn vẹn, tiếp xúc trực tiếp hoặc phản ứng mang tính quyết định cố gắng giữ trong cùng một lần tạo.

> Ví dụ: A đặt bức thư lên bàn, B đọc xong ngước mắt lên — kết thúc đoạn thứ nhất sau khi B đọc xong và ngước mắt lên, đoạn thứ hai bắt đầu từ trạng thái đã đạt được này. Cắt ngay lúc "tay vừa chạm vào thư", rồi để đoạn sau tự dưng biến thành đã đọc xong chính là ví dụ phản diện.

**Storyboard chỉ dừng ở văn bản và số hiệu shot.** Đầu vào của tạo video đa tham chiếu trực tiếp là ảnh tài sản cộng văn bản, ở giữa không cần ảnh first frame; không tạo trước một ảnh first frame cho từng clip.

## IV. Thẻ cảnh (shot card): mỗi shot phải trả lời được những gì

Một shot điền 4 cột:

| Mục | Nội dung |
|---|---|
| Dữ liệu cảnh | Địa điểm, nội/ngoại cảnh, thời gian, tất cả mọi người trong khung hình và trạng thái, đạo cụ, 1–3 câu mô tả hành động, nguyên văn lời thoại, số giây |
| Dàn dựng | Mục tiêu của shot này (một câu); nhiệm vụ (nhân vật làm gì để đạt được điều mình muốn, một động từ: thẩm vấn, vạch trần, sỉ nhục); thay đổi (từ đầu đến cuối có gì thay đổi); di chuyển (blocking); diễn xuất |
| Máy quay | Cỡ cảnh, tiêu cự, vị trí đặt máy, chuyển động máy |
| Dựng phim | Số giây tại điểm cắt, quan hệ với shot trước và shot sau |

Dữ liệu cảnh và máy quay dựa vào tài liệu là điền được; **dàn dựng không điền nổi mới là vấn đề thực sự** — thiếu một trong hai yếu tố mục tiêu hoặc nhiệm vụ thì chắc chắn không thể viết ra prompt cho shot này.

- **Mỗi shot phải trả lời được "đã thay đổi điều gì"**: một câu mở đầu, một câu kết thúc, nếu hai câu giống nhau thì cắt bỏ shot đó.
- **Một người nói một điểm tách**: một shot một người một câu thoại, câu trả lời đưa sang shot tiếp theo. Hai người đối đáp đi theo shot-reverse-shot: hai góc máy viết vào bảng điểm cắt của cùng một clip, không nhồi hai câu thoại vào cùng một shot.

## V. Có những nội dung phải sửa nội dung, không phải sửa prompt

Model không quay ra được không phải do câu chữ chưa khéo. Bốn dạng sau phải sửa ngay từ lúc làm storyboard:

- **Đổi động tác chuyển tiếp thành trạng thái**: "Đang ném, cánh tay đã vung mở hết cỡ, trọng tâm đã dồn sang chân trước" sẽ lên hình ổn; "thò tay vào túi, rút ra, vung lên" sẽ bị sụp.
- **Một shot có hai đại động tác thì tách ra**: phá cửa thành một shot riêng và đặt ở đầu chuỗi hành động, bước lại gần tách thành một shot khác; nếu không nhân vật đi tới cửa sẽ bắt đầu lề mề.
- **Tổng lượng động tác không vượt quá thời lượng khả dụng**: nhồi 20 giây động tác vào 8 giây chắc chắn sẽ bị nén thành hình ảnh lỗi nát.
- **Cùng khung hình vượt quá 15 người thì đổi cách viết**: làm cả đám đông thành một tài sản riêng, thêm vài nhân vật phụ ở tiền cảnh, viết "rìa khung hình đều là thân người", không ghi số lượng người.

## VI. Cảnh đơn hay đa cảnh

Hỏi trước "một góc máy có quay hết được không". Nếu quay hết được mà không có các lý do dưới đây, thì đó là cảnh đơn.

Lý do để chuyển sang đa cảnh: người dùng yêu cầu cắt dựng hoặc montage; cần insert shot, shot-reverse-shot; một góc máy không chứa hết hành động này; chi tiết then chốt cần đặc tả (CU/ECU); hai phản ứng xảy ra đồng thời cần nhìn từ các góc khác nhau; một cảnh cần đồng thời cả địa lý không gian, phản ứng và chi tiết; kiểu trailer, phân mảnh, ký ức, giấc mơ, cú va chạm, dựng khớp nhịp (beat-sync). "Muốn cắt cho đẹp" không được tính; ngay cả "va chạm" hay "khớp nhịp" cũng phải chỉ ra được số giây và động tác cụ thể.

Đa cảnh viết trong cùng một clip, bên trong dùng hard cut, không tách thành nhiều lần tạo — tách ra là mỗi lần một thế giới mới.

## VII. Kỷ luật điểm cắt

- **Mọi điểm cắt liệt kê đầy đủ theo từng clip, ghi số giây tuyệt đối**: "Hard cut tại 0.0 giây / 3.5 giây / 6.5 giây". Mọi giây nằm ngoài bảng model đều sẽ tự bịa ra. Cuối đoạn thêm một câu khóa: "Mọi lần đổi góc máy đều nằm trong bảng điểm cắt này, thực hiện đúng theo số giây."
- **Cắt ngay giữa động tác, tại khung hình mà động tác chưa hoàn tất**; cắt tại điểm tĩnh thì người xem sẽ thấy bị "nhảy". Shot chốt điểm gài cao trào cuối tập của phim dài kỳ phải dừng ở trạng thái đỉnh điểm hồi hộp (như tay treo lơ lửng giữa không trung chưa hạ xuống, sự thật vừa hé lộ nửa chừng, đồng tử co rút đột ngột rồi giữ nguyên, và giữ tư thế đó trước khi kết thúc 0.5 giây để chừa khoảng dư dựng phim), không viết tiếp xuống nhịp kết làm xì hơi; shot chốt cao trào cuối tập nên gom clip riêng với các đoạn chuyển tiếp trước đó, để tiện chỉnh sửa riêng nhằm mài sắc lực hút (hook).
- **Đầu và cuối mỗi clip đều chừa 0.5 giây**: động tác sau 0.5 giây mới bắt đầu, hoàn thành trước khi kết thúc 0.5 giây, chừa khoảng dư cho khâu dựng.
- Trong nội dung chính không dùng "rồi / tiếp theo / sau đó" để mô tả điểm cắt; fade in/fade out, dissolve, hiệu ứng chuyển cảnh tuyệt đối không viết một chữ nào, chỉ dùng hard cut.

## VIII. Trạng thái mở đầu: giây thứ 0 phải đủ quân số

Không khóa cứng trạng thái mở đầu, model sẽ tiêu tốn ngân sách quay một cảnh trống thật đẹp trước rồi mới để nhân vật đến muộn, vị trí ngẫu nhiên. Mỗi clip đều phải viết một đoạn **trạng thái mở màn**: mọi người đều đã có mặt tại vị trí, ai ở đâu, hướng về cái gì, trên tay cầm gì, cái gì đang chuyển động sẵn, rồi chốt một câu khóa: "Tất cả chủ thể đã vào vị trí, sau đó không còn ai bước vào khung hình." (Khi kịch bản yêu cầu có người bước vào khung hình, ghi rõ số giây và hướng bước vào.)

- Shot đầu tiên của clip đa cảnh có thể làm 0.5–1 giây định vị: cỡ cảnh rộng hơn, đủ người tại vị trí, không lời thoại, không động tác. Giây này không đặt lời thoại.
- Khi nối tiếp cảnh trước, đưa phần đuôi lời thoại của cảnh trước vào phần mở đầu của đoạn này để khớp khẩu hình và ngữ khí.
- Khi chỉ có một người và không phối hợp nhóm thì thuần văn bản là đủ; khi nhiều người phối hợp và cần tái hiện di chuyển (blocking), có thể xuất riêng một sơ đồ vị trí đứng nền trắng (chỉ vẽ nhân vật và chú giải, không vẽ lưới nền). Đây là sơ đồ minh họa, không phải first frame, không dùng làm tham chiếu bối cảnh.

## IX. Liên tục giữa các clip

**Mỗi clip là một hồ sơ niêm phong**: model không có ký ức về clip trước. Khi tách thành nhiều clip, mỗi clip phải viết lại hướng sáng, góc máy, trang phục, vết thương, đạo cụ, phương vị, tuyệt đối không viết các từ quy chiếu lên trên như "tiếp nối clip trước", "như trên", "tiếp tục".

Trạng thái mở đầu của clip tiếp theo phải dùng **phần kết thực tế của clip đã được duyệt** để đối chiếu 7 hạng mục: vị trí, hướng nhìn/hướng người, vật đang cầm, tiến độ động tác, thay đổi trạng thái, thông tin đã biết, âm thanh duy trì. Khi chưa có video thực tế, có thể viết trạng thái đầu-cuối dự kiến theo kịch bản trước, nhưng phải ghi rõ là bản kế hoạch.

**Mỗi nhát cắt phải bàn giao sổ sách một lần**, điền theo nhóm bị ảnh hưởng:

| Nhóm | Đối chiếu |
|---|---|
| Người | Nhân vật có mặt, mục tiêu ánh nhìn, quan hệ trái-phải, diễn biến cảm xúc |
| Bối cảnh | Địa lý bối cảnh, hướng màn hình, hướng ánh sáng |
| Vật & trạng thái | Trang phục, vết thương, đạo cụ, trạng thái bàn tay, máu/tuyết/bùn/mồ hôi/nước/lửa/khói, trạng thái vật thể |
| Cấm tuyệt đối | Reset lại động tác, dịch chuyển tức thời, đổi khoảng cách tới mốc cố định không có động cơ, sau khi cắt bị thừa người thừa đồ |

Mỗi shot rà qua thêm 5 câu khóa: vị trí chiếm chỗ ở first frame (khung hình đầu tiên sau hard cut đã có gì sẵn), ai ở bên nào và cách ai bao xa, hướng ánh nhìn và hướng cơ thể, khoảng cách tới mốc địa hình cố định, sau khi cắt điều gì bắt buộc không được đổi. **Độ gần với mốc cố định phải viết riêng**: gắn chặt nhân vật với khung cửa, cây cột, mép bàn sẽ giữ được cả người lẫn không gian không bị trôi lệch.

Việc lấy last frame của clip trước làm first frame của clip sau (chuyển tiếp bằng tail-frame) là cách làm có điều kiện, không phải mặc định: chỉ dùng khi tách clip xong thực sự không thể nối khớp được và điểm nối là cận cảnh (close-up); với điểm nối góc rộng thì đổi sang viết lại hướng sáng và hình học không gian.

## X. Hằng số đi trước

Những thứ bắt buộc phải giống hệt nhau trong từ hai prompt trở lên phải được viết thành hằng số nguyên văn ở cấp độ dự án trước khi khởi công: mô tả ngoại hình, bản đồ không gian, quy ước ánh sáng, âm sắc, các câu khóa thường dùng (phong cách hình ảnh không đưa vào prompt video mà do ảnh tham chiếu mang vào). Chỉ có một tiêu chí duy nhất: nó bắt buộc phải hoàn toàn giống nhau trong từ hai shot trở lên. Thứ gì không trả lời được tiêu chí này thì không đưa vào hằng số.

Hằng số viết tại một vị trí cố định — node văn bản hằng số trên canvas hoặc tệp trạng thái dự án, không viết vào `AGENTS.md` (nơi đó chỉ đặt phong cách hình ảnh và tùy chọn ưu tiên); từng shot chỉ thay đổi hành động, trục thời gian, góc máy, góc nhìn và khóa đặc thù của riêng shot đó, phần còn lại dán nguyên văn. Đổi cách diễn đạt đồng nghĩa với việc để model lấy mẫu lại (resample): trang phục, màu tóc, giọng điệu của cùng một nhân vật ở hai shot liền kề sẽ khác nhau một cách tinh vi, khán giả không nói rõ được kỳ ở chỗ nào, chỉ thấy "không phải cùng một bộ phim".
