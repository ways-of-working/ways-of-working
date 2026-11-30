# Thực hành quản lý dự án - theo những người tham gia Hacker News

https://news.ycombinator.com/item?id=16377523

Tóm tắt các bình luận:

* Tôi đã trải qua waterfall, agile, scrum, "agile", "scrum", kanban, danh sách việc cần làm. Tuy nhiên, tôi không thể chỉ ra một phong cách quản lý dự án nào là viên đạn bạc. Dù vậy, tôi nhận ra rằng các điều kiện sau làm tăng xác suất thành công: các nhóm nhỏ gồm những người cực kỳ giỏi và có trách nhiệm, được giao một mục tiêu được diễn đạt rõ ràng (không phải giải pháp) và được để yên, không bị xao nhãng. Nếu không được như vậy, bạn hầu như luôn rơi vào cái bẫy quản lý vi mô.

* Agile vẫn là con đường nên theo, và dù nhiều tổ chức đã bắt đầu trở nên agile hơn, họ vẫn còn xa mới thực sự agile. Theo ý tôi, Scrum là một phần của vấn đề và là phương pháp tệ nhất trong các phương pháp agile. Điểm mạnh của nó chắc chắn là được định nghĩa rất rõ những gì bạn phải triển khai để 'làm' Scrum, nhưng như tuyên ngôn agile nêu, agile nghĩa là coi trọng "Cá nhân và tương tác hơn quy trình và công cụ".

* Đừng làm "dự án" gì cả. Thay vào đó, mọi thứ đều là một "cải tiến" hoặc một "lỗi", được chia nhỏ đến phần nhỏ nhất có thể triển khai. Chúng có thể có chủ đề (epic), nhãn và các phụ thuộc. Hãy ưu tiên cùng với phía kinh doanh, nhưng đừng lập kế hoạch xa hơn vài tháng.

* SAFe vừa trực tiếp đưa vào việc đánh giá và cải tiến quy trình, *vừa* thừa nhận rằng điểm khởi đầu quy trình phù hợp với các tổ chức khác nhau trong các nhiệm vụ khác nhau là khác nhau, và ngay cả trong khung của nó cũng không áp đặt quy trình cấp thấp của nhóm, dù nó mô tả những tổ hợp quy trình phổ biến, nên có vẻ như, ở mức một quy trình khởi đầu dựng sẵn có thể làm được, nó là một cách triển khai cụ thể khá vững chắc cho các giá trị của Tuyên ngôn Agile.

* Tôi thích cách tiếp cận của WhatsApp. Thuê những người thông minh. Nếu phát hiện lỗi, điều tra và sửa ngay tại chỗ. Giữ tồn đọng lỗi bằng 0. Dấu chân phần mềm tối thiểu: đừng đưa vào stack của bạn phần mềm mà bạn không cần. Không có nhóm QA, không waterfall, không kanban, không scrum. Rất nhiều lần triển khai nhỏ, đơn giản.

* Tôi chọn cách tiếp cận giống Kanban, được bổ sung bằng một công cụ tốt hơn Trello. Clubhouse là món yêu thích của cá nhân tôi. Ngoài ra, một xu hướng/tư duy lẽ ra đã phải chiếm lĩnh (nhưng chưa) là http://asyncmanifesto.org/ . Nói chung nó là bắt buộc nếu bất kỳ tỷ lệ nào trong nhóm phát triển của bạn làm việc từ xa.

* Với một khách hàng doanh nghiệp như ngân hàng, hoặc một môi trường kết hợp phần cứng/phần mềm, bạn có thể thấy Kanban/Agile ở các nhóm con nhỏ, nhưng dự án thực sự sẽ chạy theo Prince2. Prince2 khá linh hoạt trong việc để bạn chạy từng nhiệm vụ theo cách mình muốn, chỉ đừng mong có thể định hình lại yêu cầu ngay lập tức mà không phải biện minh việc đó ảnh hưởng thế nào đến 'business case'.

