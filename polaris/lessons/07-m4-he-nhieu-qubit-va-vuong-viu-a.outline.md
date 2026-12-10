# Đề cương bài học: M4 - Hệ nhiều qubit và vướng víu: Khái niệm cốt lõi

- **Module:** M4 - Hệ nhiều qubit và vướng víu
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 20 phút
- **Theme:** paper
- **Icon:** `ph:magnifying-glass-duotone`

## 1. Mục tiêu (Đầu ra)
- [O1] Đọc chuỗi kết quả theo quy ước Qiskit (qubit 0 là ký tự phải nhất); dựng 4 trạng thái Bell và GHZ.
- [O1] Kiểm tra trạng thái 2 qubit có tách được không; tính trạng thái sau khi đo một qubit.
- [O2] qsim Mốc 1-4 xanh (26 test): CNOT, CZ, SWAP và đo.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F5] "Tích tensor của hai vector cột được xếp theo thứ tự từ điển của cặp chỉ số, thường viết gọn $|\phi\rangle|\psi\rangle$, và có tính song tuyến tính (tuyến tính theo từng đối số)." — Nguồn: S2 @ Lesson 2, Sec. 2.1 [p. 35] [Khóa học]
- [F6] "Tích tensor của ma trận có tính nhân: $(M\otimes N)(|\phi\rangle\otimes|\psi\rangle) = M|\phi\rangle\otimes N|\psi\rangle$." — Nguồn: S2 @ Lesson 2, Sec. 2.1 [p. 44-45] [Khóa học]
- [F9] "Sau khi phép đo theo cơ sở chuẩn cho kết quả a, trạng thái của hệ được đo trở thành $|a\rangle$." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 53] [Khóa học]
- [F22] "Với vector trạng thái lượng tử, vướng víu tương đương với không phải trạng thái tích: mọi vector trạng thái không viết được thành tích tensor đều biểu diễn trạng thái vướng víu." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 49] [Khóa học]
- [F23] "Bốn trạng thái Bell $|\phi^\pm\rangle = (|00\rangle\pm|11\rangle)/\sqrt2$, $|\psi^\pm\rangle = (|01\rangle\pm|10\rangle)/\sqrt2$ đều không phải trạng thái tích và lập thành một cơ sở của hai qubit (cơ sở Bell)." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 50] [Khóa học]
- [F24] "Đo riêng hệ X trong cặp (X, Y): xác suất ra a là tổng $\sum_b|\alpha_{ab}|^2$; sau đó giữ các số hạng có X = a rồi chia cho chuẩn của phần còn lại để được vector trạng thái có chuẩn $1$." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 53-54] [Khóa học]
- [F25] "Xác suất của mỗi kết quả khi đo hệ X không thể phụ thuộc việc hệ Y có được đo hay không, vì nếu phụ thuộc thì sẽ truyền tin nhanh hơn ánh sáng được." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 53] [Khóa học]
- [F26] "Qiskit dùng quy ước little-endian: khi đọc dãy bit như một số, bit $0$ là bit ít ý nghĩa nhất, và trong chuỗi kết quả bit $0$ đứng phải nhất, bit $n-1$ đứng trái nhất." — Nguồn: S3 @ Sec. Bit ordering, lines 71, 153-193 [Khóa học]
- [F27] "Đề kata `067` dùng thứ tự mảng gốc Q#: trạng thái $|10\rangle$ nghĩa là `qs[0]` ở $|1\rangle$ và `qs[1]` ở $|0\rangle$, ngược với cách Qiskit in chuỗi kết quả." — Nguồn: S15 @ lines 15-22 [Khóa học]
- [F28] "Trong qsim, qubit q là bit thứ q (tính từ phải) của chỉ số trạng thái cơ sở, cùng quy ước với Qiskit." — Nguồn: S7 @ line 14 [Khóa học]
- [F29] "CNOT trong qsim: duyệt mọi chỉ số i, chỉ hoán đổi state[i] với chỉ số lật bit t khi bit c của i bằng $1$ và bit t bằng $0$, để mỗi cặp chỉ bị đổi đúng một lần; CZ nhân $-1$ vào các chỉ số có cả bit c và bit t bằng $1$." — Nguồn: S7 @ lines 108-118 [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Đọc '01' là $q_0 = 0$, hoặc code theo chuỗi Qiskit khi đề dùng thứ tự `qs[0]` trước."
- **Nguyên nhân hiểu sai:** Qiskit đặt qubit 0 ở ký tự phải nhất; đề gốc Q# đặt `qs[0]` trước.
- **Bản chất đúng:** Thử thêm một trạng thái bất đối xứng như $|0\rangle\otimes|-\rangle$ trước khi tin kết quả.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Đọc '01' là $q_0 = 0$, hoặc code theo chuỗi Qiskit khi đề dùng thứ tự `qs[0]` trước." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Đo qubit này làm qubit kia đổi ngay, nên gửi tin được."
- **Nguyên nhân hiểu sai:** Thống kê phía Bob không phụ thuộc việc Alice có đo hay không.
- **Bản chất đúng:** Tính xác suất Bob ra 0 trong cả hai trường hợp và so sánh.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Đo qubit này làm qubit kia đổi ngay, nên gửi tin được." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "CNOT sao chép bit nên sao chép được qubit."
- **Nguyên nhân hiểu sai:** CNOT trên $|+\rangle|0\rangle$ cho $|\Phi^+\rangle$, không phải $|+\rangle|+\rangle$.
- **Bản chất đúng:** So hai vector trạng thái bằng Statevector.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "CNOT sao chép bit nên sao chép được qubit." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 4: "Trong qsim, `cx` đổi mọi cặp có bit control bằng 1."
- **Nguyên nhân hiểu sai:** Mỗi cặp bị đổi hai lần (lần thứ hai đổi ngược lại), trạng thái không đổi.
- **Bản chất đúng:** Chỉ đổi khi bit t của i bằng 0; đối chiếu bảng độ lệch trong qsim/README.md.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Trong qsim, `cx` đổi mọi cặp có bit control bằng 1." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Tính tay CNOT (control $q_0$) trên $|+\rangle_{q_0}|0\rangle_{q_1}$; áp phép thử tách được cho 3 trạng thái tự chọn; kiểm bằng Statevector.
  - *DoD:* 3/3 khớp.
- **Cốt lõi (45'):** Kata 023-031, 033, 039, 043, 046-048, 066, 067, 073 (rải trong 4 tuần); rồi qsim TODO 3.1-3.3 và 4.3.
  - *DoD:* 18 kata pass; `python -m pytest qsim/test_qsim.py -k moc -q` báo 26 passed.
- **Thử thách (30'):** Kata 035-038, 040, 049-061 (W state ở 060-061), 080-087 (đo chung nhiều qubit).
  - *DoD:* Ít nhất 10 kata thử thách pass.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Hệ nhiều qubit và vướng víu: Năng lực tính toán và những hiện tượng lạ chỉ xuất hiện từ 2 qubit trở lên: không gian $2^n$ chiều và những trạng thái không tách được thành từng qubit.
2. Trạng thái tích: mỗi qubit có trạng thái riêng. Vướng víu: vector trạng thái không viết được thành tích tensor; tương quan nằm trong biên độ chung, không nằm trong từng qubit.
3. Quy ước Qiskit là little-endian: chỉ số $= \sum_k q_k 2^k$, chuỗi kết quả viết $q_{n-1}\dots q_0$, nên `qc.x(0)` trên 2 qubit cho '01'. qsim dùng cùng quy ước. Nhiều đề kata (gốc Q#) dùng thứ tự mảng: đề 067 ghi $|10\rangle$ nghĩa là `qs[0]` = 1. Ghi quy ước vào comment trước khi code mọi kata nhiều qubit.
4. Quy tắc: Thử thêm một trạng thái bất đối xứng như $|0\rangle\otimes|-\rangle$ trước khi tin kết quả.
5. Checkpoint: 18 kata lõi pass; qsim `-k moc`: 26 passed.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (predict) `qc = QuantumCircuit(3); qc.x(1); qc.measure_all()`: chuỗi kết quả là gì?
   - *Đáp án:* '010'.
2. (apply) $(|00\rangle + |01\rangle - |10\rangle - |11\rangle)/2$ có vướng víu không?
   - *Đáp án:* Không: $\alpha_{00}\alpha_{11} = -1/4 = \alpha_{01}\alpha_{10}$; đó là $|-\rangle_{q_1}|+\rangle_{q_0}$.
3. (explain) Alice, Bob giữ $|\Phi^+\rangle$, Alice đo được 1: Bob đang có gì? Bob có biết Alice đã đo không?
   - *Đáp án:* $|1\rangle$. Không: thiếu tin nhắn của Alice thì Bob vẫn thấy 50/50.
4. (apply) Đo $q_0$ của $(|00\rangle + |01\rangle + |11\rangle)/\sqrt3$: xác suất ra 1 và trạng thái sau đó?
   - *Đáp án:* 2/3; trạng thái $|+\rangle_{q_1}|1\rangle_{q_0}$.
5. (predict) Dự đoán counts của "H(0), CX(0,1), H(0), H(1), đo".
   - *Đáp án:* $|\Phi^+\rangle = (|{+}{+}\rangle + |{-}{-}\rangle)/\sqrt2$ nên sau hai cổng H được lại $(|00\rangle + |11\rangle)/\sqrt2$: khoảng 50% '00', 50% '11'.

## 8. Code liên quan (Materials)
- **Ký hiệu toán mục 5-6, bảng tra cổng mục 2, phase0/bell_test.py, thuc_hanh_tuong_tac.py chương 4** (35 phút) path: `docs/ky-hieu-toan.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, Lesson 2 Multiple systems** (75 phút)  url: https://arxiv.org/abs/2507.11536
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Qiskit, Bit ordering in the Qiskit SDK** (15 phút)  url: https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering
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
