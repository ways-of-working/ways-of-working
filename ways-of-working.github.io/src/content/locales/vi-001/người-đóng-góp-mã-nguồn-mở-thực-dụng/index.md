# Người đóng góp mã nguồn mở thực dụng

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Trích và biên tập để tập trung vào trọng tâm.

Nội dung:

* Bước 0: Trao đổi với bộ phận pháp lý
* Bước 1: Nắm rõ tình hình
* Bước 2: Có được sự ủng hộ của người bảo trì
* Bước 3: Thực hiện công việc
* Bước 4: Thực hiện những công việc còn lại
* Bước 5: Về đích
* Bước 6: Khép lại

Đôi khi tôi có cảm giác rằng các lập trình viên làm công ăn lương né tránh việc sửa hoặc mở rộng mã nguồn mở vì một vài lý do sau:

* Họ không nghĩ đó là một phần công việc của mình.

* Nơi làm việc của họ không nghĩ đó là một phần công việc, và/hoặc không có hạ tầng pháp lý cần thiết cũng như thiện chí.

* Trước đây họ từng nản lòng vì các yêu cầu vá lỗi bị từ chối hoặc bị phớt lờ.

* Họ lo ngại về thời gian phải bỏ ra cho toàn bộ quy trình.

Đây là những rào cản dễ hiểu và tôi muốn gỡ bỏ chúng. Nói rộng hơn, tôi có hai mục tiêu cho bản hướng dẫn này.

Thứ nhất, tôi hy vọng khuyến khích việc nuôi dưỡng tri thức chung mà phần mềm mã nguồn mở đại diện. Đặc biệt nếu bạn làm việc trong môi trường quy mô lớn hoặc là người sớm áp dụng các công nghệ mới đầy triển vọng, bạn có cơ hội tuyệt vời để phát hiện các vấn đề và những điểm có thể cải thiện, mang lại lợi ích cho mọi người.

Thứ hai, tôi muốn cung cấp một cẩm nang để làm loại việc này thành công, đồng thời đặt ra kỳ vọng về những gì bạn có thể trông đợi và những gì người ta sẽ trông đợi ở bạn. Tôi đã đóng góp cho nhiều dự án trong nhiều năm, thường theo một mô hình: tìm một đoạn mã giải quyết 95% vấn đề của tôi rồi đóng góp lại 5% phần chênh lệch. Tôi cũng từng làm việc sâu hơn trong một cộng đồng mã nguồn mở duy nhất, OpenStack, nơi đóng góp công khai và phối hợp phân tán là chuyện thường ngày.


## Bước 0: Trao đổi với bộ phận pháp lý

**Trước khi làm bất cứ điều gì khác, hãy xin phê duyệt từ bộ phận pháp lý của bạn.** Ngay cả khi bạn đóng góp cho một dự án không có Thỏa thuận Cấp phép Đóng góp (CLA), bạn vẫn có trách nhiệm bảo đảm mình không làm tăng rủi ro cho công ty hay cho chính bạn. Lý tưởng nhất, cuộc trao đổi này dẫn đến việc được phê duyệt để ký mọi CLA đã được xem xét; CLA của công ty (CCLA), nếu dự án hỗ trợ, cho phép các thành viên mới trong nhóm bạn tự thực hiện việc cấp phép, và bền vững hơn nhiều so với CLA cá nhân gắn với một nhân viên.

Việc này có thể hơi vất vả, nhưng theo kinh nghiệm của tôi chủ yếu là cuộc chiến về thời gian. Bạn có thể cần kiên nhẫn để trình bày với tất cả các bên liên quan về lý do kinh doanh của việc đóng góp ngược lại cho mã nguồn mở, cũng như mọi rủi ro có thể có. Tôi thường dựa vào lập luận sau:

* Hiện chúng ta dùng hệ thống mã nguồn mở X, và nó mang lại giá trị kinh doanh nhờ các khả năng và hiệu quả chi phí, tức là thường miễn phí, "free như bia".

* Tuy nhiên, nó không thể đáp ứng một trường hợp sử dụng kinh doanh mới nếu không chỉnh sửa.

* Công sức chỉnh sửa nhỏ so với việc tìm cách lách qua hạn chế.

* Chúng ta không cần và sẽ không để lộ mã độc quyền.

