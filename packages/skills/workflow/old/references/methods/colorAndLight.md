# Tổ chức cách nhìn bằng màu sắc và ánh sáng

Sử dụng khi người dùng yêu cầu khám phá phong cách, ánh sáng lên asset bị lệch lạc, cảm quan giữa các đoạn bị trôi, hoặc hành động và thông tin quan trọng khó nhìn rõ.
Khi phong cách đã xác nhận có thể hoàn thành nhiệm vụ hiện tại thì kế thừa trực tiếp, không lập thêm một bảng chỉnh màu cho mỗi cảnh, không tự động đổi bảng màu chỉ vì cảm xúc thay đổi.
Hình chế cơ bản và căn cứ nhận diện xem tại [Thiết kế thị giác](visualDesign.md); kết luận dùng cho giai đoạn thiết kế asset/thị giác ngoài Seedance. Nếu phần `A4` của `PART A` trong `SKILL.md` chính gọi rõ phương pháp này, chỉ trả về đề xuất thiết kế màu sắc và ánh sáng cần thiết, không thiết lập quy tắc storyboard hay prompt độc lập.
Phương pháp này cung cấp thiết kế và kiểm soát prompt; giá trị bằng chữ không đồng nghĩa với việc đã tạo, nạp hoặc xác minh tệp LUT thực thi được.

## 1. Viết ra điều khán giả cần nhìn thấy ngay lúc này trước

Áp dụng: chỉ nhận được các định hướng như "chất điện ảnh", "ngột ngạt", "ấm áp", chưa biết nên đưa lên khung hình như thế nào.
Viết lại cảm xúc trừu tượng thành nhiệm vụ quan sát, ví dụ "nhìn thấy cô ấy nắm chặt phong bì trước, rồi mới nhận ra sau cánh cửa còn có người".
Dùng sự thật kịch bản để giới hạn phạm vi có thể thay đổi: thời gian, thời tiết, sự kiện bật đèn, màu nhận diện nhân vật và cấu trúc không gian không được bị từ khóa phong cách viết lại.
Sau đó chỉ chọn thủ pháp có tác dụng nhất: tách độ sáng giữa chủ thể và hậu cảnh, chênh lệch màu cục bộ, lượng thông tin vùng tối hoặc phạm vi phủ sáng.
Phán đoán xem là tăng cường kịch tính, dùng khung hình bình lặng để đối nghịch với xung đột, tạm thời không đánh giá, hay thể hiện cảm nhận chủ quan của nhân vật; không được chỉ tra bảng phối màu theo thể loại.
Đầu ra hướng tới: một câu mục tiêu thị giác cho cảnh hoặc phân đoạn, và cách kiểm soát ánh sáng – màu sắc được chọn để hoàn thành mục tiêu đó.
Dùng sai: hễ thấy cãi vã là đổi sang đèn đỏ, hễ thấy đau buồn là nhuộm xanh; cùng một cảnh mà mỗi câu thoại lại đổi một bộ lọc theo cảm xúc.

**Ví dụ minh họa**: Cả gia đình vẫn đang ăn cơm trong căn bếp sáng sủa, nhưng dưới gầm bàn có người giấu giấy báo buộc thôi học vào túi.
Có thể duy trì nền màu ấm sinh hoạt vốn có, để tờ giấy và miệng túi nhận diện được trong các cú máy then chốt; không cần đột ngột đổi thành không gian trinh thám lạnh lẽo u ám.
Xung đột đến từ việc khán giả biết mà những người khác không biết; bản thân ánh sáng và màu sắc ổn định đã có thể tạo ra sự tương phản.

## 2. Tách biệt màu gốc vật thể, ánh sáng môi trường và cảm quan hậu kỳ

Áp dụng: màu của ảnh tham chiếu bị nhầm thành màu gốc chất liệu, hoặc yêu cầu chỉnh màu bắt đầu làm biến đổi trang phục, màu da, tường và chất liệu đạo cụ.

