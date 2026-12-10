# Đề cương bài học: M9 - QFT, ước lượng pha và phác thảo Shor: Khái niệm cốt lõi

- **Module:** M9 - QFT, ước lượng pha và phác thảo Shor
- **Thời gian (when):** Theo lịch học
- **Thời lượng:** 20 phút
- **Theme:** aurora
- **Icon:** `ph:shield-check-duotone`

## 1. Mục tiêu (Đầu ra)
- [O3] Tính tay QFT trên 1-2 qubit, giải thích vì sao mạch chỉ cần $O(n^2)$ cổng.
- [O3] Giải thích QPE và dự đoán phân bố kết quả khi pha không biểu diễn đúng bằng t bit.
- [O3] Làm tay phần cổ điển của Shor cho N = 15 và N = 21.

## 2. Dữ kiện có nguồn (Dùng cho slide `source`)
- [F54] "Biến đổi Fourier lượng tử trên $N = 2^n$ chiều là ma trận unitary $N\times N$ có mọi phần tử cùng độ lớn $1/\sqrt N$; với $N = 2$ nó chính là Hadamard. Các hệ số Fourier chỉ nằm trong biên độ, không được ghi ra ở đâu cả." — Nguồn: S1 @ Sec. 4.4 [p. 41-44] [Khóa học]
- [F55] "Mạch QFT trên n qubit áp tối đa n cổng lên mỗi qubit nên dùng tối đa $n^2$ cổng, phần lớn là cổng pha có điều khiển." — Nguồn: S1 @ Sec. 4.5 [p. 45] [Khóa học]
- [F56] "Ước lượng pha: với $U|\psi\rangle = e^{2\pi i\phi}|\psi\rangle$, thuật toán dùng các lũy thừa $U^{2^j}$ có điều khiển và QFT ngược để ước lượng $\phi$; muốn sai số $\pm\varepsilon$ thì cần $\lceil\log(1/\varepsilon)\rceil$ bit." — Nguồn: S1 @ Sec. 4.6 [p. 45-46] [Khóa học]
- [F57] "Shor quy phân tích thừa số về tìm chu kỳ: chọn x ngẫu nhiên nguyên tố cùng nhau với N, tìm chu kỳ r của $x^a \bmod N$; nếu r chẵn và $x^{r/2}\not\equiv -1$ thì $\gcd(x^{r/2}\pm1, N)$ cho ước thật của N." — Nguồn: S1 @ Sec. 5.2 [p. 49-50] [Khóa học]
- [F58] "Phần lượng tử của Shor cho một số gần với $c/r$; phân số liên tục (continued fractions) khôi phục r từ số đó, và ước tìm được kiểm tra lại hiệu quả." — Nguồn: S1 @ Sec. 5.3-5.4 [p. 50-53] [Khóa học]

## 3. Hiểu lầm -> Phương án nhiễu cho Quiz
### Hiểu lầm 1: "QFT tính Fourier của dữ liệu nhanh hơn FFT."
- **Nguyên nhân hiểu sai:** Hệ số chỉ nằm trong biên độ; muốn đọc $2^n$ hệ số phải đo rất nhiều lần.
- **Bản chất đúng:** Nói QFT là bước bên trong thuật toán (QPE, Shor), không phải công cụ xử lý dữ liệu.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "QFT tính Fourier của dữ liệu nhanh hơn FFT." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 2: "Quên đảo thứ tự qubit cuối mạch, hoặc nhầm dấu pha giữa QFT và $QFT^\dagger$."
- **Nguyên nhân hiểu sai:** Kết quả bị đảo bit hoặc QPE ra sai pha.
- **Bản chất đúng:** So với Statevector trên 2 qubit và kiểm $QFT^\dagger QFT = I$ bằng `Operator`.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Quên đảo thứ tự qubit cuối mạch, hoặc nhầm dấu pha giữa QFT và $QFT^\dagger$." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

### Hiểu lầm 3: "Shor đã phá được RSA trong thực tế."
- **Nguyên nhân hiểu sai:** Cần máy lượng tử chịu lỗi quy mô lớn; các thí nghiệm hiện có chỉ phân tích số rất nhỏ.
- **Bản chất đúng:** Phân biệt kết quả lý thuyết (thời gian đa thức) với năng lực phần cứng hiện tại.
- **Gợi ý phương án nhiễu (distractor):** Đưa quan niệm sai "Shor đã phá được RSA trong thực tế." vào làm đáp án bẫy trong câu hỏi quiz trắc nghiệm.

