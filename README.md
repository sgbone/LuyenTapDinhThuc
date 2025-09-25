# 📐 Luyện tập Tính chất Định thức

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Một trang web giáo dục được thiết kế để giúp sinh viên, đặc biệt là những người đang theo học môn Đại số tuyến tính, có thể nắm vững và ghi nhớ các tính chất quan trọng của định thức thông qua việc luyện tập không giới hạn.

> [!NOTE]
> Trang web sử dụng bộ sinh câu hỏi ngẫu nhiên, mang đến **100 câu hỏi mới** mỗi lần tải trang, đảm bảo trải nghiệm luyện tập đa dạng và không nhàm chán.

---

## ✨ Tính năng nổi bật

*   **📚 Tổng hợp Lý thuyết:** Liệt kê đầy đủ 15 tính chất cốt lõi của định thức, giúp người dùng dễ dàng ôn tập và tra cứu.
*   **♾️ Luyện tập Vô hạn:** Tự động tạo ra 100 câu hỏi trắc nghiệm ngẫu nhiên dựa trên các tính chất lý thuyết.
*   **💡 Hệ thống Gợi ý & Lời giải:** Mỗi câu hỏi đều đi kèm gợi ý và lời giải chi tiết sau khi nộp bài, giúp người học hiểu sâu vấn đề.
*   **🤖 Tích hợp "Học với AI":** Cho phép người dùng sao chép đề bài dưới dạng LaTeX và mở thẳng qua Google AI Studio chỉ với một cú nhấp chuột để có được lời giải thích sâu hơn.
*   **🎨 Giao diện Hiện đại:** UI/UX được thiết kế gọn gàng, trực quan và thân thiện với người dùng trên cả máy tính và thiết bị di động.
*   **🚀 Không cần cài đặt:** Toàn bộ trang web chạy trực tiếp trên trình duyệt mà không cần bất kỳ môi trường hay máy chủ nào.

---

## 📚 15 Tính chất của Định thức được ôn tập

Dưới đây là danh sách các tính chất được trình bày trong phần lý thuyết và là nền tảng cho các bài tập:

1.  Nếu đổi chỗ hai dòng (hoặc hai cột) cho nhau, định thức sẽ **đổi dấu**.
2.  Nếu một ma trận có một dòng (hoặc cột) **toàn số 0**, định thức của nó bằng 0.
3.  Nếu một ma trận có **hai dòng (hoặc hai cột) giống hệt nhau**, định thức của nó bằng 0.
4.  Nếu nhân các phần tử của một dòng (hoặc cột) với một số $k$, định thức sẽ được **nhân với $k$**.
5.  Từ tính chất 4 suy ra: $\det(kA) = k^n \cdot \det(A)$ với A là ma trận vuông cấp $n$.
6.  Định thức **không thay đổi** khi cộng vào một dòng (cột) một tổ hợp tuyến tính của các dòng (cột) khác.
7.  Định thức của ma trận tích bằng tích các định thức: $\det(AB) = \det(A) \cdot \det(B)$.
8.  Định thức của ma trận chuyển vị bằng định thức của ma trận ban đầu: $\det(A^T) = \det(A)$.
9.  Định thức của **ma trận tam giác** (trên hoặc dưới) bằng tích các phần tử trên đường chéo chính.
10. Một ma trận A khả nghịch (có ma trận nghịch đảo) khi và chỉ khi $\det(A) \neq 0$.
11. Nếu A khả nghịch, thì $\det(A^{-1}) = \frac{1}{\det(A)}$.
12. Nếu một dòng (cột) là **tổ hợp tuyến tính** của các dòng (cột) khác, định thức bằng 0.
13. $\det(A^k) = (\det(A))^k$ với $k$ là số nguyên dương.
14. Nếu A và B là hai ma trận **đồng dạng** thì $\det(A) = \det(B)$.
15. Định thức của **ma trận đơn vị** (I) luôn bằng 1: $\det(I)=1$.

---

## 🚀 Cách sử dụng

1.  **Tải về mã nguồn:** Clone repository này hoặc tải về dưới dạng file ZIP.
2.  **Chuẩn bị thư mục:** Giải nén (nếu cần) và đảm bảo bạn có cấu trúc thư mục như bên dưới.
3.  **Thêm logo (Quan trọng):** Thêm một file ảnh `logo.png` của bạn vào thư mục gốc. Đây là icon sẽ hiển thị trên tab của trình duyệt.
4.  **Chạy ứng dụng:** Mở file `index.html` bằng bất kỳ trình duyệt web hiện đại nào (Chrome, Firefox, Edge...).

---

## 📁 Cấu trúc Thư mục

```
LuyenTapDinhThuc/
├── logo.png         # Icon của trang web
├── index.html       # File cấu trúc giao diện
├── style.css        # File định dạng, làm đẹp
└── script.js        # File xử lý logic và sinh câu hỏi
```

---

## 🤝 Đóng góp

Mọi ý kiến đóng góp để cải thiện công cụ này đều được chào đón. Vui lòng tạo một "Issue" hoặc "Pull Request" nếu bạn có bất kỳ ý tưởng nào!

## 📄 Bản quyền

Dự án này được cấp phép theo Giấy phép MIT.