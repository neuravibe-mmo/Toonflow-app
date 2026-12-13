# Chế độ video, template model và kiến thức âm thanh

Dùng cho khâu chuẩn bị và nghiệm thu video. Trước tiên cần đọc storyboard đã xác nhận, đơn vị sản xuất và các tài liệu tham chiếu thực tế, sau đó chỉ đọc template phù hợp cho lần này trong tệp này; phong cách sử dụng mục đã xác nhận hiện tại trong [Phong cách hình ảnh](visualStyles.md), góc máy, thời lượng (timing) và tính liên tục (continuity) dùng [Kiến thức góc máy](shotCraft.md). Tệp này tiếp thu 4 bộ prompt theo model của v1.1.8, không đưa vào route Seedance hoặc model mặc định của các workflow khác.

## Chọn chế độ đầu vào thực tế trước

| Khả năng và hướng đi đã xác nhận | Template bản cũ có thể áp dụng | Đơn vị sản xuất |
|---|---|---|
| Seedance 2.0, đầu vào đa tham chiếu văn bản khả dụng thực tế | Mẫu ba phần tiếng Trung bên dưới | Một phân đoạn đã xác nhận, bao gồm toàn bộ các shot con vốn có |
| Wan 2.6, thực tế hỗ trợ khung hình đầu (first frame) đơn ảnh | Mẫu tường thuật đơn khung hình đầu tiếng Anh bên dưới | Một shot đã xác nhận và một ảnh khung hình đầu |
| Đã xác nhận khung hình đầu / đầu-cuối (first/last frame), yêu cầu shot liên tục | Mẫu Visual/Motion/Camera/Audio/Narrative bên dưới | Một đơn vị hành động liên tục đã xác nhận; theo hướng khung hình đầu của quy trình này, mặc định mỗi shot là một đơn vị |
| Các chế độ đa tham chiếu khả dụng thực tế khác | Mẫu References/Instruction bên dưới | Một phân đoạn đã xác nhận; có thể có hoặc không có ảnh storyboard thực tế |

Bảng này là bảng chọn template nội dung, không phải danh sách trắng tương thích model. Hãy kiểm tra trước loại/số lượng media mà model hỗ trợ, chế độ, thời lượng, độ phân giải, âm thanh và cấu hình node hiện tại. Nếu chưa chỉ định model thì phải xác nhận trước, không được chỉ vì xuất hiện từ "phim ngắn" mà chọn Seedance; phiên bản 2.5 hoặc các phiên bản khác không được mạo nhận là đã được template v1.1.8 kiểm chứng.

Thứ tự ưu tiên thực tế của route generateVideoPrompt cũ là: prompt tùy chỉnh theo model đã gắn và đọc được trong cơ sở dữ liệu → tên model chứa wan và 2.6 → tên khớp Seedance 2.0/2-0 → mode liên quan đến khung hình đầu-cuối → mode đa tham chiếu dạng mảng chuỗi → cấu hình prompt chung dự phòng. Ghi chú nhánh Wan viết là "khung hình đầu-cuối", nhưng tệp được nạp thực tế và nội dung đều là khung hình đầu đơn ảnh, không được căn cứ theo ghi chú đó để yêu cầu khung hình cuối. Đây là các thông tin thực tế về route cũ, hiện tại không truy cập cơ sở dữ liệu cũ hay ghép chuỗi mode cũ; template do người dùng chọn rõ ràng và schema hiện tại được ưu tiên hàng đầu.

Template chung cũ giả định sẽ nhận được 12 trường videoDesc, cờ ảnh storyboard, v.v., nhưng route thực tế cuối cùng chỉ truyền vào videoDesc và duration. Khi di chuyển (migrate), hãy đọc trực tiếp storyboard đầy đủ, đầu ra node và bản ghi áp dụng đã lưu của tập hiện tại, không nên vì template cũ từng viết một trường nào đó mà mặc định nó thực sự tồn tại.

## Ràng buộc nội dung chung cho tất cả template

