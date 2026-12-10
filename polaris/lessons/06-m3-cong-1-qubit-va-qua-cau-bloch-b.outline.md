# Đề cương bài học: M3 - Cổng 1 qubit và quả cầu Bloch: Thực hành và Mổ xẻ

- **Module:** M3 - Cổng 1 qubit và quả cầu Bloch
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 25 phút
- **Theme:** forest
- **Icon:** `ph:plugs-connected-duotone`

## 1. Mục tiêu (Đầu ra)
- [O1] Viết ma trận X, Y, Z, H, S, T, $R_x$, $R_y$, $R_z$, áp tay lên $|0\rangle$, $|1\rangle$, $|\pm\rangle$ và đổi trạng thái sang tọa độ Bloch.
- [O1] Chứng minh $HZH = X$; kiểm tra $S^2 = Z$, $T^2 = S$, $R_x(\pi) = -iX$.
- [O2] Cài qsim Mốc 1-2 (ma trận cổng, `apply_1q` bằng ghép cặp biên độ) với 15 test xanh.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F2] "Ma trận vuông U là unitary khi $U^\dagger U = I = UU^\dagger$, trong đó $U^\dagger$ là chuyển vị liên hợp (chuyển vị rồi lấy liên hợp phức từng phần tử)." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 22-23] [Khóa học]
- [F7] "Trong qsim, trạng thái của n qubit là mảng `2**n` số phức, `state[i]` là biên độ của trạng thái cơ sở $|i\rangle$; khởi tạo là toàn $0$ trừ phần tử đầu là $1$ (`TODO 1.5`)." — Nguồn: S7 @ lines 62-73 [Khóa học]
- [F11] "Hai trạng thái chỉ khác nhau một pha toàn cục (nhân cả vector với một số trên vòng tròn đơn vị) là không phân biệt được bằng bất kỳ phép toán nào; còn đổi dấu chỉ một phần tử là pha tương đối và phân biệt được." — Nguồn: S2 @ Lesson 3, Sec. 3.3 [p. 88-89] [Khóa học]
- [F13] "Các cổng một qubit cơ bản: các ma trận Pauli I, X, Y, Z; Hadamard $H = \tfrac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; cổng pha $P_\theta = \operatorname{diag}(1, e^{i\theta})$ với $S = P_{\pi/2}$ và $T = P_{\pi/4}$." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 23-24] [Khóa học]
- [F14] "Cổng pha $R_\phi = \operatorname{diag}(1, e^{i\phi})$; Z là trường hợp riêng $R_\pi$ vì $e^{i\pi} = -1$, và $R_{\pi/4}$ thường được gọi là cổng T." — Nguồn: S1 @ Sec. 1.4 [p. 21] [Khóa học]
- [F15] "Một phép lật bit kẹp giữa hai Hadamard bằng một phép lật pha: $HXH = Z$." — Nguồn: S1 @ Chapter 1, Exercise 3 [p. 23] [Khóa học]
- [F16] "Mọi trạng thái thuần của một qubit, bỏ pha toàn cục, viết được thành $\cos(\theta/2)|0\rangle + e^{i\varphi}\sin(\theta/2)|1\rangle$ với $0\le\theta\le\pi$, $0\le\varphi<2\pi$: một điểm trên quả cầu Bloch." — Nguồn: S12 @ Sec. Definition, line 23 [Mở rộng]
- [F17] "Các cổng quay $R_x(\theta) = e^{-i\theta X/2} = \cos(\theta/2)I - i\sin(\theta/2)X$, tương tự cho $R_y$, $R_z$, quay quả cầu Bloch một góc $\theta$ quanh trục tương ứng." — Nguồn: S12 @ Sec. Rotation operators, line 106 [Mở rộng]
- [F18] "Qiskit định nghĩa $RZ(\phi) = \exp(-i\tfrac{\phi}{2}Z) = \operatorname{diag}(e^{-i\phi/2}, e^{i\phi/2})$, chỉ khác cổng U1 (cổng pha) một thừa số pha: $U1(\phi) = e^{i\phi/2}RZ(\phi)$." — Nguồn: S10 @ lines 53-65 [Khóa học]
- [F19] "Test `test_moc1_cong_quay` yêu cầu `rx`, `ry`, `rz` unitary và `rx(pi) = -1j*X`, `ry(pi) = -1j*Y`, `rz(pi) = -1j*Z`, tức cổng quay phải dùng đúng quy ước pha của Qiskit." — Nguồn: S6 @ lines 44-52 [Khóa học]
- [F20] "`apply_1q(U, t)` không được dựng ma trận `2**n x 2**n`: với mỗi chỉ số i có bit t bằng $0$, đặt `j = i + 2**t`, rồi biến đổi cặp biên độ (state[i], state[j]) bằng U như một vector hai chiều; phải đọc hai giá trị ra biến tạm trước khi ghi đè." — Nguồn: S7 @ lines 78-92 [Khóa học]
- [F21] "Test `test_moc2_khong_dung_ma_tran_day_du` chạy `QSim(15)` với cổng H trên mọi qubit; cách dựng ma trận đầy đủ sẽ treo hoặc hết bộ nhớ ở đây." — Nguồn: S6 @ lines 99-104 [Khóa học]
- [F28] "Trong qsim, qubit q là bit thứ q (tính từ phải) của chỉ số trạng thái cơ sở, cùng quy ước với Qiskit." — Nguồn: S7 @ line 14 [Khóa học]
- [F70] "Bộ kata trong `katas/` lấy từ Qiskit-QuantumKatas (`Apache-2.0`), được xếp thành bậc và chấm tự động bằng `qk.py` (`run`, `watch`, `hint`, `solution`); quy tắc tự đặt là vật lộn ít nhất `10` phút rồi mới mở `hint`." — Nguồn: S8 @ Sec. intro and Dùng, lines 1-30 [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "$R_z(\theta) = \operatorname{diag}(1, e^{i\theta})$."
- **Nguyên nhân hiểu sai:** Đó là cổng pha P, lệch pha toàn cục so với quy ước Qiskit.
- **Bản chất đúng:** Dùng $\operatorname{diag}(e^{-i\theta/2}, e^{i\theta/2})$; `test_moc1_cong_quay` báo sai `rz(pi)` nếu viết nhầm.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "$R_z(\theta) = \operatorname{diag}(1, e^{i\theta})$." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Dùng $R_y(\pi/4)$ để tạo $|+\rangle$."
- **Nguyên nhân hiểu sai:** Góc trên quả cầu gấp đôi góc trong biên độ.
- **Bản chất đúng:** Dùng $R_y(\pi/2)$; nhận ra lỗi khi kết quả khoảng 85/15 thay vì 50/50.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Dùng $R_y(\pi/4)$ để tạo $|+\rangle$." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "Z không làm gì vì xác suất đo không đổi."
- **Nguyên nhân hiểu sai:** Z đổi pha tương đối.
- **Bản chất đúng:** Thêm H sau Z: kết quả đổi hẳn.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Z không làm gì vì xác suất đo không đổi." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 4: "Trong `apply_1q`, ghi đè `state[i]` rồi mới tính `state[j]`, hoặc dựng ma trận $2^n\times2^n$."
- **Nguyên nhân hiểu sai:** Giá trị cũ của `state[i]` bị mất; ma trận đầy đủ tốn $O(4^n)$.
- **Bản chất đúng:** Đọc cả hai biên độ ra biến tạm trước; test giữ chuẩn hóa và test 15 qubit bắt cả hai lỗi (docs/faq-loi-hay-gap.md mục C).
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Trong `apply_1q`, ghi đè `state[i]` rồi mới tính `state[j]`, hoặc dựng ma trận $2^n\times2^n$." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Tính tay $X|+\rangle$, $Z|+\rangle$, $H|-\rangle$, $S|+\rangle$, $HZH$, $T^2$; kiểm bằng NumPy.
  - *DoD:* 6/6 khớp.
- **Cốt lõi (45'):** Kata 007-010, 012, 014, 016-020, 022, 064 (rải trong 3 buổi); rồi qsim TODO 1.1-1.4 và 2.1. Câu hỏi dẫn cho 012 và 019: viết $R_x(\theta)|0\rangle$ và $R_y(\theta)|0\rangle$ ra biên độ rồi so với đề, góc phải bằng bao nhiêu theo $\alpha$?
  - *DoD:* 13 kata pass; `python -m pytest qsim/test_qsim.py -k "moc1 or moc2" -q` báo 15 passed.
- **Thử thách (30'):** Kata 011, 013, 015, 021, 065; tìm trục quay Bloch của H từ $HXH = Z$ và $HYH = -Y$.
  - *DoD:* 5 kata pass và trục quay của H được nêu kèm lập luận.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Cổng 1 qubit và quả cầu Bloch: Mọi thuật toán là chuỗi cổng 1 qubit xen với CNOT. Biết mỗi cổng làm gì với biên độ và pha là nắm một nửa việc đọc mạch.
2. Quả cầu Bloch: bỏ pha toàn cục, mọi trạng thái 1 qubit là $\cos\tfrac\theta2|0\rangle + e^{i\varphi}\sin\tfrac\theta2|1\rangle$, tức điểm $(\sin\theta\cos\varphi, \sin\theta\sin\varphi, \cos\theta)$. $|\pm\rangle$ nằm ở $\pm x$, $(|0\rangle \pm i|1\rangle)/\sqrt2$ ở $\pm y$. Góc chia đôi vì $|0\rangle$ và $|1\rangle$ trực giao nhưng nằm ở hai cực đối nhau.
3. Bộ cổng cơ bản: Pauli X (lật bit), Z (lật pha), Y; Hadamard H; cổng pha $P(\theta) = \operatorname{diag}(1, e^{i\theta})$ với $Z = P(\pi)$, $S = P(\pi/2)$, $T = P(\pi/4)$, nên $S^2 = Z$ và $T^2 = S$.
4. Quy tắc: Dùng $\operatorname{diag}(e^{-i\theta/2}, e^{i\theta/2})$; `test_moc1_cong_quay` báo sai `rz(pi)` nếu viết nhầm.
5. Checkpoint: 13 kata lõi pass; qsim Mốc 1-2: 15 passed.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (predict) Dự đoán xác suất đo của $HSH|0\rangle$.
   - *Đáp án:* $HSH|0\rangle = \tfrac12[(1+i)|0\rangle + (1-i)|1\rangle]$: 50/50 dù có ba cổng.
2. (explain) $R_x(\pi/2)|0\rangle$ nằm đâu trên quả cầu, và vì sao không phải $|+\rangle$?
   - *Đáp án:* $(|0\rangle - i|1\rangle)/\sqrt2$, điểm (0, -1, 0): quay quanh trục x đưa cực bắc về -y, không về +x.
3. (explain) Khi nào khác biệt giữa $R_z(\lambda)$ và $P(\lambda)$ có hậu quả?
   - *Đáp án:* Khi cổng được điều khiển: pha $e^{-i\lambda/2}$ chỉ áp lên nhánh control = 1 nên thành pha tương đối.
4. (apply) qsim với n = 3, cổng trên qubit t = 1: liệt kê các cặp chỉ số.
   - *Đáp án:* (0,2), (1,3), (4,6), (5,7).
5. (apply) Chứng minh $HZH = X$.
   - *Đáp án:* $HZ = \tfrac{1}{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$; nhân tiếp với H được $\tfrac12\begin{pmatrix}0&2\\2&0\end{pmatrix} = X$.

## 8. Code liên quan (Materials)
- **Bảng tra cổng mục 1, 3-5 và qsim/README.md** (25 phút) path: `docs/bang-tra-cong.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Phòng lab tương tác: Bloch Explorer và Pairwise Lab** (20 phút) path: `slides/practice.html` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Quantum Country, Quantum computing for the very curious, Part II** (50 phút)  url: https://quantum.country/qcvc
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **de Wolf, Lecture Notes, Sec. 1.3-1.4** (20 phút)  url: https://arxiv.org/abs/1907.09415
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
