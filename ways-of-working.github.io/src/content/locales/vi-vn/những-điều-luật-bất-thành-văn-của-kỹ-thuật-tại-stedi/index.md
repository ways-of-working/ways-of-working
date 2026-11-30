# Những điều luật bất thành văn của kỹ thuật tại Stedi

Tài liệu này ghi lại những nền tảng cốt lõi của văn hóa kỹ thuật tại Stedi. Do tuân theo khung làm việc này, việc phát triển sản phẩm đôi khi có thể bị khựng lại hoàn toàn. Bản thân công việc có thể tẻ nhạt và gây bực bội. Tiến độ có thể mất thời gian gấp nhiều lần so với khi dùng các phương pháp khác.

Tác động này chỉ mang tính ngắn hạn, không đáng kể và rốt cuộc là không liên quan. Khung làm việc này phù hợp với tham vọng dài hạn của chúng tôi; không gì quan trọng hơn việc giữ vững một tiêu chuẩn cao ở các khía cạnh này.

Đó là điểm khác biệt giữa nguyên tắc và sở thích: nguyên tắc là những gì bạn làm bất kể chi phí – mọi thứ còn lại chỉ là sở thích.

### Các tôn chỉ chính

* Giảm thiểu công việc vận hành nặng nhọc về lâu dài.

* Loại bỏ lãng phí.

### Thực hành

Các thực hành sau đây là kỳ vọng tối thiểu đối với mọi nhóm:

* An ninh là công việc số không.

  * Không có gì quan trọng hơn việc bảo vệ hệ thống của chúng ta.

* Ưu tiên trực sự cố (on-call).

  * Triển khai cảnh báo và báo động kỹ lưỡng, thực tế.

  * Mức nền của các cảnh báo và báo động được kỳ vọng là không.

  * Ưu tiên công việc giảm thiểu nguyên nhân gây ra các lần báo động trên hết thảy, trừ an ninh.

* Định nghĩa toàn bộ hạ tầng bằng mã.

  * Định nghĩa toàn bộ hạ tầng production bằng mã, từ quy trình build và triển khai cho đến các bảng điều khiển vận hành.

  * Tự động hóa việc cập nhật các phụ thuộc và việc triển khai lên production.

  * Giữ mọi phụ thuộc luôn được cập nhật ở tất cả các kho mã chưa bị lưu trữ.

  * Các phụ thuộc có thể được cập nhật riêng lẻ hoặc theo lô, theo thời gian thực hoặc có độ trễ nhất định (vì an ninh hoặc sự thuận tiện), nhưng quy trình phải được tự động hóa.

* Điều tra các chỉ số dịch vụ, thời gian build và chi phí hạ tầng.

  * Xem xét các chỉ số dịch vụ, thời gian build và chi phí hạ tầng (cả theo từng yêu cầu lẫn tổng chi tiêu).

  * Mục tiêu không phải là giảm thiểu tuyệt đối các chỉ số này bằng khoản đầu tư vô hạn với lợi ích giảm dần, mà là phát hiện những sai sót trong cấu hình hoặc cách triển khai đang gây lãng phí không cần thiết.

* Kéo nỗi đau lên sớm.

  * Khi tương lai của một dịch vụ đã chắc chắn (tức là khi nó đã hoặc sắp đạt GA), hãy kéo lên sớm các vấn đề kỹ thuật ngày càng khó xử lý theo thời gian (ví dụ: các thay đổi không tương thích ngược; các thiếu sót lớn về kiến trúc).

### Thực hành cho các thực hành

“Nỗ lực hết sức” là không hiệu quả – nếu “nỗ lực hết sức” là đủ thì mọi thứ đã đâu vào đấy từ lâu rồi!

Thay vào đó, hãy triển khai các cơ chế cải tiến liên tục – nói chung là: các biện pháp kiểm soát phòng ngừa và/hoặc kiểm soát phát hiện ở bất cứ đâu có thể, cùng với quy trình phân tích nguyên nhân gốc cho mọi ngoại lệ.

## Lựa chọn thành phần

Trong cuộc chiến chống lại entropy, chúng tôi dùng khung ưu tiên sau đây cho các loại thành phần:

* Các primitive được quản lý, ‘serverless’.

  * Hãy dùng các primitive được quản lý, serverless (được định nghĩa là ‘tính giá theo mức sử dụng, hầu như không cần hoạch định dung lượng’) ở bất cứ đâu có thể, kể cả phải đánh đổi bằng chức năng.

  * Trong các lựa chọn dịch vụ được quản lý đó, hãy dùng primitive bậc cao nhất phù hợp với một trường hợp sử dụng nhất định.