1. Liệt kê trước nguồn đơn vị, thứ tự số shot gốc, lời thoại đầy đủ, âm thanh, trạng thái đầu-cuối của hành động, tham chiếu thực tế và tổng thời lượng; không phân nhóm lại, không gộp các shot đã xác nhận.
2. Một prompt chỉ phục vụ cho đơn vị sản xuất hiện tại. Phần mô tả mở đầu hoặc nội dung chính phải nhất quán với đầu vào thực tế; ảnh tài sản chịu trách nhiệm về danh tính/ngoại hình, ảnh storyboard chịu trách nhiệm về bố cục của shot đó, không được gọi ảnh thiết kế ba góc nhìn của nhân vật là khung hình đầu.
3. Hình ảnh, video, âm thanh phải là đầu vào media thực, không phải chuỗi URL, tên tệp hoặc mã số hư cấu. Ánh xạ giữa chuỗi đầu vào thống nhất và yêu cầu phân loại của nhà cung cấp được đối chiếu theo [Thao tác canvas](../canvasOperations.md); khi không thể chứng minh được ánh xạ thì dừng ở trạng thái chờ xác nhận, không tự ý đổi mã số.
4. Khi trong template xuất hiện {{ref N}}, đó chỉ là placeholder tham chiếu thực thi của host, mã số phải được điền sau khi đọc lại. Không sao chép máy móc @图N / @图片N cũ; đặc biệt không được theo thói quen template cũ mà gọi âm thanh là "hình ảnh".
5. Người nói và nguồn thuộc về của âm thanh phải rõ ràng. Đối thoại thông thường có khẩu hình tương ứng; OS/VO không để nhân vật trong khung hình mở miệng theo, shot phản ứng của người nghe cũng không làm chuyển đổi người nói. Toàn bộ lời thoại giữ nguyên ngôn ngữ gốc và nguyên từng câu chữ.
6. Hành động phải viết rõ quá trình nhìn thấy được, tốc độ và trạng thái kết thúc, cảm xúc thể hiện qua tư thế/ánh nhìn/nhịp thở; không tự thêm lời thoại, động cơ, địa điểm, nhân vật hoặc sự kiện trang trí.
7. Kế thừa ánh sáng bối cảnh và phong cách hình ảnh đã được chọn dùng; không căn cứ theo ví dụ tiếng Anh cũ để tự tạo thêm hoàng hôn, tông lạnh, trang phục hay hướng gió. Đoạn ánh sáng của template cũ chỉ giữ lại khi đầu vào đã xác nhận thực sự có thông tin tương ứng.
8. Mặc định chỉ dùng âm thanh môi trường thực và âm thanh hành động, không tự ý ghép nhạc nền. Chữ trong khung hình và phụ đề ngoài khung hình phải tách biệt; không được vì mặc định "không chữ" mà xóa bỏ thư từ, biển hiệu, thông tin màn hình trong kịch bản hoặc nhu cầu phụ đề rõ ràng của người dùng.
9. Thời lượng phải được xác định rõ trong cấu hình canvas và dung lượng lời thoại, ngay cả khi template viết được chọn không ghi số giây trong phần thân prompt, cũng không được giao cho model tự suy đoán. Giới hạn trên của đơn vị là giá trị nhỏ hơn giữa 15 giây của quy trình này và năng lực thực tế của model; nếu không tương thích thì quay lại bước xác nhận storyboard.

## Đa tham chiếu văn bản tiếng Trung Seedance 2.0

Áp dụng "mẫu ba phần" của template cũ: trước tiên định nghĩa chủ thể/bối cảnh/đạo cụ, tiếp theo viết toàn bộ các shot theo số shot gốc, cuối cùng đưa ra ràng buộc ngắn gọn về phong cách và độ ổn định. Chỉ áp dụng khi lần này xác nhận dùng model và chế độ đầu vào này; không ép buộc các model khác phải đổi sang bộ cú pháp này.

### Cách điền