## 4. Thực hành & Dự đoán (Predict-then-Run)
- **Khởi động (15'):** Tính tay $QFT|1\rangle$ trên 2 qubit, kiểm bằng Statevector (chú ý thứ tự qubit).
  - *DoD:* 4 biên độ khớp: $\tfrac12(|0\rangle + i|1\rangle - |2\rangle - i|3\rangle)$.
- **Cốt lõi (45'):** Kata 189-192, 194-196, 205, 209, 210; kiểm $QFT^\dagger QFT = I$; thí nghiệm QPE với U = T và t = 2, 3, 4 (dự đoán trước khi chạy); làm tay Shor cho N = 15, x = 7.
  - *DoD:* 10 kata pass; bảng dự đoán và kết quả QPE; một trang tính Shor.
- **Thử thách (30'):** Kata 193, 197-204, 206-208, 211; Shor tay cho N = 21, x = 2.
  - *DoD:* Ít nhất 6 kata thử thách pass; trang tính N = 21 đúng hai ước.
*(Lưu ý: Không viết code giải bài tập ở đây; chỉ đưa ra ý tưởng slide bài tập và tiêu chuẩn hoàn thành DoD)*

## 5. Neo trí nhớ gợi ý (Memory Anchors)
- **Memory Palace (Lâu đài ký ức):** Đặt các bước thực thi tuần tự tại các vị trí quen thuộc trong nhà (Cửa chính -> Phòng khách -> Bàn làm việc -> Giá sách).
- **Picture Anchors (Hình ảnh trực quan):** Biểu tượng cụ thể cho các khái niệm trừu tượng (ví dụ: cái phích cắm cho MCP, cái cân cho token budget).
- **Analogy (Ẩn dụ):** So sánh cơ chế với đời sống thực tế và chỉ rõ ranh giới mà phép ẩn dụ không còn đúng.
- **Mnemonic:** Câu khẩu hiệu hoặc từ khóa tóm lược nguyên tắc bất biến.

## 6. Trang vở gợi ý (Notebook: 4-8 dòng chép tay)
```text
1. QFT, ước lượng pha và phác thảo Shor: QFT và ước lượng pha (QPE) là động cơ của thuật toán Shor; đây là phần toán nặng nhất khóa.
2. $QFT|j\rangle = \tfrac{1}{\sqrt N}\sum_k \omega^{jk}|k\rangle$ với $N = 2^n$, $\omega = e^{2\pi i/N}$; mọi phần tử có độ lớn $1/\sqrt N$, và với N = 2 thì QFT chính là H. Hệ số Fourier chỉ nằm trong biên độ, không được ghi ra ở đâu.
3. Mạch QFT áp tối đa n cổng lên mỗi qubit, tổng tối đa $n^2$ cổng (H và pha có điều khiển), cộng một bước đảo thứ tự qubit ở cuối.
4. Quy tắc: Nói QFT là bước bên trong thuật toán (QPE, Shor), không phải công cụ xử lý dữ liệu.
5. Checkpoint: 10 kata lõi pass; thí nghiệm QPE có bảng dự đoán.
```

## 7. Tự kiểm tra (Quiz / Flashcards)
1. (remember) $QFT|0\dots0\rangle$ bằng gì?
   - *Đáp án:* Chồng chập đều của mọi trạng thái cơ sở.
2. (predict) QPE với U = S, trạng thái riêng $|1\rangle$, t = 2: kết quả?
   - *Đáp án:* $\phi = 1/4$, $2^2\phi = 1$: ra j = 1 ở mọi shot.
3. (explain) Vì sao Shor cần tính $U^{2^k}$ hiệu quả?
   - *Đáp án:* Nếu không, mạch QPE dài theo hàm mũ; bình phương lặp cho mạch đa thức theo số bit của N.
4. (apply) N = 21, x = 2: chu kỳ r và hai ước?
   - *Đáp án:* Lũy thừa 2, 4, 8, 16, 11, 1 nên r = 6; $2^3 = 8 \not\equiv 20$; $\gcd(7, 21) = 7$, $\gcd(9, 21) = 3$.
5. (apply) N = 15, x = 7, QPE cho pha 0.5: làm gì tiếp?
   - *Đáp án:* Phân số liên tục cho 1/2, ứng viên r = 2; $7^2 \bmod 15 = 4 \ne 1$ nên 2 chỉ là ước của r: thử bội (r = 4) hoặc chạy lại.

## 8. Code liên quan (Materials)
- **Thuật ngữ: QFT và phase estimation** (5 phút) path: `docs/thuat-ngu.md` 
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **Watrous, bài Phase estimation and factoring** (90 phút)  url: https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/introduction
  - Gợi ý slide: dùng slide `code` (hoặc `split` kèm `code`) với `file` và các dòng cốt lõi `lines`. Mira chưa chạy được ngôn ngữ này: slide `predict` phải trích chính hàm quyết định kết quả (không chỉ hàm gọi nó) và nêu các đầu vào trong câu hỏi; nếu mỗi đầu vào đi một nhánh khác nhau, thêm ngay sau đó một slide `code` có mỗi bước là một đầu vào, tô đúng các dòng nó chạy qua (lấy từ lần chạy thật, ví dụ bản sao của hàm có in ra ở mỗi nhánh).
- **de Wolf, Lecture Notes, Sec. 4.4-4.6 và chương 5** (60 phút)  url: https://arxiv.org/abs/1907.09415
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