* Thư viện mã nguồn mở và tiêu chuẩn mở.

  * Khi không tìm được dịch vụ được quản lý phù hợp, hãy dùng thư viện mã nguồn mở và áp dụng các tiêu chuẩn mở ở bất cứ đâu có thể.

* Mã và định dạng của riêng chúng tôi.

  * Khi mọi lựa chọn khác đều đã cạn, chúng tôi tự xây dựng.

### Khung lựa chọn cho nguồn của các thành phần

* Tối ưu cho một bộ thành phần gắn kết với nhau thay vì chọn những thứ tốt nhất ở từng loại, kể cả khi có các lựa chọn thay thế hấp dẫn hoặc phổ biến hơn.

* Khi chọn một bộ thành phần, hãy đầu tư vào các hệ sinh thái tăng trưởng cộng dồn liên tục, được xây dựng bởi các tổ chức có tốc độ cao và đồng điệu về triết lý với Stedi. Các hệ sinh thái hiện tại gồm AWS (hạ tầng) và GitHub (quản lý mã nguồn, build và triển khai).

* Hãy đưa các hệ sinh thái mới vào tại một ranh giới rõ ràng (ví dụ: GitHub cho quản lý mã nguồn, build và triển khai mã; AWS để chạy mã), thay vì ở giữa một hệ thống. Chẳng hạn, chúng tôi sẽ không dùng cơ sở dữ liệu lưu trữ tại PlanetScale trong một backend vốn hoàn toàn dùng AWS.

## Tái cấu trúc

Chúng tôi thường nhận ra những cách xây dựng phù hợp hơn (tức là phù hợp hơn theo khung nêu trên) sau khi đã bắt đầu, hoặc sau khi đã hoàn thành. Ví dụ, chúng tôi có thể bắt đầu bằng việc tự viết mã, rồi về sau nhận ra thứ mình viết giống với một thư viện mã nguồn mở nào đó.

Khi việc tái cấu trúc:

* sẽ dễ hơn theo thời gian, chúng tôi sẽ đợi đến khi nó dễ hơn.

* sẽ khó hơn theo thời gian, chúng tôi sẽ làm ngay không chậm trễ.

Nói chung, khung khi cân nhắc một đợt tái cấu trúc là tự hỏi: nếu hôm nay bắt đầu lại và biết mọi điều đã biết bây giờ, liệu chúng ta có xây dựng theo cách mới đang cân nhắc này không? Nếu có, nó sẽ dễ hơn hay khó hơn theo thời gian? Nếu bạn sẽ xây theo cách mới và nó sẽ khó hơn theo thời gian, hãy làm ngay bây giờ.

Tuy vậy, các cuộc di chuyển ngang quy mô lớn (nhấc và chuyển nguyên trạng, cho ra trải nghiệm khách hàng tương đương về chức năng) vô cùng tốn kém. Chúng tôi cố gắng tránh chúng khi có thể.


## Giao tiếp


### Bàn về các đánh đổi

Như mọi cách tiếp cận xây dựng phần mềm, cách tiếp cận của Stedi đi kèm nhiều đánh đổi – bao gồm nhưng chắc chắn không giới hạn ở:

* Các dịch vụ được quản lý, thư viện mã nguồn mở và tiêu chuẩn mở thường có đường cong học tập dốc và tài liệu kém; chúng thường thiếu linh hoạt và thiếu chức năng.

* Các dịch vụ được quản lý khó kiểm thử hơn, lặp chậm hơn và khó chẩn đoán hơn; chúng đắt đỏ và có lộ trình khó đoán.

* Duy trì hạ tầng dưới dạng mã thì tẻ nhạt và đau đầu.

* Việc cập nhật phụ thuộc tự động gây xao nhãng và dễ sinh lỗi.

Những đánh đổi này sẽ lặp đi lặp lại; liệt kê chúng ở mỗi thời điểm quyết định chỉ gây xao nhãng và nản lòng. Thay vào đó, hãy tập trung thảo luận vào cách giảm thiểu. Ví dụ:

* “Vì dịch vụ được quản lý này sẽ khó kiểm thử đơn vị, hãy lập một kế hoạch để chúng ta có thể phát hành một cách tự tin.”