- Đoạn đầu gắn mỗi tham chiếu thực tế với hai hoặc ba đặc trưng ổn định đã được xác minh, nhân vật dùng <Chủ thể 1>, bối cảnh dùng <Bối cảnh 1>, đạo cụ dùng <Đạo cụ 1>; ba loại nhãn này đánh số riêng biệt. Nhãn là cách quy chiếu nội bộ trong prompt, không phải ID node.
- Nếu cùng cảnh đã có giải thích tiếp nối đã xác nhận, giữ nguyên văn đặt sau phần định nghĩa làm trạng thái khởi đầu của shot đầu tiên. Phân đoạn đầu của cảnh mới không gượng ép viết tiếp nối; khi đầu ra của phân đoạn trước thực tế chưa được chọn dùng thì chỉ ghi trạng thái quy hoạch.
- Một shot tương ứng với một mục trong storyboard gốc, không nhảy cóc shot, không đảo thứ tự. Mỗi shot tổ chức theo trình tự "cỡ cảnh và chuyển động máy chính → hành động/biểu cảm → vị trí và hướng mặt → lời thoại/hiệu ứng âm thanh".
- Một shot dùng một chuyển động máy chính; phần thân dùng số shot gốc, không ghi trục thời gian tuyệt đối. Template cũ cho rằng cách diễn đạt số giây chính xác không ổn định nên dùng cách viết này; thời lượng thực tế vẫn cấu hình trên node và lưu trong thuyết minh đơn vị.
- Lời thoại đặt trong ngoặc nhọn, hiệu ứng âm thanh đặt trong ngoặc nhọn góc; không nhét ID tài sản nội bộ, lệnh gọi tool, ghi chú duyệt vào prompt thực thi.

~~~text
Định nghĩa [đặc điểm nhận diện ổn định đã xác minh] trong {{ref 1}} là <Chủ thể 1> (Nhân vật A);
Định nghĩa [điểm neo không gian đã xác nhận] trong {{ref 2}} là <Bối cảnh 1> (Tên bối cảnh);
Định nghĩa [đặc điểm cấu trúc đã xác nhận] trong {{ref 3}} là <Đạo cụ 1> (Tên đạo cụ).

[Nếu có thì giữ nguyên từng chữ: giải thích tiếp nối shot trước đã xác nhận]

Shot 1: [Cỡ cảnh + một chuyển động máy chính]. <Chủ thể 1> ở [vị trí] trong <Bối cảnh 1> hướng mặt về [hướng],
[diễn tiến nhìn thấy được của hành động và biểu cảm đã xác nhận], [tương tác thực tế] với <Đạo cụ 1>.
<Chủ thể 1> nói {Lời thoại gốc}, âm sắc: [đặc trưng giọng nói đã xác nhận hoặc tham chiếu audio thực]. <[Nguồn âm cụ thể]>.
Shot 2: [Shot kế tiếp của storyboard gốc, kế thừa danh tính, quyền sở hữu đạo cụ và trạng thái kết thúc của shot trước].
[Shot không thoại chỉ ghi không thoại và hiệu ứng âm thanh thực tế; OS/VO dùng ký hiệu tương ứng và giữ nhân vật không khớp khẩu hình]

[Các thẻ ngắn cần thiết của phong cách đã xác nhận hiện tại]; danh tính chủ thể và khuôn mặt ổn định, hành động liền mạch,
giữ rõ sự khác biệt giữa các nhân vật và quan hệ không gian, không phân thân vô căn cứ, watermark hoặc chữ phủ ngoài khung hình.
~~~

Âm sắc chỉ sắp xếp khi có giọng nói. Khi đã có mẫu audio xác nhận và model hỗ trợ đầu vào đó, hãy gắn audio thực của nhân vật đó; nếu không có mẫu thì không ép buộc người dùng cung cấp. Có thể đề xuất phương án âm thanh ngắn gọn theo "cảm giác độ tuổi, cao độ, chất giọng trong/khàn v.v., độ dày/mỏng, phát âm, hơi thở, tốc độ nói, đặc trưng cảm xúc", khi chưa được xác nhận thì không coi giọng mặc định theo giới tính/vai phản diện trong bảng cũ là sự thật. Không cần nhồi nhét đủ cả chín chiều, cũng không được hứa hẹn kiểm soát âm sắc cho model không có năng lực tạo âm thanh.

~~~text
Đối thoại thường: <Chủ thể 1> nói {Lời thoại gốc}, âm sắc: [mô tả đã xác nhận]; chỉ có khẩu hình của người nói này tương ứng.
Độc thoại nội tâm: <Chủ thể 1> nội tâm OS {Lời thoại gốc}, âm sắc: [mô tả đã xác nhận]; miệng không đóng mở theo âm thanh.
Lời bình ngoài hình: Giọng ngoài hình VO {Lời thoại gốc}, [xác định rõ nguồn âm]; nhân vật trong khung hình không khớp khẩu hình theo lời bình.
Không thoại: Không thoại, <[âm thanh môi trường hoặc âm thanh hành động cần thiết]>.
~~~

