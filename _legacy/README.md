# Tài liệu cũ của Quantum Computing (chỉ để tham khảo)

Ngày 2026-12-11, lộ trình và bộ slide của môn được làm lại từ đầu. Các file trong thư mục này là phiên bản trước, giữ lại để tra cứu và so sánh. Không học theo chúng nữa.

## Vì sao làm lại

- Lộ trình v3 được dựng bằng Polaris và phải qua cổng chất lượng. Mỗi ý trong module trỏ tới một dữ kiện (fact) có nguồn và vị trí cụ thể (trang, mục, dòng). Số liệu phải có nguồn đối chiếu. Module nào cũng có đủ hiểu lầm, bài tập 3 tầng kèm DoD và câu tự kiểm tra.
- Bộ slide cũ (phase0-phase4_5) có một số lỗi nội dung và lỗi trình bày, liệt kê bên dưới. Bộ slide mới được dựng bằng Aurora: mỗi bài 15-25 phút, có quiz, trang vở và tiến độ học.
- Lịch 18 tuần và lịch 25 tuần cũ không còn khớp thực tế. Môn đang tạm dừng có chủ đích từ 2026-11-29 và chưa xếp lịch. Khi mở lại sẽ xếp vào khung giờ thật.

## File cũ và bản thay thế

| File cũ (trong `_legacy/`) | Dùng thay bằng |
|---|---|
| `ROADMAP_v2_2026-10-10.md` (lộ trình v2, trước ở `Roadmaps/ROADMAP.md`) | [Roadmaps/ROADMAP.md](../Roadmaps/ROADMAP.md) (v3) |
| `lo-trinh-quantum-zero-to-hero_v1.md` (lộ trình v1, 6-8 giờ/tuần, có Rust) | [Roadmaps/ROADMAP.md](../Roadmaps/ROADMAP.md) (v3) |
| `docs/ke-hoach-18-tuan.md` | Mục 3 của lộ trình v3 (lịch sẽ xếp khi mở lại môn) |
| `docs/huong-dan-slide.md` | Trang khóa học [05_Slides/quantum-computing-zero-to-hero/index.html](../05_Slides/quantum-computing-zero-to-hero/index.html) |
| `slides/index.html`, `slides/phase0.html` ... `slides/phase4_5.html` | Bài M1a-M3b trong `05_Slides/quantum-computing-zero-to-hero/`; M4-M11 hiện mới có đề cương trong `polaris/lessons/` |
| `slides/assets/deck.js`, `slides/assets/entangle_lab.js` | Chỉ deck cũ dùng |

Phòng lab tương tác [slides/practice.html](../slides/practice.html) vẫn được dùng tiếp và đã sửa lỗi. Deck cũ trong `_legacy/slides/` dùng chung `qlab.js`, `practice_lab.js` và `theme.css` với phòng lab ở `../../slides/assets/`.

## Lỗi đã biết trong bộ slide cũ

Danh sách này lấy từ đợt rà soát ngày 2026-12-11. Khi đọc slide cũ, hãy coi các điểm sau là sai hoặc chưa đủ. Nội dung mới đã tránh chúng.

### phase0.html

- Đã sửa: một thẻ `</div>` thừa ở slide "Không truyền tin nhanh hơn ánh sáng" làm 5 slide cuối (từ "Cảnh báo API cũ" tới "Checklist Phase 0") nằm ngoài khung trình chiếu.
- Còn vài công thức LaTeX hiện nguyên dạng thô vì trang không nạp bộ hiển thị công thức (khoảng dòng 946 và 959).
- Superdense coding được mô tả sai về tài nguyên. Đúng là: dùng 1 cặp vướng víu chia sẻ trước và gửi 1 qubit để truyền 2 bit cổ điển.
- Một số chỗ đọc thứ tự bit ngược với quy ước Qiskit. Trong Qiskit, qubit 0 là ký tự **phải nhất** của chuỗi kết quả.
- Có câu nói một qubit trong cặp Bell "đang chồng chập". Riêng một qubit của cặp Bell không có trạng thái thuần; điều đúng là cả cặp vướng víu.
- Hướng dẫn cài môi trường viết cho macOS. Máy học là Windows: xem mục "Cài môi trường" trong [README.md](../README.md).
- `entangle_lab.js`: lời dẫn teleportation ghi cứng kết quả đo "10" thay vì lấy kết quả thật. Câu quiz về không truyền tin giải thích chưa đủ: phải nói rõ thống kê phía Bob không đổi khi chưa có tin nhắn cổ điển.

### phase1.html, phase2.html

- Số test sai: qsim Mốc 1 có 9 test, Mốc 4 có 5 test.
- Viết sai dạng $R_z$ sẽ bị test Mốc 1 bắt ngay (test kiểm `rz(pi) = -1j*Z`), không phải ở mốc sau.
- Mô tả thuật toán Simon dựa vào phase kickback là không đúng. Simon dùng oracle XOR vào thanh ghi đích rồi bỏ thanh ghi đó; đầu ra là các chuỗi $y$ với $y\cdot s = 0$.
- Deutsch-Jozsa: thuật toán cổ điển tất định cần $2^{n-1}+1$ truy vấn ở trường hợp xấu nhất (slide lệch một). Slide cũng bỏ qua việc thuật toán ngẫu nhiên chỉ cần vài truy vấn.
- Phần Grover chạy quá số vòng tối ưu mô tả chưa đúng. Xác suất $\sin^2((2k+1)\theta)$ giảm khi quá số vòng tối ưu rồi tăng lại theo chu kỳ.
- Số oracle trong bài thực hành là 6.

### phase3.html, phase4_5.html

- "Tối thiểu 9 qubit" để sửa mọi lỗi trên một qubit là sai. Mã Shor dùng 9 qubit, còn mã nhỏ nhất làm được việc này dùng 5 qubit.
- Mã lặp được gọi là "3 bản sao". Định lý không sao chép cấm điều đó: mã hóa cho ra trạng thái vướng víu $\alpha|000\rangle + \beta|111\rangle$.
- Nhầm ngưỡng (threshold) của định lý ngưỡng với điểm hòa vốn (break-even) của một mã cụ thể.
- Bảng RAM trộn GiB và GB. Vector trạng thái 30 qubit (complex128) cần $2^{30}\times16$ byte = 16 GiB, khoảng 17 GB.
- "90+ mục" thuật ngữ: thực tế khoảng 60+ mục.
- "350/350 trên máy bạn" không đúng. Lúc tạm dừng, tiến độ kata là 0/350.

### practice.html (đã sửa ở bản đang dùng)

Các lỗi của phòng lab (code Qiskit sinh ra thiếu import, đo giữa mạch, histogram sau phép đo giữa chừng, badge Grover, chấm điểm thử thách 8, 9, 10, CHSH ghi cứng, nhãn tab theo Phase, câu chữ thử thách 12) đã sửa ngay trong `slides/`. Kiểm bằng:

```powershell
node scripts/verify_practice_lab.js
```