* Tự điều chỉnh mã một cách riêng tư (fork) đưa vào gánh nặng bảo trì dài hạn và làm tăng rủi ro. Nhiều khả năng X sẽ thay đổi trong tương lai theo cách đòi hỏi phải làm lại đáng kể các điều chỉnh của chúng ta, và do đó cản trở việc nâng cấp bảo mật.

* Điều chỉnh mã một cách công khai làm giảm rủi ro này và (đặc biệt nếu X nổi tiếng trong ngành) thậm chí có thể thu hút nhân tài mới nhờ tăng độ hiện diện của công ty.

* Do đó, đóng góp cho X là vì lợi ích tốt nhất của doanh nghiệp.

**Tôi chưa từng thấy lập luận này thất bại khi có đủ động lực.** Nhưng tôi chắc chắn có ngoại lệ. Một điều cần nhớ là bạn không đang tranh luận để thực sự làm việc đó, hay để ước tính thời gian bỏ ra hoặc lợi tức đầu tư; bạn đang bảo vệ cho một lựa chọn. Tuy nhiên, bạn nên chuẩn bị đưa ra những ví dụ cụ thể về loại đóng góp mà bạn có thể thực hiện.

## Bước 1: Nắm rõ tình hình

**Tôi thường thấy các nhà phát triển bỏ qua bước này và gửi bản vá ngay.** Điều đó có thể gây bực bội cho cả bạn lẫn những người bảo trì. Việc kiểm tra nhanh quy trình đóng góp đã được định nghĩa và đặt mình vào vị trí của người bảo trì thường ngăn được những vấn đề này.

**Quy trình đóng góp là gì?** Bạn có cần ký CLA trước không? Kho mã có chào đón pull request không? Bạn có tìm được ví dụ về các đóng góp từ bên ngoài không? Những người bảo trì đã phản hồi yêu cầu đóng góp đó như thế nào? Bạn học được gì từ đó?

**Những người bảo trì hoạt động tích cực đến đâu?** Họ xem xét các bản vá hằng ngày, hay có vẻ thất thường hơn? Bạn có nhận thấy quy luật nào trong cách thức và thời điểm họ trả lời các câu hỏi không? Là mô hình nhiều người bảo trì chung hay chỉ có một chủ sở hữu? Nếu chung, ai có vẻ hoạt động nhiều nhất gần đây?

**Việc này thực tế sẽ mất bao lâu?** Độ trễ từ lúc mở pull request đến lúc được hợp nhất là bao nhiêu? Bao nhiêu phần trong đó là chờ tác giả bản vá so với chờ phản hồi từ người bảo trì? Bạn nghĩ mình cần làm bao nhiêu bản vá, và chúng có phải làm tuần tự không? Từ đó thường có thể ước lượng đại khái, nhưng tôi cũng có một quy tắc kinh nghiệm: hãy kỳ vọng hai tuần đến một tháng để một bản sửa lỗi được tiếp nhận, và ba tháng đến một năm cho công việc tính năng lớn. Phần lớn phụ thuộc vào việc bạn dành bao nhiêu sự chú ý để theo dõi quy trình.

## Bước 2: Có được sự ủng hộ của người bảo trì

**Với những thay đổi nhỏ, bạn thường có thể bỏ qua bước này.** Nhưng nếu bạn đang nghĩ đến việc thực hiện bất kỳ thay đổi đáng kể nào đối với mã nguồn, đầu tư thời gian ở đây sẽ giúp toàn bộ quy trình suôn sẻ hơn nhiều. Mục tiêu của bạn là tìm ít nhất một người bảo trì sẽ giúp bảo vệ thay đổi của bạn.

**Gặp người bảo trì ở nơi họ đang có mặt.** Họ có kênh Slack để phối hợp thay đổi và chia sẻ thông tin không? Có buổi họp nhóm quan tâm đặc biệt (SIG) hai tuần một lần không? Có danh sách thư không? Hãy tìm ra phương thức liên lạc họ ưa thích rồi tự giới thiệu. Nói đôi chút về bạn là ai, vì sao bạn muốn đóng góp cho dự án, và bạn đang cố giải quyết vấn đề gì.

