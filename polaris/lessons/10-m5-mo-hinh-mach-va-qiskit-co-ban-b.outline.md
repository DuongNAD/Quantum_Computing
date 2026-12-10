# Đề cương bài học: M5 - Mô hình mạch và Qiskit cơ bản: Thực hành và Mổ xẻ

- **Module:** M5 - Mô hình mạch và Qiskit cơ bản
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 25 phút
- **Theme:** daylight
- **Icon:** `ph:tree-structure-duotone`

## 1. Mục tiêu (Đầu ra)
- [O1] Viết ma trận tổng của mạch 2 qubit nhỏ và kiểm $CZ = (I\otimes H)\,CX\,(I\otimes H)$ bằng tay và bằng `Operator.equiv`.
- [O2] qsim đạt 39/39, gồm 13 test so với Qiskit trên mạch ngẫu nhiên.
- [O3] Tính XOR, AND bằng CNOT và Toffoli; giải thích vì sao phải gỡ qubit phụ.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F18] "Qiskit định nghĩa $RZ(\phi) = \exp(-i\tfrac{\phi}{2}Z) = \operatorname{diag}(e^{-i\phi/2}, e^{i\phi/2})$, chỉ khác cổng U1 (cổng pha) một thừa số pha: $U1(\phi) = e^{i\phi/2}RZ(\phi)$." — Nguồn: S10 @ lines 53-65 [Khóa học]
- [F26] "Qiskit dùng quy ước little-endian: khi đọc dãy bit như một số, bit $0$ là bit ít ý nghĩa nhất, và trong chuỗi kết quả bit $0$ đứng phải nhất, bit $n-1$ đứng trái nhất." — Nguồn: S3 @ Sec. Bit ordering, lines 71, 153-193 [Khóa học]
- [F30] "Trong sơ đồ mạch lượng tử, thông tin đi từ trái sang phải: cổng bên trái thực hiện trước, và cả mạch là hợp của các phép theo đúng thứ tự đó." — Nguồn: S2 @ Lesson 3, Sec. 3.1 [p. 70] [Khóa học]
- [F31] "Tập gồm CNOT, Hadamard và cổng pha $T = R_{\pi/4}$ là phổ dụng theo nghĩa xấp xỉ: mọi unitary xấp xỉ được tùy ý tốt, và xấp xỉ một cổng một hoặc hai qubit tới sai số $\varepsilon$ chỉ tốn $\mathrm{polylog}(1/\varepsilon)$ cổng." — Nguồn: S1 @ Sec. 2.2 [p. 28] [Khóa học]
- [F32] "Cổng Toffoli (CCNOT) đủ cho tính toán cổ điển khả nghịch: với dây phụ có giá trị cố định, nó cài được AND (dây đích bắt đầu ở $0$) và NOT, nên cài được mọi mạch Boolean." — Nguồn: S1 @ Sec. 1.4 [p. 21-22], lines on Toffoli [Khóa học]
- [F33] "Một hàm cổ điển f tính được hiệu quả thì cài được thành unitary $|z\rangle|0\rangle\mapsto|z\rangle|f(z)\rangle$, và áp lên chồng chập mọi đầu vào (tạo bằng n cổng Hadamard) cho chồng chập mọi cặp $|z\rangle|f(z)\rangle$." — Nguồn: S1 @ Sec. 2.1 [p. 28] [Khóa học]
- [F34] "Mốc cuối (`Mốc 5`) của qsim so trạng thái của qsim với `Statevector` của Qiskit trên mạch ngẫu nhiên (`test_khop_qiskit_mach_ngau_nhien`, nhiều seed) và một mạch lớn (`test_khop_qiskit_mach_lon`)." — Nguồn: S6 @ lines 205-261 [Khóa học]
- [F35] "So sánh hai `Operator` bằng `==` kiểm từng phần tử ma trận, nên hai unitary chỉ khác nhau một pha toàn cục bị coi là khác; cần một phép so bỏ qua pha toàn cục." — Nguồn: S19 @ Sec. Comparison of operators, line 624 [Khóa học]
- [F36] "Định lý không sao chép: không thể tạo bản sao hoàn hảo của một trạng thái lượng tử chưa biết; CNOT sao chép được trạng thái cơ sở chuẩn nhưng không sao chép được $|+\rangle$." — Nguồn: S2 @ Lesson 3, Sec. 3.3 [p. 90-91] [Khóa học]
- [F71] "README của qsim có bảng đọc độ lệch khi so với Qiskit: lệch cỡ sai số máy là đúng, lệch lớn thường do sai endian, lệch dấu hoặc pha thường do cổng quay." — Nguồn: S5 @ Sec. bảng độ lệch [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Nhân ma trận theo thứ tự đọc mạch."
- **Nguyên nhân hiểu sai:** Các cổng thường không giao hoán.
- **Bản chất đúng:** Cổng áp trước đứng bên phải; thử tay trên một trạng thái cơ sở.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Nhân ma trận theo thứ tự đọc mạch." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Gọi Statevector trên mạch có `measure`, hoặc nghĩ `qc.draw()` cùng thứ tự với chuỗi kết quả."
- **Nguyên nhân hiểu sai:** Statevector không nhận phép đo; hình vẽ để $q_0$ trên cùng còn chuỗi để $q_0$ ở phải nhất.
- **Bản chất đúng:** Bỏ phép đo khi lấy Statevector; đọc docs/ky-hieu-toan.md mục 6.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Gọi Statevector trên mạch có `measure`, hoặc nghĩ `qc.draw()` cùng thứ tự với chuỗi kết quả." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "Hai vector chỉ khác pha toàn cục bị coi là khác nhau."
- **Nguyên nhân hiểu sai:** So từng phần tử không bỏ qua pha toàn cục.
- **Bản chất đúng:** So $|\langle\varphi|\psi\rangle|$ hoặc dùng `Operator.equiv`.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Hai vector chỉ khác pha toàn cục bị coi là khác nhau." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Dự đoán rồi kiểm bằng `Operator.equiv`: $CZ = H_t\,CX\,H_t$; CX(0,1) kẹp giữa H trên cả hai qubit bằng CX(1,0).
  - *DoD:* Cả hai True, có phép tính tay cho đẳng thức đầu.
- **Cốt lõi (45'):** `python -m pytest qsim/test_qsim.py -q` (cần Qiskit) cho tới khi xanh hết; rồi kata 240, 252, 255, 256, 257.
  - *DoD:* 39 passed và 5 kata pass.
- **Thử thách (30'):** Kata 241-251, 253-254 (phân biệt các unitary), 258-261 (bộ cộng nhiều bit).
  - *DoD:* Ít nhất 6 kata thử thách pass.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Mô hình mạch và Qiskit cơ bản: Thuật toán được viết bằng mạch. Cần đọc mạch, biến đổi mạch tương đương, và kiểm chứng độc lập: qsim đối chiếu với Qiskit.
2. Mạch đọc từ trái sang phải; cổng bên trái thực hiện trước, nên ma trận tổng nhân theo thứ tự ngược lại.
3. Tập {H, T, CNOT} là phổ dụng theo nghĩa xấp xỉ: mọi unitary xấp xỉ được tùy ý tốt, với chi phí chỉ tăng theo $\mathrm{polylog}(1/\varepsilon)$.
4. Quy tắc: Cổng áp trước đứng bên phải; thử tay trên một trạng thái cơ sở.
5. Checkpoint: qsim 39/39; kata 240, 252, 255-257 pass.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (apply) Mạch "H trên $q_0$, CX(0,1), H trên $q_0$": viết ma trận tổng theo đúng thứ tự.
   - *Đáp án:* $H_0\,CX_{0\to1}\,H_0$ (cổng áp trước đứng bên phải; ở đây hai đầu đều là $H_0$).
2. (predict) Dự đoán chuỗi kết quả của `x(0)`, `swap(0, 1)`, `measure_all()` trên 2 qubit.
   - *Đáp án:* '10'.
3. (explain) Vì sao oracle phải gỡ qubit phụ?
   - *Đáp án:* Qubit phụ còn giữ thông tin về x thì các nhánh x phân biệt được, giống như đã bị đo, nên không giao thoa.
4. (explain) Đã qua Mốc 1-4, Mốc 5 còn bắt được lỗi gì?
   - *Đáp án:* Lỗi chỉ lộ khi trộn nhiều cổng trên nhiều qubit: sai endian, sai dạng $R_z$, nhầm control và target; và nó so với một bản cài độc lập.
5. (apply) Vector trạng thái 30 qubit (complex128) tốn bao nhiêu bộ nhớ?
   - *Đáp án:* $2^{30} \times 16$ byte = 16 GiB, khoảng 17 GB.

## 8. Code liên quan (Materials)
- **Ký hiệu toán mục 8, FAQ lỗi hay gặp mục B và C** (20 phút) path: `docs/faq-loi-hay-gap.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, Lesson 3 Quantum circuits, Sec. 3.1-3.2** (50 phút)  url: https://arxiv.org/abs/2507.11536
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **de Wolf, Lecture Notes, Sec. 2.1-2.2** (25 phút)  url: https://arxiv.org/abs/1907.09415
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Qiskit, Operator class: so sánh toán tử** (10 phút)  url: https://quantum.cloud.ibm.com/docs/en/guides/operator-class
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
