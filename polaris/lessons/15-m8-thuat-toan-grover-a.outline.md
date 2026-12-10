# Đề cương bài học: M8 - Thuật toán Grover: Khái niệm cốt lõi

- **Module:** M8 - Thuật toán Grover
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 20 phút
- **Theme:** paper
- **Icon:** `ph:bug-beetle-duotone`

## 1. Mục tiêu (Đầu ra)
- [O3] Giải thích mỗi vòng Grover là phép quay góc $2\theta$ với $\sin\theta = \sqrt{t/N}$; xác suất sau k vòng là $\sin^2((2k+1)\theta)$.
- [O3] Cài oracle pha, diffuser, vòng lặp Grover; vẽ xác suất theo k cạnh đường lý thuyết.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F49] "Trong Grover, trạng thái đều ban đầu là $|U\rangle = \sin\theta|G\rangle + \cos\theta|B\rangle$ với $\theta = \arcsin\sqrt{t/N}$ (t lời giải trong N phần tử); mỗi vòng Grover là tích của hai phép phản xạ." — Nguồn: S1 @ Sec. 7.2 [p. 66] [Khóa học]
- [F50] "Sau k vòng Grover, trạng thái là $\sin((2k+1)\theta)|G\rangle + \cos((2k+1)\theta)|B\rangle$, nên xác suất thấy lời giải là $P_k = \sin^2((2k+1)\theta)$." — Nguồn: S1 @ Sec. 7.2 [p. 67] [Khóa học]
- [F51] "Mỗi vòng Grover dùng một truy vấn và $O(\log N)$ cổng khác; cả thuật toán cần cỡ $\sqrt N$ truy vấn." — Nguồn: S1 @ Sec. 7.2 [p. 65] [Khóa học]
- [F52] "Mọi thuật toán lượng tử tính OR của N bit với sai số tối đa $1/3$ cần $\Omega(\sqrt N)$ truy vấn, nên Grover tối ưu (sai khác hằng số) về số truy vấn." — Nguồn: S1 @ Sec. 11.2 [p. 104] [Khóa học]
- [F53] "Grover là trường hợp riêng của khuếch đại biên độ (amplitude amplification), áp cho thuật toán $H^{\otimes n}$ có xác suất thành công $t/N$." — Nguồn: S1 @ Sec. 7.3 [p. 69] [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Càng nhiều vòng càng tốt."
- **Nguyên nhân hiểu sai:** Phép quay đi quá $90°$ thì xác suất giảm (N = 8, k = 3 còn khoảng 0.33).
- **Bản chất đúng:** Chọn k nhỏ nhất làm $(2k+1)\theta$ gần $90°$ nhất.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Càng nhiều vòng càng tốt." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Grover tăng tốc theo hàm mũ."
- **Nguyên nhân hiểu sai:** Chỉ tăng tốc bậc hai: $\sqrt N$ so với N.
- **Bản chất đúng:** So số truy vấn với N = $2^{40}$: khoảng $2^{39}$ so với khoảng $8.2\times10^5$.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Grover tăng tốc theo hàm mũ." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "Phản xạ quanh $|0\dots0\rangle$ là đủ làm diffuser."
- **Nguyên nhân hiểu sai:** Thiếu kẹp $H^{\otimes n}$ hai bên thì không phản xạ quanh trạng thái đều.
- **Bản chất đúng:** Diffuser là $H^{\otimes n}(2|0\rangle\langle0| - I)H^{\otimes n}$; nhận ra lỗi khi xác suất không tăng sau một vòng.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Phản xạ quanh $|0\dots0\rangle$ là đủ làm diffuser." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Làm lại ví dụ N = 4 (đánh dấu $|11\rangle$) bằng tay: oracle rồi đảo quanh trung bình; kiểm bằng Statevector.
  - *DoD:* Khớp (0, 0, 0, 1).
- **Cốt lõi (45'):** Kata 095, 171, 172, 175-178; rồi thí nghiệm 3 qubit, 1 phần tử đánh dấu, k = 0..5, mỗi k 2000 shots; vẽ P(thành công) theo k cạnh đường $\sin^2((2k+1)\theta)$.
  - *DoD:* 7 kata pass; đồ thị đạt cực đại ở k = 2 (khoảng 0.945).
- **Thử thách (30'):** Kata 173, 174, 179-188 (giải SAT bằng Grover); dự đoán rồi mô phỏng N = 8, t = 2.
  - *DoD:* Ít nhất 6 kata thử thách pass; dự đoán N = 8, t = 2 khớp mô phỏng.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Thuật toán Grover: Ví dụ rõ nhất của khuếch đại biên độ: tìm kiếm không cấu trúc với cỡ $\sqrt N$ truy vấn thay vì cỡ N.
2. Trạng thái đều $|U\rangle = \sin\theta|G\rangle + \cos\theta|B\rangle$ với $\theta = \arcsin\sqrt{t/N}$. Mỗi vòng Grover là tích của hai phép phản xạ (oracle đổi dấu phần tử đánh dấu; diffuser phản xạ quanh $|U\rangle$), tức một phép quay góc $2\theta$.
3. Sau k vòng, xác suất thấy lời giải là $P_k = \sin^2((2k+1)\theta)$. N = 4, t = 1: $\theta = 30°$, một vòng đưa $3\theta = 90°$, xác suất bằng 1. N = 8, t = 1: k = 1, 2, 3 cho khoảng 0.781, 0.945, 0.330. $P_k$ tuần hoàn: quá số vòng tối ưu thì giảm, rồi tăng lại ở các vòng sau với chi phí thêm truy vấn.
4. Quy tắc: Chọn k nhỏ nhất làm $(2k+1)\theta$ gần $90°$ nhất.
5. Checkpoint: 7 kata lõi pass; đồ thị P(k) có đường lý thuyết.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (apply) N = 16, t = 1: số vòng tối ưu và xác suất thành công?
   - *Đáp án:* $\theta = \arcsin(1/4) \approx 14.48°$; k = 3 cho $\sin^2(7\theta) \approx 0.961$.
2. (explain) Vì sao riêng oracle không làm đổi xác suất đo?
   - *Đáp án:* Nó chỉ đổi dấu một biên độ, độ lớn không đổi.
3. (predict) Dự đoán N = 8, t = 1, k = 3 và giải thích.
   - *Đáp án:* Khoảng 0.33: $7\theta \approx 145°$ đã quay quá $90°$.
4. (apply) N = $2^{40}$, t = 1: số truy vấn cổ điển trung bình và số truy vấn của Grover?
   - *Đáp án:* Khoảng $2^{39}$ (hơn 500 tỉ) so với $\tfrac\pi4 \cdot 2^{20} \approx 8.2\times10^5$.
5. (apply) N = 8, t = 2: số vòng tối ưu và xác suất?
   - *Đáp án:* $\sin\theta = 1/2$, $\theta = 30°$: k = 1 cho xác suất 1.

## 8. Code liên quan (Materials)
- **FAQ: Grover chạy đúng với 1 vòng nhưng sai với nhiều vòng** (5 phút) path: `docs/faq-loi-hay-gap.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Quantum Country, How the quantum search algorithm works** (50 phút)  url: https://quantum.country/search
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **de Wolf, Lecture Notes, Sec. 7.1-7.3** (30 phút)  url: https://arxiv.org/abs/1907.09415
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, bài Grover's algorithm (IBM Quantum Learning)** (45 phút)  url: https://quantum.cloud.ibm.com/learning/courses/fundamentals-of-quantum-algorithms
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Phòng lab tương tác: Grover Simulator** (10 phút) path: `slides/practice.html` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).

## 9. Dàn ý Slide đề xuất (Slide Plan Skeleton)
1. `title`: Tiêu đề bài học và cam kết đầu ra rõ ràng
2. `statement` / `split` / `definition` / `formula`: Trực giác nền tảng và lý thuyết cốt lõi kèm citation `source`
3. `palace` / `anchors` / `analogy` / `mnemonic`: Neo trí nhớ (Memory anchors)
4. `notebook`: Trang vở ghi chép (Notebook 4-8 dòng chép tay)
5. `code` (file + lines) theo sau bởi `trace` (Mira): Đọc code thật, xem code chạy từng dòng và dự đoán tại mỗi điểm dừng; chỉ dùng `predict` cho đầu ra không thể trace được. Code ngoài Python: `predict` trích chính hàm quyết định kết quả, rồi một slide `code` dò đường đi của từng đầu vào (mỗi bước một đầu vào)
6. `exercise` (dễ -> khó) / `quiz` (phương án nhiễu từ hiểu lầm) / `cloze`
7. `palace` với mode "recall": Đi bộ hồi tưởng (Recall walk)
8. `summary`: Tổng kết kiến thức và bài tập tiếp theo
