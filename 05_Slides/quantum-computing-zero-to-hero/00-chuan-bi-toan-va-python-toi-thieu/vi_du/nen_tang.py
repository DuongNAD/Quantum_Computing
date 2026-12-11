"""Bài 0 (Chuẩn bị): bốn công cụ nền dùng suốt khóa Quantum Computing từ số 0.

Đây là code ví dụ của bài giảng, không phải bài tập. Chạy thử:

    python nen_tang.py

Mỗi hàm viết bằng vòng lặp thường để thấy rõ từng bước; cuối file so kết quả
với cách viết ngắn của Python và NumPy.
"""
import math

import numpy as np


def bit_thu(n, k):
    """Bit số k của n, đếm từ phải sang, bắt đầu từ 0."""
    return (n >> k) & 1


def chuoi_bit(n, so_bit):
    """Viết n thành chuỗi so_bit ký tự; bit 0 đứng phải nhất, giống Qiskit in ra."""
    ky_tu = []
    for k in range(so_bit):
        ky_tu.append(str(bit_thu(n, k)))
    return "".join(reversed(ky_tu))


def xor_nhieu(bits):
    """XOR lần lượt các bit: kết quả bằng 1 khi số bit 1 là số lẻ."""
    ket_qua = 0
    for b in bits:
        ket_qua = ket_qua ^ b
    return ket_qua


def nhan_ma_tran_vector(M, v):
    """Tính M @ v bằng tay: phần tử thứ i là tổng của M[i][j] * v[j]."""
    ket_qua = []
    for i in range(len(M)):
        tong = 0
        for j in range(len(v)):
            tong = tong + M[i][j] * v[j]
        ket_qua.append(tong)
    return ket_qua


def demo():
    """Chạy cả bốn công cụ trên các ví dụ của bài 0."""
    so_11 = chuoi_bit(11, 4)
    bit_2 = bit_thu(11, 2)
    chan_le = xor_nhieu([1, 0, 1, 1])
    Z = [[1, 0], [0, -1]]
    v = [0, 1]
    bang_tay = nhan_ma_tran_vector(Z, v)
    bang_numpy = np.array(Z) @ np.array(v)
    print(so_11, bit_2, chan_le)
    print(bang_tay, bang_numpy)
    print(math.cos(math.pi / 3), math.log2(8), 2 ** 3, 2 ^ 3)
    return so_11, bit_2, chan_le, bang_tay


if __name__ == "__main__":
    demo()
