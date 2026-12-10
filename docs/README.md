# Tài liệu tra cứu

Bốn trang. Không trang nào cần đọc từ đầu đến cuối — chúng là **tài liệu tra cứu**,
mở ra khi bí rồi đóng lại.

| Trang | Mở khi nào |
|---|---|
| [`thuat-ngu.md`](thuat-ngu.md) | Gặp một từ tiếng Anh không chắc nghĩa. 60+ mục, xếp theo thứ tự bạn gặp trong lộ trình. |
| [`bang-tra-cong.md`](bang-tra-cong.md) | Cần ma trận của một cổng, một đẳng thức, hoặc khuôn mẫu API Qiskit 2.x. **In ra dán cạnh màn hình.** |
| [`ky-hieu-toan.md`](ky-hieu-toan.md) | Không đọc được một công thức: bra-ket, `⊗`, `†`, endianness, cách đọc sơ đồ mạch. |
| [`faq-loi-hay-gap.md`](faq-loi-hay-gap.md) | Code không chạy, hoặc chạy mà ra kết quả lạ. Sắp theo **triệu chứng**, không theo nguyên nhân. |

Kế hoạch 18 tuần và hướng dẫn viết slide cũ đã chuyển vào [`../_legacy/docs/`](../_legacy/docs/). Lộ trình hiện hành: [`../Roadmaps/ROADMAP.md`](../Roadmaps/ROADMAP.md).

## Ba câu trả lời nhanh nhất

**"Kết quả ra `'01'` mà tôi kỳ vọng `'10'`."**
Endianness — Qiskit là little-endian, qubit 0 nằm ở **bit phải nhất**.
→ [`faq-loi-hay-gap.md` mục C](faq-loi-hay-gap.md)

**"`from qiskit import execute` báo lỗi."**
API đó đã bị xoá từ Qiskit 1.0. Tutorial bạn đang đọc đã cũ.
→ [`bang-tra-cong.md` mục 6](bang-tra-cong.md)

**"Simulator của tôi khớp Qiskit ở 1 qubit nhưng lệch ở nhiều qubit."**
Ba nghi phạm: thứ tự tensor, ghi đè trong vòng lặp ghép cặp, dạng của `Rz`.
→ [`faq-loi-hay-gap.md` mục C](faq-loi-hay-gap.md)