Gói ràng buộc chỉ thêm những mục mà đơn vị hiện tại cần. Cảnh nhiều chủ thể thông thường có thể nêu rõ số người và đặc điểm nhận diện để tránh nhân bản trùng lặp; nếu kịch bản thực sự có anh/chị em sinh đôi thì không được áp dụng quy tắc cũ "cấm nhân vật có ngoại hình giống nhau" để xóa nhân vật. Không được vì ví dụ chuyển động nhiều người trong template cũ ghi "static camera" (máy cố định) mà ghi đè lên cảnh quay bám theo (tracking shot) đã được người dùng xác nhận.

## Wan 2.6 khung hình đầu đơn ảnh

Đầu vào là một khung hình đầu (first frame) đã chọn dùng và một shot đã xác nhận. Dùng đoạn văn tường thuật tiếng Anh: tông phong cách → hành động chủ thể và môi trường → kết bằng chuyển động máy quay. Không có khung hình cuối (last frame), không sử dụng mã số tham chiếu; khung hình đầu vẫn được truyền vào thông qua đầu vào hình ảnh thực.

Nhân vật chỉ viết một số ít đặc điểm nhận diện được xác minh từ khung hình đầu, trọng tâm đặt vào việc tiếp theo sẽ chuyển động như thế nào. Cảm xúc được gợi tả bằng hành động, ví dụ "ánh mắt hạ xuống, đôi vai từ từ chùng xuống" phải là diễn xuất đã được xác nhận, không được dùng template để tự thêm thắt. Không nhồi nhét lặp đi lặp lại 4K, cinematic, high quality, không dịch sang tiếng Anh làm thay đổi ngôn ngữ lời thoại.

~~~text
[A concise sentence expressing the approved visual style.]
[Character name and a few verified identity features] begins in [the exact adopted first-frame state],
then [the confirmed action, pace and emotional progression], ending in [the confirmed end state].
[The verified setting, relevant object and spatial relationship; no invented scenery.]
[Only an already approved and consistent lighting constraint, if necessary.]
"[Lời thoại đầy đủ bằng ngôn ngữ gốc]" — [Speaker] (dialogue / inner monologue, OS / voiceover, VO).
[Specific environmental and action sounds, or No dialogue where applicable.]
Captured in [starting shot size and angle], [the confirmed camera movement and endpoint],
as one continuous shot.
~~~

Khi không có lời thoại thì xóa dòng thoại, ghi No dialogue; khi có OS/VO thì nêu rõ nhân vật silent lips. Phần thân template không ghi số giây, duration của node vẫn dùng giá trị đã xác nhận. Việc route cũ chỉ khớp theo tên không thể chứng minh node Wan hiện tại hỗ trợ âm thanh hoặc thời lượng giống như vậy; nếu gặp xung đột năng lực thì điều chỉnh phương án và xác nhận trước.

## Mẫu năm phần chung cho khung hình đầu / đầu-cuối

Dùng cho shot liên tục đã được người dùng xác nhận: khung hình đầu cho trạng thái khởi đầu, khung hình cuối chỉ dùng khi chế độ hiện tại hỗ trợ và thực sự cần thiết. Mô tả chủ thể bằng văn bản thuần, không đánh số tham chiếu khung hình trong phần thân; vị trí khung hình đầu và cuối được gắn thông qua chế độ/đầu vào thực tế.

~~~text
[Visual]
[Character A]: [verified identity anchors], [starting position and posture], [speaking/silent].
[Character B, if present]: [verified identity anchors], [position], [speaking/silent].
[Confirmed setting, relevant prop and approved style.]

[Motion]
0s-[t1]s: [The first confirmed action and state change].
[t1]s-[total]s: [The subsequent confirmed action ending in the adopted end-frame state if supplied].

[Camera]
[Starting size and angle], [one continuous camera path and final framing],
single continuous take, no cuts.

[Audio]
[Actual planned interval]: "[Lời thoại đầy đủ bằng ngôn ngữ gốc]" — [speaker] (dialogue, lip-sync active).
[OS/VO, if present, with silent lips; other characters remain silent].
[Specific environmental and action sounds].

[Narrative]
[The existing dramatic beat and its relation to this confirmed unit; no added event].
~~~

