# Mẫu SOP

Khi thêm mới hoặc chỉnh sửa SOP của một danh mục thì viết theo tài liệu này. Khi thực thi sản xuất không cần đọc tệp này.

SOP chỉ viết **giá trị áp dụng và điểm khác biệt của danh mục này**. Các cách làm chung đều dẫn chiếu `references/methods/`, không nhắc lại: trên bảng tài sản không dùng ánh sáng viền, thử nghiệm mười lần, điều kiện nối tiếp khung hình cuối, cách viết phủ định, thang cắt lỗ…… tất cả những thứ này đã viết đầy đủ trong phương pháp luận, SOP chỉ viết "danh mục này ở đây lấy giá trị nào, chỗ nào khác với cách làm chung".

## Cấu trúc cố định

```markdown
# {Tên danh mục con}

{Hai ba câu: danh mục này bàn giao sản phẩm gì; tiêu chí phán đoán trong một câu.}

## I. Áp dụng / Không áp dụng

- Áp dụng: ……
- Không áp dụng: …… → đi tới SOP nào; những phần không thuộc skill này thì ghi rõ
- **Tiêu chí phán đoán trong một câu**: ……

## II. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một, theo thứ tự, bỏ qua câu đã biết; tối đa năm câu, sau mỗi câu viết "——quyết định điều gì". Chỉ hỏi những vấn đề ảnh hưởng đến nội dung, cấu trúc và khâu sản xuất của phim.
Câu cuối cùng: giá trị bảo thủ được chốt khi người dùng không trả lời được, và giải thích rõ có thể đảo ngược. Giá trị bảo thủ chỉ chốt cho các giá trị thuộc loại quy cách (thời lượng, tỷ lệ, số clip, phiên bản); khi không hỏi ra được định hướng quyết định đây là bộ phim gì (câu chuyện, chủ trương, phong cách hình ảnh), hãy đưa ra hai phương án để người dùng chọn, không tự chốt thay họ.

## III. Quy cách

| Hạng mục | Giá trị khởi điểm | Ghi chú |
Chỉ viết các con số quyết định cấu trúc: thời lượng, số tập hoặc số clip, số đoạn, số chữ, phiên bản.
Không viết giới hạn thời lượng tối đa của model và số lượng tham chiếu (dẫn chiếu phần "Dung lượng" trong quy tắc cấu trúc); không chốt cứng tỷ lệ khung hình (tỷ lệ khung hình theo tùy chọn dự án, chỉ viết yêu cầu của danh mục này đối với tỷ lệ khung hình, ví dụ "bản dọc cần bố cục lại").

## IV. Cấu trúc

| Đoạn | Thời lượng | Tỷ trọng | Đoạn này cần hoàn thành việc gì |
Một bảng theo thời lượng chuẩn, các khoảng thời gian nối tiếp đầu đuôi khép kín, từ 0 đến 100%; các thời lượng khác quy đổi theo tỷ trọng bằng một câu.
Ba ràng buộc cứng.

## V. Danh sách tài sản

| Loại | Số lượng | Bắt buộc làm bảng tài sản | Ghi chú |
Viết rõ trong một câu: phần nào tạo bằng AI, phần nào dùng tư liệu thực tế, phần nào tuyệt đối không tạo bằng AI.

## VI. Gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.
| Giai đoạn | Đọc | Danh mục này dùng thế nào |
Liệt kê theo S1 / S2–S3 / S4 / S5 / S6; cột "Đọc" ghi rõ tới từng mục, cột "Dùng thế nào" chỉ viết giá trị áp dụng hoặc điểm khác biệt của danh mục này.
Câu cuối cùng: các phương pháp không dùng đến ở danh mục này.

## VII. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Sản phẩm đầu ra |
Phải có đủ tám hàng S0–S7. Giai đoạn nào danh mục này không làm thì ghi "Không làm" kèm lý do.

## VIII. Danh sách nghiệm thu

- [ ] Các hạng mục có thể kiểm tra được; các con số khớp với mục III và IV

## IX. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
Chỉ viết các lỗi đặc thù của danh mục này; các lỗi phổ biến (đổi mặt, vượt trục, ánh sáng bệt, trôi khẩu hình……) không viết, chuyển sang phần II của [Tạo và chỉnh sửa lại](../methods/generationAndRevision.md).

## X. Ví dụ

Câu mở đầu: Ví dụ chỉ minh họa cách dùng, không phải mẫu cố định, nội dung dự án viết theo thực tế.
- Nhu cầu: một câu nguyên văn của người dùng
- Chốt giá trị: quy cách đã chốt sau khi hỏi xong mục II
- Một câu tóm tắt: tiêu chí phán đoán của danh mục này khi áp dụng vào ví dụ này là gì
- Hiện thực hóa cấu trúc: dựa theo thời lượng chuẩn ở mục IV, viết từng đoạn xem clip này thực tế đặt hình ảnh và âm thanh gì
- Sản phẩm đầu tiên: sản phẩm then chốt ở S1 hoặc S4 của danh mục này (phần mở đầu prompt, thẻ cảnh quay, bảng bằng chứng, bảng nhịp quay, thẻ bước……), chỉ viết một đoạn ngắn
- Chỗ dễ sai nhất: điểm dễ hỏng nhất trong ví dụ này và đối sách
```

## Quy tắc viết

1. **Không nhắc lại phương pháp luận.** Khi muốn viết một quy tắc chung, hãy kiểm tra xem nó đã có trong phương pháp luận chưa; nếu có rồi thì dẫn chiếu ở mục VI; nếu chưa có thì bổ sung vào phương pháp luận trước rồi mới dẫn chiếu.
2. **Cùng một con số chỉ có một giá trị duy nhất.** Con số của cùng một hạng mục ở mục III, IV, VII, VIII phải nhất quán với nhau; các khoảng mã thời gian (timecode) nối tiếp đầu đuôi khép kín.
3. **Tách bạch thực tế và tạo bằng AI.** Với các danh mục ưu tiên tính chân thực như phim tài liệu, quảng bá, thương mại điện tử, giải đấu, cần viết rõ phần tạo bằng AI chỉ bổ sung những gì; không dùng khuôn mặt, chỉ số đo, hiện trường tạo bằng AI để giả mạo thực tế.
4. **Ví dụ phải khớp với các con số trong tài liệu này.** Mã thời gian ở mục X phải nằm trong khoảng của mục IV, quy cách phải nằm trong phạm vi của mục III; prompt xuất hiện trong ví dụ phải tuân thủ quy tắc cấu trúc của model đã chọn.
5. **Nói tiếng người.** Viết cho người thực thi xem theo giọng văn trong `references/responseStyle.md`, không viết kiểu sáo rỗng như "giải pháp này", "chiều kích", "chuỗi khép kín".