* Tôi đã bắt đầu thực hành Getting Things Done (GTD) và thấy nó tuyệt vời cho đến giờ. Tôi khuyên bạn nên đọc hai cuốn sách của David Allen. Mất một cuối tuần để đọc kỹ và thêm vài ngày để thay đổi cách làm.

* Kanban. Nếu làm đúng, nó cho phép chủ sản phẩm hoặc quản lý sắp xếp lại các ưu tiên một cách linh hoạt miễn là chúng chưa được thực hiện, nó làm lộ ra nơi các vấn đề về nguồn lực hay quy trình đang gây nghẽn cổ chai, và không có quá nhiều nghi thức. ...  Kanban chắc chắn tốt hơn nhiều so với Scrum. ... Một trong các bước trong quy trình Kanban, trước khi phần mềm lên Production, là UAT. Nếu giới hạn WIP của UAT vượt quá một ngưỡng đã định, đã đến lúc làm một buổi demo và thúc những người phải duyệt cuối cùng.

* Agile và Scrum (A/S viết hoa) đã phai thành agile và scrum (a/s viết thường). 'Quy trình Chân chính và Thiêng liêng Duy nhất' đã phai thành một tập hợp các quy trình mà tổ chức lặp lại để cải tiến. Quy trình nên được điều chỉnh cho phù hợp với nhóm/tổ chức. Nhóm/tổ chức không nên bị ép phù hợp với quy trình. Cá nhân tôi đã gặp may mắn với sự kết hợp giữa kanban, ước lượng nhiều phần và mô phỏng Monte-Carlo để dự báo ngày hoàn thành. Cho đến nay nó hoạt động tốt, vừa quản lý được thay đổi vừa dự đoán được thời gian hoàn thành.

*  Hãy xem OKR để gắn việc lập kế hoạch dài hạn với các sản phẩm bàn giao ngắn hạn: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Với các nỗ lực lớn, tôi luôn theo "định nghĩa theo waterfall, xây dựng theo agile". Nếu bạn không dốc sức ngay từ đầu vào mọi hướng mà các bên liên quan muốn khám phá ở sản phẩm cuối, và liệt kê đầy đủ, thẩm định kỹ chúng trước cả khi viết dòng mã đầu tiên, thì phần "agile" chỉ nên là thay đổi hướng đi về việc những thứ nào được coi là quan trọng nhất để giao một sản phẩm khả dụng tối thiểu, dựa trên vị trí hiện tại của bạn trong toàn bộ nỗ lực.

* Với các dự án dạng dịch vụ (như tư vấn), hãy dùng kanban, nhưng kết hợp epic và sprint, trong đó epic được thông báo cho khách hàng chỉ là các "giai đoạn" còn sprint là nội bộ của nhóm phát triển. Quản lý dự án (PM) của bạn cũng nên có khả năng làm ít nhất một phần việc thiết kế giải pháp. Những dự án tốt nhất tôi từng làm là những dự án mà PM cũng là Kiến trúc sư giải pháp (SA). Mỗi dự án có một trưởng nhóm kỹ thuật (TL). Đây là cánh tay phải, người được tin cậy của PM/SA. TL phụ trách thiết kế và triển khai tầm nhìn của SA. Họ cũng quản lý việc phân công nhiệm vụ cho nhóm phát triển, và là đầu mối leo thang của nhóm. TL phải có khả năng đứng trước khách hàng và giải thích thuật ngữ kỹ thuật theo cách khách hàng hiểu được. Tôi đã thấy mô hình trên hoạt động rất tốt trong tư vấn đối với các dự án có ngân sách khoảng 2-3 triệu đô la.

* Những câu hỏi quan trọng là: Bạn có các nhóm phân tán hay các nhóm cùng địa điểm? Mức độ trưởng thành của các thành viên nhóm, số năm kinh nghiệm trong ngành CNTT, làm việc cùng nhau? Những thách thức hiện tại về hợp tác và giao tiếp giữa các thành viên nhóm, trong nội bộ nhóm, giữa các nhóm và ban quản lý? Nếu bạn dành thời gian phân tích những câu hỏi này, bạn có cơ hội thành công cao.