Trục thời gian chỉ dùng khi ở trong template này và chế độ thực tế phù hợp, mỗi đoạn tối thiểu 1 giây, phủ liên tục tổng thời lượng đã xác nhận; số giây cần phân bổ theo dung lượng đối thoại và hành động, không chia đều máy móc, không bịa đặt cam kết kiểm soát chính xác tuyệt đối. Trạng thái nói có thể thay đổi theo từng khoảng thời gian; khi các nhân vật khác nhau đều có thoại thì nêu rõ ai speaking lúc nào, các khoảng khác silent, không gắn nhãn silent vĩnh viễn cho nhân vật.

Khung hình đầu-cuối không được thể hiện sự dịch chuyển/biến hình không thể hoàn thành trong thời lượng đã cho, cũng không được dùng "no cuts" (không cắt cảnh) để gượng ép ghép hai cảnh vốn khác nhau thành một không gian. Ví dụ của template cũ có nhiều shot storyboard, nhưng phần thân lại yêu cầu một shot liên tục; nếu đơn vị đã xác nhận hiện tại có chuyển cảnh cắt thực sự, hãy quay lại xác nhận chế độ/storyboard, không tự ý xóa shot để gọt cho vừa định dạng.

## Mẫu đa tham chiếu chung References/Instruction

Áp dụng cho các chế độ đa tham chiếu khả dụng thực tế khác. Giữ nguyên cấu trúc "danh sách mục đích tham chiếu + hướng dẫn thực thi bằng tiếng Anh", danh tính hình ảnh do tài liệu tham chiếu thực tế đảm nhận; lời thoại giữ nguyên văn bản gốc, thời lượng xác định rõ trong cấu hình node.

~~~text
[References]
{{ref 1}}: [Character A identity reference].
{{ref 2}}: [Confirmed scene reference].
[Only list other real inputs; describe their actual type and purpose.]

