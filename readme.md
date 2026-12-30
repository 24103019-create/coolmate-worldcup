# Coolmate FIFA World Cup 2026 – Website concept

Website landing page thương mại điện tử dạng tĩnh, thiết kế responsive theo cảm hứng từ adidas.com.vn và nội dung bộ sưu tập FIFA World Cup 2026 của Coolmate.

## Chạy bằng VS Code
1. Giải nén thư mục `coolmate-worldcup`.
2. Mở thư mục bằng VS Code (`File > Open Folder`).
3. Cài extension **Live Server** (nếu chưa có).
4. Nhấn chuột phải `index.html` → **Open with Live Server**.

Có thể mở trực tiếp `index.html` trên trình duyệt, nhưng Live Server tiện hơn khi chỉnh sửa.

## Thành phần
- `index.html`: cấu trúc trang và nội dung.
- `style.css`: giao diện, hiệu ứng và responsive desktop/mobile.
- `script.js`: lọc sản phẩm, sắp xếp, tìm kiếm, giỏ hàng demo, form đăng ký.

## Lưu ý
- Ảnh đang dùng URL ảnh minh họa từ Unsplash nên cần Internet để tải ảnh.
- Tên sản phẩm và giá là dữ liệu mẫu phục vụ thiết kế, không phải giá bán chính thức.
- Giỏ hàng và form newsletter chỉ chạy ở phía trình duyệt; chưa có backend, cơ sở dữ liệu hoặc thanh toán.
- Đây là website concept độc lập, không phải website chính thức của Coolmate/adidas và không sử dụng logo FIFA chính thức.


## Logo Coolmate và khu vực ưu đãi
- Logo Coolmate được lưu tại `assets/coolmate-logo.webp` và sử dụng ở header, hero, footer.
- Banner ưu đãi nằm ngay đầu trang. Nút **MUA NGAY** mở danh sách sản phẩm ưu đãi ngay bên dưới banner.
- Giá giảm và phần trăm giảm là dữ liệu minh họa cho giao diện demo.


## Ảnh sản phẩm và mini game Tết
- Ba ảnh áo polo World Cup do người dùng cung cấp nằm trong `assets/` và được dùng cho sản phẩm tuyển Anh, Pháp, Tây Ban Nha ở khu vực ưu đãi và bộ sưu tập.
- Ảnh nhóm chiến dịch `campaign-world-cup-team.webp` được dùng cho banner chiến dịch phía dưới.
- Mini game **Hái lộc đầu xuân**: người xem chọn một trong ba bao lì xì để nhận ngẫu nhiên mã ưu đãi mô phỏng; có nút sao chép mã.
- Mini game chạy phía trình duyệt, chưa kết nối hệ thống coupon hoặc quản lý lượt chơi phía máy chủ.