**Tuân theo quy trình đề xuất chính thức.** Nếu dự án dùng hệ thống đề xuất (ví dụ Kubernetes Enhancement Proposal [KEP]), hãy tìm hiểu cách gửi đề xuất. Bạn có thể trao đổi với người bảo trì trước khi đề xuất, hoặc thông báo cho họ sau khi đã gửi. Tôi vẫn cho rằng một "cuộc bàn giao ấm áp" là quan trọng ở đây, tức là chủ động liên hệ trực tiếp với người bảo trì để cho họ biết bạn sẵn sàng thảo luận và nghiêm túc bắt đầu quá trình đóng góp đáng kể.

**Thống nhất phạm vi và lưu lại dấu vết.** Nếu trong các cuộc trao đổi với người bảo trì, bạn đi đến thống nhất về phạm vi đóng góp của mình, và quan trọng là điều gì được coi là ngoài phạm vi, hãy bảo đảm ghi lại ở nơi công khai nào đó. Điều này giúp cung cấp bối cảnh cho những người bảo trì khác có thể xem xét công việc về sau. Nhìn chung, thông tin này cũng nên có trong tài liệu đề xuất, nếu quy trình đó tồn tại, nhưng có thêm các bản ghi khác vẫn hữu ích.

## Bước 3: Thực hiện công việc

**Đừng ngại fork.** Một số người giật mình khi nghe từ "fork". Cá nhân tôi, khi làm các đóng góp mã nguồn mở, luôn fork dự án, tạo các bản vá ở đó, và dùng bản fork nội bộ một thời gian. Bạn đang đánh đổi giữa tốc độ triển khai (tận dụng bản vá ngay lập tức) và gánh nặng bảo trì (duy trì bản fork qua các lần nâng cấp); ở nơi tôi làm việc, cái trước thường thắng cái sau, tùy việc bạn dự kiến kéo các thay đổi từ upstream về thường xuyên đến đâu. Fork nội bộ cũng cho phép bạn thử nghiệm thay đổi trong môi trường thực trước khi gửi bản vá lên upstream. Tôi thường tìm ra lỗi theo cách này, hoặc chỉnh lại những giả định sai về cách một thứ hoạt động trong thực tế.

**Đi ngược từ kết quả cụ thể mà bạn mong muốn.** Hãy tìm một cơ chế tổng quát giúp đạt được kết quả đó (và có thể cả những kết quả khác). Ví dụ, trong bản vá webpack cũ này, điều tôi muốn là một cách đưa mã SHA của Git commit vào tên các tệp do webpack tạo ra. Thay vì viết mã riêng cho trường hợp này, tôi đề xuất một cách để các plugin có thể hỗ trợ các ký tự giữ chỗ cho mẫu tên tệp mới. Điều đó cho phép tôi xử lý nhu cầu của mình trong một plugin riêng, và dường như đã hữu ích cho những người khác qua nhiều năm.

**Thêm kiểm thử.** Nếu bạn tìm thấy lỗi trong một đoạn mã, nhiều khả năng là chưa có kiểm thử đủ tốt cho hành vi đó. Hãy thêm một kiểm thử thất bại khi không có bản vá của bạn và thành công khi có. Nếu bạn thêm chức năng mới, hãy bảo đảm độ bao phủ tốt. Cuối cùng người bảo trì sẽ chịu trách nhiệm về các lỗi trong mã của bạn, và nhiệm vụ của bạn là giảm gánh nặng đó càng nhiều càng tốt. Đôi khi không có hạ tầng kiểm thử phù hợp để diễn đạt các kiểm thử bạn cần. Trong trường hợp đó, hãy liên hệ với người bảo trì để hỏi ý kiến về cách tiến hành; thường họ sẽ chấp nhận độ bao phủ kiểm thử thấp hơn vì họ đang tìm giải pháp chung để kiểm thử khía cạnh đó của mã.

**Giữ mỗi bản vá là một thay đổi đơn lẻ (atomic).** Định nghĩa của "thay đổi" ở đây mở cho việc diễn giải. Nếu bạn làm việc nhiều trong một dự án mã nguồn mở và đang triển khai một tính năng lớn chạm đến nhiều phần của mã, có lẽ bạn nên tách từng phần của việc triển khai thành một bản vá riêng nhắm đến một tập con của mã nguồn. Cách này hiệu quả nhất khi bối cảnh rộng hơn của công việc được biết đến và theo dõi chính thức; không phải dự án nào cũng có hạ tầng này. Tôi thích giữ phạm vi bản vá hẹp để giảm chi phí bối cảnh cho người xem xét. Ví dụ, khi làm một tính năng lớn hơn, trước tiên tôi xác định một đợt tái cấu trúc (khá lớn) có thể làm cho việc triển khai tính năng dễ hơn. Tôi gửi một bản vá cho thay đổi đó, rồi một bản vá cho phần triển khai tính năng tối thiểu.