* “Vì vòng phản hồi khi triển khai lên đám mây chậm hơn so với phát triển cục bộ, chúng ta nên đầu tư vào công cụ để tăng tốc việc này.”

* “Tài liệu của thư viện AWS này thưa thớt và lỗi thời, vậy hãy đóng góp ngược lại sớm và thường xuyên trước khi chúng ta mất ngữ cảnh.”

* “Dịch vụ AWS này không hỗ trợ tính năng mà chúng ta sẽ cần sau này, vậy hãy đặt một cuộc họp với PM của AWS để xem nó có nằm trong lộ trình của họ không trước khi tự xây dựng.”

### Bàn về các rào cản

Công nghệ phát triển nhanh chóng. Mọi tính năng và chức năng chúng ta dùng ngày nay từng có lúc chưa tồn tại; những tính năng và chức năng hôm nay chưa có thì ngày mai có thể có. Quan trọng nhất, những tính năng và chức năng mà bạn nghĩ là chưa có thì có thể đã có rồi.

Khi gặp rào cản hoặc ngõ cụt tưởng chừng như vậy – ví dụ, khi có vẻ như một dịch vụ được quản lý hay một thư viện nào đó không làm được việc gì đó – hãy phân biệt giữa trường hợp bạn đã xác định dứt khoát rằng điều đó không được hỗ trợ, với trường hợp bạn đã cạn các ý tưởng của mình nhưng chưa chứng minh dứt khoát rằng nó là bất khả thi.

Nói cách khác: ‘Không có bằng chứng’ không phải là ‘bằng chứng của sự không tồn tại’. Những kết luận sai về tính bất khả thi cực kỳ tốn kém cho chúng tôi, nhất là vì kết luận sai ở một góc của Stedi sẽ lan ra toàn bộ Stedi.

Một điều là dứt khoát khi bạn có thể đưa ra đường dẫn đến tài liệu gốc xác nhận rằng nó không thể thực hiện được.

* Chấp nhận được: “Một Lambda không thể chạy quá 15 phút – xem tài liệu: Function timeout – 900 seconds (15 minutes).”

* Không chấp nhận được: “X-ray không hỗ trợ trace xuyên tài khoản [không có trích dẫn].”

Khi bạn đã thử nhiều cách nhưng chưa làm cho nó chạy được, điều đó không phải là dứt khoát.

* Chấp nhận được: “Tôi chưa khóa được tài nguyên AWS này thông qua một vai trò giới hạn theo tenant. Đây là những gì tôi đã thử…”

* Không chấp nhận được: “Truy cập IAM giới hạn theo tenant sẽ không dùng được cho việc này.”

Nếu bạn đã thử nhiều cách mà vẫn chưa làm cho việc gì đó chạy được, hãy đăng ở đâu đó: “Tôi chưa làm cho việc này chạy được, và tôi sắp hết ý tưởng/thời gian. Đây là những gì tôi đã thử…” Cách nhanh nhất để mất uy tín ở đây là khẳng định sai và đầy vẻ uy quyền rằng điều gì đó là bất khả thi mà không bỏ công chứng minh.

Ngược lại, nếu bạn thấy ai đó tuyên bố điều gì là bất khả thi mà không có tài liệu chứng minh, hãy yêu cầu tài liệu. Nếu bạn thấy điều này xảy ra mà không yêu cầu bằng chứng, bạn đã hạ thấp tiêu chuẩn về sự chặt chẽ kỹ thuật của chúng ta.

### Giao tiếp bằng văn bản

Tiêu chuẩn “Hãy viết những điều quan trọng ra” của chúng tôi không có nghĩa là “ghi lại những hành động đã thực hiện”.

Chức năng quan trọng nhất của việc viết là một công cụ để suy nghĩ. Từ đó suy ra rằng việc viết hầu như luôn nên đi trước hành động, đặc biệt trong phát triển phần mềm.

Paul Graham đã giải thích điều này rất hay trong một bài tiểu luận, và tôi trích một số đoạn dưới đây:

“Viết về một điều gì đó, kể cả điều bạn biết rõ, thường cho bạn thấy rằng bạn không biết nó rõ như mình tưởng. Diễn đạt ý tưởng thành lời là một phép thử khắc nghiệt.

Một khi bạn công bố điều gì đó, quy ước là những gì bạn viết chính là những gì bạn đã nghĩ trước khi viết. Đó là ý tưởng của bạn, và giờ bạn đã diễn đạt chúng. Nhưng bạn biết điều này không đúng.

