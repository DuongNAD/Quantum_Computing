# Đề cương bài học: M6 - Giao thức: superdense coding và teleportation: Khái niệm cốt lõi

- **Module:** M6 - Giao thức: superdense coding và teleportation
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 20 phút
- **Theme:** titanium
- **Icon:** `ph:shield-warning-duotone`

## 1. Mục tiêu (Đầu ra)
- [O3] Nêu đúng tài nguyên: superdense coding dùng 1 e-bit và gửi 1 qubit để truyền 2 bit cổ điển; teleportation dùng 1 e-bit và 2 bit cổ điển để chuyển 1 trạng thái qubit.
- [O3] Viết trạng thái 3 qubit của teleportation theo cơ sở Bell và suy ra phép sửa của Bob.
- [O1] Chứng minh định lý không sao chép và giải thích vì sao teleportation không nhanh hơn ánh sáng.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F23] "Bốn trạng thái Bell $|\phi^\pm\rangle = (|00\rangle\pm|11\rangle)/\sqrt2$, $|\psi^\pm\rangle = (|01\rangle\pm|10\rangle)/\sqrt2$ đều không phải trạng thái tích và lập thành một cơ sở của hai qubit (cơ sở Bell)." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 50] [Khóa học]
- [F25] "Xác suất của mỗi kết quả khi đo hệ X không thể phụ thuộc việc hệ Y có được đo hay không, vì nếu phụ thuộc thì sẽ truyền tin nhanh hơn ánh sáng được." — Nguồn: S2 @ Lesson 2, Sec. 2.2 [p. 53] [Khóa học]
- [F36] "Định lý không sao chép: không thể tạo bản sao hoàn hảo của một trạng thái lượng tử chưa biết; CNOT sao chép được trạng thái cơ sở chuẩn nhưng không sao chép được $|+\rangle$." — Nguồn: S2 @ Lesson 3, Sec. 3.3 [p. 90-91] [Khóa học]
- [F37] "Teleportation: Alice chuyển một qubit cho Bob bằng một e-bit chia sẻ trước cộng hai bit liên lạc cổ điển; thứ được chuyển là thông tin lượng tử, không phải vật chất." — Nguồn: S2 @ Lesson 4, Sec. 4.1 [p. 99] [Khóa học]
- [F38] "Trong teleportation, qubit bên Alice bị phá hủy: giao thức di chuyển qubit từ Alice sang Bob chứ không sao chép; nếu qubit của Alice vướng víu với qubit khác thì Bob nhận được qubit vướng víu đúng như vậy." — Nguồn: S1 @ Sec. 1.5 [p. 22-23] [Khóa học]
- [F39] "Superdense coding cho phép truyền hai bit cổ điển bằng một qubit liên lạc lượng tử, với chi phí một e-bit vướng víu chia sẻ trước." — Nguồn: S2 @ Lesson 4, Sec. 4.2 [p. 107-108] [Khóa học]
- [F40] "Trong trò chơi CHSH, chiến lược cổ điển (tất định hay ngẫu nhiên) thắng với xác suất tối đa $3/4$." — Nguồn: S2 @ Lesson 4, Sec. 4.3 [p. 114] [Khóa học]
- [F41] "Chiến lược dùng một e-bit thắng trò chơi CHSH với xác suất $\cos^2(\pi/8)\approx 0.854$, cao hơn mọi chiến lược cổ điển và là tối ưu cho chiến lược lượng tử." — Nguồn: S2 @ Lesson 4, Sec. 4.3 [p. 121] [Khóa học]
- [F42] "Đề kata `102` quy định: Alice trả về bộ hai bit, bit thứ nhất là kết quả đo qubit thông điệp, bit thứ hai là kết quả đo qubit của Alice." — Nguồn: S14 @ lines 14-21 [Khóa học]
- [F43] "Trong Qiskit `2.x`, điều khiển cổ điển theo kết quả đo viết bằng khối `with qc.if_test((clbit, 1)):`." — Nguồn: S18 @ Sec. If statement, lines 73, 119 [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Teleportation chuyển thông tin tức thời."
- **Nguyên nhân hiểu sai:** Bob cần 2 bit cổ điển; trước đó Bob thấy 50/50 với mọi $\psi$.
- **Bản chất đúng:** Tính phân bố kết quả của Bob khi chưa có 2 bit.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Teleportation chuyển thông tin tức thời." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Superdense coding nén 2 bit vào 1 qubit miễn phí."
- **Nguyên nhân hiểu sai:** E-bit chia sẻ trước là chi phí thật.
- **Bản chất đúng:** Đếm tài nguyên ở cả hai phía: 1 e-bit + 1 qubit gửi đi.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Superdense coding nén 2 bit vào 1 qubit miễn phí." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "Đổi chỗ bit của M và bit của A cũng được."
- **Nguyên nhân hiểu sai:** Mỗi bit quyết định một Pauli khác nhau (X hoặc Z).
- **Bản chất đúng:** Theo đúng thứ tự của đề kata 102: bit thứ nhất là kết quả đo qubit thông điệp.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Đổi chỗ bit của M và bit của A cũng được." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 4: "Sửa theo thứ tự Z rồi X thay vì X rồi Z là sai hẳn."
- **Nguyên nhân hiểu sai:** $ZX = -XZ$, nên hai thứ tự chỉ lệch pha toàn cục -1.
- **Bản chất đúng:** Nếu test fail, xem test có so cả pha toàn cục không trước khi đổi logic.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Sửa theo thứ tự Z rồi X thay vì X rồi Z là sai hẳn." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Che công thức, tự viết lại phân tích teleportation theo cơ sở Bell, rồi kiểm bằng Statevector với $\alpha = \cos 0.3$, $\beta = \sin 0.3$.
  - *DoD:* 4 nhánh, mỗi nhánh xác suất 1/4.
- **Cốt lõi (45'):** Kata 115-118; điền bảng 4 dòng "2 bit → cổng Bob áp"; rồi kata 101-104.
  - *DoD:* 8 kata pass; bảng được DeepTutor xác nhận.
- **Thử thách (30'):** Kata 107, 108 (entanglement swapping), 112, 120-129 (BB84), 312-319 (CHSH: mô phỏng 10 000 lượt).
  - *DoD:* Tỉ lệ thắng lượng tử mô phỏng nằm trong $0.854 \pm 0.01$.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Giao thức: superdense coding và teleportation: Hai giao thức đầu tiên dùng vướng víu như một tài nguyên tiêu hao, đồng thời luyện mạch 3 qubit có đo giữa chừng và điều khiển cổ điển.
2. Không sao chép: không có unitary nào biến $|\psi\rangle|0\rangle$ thành $|\psi\rangle|\psi\rangle$ với mọi $\psi$. Lấy tích trong cho hai trạng thái $\psi$, $\varphi$ được $\langle\varphi|\psi\rangle = \langle\varphi|\psi\rangle^2$, chỉ đúng khi tích trong bằng 0 hoặc 1. CNOT sao chép được trạng thái cơ sở nhưng không sao chép được $|+\rangle$.
3. Superdense coding: Alice áp I, X, Z, hoặc Z rồi X lên nửa cặp $|\Phi^+\rangle$ của mình để được một trong 4 trạng thái Bell trực giao, rồi gửi qubit đó; Bob phân biệt chắc chắn bằng phép đo Bell. Hai bit cổ điển đi qua một qubit, với chi phí một e-bit chia sẻ trước.
4. Quy tắc: Tính phân bố kết quả của Bob khi chưa có 2 bit.
5. Checkpoint: 8 kata lõi pass.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (remember) Kê tài nguyên của hai giao thức.
   - *Đáp án:* Superdense: 1 e-bit và 1 qubit gửi đi để truyền 2 bit. Teleportation: 1 e-bit và 2 bit cổ điển để chuyển 1 trạng thái qubit.
2. (apply) Kết quả đo Bell là $|\Phi^-\rangle$: Bob đang có gì, sửa bằng cổng nào?
   - *Đáp án:* $\alpha|0\rangle - \beta|1\rangle = Z|\psi\rangle$; sửa bằng Z.
3. (explain) Vì sao kết quả đo của Alice không tiết lộ gì về $\alpha, \beta$?
   - *Đáp án:* Mỗi kết quả có xác suất 1/4 với mọi $\alpha, \beta$.
4. (predict) Dự đoán: superdense coding gửi "11", 1000 shots trên simulator lý tưởng.
   - *Đáp án:* Cùng một chuỗi 2 bit ở cả 1000 shots (thứ tự ký tự tùy cách nối qubit với bit cổ điển).
5. (apply) Entanglement swapping: A-B và B'-C mỗi cặp giữ $|\Phi^+\rangle$; B đo Bell trên (B, B') rồi gửi 2 bit cho C. A và C ra sao?
   - *Đáp án:* Sau khi C áp phép sửa Pauli, A và C ở $|\Phi^+\rangle$ dù chưa từng tương tác.

## 8. Code liên quan (Materials)
- **phase0/bell_test.py và thuật ngữ: teleportation, superdense coding, no-cloning** (15 phút) path: `docs/thuat-ngu.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, Lesson 4 Entanglement in action, Sec. 4.1-4.2** (60 phút)  url: https://arxiv.org/abs/2507.11536
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Quantum Country, How quantum teleportation works** (45 phút)  url: https://quantum.country/teleportation
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **de Wolf, Lecture Notes, Sec. 1.5** (15 phút)  url: https://arxiv.org/abs/1907.09415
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