| Tầng | Quyết định điều gì | Nên viết ở đâu |
| --- | --- | --- |
| Màu gốc và bề mặt asset | Phối màu cố hữu, họa tiết, độ nhám hoặc đặc tính xuyên sáng của quần áo, lông tóc, tường và đạo cụ | Điểm neo asset và các mục bắt buộc giữ nguyên |
| Ánh sáng môi trường và phản hồi chất liệu | Ánh sáng đến từ đâu, chiếu tới đâu, quan hệ sáng tối, cũng như cùng một bề mặt phản xạ hay xuyên sáng thế nào | Trạng thái cảnh và không gian cùng ánh sáng của phân đoạn |
| Xử lý màu sắc cuối cùng | Mục tiêu cân bằng trắng, thiên sắc tổng hợp, quan hệ vùng tối và vùng sáng, độ bão hòa, độ tương phản và chất cảm | Đoạn phong cách của phân đoạn, đính kèm nền dùng chung khi cần |

Xác định tầng asset trước, sau đó đọc khung giờ hiện tại và quan hệ nguồn sáng thực, cuối cùng mới quyết định xử lý màu sắc tổng hợp.
Ví dụ áo sơ mi trắng dưới đèn ấm có thể ngả ấm, nhưng asset vẫn là màu trắng; không được viết toàn bộ sắc xanh trong mọi ảnh tham chiếu cảnh đêm thành màu gốc của quần áo.
Xử lý tông lạnh/ấm ở hậu kỳ không được tự bịa ra cửa sổ mới, di chuyển đèn hay thay đổi sự kiện bật tắt; khi cần các thay đổi này phải quay về thiết kế kịch bản và không gian.
Ngược lại, thay đổi ánh sáng thực tế cũng không cần nhuộm toàn bộ quần áo, màu da và đạo cụ thành cùng một màu.
Khi xuất kết quả cần giữ đúng trách nhiệm của ba tầng này, trong phân đoạn chính thức gộp thành một bộ mô tả tương thích, không giao hai bộ chỉ dẫn ánh sáng và chỉnh màu cạnh tranh lẫn nhau.

## 3. Chọn thủ pháp chỉnh màu từ vấn đề trên khung hình

Áp dụng: từ khóa phong cách không đủ hướng dẫn sản xuất, hoặc khi đặt vài đoạn kết quả cạnh nhau thì thấy chênh lệch rõ rệt. Trước hết chỉ rõ vấn đề xảy ra ở đối tượng, vùng và cú máy nào, rồi mới chọn phần cần sửa; những phần không có vấn đề thì kế thừa thiết kế đã có.

**Khi thông tin cần thiết nhìn không rõ, xử lý sáng tối trước.** Tạm thời bỏ qua sắc độ, phán đoán xem tay, mặt và đồ vật có bị lẫn vào cùng một độ sáng với hậu cảnh hay không. Có thể điều chỉnh tương phản cục bộ, mật độ vùng tối hoặc chuyển tiếp vùng sáng; không phải lúc nào cũng tăng tương phản toàn khung hình. Bóng đổ ngoài độ sáng tối còn có thể mang sắc thái, cần nói rõ riêng: ví dụ giữ độ tối dưới gầm tủ, nhưng giảm thiên sắc làm ảnh hưởng đến việc nhận diện đồng thau. Nâng điểm đen quá mức sẽ làm nhạt đường nét, nén vùng sáng quá mức cũng có thể làm yếu cảm giác phát sáng của đèn.

