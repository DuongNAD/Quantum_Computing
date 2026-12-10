# Đề cương bài học: M2 - Qubit, biên độ và phép đo: Thực hành và Mổ xẻ

- **Module:** M2 - Qubit, biên độ và phép đo
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 25 phút
- **Theme:** ocean
- **Icon:** `ph:shield-check-duotone`

## 1. Mục tiêu (Đầu ra)
- [O1] Kiểm tra chuẩn hóa của $\alpha|0\rangle + \beta|1\rangle$ và tính xác suất đo bằng quy tắc Born.
- [O1] Giải thích bằng phép tính vì sao "H, H" trả về $|0\rangle$ còn "H, đo, H" cho 50/50.
- [O2] Cài `probabilities()` và `sample()` của qsim (TODO 4.1-4.2), thử tay với trạng thái 25/75.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F1] "Vector trạng thái lượng tử là vector cột số phức có chuẩn Euclid $\|v\| = 1$: tổng bình phương độ lớn các phần tử là $1$." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 17] [Khóa học]
- [F8] "Quy tắc Born cho phép đo theo cơ sở chuẩn: mỗi trạng thái cổ điển xuất hiện với xác suất bằng bình phương độ lớn của phần tử tương ứng trong vector trạng thái." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 21] [Khóa học]
- [F9] "Sau khi phép đo theo cơ sở chuẩn cho kết quả a, trạng thái của hệ được đo trở thành $|a\rangle$." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 53] [Khóa học]
- [F10] "$|+\rangle$ và $|-\rangle$ cho cùng thống kê khi đo theo cơ sở chuẩn, nhưng nếu áp Hadamard rồi mới đo thì $|+\rangle$ chắc chắn cho kết quả $0$ còn $|-\rangle$ chắc chắn cho kết quả $1$." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 22, p. 25] [Khóa học]
- [F11] "Hai trạng thái chỉ khác nhau một pha toàn cục (nhân cả vector với một số trên vòng tròn đơn vị) là không phân biệt được bằng bất kỳ phép toán nào; còn đổi dấu chỉ một phần tử là pha tương đối và phân biệt được." — Nguồn: S2 @ Lesson 3, Sec. 3.3 [p. 88-89] [Khóa học]
- [F12] "Khi tính tác động của nhiều cổng lên một vector trạng thái, các số hạng cùng một trạng thái cơ sở được cộng biên độ với nhau và có thể triệt tiêu; ví dụ trong bài tính H rồi T rồi H trên $|0\rangle$." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 26] [Khóa học]
- [F70] "Bộ kata trong `katas/` lấy từ Qiskit-QuantumKatas (`Apache-2.0`), được xếp thành bậc và chấm tự động bằng `qk.py` (`run`, `watch`, `hint`, `solution`); quy tắc tự đặt là vật lộn ít nhất `10` phút rồi mới mở `hint`." — Nguồn: S8 @ Sec. intro and Dùng, lines 1-30 [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Chồng chập là "vừa 0 vừa 1"."
- **Nguyên nhân hiểu sai:** Mỗi lần đo chỉ cho một bit; nếu qubit thật sự mang cả hai giá trị như hai đồng xu thì "H, H" cũng phải ra 50/50.
- **Bản chất đúng:** Mô tả bằng biên độ: hai đường có dấu ngược nhau triệt tiêu, đó là điều xác suất cổ điển không làm được.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Chồng chập là "vừa 0 vừa 1"." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Chồng chập chỉ là ta chưa biết, như đồng xu bị che."
- **Nguyên nhân hiểu sai:** Hỗn hợp 50/50 của $|0\rangle$ và $|1\rangle$ qua H vẫn 50/50, còn $|+\rangle$ qua H cho 0 chắc chắn.
- **Bản chất đúng:** So hai mạch ở tầng Thử thách và giải thích chênh lệch bằng biên độ.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Chồng chập chỉ là ta chưa biết, như đồng xu bị che." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "Counts là xác suất chính xác."
- **Nguyên nhân hiểu sai:** Số đếm có sai số thống kê: 1000 shots với p = 0.5 dao động khoảng ±16 quanh 500.
- **Bản chất đúng:** Ghi dự đoán kèm sai số $\sqrt{Np(1-p)}$ trước khi chạy.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Counts là xác suất chính xác." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Cài venv và qiskit theo README (mục Cài môi trường); trước khi chạy `phase0/h_test.py`, ghi dự đoán số đếm kèm sai số.
  - *DoD:* `import qiskit, qiskit_aer` in đúng phiên bản đã ghim; số đếm thật nằm trong ±3 độ lệch chuẩn của dự đoán.
- **Cốt lõi (45'):** Kata 005, 006, 062, 063 (với 063: đo xong bạn biết qubit ở đâu; nếu ra 1 thì cần làm gì?); rồi TODO 4.1 `probabilities()` và 4.2 `sample()` của qsim, thử tay: `s = QSim(1); s.state = np.array([0.5, 0.75**0.5], dtype=complex); s.sample(20000, seed=7)`.
  - *DoD:* 4 kata pass; tần suất '1' trong khoảng $0.75 \pm 0.01$; giải thích được ký tự phải nhất của chuỗi là qubit 0.
- **Thử thách (30'):** Chạy "H, H, đo" và "H, đo, H, đo" mỗi mạch 1000 shots; giải thích chênh lệch bằng biên độ trong 5 câu.
  - *DoD:* Hai histogram và 5 câu giải thích có nhắc tới triệt tiêu biên độ.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Qubit, biên độ và phép đo: Biên độ có dấu và pha nên triệt tiêu được nhau (giao thoa), xác suất thì không. Mọi tăng tốc lượng tử về sau dựa vào khác biệt này.
2. Qubit là vector biên độ phức $(\alpha, \beta)$ với $|\alpha|^2 + |\beta|^2 = 1$. Quy tắc Born: đo theo cơ sở chuẩn cho 0 với xác suất $|\alpha|^2$ và 1 với xác suất $|\beta|^2$.
3. Sau khi đo ra a, trạng thái trở thành $|a\rangle$: đo lại ngay cho cùng kết quả, và mọi giao thoa giữa hai nhánh mất đi.
4. Quy tắc: Mô tả bằng biên độ: hai đường có dấu ngược nhau triệt tiêu, đó là điều xác suất cổ điển không làm được.
5. Checkpoint: Kata 005, 006, 062, 063 pass; `sample()` qua phép thử 25/75; xong `thuc_hanh_tuong_tac.py` chương 1, 3, 5.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (apply) Trạng thái $\tfrac{\sqrt3}{2}|0\rangle - \tfrac{i}{2}|1\rangle$: P(0), P(1)?
   - *Đáp án:* 3/4 và 1/4 ($|-i/2|^2 = 1/4$).
2. (predict) Dự đoán 1000 shots cho "H, H, đo" và cho lần đo cuối của "H, đo, H, đo".
   - *Đáp án:* Khoảng 1000 lần '0' (simulator lý tưởng cho đúng 1000); lần sau khoảng 500/500.
3. (explain) $|1\rangle$ và $-|1\rangle$ có phân biệt được bằng thí nghiệm nào không? $|+\rangle$ và $|-\rangle$ thì sao?
   - *Đáp án:* Không, chúng chỉ khác pha toàn cục. Có: áp H rồi đo.
4. (apply) $(|0\rangle + i|1\rangle)/\sqrt2$, áp H rồi đo: P(0)?
   - *Đáp án:* $H|\psi\rangle = \tfrac12[(1+i)|0\rangle + (1-i)|1\rangle]$ nên $P(0) = |1+i|^2/4 = 1/2$.
5. (remember) Với p = 0.5 và 100 shots, độ lệch chuẩn của số đếm là bao nhiêu?
   - *Đáp án:* $\sqrt{100 \cdot 0.5 \cdot 0.5} = 5$, tức khoảng $50 \pm 5$.

## 8. Code liên quan (Materials)
- **phase0: thuc_hanh_tuong_tac.py chương 1, 3, 5; h_test.py; giao_thoa.py** (30 phút) path: `phase0/thuc_hanh_tuong_tac.py` 
  - Gợi ý slide: dùng slide `code` với `file` và các dòng cốt lõi `lines` (trích dẫn nguyên văn, không gõ lại), sau đó chạy thật bằng Mira (`mira_record` { file, call } -> `mira_build`) và chèn slide `trace` ngay sau slide `code`; chỉ dùng `predict` khi đầu ra không thể trace được.
- **Quantum Country, Quantum computing for the very curious, Part I** (35 phút)  url: https://quantum.country/qcvc
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, Lesson 1 Single systems, Sec. 1.2 Quantum information** (30 phút)  url: https://arxiv.org/abs/2507.11536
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
