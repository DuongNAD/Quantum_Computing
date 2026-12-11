# Quantum Computing từ số 0

[![Python](https://img.shields.io/badge/Python-3.11-blue.svg?logo=python&logoColor=white)](https://www.python.org/)
[![Qiskit](https://img.shields.io/badge/Qiskit-2.5.1-6929C4.svg?logo=qiskit&logoColor=white)](https://github.com/Qiskit/qiskit)
[![Katas](https://img.shields.io/badge/Katas-350%20b%C3%A0i-blue.svg)](katas/README.md)
[![qsim](https://img.shields.io/badge/qsim-39%20test-blue.svg)](qsim/README.md)

Bộ tài liệu tự học điện toán lượng tử theo hướng **thực hành trước, lý thuyết khi bí**. Đi từ số phức tới Grover, QFT, ước lượng pha, phác thảo Shor và nhập môn sửa lỗi lượng tử. Mọi thứ chạy offline sau khi cài xong.

**Trạng thái (2026-12-11):** môn đang tạm dừng có chủ đích từ 2026-11-29 và chưa xếp lịch. Lộ trình và bộ slide đã được làm lại để sẵn sàng khi mở lại (điều kiện mở lại ghi ở mục 3 của lộ trình).

```
├── Roadmaps/ROADMAP.md   lộ trình v3: 11 module, 55 giờ, mỗi ý có nguồn
├── 05_Slides/            khóa học Aurora: Bài 0 và M1a-M3b (mở index.html)
├── polaris/              dữ liệu nguồn của lộ trình và đề cương bài M1-M11
├── slides/practice.html  phòng lab tương tác: 12 thử thách mạch, Bloch, Grover, QEC, CHSH
├── docs/                 4 trang tra cứu: thuật ngữ, bảng cổng, ký hiệu, FAQ
├── katas/                350 bài tập chấm tự động, xếp theo 9 bậc
├── qsim/                 khung simulator bạn tự viết, có 39 test
├── phase0/               bài chuẩn bị: H, giao thoa, Bell, thực hành trên terminal
└── _legacy/              lộ trình v1, v2 và bộ slide cũ (chỉ để tham khảo)
```

## Bắt đầu

1. Đọc mục 1-3 của [Roadmaps/ROADMAP.md](Roadmaps/ROADMAP.md): đầu ra, bản đồ module, kiến thức nền và 5 câu tự kiểm tra.
2. Mở trang khóa học `05_Slides/quantum-computing-zero-to-hero/index.html` bằng trình duyệt. Chưa chắc lượng giác, số nhị phân, XOR hay NumPy thì học Bài 0 (Chuẩn bị) trước; đã chắc thì vào thẳng M1a.
3. Làm bài thực hành của module theo đúng 3 tầng trong lộ trình: Khởi động, Cốt lõi, Thử thách.

Kata 001-004 và qsim Mốc 1-4 chỉ cần NumPy. Từ kata 005 và qsim Mốc 5 trở đi cần Qiskit: cài theo mục "Cài môi trường" dưới đây.

## Cài môi trường

Máy học dùng Windows 11 và Python 3.11. Đặt venv trên ổ C:, không đặt trên SSD (SSD định dạng exFAT với cluster 512 KB; venv có hàng chục nghìn file nhỏ nên tốn chỗ và chậm).

Tạo venv và cài gói (chạy trong PowerShell, tại thư mục `Quantum_Computing`):

```powershell
py -3.11 -m venv $env:USERPROFILE\venvs\quantum
```

```powershell
& $env:USERPROFILE\venvs\quantum\Scripts\python.exe -m pip install -r requirements.txt
```

Kiểm tra, phải in ra `2.5.1 0.17.2`:

```powershell
& $env:USERPROFILE\venvs\quantum\Scripts\python.exe -c "import qiskit, qiskit_aer; print(qiskit.__version__, qiskit_aer.__version__)"
```

Kích hoạt venv cho mỗi phiên làm việc (sau đó gõ `python` là dùng venv này):

```powershell
& $env:USERPROFILE\venvs\quantum\Scripts\Activate.ps1
```

Nếu PowerShell chặn script kích hoạt, cứ gọi thẳng `$env:USERPROFILE\venvs\quantum\Scripts\python.exe` như hai lệnh trên, không cần kích hoạt.

Các gói được ghim trong [requirements.txt](requirements.txt): `qiskit==2.5.1`, `qiskit-aer==0.17.2`, `qiskit-ibm-runtime==0.48.0`, cùng NumPy, SciPy, Matplotlib, pytest, JupyterLab. Muốn đổi chỗ venv thì tạo venv mới rồi cài lại từ `requirements.txt`; đừng chuyển thư mục venv, vì venv lưu đường dẫn tuyệt đối.

Qiskit 2.x đã xóa `execute`, `BasicAer`, `c_if` và primitives V1. Tutorial nào còn dùng chúng là đã cũ: xem [docs/bang-tra-cong.md](docs/bang-tra-cong.md) mục 6.

## Khóa học và slide

- **Khóa học mới:** `05_Slides/quantum-computing-zero-to-hero/index.html`. Hiện có 7 bài (Bài 0 Chuẩn bị, M1a, M1b, M2a, M2b, M3a, M3b), mỗi bài 20-25 phút, có quiz, trang vở và lưu tiến độ trong trình duyệt. Bài M4-M11 đang ở dạng đề cương trong `polaris/lessons/` và sẽ được dựng khi mở lại môn.
- **Phòng lab tương tác:** `slides/practice.html`, chạy simulator state-vector bằng JavaScript thuần, không cần mạng.
  - 12 thử thách mạch, chấm theo độ trùng khớp trạng thái, có gợi ý 3 mức.
  - Quả cầu Bloch kéo xoay được.
  - Pairwise Lab: xem $2^{n-1}$ cặp biên độ được trộn khi áp cổng lên qubit $t$.
  - Mặt phẳng 2D của Grover: kéo số vòng $k$ và xem xác suất $\sin^2((2k+1)\theta)$.
  - Trạm sửa lỗi bit-flip 3 qubit: sửa được một lỗi lật bit đơn lẻ.
  - Trò chơi CHSH: chiến lược cổ điển tối đa 75%, chiến lược dùng vướng víu khoảng 85.4%.
- **Thực hành trên terminal:** `python phase0/thuc_hanh_tuong_tac.py`. Gồm 5 chương: tính biên độ, áp ma trận cổng, đo 1000 shots, đo cặp Bell, mini quiz. Không cần Qiskit.
- **Bộ slide cũ** (phase0-phase4_5) nằm ở `_legacy/slides/`. Lý do thay và danh sách lỗi đã biết ở [_legacy/README.md](_legacy/README.md).

## Hệ thống luyện tập (`katas/`)

350 bài lấy từ [`qiskit-community/Qiskit-QuantumKatas`](https://github.com/qiskit-community/Qiskit-QuantumKatas) (Apache-2.0). Bộ gốc là dataset benchmark đánh giá LLM, không phải khóa học. Ở đây nó đã được:

- sắp lại thành 9 bậc theo thứ tự sư phạm (bộ gốc không có thứ tự);
- tách thành từng file bài tập có TODO;
- gắn runner chấm tự động kiểu `rustlings`.

Lời giải mẫu được kiểm chạy trên Qiskit 2.5.1, Aer 0.17.2 và Python 3.11 khi dựng bộ bài. Tiến độ của bạn lúc tạm dừng là 0/350.

```powershell
python katas/qk.py                 # bảng tiến độ và bài kế tiếp
python katas/qk.py next            # đọc đề đầy đủ
python katas/qk.py run             # chấm bài đang làm
python katas/qk.py watch           # tự chấm mỗi khi lưu file
python katas/qk.py hint <id>       # gợi ý 3 mức tăng dần
python katas/qk.py list --bac 2    # liệt kê một bậc
python katas/qk.py reset <id>      # làm lại từ đầu
```

`<id>` viết được nhiều kiểu: `BasicGates/1.1`, `1.1`, `state_flip`, hoặc số thứ tự `42`. Quy tắc tự đặt: vật lộn ít nhất 10 phút rồi mới mở `hint`. Lệnh `solution` có sẵn nhưng chỉ mở sau khi đã pass bài, để so cách làm.

| Bậc | Nội dung | Số bài | Module |
|---|---|---|---|
| 1 | Toán nền: số phức và vector | 4 | M1 |
| 2 | Qubit đầu tiên: cổng 1 qubit | 21 | M2-M3 |
| 3 | Nhiều qubit và vướng víu | 36 | M4 |
| 4 | Đo lường | 31 | M2-M4, M10 |
| 5 | Giao thức lượng tử | 37 | M6-M8 |
| 6 | Oracle và thuật toán kinh điển | 59 | M7-M8 |
| 7 | QFT và ước lượng pha | 23 | M9 |
| 8 | Mạch nâng cao và ứng dụng | 100 | M5 |
| 9 | Nghịch lý lượng tử và sửa lỗi | 39 | M6, M10 |

Cột Module là nơi bậc đó được dùng; danh sách kata cụ thể cho từng module nằm ở phần Thực hành của module đó trong lộ trình.

## Simulator tự viết (`qsim/`)

Dự án của M1-M5. `qsim/qsim.py` là khung có TODO; `qsim/test_qsim.py` có 39 test xếp theo 5 mốc. Mốc 1-4 chỉ cần NumPy; Mốc 5 so trực tiếp với Qiskit trên mạch ngẫu nhiên.

```powershell
python -m pytest qsim/test_qsim.py -x -q
```

`-x` dừng ở lỗi đầu tiên. Test đầu tiên sẽ báo `X vẫn còn None — điền ma trận đi`: đó là việc kế tiếp của bạn. Hướng dẫn từng mốc ở [qsim/README.md](qsim/README.md).

## Tài liệu tra cứu (`docs/`)

Không trang nào cần đọc từ đầu tới cuối: mở khi bí rồi đóng lại.

| Trang | Mở khi nào |
|---|---|
| [docs/thuat-ngu.md](docs/thuat-ngu.md) | Gặp một từ tiếng Anh không chắc nghĩa (60+ mục) |
| [docs/bang-tra-cong.md](docs/bang-tra-cong.md) | Cần ma trận cổng, đẳng thức, hoặc khuôn mẫu API Qiskit 2.x |
| [docs/ky-hieu-toan.md](docs/ky-hieu-toan.md) | Không đọc được công thức: bra-ket, `⊗`, `†`, endianness |
| [docs/faq-loi-hay-gap.md](docs/faq-loi-hay-gap.md) | Code không chạy, hoặc ra kết quả lạ; sắp theo triệu chứng |

## Kiểm tra phòng lab

Phòng lab có bộ kiểm tra tự động bằng Node.js:

```powershell
node scripts/verify_practice_lab.js
```

## Tác giả

- Dương Nguyễn ([@DuongNAD](https://github.com/DuongNAD))
- Bài tập gốc: [Qiskit Quantum Katas](https://github.com/qiskit-community/Qiskit-QuantumKatas) (Apache-2.0)