[Instruction]
[Approved visual style in a short phrase].
Shot [original number]: [Shot size and camera move].
The character from {{ref 1}} [confirmed action and expression],
[explicit screen position, facing direction and interaction],
in the environment of {{ref 2}}.
"[Lời thoại đầy đủ bằng ngôn ngữ gốc]" — [speaker] (dialogue / inner monologue, OS / voiceover, VO).
[Specific physical sounds; other characters' lip-sync state when needed].
Shot [next original number]: [Next confirmed shot with matching continuity].
[Retain the confirmed ending state and exclude only unrequested overlays or duplicates].
~~~

Nếu thực tế có nối vào ảnh storyboard đã chọn dùng của shot này, có thể thêm câu “Use {{ref N}} as the composition reference for shot K”; nếu thiếu ảnh storyboard thì không viết câu này, không cấp mã số giả, tham chiếu tài sản vẫn có hiệu lực. Nếu toàn bộ đơn vị thực sự không có đầu vào media và model cho phép, hãy sử dụng hướng văn bản thuần đã xác nhận cùng tên chủ thể dễ đọc, không giả vờ như có tham chiếu đa tham số tồn tại.

Tệp mẫu chung cũ vừa viết "một shot đơn không làm xuyên shot" nhưng lại dùng ví dụ xuyên nhiều shot, đồng thời lại cấm mọi tham chiếu khi không có ảnh storyboard; khi di chuyển hãy giữ lại cách viết tách biệt phần tham chiếu và phần thân của nó, lấy đơn vị đã xác nhận và đầu vào thực tế của tập hiện tại làm chuẩn. Nhiều shot chỉ dùng khi model/chế độ hiện tại và nhóm đã xác nhận cho phép, không được suy ra từ template này rằng mọi model đa tham chiếu đều hỗ trợ chuyển cảnh giữa các shot.

## Từ vựng hành động, âm thanh và góc máy

Thuật ngữ góc máy phải diễn đạt chính xác khung hình, không áp dụng máy móc bảng ánh xạ cũ. Đại viễn cảnh có thể dùng extreme wide shot, viễn cảnh dùng wide shot, toàn cảnh dùng full shot, trung cảnh dùng medium shot, cận trung dùng medium close-up, đặc tả dùng close-up, siêu đặc tả dùng extreme close-up. Cận trung không được dịch đồng loạt thành đặc tả khuôn mặt; khi bộ phận bố cục có thể gây hiểu nhầm thì cần ghi rõ giới hạn cắt khung.

Máy cố định là static camera; đẩy máy vào là push in/dolly in; kéo máy ra là pull back/dolly out; quay bám theo là tracking shot; lia máy phải nêu rõ pan left/right hoặc tilt; nâng hạ máy là crane up/down; quay vòng quanh là orbit around và nêu rõ hướng. Các động từ không gian như holding, standing beside, following behind, sitting in phải nhất quán với khung hình và quyền sở hữu đạo cụ. handheld, slow motion, Dutch angle chỉ xuất hiện khi storyboard đã xác nhận có yêu cầu.

Trong template tiếng Anh, câu mô tả có thể viết bằng tiếng Anh, nguyên văn lời thoại không dịch. Thời lượng đối thoại có thể vắt sang shot phản ứng của người nghe, âm thanh vẫn thuộc về người nói; thông tin có tiếng và mối quan hệ không khớp khẩu hình của OS/VO phải được nêu rõ đồng thời. Việc đọc thành tiếng thông tin thuần chữ, làm sáng từng dòng hoặc thêm âm báo thuộc về phương án thể hiện cần xác nhận, không mặc định thêm vào theo template cũ.

## Ghi chép của tập, đối chiếu trước khi thực thi và nghiệm thu

Lưu trong phần thuyết minh sản xuất / nhật ký giai đoạn hiện có của tập này:

- Template được chọn dùng và lý do, model/chế độ thực tế hiện tại, phạm vi phân đoạn hoặc shot, thời lượng mục tiêu và quy cách.
- Đoạn prompt tương ứng với toàn bộ số shot gốc, lời thoại đầy đủ và người nói/OS/VO, nguồn âm thanh và yêu cầu khẩu hình.
- Loại tham chiếu thực tế, thứ tự, mục đích, phiên bản tài sản nguồn và node hiện tại; khung hình đầu-cuối phải ghi chú rõ vai trò khởi đầu/kết thúc, các mục chưa sẵn sàng không được xóa rồi đánh số lại.
- Trạng thái bắt đầu của shot đầu tiên, kết quả chọn dùng hoặc căn cứ quy hoạch của phân đoạn trước, trạng thái kết thúc và cách tiếp nối sang phân đoạn tiếp theo.
- Toàn bộ execution prompt và phạm vi xác nhận của người dùng; phần thân template không trộn lẫn báo cáo kiểm duyệt, ý kiến kiểm duyệt lưu tại phần thuyết minh dễ đọc.

Sau khi ghi, đọc lại prompt, cấu hình, kết nối dây và baseline đầu ra thông qua hàm của node để xác nhận rằng phương án thực tế này chính là phương án người dùng đã phê duyệt. Trạng thái tạo tuân thủ [Thao tác canvas](../canvasOperations.md); “generating”, idle sau khi reload hoặc đầu ra cũ không thể chứng minh lần tạo này thành công.

Khi nghiệm thu cần xem trực tiếp danh tính nhân vật trong media thực tế, hành động/tiếp xúc đạo cụ, vị trí trái phải và đường nhìn (eyeline) của nhân vật, thứ tự shot, tính trọn vẹn của đối thoại, nguồn âm và khẩu hình, phần cuối có bị cắt cụt hay không, cũng như trạng thái tiếp giáp thực tế giữa phân đoạn trước và sau. Ghi rõ từng mục các bằng chứng đã xem và vị trí có vấn đề. Khi công cụ hiện tại không thể phát/hiểu video hoặc đọc rãnh âm thanh, hãy nhờ người dùng xem trước rồi phản hồi lại, ghi nhận trạng thái “Chờ người dùng kiểm tra”; không được dùng đường dẫn tệp và trạng thái thành công để mạo nhận là đã xem, đã nghe. Trước khi người dùng chọn dùng, video tạo thành công vẫn chỉ là bản ứng viên.

Căn cứ theo data/modelPrompt/video/seedance2Multi-parameterMode.md, wan2.6Single-imageFirstFrameMode.md, universalFirstAndLastFrameMode.md, universalMulti-parameterMode.md và src/routes/production/workbench/generateVideoPrompt.ts trong v1.1.8 (cd3e7c4). Cú pháp và hiệu quả được mô tả trong template cũ không phải là cam kết kiểm thử thực tế đối với model hiện tại.