**Khi nhìn rõ nhưng lại nhìn nhầm trọng tâm, xử lý sự cạnh tranh màu sắc.** Tìm xem mảng màu thu hút chú ý đầu tiên có phù hợp với mục tiêu cú máy này hay không. Có thể thu hẹp độ bão hòa hậu cảnh, hoặc để một lượng nhỏ màu sẵn có tạo khác biệt với màu chủ đạo; cũng có thể giải quyết bằng bố cục mà không cần đổi màu. Màu chủ đạo và màu phụ trợ mô tả tỷ lệ chiếm khung hình, vị trí và quan hệ đối chiếu, không phải để chỉ định lại màu áo cho nhân vật. Khi chỉ điều chỉnh một vùng phải viết rõ phạm vi, tránh rút cạn luôn cả màu da và màu nhận diện then chốt.

**Khi từng cú máy đơn lẻ bình thường nhưng đổi góc máy bị lệch màu, kiểm tra tham chiếu chung.** Tìm biểu hiện của cùng một chất liệu dưới điều kiện chiếu sáng tương đồng, phân biệt thay đổi nguồn sáng thực tế với sự trôi cân bằng trắng tổng thể. Khi điều chỉnh lạnh/ấm hãy quyết định vật thể trung tính nên hiển thị như thế nào trước, rồi mới xét có giữ lại một kiểu thiên sắc tổng hợp nào đó hay không; không được viết thẳng nhiệt độ màu đèn thành cân bằng trắng hậu kỳ. Nếu sự thật của cảnh không thay đổi, không được dùng cách mỗi cú máy đổi một màu chủ đạo khác để che lấp sự thiếu nhất quán.

Sau khi hoàn thành một lựa chọn, chốt lại bằng một câu mục tiêu có thể kiểm chứng, ví dụ "viền dụng cụ trong vùng tối nhận diện được, vùng sáng ấm trên mặt tủ giữ nguyên, bao bì màu đỏ ở hậu cảnh giảm sự hiện diện". Độ tương phản, độ bão hòa, màu bóng đổ, màu chủ – phụ và tông lạnh/ấm vẫn có thể dùng kết hợp, nhưng mỗi hạng mục đều phải tương ứng với mục tiêu này, chứ không gom cho đủ một bảng thông số cố định.

Khi cần chất cảm mới thêm độ dày trung tính (midtone), hạt nhiễu (grain) hoặc làm mềm; xác nhận trước rằng chúng không che lấp hành động, chữ viết và khác biệt chất liệu. Kết luận đưa vào nền phong cách dùng chung hoặc ràng buộc phong cách của đoạn hiện tại, giá trị cụ thể tuân theo quy chuẩn ở mục tiếp theo.

## 4. Chỉ dùng giá trị số khi ý nghĩa đã rõ ràng

Áp dụng: người dùng đã cung cấp thông số, hoặc việc trao đổi hậu kỳ thực sự cần định lượng. Khi chưa chỉ định phần mềm, ưu tiên mô tả quan hệ tương đối và hiệu quả nhìn thấy được.
Viết giá trị số phải kèm đối tượng tác động, đơn vị hoặc thang đo, và mốc tham chiếu; "tương phản 70" thiếu định nghĩa, không thể dùng lại xuyên phần mềm.
Sắc độ hoặc mã màu có thể làm tham chiếu màu, nhưng cần nói rõ là thiên sắc vùng tối, màu asset hay màu ánh sáng, không được yêu cầu tô kín toàn khung hình bằng màu đó.
Nhiệt độ màu nguồn sáng, cân bằng trắng máy quay hoặc chỉnh màu, và cảm giác lạnh/ấm thị giác cuối cùng là những khái niệm khác nhau, không thể chỉ dựa vào độ lớn con số để suy ra lẫn nhau.
Đồ họa 2D tô phẳng (flat) nếu không có mô hình ánh sáng thực hay máy quay thì viết thẳng hướng ngả lạnh/ấm về mặt thị giác, không gượng ép bịa giá trị Kelvin cho từng mảng màu.
Điều chỉnh tương đối cũng phải nói rõ là tương đối so với bản nào; khi không có mốc chung, "hậu cảnh tiết chế hơn chủ thể" thường dễ kiểm tra hơn một tỷ lệ phần trăm tùy tiện.
Thông số trong prompt của mô hình là mô tả mục tiêu, không thể căn cứ vào đó để tuyên bố đầu ra thực tế đã đạt chuẩn chính xác hoặc đã hình thành LUT kỹ thuật.
Dùng sai: chép cả một dòng giá trị số từ thư viện phong cách, đổi tên phong cách rồi coi là cấu hình thông số đáng tin cậy cho mô hình hiện tại.

