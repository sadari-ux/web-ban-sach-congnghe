## TechBook Hub – Website bán sách công nghệ (demo tĩnh)

### 1. Giới thiệu

- **TechBook Hub** là một website tĩnh (HTML/CSS/JS thuần) mô phỏng cửa hàng bán sách công nghệ.
- **Chủ đề giao diện**: nền tối pha hiệu ứng **neon cyan / tím** hiện đại, tập trung vào trải nghiệm đọc rõ ràng và cảm giác công nghệ.
- Dữ liệu, tài khoản, giỏ hàng, đánh giá... **được lưu tạm** trong `localStorage` của trình duyệt, chỉ phục vụ mục đích demo UI/UX.

### 2. Chức năng chính

- **Trang chủ**
  - Danh sách sách công nghệ với thẻ tag, danh mục, giá, đánh giá.
  - Khu vực hero hiển thị tổng số tựa sách.
- **Tài khoản**
  - Đăng nhập, đăng ký hiển thị dưới dạng **modal** (popup) trên cùng một trang.
  - **Quên mật khẩu**: mô phỏng gửi email đặt lại (hiển thị `alert`).
- **Tìm kiếm & lọc**
  - Tìm kiếm theo **tên sách, tác giả, tag**.
  - Lọc theo **danh mục**, **khoảng giá**, **trạng thái còn/hết hàng**.
  - Sắp xếp theo **giá tăng/giảm**, **đánh giá cao nhất**, **sách mới phát hành**.
- **Thương mại điện tử cơ bản**
  - Thêm vào **giỏ hàng**, tăng/giảm số lượng, xóa sản phẩm.
  - Hiển thị **tạm tính, giảm giá, tổng cộng**.
  - **Mã giảm giá** (demo) với nhiều kiểu:
    - `TECH10`: giảm 10% toàn bộ giỏ.
    - `AI20`: giảm 20% cho sách thuộc danh mục *Trí tuệ nhân tạo*.
    - `FREESHIP`: giảm cố định 30.000₫ (giả lập freeship).
  - Nút **Thanh toán (demo)** hiển thị tổng tiền bằng `alert`.
- **Tương tác cộng đồng**
  - Mỗi cuốn sách có phần **chi tiết** với:
    - Đánh giá sao (1–5).
    - Gửi **ý kiến / bình luận**.
  - Danh sách đánh giá được lưu trong `localStorage`.
  - Panel **Cộng đồng** bên phải hiển thị các đánh giá mới nhất.
- **Sách liên quan**
  - Mỗi sách có danh sách **sách liên quan** (related), hiển thị dưới dạng pill, click để chuyển nhanh sang chi tiết sách khác.
- **Wishlist cho sách hết hàng**
  - Các sách **hết hàng** có nút `Thêm Wishlist`.
  - Wishlist hiển thị ở sidebar trái, dành riêng cho việc theo dõi **sách đang hết hàng**.

### 3. Cấu trúc file

- **`index.html`**: khung HTML chính, layout 3 cột (bộ lọc, nội dung, giỏ hàng + cộng đồng), kèm các modal đăng nhập/đăng ký/quên mật khẩu.
- **`styles.css`**: toàn bộ thiết kế giao diện:
  - Nền tối, hiệu ứng **neon**, shadow mềm, panel glassmorphism.
  - Lưới sách, thẻ tag, badge trạng thái, giỏ hàng, wishlist, modal.
- **`script.js`**:
  - Dữ liệu sách mẫu, danh mục, mã giảm giá.
  - Quản lý **state**, đọc/ghi `localStorage`.
  - Tìm kiếm, lọc, sắp xếp.
  - Giỏ hàng, tính tiền, áp mã giảm giá.
  - Wishlist, đánh giá, bình luận, sách liên quan.
- **`package.json`**: chỉ để tiện chạy server tĩnh trong môi trường Node (không có build step).

### 4. Cách chạy dự án

- **Cách 1 – Mở trực tiếp**
  - Mở file `index.html` trong trình duyệt (Chrome/Edge/Firefox).

- **Cách 2 – Dùng Node + serve (đã khai báo trong `package.json`)**
  1. Cài Node.js (nếu chưa có).
  2. Mở terminal tại thư mục dự án và chạy:
     ```bash
     npx serve .
     ```
  3. Mở đường dẫn được in ra (thường là `http://localhost:3000`).

### 5. Lưu ý & Mở rộng

- Đây là **demo frontend tĩnh**, không có backend thật:
  - Không có gửi email thực, không có thanh toán thật, không có bảo mật.
  - Không có quản lý tồn kho thật hay lưu dữ liệu server-side.
- Bạn có thể:
  - Thay dữ liệu sách trong `script.js` cho phù hợp thực tế.
  - Kết nối API/back-end thật (Node/Java/Spring/PHP, v.v.) cho phần đăng nhập, giỏ hàng, thanh toán.
  - Tách thành SPA/MPA dùng React/Vue/Angular nếu muốn mở rộng.