**Nếu thay đổi đơn lẻ của bạn vẫn lớn, hãy chia thành các commit lặp.** Trong bản vá ví dụ sau, tôi chia thành nhiều commit để dễ xem xét và dễ thấy quá trình suy nghĩ. Tôi có thể đã tách các commit đó thành các pull request riêng, nhưng với tôi, để mọi thứ trong một pull request duy nhất có thể tham chiếu và lặp lại thì giảm gánh nặng nhận thức (cho người xem xét). Nếu các commit được cấu trúc như vậy, bạn luôn có thể tách thành các yêu cầu riêng sau này.

**Giữ việc tái cấu trúc ở mức tối thiểu.** Bạn có thể bị cám dỗ "dọn dẹp" các phần khác của mã không liên quan cụ thể đến mã của bạn. Có thể khó, nhưng bạn nên cố gắng đừng chiều theo những thôi thúc này. Mọi việc tái cấu trúc không cần thiết, đặc biệt liên quan đến khả năng đọc hay kiểu dáng của mã, đều làm tăng công việc của người xem xét và làm lệch thông điệp về điều bạn thực sự muốn đạt được với bản vá. Chỉ tái cấu trúc những gì cần thiết để thay đổi của bạn khả thi. Sau này bạn có thể quay lại làm nếu muốn. Các yêu cầu bản vá cũng là cơ hội tốt để hỏi người bảo trì họ nghĩ gì về một đợt tái cấu trúc như vậy trong tương lai, giúp bạn có được sự ủng hộ sớm.

**Giữ tương thích ngược.** Các dự án mã nguồn mở được sử dụng rộng rãi và bạn không thể biết hết những cách chúng đang được dùng hiện nay. Có lẽ bạn đã từng gặp rắc rối khi một thư viện thay đổi hành vi mặc định hoặc bề mặt API mà không tăng phiên bản chính. Các phiên bản chính là bước lớn đối với một mã nguồn mở, và nếu bạn gắn thay đổi của mình với một bản phát hành có thay đổi phá vỡ, thời gian để thay đổi đến tay người dùng sẽ tăng lên đáng kể. Vì vậy, hãy bảo đảm những gì bạn làm không phá vỡ hành vi hiện có.

## Bước 4: Thực hiện những công việc còn lại

**Viết tài liệu tốt.** Bạn nên viết tài liệu cho mọi khả năng mới bạn thêm vào dự án. Đôi khi bạn cần thêm cả một phần tài liệu hoàn toàn mới! Tôi nghĩ mình không cần phải chứng minh lợi ích của tài liệu, cũng như việc khó chịu thế nào khi tài liệu thiếu trầm trọng. Nếu đây là nhiệm vụ đặc biệt khó với bạn, tôi đoán các LLM ngày nay khá giỏi viết tài liệu, và có thể là công cụ tốt để tóm tắt cách một tính năng hoạt động theo dạng dễ tiếp thu hơn. Tôi chưa tự thử điều này và vẫn viết mọi tài liệu bằng tay.

**Ví dụ cũng là tài liệu.** Thường thì tài liệu kỹ thuật cho mã nguồn mở thuộc loại "tham chiếu kỹ thuật". Tuy nhiên, đó chỉ là một loại tài liệu. Ví dụ mang thêm hương vị "hướng dẫn cách làm", và đôi khi cho xem thực sự tốt hơn là nói. Nếu bạn thêm một tính năng vào mã, bạn nên cung cấp vài ví dụ về cách sử dụng nó.

## Bước 5: Về đích