## 5. Dùng ánh sáng phải có động cơ trước, rồi mới tới tầng bậc chú ý

Áp dụng: kịch bản xảy ra sự kiện nguồn sáng, hướng sáng không gian cần liên tục, hoặc sắp đặt sáng tối ảnh hưởng đến diễn xuất và việc đọc manh mối.
Thảo luận phong cách thông thường chỉ cần nói rõ cảm quan sáng tối; không cố điền vị trí đèn, góc chiếu hay danh sách thiết bị đèn chỉ để tỏ ra chuyên nghiệp.

1. **Tìm căn cứ**: đọc cửa sổ, cửa ra vào, đèn, lửa hoặc vật phát sáng sẵn có và trạng thái bật tắt; nguồn sáng ngoài khung hình khi suy luận hợp lý được thì đánh dấu là đề xuất thiết kế.
2. **Định trọng tâm quan sát**: lúc này cần nhận diện khuôn mặt, bàn tay, đường nét hành động, lối ra hay đồ vật; không phải lúc nào cũng để mặt sáng nhất.
3. **Tổ chức sáng tối**: quyết định vùng sáng chính, vùng tối cần thiết và tầng bậc hậu cảnh, để điểm thu hút chú ý có sự phân biệt, cho phép chi tiết không liên quan lùi lại.
4. **Chọn mềm cứng**: cần bóng đổ rõ ràng hoặc phân tách hình khối mạnh thì dùng biên tương đối cứng; cần chuyển tiếp dịu thì dùng biên tương đối mềm.
5. **Kiểm tra nhất quán không gian**: hướng sáng mô tả bằng điểm neo thực tế như phía cửa sổ, ngoài cửa, gần đèn bàn; đổi góc máy không chuyển nguồn sáng sang phía đối diện.
6. **Kiểm tra phạm vi di chuyển**: khi nhân vật đi từ chỗ sáng vào chỗ tối, ánh sáng chiếu lên người phải thay đổi theo vị trí; mở cửa, che chắn, tắt đèn đều có trình tự xảy ra và trạng thái cuối.

Ánh sáng chính (key light) phụ trách tạo khối chủ đạo, ánh sáng môi trường hoặc ánh sáng phản xạ có thể giữ thông tin vùng tối; có thêm thủ pháp tách nền hay không do mức độ dễ đọc quyết định, không mặc định bố trí ánh sáng ba điểm.
Nhân vật tông tối không nhất thiết phải có một vòng viền phát sáng quanh người, cũng có thể phân tách bằng độ sáng hậu cảnh, tư thế và khoảng trống quanh đường nét.
Cường độ sáng thấp không đồng nghĩa với việc hậu kỳ ép đen toàn bộ; tương phản thấp cũng không đồng nghĩa với mọi vùng sáng như nhau, vẫn phải có trọng tâm quan sát.
Độ mềm cứng của ánh sáng nhìn vào chuyển tiếp bóng đổ, không thể chỉ thay bằng lạnh/ấm hay độ sáng; không coi "ánh sáng mềm" là công thức tất yếu của niềm vui.
Đầu ra hướng tới: quan hệ nguồn sáng và thay đổi cần thiết viết vào trạng thái đầu, hành động và trạng thái cuối của phân đoạn; màu sắc tổng hợp viết vào đoạn phong cách của cùng bản prompt đó.

