# Kỹ thuật phần mềm tại Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Chúng tôi liệt kê và mô tả các thực hành kỹ thuật phần mềm chính của Google.

Kho mã nguồn:

* Phần lớn mã của Google được lưu trong một kho mã nguồn thống nhất duy nhất, và mọi kỹ sư đều có thể truy cập.

* Hầu như mọi hoạt động phát triển diễn ra ở “đầu” (head) của kho, không phải trên các nhánh.

* Các hệ thống tự động chạy kiểm thử thường xuyên.

* Các cây mã có người sở hữu, và mọi thay đổi đối với mã trong cây phải được một người sở hữu phê duyệt.

Hệ thống xây dựng:

* Từng bước xây dựng phải “kín” (hermetic): chúng chỉ phụ thuộc vào các đầu vào đã khai báo.

* Từng bước xây dựng có tính xác định, do đó kết quả có thể được lưu đệm “trên đám mây”, và việc xây dựng lại diễn ra nhanh.

* Mỗi cây con có thể có các kiểm tra trước khi gửi (presubmit).

Đánh giá mã:

* Google đã xây dựng các công cụ đánh giá mã trên web xuất sắc.​

* Mọi thay đổi đối với kho mã nguồn chính PHẢI được ít nhất một kỹ sư khác đánh giá.

* Các thảo luận đánh giá mã của từng dự án được tự động sao chép vào danh sách thư của dự án.

* Có một khu vực “thử nghiệm” của kho nơi các yêu cầu đánh giá mã thông thường không được áp dụng.

* Các kỹ sư được khuyến khích giữ mỗi thay đổi ở quy mô nhỏ.

* Các thách thức lớn hơn nên được chia thành các thay đổi nhỏ hơn để có thể dễ dàng đánh giá trong một lần.

Kiểm thử:

* Kiểm thử đơn vị được khuyến khích mạnh mẽ và thực hành rộng rãi.

* Kiểm thử tích hợp và kiểm thử hồi quy cũng được thực hành rộng rãi.

* Các kiểm tra trước khi gửi có thể được áp dụng tự động như một phần của quy trình đánh giá mã và commit.

* Kiểm thử tải trước khi triển khai cũng là điều bắt buộc theo thông lệ tại Google.

* Google có các công cụ tự động để đo độ bao phủ kiểm thử.

Theo dõi lỗi:

* Chúng tôi theo dõi lỗi, yêu cầu tính năng, vấn đề của khách hàng, và các quy trình (chẳng hạn các đợt phát hành hoặc nỗ lực dọn dẹp).
