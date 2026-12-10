# Đề cương bài học: M7 - Oracle, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani: Thực hành và Mổ xẻ

- **Module:** M7 - Oracle, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 25 phút
- **Theme:** forest
- **Icon:** `ph:arrows-clockwise-duotone`

## 1. Mục tiêu (Đầu ra)
- [O3] Phân biệt marking oracle $|x\rangle|y\rangle \mapsto |x\rangle|y\oplus f(x)\rangle$ và phase oracle $|x\rangle \mapsto (-1)^{f(x)}|x\rangle$; chuyển loại đầu sang loại sau bằng qubit đích ở $|-\rangle$.
- [O3] Cài DJ và BV với 1 lần gọi oracle, phân tích bằng $H^{\otimes n}|x\rangle = 2^{-n/2}\sum_z (-1)^{x\cdot z}|z\rangle$.
- [O3] So sánh trung thực với thuật toán cổ điển tất định và ngẫu nhiên.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F33] "Một hàm cổ điển f tính được hiệu quả thì cài được thành unitary $|z\rangle|0\rangle\mapsto|z\rangle|f(z)\rangle$, và áp lên chồng chập mọi đầu vào (tạo bằng n cổng Hadamard) cho chồng chập mọi cặp $|z\rangle|f(z)\rangle$." — Nguồn: S1 @ Sec. 2.1 [p. 28] [Khóa học]
- [F44] "Phase kickback: khi qubit đích ở $|-\rangle$, cổng truy vấn $U_f$ giữ nguyên qubit đích ở $|-\rangle$ và đẩy dấu $(-1)^{f(x)}$ lên thanh ghi đầu vào." — Nguồn: S2 @ Lesson 5 [p. 138] [Khóa học]
- [F45] "Thuật toán Deutsch-Jozsa: bắt đầu từ $|0^n\rangle$, áp Hadamard lên từng qubit, một truy vấn pha, áp Hadamard lần nữa rồi đo; ra toàn $0$ khi và chỉ khi f hằng." — Nguồn: S1 @ Sec. 2.4 [p. 30] [Khóa học]
- [F46] "Thuật toán cổ điển tất định cho bài Deutsch-Jozsa cần $2^{n-1}+1$ truy vấn ở trường hợp xấu nhất, nhưng thuật toán cổ điển ngẫu nhiên giải được với xác suất rất cao chỉ bằng vài truy vấn." — Nguồn: S2 @ Lesson 5 [p. 143-144] [Khóa học]
- [F47] "Mạch Deutsch-Jozsa giải bài Bernstein-Vazirani ($f(x) = s\cdot x \bmod 2$) bằng một truy vấn, còn mọi thuật toán truy vấn cổ điển cần ít nhất n truy vấn." — Nguồn: S2 @ Lesson 5 [p. 145-147] [Khóa học]
- [F48] "Thuật toán Simon cho lợi thế theo hàm mũ của lượng tử so với cổ điển, kể cả thuật toán cổ điển ngẫu nhiên." — Nguồn: S2 @ Lesson 5 [p. 148] [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Để qubit đích ở $|0\rangle$ thay vì $|-\rangle$."
- **Nguyên nhân hiểu sai:** Không có kickback; f(x) bị ghi vào qubit đích và vướng víu với đầu vào.
- **Bản chất đúng:** Chuẩn bị $|-\rangle$ bằng X rồi H; nhận ra lỗi khi DJ không còn cho kết quả chắc chắn.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Để qubit đích ở $|0\rangle$ thay vì $|-\rangle$." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Quên tầng H cuối, hoặc đọc ngược bit của s trong BV."
- **Nguyên nhân hiểu sai:** Không có giao thoa cuối thì histogram phẳng; endian làm s bị đảo.
- **Bản chất đúng:** Thử s bất đối xứng như 110.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Quên tầng H cuối, hoặc đọc ngược bit của s trong BV." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "DJ cho tăng tốc theo hàm mũ so với mọi thuật toán cổ điển."
- **Nguyên nhân hiểu sai:** Thuật toán ngẫu nhiên chỉ cần vài truy vấn.
- **Bản chất đúng:** Nói rõ so với thuật toán tất định; ví dụ tách biệt thật sự là Simon.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "DJ cho tăng tốc theo hàm mũ so với mọi thuật toán cổ điển." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Tính tay $H^{\otimes2}|01\rangle$ (4 biên độ kèm dấu, ghi rõ quy ước thứ tự); kiểm bằng Statevector.
  - *DoD:* Khớp dấu cả 4 biên độ.
- **Cốt lõi (45'):** Kata 096, 130-133, 149-151, 153, 157, 158, 160; rồi chạy DJ của bạn trên 3 oracle (một hằng, hai cân bằng), 1000 shots mỗi oracle, ghi dự đoán trước.
  - *DoD:* 12 kata pass; bảng dự đoán và kết quả cho 3 oracle.
- **Thử thách (30'):** Kata 134-146 (marking oracle), 152, 154-156, 161-163, Simon 164-170.
  - *DoD:* Ít nhất 8 kata thử thách pass, có Simon.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Oracle, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani: Mô hình truy vấn (đếm số lần gọi hộp đen f) cho thấy rõ nhất giao thoa tạo ra lợi thế; phase kickback được dùng lại trong Grover, ước lượng pha và Shor.
2. Phase kickback: với qubit đích ở $|-\rangle$, $U_f|x\rangle|-\rangle = (-1)^{f(x)}|x\rangle|-\rangle$. Qubit đích không đổi, dấu nằm ở thanh ghi đầu vào.
3. Deutsch-Jozsa: $|0^n\rangle$ qua $H^{\otimes n}$, một truy vấn pha, rồi $H^{\otimes n}$ và đo. Biên độ của $|0\dots0\rangle$ là $2^{-n}\sum_x (-1)^{f(x)}$: bằng $\pm1$ khi f hằng, bằng 0 khi f cân bằng.
4. Quy tắc: Chuẩn bị $|-\rangle$ bằng X rồi H; nhận ra lỗi khi DJ không còn cho kết quả chắc chắn.
5. Checkpoint: 12 kata lõi pass; bảng DJ trên 3 oracle.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (apply) Viết phép tính phase kickback khi f(x) = 1.
   - *Đáp án:* $|x\rangle(|1\rangle - |0\rangle)/\sqrt2 = -|x\rangle|-\rangle$.
2. (predict) DJ với n = 3, f cân bằng: xác suất đo ra 000?
   - *Đáp án:* 0.
3. (explain) Sao không đo ngay sau oracle để biết f?
   - *Đáp án:* Phép đo cho một x ngẫu nhiên; thông tin về f nằm trong pha, đo trực tiếp thì mất.
4. (apply) Nếu qubit đích bắt đầu ở $|0\rangle$, tính P(0...0) sau DJ cho f hằng và cho f cân bằng.
   - *Đáp án:* Trạng thái là $\sum_x |x\rangle|f(x)\rangle/\sqrt N$; f hằng cho 1, f cân bằng cho 1/2: một lần chạy không còn phân biệt chắc chắn.
5. (apply) $f(x) = x_0 \oplus x_2$ trên 3 bit là hằng hay cân bằng? DJ cho kết quả gì?
   - *Đáp án:* Cân bằng (đó là $s\cdot x$ với s = 101); DJ ra đúng chuỗi 101, không ra toàn 0.

## 8. Code liên quan (Materials)
- **Ký hiệu toán mục 7 và thuật ngữ phần oracle** (10 phút) path: `docs/ky-hieu-toan.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, Lesson 5 Quantum query algorithms** (90 phút)  url: https://arxiv.org/abs/2507.11536
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **de Wolf, Lecture Notes, Sec. 2.3-2.4** (30 phút)  url: https://arxiv.org/abs/1907.09415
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