**Ví dụ minh họa**: Sau khi nhân vật tắt đèn đầu giường, kịch bản vẫn yêu cầu nhìn thấy anh ta bỏ chìa khóa vào ngăn kéo.
Kiểm tra trước xem không gian đã xác nhận có căn cứ như ánh sáng khe cửa hay không, rồi mới quyết định hành động xảy ra trước khi tắt đèn hay trong ánh sáng mờ hiện có; không được tự ý thêm mặt trăng hay cửa sổ để cứu nguy.
Nếu kịch bản và khả năng nhìn thấy thực sự xung đột, đưa ra điều chỉnh cụ thể phần bị ảnh hưởng, không được lén đổi trình tự sự kiện trong prompt sinh hình.

## 6. Đổi đối tượng kiểm soát theo chất liệu thể hiện

Cùng một yêu cầu "chủ thể rõ nét, vùng tối ổn định" ở các chất liệu thể hiện khác nhau sẽ cần cách viết khác nhau; ưu tiên dùng tiếp chất liệu và asset hiện có mà người dùng đã xác định.

| Chất liệu thể hiện | Ưu tiên kiểm soát | Lỗi cần tránh |
| --- | --- | --- |
| 2D tô phẳng hoặc Cel-shading | Màu chủ đạo nhân vật, nét vẽ (line art), hình dạng và ranh giới mảng bóng đổ, tầng bậc độ sáng giữa chủ thể và hậu cảnh | Mặc định thêm tán xạ dưới da thực tế, phản xạ phức tạp và chuyển sắc ngẫu nhiên, biến phong cách đã định thành nhựa 3D |
| 2D màu nước hoặc hội họa | Sự hòa trộn mảng màu, độ mềm cứng của biên, tính nhất quán của mặt giấy hoặc nét cọ, độ rõ của đường nét then chốt | Coi nét viền đen cứng và bóng đổ biên cứng đồng nhất là mục bắt buộc cho mọi tác phẩm 2D |
| 3D cách điệu hoặc tả thực | Khối tích, quan hệ nguồn sáng, màu phản xạ (bounce light), độ nhám bề mặt và điểm bắt sáng (specular), phản hồi xuyên sáng cần thiết | Gán cùng một độ bóng cho mọi chất liệu, hoặc không có căn cứ mà thêm sương mù, độ sâu trường ảnh, ánh sáng viền |
| Người thật hoặc hình ảnh tả thực | Quan hệ phơi sáng, nguồn sáng đáng tin cậy, khác biệt màu da, nhận diện trang phục, tầng bậc chất liệu và chuyển tiếp vùng sáng | Làm mịn da toàn diện, đồng nhất một màu da, dùng bộ lọc nặng để che đậy mâu thuẫn chiếu sáng hoặc phơi sáng |

Với 2D, kiểm tra trước xem sau khi thu nhỏ khung hình các mảng màu có còn phân biệt được không; nét vẽ có thể đen, có màu hoặc làm mờ bớt, chọn theo phong cách đã định.
Diện tích và biên của mảng bóng đổ phải ổn định qua các cú máy, không được mỗi lần lại tự thêm chuyển sắc ngẫu nhiên; mức độ ảnh hưởng của màu không khí vẫn phải bảo vệ khả năng nhận diện.
Hậu cảnh có thể giảm độ bão hòa hoặc chi tiết, cũng có thể giữ hậu cảnh sáng mà tách bằng đường nét và độ sáng, không biến việc giảm hậu cảnh theo phần trăm cố định thành công thức.
Với 3D, xem khác biệt chất liệu trước: vải mờ (matte) và kim loại không được xuất hiện điểm bắt sáng giống nhau, vật thể trong suốt cũng không phải chỉ là làm nhạt vật thể đục đi.
Da, sáp, lá mỏng... chỉ khi cần mới mô tả xuyên sáng hoặc tán xạ bên trong, kim loại không dùng bộ này; không dùng độ xuyên sáng mạnh để thể hiện mọi "chất liệu cao cấp".
Sương khối (volumetric fog), độ sâu trường ảnh (DOF) và quầng sáng (glow) chỉ dùng khi có căn cứ và không che khuất thông tin, không thể dùng chúng thay thế cấu trúc không gian và diễn xuất.
Hướng người thật bảo vệ nhân vật đã định và sự khác biệt màu da của họ, không đẩy tất cả nhân vật về cùng một tông hồng cam.
Đầu ra hướng tới: đưa kiểm soát theo chất liệu thể hiện vào nền phong cách dùng chung; đoạn hiện tại chỉ bổ sung thay đổi cần thiết lần này, tránh các đoạn trộn lẫn ngôn ngữ chất liệu bài trừ nhau.