Không chỉ việc phải gắn ý tưởng với những từ ngữ cụ thể mới khiến việc viết trở nên đòi hỏi cao như vậy. Phép thử thực sự là đọc lại những gì bạn đã viết. Bạn phải giả vờ là một độc giả trung lập, không biết gì về những điều trong đầu bạn, chỉ biết những gì bạn đã viết.

Có thể tồn tại những người mà suy nghĩ hình thành hoàn hảo đến mức chảy thẳng thành lời. Nhưng tôi chưa từng biết ai làm được như vậy, và nếu gặp ai nói rằng họ làm được, điều đó có vẻ là bằng chứng về hạn chế của họ hơn là năng lực. Thật vậy, đây là một mô típ trong phim: anh chàng tuyên bố có kế hoạch để làm một việc khó, và khi bị hỏi thêm thì gõ vào đầu và nói “Tất cả ở trong này”. Ai xem phim cũng biết điều đó nghĩa là gì. Tốt nhất thì kế hoạch ấy mơ hồ và chưa đầy đủ. Rất có thể có một lỗ hổng chưa phát hiện làm nó mất hiệu lực hoàn toàn.

Trong những lĩnh vực được định nghĩa chính xác, có thể hình thành ý tưởng đầy đủ trong đầu. Chẳng hạn, người ta có thể chơi cờ vua trong đầu. Và các nhà toán học có thể làm một lượng toán nhất định trong đầu, dù họ dường như không cảm thấy chắc chắn về một chứng minh vượt quá độ dài nào đó cho đến khi viết nó ra. Nhưng điều này dường như chỉ khả thi với những ý tưởng bạn có thể diễn đạt bằng một ngôn ngữ hình thức.

Lý do tôi mất nhiều lời để xác lập điểm khá hiển nhiên này là vì nó dẫn đến một điểm khác mà nhiều người sẽ thấy gây sốc. Nếu việc viết ý tưởng ra luôn làm chúng chính xác hơn và đầy đủ hơn, thì không ai chưa từng viết về một chủ đề lại có ý tưởng hình thành đầy đủ về nó. Và người không bao giờ viết thì không có ý tưởng hình thành đầy đủ về bất cứ điều gì không tầm thường.

Họ cảm thấy như thể mình có, nhất là nếu họ không có thói quen xem xét phê phán suy nghĩ của chính mình. Ý tưởng có thể cho cảm giác là đầy đủ. Chỉ khi bạn thử diễn đạt chúng thành lời, bạn mới phát hiện chúng chưa đầy đủ. Vì vậy nếu bạn không bao giờ đưa ý tưởng của mình qua phép thử đó, bạn sẽ không chỉ không bao giờ có ý tưởng hình thành đầy đủ, mà còn không bao giờ nhận ra điều đó.

Diễn đạt ý tưởng thành lời chắc chắn không bảo đảm chúng sẽ đúng. Còn lâu mới vậy. Nhưng dù không phải là điều kiện đủ, nó là điều kiện cần.”

Viết một tài liệu không phải là một cử chỉ qua loa, và yêu cầu ai đó viết tài liệu về một việc không phải là một hình phạt hay một cơ chế kiểm soát. Viết tài liệu là một cách để:

* làm lộ ra các yêu cầu và giả định, và

* thúc đẩy sự rõ ràng trong lập luận bắt nguồn từ các yêu cầu và giả định đó.

Thiếu bước này, phần mềm của chúng ta khó có hy vọng mang lại kết quả mà chúng ta mong muốn về lâu dài.

Lưu ý rằng một tài liệu không nhất thiết phải ở dạng văn xuôi – trong một số trường hợp, định dạng phù hợp cho một tài liệu có thể là một đặc tả API đề xuất kèm danh sách gạch đầu dòng về các ràng buộc, nguyên tắc hoặc yêu cầu. Mục tiêu của tài liệu là cụ thể hóa suy nghĩ của bạn và chia sẻ nó với người khác.

Như một suy nghĩ cuối cùng, không phải ai ở đây cũng phải viết tài liệu. Một số người chỉ muốn thực thi, và cũng có nhiều chỗ cho điều đó – nhưng nếu bạn chỉ muốn thực thi, bạn sẽ thực thi theo kế hoạch, kiến trúc hoặc cách triển khai được mô tả trong tài liệu của người khác. Lĩnh vực của chúng ta quá phức tạp, và tham vọng của chúng ta quá lớn để xây dựng phần mềm một cách tùy tiện.
