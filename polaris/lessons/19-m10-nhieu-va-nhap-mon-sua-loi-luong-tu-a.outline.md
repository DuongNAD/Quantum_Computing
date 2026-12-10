# Đề cương bài học: M10 - Nhiễu và nhập môn sửa lỗi lượng tử: Khái niệm cốt lõi

- **Module:** M10 - Nhiễu và nhập môn sửa lỗi lượng tử
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 20 phút
- **Theme:** titanium
- **Icon:** `ph:plugs-connected-duotone`

## 1. Mục tiêu (Đầu ra)
- [O4] Mô phỏng lỗi depolarizing và lỗi đọc bằng `NoiseModel` của Aer, có dự đoán trước khi chạy.
- [O4] Giải thích mã lặp 3 qubit: mã hóa, đo syndrome không làm sập thông tin, sửa, giải mã; tính $P_L = 3p^2 - 2p^3$.
- [O4] Giải thích vì sao mã bit-flip không chống được lỗi Z và mã Shor ghép hai lớp ra sao.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F36] "Định lý không sao chép: không thể tạo bản sao hoàn hảo của một trạng thái lượng tử chưa biết; CNOT sao chép được trạng thái cơ sở chuẩn nhưng không sao chép được $|+\rangle$." — Nguồn: S2 @ Lesson 3, Sec. 3.3 [p. 90-91] [Khóa học]
- [F59] "Mã lặp cổ điển không chuyển thẳng sang lượng tử được vì định lý không sao chép; mã bit-flip mã hóa $\alpha|0\rangle+\beta|1\rangle$ thành $\alpha|000\rangle+\beta|111\rangle$ rồi dùng phép đo syndrome để tìm qubit bị lật." — Nguồn: S11 @ Sec. Bit-flip code, lines 59-66 [Mở rộng]
- [F60] "Nếu mỗi qubit bị lật độc lập với xác suất p, không lật có xác suất $(1-p)^3$, lật đúng một qubit $3p(1-p)^2$, hai qubit $3p^2(1-p)$, ba qubit $p^3$; thủ tục sửa đúng khi có không hoặc một lần lật và sai khi nhiều hơn." — Nguồn: S11 @ Sec. Bit-flip code, lines 66-69 [Mở rộng]
- [F61] "Trong cơ sở Hadamard, lật bit thành lật dấu và ngược lại, nên mã bit-flip kẹp thêm cổng H thành mã sửa lỗi lật pha." — Nguồn: S11 @ Sec. Sign-flip code, line 79 [Mở rộng]
- [F62] "Mã Shor chống được cả lỗi lật bit, lật dấu hoặc cả hai trên một qubit logic bằng cách lồng mã lặp chống lật pha và mã lặp chống lật bit." — Nguồn: S11 @ Sec. Shor code, lines 85-88 [Mở rộng]
- [F63] "Định lý ngưỡng lượng tử: khi tỉ lệ lỗi vật lý dưới một ngưỡng, ghép tầng các mã sửa lỗi làm lỗi logic nhỏ đi tùy ý, nên tính toán lượng tử dài tùy ý là khả thi về nguyên tắc." — Nguồn: S11 @ Sec. General codes, line 41 [Mở rộng]
- [F64] "Đề kata `342` quy định syndrome của mã bit-flip: `(0,0)` không lỗi, `(1,0)` lỗi ở `q0`, `(1,1)` lỗi ở `q1`, `(0,1)` lỗi ở `q2`, và phép đo không được làm sập trạng thái logic." — Nguồn: S13 @ lines 13-16 [Khóa học]
- [F65] "Qiskit Aer xây mô hình nhiễu bằng `NoiseModel`: `depolarizing_error(p, n)` là kênh depolarizing n qubit, gắn vào cổng bằng `add_all_qubit_quantum_error`; `ReadoutError` nhận ma trận xác suất `[[1 - p1given0, p1given0], [p0given1, 1 - p0given1]]`." — Nguồn: S4 @ Sec. Build noise models, lines 113, 167, 485, 514 [Khóa học]
- [F66] "`NoiseModel.from_backend(backend)` tạo mô hình nhiễu từ tham số hiệu chuẩn của một backend, dùng được với backend giả lập." — Nguồn: S4 @ Sec. Build noise models, line 140 [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Mã hóa thành $(\alpha|0\rangle + \beta|1\rangle)^{\otimes3}$, tức ba bản sao."
- **Nguyên nhân hiểu sai:** Vi phạm định lý không sao chép.
- **Bản chất đúng:** Mạch mã hóa chỉ có CNOT nên chỉ tạo được $\alpha|000\rangle + \beta|111\rangle$.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Mã hóa thành $(\alpha|0\rangle + \beta|1\rangle)^{\otimes3}$, tức ba bản sao." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Đo trực tiếp qubit dữ liệu để tìm lỗi."
- **Nguyên nhân hiểu sai:** Phá chồng chập: sau phép đo, $\alpha, \beta$ biến mất.
- **Bản chất đúng:** Đo tính chẵn lẻ qua qubit phụ.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Đo trực tiếp qubit dữ liệu để tìm lỗi." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "Mã bit-flip sửa được lỗi Z."
- **Nguyên nhân hiểu sai:** Z biến $\alpha|000\rangle + \beta|111\rangle$ thành $\alpha|000\rangle - \beta|111\rangle$, syndrome vẫn là (0,0).
- **Bản chất đúng:** Dùng mã phase-flip (kẹp H) hoặc mã Shor.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Mã bit-flip sửa được lỗi Z." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 4: "Coi lỗi đọc là lỗi cổng."
- **Nguyên nhân hiểu sai:** Hai nguồn lỗi khác nhau, sửa sai chỗ.
- **Bản chất đúng:** Chạy mạch chỉ chuẩn bị rồi đo để tách riêng lỗi đọc.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Coi lỗi đọc là lỗi cổng." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Tính $P_L$ cho p = 0.01, 0.1, 0.3 và so với p.
  - *DoD:* Bảng 3 dòng có kết luận khi nào mã có lợi.
- **Cốt lõi (45'):** Mạch Bell với 3 cấu hình (lý tưởng; chỉ lỗi cổng: depolarizing 0.001 cho cổng 1 qubit và 0.01 cho cổng 2 qubit; chỉ lỗi đọc 2%), dự đoán tỉ lệ '01' cộng '10' trước khi chạy 4000 shots; rồi kata 092, 339, 341-344, 348.
  - *DoD:* Bảng 3 cấu hình có dự đoán; 7 kata pass.
- **Thử thách (30'):** Mô phỏng mã bit-flip với lỗi X xác suất p trên từng qubit, p thuộc {0.01, 0.05, 0.1, 0.2}, so với $3p^2 - 2p^3$; kata 340, 345-347, 349-350.
  - *DoD:* Đồ thị mô phỏng nằm sát đường lý thuyết; ít nhất 4 kata thử thách pass.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Nhiễu và nhập môn sửa lỗi lượng tử: Máy thật có nhiễu; không hiểu nguồn lỗi và ý tưởng sửa lỗi lượng tử thì không đọc đúng được kết quả phần cứng nào.
2. Không sao chép được nên mã lặp lượng tử không tạo ba bản sao: $\alpha|0\rangle + \beta|1\rangle$ được mã hóa thành trạng thái vướng víu $\alpha|000\rangle + \beta|111\rangle$, rồi phép đo syndrome tìm qubit bị lật.
3. Lỗi lật độc lập xác suất p trên mỗi qubit: thủ tục sửa đúng khi có không hoặc một lần lật, sai khi có từ hai lần, nên $P_L = 3p^2(1-p) + p^3 = 3p^2 - 2p^3$. Với riêng mã này, $P_L < p$ khi và chỉ khi $p < 1/2$.
4. Quy tắc: Mạch mã hóa chỉ có CNOT nên chỉ tạo được $\alpha|000\rangle + \beta|111\rangle$.
5. Checkpoint: 7 kata lõi pass; bảng nhiễu 3 cấu hình có dự đoán.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (apply) $P_L$ của mã lặp khi p = 0.1?
   - *Đáp án:* $3(0.01) - 2(0.001) = 0.028$.
2. (explain) Vì sao đo $Z_0Z_1$ không phá $\alpha, \beta$?
   - *Đáp án:* $|000\rangle$ và $|111\rangle$ cùng là trạng thái riêng trị +1 của $Z_0Z_1$, nên phép đo không phân biệt hai nhánh.
3. (remember) Syndrome (1,1) nghĩa là gì? Một lỗi Z đơn lẻ có bị phát hiện không?
   - *Đáp án:* Qubit giữa ($q_1$) bị lật. Không.
4. (predict) Dự đoán: Bell lý tưởng cộng lỗi đọc đối xứng 2% mỗi qubit, tỉ lệ '01' cộng '10' khoảng bao nhiêu?
   - *Đáp án:* Đúng một qubit bị đọc sai: $2 \times 0.02 \times 0.98 \approx 3.9\%$.
5. (apply) p = 0.6 có nên dùng mã lặp không?
   - *Đáp án:* Không: $P_L = 3(0.36) - 2(0.216) = 0.648 > 0.6$.

## 8. Code liên quan (Materials)
- **Thuật ngữ phần nhiễu và sửa lỗi** (10 phút) path: `docs/thuat-ngu.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, Foundations of quantum error correction, bài Correcting quantum errors** (60 phút)  url: https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Wikipedia, Quantum error correction: bit-flip, sign-flip, Shor code** (25 phút)  url: https://en.wikipedia.org/wiki/Quantum_error_correction
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Qiskit, Build noise models** (30 phút)  url: https://quantum.cloud.ibm.com/docs/en/guides/build-noise-models
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Phòng lab tương tác: Error Correction** (10 phút) path: `slides/practice.html` 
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