## 7. Chọn phương án bằng số ít quan hệ phong cách

Áp dụng: người dùng chưa chốt tông điệu, cần đưa ra các lựa chọn ứng viên có sự khác biệt và so sánh được. Ưu tiên đề xuất hai đến ba hướng, không bê nguyên cả thư viện phong cách.
Mỗi phương án ứng viên đều phải nói rõ nó khiến khán giả quan sát như thế nào, thay đổi những kiểm soát nào, bảo vệ điều gì, chứ không chỉ đọc tên phim, nhãn hiệu hay tên bộ lọc.

| Quan hệ ứng viên | Phán đoán áp dụng | Triển khai và đánh đổi |
| --- | --- | --- |
| Tầng bậc tự nhiên tiết chế | Trọng tâm là hành vi đáng tin cậy và thông tin môi trường, khung hình không nên lấn át diễn biến | Thu hẹp thiên sắc tổng hợp, giữ nguyên chất liệu và khác biệt cục bộ; cần dựa vào bố cục và hành động để tổ chức trọng tâm |
| Vùng sáng dịu và trung tính (midtone) | Mong muốn cảm giác xem nhẹ nhàng hoặc bình lặng, đồng thời cho phép đối nghịch tự sự | Giảm điểm sáng gắt và tương phản quá cứng; vẫn cần giữ đường nét then chốt, không thể bệch trắng toàn bộ |
| Phân tách lạnh/ấm có giới hạn | Cần nhận diện rõ chủ thể hoặc vùng cụ thể tách khỏi môi trường | Tạo khác biệt trên sắc ánh sáng hoặc sắc độ tổng hợp sẵn có; không thể biến mọi cảnh đêm thành xanh ngọc – cam (teal & orange) |
| Ít vùng sáng và vùng tối đậm đặc | Việc giấu thông tin, trình tự hé lộ hoặc đường nét mạnh gánh vác tự sự | Xác định rõ thông tin nào được phép che khuất, khi nào lộ ra; không được nuốt mất hành động bắt buộc phải nhìn thấy |

Sau khi chọn một quan hệ chính mới thêm một lượng nhỏ chất cảm, không chồng cùng lúc tất cả hiệu ứng như phai màu, hạt nhiễu nặng, quầng sáng mạnh, làm nét cao.
Tên phong cách chỉ giúp giao tiếp định hướng, thứ thực sự dùng để thực thi là sáng tối, phân tách màu sắc, chất liệu và kết quả nhìn thấy được.
Cùng một loại quan hệ có thể dùng cho các cảm xúc trái ngược; khung hình sáng ấm có thể mang theo sự bất an, không gian lạnh lẽo cũng có thể chứa đựng sự gần gũi.
Đầu ra hướng tới: nền phong cách ngắn gọn mà người dùng chọn dùng và phạm vi cho phép thích ứng; các ứng viên không được chọn không trộn vào prompt chính thức.

## 8. Giữ ổn định trong cảnh, thay đổi có căn cứ giữa các cảnh

