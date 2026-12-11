# Lộ trình Quantum Computing từ số 0 (phiên bản 3.0, cập nhật 2026-12-11)

> Người biết Python và toán phổ thông, sau khóa học, tính tay được trạng thái và xác suất đo của mạch 1-3 qubit, có simulator state-vector tự viết (qsim) khớp Qiskit, cài đặt và giải thích được superdense coding, teleportation, Deutsch-Jozsa, Bernstein-Vazirani, Grover, QFT, ước lượng pha, làm tay phần cổ điển của Shor cho N = 15, và mô phỏng được nhiễu cùng mã sửa lỗi bit-flip.. File: `Roadmaps/ROADMAP.md`. Nguồn sự thật (source of truth): Watrous, Understanding Quantum Information and Computation (IBM Quantum Learning, arXiv:2507.11536), de Wolf, Quantum Computing: Lecture Notes (arXiv:1907.09415), Qiskit SDK documentation (quantum.cloud.ibm.com/docs), Bộ bài katas/ (Qiskit-QuantumKatas, Apache-2.0) và qsim/test_qsim.py trong thư mục này.

## Mục lục

- [1. Cách dùng lộ trình này](#1-cách-dùng-lộ-trình-này)
- [2. Bức tranh toàn cảnh](#2-bức-tranh-toàn-cảnh)
- [3. Trạng thái hiện tại và lịch](#3-trạng-thái-hiện-tại-và-lịch)
- [4. Các module](#4-các-module)
- [5. Ôn tập giãn cách và ôn xen kẽ](#5-ôn-tập-giãn-cách-và-ôn-xen-kẽ)
- [6. Dự án tổng hợp](#6-dự-án-tổng-hợp)
- [7. Sổ lỗi và cách hỏi DeepTutor](#7-sổ-lỗi-và-cách-hỏi-deeptutor)
- [8. Tài liệu cũ trong thư mục này](#8-tài-liệu-cũ-trong-thư-mục-này)
- [9. Theo dõi tiến độ](#9-theo-dõi-tiến-độ)
- [10. Nguồn tham khảo](#10-nguồn-tham-khảo)

## 1. Cách dùng lộ trình này

**Nhãn:** **[Khóa học]** có trong video hoặc tài liệu chính thức; **[Mở rộng]** không có trong video, nguồn ngoài đã kiểm tra; **(chưa xác minh)** chưa kiểm chứng được, đừng coi là sự thật.

**Vòng lặp một module:** (1) tự chấm 0-2 từng dòng "Đầu ra"; (2) xem đoạn video/tài liệu, đối chiếu lời tiếng Anh trong transcript; (3) đọc "Kiến thức cốt lõi": mô hình tư duy trước, API sau; (4) predict-then-run (dự đoán rồi mới chạy): ghi dự đoán trước mọi lệnh, chỗ lệch là chỗ đáng học; (5) thực hành 3 tầng trong time box, lên tầng khi đạt DoD (Definition of Done: tiêu chí hoàn thành kiểm tra được); (6) viết câu trả lời rồi mới mở "Đáp án"; câu sai -> Sổ lỗi (mục 7) -> lịch ôn (mục 5).

**Buổi 60 phút:** 0-5 ôn câu đến hạn; 5-15 video/tài liệu; 15-50 thực hành một tầng (kẹt quá 15 phút thì hỏi DeepTutor, mục 7); 50-57 tự kiểm tra, Sổ lỗi; 57-60 ghi điểm dừng và việc kế tiếp. **Buổi 30 phút:** 5 phút ôn + một việc nhỏ (một tài liệu hoặc tầng Khởi động). Buổi lab có thể 90 phút.

## 2. Bức tranh toàn cảnh

### 2.1 Năng lực đầu ra

1. Tính tay trạng thái và xác suất đo của mạch 1-3 qubit (số phức, vector, ma trận, tích tensor, quy tắc Born), rồi kiểm bằng Statevector. (Kiểm tra: Đúng ít nhất 8/10 câu tính tay ở buổi ôn xen kẽ, mỗi câu có số liệu khớp Statevector.)
2. Tự viết simulator state-vector qsim bằng NumPy theo cách ghép cặp biên độ, khớp Qiskit trên mạch ngẫu nhiên. (Kiểm tra: python -m pytest qsim/test_qsim.py -q báo 39 passed.)
3. Cài bằng Qiskit và giải thích được superdense coding, teleportation, Deutsch-Jozsa, Bernstein-Vazirani, Grover, QFT và ước lượng pha; làm tay phần cổ điển của Shor cho N = 15. (Kiểm tra: Các kata lõi của M6-M9 pass trong katas/qk.py, kèm bảng dự đoán và kết quả cho DJ, Grover và QPE, và một trang tính Shor N = 15 làm tay.)
4. Mô phỏng nhiễu bằng Aer, giải thích mã lặp 3 qubit (mã hóa, đo syndrome, sửa, giải mã) và tỉ lệ lỗi logic. (Kiểm tra: Bảng nhiễu 3 cấu hình có dự đoán trước khi chạy và các kata lõi QEC của M10 pass.)
5. Chạy trọn quy trình Qiskit: transpile cho backend giả lập, SamplerV2, EstimatorV2, và trình bày một thuật toán từ đầu đến cuối. (Kiểm tra: Notebook Dự án 2 chạy lại được từ đầu, có bảng dự đoán và kết quả lý tưởng và có nhiễu, kèm một trang phân tích.)

### 2.2 Bản đồ module

```mermaid
flowchart TD
    M1["M1 - Toán nền: số phức, vector, ma trận, tích tensor"] --> M2["M2 - Qubit, biên độ và phép đo"]
    M2["M2 - Qubit, biên độ và phép đo"] --> M3["M3 - Cổng 1 qubit và quả cầu Bloch"]
    M3["M3 - Cổng 1 qubit và quả cầu Bloch"] --> M4["M4 - Hệ nhiều qubit và vướng víu"]
    M4["M4 - Hệ nhiều qubit và vướng víu"] --> M5["M5 - Mô hình mạch và Qiskit cơ bản"]
    M5["M5 - Mô hình mạch và Qiskit cơ bản"] --> M6["M6 - Giao thức: superdense coding và teleportation"]
    M5["M5 - Mô hình mạch và Qiskit cơ bản"] --> M7["M7 - Oracle, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani"]
    M7["M7 - Oracle, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani"] --> M8["M8 - Thuật toán Grover"]
    M7["M7 - Oracle, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani"] --> M9["M9 - QFT, ước lượng pha và phác thảo Shor"]
    M6["M6 - Giao thức: superdense coding và teleportation"] --> M10["M10 - Nhiễu và nhập môn sửa lỗi lượng tử"]
    M8["M8 - Thuật toán Grover"] --> M11["M11 - Chạy mạch trong Qiskit: transpile, primitives, backend giả lập"]
    M9["M9 - QFT, ước lượng pha và phác thảo Shor"] --> M11["M11 - Chạy mạch trong Qiskit: transpile, primitives, backend giả lập"]
    M10["M10 - Nhiễu và nhập môn sửa lỗi lượng tử"] --> M11["M11 - Chạy mạch trong Qiskit: transpile, primitives, backend giả lập"]
```

### 2.3 Kiến thức nền cần có

Python cơ bản (hàm, list, NumPy mức nhập môn), lượng giác (sin, cos, radian), số nhị phân và phép XOR. Không cần vật lý. Chưa có các phần này thì học **Bài 0 (Chuẩn bị: toán và Python tối thiểu)** trong khóa học `05_Slides/quantum-computing-zero-to-hero/`: bài này dạy lại từ đầu cả năm công cụ, có code ví dụ chạy từng dòng. Kata 001-004 và test Mốc 1-4 của qsim chỉ cần NumPy; từ kata 005 và ở Mốc 5 cần qiskit và qiskit-aer: cài theo mục "Cài môi trường" trong README.md của thư mục này (venv đặt trên ổ C:, không đặt trên SSD exFAT).

**Tự kiểm tra nhanh** (sai từ 2 câu thì học Bài 0 trước khi vào M1; slide 2 của bài M1a hỏi lại đúng 5 câu này)
1. $\cos(\pi/4)$ bằng bao nhiêu?
2. Số 6 viết bằng 3 bit là gì? Bit số 1 (đếm từ phải, bắt đầu từ 0) bằng mấy?
3. $1 \oplus 1 \oplus 0$ bằng mấy?
4. `np.array([[0, 1], [1, 0]]) @ np.array([1, 0])` cho gì?
5. $\log_2 1024$ bằng mấy?

<details><summary>Đáp án</summary>

1. $\sqrt2/2 \approx 0.7071$.
2. `110`; bit số 1 bằng 1.
3. 0.
4. `array([0, 1])`.
5. 10. Sai từ hai câu trở lên thì học Bài 0 (khoảng 25 phút) trước M1.

</details>

### 2.4 Ngân sách thời gian

Tổng cộng khoảng 55 giờ: 11 module (47 giờ), Dự án 2 (3 giờ), 5 buổi ôn xen kẽ (khoảng 4 giờ) và 1 giờ cài môi trường. Với 3 giờ/tuần là khoảng 19-20 tuần; học ít giờ hơn thì giãn lịch, không bỏ module. Môn đang tạm dừng nên chưa có lịch theo ngày.

## 3. Trạng thái hiện tại và lịch

### 3.1 Bạn đang ở đây

Tạm dừng có chủ đích từ 2026-11-29, chưa xếp lịch. Điều kiện mở lại (Roadmaps/MASTER_ROADMAP.md của hub): GCI đã xong và Machine Learning Module 10 xong ít nhất M3, hoặc người học tăng được ngân sách giờ. Lúc dừng: 0/350 kata; qsim chưa bắt đầu (39 test đang chờ); máy chưa cài qiskit; phase0 h_test.py, giao_thoa.py, bell_test.py đã chạy. Khi mở lại: xếp lịch vào khung giờ thật (polaris_schedule), rồi bắt đầu bài slide 01a.

### 3.2 Lịch theo tuần

Chưa xếp lịch: môn đang tạm dừng có chủ đích. Khi mở lại, lịch được xếp vào khung giờ thật của bạn (polaris_schedule), trừ ngày bận và hạn P0 của các môn khác, rồi ghi vào bảng này. Nhịp tham khảo: một module 3 giờ chiếm khoảng một tuần, module 5-6 giờ chiếm khoảng hai tuần, mỗi buổi ôn xen kẽ chen vào ngay sau checkpoint tương ứng.

## 4. Các module

### Module M1 - Toán nền: số phức, vector, ma trận, tích tensor (ước lượng: 4 giờ)

**Vì sao học:** Mọi phép tính trong khóa là nhân một ma trận phức nhỏ với một vector rồi lấy bình phương độ lớn. Thiếu nền này thì kata thành đoán mò.

**Đầu ra (làm được sau module):**
- [O1] Chuyển $a+bi \leftrightarrow re^{i\varphi}$, tính $|z|$, $\arg z$, $\bar z$ không cần máy.
- [O1] Tính tích trong có liên hợp, chuẩn hóa vector phức, kiểm tra $U^\dagger U = I$.
- [O1] Tính tay tích tensor của vector và ma trận 2×2, khớp `np.kron`.
- [O2] Khởi tạo trạng thái $|0\dots0\rangle$ trong qsim (TODO 1.5) qua test khoi_tao.

**Kiến thức cốt lõi**
- **[Khóa học]** Mô hình tư duy: trạng thái là vector cột số phức có chuẩn bằng 1; cổng là ma trận unitary, giữ nguyên chuẩn, nên trạng thái sau cổng vẫn là trạng thái hợp lệ.
- **[Khóa học]** Số phức: $z = a+bi = re^{i\varphi}$ với $r = \sqrt{a^2+b^2}$, $|z|^2 = z\bar z$, $e^{i\varphi} = \cos\varphi + i\sin\varphi$. Nhân với $e^{i\varphi}$ là quay mà không đổi độ dài: pha không hiện trong xác suất nhưng quyết định giao thoa. Trong Python số ảo viết `1j`.
- **[Khóa học]** Tích trong lấy liên hợp vector thứ nhất: $\langle u|v\rangle = \sum_k \bar u_k v_k$. Với $u = (1, i)/\sqrt2$ và $v = (1, -i)/\sqrt2$ thì $\langle u|v\rangle = 0$ (trực giao); quên liên hợp sẽ ra 1. `np.vdot(u, v)` có liên hợp, `u @ v` thì không.
- **[Khóa học]** Ma trận: mạch "A rồi B" là ma trận $BA$ (cổng áp trước đứng bên phải). $U^\dagger$ là chuyển vị liên hợp; unitary nghĩa là $U^\dagger U = I$ nên mọi cổng đảo ngược được bằng $U^\dagger$.
- **[Khóa học]** Tích tensor ghép hai hệ: $(a, b)\otimes(c, d) = (ac, ad, bc, bd)$ và $(A\otimes B)(|u\rangle\otimes|v\rangle) = A|u\rangle\otimes B|v\rangle$. n qubit cần $2^n$ biên độ, đúng là mảng `state` của qsim. $(1, 0, 0, 1)/\sqrt2$ không viết được thành một tích: đó là mầm của vướng víu.

**Hiểu lầm và lỗi hay gặp:**
- "Dùng `u @ v` làm tích trong của vector phức." -> Dùng `np.vdot(u, v)`; kiểm bằng cách tính $\langle v|v\rangle$ và xem có ra số thực dương không.
- "Mạch "A rồi B" có ma trận $AB$." -> Viết ma trận tổng theo thứ tự ngược với thứ tự đọc mạch, rồi thử tay trên $|0\rangle$.
- "`np.kron(A, B)` và `np.kron(B, A)` như nhau." -> Ghi quy ước thứ tự trước khi tính (docs/ky-hieu-toan.md mục 5) và kiểm bằng một trạng thái bất đối xứng như $|0\rangle\otimes|1\rangle$.

**Tài liệu**
- Ký hiệu toán mục 1-5 và thuật ngữ Việt-Anh (25 phút) - Đọc cùng docs/thuat-ngu.md, chỉ phần toán nền
- [3Blue1Brown, Essence of linear algebra, chương 1-4 và 9](https://www.3blue1brown.com/lessons/vectors) (60 phút) - Lấy trực giác về vector, ma trận, tích vô hướng; không thay cho tính tay
- [Watrous, Lesson 1 Single systems, Sec. 1.1-1.2](https://arxiv.org/abs/2507.11536) (35 phút) - Đọc định nghĩa vector trạng thái và ma trận unitary (trang 17-23)

**Thực hành**
- Khởi động (20 phút): Dự đoán trên giấy rồi kiểm bằng Python: $|3+4i|$, $\arg(i)$, $(1+i)(1-i)$, $e^{i\pi/2}$, chuẩn hóa $(1, i)$.. DoD: 5/5 dự đoán ghi trước và khớp kết quả Python..
- Cốt lõi (100 phút): Kata 001-004 (chỉ cần NumPy) bằng `python katas/qk.py run N`; tính tay $|0\rangle\otimes|+\rangle$ và $H\otimes I$ rồi so với `np.kron`; điền TODO 1.5 của qsim.. DoD: 4 kata pass; `python -m pytest qsim/test_qsim.py -k khoi_tao -q` báo 1 passed; hai phép tính tensor khớp..
- Thử thách (15 phút): Chứng minh trong vài dòng rằng $\|Uv\| = \|v\|$ với mọi unitary U.. DoD: Lập luận dùng $U^\dagger U = I$ và được DeepTutor xác nhận..

**Tự kiểm tra**
1. (Áp dụng) $|1-i|$ và $\arg(1-i)$ bằng bao nhiêu?
2. (Giải thích) Vì sao tích trong phải liên hợp vector thứ nhất?
3. (Dự đoán) Dự đoán `np.kron([1, 0], [0, 1])`.
4. (Áp dụng) Đo 1000 lần một trạng thái có $p(0) = 0.5$, ra 530 lần '0': có đáng ngờ không? 600 lần thì sao?
5. (Nhớ) Mạch A rồi B rồi C có ma trận tổng là gì?

<details><summary>Đáp án</summary>

1. $\sqrt2$ và $-\pi/4$.
2. Để $\langle v|v\rangle = \sum_k |v_k|^2$ là số thực không âm; không liên hợp thì $(1, i)$ có "độ dài bình phương" $1 + i^2 = 0$.
3. `[0, 1, 0, 0]`, tức $|01\rangle$.
4. Độ lệch chuẩn khoảng $\sqrt{1000 \cdot 0.25} \approx 16$. 530 lệch 1.9 lần độ lệch chuẩn, bình thường; 600 lệch 6.3 lần, gần như chắc chắn có vấn đề.
5. $CBA$.

</details>

**Checkpoint:** [ ] Kata 001-004 và qsim `-k khoi_tao` pass; hai phép tính tensor tay khớp `np.kron`.; [ ] Đúng ít nhất 4/5 câu tự kiểm tra mà không mở đáp án.

### Module M2 - Qubit, biên độ và phép đo (ước lượng: 3 giờ)

**Vì sao học:** Biên độ có dấu và pha nên triệt tiêu được nhau (giao thoa), xác suất thì không. Mọi tăng tốc lượng tử về sau dựa vào khác biệt này.

**Đầu ra (làm được sau module):**
- [O1] Kiểm tra chuẩn hóa của $\alpha|0\rangle + \beta|1\rangle$ và tính xác suất đo bằng quy tắc Born.
- [O1] Giải thích bằng phép tính vì sao "H, H" trả về $|0\rangle$ còn "H, đo, H" cho 50/50.
- [O2] Cài `probabilities()` và `sample()` của qsim (TODO 4.1-4.2), thử tay với trạng thái 25/75.

**Kiến thức cốt lõi**
- **[Khóa học]** Qubit là vector biên độ phức $(\alpha, \beta)$ với $|\alpha|^2 + |\beta|^2 = 1$. Quy tắc Born: đo theo cơ sở chuẩn cho 0 với xác suất $|\alpha|^2$ và 1 với xác suất $|\beta|^2$.
- **[Khóa học]** Sau khi đo ra a, trạng thái trở thành $|a\rangle$: đo lại ngay cho cùng kết quả, và mọi giao thoa giữa hai nhánh mất đi.
- **[Khóa học]** Giao thoa: $H|0\rangle = (|0\rangle + |1\rangle)/\sqrt2$ cho 50/50, nhưng áp H lần nữa thì hai đường tới $|1\rangle$ có biên độ $+\tfrac12$ và $-\tfrac12$ triệt tiêu, còn lại $|0\rangle$. Tung đồng xu hai lần vẫn 50/50 vì xác suất không âm, không trừ nhau được.
- **[Khóa học]** Pha toàn cục $e^{i\gamma}|\psi\rangle$ không phân biệt được bằng bất kỳ phép đo nào; pha tương đối thì có: $|+\rangle$ và $|-\rangle$ cùng cho 50/50 theo cơ sở chuẩn, nhưng sau một cổng H thì $|+\rangle$ cho 0, $|-\rangle$ cho 1.
- **[Khóa học]** Máy thật chỉ cho counts (số lần mỗi chuỗi bit xuất hiện qua nhiều shots) qua Sampler; vector trạng thái chỉ đọc được trong mô phỏng.

**Hiểu lầm và lỗi hay gặp:**
- "Chồng chập là "vừa 0 vừa 1"." -> Mô tả bằng biên độ: hai đường có dấu ngược nhau triệt tiêu, đó là điều xác suất cổ điển không làm được.
- "Chồng chập chỉ là ta chưa biết, như đồng xu bị che." -> So hai mạch ở tầng Thử thách và giải thích chênh lệch bằng biên độ.
- "Counts là xác suất chính xác." -> Ghi dự đoán kèm sai số $\sqrt{Np(1-p)}$ trước khi chạy.

**Tài liệu**
- phase0: thuc_hanh_tuong_tac.py chương 1, 3, 5; h_test.py; giao_thoa.py (30 phút) - Không cần Qiskit; mạch C của giao_thoa.py cho thấy giao thoa biến mất khi đo xen giữa
- [Quantum Country, Quantum computing for the very curious, Part I](https://quantum.country/qcvc) (35 phút) - Phần "The state of a qubit"; có câu hỏi ôn chèn trong bài
- [Watrous, Lesson 1 Single systems, Sec. 1.2 Quantum information](https://arxiv.org/abs/2507.11536) (30 phút) - Trang 21-26: quy tắc Born, ví dụ H rồi T rồi H

**Thực hành**
- Khởi động (25 phút): Cài venv và qiskit theo README (mục Cài môi trường); trước khi chạy `phase0/h_test.py`, ghi dự đoán số đếm kèm sai số.. DoD: `import qiskit, qiskit_aer` in đúng phiên bản đã ghim; số đếm thật nằm trong ±3 độ lệch chuẩn của dự đoán..
- Cốt lõi (60 phút): Kata 005, 006, 062, 063 (với 063: đo xong bạn biết qubit ở đâu; nếu ra 1 thì cần làm gì?); rồi TODO 4.1 `probabilities()` và 4.2 `sample()` của qsim, thử tay: `s = QSim(1); s.state = np.array([0.5, 0.75**0.5], dtype=complex); s.sample(20000, seed=7)`.. DoD: 4 kata pass; tần suất '1' trong khoảng $0.75 \pm 0.01$; giải thích được ký tự phải nhất của chuỗi là qubit 0..
- Thử thách (20 phút): Chạy "H, H, đo" và "H, đo, H, đo" mỗi mạch 1000 shots; giải thích chênh lệch bằng biên độ trong 5 câu.. DoD: Hai histogram và 5 câu giải thích có nhắc tới triệt tiêu biên độ..

**Tự kiểm tra**
1. (Áp dụng) Trạng thái $\tfrac{\sqrt3}{2}|0\rangle - \tfrac{i}{2}|1\rangle$: P(0), P(1)?
2. (Dự đoán) Dự đoán 1000 shots cho "H, H, đo" và cho lần đo cuối của "H, đo, H, đo".
3. (Giải thích) $|1\rangle$ và $-|1\rangle$ có phân biệt được bằng thí nghiệm nào không? $|+\rangle$ và $|-\rangle$ thì sao?
4. (Áp dụng) $(|0\rangle + i|1\rangle)/\sqrt2$, áp H rồi đo: P(0)?
5. (Nhớ) Với p = 0.5 và 100 shots, độ lệch chuẩn của số đếm là bao nhiêu?

<details><summary>Đáp án</summary>

1. 3/4 và 1/4 ($|-i/2|^2 = 1/4$).
2. Khoảng 1000 lần '0' (simulator lý tưởng cho đúng 1000); lần sau khoảng 500/500.
3. Không, chúng chỉ khác pha toàn cục. Có: áp H rồi đo.
4. $H|\psi\rangle = \tfrac12[(1+i)|0\rangle + (1-i)|1\rangle]$ nên $P(0) = |1+i|^2/4 = 1/2$.
5. $\sqrt{100 \cdot 0.5 \cdot 0.5} = 5$, tức khoảng $50 \pm 5$.

</details>

**Checkpoint:** [ ] Kata 005, 006, 062, 063 pass; `sample()` qua phép thử 25/75; xong `thuc_hanh_tuong_tac.py` chương 1, 3, 5.; [ ] Giải thích "H, H" và "H, đo, H" mà không nhìn ghi chú.

### Module M3 - Cổng 1 qubit và quả cầu Bloch (ước lượng: 5 giờ)

**Vì sao học:** Mọi thuật toán là chuỗi cổng 1 qubit xen với CNOT. Biết mỗi cổng làm gì với biên độ và pha là nắm một nửa việc đọc mạch.

**Đầu ra (làm được sau module):**
- [O1] Viết ma trận X, Y, Z, H, S, T, $R_x$, $R_y$, $R_z$, áp tay lên $|0\rangle$, $|1\rangle$, $|\pm\rangle$ và đổi trạng thái sang tọa độ Bloch.
- [O1] Chứng minh $HZH = X$; kiểm tra $S^2 = Z$, $T^2 = S$, $R_x(\pi) = -iX$.
- [O2] Cài qsim Mốc 1-2 (ma trận cổng, `apply_1q` bằng ghép cặp biên độ) với 15 test xanh.

**Kiến thức cốt lõi**
- **[Mở rộng]** Quả cầu Bloch: bỏ pha toàn cục, mọi trạng thái 1 qubit là $\cos\tfrac\theta2|0\rangle + e^{i\varphi}\sin\tfrac\theta2|1\rangle$, tức điểm $(\sin\theta\cos\varphi, \sin\theta\sin\varphi, \cos\theta)$. $|\pm\rangle$ nằm ở $\pm x$, $(|0\rangle \pm i|1\rangle)/\sqrt2$ ở $\pm y$. Góc chia đôi vì $|0\rangle$ và $|1\rangle$ trực giao nhưng nằm ở hai cực đối nhau.
- **[Khóa học]** Bộ cổng cơ bản: Pauli X (lật bit), Z (lật pha), Y; Hadamard H; cổng pha $P(\theta) = \operatorname{diag}(1, e^{i\theta})$ với $Z = P(\pi)$, $S = P(\pi/2)$, $T = P(\pi/4)$, nên $S^2 = Z$ và $T^2 = S$.
- **[Khóa học]** Đẳng thức đổi cơ sở: $HXH = Z$ và $HZH = X$, tức lật bit trong cơ sở X là lật pha trong cơ sở Z. Mẹo này được dùng lại ở mọi thuật toán phía sau.
- **[Mở rộng]** Cổng quay $R_a(\theta) = e^{-i\theta\sigma_a/2} = \cos\tfrac\theta2 I - i\sin\tfrac\theta2\sigma_a$ quay quả cầu một góc $\theta$ quanh trục a; ví dụ $R_y(\theta)|0\rangle = \cos\tfrac\theta2|0\rangle + \sin\tfrac\theta2|1\rangle$, nên tạo $|+\rangle$ cần $R_y(\pi/2)$.
- **[Khóa học]** Qiskit định nghĩa $R_z(\lambda) = \operatorname{diag}(e^{-i\lambda/2}, e^{i\lambda/2})$, khác $P(\lambda)$ đúng một pha toàn cục. Riêng lẻ thì không quan sát được, nhưng khi cổng được điều khiển thì pha đó thành pha tương đối. Test Mốc 1 của qsim kiểm `rz(pi) = -1j*Z`, nên viết sai dạng sẽ fail ngay ở Mốc 1.
- **[Khóa học]** Ghép cặp biên độ (Mốc 2): áp U lên qubit t chỉ trộn các cặp chỉ số (i, i + $2^t$) với bit t của i bằng 0; mỗi cặp được nhân với U như vector 2 chiều. n = 2, t = 0 cho cặp (0,1), (2,3); t = 1 cho (0,2), (1,3). Có $2^{n-1}$ cặp nên mỗi cổng tốn $O(2^n)$; test 15 qubit bắt cách dựng ma trận đầy đủ.

**Hiểu lầm và lỗi hay gặp:**
- "$R_z(\theta) = \operatorname{diag}(1, e^{i\theta})$." -> Dùng $\operatorname{diag}(e^{-i\theta/2}, e^{i\theta/2})$; `test_moc1_cong_quay` báo sai `rz(pi)` nếu viết nhầm.
- "Dùng $R_y(\pi/4)$ để tạo $|+\rangle$." -> Dùng $R_y(\pi/2)$; nhận ra lỗi khi kết quả khoảng 85/15 thay vì 50/50.
- "Z không làm gì vì xác suất đo không đổi." -> Thêm H sau Z: kết quả đổi hẳn.
- "Trong `apply_1q`, ghi đè `state[i]` rồi mới tính `state[j]`, hoặc dựng ma trận $2^n\times2^n$." -> Đọc cả hai biên độ ra biến tạm trước; test giữ chuẩn hóa và test 15 qubit bắt cả hai lỗi (docs/faq-loi-hay-gap.md mục C).

**Tài liệu**
- Bảng tra cổng mục 1, 3-5 và qsim/README.md (25 phút) - Ma trận cổng, đẳng thức, đo theo cơ sở khác
- Phòng lab tương tác: Bloch Explorer và Pairwise Lab (20 phút) - Dự đoán vị trí trên quả cầu trước khi bấm cổng
- [Quantum Country, Quantum computing for the very curious, Part II](https://quantum.country/qcvc) (50 phút) - Phần "Introducing quantum logic gates"
- [de Wolf, Lecture Notes, Sec. 1.3-1.4](https://arxiv.org/abs/1907.09415) (20 phút) - Trang 19-23: cổng 1 qubit, bài tập 3 ($HXH = Z$)

**Thực hành**
- Khởi động (20 phút): Tính tay $X|+\rangle$, $Z|+\rangle$, $H|-\rangle$, $S|+\rangle$, $HZH$, $T^2$; kiểm bằng NumPy.. DoD: 6/6 khớp..
- Cốt lõi (165 phút): Kata 007-010, 012, 014, 016-020, 022, 064 (rải trong 3 buổi); rồi qsim TODO 1.1-1.4 và 2.1. Câu hỏi dẫn cho 012 và 019: viết $R_x(\theta)|0\rangle$ và $R_y(\theta)|0\rangle$ ra biên độ rồi so với đề, góc phải bằng bao nhiêu theo $\alpha$?. DoD: 13 kata pass; `python -m pytest qsim/test_qsim.py -k "moc1 or moc2" -q` báo 15 passed..
- Thử thách (45 phút): Kata 011, 013, 015, 021, 065; tìm trục quay Bloch của H từ $HXH = Z$ và $HYH = -Y$.. DoD: 5 kata pass và trục quay của H được nêu kèm lập luận..

**Tự kiểm tra**
1. (Dự đoán) Dự đoán xác suất đo của $HSH|0\rangle$.
2. (Giải thích) $R_x(\pi/2)|0\rangle$ nằm đâu trên quả cầu, và vì sao không phải $|+\rangle$?
3. (Giải thích) Khi nào khác biệt giữa $R_z(\lambda)$ và $P(\lambda)$ có hậu quả?
4. (Áp dụng) qsim với n = 3, cổng trên qubit t = 1: liệt kê các cặp chỉ số.
5. (Áp dụng) Chứng minh $HZH = X$.

<details><summary>Đáp án</summary>

1. $HSH|0\rangle = \tfrac12[(1+i)|0\rangle + (1-i)|1\rangle]$: 50/50 dù có ba cổng.
2. $(|0\rangle - i|1\rangle)/\sqrt2$, điểm (0, -1, 0): quay quanh trục x đưa cực bắc về -y, không về +x.
3. Khi cổng được điều khiển: pha $e^{-i\lambda/2}$ chỉ áp lên nhánh control = 1 nên thành pha tương đối.
4. (0,2), (1,3), (4,6), (5,7).
5. $HZ = \tfrac{1}{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$; nhân tiếp với H được $\tfrac12\begin{pmatrix}0&2\\2&0\end{pmatrix} = X$.

</details>

**Checkpoint:** [ ] 13 kata lõi pass; qsim Mốc 1-2: 15 passed.; [ ] Giải thích miệng trong 2 phút vì sao ghép cặp là $O(2^n)$.

### Module M4 - Hệ nhiều qubit và vướng víu (ước lượng: 6 giờ)

**Vì sao học:** Năng lực tính toán và những hiện tượng lạ chỉ xuất hiện từ 2 qubit trở lên: không gian $2^n$ chiều và những trạng thái không tách được thành từng qubit.

**Đầu ra (làm được sau module):**
- [O1] Đọc chuỗi kết quả theo quy ước Qiskit (qubit 0 là ký tự phải nhất); dựng 4 trạng thái Bell và GHZ.
- [O1] Kiểm tra trạng thái 2 qubit có tách được không; tính trạng thái sau khi đo một qubit.
- [O2] qsim Mốc 1-4 xanh (26 test): CNOT, CZ, SWAP và đo.

**Kiến thức cốt lõi**
- **[Khóa học]** Trạng thái tích: mỗi qubit có trạng thái riêng. Vướng víu: vector trạng thái không viết được thành tích tensor; tương quan nằm trong biên độ chung, không nằm trong từng qubit.
- **[Khóa học]** Quy ước Qiskit là little-endian: chỉ số $= \sum_k q_k 2^k$, chuỗi kết quả viết $q_{n-1}\dots q_0$, nên `qc.x(0)` trên 2 qubit cho '01'. qsim dùng cùng quy ước. Nhiều đề kata (gốc Q#) dùng thứ tự mảng: đề 067 ghi $|10\rangle$ nghĩa là `qs[0]` = 1. Ghi quy ước vào comment trước khi code mọi kata nhiều qubit.
- **[Khóa học]** CNOT: $|c, t\rangle \mapsto |c, t\oplus c\rangle$; CZ đổi dấu khi cả hai qubit bằng 1. qsim cài CNOT bằng cách hoán đổi mỗi cặp đúng một lần. H trên $q_0$ rồi CX(0,1) biến $|00\rangle$ thành $|\Phi^+\rangle = (|00\rangle + |11\rangle)/\sqrt2$; bốn trạng thái Bell lập thành một cơ sở.
- **[Khóa học]** Phép thử tách được cho 2 qubit: trạng thái là tích khi và chỉ khi $\alpha_{00}\alpha_{11} = \alpha_{01}\alpha_{10}$ (ma trận biên độ 2×2 có hạng 1). $|\Phi^+\rangle$ cho $1/2 \ne 0$ nên vướng víu; $|+\rangle|+\rangle$ chồng chập nhưng không vướng víu.
- **[Khóa học]** Đo một phần: xác suất $q_0$ ra 1 là tổng bình phương biên độ có $q_0 = 1$; sau đó giữ các số hạng đó rồi chuẩn hóa lại. Không truyền tin: Alice đo hay không, xác suất Bob ra 0 không đổi; tương quan chỉ lộ khi hai người so bản ghi qua kênh cổ điển.

**Hiểu lầm và lỗi hay gặp:**
- "Đọc '01' là $q_0 = 0$, hoặc code theo chuỗi Qiskit khi đề dùng thứ tự `qs[0]` trước." -> Thử thêm một trạng thái bất đối xứng như $|0\rangle\otimes|-\rangle$ trước khi tin kết quả.
- "Đo qubit này làm qubit kia đổi ngay, nên gửi tin được." -> Tính xác suất Bob ra 0 trong cả hai trường hợp và so sánh.
- "CNOT sao chép bit nên sao chép được qubit." -> So hai vector trạng thái bằng Statevector.
- "Trong qsim, `cx` đổi mọi cặp có bit control bằng 1." -> Chỉ đổi khi bit t của i bằng 0; đối chiếu bảng độ lệch trong qsim/README.md.

**Tài liệu**
- Ký hiệu toán mục 5-6, bảng tra cổng mục 2, phase0/bell_test.py, thuc_hanh_tuong_tac.py chương 4 (35 phút) - bell_test.py chỉ in phần thực của biên độ, đủ cho trạng thái Bell
- [Watrous, Lesson 2 Multiple systems](https://arxiv.org/abs/2507.11536) (75 phút) - Trang 35-60: tích tensor, Bell, đo một phần
- [Qiskit, Bit ordering in the Qiskit SDK](https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering) (15 phút) - Đọc cả phần hình mạch và chuỗi kết quả

**Thực hành**
- Khởi động (20 phút): Tính tay CNOT (control $q_0$) trên $|+\rangle_{q_0}|0\rangle_{q_1}$; áp phép thử tách được cho 3 trạng thái tự chọn; kiểm bằng Statevector.. DoD: 3/3 khớp..
- Cốt lõi (215 phút): Kata 023-031, 033, 039, 043, 046-048, 066, 067, 073 (rải trong 4 tuần); rồi qsim TODO 3.1-3.3 và 4.3.. DoD: 18 kata pass; `python -m pytest qsim/test_qsim.py -k moc -q` báo 26 passed..
- Thử thách (90 phút): Kata 035-038, 040, 049-061 (W state ở 060-061), 080-087 (đo chung nhiều qubit).. DoD: Ít nhất 10 kata thử thách pass..

**Tự kiểm tra**
1. (Dự đoán) `qc = QuantumCircuit(3); qc.x(1); qc.measure_all()`: chuỗi kết quả là gì?
2. (Áp dụng) $(|00\rangle + |01\rangle - |10\rangle - |11\rangle)/2$ có vướng víu không?
3. (Giải thích) Alice, Bob giữ $|\Phi^+\rangle$, Alice đo được 1: Bob đang có gì? Bob có biết Alice đã đo không?
4. (Áp dụng) Đo $q_0$ của $(|00\rangle + |01\rangle + |11\rangle)/\sqrt3$: xác suất ra 1 và trạng thái sau đó?
5. (Dự đoán) Dự đoán counts của "H(0), CX(0,1), H(0), H(1), đo".

<details><summary>Đáp án</summary>

1. '010'.
2. Không: $\alpha_{00}\alpha_{11} = -1/4 = \alpha_{01}\alpha_{10}$; đó là $|-\rangle_{q_1}|+\rangle_{q_0}$.
3. $|1\rangle$. Không: thiếu tin nhắn của Alice thì Bob vẫn thấy 50/50.
4. 2/3; trạng thái $|+\rangle_{q_1}|1\rangle_{q_0}$.
5. $|\Phi^+\rangle = (|{+}{+}\rangle + |{-}{-}\rangle)/\sqrt2$ nên sau hai cổng H được lại $(|00\rangle + |11\rangle)/\sqrt2$: khoảng 50% '00', 50% '11'.

</details>

**Checkpoint:** [ ] 18 kata lõi pass; qsim `-k moc`: 26 passed.; [ ] Trình bày phép tính không truyền tin mà không nhìn.

### Module M5 - Mô hình mạch và Qiskit cơ bản (ước lượng: 3 giờ)

**Vì sao học:** Thuật toán được viết bằng mạch. Cần đọc mạch, biến đổi mạch tương đương, và kiểm chứng độc lập: qsim đối chiếu với Qiskit.

**Đầu ra (làm được sau module):**
- [O1] Viết ma trận tổng của mạch 2 qubit nhỏ và kiểm $CZ = (I\otimes H)\,CX\,(I\otimes H)$ bằng tay và bằng `Operator.equiv`.
- [O2] qsim đạt 39/39, gồm 13 test so với Qiskit trên mạch ngẫu nhiên.
- [O3] Tính XOR, AND bằng CNOT và Toffoli; giải thích vì sao phải gỡ qubit phụ.

**Kiến thức cốt lõi**
- **[Khóa học]** Mạch đọc từ trái sang phải; cổng bên trái thực hiện trước, nên ma trận tổng nhân theo thứ tự ngược lại.
- **[Khóa học]** Tập {H, T, CNOT} là phổ dụng theo nghĩa xấp xỉ: mọi unitary xấp xỉ được tùy ý tốt, với chi phí chỉ tăng theo $\mathrm{polylog}(1/\varepsilon)$.
- **[Khóa học]** Tính toán khả nghịch: Toffoli với dây đích bắt đầu ở 0 tính AND, nên mọi hàm cổ điển f viết được thành $|x\rangle|y\rangle \mapsto |x\rangle|y\oplus f(x)\rangle$. Qubit phụ giữ kết quả trung gian phải được gỡ bằng cách chạy ngược phần mạch đã tính; nếu không, chúng vướng víu với đầu vào và phá giao thoa ở M7.
- **[Khóa học]** Qiskit tối thiểu: `Statevector(qc)` cho mạch không có phép đo; `Operator(qc)` cho ma trận của mạch. `Operator(a) == Operator(b)` so từng phần tử nên báo khác khi chỉ lệch pha toàn cục; `Operator(a).equiv(Operator(b))` bỏ qua pha toàn cục.
- **[Khóa học]** Mốc 5 so qsim với Statevector trên mạch ngẫu nhiên: lệch cỡ sai số máy là đúng; lệch lớn thường do sai endian; chỉ lệch dấu hoặc pha thường do cổng quay.

**Hiểu lầm và lỗi hay gặp:**
- "Nhân ma trận theo thứ tự đọc mạch." -> Cổng áp trước đứng bên phải; thử tay trên một trạng thái cơ sở.
- "Gọi Statevector trên mạch có `measure`, hoặc nghĩ `qc.draw()` cùng thứ tự với chuỗi kết quả." -> Bỏ phép đo khi lấy Statevector; đọc docs/ky-hieu-toan.md mục 6.
- "Hai vector chỉ khác pha toàn cục bị coi là khác nhau." -> So $|\langle\varphi|\psi\rangle|$ hoặc dùng `Operator.equiv`.

**Tài liệu**
- Ký hiệu toán mục 8, FAQ lỗi hay gặp mục B và C (20 phút) - API Qiskit 2.x đã bị xóa (execute, BasicAer, c_if)
- [Watrous, Lesson 3 Quantum circuits, Sec. 3.1-3.2](https://arxiv.org/abs/2507.11536) (50 phút) - Trang 70-87
- [de Wolf, Lecture Notes, Sec. 2.1-2.2](https://arxiv.org/abs/1907.09415) (25 phút) - Trang 27-29: mạch, tập cổng phổ dụng
- [Qiskit, Operator class: so sánh toán tử](https://quantum.cloud.ibm.com/docs/en/guides/operator-class) (10 phút) - Chỉ mục so sánh `==` và `equiv`

**Thực hành**
- Khởi động (15 phút): Dự đoán rồi kiểm bằng `Operator.equiv`: $CZ = H_t\,CX\,H_t$; CX(0,1) kẹp giữa H trên cả hai qubit bằng CX(1,0).. DoD: Cả hai True, có phép tính tay cho đẳng thức đầu..
- Cốt lõi (60 phút): `python -m pytest qsim/test_qsim.py -q` (cần Qiskit) cho tới khi xanh hết; rồi kata 240, 252, 255, 256, 257.. DoD: 39 passed và 5 kata pass..
- Thử thách (60 phút): Kata 241-251, 253-254 (phân biệt các unitary), 258-261 (bộ cộng nhiều bit).. DoD: Ít nhất 6 kata thử thách pass..

**Tự kiểm tra**
1. (Áp dụng) Mạch "H trên $q_0$, CX(0,1), H trên $q_0$": viết ma trận tổng theo đúng thứ tự.
2. (Dự đoán) Dự đoán chuỗi kết quả của `x(0)`, `swap(0, 1)`, `measure_all()` trên 2 qubit.
3. (Giải thích) Vì sao oracle phải gỡ qubit phụ?
4. (Giải thích) Đã qua Mốc 1-4, Mốc 5 còn bắt được lỗi gì?
5. (Áp dụng) Vector trạng thái 30 qubit (complex128) tốn bao nhiêu bộ nhớ?

<details><summary>Đáp án</summary>

1. $H_0\,CX_{0\to1}\,H_0$ (cổng áp trước đứng bên phải; ở đây hai đầu đều là $H_0$).
2. '10'.
3. Qubit phụ còn giữ thông tin về x thì các nhánh x phân biệt được, giống như đã bị đo, nên không giao thoa.
4. Lỗi chỉ lộ khi trộn nhiều cổng trên nhiều qubit: sai endian, sai dạng $R_z$, nhầm control và target; và nó so với một bản cài độc lập.
5. $2^{30} \times 16$ byte = 16 GiB, khoảng 17 GB.

</details>

**Checkpoint:** [ ] qsim 39/39; kata 240, 252, 255-257 pass.; [ ] Hai đẳng thức mạch kiểm bằng tay và bằng `Operator.equiv`.

### Module M6 - Giao thức: superdense coding và teleportation (ước lượng: 4 giờ)

**Vì sao học:** Hai giao thức đầu tiên dùng vướng víu như một tài nguyên tiêu hao, đồng thời luyện mạch 3 qubit có đo giữa chừng và điều khiển cổ điển.

**Đầu ra (làm được sau module):**
- [O3] Nêu đúng tài nguyên: superdense coding dùng 1 e-bit và gửi 1 qubit để truyền 2 bit cổ điển; teleportation dùng 1 e-bit và 2 bit cổ điển để chuyển 1 trạng thái qubit.
- [O3] Viết trạng thái 3 qubit của teleportation theo cơ sở Bell và suy ra phép sửa của Bob.
- [O1] Chứng minh định lý không sao chép và giải thích vì sao teleportation không nhanh hơn ánh sáng.

**Kiến thức cốt lõi**
- **[Khóa học]** Không sao chép: không có unitary nào biến $|\psi\rangle|0\rangle$ thành $|\psi\rangle|\psi\rangle$ với mọi $\psi$. Lấy tích trong cho hai trạng thái $\psi$, $\varphi$ được $\langle\varphi|\psi\rangle = \langle\varphi|\psi\rangle^2$, chỉ đúng khi tích trong bằng 0 hoặc 1. CNOT sao chép được trạng thái cơ sở nhưng không sao chép được $|+\rangle$.
- **[Khóa học]** Superdense coding: Alice áp I, X, Z, hoặc Z rồi X lên nửa cặp $|\Phi^+\rangle$ của mình để được một trong 4 trạng thái Bell trực giao, rồi gửi qubit đó; Bob phân biệt chắc chắn bằng phép đo Bell. Hai bit cổ điển đi qua một qubit, với chi phí một e-bit chia sẻ trước.
- **[Khóa học]** Teleportation (thứ tự M, A, B; M chứa $\alpha|0\rangle + \beta|1\rangle$; A, B giữ $|\Phi^+\rangle$): viết lại theo cơ sở Bell của (M, A) được bốn nhánh, mỗi nhánh xác suất 1/4 không phụ thuộc $\alpha, \beta$; qubit của Bob là $|\psi\rangle$ bị tác động bởi I, Z, X hoặc XZ. Việc của bạn: lập bảng "2 bit → cổng Bob áp" cho đúng mạch đo bạn dùng.
- **[Khóa học]** Không nhanh hơn ánh sáng và không sao chép: trước khi nhận 2 bit, thống kê phía Bob như nhau với mọi $\psi$; phép đo của Alice phá trạng thái của M, nên qubit được di chuyển chứ không được nhân bản.
- **[Khóa học]** Kata 102 quy định Alice trả về bộ hai bit: bit thứ nhất là kết quả đo qubit thông điệp, bit thứ hai là kết quả đo qubit của Alice. Trong Qiskit 2.x, điều khiển cổ điển viết bằng `with qc.if_test((clbit, 1)):`.
- **[Khóa học]** Mở rộng, trò chơi CHSH: chiến lược cổ điển thắng tối đa $3/4$; chiến lược dùng một e-bit thắng với xác suất $\cos^2(\pi/8) \approx 0.854$.

**Hiểu lầm và lỗi hay gặp:**
- "Teleportation chuyển thông tin tức thời." -> Tính phân bố kết quả của Bob khi chưa có 2 bit.
- "Superdense coding nén 2 bit vào 1 qubit miễn phí." -> Đếm tài nguyên ở cả hai phía: 1 e-bit + 1 qubit gửi đi.
- "Đổi chỗ bit của M và bit của A cũng được." -> Theo đúng thứ tự của đề kata 102: bit thứ nhất là kết quả đo qubit thông điệp.
- "Sửa theo thứ tự Z rồi X thay vì X rồi Z là sai hẳn." -> Nếu test fail, xem test có so cả pha toàn cục không trước khi đổi logic.

**Tài liệu**
- phase0/bell_test.py và thuật ngữ: teleportation, superdense coding, no-cloning (15 phút) - Đọc các dòng thuật ngữ liên quan
- [Watrous, Lesson 4 Entanglement in action, Sec. 4.1-4.2](https://arxiv.org/abs/2507.11536) (60 phút) - Trang 99-110; Sec. 4.3 CHSH là tùy chọn
- [Quantum Country, How quantum teleportation works](https://quantum.country/teleportation) (45 phút) - Có mục về truyền tin nhanh hơn ánh sáng
- [de Wolf, Lecture Notes, Sec. 1.5](https://arxiv.org/abs/1907.09415) (15 phút) - Trang 22-23

**Thực hành**
- Khởi động (20 phút): Che công thức, tự viết lại phân tích teleportation theo cơ sở Bell, rồi kiểm bằng Statevector với $\alpha = \cos 0.3$, $\beta = \sin 0.3$.. DoD: 4 nhánh, mỗi nhánh xác suất 1/4..
- Cốt lõi (85 phút): Kata 115-118; điền bảng 4 dòng "2 bit → cổng Bob áp"; rồi kata 101-104.. DoD: 8 kata pass; bảng được DeepTutor xác nhận..
- Thử thách (60 phút): Kata 107, 108 (entanglement swapping), 112, 120-129 (BB84), 312-319 (CHSH: mô phỏng 10 000 lượt).. DoD: Tỉ lệ thắng lượng tử mô phỏng nằm trong $0.854 \pm 0.01$..

**Tự kiểm tra**
1. (Nhớ) Kê tài nguyên của hai giao thức.
2. (Áp dụng) Kết quả đo Bell là $|\Phi^-\rangle$: Bob đang có gì, sửa bằng cổng nào?
3. (Giải thích) Vì sao kết quả đo của Alice không tiết lộ gì về $\alpha, \beta$?
4. (Dự đoán) Dự đoán: superdense coding gửi "11", 1000 shots trên simulator lý tưởng.
5. (Áp dụng) Entanglement swapping: A-B và B'-C mỗi cặp giữ $|\Phi^+\rangle$; B đo Bell trên (B, B') rồi gửi 2 bit cho C. A và C ra sao?

<details><summary>Đáp án</summary>

1. Superdense: 1 e-bit và 1 qubit gửi đi để truyền 2 bit. Teleportation: 1 e-bit và 2 bit cổ điển để chuyển 1 trạng thái qubit.
2. $\alpha|0\rangle - \beta|1\rangle = Z|\psi\rangle$; sửa bằng Z.
3. Mỗi kết quả có xác suất 1/4 với mọi $\alpha, \beta$.
4. Cùng một chuỗi 2 bit ở cả 1000 shots (thứ tự ký tự tùy cách nối qubit với bit cổ điển).
5. Sau khi C áp phép sửa Pauli, A và C ở $|\Phi^+\rangle$ dù chưa từng tương tác.

</details>

**Checkpoint:** [ ] 8 kata lõi pass.; [ ] Tự viết phân tích theo cơ sở Bell và giải thích "không nhanh hơn ánh sáng" mà không nhìn.

### Module M7 - Oracle, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani (ước lượng: 5 giờ)

**Vì sao học:** Mô hình truy vấn (đếm số lần gọi hộp đen f) cho thấy rõ nhất giao thoa tạo ra lợi thế; phase kickback được dùng lại trong Grover, ước lượng pha và Shor.

**Đầu ra (làm được sau module):**
- [O3] Phân biệt marking oracle $|x\rangle|y\rangle \mapsto |x\rangle|y\oplus f(x)\rangle$ và phase oracle $|x\rangle \mapsto (-1)^{f(x)}|x\rangle$; chuyển loại đầu sang loại sau bằng qubit đích ở $|-\rangle$.
- [O3] Cài DJ và BV với 1 lần gọi oracle, phân tích bằng $H^{\otimes n}|x\rangle = 2^{-n/2}\sum_z (-1)^{x\cdot z}|z\rangle$.
- [O3] So sánh trung thực với thuật toán cổ điển tất định và ngẫu nhiên.

**Kiến thức cốt lõi**
- **[Khóa học]** Phase kickback: với qubit đích ở $|-\rangle$, $U_f|x\rangle|-\rangle = (-1)^{f(x)}|x\rangle|-\rangle$. Qubit đích không đổi, dấu nằm ở thanh ghi đầu vào.
- **[Khóa học]** Deutsch-Jozsa: $|0^n\rangle$ qua $H^{\otimes n}$, một truy vấn pha, rồi $H^{\otimes n}$ và đo. Biên độ của $|0\dots0\rangle$ là $2^{-n}\sum_x (-1)^{f(x)}$: bằng $\pm1$ khi f hằng, bằng 0 khi f cân bằng.
- **[Khóa học]** So sánh trung thực: thuật toán cổ điển tất định cần $2^{n-1}+1$ truy vấn ở trường hợp xấu nhất, nhưng thuật toán ngẫu nhiên chỉ cần vài truy vấn để đúng với xác suất cao. DJ là ví dụ tách biệt, không phải bài toán thực tế.
- **[Khóa học]** Bernstein-Vazirani: với $f(x) = s\cdot x \bmod 2$, cùng mạch DJ cho đúng chuỗi s sau một truy vấn, còn thuật toán cổ điển cần ít nhất n truy vấn.
- **[Khóa học]** Tách biệt theo hàm mũ kể cả với thuật toán ngẫu nhiên là thuật toán Simon (tùy chọn).
- **[Khóa học]** Không phải "thử mọi đáp án song song": sau oracle, phép đo chỉ cho một x ngẫu nhiên. Thông tin về tính chất toàn cục của f nằm trong pha, và tầng H cuối sắp xếp giao thoa để đáp án có biên độ lớn.

**Hiểu lầm và lỗi hay gặp:**
- "Để qubit đích ở $|0\rangle$ thay vì $|-\rangle$." -> Chuẩn bị $|-\rangle$ bằng X rồi H; nhận ra lỗi khi DJ không còn cho kết quả chắc chắn.
- "Quên tầng H cuối, hoặc đọc ngược bit của s trong BV." -> Thử s bất đối xứng như 110.
- "DJ cho tăng tốc theo hàm mũ so với mọi thuật toán cổ điển." -> Nói rõ so với thuật toán tất định; ví dụ tách biệt thật sự là Simon.

**Tài liệu**
- Ký hiệu toán mục 7 và thuật ngữ phần oracle (10 phút) - Tích vô hướng bit $x\cdot z$
- [Watrous, Lesson 5 Quantum query algorithms](https://arxiv.org/abs/2507.11536) (90 phút) - Trang 131-150: mô hình truy vấn, Deutsch, DJ, BV, Simon; chia 2 buổi
- [de Wolf, Lecture Notes, Sec. 2.3-2.4](https://arxiv.org/abs/1907.09415) (30 phút) - Chương 3 nếu làm Thử thách Simon

**Thực hành**
- Khởi động (15 phút): Tính tay $H^{\otimes2}|01\rangle$ (4 biên độ kèm dấu, ghi rõ quy ước thứ tự); kiểm bằng Statevector.. DoD: Khớp dấu cả 4 biên độ..
- Cốt lõi (155 phút): Kata 096, 130-133, 149-151, 153, 157, 158, 160; rồi chạy DJ của bạn trên 3 oracle (một hằng, hai cân bằng), 1000 shots mỗi oracle, ghi dự đoán trước.. DoD: 12 kata pass; bảng dự đoán và kết quả cho 3 oracle..
- Thử thách (90 phút): Kata 134-146 (marking oracle), 152, 154-156, 161-163, Simon 164-170.. DoD: Ít nhất 8 kata thử thách pass, có Simon..

**Tự kiểm tra**
1. (Áp dụng) Viết phép tính phase kickback khi f(x) = 1.
2. (Dự đoán) DJ với n = 3, f cân bằng: xác suất đo ra 000?
3. (Giải thích) Sao không đo ngay sau oracle để biết f?
4. (Áp dụng) Nếu qubit đích bắt đầu ở $|0\rangle$, tính P(0...0) sau DJ cho f hằng và cho f cân bằng.
5. (Áp dụng) $f(x) = x_0 \oplus x_2$ trên 3 bit là hằng hay cân bằng? DJ cho kết quả gì?

<details><summary>Đáp án</summary>

1. $|x\rangle(|1\rangle - |0\rangle)/\sqrt2 = -|x\rangle|-\rangle$.
2. 0.
3. Phép đo cho một x ngẫu nhiên; thông tin về f nằm trong pha, đo trực tiếp thì mất.
4. Trạng thái là $\sum_x |x\rangle|f(x)\rangle/\sqrt N$; f hằng cho 1, f cân bằng cho 1/2: một lần chạy không còn phân biệt chắc chắn.
5. Cân bằng (đó là $s\cdot x$ với s = 101); DJ ra đúng chuỗi 101, không ra toàn 0.

</details>

**Checkpoint:** [ ] 12 kata lõi pass; bảng DJ trên 3 oracle.; [ ] Suy ra công thức biên độ của DJ mà không nhìn.

### Module M8 - Thuật toán Grover (ước lượng: 4 giờ)

**Vì sao học:** Ví dụ rõ nhất của khuếch đại biên độ: tìm kiếm không cấu trúc với cỡ $\sqrt N$ truy vấn thay vì cỡ N.

**Đầu ra (làm được sau module):**
- [O3] Giải thích mỗi vòng Grover là phép quay góc $2\theta$ với $\sin\theta = \sqrt{t/N}$; xác suất sau k vòng là $\sin^2((2k+1)\theta)$.
- [O3] Cài oracle pha, diffuser, vòng lặp Grover; vẽ xác suất theo k cạnh đường lý thuyết.

**Kiến thức cốt lõi**
- **[Khóa học]** Trạng thái đều $|U\rangle = \sin\theta|G\rangle + \cos\theta|B\rangle$ với $\theta = \arcsin\sqrt{t/N}$. Mỗi vòng Grover là tích của hai phép phản xạ (oracle đổi dấu phần tử đánh dấu; diffuser phản xạ quanh $|U\rangle$), tức một phép quay góc $2\theta$.
- **[Khóa học]** Sau k vòng, xác suất thấy lời giải là $P_k = \sin^2((2k+1)\theta)$. N = 4, t = 1: $\theta = 30°$, một vòng đưa $3\theta = 90°$, xác suất bằng 1. N = 8, t = 1: k = 1, 2, 3 cho khoảng 0.781, 0.945, 0.330. $P_k$ tuần hoàn: quá số vòng tối ưu thì giảm, rồi tăng lại ở các vòng sau với chi phí thêm truy vấn.
- **[Khóa học]** Mỗi vòng dùng một truy vấn và $O(\log N)$ cổng khác; cả thuật toán cần cỡ $\sqrt N$ truy vấn, và mọi thuật toán lượng tử cho bài OR cần $\Omega(\sqrt N)$ truy vấn, nên Grover tối ưu về số truy vấn.
- **[Khóa học]** Grover là trường hợp riêng của khuếch đại biên độ, áp cho thuật toán $H^{\otimes n}$ có xác suất thành công $t/N$.

**Hiểu lầm và lỗi hay gặp:**
- "Càng nhiều vòng càng tốt." -> Chọn k nhỏ nhất làm $(2k+1)\theta$ gần $90°$ nhất.
- "Grover tăng tốc theo hàm mũ." -> So số truy vấn với N = $2^{40}$: khoảng $2^{39}$ so với khoảng $8.2\times10^5$.
- "Phản xạ quanh $|0\dots0\rangle$ là đủ làm diffuser." -> Diffuser là $H^{\otimes n}(2|0\rangle\langle0| - I)H^{\otimes n}$; nhận ra lỗi khi xác suất không tăng sau một vòng.

**Tài liệu**
- FAQ: Grover chạy đúng với 1 vòng nhưng sai với nhiều vòng (5 phút) - Một mục ngắn
- [Quantum Country, How the quantum search algorithm works](https://quantum.country/search) (50 phút) - Hình học của phép quay
- [de Wolf, Lecture Notes, Sec. 7.1-7.3](https://arxiv.org/abs/1907.09415) (30 phút) - Trang 65-69
- [Watrous, bài Grover's algorithm (IBM Quantum Learning)](https://quantum.cloud.ibm.com/learning/courses/fundamentals-of-quantum-algorithms) (45 phút) - Phần chọn số vòng và Qiskit implementation
- Phòng lab tương tác: Grover Simulator (10 phút) - Kéo k và quan sát $P_k$ tăng, giảm rồi tăng lại

**Thực hành**
- Khởi động (15 phút): Làm lại ví dụ N = 4 (đánh dấu $|11\rangle$) bằng tay: oracle rồi đảo quanh trung bình; kiểm bằng Statevector.. DoD: Khớp (0, 0, 0, 1)..
- Cốt lõi (85 phút): Kata 095, 171, 172, 175-178; rồi thí nghiệm 3 qubit, 1 phần tử đánh dấu, k = 0..5, mỗi k 2000 shots; vẽ P(thành công) theo k cạnh đường $\sin^2((2k+1)\theta)$.. DoD: 7 kata pass; đồ thị đạt cực đại ở k = 2 (khoảng 0.945)..
- Thử thách (60 phút): Kata 173, 174, 179-188 (giải SAT bằng Grover); dự đoán rồi mô phỏng N = 8, t = 2.. DoD: Ít nhất 6 kata thử thách pass; dự đoán N = 8, t = 2 khớp mô phỏng..

**Tự kiểm tra**
1. (Áp dụng) N = 16, t = 1: số vòng tối ưu và xác suất thành công?
2. (Giải thích) Vì sao riêng oracle không làm đổi xác suất đo?
3. (Dự đoán) Dự đoán N = 8, t = 1, k = 3 và giải thích.
4. (Áp dụng) N = $2^{40}$, t = 1: số truy vấn cổ điển trung bình và số truy vấn của Grover?
5. (Áp dụng) N = 8, t = 2: số vòng tối ưu và xác suất?

<details><summary>Đáp án</summary>

1. $\theta = \arcsin(1/4) \approx 14.48°$; k = 3 cho $\sin^2(7\theta) \approx 0.961$.
2. Nó chỉ đổi dấu một biên độ, độ lớn không đổi.
3. Khoảng 0.33: $7\theta \approx 145°$ đã quay quá $90°$.
4. Khoảng $2^{39}$ (hơn 500 tỉ) so với $\tfrac\pi4 \cdot 2^{20} \approx 8.2\times10^5$.
5. $\sin\theta = 1/2$, $\theta = 30°$: k = 1 cho xác suất 1.

</details>

**Checkpoint:** [ ] 7 kata lõi pass; đồ thị P(k) có đường lý thuyết.; [ ] Giải thích hình học của phép quay trong 2 phút.

### Module M9 - QFT, ước lượng pha và phác thảo Shor (ước lượng: 6 giờ)

**Vì sao học:** QFT và ước lượng pha (QPE) là động cơ của thuật toán Shor; đây là phần toán nặng nhất khóa.

**Đầu ra (làm được sau module):**
- [O3] Tính tay QFT trên 1-2 qubit, giải thích vì sao mạch chỉ cần $O(n^2)$ cổng.
- [O3] Giải thích QPE và dự đoán phân bố kết quả khi pha không biểu diễn đúng bằng t bit.
- [O3] Làm tay phần cổ điển của Shor cho N = 15 và N = 21.

**Kiến thức cốt lõi**
- **[Khóa học]** $QFT|j\rangle = \tfrac{1}{\sqrt N}\sum_k \omega^{jk}|k\rangle$ với $N = 2^n$, $\omega = e^{2\pi i/N}$; mọi phần tử có độ lớn $1/\sqrt N$, và với N = 2 thì QFT chính là H. Hệ số Fourier chỉ nằm trong biên độ, không được ghi ra ở đâu.
- **[Khóa học]** Mạch QFT áp tối đa n cổng lên mỗi qubit, tổng tối đa $n^2$ cổng (H và pha có điều khiển), cộng một bước đảo thứ tự qubit ở cuối.
- **[Khóa học]** QPE: với $U|\psi\rangle = e^{2\pi i\phi}|\psi\rangle$, thanh ghi đếm điều khiển các lũy thừa $U^{2^j}$ (kickback), rồi $QFT^\dagger$ cho xấp xỉ t bit của $\phi$. Ví dụ U = T, trạng thái riêng $|1\rangle$, $\phi = 1/8$: t = 3 cho j = 1 chắc chắn; t = 2 chia chủ yếu giữa j = 0 và j = 1 (mỗi giá trị khoảng 0.43).
- **[Khóa học]** Shor quy phân tích thừa số về tìm chu kỳ: chọn x nguyên tố cùng nhau với N, tìm chu kỳ r của $x^a \bmod N$; nếu r chẵn và $x^{r/2} \not\equiv -1$ thì $\gcd(x^{r/2} \pm 1, N)$ cho ước thật. N = 15, x = 7: lũy thừa 7, 4, 13, 1 nên r = 4, $\gcd(48, 15) = 3$, $\gcd(50, 15) = 5$.
- **[Khóa học]** Phần lượng tử chỉ cho một số gần $c/r$; phân số liên tục khôi phục r, và ước tìm được kiểm lại bằng phép chia thông thường.

**Hiểu lầm và lỗi hay gặp:**
- "QFT tính Fourier của dữ liệu nhanh hơn FFT." -> Nói QFT là bước bên trong thuật toán (QPE, Shor), không phải công cụ xử lý dữ liệu.
- "Quên đảo thứ tự qubit cuối mạch, hoặc nhầm dấu pha giữa QFT và $QFT^\dagger$." -> So với Statevector trên 2 qubit và kiểm $QFT^\dagger QFT = I$ bằng `Operator`.
- "Shor đã phá được RSA trong thực tế." -> Phân biệt kết quả lý thuyết (thời gian đa thức) với năng lực phần cứng hiện tại.

**Tài liệu**
- Thuật ngữ: QFT và phase estimation (5 phút) - Hai dòng thuật ngữ
- [Watrous, bài Phase estimation and factoring](https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/introduction) (90 phút) - Chia 2 buổi
- [de Wolf, Lecture Notes, Sec. 4.4-4.6 và chương 5](https://arxiv.org/abs/1907.09415) (60 phút) - Trang 41-53

**Thực hành**
- Khởi động (15 phút): Tính tay $QFT|1\rangle$ trên 2 qubit, kiểm bằng Statevector (chú ý thứ tự qubit).. DoD: 4 biên độ khớp: $\tfrac12(|0\rangle + i|1\rangle - |2\rangle - i|3\rangle)$..
- Cốt lõi (190 phút): Kata 189-192, 194-196, 205, 209, 210; kiểm $QFT^\dagger QFT = I$; thí nghiệm QPE với U = T và t = 2, 3, 4 (dự đoán trước khi chạy); làm tay Shor cho N = 15, x = 7.. DoD: 10 kata pass; bảng dự đoán và kết quả QPE; một trang tính Shor..
- Thử thách (90 phút): Kata 193, 197-204, 206-208, 211; Shor tay cho N = 21, x = 2.. DoD: Ít nhất 6 kata thử thách pass; trang tính N = 21 đúng hai ước..

**Tự kiểm tra**
1. (Nhớ) $QFT|0\dots0\rangle$ bằng gì?
2. (Dự đoán) QPE với U = S, trạng thái riêng $|1\rangle$, t = 2: kết quả?
3. (Giải thích) Vì sao Shor cần tính $U^{2^k}$ hiệu quả?
4. (Áp dụng) N = 21, x = 2: chu kỳ r và hai ước?
5. (Áp dụng) N = 15, x = 7, QPE cho pha 0.5: làm gì tiếp?

<details><summary>Đáp án</summary>

1. Chồng chập đều của mọi trạng thái cơ sở.
2. $\phi = 1/4$, $2^2\phi = 1$: ra j = 1 ở mọi shot.
3. Nếu không, mạch QPE dài theo hàm mũ; bình phương lặp cho mạch đa thức theo số bit của N.
4. Lũy thừa 2, 4, 8, 16, 11, 1 nên r = 6; $2^3 = 8 \not\equiv 20$; $\gcd(7, 21) = 7$, $\gcd(9, 21) = 3$.
5. Phân số liên tục cho 1/2, ứng viên r = 2; $7^2 \bmod 15 = 4 \ne 1$ nên 2 chỉ là ước của r: thử bội (r = 4) hoặc chạy lại.

</details>

**Checkpoint:** [ ] 10 kata lõi pass; thí nghiệm QPE có bảng dự đoán.; [ ] Làm tay Shor N = 15 mà không nhìn.

### Module M10 - Nhiễu và nhập môn sửa lỗi lượng tử (ước lượng: 4 giờ)

**Vì sao học:** Máy thật có nhiễu; không hiểu nguồn lỗi và ý tưởng sửa lỗi lượng tử thì không đọc đúng được kết quả phần cứng nào.

**Đầu ra (làm được sau module):**
- [O4] Mô phỏng lỗi depolarizing và lỗi đọc bằng `NoiseModel` của Aer, có dự đoán trước khi chạy.
- [O4] Giải thích mã lặp 3 qubit: mã hóa, đo syndrome không làm sập thông tin, sửa, giải mã; tính $P_L = 3p^2 - 2p^3$.
- [O4] Giải thích vì sao mã bit-flip không chống được lỗi Z và mã Shor ghép hai lớp ra sao.

**Kiến thức cốt lõi**
- **[Mở rộng]** Không sao chép được nên mã lặp lượng tử không tạo ba bản sao: $\alpha|0\rangle + \beta|1\rangle$ được mã hóa thành trạng thái vướng víu $\alpha|000\rangle + \beta|111\rangle$, rồi phép đo syndrome tìm qubit bị lật.
- **[Mở rộng]** Lỗi lật độc lập xác suất p trên mỗi qubit: thủ tục sửa đúng khi có không hoặc một lần lật, sai khi có từ hai lần, nên $P_L = 3p^2(1-p) + p^3 = 3p^2 - 2p^3$. Với riêng mã này, $P_L < p$ khi và chỉ khi $p < 1/2$.
- **[Khóa học]** Syndrome theo đề kata 342, $(q_0\oplus q_1, q_1\oplus q_2)$: (0,0) không lỗi; (1,0) lỗi ở $q_0$; (1,1) lỗi ở $q_1$; (0,1) lỗi ở $q_2$. $|000\rangle$ và $|111\rangle$ có cùng tính chẵn lẻ nên phép đo không lộ $\alpha, \beta$.
- **[Mở rộng]** Mã phase-flip là mã bit-flip trong cơ sở Hadamard; mã Shor lồng hai lớp, chống được lỗi X, Z hoặc cả hai trên một qubit.
- **[Mở rộng]** Định lý ngưỡng: khi tỉ lệ lỗi vật lý dưới một ngưỡng, ghép tầng mã làm lỗi logic nhỏ tùy ý; trên ngưỡng thì thêm qubit lại tệ hơn.
- **[Khóa học]** Aer: `depolarizing_error(p, n)` gắn vào cổng bằng `add_all_qubit_quantum_error`; `ReadoutError` nhận ma trận xác suất kết quả ghi nhận; `NoiseModel.from_backend` lấy tham số từ một backend giả lập.

**Hiểu lầm và lỗi hay gặp:**
- "Mã hóa thành $(\alpha|0\rangle + \beta|1\rangle)^{\otimes3}$, tức ba bản sao." -> Mạch mã hóa chỉ có CNOT nên chỉ tạo được $\alpha|000\rangle + \beta|111\rangle$.
- "Đo trực tiếp qubit dữ liệu để tìm lỗi." -> Đo tính chẵn lẻ qua qubit phụ.
- "Mã bit-flip sửa được lỗi Z." -> Dùng mã phase-flip (kẹp H) hoặc mã Shor.
- "Coi lỗi đọc là lỗi cổng." -> Chạy mạch chỉ chuẩn bị rồi đo để tách riêng lỗi đọc.

**Tài liệu**
- Thuật ngữ phần nhiễu và sửa lỗi (10 phút) - Bảng thuật ngữ QEC
- [Watrous, Foundations of quantum error correction, bài Correcting quantum errors](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction) (60 phút) - Mã lặp, rời rạc hóa lỗi, mã Shor
- [Wikipedia, Quantum error correction: bit-flip, sign-flip, Shor code](https://en.wikipedia.org/wiki/Quantum_error_correction) (25 phút) - Đọc đối chiếu
- [Qiskit, Build noise models](https://quantum.cloud.ibm.com/docs/en/guides/build-noise-models) (30 phút) - Depolarizing, ReadoutError, from_backend
- Phòng lab tương tác: Error Correction (10 phút) - Chỉ mô phỏng một lỗi X; hai lỗi thì tự tính trên giấy

**Thực hành**
- Khởi động (15 phút): Tính $P_L$ cho p = 0.01, 0.1, 0.3 và so với p.. DoD: Bảng 3 dòng có kết luận khi nào mã có lợi..
- Cốt lõi (90 phút): Mạch Bell với 3 cấu hình (lý tưởng; chỉ lỗi cổng: depolarizing 0.001 cho cổng 1 qubit và 0.01 cho cổng 2 qubit; chỉ lỗi đọc 2%), dự đoán tỉ lệ '01' cộng '10' trước khi chạy 4000 shots; rồi kata 092, 339, 341-344, 348.. DoD: Bảng 3 cấu hình có dự đoán; 7 kata pass..
- Thử thách (60 phút): Mô phỏng mã bit-flip với lỗi X xác suất p trên từng qubit, p thuộc {0.01, 0.05, 0.1, 0.2}, so với $3p^2 - 2p^3$; kata 340, 345-347, 349-350.. DoD: Đồ thị mô phỏng nằm sát đường lý thuyết; ít nhất 4 kata thử thách pass..

**Tự kiểm tra**
1. (Áp dụng) $P_L$ của mã lặp khi p = 0.1?
2. (Giải thích) Vì sao đo $Z_0Z_1$ không phá $\alpha, \beta$?
3. (Nhớ) Syndrome (1,1) nghĩa là gì? Một lỗi Z đơn lẻ có bị phát hiện không?
4. (Dự đoán) Dự đoán: Bell lý tưởng cộng lỗi đọc đối xứng 2% mỗi qubit, tỉ lệ '01' cộng '10' khoảng bao nhiêu?
5. (Áp dụng) p = 0.6 có nên dùng mã lặp không?

<details><summary>Đáp án</summary>

1. $3(0.01) - 2(0.001) = 0.028$.
2. $|000\rangle$ và $|111\rangle$ cùng là trạng thái riêng trị +1 của $Z_0Z_1$, nên phép đo không phân biệt hai nhánh.
3. Qubit giữa ($q_1$) bị lật. Không.
4. Đúng một qubit bị đọc sai: $2 \times 0.02 \times 0.98 \approx 3.9\%$.
5. Không: $P_L = 3(0.36) - 2(0.216) = 0.648 > 0.6$.

</details>

**Checkpoint:** [ ] 7 kata lõi pass; bảng nhiễu 3 cấu hình có dự đoán.; [ ] Giải thích đo syndrome mà không làm sập trạng thái.

### Module M11 - Chạy mạch trong Qiskit: transpile, primitives, backend giả lập (ước lượng: 3 giờ)

**Vì sao học:** Ghép mọi thứ thành quy trình thật: mạch trừu tượng, mạch theo tập cổng của phần cứng, chạy, đọc kết quả có nhiễu.

**Đầu ra (làm được sau module):**
- [O5] Transpile một mạch cho backend giả lập với hai mức tối ưu, đọc `depth()` và số cổng 2 qubit.
- [O5] Dùng SamplerV2 (counts) và EstimatorV2 (giá trị kỳ vọng) trên Aer, lý tưởng và có nhiễu của backend giả lập.

**Kiến thức cốt lõi**
- **[Khóa học]** Transpile biến mạch thành dạng chạy được trên thiết bị: đổi sang tập cổng cơ sở, xếp qubit theo sơ đồ nối, chèn SWAP khi cần, tối ưu. `generate_preset_pass_manager(optimization_level=..., backend=backend)` tạo pass manager có sẵn.
- **[Khóa học]** Hai primitive: Sampler lấy mẫu chuỗi bit đầu ra; Estimator tính giá trị kỳ vọng của observable. Giao diện V2 thay cho `backend.run`.
- **[Khóa học]** Với $|\Phi^+\rangle$: $\langle ZZ\rangle = \langle XX\rangle = 1$ và $\langle ZI\rangle = 0$; thêm nhiễu thì hai giá trị đầu nhỏ hơn 1, một thước đo suy giảm gọn hơn histogram.
- **[Khóa học]** Số cổng 2 qubit và depth quan trọng hơn tổng số cổng: cổng 2 qubit lỗi nhiều hơn, mỗi SWAP do routing chèn là 3 CNOT. `NoiseModel.from_backend` cho phép thử ảnh hưởng đó trước khi tốn thời gian phần cứng.

**Hiểu lầm và lỗi hay gặp:**
- "Gửi mạch chưa transpile lên máy thật." -> Transpile cho đúng backend trước khi chạy.
- "Đánh giá mạch bằng tổng số cổng." -> So số cổng 2 qubit và depth trước, sau transpile.
- "So counts phần cứng với statevector lý tưởng và đổ hết lỗi cho cổng." -> Chạy mô phỏng có nhiễu và mạch chỉ chuẩn bị rồi đo trước.

**Tài liệu**
- [Qiskit, Transpile with pass managers](https://quantum.cloud.ibm.com/docs/en/guides/transpile-with-pass-managers) (25 phút) - Phần preset pass manager
- [Qiskit, Introduction to primitives](https://quantum.cloud.ibm.com/docs/en/guides/primitives) (20 phút) - Sampler, Estimator, giao diện V2
- [Qiskit, Build noise models: backend giả lập](https://quantum.cloud.ibm.com/docs/en/guides/build-noise-models) (15 phút) - Phần `NoiseModel.from_backend`
- Bảng tra cổng mục 6-7: khuôn Sampler, Estimator (10 phút) - Khuôn code Qiskit 2.x

**Thực hành**
- Khởi động (30 phút): Transpile mạch Grover 3 qubit của M8 cho backend giả lập với optimization level 0 và 3; dự đoán rồi ghi depth và số cổng 2 qubit.. DoD: Bảng 2 dòng có dự đoán..
- Cốt lõi (80 phút): EstimatorV2 đo $\langle ZZ\rangle$, $\langle XX\rangle$, $\langle ZI\rangle$ của $|\Phi^+\rangle$, lý tưởng và có nhiễu; dự đoán trước.. DoD: Bản lý tưởng ra (1, 1, 0); bản có nhiễu nhỏ hơn 1 và có giải thích nguồn lỗi..
- Thử thách (60 phút): (Cần tài khoản IBM Quantum, bạn tự tạo và tự giữ token ngoài repo) chạy Bell và Grover 3 qubit trên phần cứng, đặt cạnh mô phỏng có nhiễu.. DoD: Histogram và 5 câu phân tích..

**Tự kiểm tra**
1. (Giải thích) Vì sao phải transpile trước khi chạy phần cứng?
2. (Giải thích) Routing chèn gì và vì sao làm kết quả tệ đi?
3. (Dự đoán) Dự đoán $\langle ZZ\rangle$ của $|\Phi^+\rangle$ và của $|\Psi^+\rangle$.
4. (Nhớ) Khi nào dùng Sampler, khi nào dùng Estimator?
5. (Áp dụng) 30 cổng 2 qubit, lỗi 1% mỗi cổng, lỗi độc lập: xác suất "sạch" ước lượng thô?

<details><summary>Đáp án</summary>

1. Phần cứng chỉ chạy tập cổng cơ sở trên các cặp qubit nối trực tiếp với nhau.
2. SWAP (mỗi cái 3 CNOT): thêm cổng 2 qubit và depth nên thêm lỗi.
3. +1 và -1.
4. Sampler khi cần phân phối chuỗi bit; Estimator khi cần giá trị kỳ vọng của một observable.
5. $0.99^{30} \approx 0.74$.

</details>

**Checkpoint:** [ ] Bảng transpile và thí nghiệm Estimator đều có dự đoán.; [ ] Sẵn sàng làm Dự án 2.

## 5. Ôn tập giãn cách và ôn xen kẽ

Mỗi lượt 5-10 phút: trả lời lại 2-3 câu tự kiểm tra (ưu tiên câu từng sai), đọc lại Sổ lỗi của module; đúng cả lượt D+7 và D+21 thì coi là vững. Ngày ôn không phải ngày học thì làm đầu buổi gần nhất; học trễ thì tính lại từ ngày xong thật.

| Module | Học xong | D+1 | D+3 | D+7 | D+21 |
|---|---|---|---|---|---|
| M1 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M2 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M3 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M4 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M5 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M6 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M7 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M8 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M9 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M10 | Theo lịch | D+1 | D+3 | D+7 | D+21 |
| M11 | Theo lịch | D+1 | D+3 | D+7 | D+21 |

**Ôn xen kẽ** (30 phút, trộn module):
- **Ôn xen kẽ 1 (M1-M3) (Sau Checkpoint M3):** 6 câu trộn; tính tay $HSH|0\rangle$ và một tích tensor; viết lại kata 010, 019 trong file nháp.
- **Ôn xen kẽ 2 (M1-M5) (Sau Checkpoint M5):** 8 câu trộn; dự đoán counts của 3 mạch 2 qubit chưa gặp; giải thích ghép cặp và endianness cho DeepTutor.
- **Ôn xen kẽ 3 (M4-M7) (Sau Checkpoint M7):** Phân tích teleportation không nhìn; DJ với qubit đích sai; phép thử tách được.
- **Ôn xen kẽ 4 (M6-M9) (Sau Checkpoint M9):** Grover N = 16; QPE với S và T; Shor N = 21 trên giấy.
- **Ôn xen kẽ 5 (M1-M11) (Sau Dự án 2):** 10 câu trộn từ mọi module; trình bày Dự án 2 trong 10 phút.

## 6. Dự án tổng hợp

**Dự án 2: một thuật toán từ đầu đến cuối:** Chọn Grover 3 qubit hoặc QPE với U = T. Suy ra kết quả bằng tay; cài bằng Qiskit; chạy lý tưởng, có nhiễu (backend giả lập) và, nếu muốn, trên phần cứng; lập bảng dự đoán so với kết quả; viết một trang phân tích: giao thoa xảy ra ở bước nào, nhiễu làm hỏng bước nào, nguồn lỗi nào lớn nhất. Lưu ở `capstone/` với `notebooks/` và `scripts/` (tạo khi bắt đầu). Dự án 1 (qsim hoàn chỉnh: thêm pha có điều khiển, Toffoli, script so GHZ 3 qubit, Grover N = 8, QFT 3 qubit với Statevector) là phần mở rộng tùy chọn ở tầng Thử thách của M8-M9.
- **DoD:** Notebook chạy lại được từ đầu đến cuối; có bảng dự đoán và kết quả lý tưởng và có nhiễu; trang phân tích tiếng Việt được DeepTutor review không còn lỗi khái niệm.
- **Phạm vi:** M1-M11; qsim/ (Dự án 1, tùy chọn); capstone/notebooks; capstone/scripts

## 7. Sổ lỗi và cách hỏi DeepTutor

**Mẫu Sổ lỗi** (`so_loi.md`, mỗi lỗi một mục):

```text
Ngày | Module | Loại gap: cấu trúc / ca biên / cú pháp / quy trình
Triệu chứng (lỗi chính xác, lệnh đã chạy):
Giả thuyết ban đầu:      Nguyên nhân gốc:      Cách sửa:
Quy tắc rút ra ("Khi ... thì ..."):      Ôn lại: D+1, D+7
```

**Hỏi DeepTutor.** Thang gợi ý 5 mức: (1) chỉ ra triệu chứng; (2) câu hỏi dẫn dắt (ranh giới, bất biến, luồng dữ liệu); (3) phản ví dụ tối thiểu; (4) mã giả hoặc chữ ký API; (5) code đầy đủ chỉ khi bạn nói rõ "Show me the full code". Hỏi "giải giúp bài này" mà không kèm suy luận thì chỉ nhận mức 1-2. Mẫu: **Mục tiêu** (bài, DoD) / **Đã thử** (2-3 việc, kết quả) / **Lỗi chính xác** (nguyên văn, kèm lệnh) / **Giả thuyết** / **Mức gợi ý muốn nhận**. Không dán API key hay nội dung `.env`.

## 8. Tài liệu cũ trong thư mục này

| File cũ | Dùng được? | Dùng cho việc gì |
|---|---|---|
| [_legacy/ROADMAP_v2_2026-10-10.md](../_legacy/ROADMAP_v2_2026-10-10.md) | Lộ trình v2, nguồn nội dung của bản này | Tra bảng lịch 25 tuần cũ khi cần so sánh; không theo lịch đó nữa |
| [_legacy/lo-trinh-quantum-zero-to-hero_v1.md](../_legacy/lo-trinh-quantum-zero-to-hero_v1.md) | Lộ trình v1 (6-8 giờ/tuần, có Rust) | Mục 2c có mẫu code chạy phần cứng; đối chiếu docs Qiskit hiện hành trước khi dùng |
| [_legacy/slides/](../_legacy/slides/) | Bộ slide HTML cũ phase0-phase4_5 | Chỉ để tham khảo; danh sách lỗi đã biết ở [_legacy/README.md](../_legacy/README.md), học bằng bộ slide mới trong 05_Slides/ |
| [slides/practice.html](../slides/practice.html) | Phòng lab tương tác: Bloch, Pairwise, thử thách mạch, Grover, QEC, CHSH | Dùng tiếp ở M3, M8, M10; được liên kết từ bộ slide mới |
| [bang-tra-cong](../docs/bang-tra-cong.md), [ky-hieu-toan](../docs/ky-hieu-toan.md), [thuat-ngu](../docs/thuat-ngu.md), [faq-loi-hay-gap](../docs/faq-loi-hay-gap.md) | Bảng tra cổng, ký hiệu, thuật ngữ Việt-Anh, gỡ lỗi theo triệu chứng | Tài liệu tra cứu ở mọi module |
| [katas/](../katas/), [qsim/](../qsim/), [phase0/](../phase0/) | 350 kata chấm tự động, simulator tự viết, bài chuẩn bị | Bài luyện chính của mọi module |

## 9. Theo dõi tiến độ

- [ ] Cài môi trường: venv chạy, qiskit và qiskit-aer import được
- [ ] M1: kata 001-004; qsim -k khoi_tao
- [ ] M2: kata 005, 006, 062, 063; thử tay sample(); thuc_hanh_tuong_tac.py chương 1, 3, 5
- [ ] M3: 13 kata lõi; qsim 15 passed
- [ ] Ôn xen kẽ 1
- [ ] M4: 18 kata lõi; qsim 26 passed
- [ ] M5: qsim 39 passed; 5 kata
- [ ] Ôn xen kẽ 2
- [ ] M6: 8 kata lõi; bảng sửa lỗi của Bob
- [ ] M7: 12 kata lõi; bảng DJ trên 3 oracle
- [ ] Ôn xen kẽ 3
- [ ] M8: 7 kata lõi; đồ thị P(k)
- [ ] M9: 10 kata lõi; thí nghiệm QPE; Shor N = 15 làm tay
- [ ] Ôn xen kẽ 4
- [ ] M10: 7 kata lõi; bảng nhiễu 3 cấu hình
- [ ] M11: bảng transpile; thí nghiệm Estimator
- [ ] Dự án 2
- [ ] Ôn xen kẽ 5

## 10. Nguồn tham khảo

| Tên | URL / Đường dẫn | Nhãn | Chất lượng |
|---|---|---|---|
| [Quantum Computing: Lecture Notes](https://arxiv.org/abs/1907.09415) | https://arxiv.org/abs/1907.09415 | **[Khóa học]** | 5/5 (Giáo trình đại học mở, được cập nhật nhiều phiên bản, chứng minh đầy đủ.) |
| [Understanding Quantum Information and Computation](https://arxiv.org/abs/2507.11536) | https://arxiv.org/abs/2507.11536 | **[Khóa học]** | 5/5 (Tác giả là chuyên gia hàng đầu; cùng nội dung với khóa chính thức của IBM dùng Qiskit.) |
| [qsim README (khung simulator tự viết)](../qsim/README.md) | D:/02_Learning_Knowledge/Quantum_Computing/qsim/README.md | **[Khóa học]** | 4/5 (Tài liệu của bài tập qsim trong repo; mô tả các mốc và bảng độ lệch.) |
| [qsim/test_qsim.py (39 test, 5 mốc)](../qsim/test_qsim.py) | D:/02_Learning_Knowledge/Quantum_Computing/qsim/test_qsim.py | **[Khóa học]** | 5/5 (Bộ test chấm thật của bài qsim; nguồn sự thật cho định nghĩa các mốc.) |
| [qsim/qsim.py (khung có TODO 1.1-4.3)](../qsim/qsim.py) | D:/02_Learning_Knowledge/Quantum_Computing/qsim/qsim.py | **[Khóa học]** | 5/5 (File bài tập thật; docstring mô tả ghép cặp biên độ và quy ước endian.) |
| [katas/README.md (hệ thống 350 kata chấm tự động)](../katas/README.md) | D:/02_Learning_Knowledge/Quantum_Computing/katas/README.md | **[Khóa học]** | 4/5 (Mô tả cách dùng qk.py và nguồn gốc bộ bài (Qiskit-QuantumKatas, Apache-2.0).) |
| [Bit ordering in the Qiskit SDK (mã nguồn trang tài liệu)](https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/bit-ordering.ipynb) | https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/bit-ordering.ipynb | **[Khóa học]** | 5/5 (Tài liệu chính thức của Qiskit về quy ước thứ tự qubit.) |
| [Build noise models (mã nguồn trang tài liệu)](https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/build-noise-models.ipynb) | https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/build-noise-models.ipynb | **[Khóa học]** | 5/5 (Tài liệu chính thức của Qiskit Aer về mô hình nhiễu.) |
| [Transpile with pass managers (mã nguồn trang tài liệu)](https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/transpile-with-pass-managers.ipynb) | https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/transpile-with-pass-managers.ipynb | **[Khóa học]** | 5/5 (Tài liệu chính thức về generate_preset_pass_manager.) |
| [RZGate (mã nguồn Qiskit)](https://raw.githubusercontent.com/Qiskit/qiskit/main/qiskit/circuit/library/standard_gates/rz.py) | https://raw.githubusercontent.com/Qiskit/qiskit/main/qiskit/circuit/library/standard_gates/rz.py | **[Khóa học]** | 5/5 (Mã nguồn chính thức, định nghĩa đúng ma trận mà Qiskit dùng.) |
| [Quantum error correction (Wikipedia)](https://en.wikipedia.org/wiki/Quantum_error_correction) | https://en.wikipedia.org/wiki/Quantum_error_correction | **[Mở rộng]** | 3/5 (Bách khoa mở, đủ cho mã bit-flip, phase-flip, Shor; dùng đối chiếu, không phải nguồn chính.) |
| [Bloch sphere (Wikipedia)](https://en.wikipedia.org/wiki/Bloch_sphere) | https://en.wikipedia.org/wiki/Bloch_sphere | **[Mở rộng]** | 3/5 (Bách khoa mở; tham số hóa quả cầu Bloch chuẩn.) |
| [Kata 342 measure_syndrome (đề bài)](../katas/exercises/09-nghich-ly-qec/QEC_BitFlipCode/342-measure_syndrome.py) | D:/02_Learning_Knowledge/Quantum_Computing/katas/exercises/09-nghich-ly-qec/QEC_BitFlipCode/342-measure_syndrome.py | **[Khóa học]** | 4/5 (Đề bài thật quy định thứ tự bit syndrome.) |
| [Kata 102 send_message (đề bài teleportation)](../katas/exercises/05-giao-thuc/Teleportation/102-send_message.py) | D:/02_Learning_Knowledge/Quantum_Computing/katas/exercises/05-giao-thuc/Teleportation/102-send_message.py | **[Khóa học]** | 4/5 (Đề bài thật quy định thứ tự hai bit gửi cho Bob.) |
| [Kata 067 basis_state_measurement (đề bài)](../katas/exercises/04-do-luong/Measurements/067-basis_state_measurement.py) | D:/02_Learning_Knowledge/Quantum_Computing/katas/exercises/04-do-luong/Measurements/067-basis_state_measurement.py | **[Khóa học]** | 4/5 (Đề bài thật cho thấy quy ước thứ tự mảng qs[0] trước.) |
| [CHSH inequality (Wikipedia)](https://en.wikipedia.org/wiki/CHSH_inequality) | https://en.wikipedia.org/wiki/CHSH_inequality | **[Mở rộng]** | 3/5 (Đối chiếu con số 75% và cos^2(pi/8).) |
| [Introduction to primitives (mã nguồn trang tài liệu Qiskit)](https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/primitives.ipynb) | https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/primitives.ipynb | **[Khóa học]** | 5/5 (Tài liệu chính thức về Sampler và Estimator trong Qiskit 2.x.) |
| [Classical feedforward and control flow (mã nguồn trang tài liệu Qiskit)](https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/classical-feedforward-and-control-flow.ipynb) | https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/classical-feedforward-and-control-flow.ipynb | **[Khóa học]** | 5/5 (Tài liệu chính thức về if_test, dùng cho teleportation.) |
| [Operator class (mã nguồn trang tài liệu Qiskit)](https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/operator-class.ipynb) | https://raw.githubusercontent.com/Qiskit/documentation/main/docs/qiskit/operator-class.ipynb | **[Khóa học]** | 5/5 (Tài liệu chính thức về Operator và so sánh mạch.) |
| [Quantum computing for the very curious (Quantum Country)](https://quantum.country/qcvc) | https://quantum.country/qcvc | **[Mở rộng]** | 5/5 (Bài giảng mở của hai tác giả uy tín (Nielsen là đồng tác giả giáo trình Nielsen & Chuang), có câu hỏi ôn giãn cách chèn trong bài; hợp cho M2-M3.) |
| [How quantum teleportation works (Quantum Country)](https://quantum.country/teleportation) | https://quantum.country/teleportation | **[Mở rộng]** | 5/5 (Cùng tác giả, giải thích teleportation và vì sao không truyền tin nhanh hơn ánh sáng; hợp cho M6.) |
| [How the quantum search algorithm works (Quantum Country)](https://quantum.country/search) | https://quantum.country/search | **[Mở rộng]** | 5/5 (Cùng tác giả, phân tích Grover bằng hình học phép quay; hợp cho M8.) |
| [Essence of linear algebra (3Blue1Brown)](https://www.3blue1brown.com/lessons/vectors) | https://www.3blue1brown.com/lessons/vectors | **[Mở rộng]** | 4/5 (Chuỗi bài trực quan về vector, ma trận, tích vô hướng, đổi cơ sở; dùng làm trực giác cho M1, không thay cho tính toán.) |
