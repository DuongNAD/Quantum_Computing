# Đề cương bài học: M1 - Toán nền: số phức, vector, ma trận, tích tensor: Khái niệm cốt lõi

- **Module:** M1 - Toán nền: số phức, vector, ma trận, tích tensor
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 20 phút
- **Theme:** aurora
- **Icon:** `ph:arrows-clockwise-duotone`

## 1. Mục tiêu (Đầu ra)
- [O1] Chuyển $a+bi \leftrightarrow re^{i\varphi}$, tính $|z|$, $\arg z$, $\bar z$ không cần máy.
- [O1] Tính tích trong có liên hợp, chuẩn hóa vector phức, kiểm tra $U^\dagger U = I$.
- [O1] Tính tay tích tensor của vector và ma trận 2×2, khớp `np.kron`.
- [O2] Khởi tạo trạng thái $|0\dots0\rangle$ trong qsim (TODO 1.5) qua test khoi_tao.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F1] "Vector trạng thái lượng tử là vector cột số phức có chuẩn Euclid $\|v\| = 1$: tổng bình phương độ lớn các phần tử là $1$." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 17] [Khóa học]
- [F2] "Ma trận vuông U là unitary khi $U^\dagger U = I = UU^\dagger$, trong đó $U^\dagger$ là chuyển vị liên hợp (chuyển vị rồi lấy liên hợp phức từng phần tử)." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 22-23] [Khóa học]
- [F3] "U là unitary khi và chỉ khi U giữ nguyên chuẩn Euclid của mọi vector, nên nhân U với một vector trạng thái lượng tử luôn cho một vector trạng thái lượng tử." — Nguồn: S2 @ Lesson 1, Sec. 1.2 [p. 23] [Khóa học]
- [F4] "Vector bra $\langle\psi|$ là chuyển vị liên hợp của vector ket $|\psi\rangle$, nên tích trong $\langle\psi|\phi\rangle$ lấy liên hợp các phần tử của vector thứ nhất." — Nguồn: S2 @ Lesson 3, Sec. 3.2 [p. 77] [Khóa học]
- [F5] "Tích tensor của hai vector cột được xếp theo thứ tự từ điển của cặp chỉ số, thường viết gọn $|\phi\rangle|\psi\rangle$, và có tính song tuyến tính (tuyến tính theo từng đối số)." — Nguồn: S2 @ Lesson 2, Sec. 2.1 [p. 35] [Khóa học]
- [F6] "Tích tensor của ma trận có tính nhân: $(M\otimes N)(|\phi\rangle\otimes|\psi\rangle) = M|\phi\rangle\otimes N|\psi\rangle$." — Nguồn: S2 @ Lesson 2, Sec. 2.1 [p. 44-45] [Khóa học]
- [F7] "Trong qsim, trạng thái của n qubit là mảng `2**n` số phức, `state[i]` là biên độ của trạng thái cơ sở $|i\rangle$; khởi tạo là toàn $0$ trừ phần tử đầu là $1$ (`TODO 1.5`)." — Nguồn: S7 @ lines 62-73 [Khóa học]
- [F70] "Bộ kata trong `katas/` lấy từ Qiskit-QuantumKatas (`Apache-2.0`), được xếp thành bậc và chấm tự động bằng `qk.py` (`run`, `watch`, `hint`, `solution`); quy tắc tự đặt là vật lộn ít nhất `10` phút rồi mới mở `hint`." — Nguồn: S8 @ Sec. intro and Dùng, lines 1-30 [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "Dùng `u @ v` làm tích trong của vector phức."
- **Nguyên nhân hiểu sai:** Phép `@` không lấy liên hợp, nên $\langle v|v\rangle$ có thể ra số âm hoặc số phức.
- **Bản chất đúng:** Dùng `np.vdot(u, v)`; kiểm bằng cách tính $\langle v|v\rangle$ và xem có ra số thực dương không.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Dùng `u @ v` làm tích trong của vector phức." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Mạch "A rồi B" có ma trận $AB$."
- **Nguyên nhân hiểu sai:** Ma trận tác động lên vector từ bên phải sang trái, và hai cổng thường không giao hoán.
- **Bản chất đúng:** Viết ma trận tổng theo thứ tự ngược với thứ tự đọc mạch, rồi thử tay trên $|0\rangle$.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Mạch "A rồi B" có ma trận $AB$." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "`np.kron(A, B)` và `np.kron(B, A)` như nhau."
- **Nguyên nhân hiểu sai:** Thứ tự tích tensor quyết định qubit nào là bit cao, bit thấp.
- **Bản chất đúng:** Ghi quy ước thứ tự trước khi tính (docs/ky-hieu-toan.md mục 5) và kiểm bằng một trạng thái bất đối xứng như $|0\rangle\otimes|1\rangle$.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "`np.kron(A, B)` và `np.kron(B, A)` như nhau." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Dự đoán trên giấy rồi kiểm bằng Python: $|3+4i|$, $\arg(i)$, $(1+i)(1-i)$, $e^{i\pi/2}$, chuẩn hóa $(1, i)$.
  - *DoD:* 5/5 dự đoán ghi trước và khớp kết quả Python.
- **Cốt lõi (45'):** Kata 001-004 (chỉ cần NumPy) bằng `python katas/qk.py run N`; tính tay $|0\rangle\otimes|+\rangle$ và $H\otimes I$ rồi so với `np.kron`; điền TODO 1.5 của qsim.
  - *DoD:* 4 kata pass; `python -m pytest qsim/test_qsim.py -k khoi_tao -q` báo 1 passed; hai phép tính tensor khớp.
- **Thử thách (30'):** Chứng minh trong vài dòng rằng $\|Uv\| = \|v\|$ với mọi unitary U.
  - *DoD:* Lập luận dùng $U^\dagger U = I$ và được DeepTutor xác nhận.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. Toán nền: số phức, vector, ma trận, tích tensor: Mọi phép tính trong khóa là nhân một ma trận phức nhỏ với một vector rồi lấy bình phương độ lớn. Thiếu nền này thì kata thành đoán mò.
2. Mô hình tư duy: trạng thái là vector cột số phức có chuẩn bằng 1; cổng là ma trận unitary, giữ nguyên chuẩn, nên trạng thái sau cổng vẫn là trạng thái hợp lệ.
3. Số phức: $z = a+bi = re^{i\varphi}$ với $r = \sqrt{a^2+b^2}$, $|z|^2 = z\bar z$, $e^{i\varphi} = \cos\varphi + i\sin\varphi$. Nhân với $e^{i\varphi}$ là quay mà không đổi độ dài: pha không hiện trong xác suất nhưng quyết định giao thoa. Trong Python số ảo viết `1j`.
4. Quy tắc: Dùng `np.vdot(u, v)`; kiểm bằng cách tính $\langle v|v\rangle$ và xem có ra số thực dương không.
5. Checkpoint: Kata 001-004 và qsim `-k khoi_tao` pass; hai phép tính tensor tay khớp `np.kron`.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (apply) $|1-i|$ và $\arg(1-i)$ bằng bao nhiêu?
   - *Đáp án:* $\sqrt2$ và $-\pi/4$.
2. (explain) Vì sao tích trong phải liên hợp vector thứ nhất?
   - *Đáp án:* Để $\langle v|v\rangle = \sum_k |v_k|^2$ là số thực không âm; không liên hợp thì $(1, i)$ có "độ dài bình phương" $1 + i^2 = 0$.
3. (predict) Dự đoán `np.kron([1, 0], [0, 1])`.
   - *Đáp án:* `[0, 1, 0, 0]`, tức $|01\rangle$.
4. (apply) Đo 1000 lần một trạng thái có $p(0) = 0.5$, ra 530 lần '0': có đáng ngờ không? 600 lần thì sao?
   - *Đáp án:* Độ lệch chuẩn khoảng $\sqrt{1000 \cdot 0.25} \approx 16$. 530 lệch 1.9 lần độ lệch chuẩn, bình thường; 600 lệch 6.3 lần, gần như chắc chắn có vấn đề.
5. (remember) Mạch A rồi B rồi C có ma trận tổng là gì?
   - *Đáp án:* $CBA$.

## 8. Code liên quan (Materials)
- **Ký hiệu toán mục 1-5 và thuật ngữ Việt-Anh** (25 phút) path: `docs/ky-hieu-toan.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **3Blue1Brown, Essence of linear algebra, chương 1-4 và 9** (60 phút)  url: https://www.3blue1brown.com/lessons/vectors
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, Lesson 1 Single systems, Sec. 1.1-1.2** (35 phút)  url: https://arxiv.org/abs/2507.11536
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