Áp dụng: sinh nhiều đoạn, đổi góc máy trong cùng một cảnh, chuyển đổi ngày đêm hoặc kịch bản có biến đổi thị giác mang tính chủ quan.
Cố định nền chung trước: chất cảm chất liệu, quan hệ màu sắc tổng hợp, biên độ sáng tối, bảo vệ asset; sau đó lập các điều chỉnh thích ứng cần thiết theo ngày đêm và nội/ngoại cảnh thực tế.
Cùng địa điểm, cùng trạng thái thời gian thì kế thừa cùng một nền, tiểu khu vực và cú máy phản diện (reverse shot) không dựng phong cách riêng.
Thống nhất xuyên cảnh là quan hệ và cách xử lý, không phải mọi cảnh đều dùng chung một cân bằng trắng, độ sáng hay màu bóng đổ.
Khi thực sự cần thay đổi hãy viết "kích hoạt → trạng thái đầu → quá trình nhìn thấy được → trạng thái cuối → phạm vi ảnh hưởng", phân biệt sự kiện nguồn sáng thực tế với biểu đạt chủ quan hóa.
Biến đổi màu chủ quan lớn cần xác nhận như một đề xuất thiết kế cụ thể, không mượn cớ "đứt gãy có chủ ý" để bỏ qua căn cứ tự sự; không vì nhu cầu phong cách mà tự thêm chuyển cảnh dựng phim.
Các đoạn sinh liền kề phải đối chiếu độ sáng, tông lạnh/ấm, bóng đổ và trạng thái nguồn sáng từ kết quả thực tế đã được chấp nhận, không thể chỉ so sánh các thông số trên kế hoạch.
Đầu ra hướng tới: trạng thái đầu/cuối của phân đoạn và ràng buộc dùng chung cần thiết; chỉ những đoạn hiện bị ảnh hưởng mới cần điều chỉnh.

**Ví dụ minh họa**: Cùng một hành lang bị tách thành hai đoạn, đoạn thứ nhất nhân vật đi tới dưới đèn khẩn cấp màu đỏ, đoạn thứ hai tiếp tục mở cửa.
Trạng thái đầu của đoạn thứ hai giữ nguyên ảnh hưởng ánh sáng đỏ đã có ở vị trí này và tư thế cơ thể; không được áp lại ánh sáng trung tính ở lối vào hành lang, cũng không làm màu gốc cánh cửa biến thành màu đỏ.
Nếu sau đó đèn khẩn cấp tắt đi, ghi rõ sự kiện tắt đèn và nguồn sáng còn lại; thay đổi nguồn sáng và cách giữ nền hậu kỳ được nêu riêng.

## 9. Gộp vào prompt và kiểm tra kết quả thực tế

Phân đoạn chính thức định nghĩa asset và không gian hiện tại trước, sau đó viết sự kiện nguồn sáng cần thiết, cuối cùng gộp cảm quan màu sắc và chất liệu ngắn gọn vào.
Chỉ viết các kiểm soát hiện cần thiết, ví dụ "trung tính hơi lạnh, hậu cảnh độ bão hòa thấp, thẻ chứng nhận trên tay giữ rõ nét, vùng tối giữ ranh giới cổ tay áo".
Giới hạn phủ định chỉ chặn những lệch hướng đã nhận diện, không thể vừa yêu cầu bóng đen ngược sáng (silhouette), vừa viết "khuôn mặt mọi nhân vật luôn rõ nét".
Nghiệm thu dựa trên media thực tế xem được để đối chiếu trọng tâm quan sát, nhận diện asset, chất liệu, quan hệ nguồn sáng và tính liên tục giữa các đoạn liền kề.
Hồ sơ thiết kế đầy đủ không đồng nghĩa với đầu ra đạt yêu cầu; phần không thể xem hoặc không thể nghe áp dụng ranh giới kiểm chứng của quy trình chính.
Khi phát hiện vấn đề hãy định vị tầng trước: sai màu gốc sửa asset, sai hướng kiểm tra ánh sáng không gian, sai thiên sắc tổng hợp chỉnh phong cách; không làm lại toàn bộ thiết kế cùng lúc.
