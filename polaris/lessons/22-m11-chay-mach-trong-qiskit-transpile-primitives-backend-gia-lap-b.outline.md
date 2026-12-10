# Đề cương bài học: M11 - Chạy mạch trong Qiskit: transpile, primitives, backend giả lập: Thực hành và Mổ xẻ

- **Module:** M11 - Chạy mạch trong Qiskit: transpile, primitives, backend giả lập
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 25 phút
- **Theme:** forest
- **Icon:** `ph:cloud-sun-duotone`

## 1. Mục tiêu (Đầu ra)
- [O5] Transpile một mạch cho backend giả lập với hai mức tối ưu, đọc `depth()` và số cổng 2 qubit.
- [O5] Dùng SamplerV2 (counts) và EstimatorV2 (giá trị kỳ vọng) trên Aer, lý tưởng và có nhiễu của backend giả lập.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F65] "Qiskit Aer xây mô hình nhiễu bằng `NoiseModel`: `depolarizing_error(p, n)` là kênh depolarizing n qubit, gắn vào cổng bằng `add_all_qubit_quantum_error`; `ReadoutError` nhận ma trận xác suất `[[1 - p1given0, p1given0], [p0given1, 1 - p0given1]]`." — Nguồn: S4 @ Sec. Build noise models, lines 113, 167, 485, 514 [Khóa học]
- [F66] "`NoiseModel.from_backend(backend)` tạo mô hình nhiễu từ tham số hiệu chuẩn của một backend, dùng được với backend giả lập." — Nguồn: S4 @ Sec. Build noise models, line 140 [Khóa học]
- [F67] "Transpile là biến mạch đầu vào thành dạng chạy được trên thiết bị; `generate_preset_pass_manager(optimization_level=..., backend=backend)` tạo pass manager có sẵn theo backend đích." — Nguồn: S9 @ Sec. Transpile with pass managers, lines 70, 84-103 [Khóa học]
- [F68] "Hai primitive của Qiskit: Sampler lấy mẫu thanh ghi đầu ra của mạch, Estimator tính giá trị kỳ vọng của observable trên trạng thái do mạch tạo; các hướng dẫn hiện hành dùng giao diện V2 (`BaseSamplerV2`, `BaseEstimatorV2`)." — Nguồn: S17 @ Sec. Introduction to primitives, lines 89-93, 109 [Khóa học]
- [F69] "Giao diện primitives thay cho `backend.run`: Sampler cho truy cập phần cứng trực tiếp như `backend.run` trước đây." — Nguồn: S17 @ Sec. Introduction to primitives, line 72 [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Gửi mạch chưa transpile lên máy thật."
- **Nguyên nhân hiểu sai:** Phần cứng chỉ chạy tập cổng cơ sở trên các cặp qubit nối trực tiếp.
- **Bản chất đúng:** Transpile cho đúng backend trước khi chạy.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Gửi mạch chưa transpile lên máy thật." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Đánh giá mạch bằng tổng số cổng."
- **Nguyên nhân hiểu sai:** Cổng 1 qubit gần như không đáng kể so với cổng 2 qubit.
- **Bản chất đúng:** So số cổng 2 qubit và depth trước, sau transpile.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Đánh giá mạch bằng tổng số cổng." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "So counts phần cứng với statevector lý tưởng và đổ hết lỗi cho cổng."
- **Nguyên nhân hiểu sai:** Lỗi đọc cũng góp phần lớn.
- **Bản chất đúng:** Chạy mô phỏng có nhiễu và mạch chỉ chuẩn bị rồi đo trước.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "So counts phần cứng với statevector lý tưởng và đổ hết lỗi cho cổng." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Transpile mạch Grover 3 qubit của M8 cho backend giả lập với optimization level 0 và 3; dự đoán rồi ghi depth và số cổng 2 qubit.
  - *DoD:* Bảng 2 dòng có dự đoán.
- **Cốt lõi (45'):** EstimatorV2 đo $\langle ZZ\rangle$, $\langle XX\rangle$, $\langle ZI\rangle$ của $|\Phi^+\rangle$, lý tưởng và có nhiễu; dự đoán trước.
  - *DoD:* Bản lý tưởng ra (1, 1, 0); bản có nhiễu nhỏ hơn 1 và có giải thích nguồn lỗi.
- **Thử thách (30'):** (Cần tài khoản IBM Quantum, bạn tự tạo và tự giữ token ngoài repo) chạy Bell và Grover 3 qubit trên phần cứng, đặt cạnh mô phỏng có nhiễu.
  - *DoD:* Histogram và 5 câu phân tích.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Chạy mạch trong Qiskit: transpile, primitives, backend giả lập: Ghép mọi thứ thành quy trình thật: mạch trừu tượng, mạch theo tập cổng của phần cứng, chạy, đọc kết quả có nhiễu.
2. Transpile biến mạch thành dạng chạy được trên thiết bị: đổi sang tập cổng cơ sở, xếp qubit theo sơ đồ nối, chèn SWAP khi cần, tối ưu. `generate_preset_pass_manager(optimization_level=..., backend=backend)` tạo pass manager có sẵn.
3. Hai primitive: Sampler lấy mẫu chuỗi bit đầu ra; Estimator tính giá trị kỳ vọng của observable. Giao diện V2 thay cho `backend.run`.
4. Quy tắc: Transpile cho đúng backend trước khi chạy.
5. Checkpoint: Bảng transpile và thí nghiệm Estimator đều có dự đoán.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (explain) Vì sao phải transpile trước khi chạy phần cứng?
   - *Đáp án:* Phần cứng chỉ chạy tập cổng cơ sở trên các cặp qubit nối trực tiếp với nhau.
2. (explain) Routing chèn gì và vì sao làm kết quả tệ đi?
   - *Đáp án:* SWAP (mỗi cái 3 CNOT): thêm cổng 2 qubit và depth nên thêm lỗi.
3. (predict) Dự đoán $\langle ZZ\rangle$ của $|\Phi^+\rangle$ và của $|\Psi^+\rangle$.
   - *Đáp án:* +1 và -1.
4. (remember) Khi nào dùng Sampler, khi nào dùng Estimator?
   - *Đáp án:* Sampler khi cần phân phối chuỗi bit; Estimator khi cần giá trị kỳ vọng của một observable.
5. (apply) 30 cổng 2 qubit, lỗi 1% mỗi cổng, lỗi độc lập: xác suất "sạch" ước lượng thô?
   - *Đáp án:* $0.99^{30} \approx 0.74$.

## 8. Code liên quan (Materials)
- **Qiskit, Transpile with pass managers** (25 phút)  url: https://quantum.cloud.ibm.com/docs/en/guides/transpile-with-pass-managers
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Qiskit, Introduction to primitives** (20 phút)  url: https://quantum.cloud.ibm.com/docs/en/guides/primitives
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Qiskit, Build noise models: backend giả lập** (15 phút)  url: https://quantum.cloud.ibm.com/docs/en/guides/build-noise-models
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Bảng tra cổng mục 6-7: khuôn Sampler, Estimator** (10 phút) path: `docs/bang-tra-cong.md` 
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
