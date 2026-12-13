# Nguồn phiên bản cũ và chuyển đổi hiện tại

Nguồn được cố định tại [Toonflow-app v1.1.8](https://github.com/HBAI-Ltd/Toonflow-app/tree/cd3e7c4e83963bea255be2e621eb78d2cd1c2188), đã đối chiếu commit tham chiếu của tag là `cd3e7c4e83963bea255be2e621eb78d2cd1c2188`. Tất cả đường dẫn dưới đây đều tương đối theo commit này, không trích dẫn các phiên bản sau để mạo danh quy trình bản cũ. Khi thực hiện tác vụ không cần mỗi lần đều kết nối mạng đọc các nguồn này, Skill này đã đúc kết sẵn các phương pháp cần thiết.

## Nguồn quy trình con

| Reference của Skill này | Tệp nguồn v1.1.8 |
| --- | --- |
| projectSetup | `data/skills/script_agent_decision.md`; `src/routes/project/addProject.ts` |
| sourceEvents | `src/routes/novel/event/generateEvents.ts`; `src/utils/cleanNovel.ts`; prompt sự kiện chương trong `src/lib/initDB.ts` |
| storySkeleton | `data/skills/script_execution_skeleton.md`; `data/skills/script_agent_supervision.md` |
| adaptationStrategy | `data/skills/script_execution_adaptation.md`; `data/skills/script_agent_supervision.md` |
| episodeScript | `data/skills/script_execution_script.md`; `src/agents/scriptAgent/index.ts` |
| baseAssets | `src/routes/script/extractAssets.ts`; prompt trích xuất asset trong `src/lib/initDB.ts`, `src/lib/fixDB.ts` |
| generateAssets | `src/routes/assetsGenerate/polishAssetsPrompt.ts`, `generateAssets.ts`; `data/skills/art_skills/{风格}/art_prompt/art_character.md`, `art_scene.md`, `art_prop.md`; `data/skills/production_execution_generate_assets.md`; `src/routes/production/assets/batchGenerateAssetsImage.ts` |
| directorPlan | `data/skills/production_execution_director_plan.md` |
| deriveAssets | `data/skills/production_execution_derive_assets.md` |
| storyboardTable | `data/skills/production_execution_storyboard_table.md`; `data/skills/production_agent_supervision.md` |
| storyboardPanel | `data/skills/production_execution_storyboard_panel.md`; `data/skills/production_skills/storyboard_prompt_techniques.md` |
| storyboardImages | `data/skills/production_execution_storyboard_gen.md`; `src/routes/production/storyboard/batchGenerateImage.ts` |
| videoProduction | `src/routes/production/workbench/generateVideoPrompt.ts`, `generateVideo.ts`, `batchGenerateVideo.ts`, `selectVideo.ts`; prompt model/chế độ trong `data/modelPrompt/video/` |

Đầu mối tổng quyết định biên kịch cũ: `data/skills/script_agent_decision.md`. Đầu mối tổng quyết định sản xuất cũ: `data/skills/production_agent_decision.md`. Phần triển khai vận hành thực tế của bản cũ: `src/agents/scriptAgent/`, `src/agents/productionAgent/`.

## Đối chiếu giao ước đầu ra theo giai đoạn

Tính nhất quán được đánh giá dựa trên cùng một đầu vào, phạm vi, Storyboard đã xác nhận và chế độ được hỗ trợ thực tế, kiểm tra cấu trúc sản phẩm, độ trung thực nội dung, số lượng, ánh xạ và trạng thái khả dụng. Model tạo sinh sẽ có những lựa chọn sáng tạo, ngay cả Skill thực thi cũ cũng nêu rõ Storyboard không theo đuổi một đáp án duy nhất; không thể đảm bảo kịch bản, Prompt hoặc media được tạo lại sẽ giống hệt từng chữ từng khung hình.

| Giai đoạn | Sản phẩm hợp lệ của v1.1.8 | Giao ước bắt buộc phải giữ lại trên Canvas hiện tại |
| --- | --- | --- |
| Sự kiện chương | Mỗi chương một bản tóm tắt bảy trường, lưu vào `o_novel.event` tương ứng | Canvas kịch bản mỗi chương một dòng: chương, nhân vật, sự kiện cốt lõi, quan hệ tuyến chính, mật độ, số giây, nhãn cảm xúc; các mục chi tiết đính kèm riêng, không được làm thay đổi số dòng tổng hợp |
| Khung xương câu chuyện | Hạt nhân câu chuyện, vòng cung nhân vật, cấu trúc ba hồi, phân bổ và cắt giảm cho N tập | Tổng quan chính xác N tập, từng tập đều có thể truy xuất nguồn gốc và sự chọn lọc cắt giữ; số chương không đồng nghĩa với số tập |
| Chiến lược chuyển thể | Nguyên tắc, sự chọn lọc cắt giữ và cách thể hiện thế giới quan dựa trên sự kiện và khung xương | Nội dung chiến lược độc lập, có khả năng ràng buộc việc sáng tác tập này về sau, không dùng tiêu đề hoặc bản tóm tắt để thay thế |
| Kịch bản từng tập | Mỗi lần một `scriptItem` hoàn chỉnh, cập nhật kịch bản chính thức theo dự án và tên tập | Mỗi tập một bản nội dung đầy đủ, nguồn gốc, phạm vi và trạng thái của tập trước phải liên tục; khi chỉnh sửa thì cập nhật tại chỗ, không biến thành tập mới |
| Asset cơ bản | Thực thể nhân vật/bối cảnh/đạo cụ liên kết với kịch bản xuất hiện; prompt trau chuốt được tạo riêng | Thực thể duy nhất trên Canvas asset, tên/bí danh, phân loại, mô tả, tập/cảnh xuất hiện, tham chiếu node thực tế; danh sách dạng chữ không được mạo nhận là hình ảnh |
| Hoạch định đạo diễn | Bảng phân cảnh sáu cột, lưu ý từng cảnh, bảng chuyển cảnh cần thiết | Độ phủ phân cảnh, số câu/số chữ thoại, cảm xúc 0–10 và tông chủ đạo đầy đủ; không chia nhỏ shot trước hạn |
| Biến thể và hình ảnh | Bản ghi cha-con, mô tả thay đổi, cùng kết quả tạo sinh độc lập | Mỗi biến thể có asset cha thực tế, căn cứ nhu cầu và trạng thái; chỉ những ảnh đã được chọn dùng mới làm tham chiếu hình ảnh chính thức, trường hợp một phần/bỏ qua xử lý theo quy tắc bàn giao biến thể |
| Bảng Storyboard | Cảnh → đoạn → shot, tham chiếu cấp độ đoạn, mỗi shot bảy cột, mỗi đoạn ≤ 15 giây | Sự kiện gốc và lời thoại đầy đủ, đúng thứ tự, thời lượng dạng số cho từng shot, tổng thời lượng của đoạn và tham chiếu thực tế; mặc định 4 chữ/giây cộng thêm khoảng dừng và thời lượng dự phòng, các quy chuẩn diễn xuất khác phải được xác nhận rõ ràng |
| Panel đa tham chiếu thuần văn bản | Mỗi đoạn một bản ghi Storyboard, một `track` độc lập; mô tả chứa toàn bộ shot con, mặc định không xuất ảnh Storyboard | Mỗi đoạn là một đơn vị video, lưu giữ đầy đủ số hiệu shot gốc, văn bản shot con, lời thoại/SFX và thời lượng đoạn; vẫn có tham chiếu asset thực tế, không đồng nghĩa với text-to-video thuần không tham chiếu |
| Panel khung hình đầu và xuất ảnh | Mỗi shot một bản ghi, một `track` độc lập, tạo ảnh Keyframe đầu theo từng shot | Mỗi shot là một đơn vị video và một khung hình đầu; số hiệu shot gốc và thời lượng shot đơn không đổi. Khung hình cuối chỉ bổ sung khi chế độ được chọn thực tế có yêu cầu |
| Prompt video / tạo sinh / chọn dùng | Tạo Prompt và các video ứng viên theo `track`, đồng thời gắn `videoId` được chọn dùng vào `track` | Mỗi đơn vị có một bản Prompt thực thi; tách biệt số lượng ứng viên và số lượng được chọn dùng; mỗi đơn vị hoàn thành phải chỉ định rõ một phiên bản được chọn dùng, ghi nhận lại shot/đoạn gốc tương ứng và tệp thực tế |

Hạch toán số lượng cho hai lộ trình: Storyboard đã xác nhận có đoạn A (shot 1 = 4 giây, shot 2 = 5 giây, shot 3 = 3 giây, tổng 12 giây), đoạn B (shot 4 = 6 giây, shot 5 = 4 giây, tổng 10 giây), và model hỗ trợ các mức thời lượng này, mỗi đơn vị được tạo lần đầu một lần:

| Sản phẩm | Đa tham chiếu văn bản | Khung hình đầu |
| --- | --- | --- |
| Tương ứng đơn vị sản xuất / `track` độc lập | 2 đơn vị, lần lượt giữ lại shot 1–3 và shot 4–5 | 5 đơn vị, lần lượt giữ lại từ shot 1 đến shot 5 |
| Ảnh Storyboard mặc định | 0 ảnh | 5 khung hình đầu |
| Prompt video | 2 bản | 5 bản |
| Ứng viên đợt đầu / cuối cùng mỗi đơn vị chọn một phiên bản | 2 video / 2 video | 5 video / 5 video |
| Tổng thời lượng dự kiến | 12 + 10 = 22 giây | 4 + 5 + 3 + 6 + 4 = 22 giây |

Việc thử lại để tăng thêm ứng viên không được làm thay đổi sự phân bổ đơn vị sản xuất; khi model không hỗ trợ một mức thời lượng nào đó phải xác nhận lại phương án trước, không được xóa shot hay tự ý sửa thời lượng để khớp số lượng trên bảng. Trường hợp sản xuất một phần phải liệt kê riêng các phần còn thiếu, không được tính tập hợp con khả dụng thành đã hoàn thành toàn bộ phim hoặc trọn tập.

Chuỗi bằng chứng thực tế: `production_execution_storyboard_panel.md:56–75,103–130` định nghĩa đơn vị ghi dữ liệu → `add_flowData_storyboard` trong `src/agents/productionAgent/tools.ts` gửi `addStoryboard` → frontend đã đóng gói theo tag tại `data/web/index.html` chuyển đổi trường dữ liệu rồi gọi `src/routes/production/storyboard/batchAddStoryboardInfo.ts` → nhóm theo `track`, cộng dồn `duration` và liên kết với `o_videoTrack` → `workbench/getGenerateData.ts` cung cấp dữ liệu cho bàn làm việc theo `track` → `generateVideoPrompt.ts` / `batchGeneratePrompt.ts` tạo Prompt theo `track` → `generateVideo.ts` / `batchGenerateVideo.ts` tạo ứng viên cho `track` → `selectVideo.ts` ghi nhận riêng việc chọn dùng.

Không được lấy các khiếm khuyết vận hành ở bản cũ làm yêu cầu tương đương cho đầu ra: agent của panel vẫn chèn thêm chỉ thị XML, nhưng frontend đóng gói không xử lý `storyboardItem` trong callback XML, chuỗi ghi dữ liệu hợp lệ là công cụ có cấu trúc nêu trên; giao diện video cũ còn kẹp thời lượng vào dải của model, trạng thái tạo sinh cũng tồn tại sự không nhất quán giữa "tạo thành công / đã hoàn thành". Hiện tại bắt buộc phải ghi thực tế và đọc lại kiểm tra, xác nhận trước các tham số không tương thích, tách bạch giữa tạo sinh và chọn dùng. Những hành vi cũ như vẫn phát lệnh tạo biến thể khi chưa có ảnh cha, hoặc lọc bỏ tham chiếu khi thiếu ảnh mà không quay về dùng ảnh cha cũng không được kế thừa.

Do đó, "nhất quán về giao ước sản phẩm cốt lõi" không đồng nghĩa với hành vi thao tác giống nhau hoàn toàn: Skill này còn bổ sung rõ ba loại lưu trữ Canvas, xác nhận theo từng giai đoạn, tính toàn vẹn của ảnh cha/tham chiếu và nghiệm thu media, đồng thời giữ lại các điều chỉnh về nội dung và phương pháp được liệt kê ở cuối tài liệu. Khi cần báo cáo việc tái hiện nghiêm ngặt, bắt buộc phải liệt kê đồng thời những điểm khác biệt chuyển đổi này và các khâu chưa chạy thực tế.

## Cách tích hợp kiến thức phụ thuộc trước đây

Phiên bản cũ không chỉ dựa vào các bước thực thi. Các nhóm kiến thức dưới đây đã được chuyển thành reference nằm trong gói, các tệp giai đoạn yêu cầu phải đọc trước khi sáng tác thực tế; thư mục nguồn chỉ dùng để truy vết, khi thực thi không cần cài đặt thêm Skill cũ.

| Kiến thức trong gói | Nội dung thực chất | Nguồn kiến thức cũ |
| --- | --- | --- |
| [scriptCraft](knowledge/scriptCraft.md) | Nhân vật và mâu thuẫn, cấu trúc ba hồi/chia tập, mật độ cảm xúc/thông tin/tình tiết, kỳ vọng và cú ngoặt, chọn lọc chuyển thể, kịch bản có thể diễn xuất và rà soát | Nội dung kiến thức chính trong `script_execution_skeleton.md`, `script_execution_adaptation.md`, `script_execution_script.md`, `script_agent_supervision.md` |
| [narrativeGenres](knowledge/narrativeGenres.md) | Nhịp điệu, cách nhả thông tin, diễn xuất, cỡ cảnh/chuyển động máy quay, âm thanh và biên giới áp dụng của 12 thể loại tự sự | `data/skills/story_skills/{类型}/driector_skills/director_planning_narrative.md`, `director_storyboard_table_narrative.md`, 12 × 2 bản |
| [visualStyles](knowledge/visualStyles.md) | Hình thái, phối màu, ánh sáng bóng đổ, chất liệu, bố cục, biểu đạt cảm xúc và thể hiện video của 11 phong cách vẽ | Mỗi `data/skills/art_skills/{风格}/prefix.md`, 3 bản kỹ pháp thị giác trong `driector_skills/`, `art_prompt/art_storyboard_video.md` |
| [assetDesign](knowledge/assetDesign.md) | Thiết kế có cấu trúc và Prompt cho nhân vật/bối cảnh/đạo cụ, giữ nhất quán danh tính qua tham chiếu, khác biệt giữa cơ bản/biến thể và nghiệm thu | `art_prompt/art_character.md`, `art_scene.md`, `art_prop.md` cùng các tệp `_derivative.md` tương ứng của 11 phong cách, kết hợp với `prefix` tương ứng |
| [shotCraft](knowledge/shotCraft.md) | Ngữ pháp góc máy tự sự, liên tục không gian/trục nhìn/động tác, tách và gộp shot, tính giờ lời thoại, chuyển cảnh và rà soát cụ thể | `data/skills/production_skills/storyboard_table_techniques.md`, Skill thực thi đạo diễn/bảng/panel cùng `production_agent_supervision.md` |
| [imagePromptCraft](knowledge/imagePromptCraft.md) | Kho từ vựng cỡ cảnh, ngữ nghĩa khung hình đầu, vị trí đứng/hướng mặt/bề mặt phản chiếu, gắn kết tham chiếu, mẫu Prompt Seedream và Nanobanana | `data/skills/production_skills/storyboard_prompt_techniques.md`, `production_execution_storyboard_panel.md`, kết hợp với kỹ pháp thị giác đã chọn |
| [videoPromptCraft](knowledge/videoPromptCraft.md) | Cấu trúc chuyển động/máy quay/âm thanh/tham chiếu và mẫu model cho chế độ khung hình đầu, khung hình đầu-cuối, đa tham chiếu | Bốn tài liệu khung hình đầu-cuối chung, đa tham chiếu chung, Wan 2.6, Seedance 2 dưới `data/modelPrompt/video/`, kết hợp `art_storyboard_video.md` của phong cách đã chọn |

Chuỗi nạp thực tế cũng đã được đối chiếu:

1. `src/agents/scriptAgent/index.ts` đọc riêng từng Skill thực thi biên kịch; kiến thức nằm ngay trong nội dung chính của tài liệu thực thi, không chỉ có hướng dẫn công cụ của giai đoạn.
2. `createArtSkills` trong `src/agents/productionAgent/index.ts` quét hai thư mục `driector_skills` về thị giác và tự sự theo `artStyle` và `directorManual` của dự án; `useProductionSkills` còn đưa `production_skills` chung vào giai đoạn bảng Storyboard và panel.
3. `src/routes/assetsGenerate/polishAssetsPrompt.ts` chọn sổ tay cơ bản/biến thể theo nhân vật/bối cảnh/đạo cụ và việc có asset cha hay không; `src/utils/getArtPrompt.ts` ghép `prefix.md` của phong cách với sổ tay đó.
4. Các route Prompt video đơn lẻ và hàng loạt trước tiên chọn mẫu model/chế độ, sau đó chèn `getArtPrompt(artStyle, "art_skills", "art_storyboard_video")`, vì vậy Prompt video cũng phải kế thừa phong cách mỹ thuật, không chỉ liệt kê lời thoại và thời lượng.

12 thư mục nguồn thể loại gồm `Comedy_humor`, `Coming_of_age`, `Family_warmth`, `Historical_epic`, `Horror_supernatural`, `Hot_blooded_action`, `Mystery_thriller`, `Psychological_drama`, `Scifi_post_apocalypse`, `Sweet_romance_novel`, `Urban_workplace_drama`, `Xianxia_fantasy`.

11 thư mục nguồn mỹ thuật gồm `2D_90s_japanese_anime`, `2D_chinese_guofeng`, `2D_flat_design`, `2D_mature_urban_romance`, `3D_anime_render`, `3D_chinese_traditional`, `3D_clay_stopmotion`, `3D_guofeng_cyber`, `realpeople_ancient_chinese`, `realpeople_modern_city`, `realpeople_urban_modern`. Mỗi phong cách đã đối chiếu `prefix`, 7 bản `art_prompt` và 3 bản kỹ pháp thị giác đạo diễn, tổng cộng 121 tài liệu; được tổng hợp theo phương pháp chung và ngoại lệ theo phong cách, không yêu cầu nạp toàn bộ 121 bản gốc vào mỗi đợt sản xuất.

## Giữ lại và điều chỉnh

- **Giữ nguyên chức trách từng giai đoạn.** Sự kiện chương → Khung xương câu chuyện (bao gồm đại cương phân tập) → Chiến lược chuyển thể → Kịch bản từng tập; phần sản xuất gồm Hoạch định đạo diễn → Phân tích biến thể → Xuất ảnh tùy chọn → Bảng Storyboard → Bố trí panel Storyboard → Xuất ảnh có điều kiện, cuối cùng nối vào bàn làm việc video.
- **Xác nhận theo từng giai đoạn là yêu cầu của đợt chuyển đổi này.** Bản cũ chỉ tự động giám sát ở một số giai đoạn, kịch bản có thể được tạo liên tiếp âm thầm. Tại đây thống nhất thành đưa kết quả lên Canvas, đọc lại kiểm tra và chờ người dùng xác nhận; đầu vào và các đợt đã được người dùng xác nhận sẽ không xác nhận lặp lại.
- **Canvas thống nhất là ánh xạ lưu trữ mới.** Việc ghi `planData`, `SQLite`, `XML` văn bản kịch bản và panel Storyboard có cấu trúc ở bản cũ được chuyển thành Canvas kịch bản/asset/sản xuất từng tập. XML của panel Storyboard chỉ là phần sót lại do xung đột, không tuyên bố bản thân nó có thể lưu trữ ổn định xuống cơ sở dữ liệu; không giữ lại giao thức gọi hàm cũ, cũng không yêu cầu môi trường hiện tại phải có `subagent` cùng tên.
- **Dùng chức trách thực thi để hóa giải xung đột của bản cũ.** Đạo diễn chỉ thực hiện các hoạch định như phân cảnh; phân tích biến thể đọc kịch bản và asset, không bắt buộc phụ thuộc vào "dự kiến biến thể" đã bị Skill thực thi đạo diễn loại bỏ. Storyboard lấy "cảnh → đoạn → bảng 7 cột" của Skill thực thi mới làm chuẩn, mục "nhóm" còn sót lại trong panel được ánh xạ thành đoạn, không tự ý bịa thêm cột hướng mặt độc lập.
- **Ưu tiên tham chiếu thực tế.** Chuỗi sản xuất bản cũ không xử lý việc thiếu asset cơ bản; Skill này có bước asset cơ bản độc lập, có thể quay về Canvas asset để bổ sung và xác nhận, không bịa đặt ID asset, cũng không ngầm dựng một bộ thư viện asset khác trong từng tập đơn lẻ.
- **Giữ lại quy chuẩn hoạch định đoạn 15 giây và ước lượng thời gian mặc định của v1.1.8.** Mặc định kế thừa 4 chữ/giây ở tầng thực thi, khoảng dừng và thời lượng dự phòng đầu cuối ở tầng kiểm duyệt; mức 3/2 chữ/giây trong kỹ pháp chung là tùy chọn cho diễn xuất đã xác nhận, không tự ý làm thay đổi độ dài shot và số lượng đoạn một cách âm thầm. Đồng thời tuân theo giới hạn ngắn hơn của model thực tế, khi không tương thích hoặc thay đổi quy chuẩn phải xác nhận lại. Các con số như tốc độ nói chỉ dùng làm ước lượng, không phải cam kết về năng lực chạy thực tế.
- **Nội dung đứng trước mẫu thương mại.** Các thiên kiến phim ngắn thương mại cũ như chỉ cho phép khung hình dọc, nhịp trả phí cố định, mật độ "bàn tay vàng" không áp dụng cưỡng bức; giữ nguyên thể loại, khung hình, câu chuyện và biên giới chuyển thể mà người dùng đã xác nhận. Chữ hiển thị trên màn hình ban đầu không tự ý đổi thành lồng tiếng thêm mới, đề xuất chuyển cảnh cần thiết phải xác nhận trước.
- **Giữ lại kiến thức, gỡ bỏ các kiểm soát thực thi đã mất hiệu lực.** Các chỉ thị kiểu "không được nạp Skill / không được đọc lại" trong tài liệu cũ xung đột với kho kỹ pháp được chèn thực tế và cơ chế đọc theo từng giai đoạn hiện tại, không kế thừa các giới hạn runtime này. Các kiến thức trong kỹ pháp góc máy như hướng mặt, trục nhìn được ánh xạ vào cột mô tả hình ảnh và chuyển động máy quay của bảng bảy cột, không xóa luôn nội dung chuyên môn chỉ vì cột cũ bị gỡ bỏ.
- **Giải thích nhịp điệu theo từng thể loại.** Nhịp nhanh đơn tuyến và nhịp chốt điểm cao trào thương mại được giữ lại làm phương pháp cho các dự án phù hợp; tuyến đôi/phân mảnh của tuổi trẻ, tuyến quần tượng của sử thi, nhịp đời thường của gia đình và khoảng lặng chất thơ của tiên hiệp cũng được giữ lại. Các con số là quy chuẩn kinh nghiệm bản cũ, không thay thế thời lượng lời thoại, động tác thực tế và nhịp điệu người dùng đã xác nhận.
- **Phân biệt kiến thức thiết kế và phạm vi trích xuất tự động theo giai đoạn.** Các phương pháp về thời tiết/góc nhìn/hư hại trong sổ tay bối cảnh và biến thể đạo cụ vẫn dùng được cho thiết kế do người dùng nêu rõ; SOP sản xuất mặc định chỉ tự động trích xuất thay đổi tổng thể nhân vật và thay đổi khung giờ bối cảnh, không dựa vào đó để xóa bỏ các kiến thức thiết kế khác đã tồn tại.
- **Tách biệt mẫu asset chung và khác biệt theo phong cách.** Bộ 4 góc nhìn nhân vật là phương án tư liệu nhận diện thống nhất của Skill này; `3D_guofeng_cyber/art_character.md` cũ thực chất là mẫu đặc tả cận mặt (ECU), không tuyên bố mọi phong cách cũ đều đã có sẵn cùng một bộ 4 góc nhìn. Màu da/chiều cao, yếu tố hiện đại/cổ đại của nhân vật theo danh tính và thế giới quan đã xác nhận của người dùng, không thể bị ví dụ của một `prefix` nào đó ghi đè.
- **Giữ lại tư liệu 4 hướng của bối cảnh theo phong cách Quốc phong Cyberpunk.** `art_prompt/art_scene.md:95–117,150–151` và `art_scene_derivative.md:124–129,173–174` của phong cách này yêu cầu thiết lập 2×2 trước/phải/sau/trái cùng tâm điểm, áp dụng cho cả cơ bản và biến thể; 10 phong cách vẽ còn lại dùng ảnh bối cảnh đơn. Tỷ lệ thực tế tuân theo model hiện tại, biến thể kế thừa cao độ góc nhìn của ảnh cha, không lấy mức cố định 1,6 mét trong tài liệu biến thể cũ để ghi đè lên ảnh cha góc cao trên không; bố cục 4 ô chỉ dùng cho tư liệu asset, không phải bố cục Storyboard.
- **Mẫu Prompt không đồng nghĩa với giao thức công cụ.** JSON tiếng Anh của hình ảnh và thẻ đánh dấu tham chiếu kiểu cũ của video thuộc về mẫu nội dung lịch sử, được chuyển đổi thành Prompt node hiện tại và tham chiếu media thực tế; không coi trường trong mẫu là cấu hình node, không coi số lượng ảnh, thời lượng video hay giả định "không hỗ trợ động tác nào đó" ở bản cũ là sự thật của model hiện tại.
- **Model do năng lực thực tế quyết định.** Prompt video cũ có các nhánh gắn với model như Wan, Seedance, khung hình đầu-cuối chung và đa tham chiếu, không hề ép buộc Seedance; không áp đặt model mặc định của các `workflow` khác hiện tại vào đây.
- **Không hư cấu năng lực xuất phim hoàn chỉnh.** README cũ có nhắc tới ghép nối xuất phim, nhưng khi đối chiếu các route sản xuất thì không đủ bằng chứng cho thấy có giao diện chung tương ứng; hiện tại chỉ tổng hợp thông qua công cụ thực tế khả dụng, hoặc bàn giao trung thực các đoạn theo đúng thứ tự cùng danh sách.

## Nguồn giao ước thực thi hiện tại

Dưới đây là căn cứ chuyển đổi từ repository hiện tại tại thời điểm tạo Skill này, **không phải tệp của v1.1.8**; khi thực thi vẫn phải lấy schema thời gian thực của công cụ làm chuẩn:

- `packages/tools/canvas/src/runtime.ts`: tham số công cụ Canvas, node và nối dây.
- `apps/web/src/pages/workspace/panels/canvas/useCanvasTools.ts`, `canvasHost.vue`, `components/canvasMenu.vue`: ngữ cảnh lượt hiện tại, chuyển đổi Canvas và điều phối thao tác cây tệp.
- `packages/tools/workspace/src/index.ts`: phạm vi công cụ tệp workspace tích hợp sẵn.
- `packages/nodes/videoGenerationNode/src/index.vue`: tra cứu năng lực model hiện tại thông qua `getConfig` của node.
- `packages/nodes/textNode/src/index.vue`, `imageNode/src/index.vue`, `imageGenerationNode/src/index.vue`, `videoGenerationNode/src/index.vue`: hàm công khai và đầu ra của node.
- `apps/server/src/agent/assets.ts`, `apps/server/src/utils/assets/index.ts`: nhập asset toàn cục và đường dẫn workspace.
- `apps/server/src/agent/skills/index.ts`, `apps/server/src/utils/skills/files.ts`: giao ước đọc, tạo mới và chỉnh sửa Skill.

Skill giữ nguyên thư mục hiện tại và tên `v118workflow` trong frontmatter, toàn bộ kiến thức đều nằm tại `references/knowledge/` của gói này, không phụ thuộc vào một gói Skill phiên bản cũ đã cài đặt khác.