**Chủ động liên hệ với người bảo trì.** Hãy dùng những kênh và mối quan hệ bạn đã thiết lập ở Bước 2 nếu đó là thay đổi lớn hơn. Người bảo trì có thể muốn thảo luận chính thức về thay đổi của bạn như một phần quy trình của họ, và việc báo trước rằng bản vá của bạn đã sẵn sàng để xem xét giúp họ quyết định mức ưu tiên. Với các thay đổi nhỏ hơn, tôi thường không làm vậy, vì tôi thấy hơi phiền khi nhắn người bảo trì về một việc mà về cơ bản họ đã được thông báo qua chính yêu cầu bản vá.

**Lịch sự hỏi thăm định kỳ để tăng mức hiện diện.** Nếu tôi khó thu hút sự chú ý cho một yêu cầu bản vá, tôi thường chờ một hai tuần rồi nhẹ nhàng nhắn một số người bảo trì, đề nghị họ vui lòng xem qua bản vá, hoặc cho biết tôi còn cần làm gì khác không. Nếu lần đầu không hiệu quả, tôi sẽ làm lại sau khoảng một tuần. Nếu khoảng một tháng trôi qua, tôi bắt đầu sáng tạo hơn và xem có thể liên hệ họ qua kênh mạng xã hội công khai phù hợp khác không. Luôn lịch sự, và tuyệt đối đừng gây áp lực; dù bạn nghĩ mình đang giúp dự án, bạn cũng đang chiếm thời gian và sự chú ý của người bảo trì.

**Ngay khi nhận được sự chú ý của người bảo trì, hãy hành động nhanh.** Đặc biệt với các yêu cầu lớn hơn, nếu bạn nhận được lượt xem xét đầu tiên cho mã của mình, hãy cố gắng phản hồi các góp ý trong vòng một ngày. Điều này giữ cuộc trao đổi về bản vá còn mới mẻ với mọi người. Người bảo trì vừa dành thời gian xây dựng bối cảnh về công việc của bạn bằng cách xem xét mã, và theo kinh nghiệm của tôi, họ đánh giá cao việc theo sát nhanh chóng các nhận xét. Việc này có thể khó cân bằng tùy theo cam kết công việc của bạn. Tôi cố gắng đặt kỳ vọng rằng khi một bản vá ở giai đoạn cuối, tôi cần có sẵn một khoảng thời gian làm việc dự phòng.

## Bước 6: Khép lại

**Nếu bạn đến được đây, bản vá của bạn đã được chấp nhận!** Luôn có một cảm giác tuyệt vời (nhẹ nhõm?) khi thấy việc hợp nhất hoàn tất thành công. Không phải lúc nào cũng vậy; tôi có vài pull request đã nằm đó nhiều năm, thu về vài bình luận "+1" buồn bã lác đác. Với người đóng góp thực dụng, điều này không phải vấn đề lớn, vì thường nó cho thấy mã ít thay đổi và do đó không quá tốn công để tự duy trì bản fork của mình.

**Cảm ơn những người bảo trì đã xem xét mã của bạn.** Làm người bảo trì thường là việc ít được ghi nhận, nên tôi thấy một lời cảm ơn chân thành có giá trị rất lớn. Tôi thường học được nhiều từ các lần xem xét mã với người bảo trì mã nguồn mở, và coi đó là một món quà. Bạn có thể chỉ để lại lời cảm ơn trong cuộc trao đổi về bản vá, hoặc liên hệ trực tiếp, tùy cách nào phù hợp hơn với những lần trao đổi trước đây của bạn với họ.

**Giảm hệ số xe buýt (bus factor) của bạn.** Bạn có bắt đầu làm một loạt tính năng liên quan dài hơi không? Nếu có, hãy bảo đảm ghi lại rõ ràng ở đâu đó các bước tiếp theo của công việc. Nhiều chuyện có thể xảy ra. Bạn có thể nhận các cam kết công việc khác chiếm hết sự chú ý, bạn có thể bị cho thôi việc, công ty bạn có thể ngừng dùng phần mềm bạn đã vá. Dù vậy, vẫn có thể có người muốn đến sau để hoàn thành những gì bạn đã bắt đầu. Họ nên có thể làm điều đó mà không cần bạn tham gia.

**Đưa các bản vá của bạn trở lại nội bộ.** Nếu bạn đã làm việc trên một bản fork riêng của mã, hãy đưa các thay đổi của bạn trở lại bản fork. Biết đâu bạn thậm chí đã làm cho việc ngừng dùng bản fork hoàn toàn trở nên khả thi!
