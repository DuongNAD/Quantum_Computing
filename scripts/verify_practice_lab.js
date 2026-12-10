/**
 * Automated Verification Script for Quantum Zero→Hero Practice Lab
 * 
 * Verifies:
 *  1. All 12 Challenge solutions solve the challenge with Fidelity >= 99.9%
 *  2. Empty circuits are rejected immediately (False-Pass prevention for Ch 7 & all)
 *  3. Edge-case / False-Pass prevention validators for Ch 7, 8, 9, 10, 11, 12
 *  4. Tab switching across all 6 modules
 *  5. HTML file links and references consistency
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log("==================================================================");
console.log("  Quantum Zero→Hero · Practice Lab Automated Verification Suite   ");
console.log("==================================================================\n");

// ── 1. Create Browser / DOM Mock Environment ───────────────────────────────
const elements = new Map();

function createMockElement(id, tagName = 'div') {
  const el = {
    id,
    tagName: tagName.toUpperCase(),
    className: '',
    style: {},
    innerText: '',
    _html: '',
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = String(v); this.children = []; },
    children: [],
    dataset: {},
    classList: {
      _classes: new Set(),
      add: (c) => el.classList._classes.add(c),
      remove: (c) => el.classList._classes.delete(c),
      contains: (c) => el.classList._classes.has(c),
      toggle: (c, force) => {
        if (force === undefined) {
          if (el.classList.contains(c)) el.classList.remove(c);
          else el.classList.add(c);
        } else if (force) {
          el.classList.add(c);
        } else {
          el.classList.remove(c);
        }
      }
    },
    addEventListener: () => {},
    removeEventListener: () => {},
    appendChild: (child) => el.children.push(child),
    getAttribute: (attr) => el[attr] || null,
    setAttribute: (attr, val) => { el[attr] = val; },
    querySelectorAll: (sel) => {
      const res = [];
      for (const e of elements.values()) {
        if (sel.startsWith('.') && e.className && e.className.includes(sel.slice(1))) res.push(e);
        if (sel.startsWith('#') && e.id === sel.slice(1)) res.push(e);
      }
      return res;
    },
    querySelector: (sel) => el.querySelectorAll(sel)[0] || null,
    getContext: () => ({
      clearRect: () => {},
      beginPath: () => {},
      arc: () => {},
      fill: () => {},
      stroke: () => {},
      moveTo: () => {},
      lineTo: () => {},
      fillText: () => {},
      setLineDash: () => {},
      measureText: () => ({ width: 10 })
    })
  };
  elements.set(id, el);
  return el;
}

// Pre-create standard UI elements used by practice_lab.js
createMockElement('ch-sidebar-list');
createMockElement('ch-completed-count');
createMockElement('ch-cur-title');
createMockElement('ch-cur-desc');
createMockElement('ch-cur-target');
createMockElement('ch-hint-box');
createMockElement('ch-result-status');
createMockElement('ch-fidelity-meter');
createMockElement('ch-fidelity-val');
createMockElement('ch-qlab-mount');
createMockElement('canvas-bloch-interactive');
createMockElement('pairwise-lab-mount');
createMockElement('canvas-grover-2d');
createMockElement('qec-lab-mount');
createMockElement('chsh-game-mount');
createMockElement('ram-slider');

// Tab bar container
const pracTabsEl = createMockElement('prac-tabs-bar', 'div');
pracTabsEl.className = 'prac-tabs';

// Tab buttons & panes
['challenges', 'bloch', 'pairwise', 'grover', 'qec', 'chsh'].forEach(t => {
  createMockElement(`tab-btn-${t}`);
  createMockElement(`tab-pane-${t}`);
});

const mockLocalStorage = {
  data: {},
  getItem: (k) => mockLocalStorage.data[k] || null,
  setItem: (k, v) => { mockLocalStorage.data[k] = String(v); },
  removeItem: (k) => { delete mockLocalStorage.data[k]; },
  clear: () => { mockLocalStorage.data = {}; }
};

const domWindow = {
  localStorage: mockLocalStorage,
  addEventListener: () => {},
  removeEventListener: () => {},
  location: { hash: '' },
  AudioContext: function () {
    return {
      state: 'running',
      currentTime: 0,
      createOscillator: () => ({
        type: 'sine',
        frequency: { value: 440 },
        connect: () => {},
        start: () => {},
        stop: () => {}
      }),
      createGain: () => ({
        gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} },
        connect: () => {}
      }),
      destination: {}
    };
  },
  Math: Math,
  Float64Array: Float64Array,
  Int32Array: Int32Array,
  parseInt: parseInt,
  parseFloat: parseFloat,
  setTimeout: (fn) => setTimeout(fn, 0)
};

const domDocument = {
  getElementById: (id) => elements.get(id) || null,
  querySelectorAll: (sel) => {
    const res = [];
    for (const e of elements.values()) {
      if (sel.startsWith('.') && e.className && e.className.includes(sel.slice(1))) res.push(e);
      if (sel.startsWith('#') && e.id === sel.slice(1)) res.push(e);
    }
    return res;
  },
  querySelector: (sel) => domDocument.querySelectorAll(sel)[0] || null,
  createElement: (tag, cls) => {
    const el = createMockElement('temp-' + Math.random(), tag);
    if (cls) el.className = cls;
    return el;
  },
  addEventListener: () => {}
};

domWindow.document = domDocument;
domWindow.window = domWindow;

const context = vm.createContext(domWindow);

// Load qlab.js & practice_lab.js
const qlabCode = fs.readFileSync(path.join(__dirname, '../slides/assets/qlab.js'), 'utf8');
const practiceCode = fs.readFileSync(path.join(__dirname, '../slides/assets/practice_lab.js'), 'utf8');

vm.runInContext(qlabCode, context);
vm.runInContext(practiceCode, context);

const QLab = domWindow.QLab;
const QP = domWindow.QuantumPractice;
const CHALLENGES = QP.CHALLENGES;

let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  if (condition) {
    passedTests++;
    console.log(`  ✓ ${message}`);
  } else {
    failedTests++;
    console.error(`  ✗ FAIL: ${message}`);
  }
}

// ── Test Suite 1: Challenge Structure & Solution Verification ───────────────
console.log("\n[1] Kiểm Tra 12 Mini-Katas và Lời Giải Mẫu:");
assert(CHALLENGES.length === 12, "Có đúng 12 thử thách trong danh sách CHALLENGES");

CHALLENGES.forEach((ch, idx) => {
  assert(ch.id === idx + 1, `Bài ${ch.id}: id khớp với chỉ số (${ch.id})`);
  assert(typeof ch.expected === 'function', `Bài ${ch.id}: expected() là function tạo trạng thái đích`);
  assert(typeof ch.solution === 'string' && ch.solution.length > 0, `Bài ${ch.id}: có chuỗi solution`);

  // Parse solution gates
  const solGates = QLab.parseGates(ch.solution);
  const solStrs = solGates.map(QP.gateToString);

  // Validate solution with custom validator if present
  if (typeof ch.validate === 'function') {
    // 1-argument invocation as required by specification
    const vRes1 = ch.validate(solGates);
    const isValid1 = typeof vRes1 === 'boolean' ? vRes1 : (vRes1 && vRes1.valid !== false);
    assert(isValid1, `Bài ${ch.id}: Lời giải mẫu chạy validate(gates) 1 tham số thành công`);

    const vRes = ch.validate(solGates, solStrs);
    const isValid = typeof vRes === 'boolean' ? vRes : (vRes && vRes.valid !== false);
    assert(isValid, `Bài ${ch.id}: Lời giải mẫu (${ch.solution}) vượt qua hàm validate()`);
  }

  // Simulate solution
  const state = QLab.Sim.run(ch.qubits, solGates);
  const target = ch.expected();
  const fidelity = QP.computeFidelity(state, target);
  assert(fidelity >= 0.999, `Bài ${ch.id} (${ch.title}): Lời giải mẫu đạt Fidelity = ${(fidelity * 100).toFixed(2)}% (>= 99.9%)`);
});

// ── Test Suite 2: Empty Circuit Rejection (False-Pass Prevention) ───────────
console.log("\n[2] Kiểm Tra Chống Gian Lận / Mạch Trống (False-Pass Prevention):");

// Mock setup for qlab widget inside verifyChallenge
function testVerifyChallengeWithGates(chIndex, gatesString) {
  domWindow.selectChallenge(chIndex);
  const qlabEl = elements.get('ch-qlab-instance') || createMockElement('ch-qlab-instance');
  qlabEl.setAttribute('data-current-gates', gatesString);
  qlabEl._qlab = {
    gates: QLab.parseGates(gatesString),
    n: CHALLENGES[chIndex].qubits
  };
  
  domWindow.verifyChallenge();
  
  const statusEl = elements.get('ch-result-status');
  const meterEl = elements.get('ch-fidelity-meter');
  const isFail = statusEl && statusEl.className.includes('fail');
  const isSuccess = statusEl && statusEl.className.includes('success');
  const meterPct = meterEl ? meterEl.style.width : '0%';
  
  return { isFail, isSuccess, meterPct, body: statusEl ? statusEl.innerHTML : '' };
}

// Challenge 7: H*H = I. Target is |0>, Initial is |0>.
// Empty circuit MUST FAIL with "MẠCH ĐANG TRỐNG"
const ch7EmptyRes = testVerifyChallengeWithGates(6, "");
assert(ch7EmptyRes.isFail, "Bài 7: Mạch trống bị từ chối (isFail = true)");
assert(!ch7EmptyRes.isSuccess, "Bài 7: Mạch trống KHÔNG được thông qua (isSuccess = false)");
assert(ch7EmptyRes.body.includes("MẠCH ĐANG TRỐNG"), "Bài 7: Mạch trống hiện thông báo rõ ràng 'MẠCH ĐANG TRỐNG'");
assert(ch7EmptyRes.meterPct === "0%", "Bài 7: Mạch trống đo điểm meter = 0%");

// Check all other challenges reject empty circuits
for (let i = 0; i < 12; i++) {
  const emptyRes = testVerifyChallengeWithGates(i, "");
  assert(emptyRes.isFail && !emptyRes.isSuccess, `Bài ${i + 1}: Mạch trống bị từ chối hoàn toàn`);
}

// ── Test Suite 3: Specific Validation Rules ────────────────────────────────
console.log("\n[3] Kiểm Tra Các Bộ Lọc Cấu Trúc Mạch (Custom Validators):");

// Challenge 6: Phase Kickback requires CX0-1 and H0 superposition/readout
const ch6CheatDirect = testVerifyChallengeWithGates(5, "X0, X1, H1");
assert(ch6CheatDirect.isFail, "Bài 6: Gian lận lật bit trực tiếp không dùng CNOT bị từ chối");
assert(ch6CheatDirect.body.includes("Phase Kickback hoàn chỉnh"), "Bài 6: Báo lỗi phải thiết lập mạch Phase Kickback hoàn chỉnh");

const ch6MissingH = testVerifyChallengeWithGates(5, "X0, CX0-1");
assert(ch6MissingH.isFail, "Bài 6: Thiếu Hadamard H0 tạo và đọc pha bị từ chối");

const ch6Correct = testVerifyChallengeWithGates(5, "H0, X1, H1, CX0-1, H0");
assert(ch6Correct.isSuccess, "Bài 6: Áp đúng H0, X1, H1, CX0-1, H0 đạt 100% và VƯỢT QUA");

// Challenge 7: Requires at least 2 Hadamard gates
const ch7SingleH = testVerifyChallengeWithGates(6, "H0");
assert(ch7SingleH.isFail, "Bài 7: Áp 1 cổng H0 bị từ chối");
assert(ch7SingleH.body.includes("yêu cầu áp dụng ít nhất 2 cổng Hadamard"), "Bài 7: Thông báo yêu cầu ít nhất 2 cổng H0");

const ch7WrongGates = testVerifyChallengeWithGates(6, "Z0, Z0");
assert(ch7WrongGates.isFail, "Bài 7: Áp Z0, Z0 (dù trạng thái về |0>) bị từ chối vì không dùng Hadamard");

const ch7Correct = testVerifyChallengeWithGates(6, "H0, H0");
assert(ch7Correct.isSuccess, "Bài 7: Áp đúng H0, H0 đạt 100% và VƯỢT QUA");

// Challenge 8: Must keep X0 and add 3 CNOTs
const ch8DeletedPreset = testVerifyChallengeWithGates(7, "X1");
assert(ch8DeletedPreset.isFail, "Bài 8: Xóa X0 và đặt X1 bị từ chối");
assert(ch8DeletedPreset.body.includes("giữ nguyên cổng khởi tạo X0"), "Bài 8: Báo lỗi phải giữ nguyên X0 khi xóa X0");

const ch8PresetAlone = testVerifyChallengeWithGates(7, "X0");
assert(ch8PresetAlone.isFail, "Bài 8: Chỉ có X0 mà chưa thêm 3 CNOT bị từ chối");
assert(ch8PresetAlone.body.includes("thêm đúng 3 cổng CNOT đan xen"), "Bài 8: Báo lỗi chính xác yêu cầu thêm 3 CNOT sau X0 (không báo sai xóa X0)");

const ch8WrongCnot = testVerifyChallengeWithGates(7, "X0, CX0-1, CX0-1");
assert(ch8WrongCnot.isFail, "Bài 8: Sai chuỗi 3 CNOT bị từ chối");

const ch8Correct = testVerifyChallengeWithGates(7, "X0, CX0-1, CX1-0, CX0-1");
assert(ch8Correct.isSuccess, "Bài 8: Áp đúng X0, CX0-1, CX1-0, CX0-1 đạt 100% và VƯỢT QUA");

// Challenge 9: Bernstein-Vazirani Oracle & Superposition
const ch9Cheat = testVerifyChallengeWithGates(8, "X0, X1, X2, H2");
assert(ch9Cheat.isFail, "Bài 9: Gian lận lật bit trực tiếp mà không dùng Oracle bị từ chối");

const ch9Correct = testVerifyChallengeWithGates(8, "H0, H1, X2, H2, CX0-2, CX1-2, H0, H1");
assert(ch9Correct.isSuccess, "Bài 9: Áp đúng thuật toán BV đạt 100% và VƯỢT QUA");

// Challenge 10: Grover Search 2-Qubit
const ch10Cheat = testVerifyChallengeWithGates(9, "X0, X1");
assert(ch10Cheat.isFail, "Bài 10: Gian lận dùng X0, X1 mà không dùng Grover (CZ + Diffuser) bị từ chối");

const ch10CheatCancel = testVerifyChallengeWithGates(9, "CZ0-1, H0, H0, X0, X1");
assert(ch10CheatCancel.isFail, "Bài 10: Gian lận triệt tiêu CZ và H rồi lật bit bằng X0, X1 bị từ chối");

const ch10CheatEndsWithX = testVerifyChallengeWithGates(9, "H0, H1, CZ0-1, H0, H1, CZ0-1, X0, X1");
assert(ch10CheatEndsWithX.isFail, "Bài 10: Gian lận kết thúc bằng X0, X1 thay vì bộ khuếch đại Grover bị từ chối");

const ch10Correct = testVerifyChallengeWithGates(9, "H0, H1, CZ0-1, H0, H1, X0, X1, CZ0-1, X0, X1, H0, H1");
assert(ch10Correct.isSuccess, "Bài 10: Áp đúng thuật toán Grover đạt 100% và VƯỢT QUA");

// Challenge 11: GHZ 3-Qubit (linear & star topology)
const ch11Linear = testVerifyChallengeWithGates(10, "H0, CX0-1, CX1-2");
assert(ch11Linear.isSuccess, "Bài 11: Dạng chuỗi tuyến tính (H0, CX0-1, CX1-2) đạt 100% và VƯỢT QUA");

const ch11Star = testVerifyChallengeWithGates(10, "H0, CX0-1, CX0-2");
assert(ch11Star.isSuccess, "Bài 11: Dạng hình sao (H0, CX0-1, CX0-2) đạt 100% và VƯỢT QUA");

// Challenge 12: QEC Bit-Flip Correction
const ch12DeletedError = testVerifyChallengeWithGates(11, "H0, CX0-1, CX0-2");
assert(ch12DeletedError.isFail, "Bài 12: Xóa cổng lỗi X1 khỏi mạch ban đầu bị từ chối");
assert(ch12DeletedError.body.includes("giữ nguyên mạch mã hóa và mô phỏng lỗi"), "Bài 12: Báo lỗi phải giữ nguyên mạch mã hóa ban đầu");

const ch12NoCorrection = testVerifyChallengeWithGates(11, "H0, CX0-1, CX0-2, X1");
assert(ch12NoCorrection.isFail, "Bài 12: Giữ nguyên mạch lỗi mà chưa thêm cổng sửa lỗi X1 bị từ chối");

const ch12Correct = testVerifyChallengeWithGates(11, "H0, CX0-1, CX0-2, X1, X1");
assert(ch12Correct.isSuccess, "Bài 12: Giữ nguyên mạch lỗi và thêm cổng sửa lỗi X1 đạt 100% và VƯỢT QUA");

// ── Test Suite 4: Tab Switching Across 6 Modules ───────────────────────────
console.log("\n[4] Kiểm Tra Chuyển Tab Giữa 6 Phân Hệ Tương Tác:");
const tabs = ['challenges', 'bloch', 'pairwise', 'grover', 'qec', 'chsh'];
tabs.forEach(t => {
  domWindow.switchPracticeTab(t);
  const btn = elements.get(`tab-btn-${t}`);
  const pane = elements.get(`tab-pane-${t}`);
  assert(btn && btn.classList.contains('active'), `Tab ${t}: Nút tab có class active`);
  assert(pane && pane.classList.contains('active'), `Tab ${t}: Khung pane có class active`);
});

// ── Test Suite 5: Cross-Slide Link Consistency ─────────────────────────────
console.log("\n[5] Kiểm Tra Tính Nhất Quán Của Liên Kết Giữa Các Slide:");

const slidesDir = path.join(__dirname, '../slides');
const practiceHtml = fs.readFileSync(path.join(slidesDir, 'practice.html'), 'utf8');

// Các slide phase cũ đã chuyển sang _legacy/ và 05_Slides/: practice.html phải trỏ tới vị trí mới.
const newCourseHref = '../05_Slides/quantum-computing-zero-to-hero/index.html';
const legacyHref = '../_legacy/slides/index.html';
assert(practiceHtml.includes(`href="${newCourseHref}"`), "practice.html: Có liên kết tới khóa học mới (05_Slides/quantum-computing-zero-to-hero)");
assert(practiceHtml.includes(`href="${legacyHref}"`), "practice.html: Có liên kết tới slide cũ (_legacy/slides)");
assert(fs.existsSync(path.join(slidesDir, newCourseHref)), "Liên kết khóa học mới trỏ tới file có thật");
assert(fs.existsSync(path.join(slidesDir, legacyHref)), "Liên kết slide cũ trỏ tới file có thật");
assert(practiceHtml.includes('href="../Roadmaps/ROADMAP.md"') && fs.existsSync(path.join(slidesDir, '../Roadmaps/ROADMAP.md')),
  "practice.html: Liên kết Lộ trình trỏ tới Roadmaps/ROADMAP.md có thật");

const hrefs = [...practiceHtml.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
const staleLinks = hrefs.filter(h => /(^|\/)phase\d+(_\d+)?\.html/.test(h) && !h.includes('_legacy/'));
assert(staleLinks.length === 0, `practice.html: Không còn liên kết tới slides/phaseN.html đã di chuyển (${staleLinks.join(', ') || 'không có'})`);
assert(!/href="index\.html"/.test(practiceHtml), "practice.html: Không còn liên kết index.html cũ trong thư mục slides/");

// Nhãn tab dùng mã module (M3, M6, M8, M10), không còn "Phase"
assert(!/\(Phase [^)]*\)/i.test(practiceHtml), "practice.html: Không còn nhãn '(Phase …)'");
[['bloch', 'M3'], ['pairwise', 'M3'], ['grover', 'M8'], ['qec', 'M10'], ['chsh', 'M6']].forEach(([t, m]) => {
  const re = new RegExp(`id="tab-btn-${t}"[^>]*>([\\s\\S]*?)</button>`);
  const mm = re.exec(practiceHtml);
  assert(mm && mm[1].includes(`(${m})`), `Tab ${t}: nhãn có mã module (${m})`);
});
const practiceJs = fs.readFileSync(path.join(__dirname, '../slides/assets/practice_lab.js'), 'utf8');
assert(!practiceJs.includes('3 bản sao'), "Bài 12: Không mô tả là '3 bản sao'");
assert(CHALLENGES[11].desc.includes('một qubit logic') && CHALLENGES[11].desc.includes('ba qubit vật lý'),
  "Bài 12: Mô tả là một qubit logic mã hoá trên ba qubit vật lý");

// ── Test Suite 6: URL Hash Navigation & Deep Linking ───────────────────────
console.log("\n[6] Kiểm Tra Điều Hướng URL Hash & Deep Links:");

let lastHistoryUrl = "";
domWindow.history = {
  replaceState: (state, title, url) => {
    lastHistoryUrl = url;
    domWindow.location.hash = url;
  }
};

// Test hash navigation to Challenge 7
domWindow.location.hash = "#ch-7";
domWindow.handleHashNav();
const titleEl = elements.get("ch-cur-title");
assert(titleEl && titleEl.innerText.includes("Bài 7"), "Hash #ch-7: Tự động kích hoạt đúng Bài 7 (Giao Thoa Triệt Tiêu)");

// Test hash navigation to Grover tab
domWindow.location.hash = "#grover";
domWindow.handleHashNav();
const groverBtn = elements.get("tab-btn-grover");
const groverPane = elements.get("tab-pane-grover");
assert(groverBtn && groverBtn.classList.contains("active"), "Hash #grover: Tự động kích hoạt đúng tab Grover");
assert(groverPane && groverPane.classList.contains("active"), "Hash #grover: Khung pane grover hiển thị active");

// Test selecting Challenge 3 updates URL hash
domWindow.selectChallenge(2);
assert(lastHistoryUrl === "#ch-3", "selectChallenge(2): Tự động đồng bộ URL hash thành #ch-3");

// Test switching tab to bloch updates URL hash
domWindow.switchPracticeTab("bloch");
assert(lastHistoryUrl === "#bloch", "switchPracticeTab('bloch'): Tự động đồng bộ URL hash thành #bloch");

// ── Test Suite 7: Regression Tests For Reviewed Defects ────────────────────
console.log("\n[7] Kiểm Tra Hồi Quy Các Lỗi Đã Sửa:");

// Dựng widget qlab thật trên DOM giả. Trả về { root, W, find }.
function buildWidget(dataset) {
  const root = createMockElement('qlab-test-' + Math.random());
  root.className = 'qlab';
  Object.assign(root.dataset, dataset);
  QLab.init({ querySelectorAll: () => [root] });
  const find = (cls) => [...elements.values()].filter(e => e.className === cls);
  return { root, W: root._qlab, find, last: (cls) => find(cls).slice(-1)[0] };
}

// E1/E2: mã Qiskit sinh ra
const wCode = buildWidget({ n: '2', gates: 'H0, RZ0:0.25, CX0-1', lock: '1' });
const codeA = wCode.last('code').textContent;
assert(codeA.includes('from math import pi'), "E1: Mã Qiskit import pi từ math");
assert(!codeA.includes('np.pi'), "E1: Mã Qiskit không còn dùng np.pi");
assert(/qc\.rz\(0\.250\*pi, 0\)/.test(codeA), "E1: RZ(π/4) sinh ra qc.rz(0.250*pi, 0)");
const wM = buildWidget({ n: '2', gates: 'H0, M0, CX0-1', lock: '1', shots: '200' });
const codeM = wM.last('code').textContent;
assert(codeM.includes('QuantumCircuit(2, 2)'), "E2: Mạch có M tạo QuantumCircuit(n, n)");
assert(codeM.includes('qc.measure(0, 0)'), "E2: Cổng M sinh qc.measure(t, t) tại đúng vị trí");
assert(codeM.indexOf('qc.measure(0, 0)') < codeM.indexOf('qc.cx(0, 1)'), "E2: qc.measure nằm trước CX (đúng vị trí giữa mạch)");
assert(codeM.split('measure_all').length - 1 === 1, "E2: measure_all chỉ xuất hiện đúng 1 lần (đo cuối mạch)");

// E3 + R1: histogram chạy lại mạch theo từng lần đo khi có M
function histCounts(w) {
  const bars = w.last('ql-hist-bars').children;
  return bars.map(b => +(/class="v">(\d+)</.exec(b.innerHTML) || [])[1]);
}
const wHM = buildWidget({ n: '1', gates: 'H0, M0', lock: '1', shots: '4000' });
const cHM = histCounts(wHM);
assert(cHM.length === 2 && cHM[0] + cHM[1] === 4000, "E3: Histogram H,M có đủ 4000 lần đo");
assert(cHM[0] > 1700 && cHM[0] < 2300, `E3: H,M chạy lại mạch mỗi lần đo -> xấp xỉ 50/50 (|0⟩=${cHM[0]})`);
const wHMH = buildWidget({ n: '1', gates: 'H0, M0, H0', lock: '1', shots: '4000' });
const cHMH = histCounts(wHMH);
assert(cHMH[0] > 1700 && cHMH[0] < 2300, `E3: H,M,H xấp xỉ 50/50 (|0⟩=${cHMH[0]})`);
const wHH = buildWidget({ n: '1', gates: 'H0, H0', lock: '1', shots: '500' });
assert(histCounts(wHH)[0] === 500, "E3: Mạch không có M vẫn lấy mẫu từ trạng thái cuối (H,H -> 500/500)");
// R1: draw() làm mới histogram
const nBefore = wHH.find('ql-hist-bars').length;
wHH.W.add('X');
const cX = histCounts(wHH);
assert(wHH.find('ql-hist-bars').length > nBefore && cX[1] === 500, "R1: Thêm cổng X làm histogram tự cập nhật (|1⟩ = 500)");

// R2: giới hạn 16 cổng và thông báo
const wCap = buildWidget({ n: '1', gates: '', shots: '10' });
for (let k = 0; k < 20; k++) wCap.W.add('X');
assert(wCap.W.gates.length === 16, "R2: Mạch tối đa 16 cổng");
const readoutText = () => { const r = wCap.last('ql-readout'); return r.innerHTML + r.children.map(c => c.innerHTML).join(''); };
assert(readoutText().includes('Tối đa 16 cổng'), "R2: Hiện thông báo 'Tối đa 16 cổng' khi chạm giới hạn");
wCap.W.removeAt(0);
assert(!readoutText().includes('Tối đa 16 cổng'), "R2: Thông báo biến mất sau khi xoá cổng");

// N1: chiếu Bloch: |+⟩ về phía người xem (trái-xuống), |+i⟩ sang phải
function blochTip(gates) {
  const w = buildWidget({ n: '1', gates, lock: '1', shots: '10' });
  const m = /<circle cx="([\d.\-]+)" cy="([\d.\-]+)" r="4.5"/.exec(w.last('ql-bloch').innerHTML);
  return { x: +m[1], y: +m[2], html: w.last('ql-bloch').innerHTML };
}
const tp = blochTip('H0'), ti = blochTip('H0, S0'), t0 = blochTip(''), t1 = blochTip('X0');
assert(tp.x < 88 && tp.y > 88, `N1: |+⟩ nằm bên trái và phía dưới tâm (${tp.x}, ${tp.y})`);
assert(ti.x > 88, `N1: |+i⟩ nằm bên phải tâm (${ti.x})`);
assert(t0.y < 88 && t1.y > 88 && Math.abs(t0.x - 88) < 0.1, "N1: |0⟩ ở trên, |1⟩ ở dưới, cùng trục đứng");
assert(tp.html.includes('ry="20.4"'), "N1: Ellipse xích đạo có ry = 0.3R");

// N2: fmtAngle chỉ in phân số π khi khớp chính xác
const wAng = buildWidget({ n: '1', gates: 'RZ0:0.25, RZ0:0.2600', shots: '10' });
const titles = wAng.find('ql-g').map(b => b.title);
assert(titles.some(t => t.includes('π/4')), "N2: Góc π/4 in dạng phân số");
assert(titles.some(t => t.includes('0.26π') && !t.includes('π/4')), "N2: Góc 0.26π in dạng thập phân, không làm tròn thành π/4");

// R3 + E4: Grover
['grover-status-badge', 'grover-val-prob', 'grover-val-angle', 'grover-val-optk', 'grover-slider-k', 'grover-slider-val']
  .forEach(id => createMockElement(id));
const gBadge = elements.get('grover-status-badge');
const theta8 = Math.asin(1 / Math.sqrt(8));
const prob8 = (k) => Math.sin((2 * k + 1) * theta8) ** 2;
domWindow.setGroverN(8);
assert(elements.get('grover-val-optk').innerText === '2 vòng', "R3: Hiển thị vòng tối ưu có hậu tố ' vòng' (N=8 -> 2 vòng)");
domWindow.setGroverK(2);
assert(gBadge.className.includes('success'), "E4: N=8, k=2 là tối ưu");
domWindow.setGroverK(3);
assert(elements.get('grover-slider-val').innerText === 3, "R3: Nhãn grover-slider-val đồng bộ với k = 3");
assert(prob8(3) < prob8(2) && gBadge.className.includes('danger') && gBadge.innerText.includes('TỤT'), "E4: N=8, k=3 hiện huy hiệu 'XÁC SUẤT BỊ TỤT'");
domWindow.setGroverK(5);
assert(prob8(5) < prob8(2) && gBadge.className.includes('danger'), `E4: N=8, k=5 (P=${prob8(5).toFixed(3)} < ${prob8(2).toFixed(3)}) vẫn là tụt`);
domWindow.setGroverK(6);
assert(prob8(6) > prob8(2) && !gBadge.className.includes('danger') && gBadge.innerText.includes('4 truy vấn'),
  `E4: N=8, k=6 (P=${prob8(6).toFixed(3)} > tối ưu) hiện huy hiệu trung tính, tốn thêm 4 truy vấn`);
domWindow.setGroverN(4);
domWindow.setGroverK(2);
assert(gBadge.className.includes('danger'), "E4: N=4, k=2 (P=0.25 < 1.0) hiện huy hiệu tụt");

// R4: Bernstein-Vazirani chấm theo xác suất biên của thanh ghi nhập
const bvFinal = QLab.Sim.run(3, QLab.parseGates("H0, H1, X2, H2, CX0-2, CX1-2, H0, H1"));
assert(CHALLENGES[8].gradeFidelity(bvFinal) > 0.999, "R4: Bài 9 chấm xác suất biên (i & 3) == 3 đạt ~100% với lời giải");
const bvWrong = QLab.Sim.run(3, QLab.parseGates("H0, H1, X2, H2, CX0-2, H0, H1"));
assert(CHALLENGES[8].gradeFidelity(bvWrong) < 0.6, "R4: Bài 9 từ chối oracle thiếu CX1-2 (xác suất biên thấp)");

// R5: mọi bộ 3 CNOT tráo hợp lệ
const ch8Alt = testVerifyChallengeWithGates(7, "X0, CX0-1, CX1-0, CX0-1");
assert(ch8Alt.isSuccess, "R5: Bài 8 chấp nhận CX0-1, CX1-0, CX0-1");
const ch8Rev = testVerifyChallengeWithGates(7, "X0, CX1-0, CX0-1, CX1-0");
assert(ch8Rev.isSuccess, "R5: Bài 8 chấp nhận CX1-0, CX0-1, CX1-0");
const ch8Bad = testVerifyChallengeWithGates(7, "X0, CX0-1, CX0-1, CX0-1");
assert(ch8Bad.isFail, "R5: Bài 8 từ chối 3 CNOT cùng chiều");

// N3: Grover 2 qubit với diffuser dạng Z
const ch10Z = testVerifyChallengeWithGates(9, "H0, H1, CZ0-1, H0, H1, Z0, Z1, CZ0-1, H0, H1");
assert(ch10Z.isSuccess, "N3: Bài 10 chấp nhận diffuser dạng Z (Z0, Z1, CZ0-1)");
const ch10ZBad = testVerifyChallengeWithGates(9, "H0, H1, CZ0-1, H0, H1, Z0, CZ0-1, H0, H1");
assert(!ch10ZBad.isSuccess, "N3: Diffuser dạng Z thiếu Z1 bị từ chối");

// N4: cổng H trên Bloch dùng công thức tổng quát (không bắn về góc cố định)
const blochSrc = practiceJs.slice(practiceJs.indexOf("case 'H':"), practiceJs.indexOf("case 'S':"));
assert(!/< 0\.05/.test(blochSrc), "N4: Cổng H trên Bloch không còn các trường hợp đặc biệt snap góc");

// N5/N6: CHSH
assert(practiceJs.includes('for (let i = 0; i < batchLast.length; i++)'), "N5: Lịch sử CHSH duyệt xuôi để vòng mới nhất nằm đầu");
assert(practiceJs.includes('Math.cos(CHSH_A[x] - CHSH_B[y]) ** 2'), "N6: Chiến lược lượng tử dùng góc đo thật");
domWindow.setChshStrategy('quantum');
domWindow.simulateChsh100();
const chshMount = elements.get('chsh-game-mount').innerHTML;
const rounds = +/Số Vòng Đã Chơi<\/span>\s*<span class="chsh-num">(\d+)/.exec(chshMount)[1];
assert(rounds === 100, "N5: Mô phỏng nhanh chạy đủ 100 vòng");
const firstRound = +/<span>#(\d+)<\/span>/.exec(chshMount)[1];
assert(firstRound === 100, `N5: Dòng đầu bảng lịch sử là vòng mới nhất (#${firstRound})`);
for (let k = 0; k < 20; k++) domWindow.simulateChsh100();
const wins = +/Số Vòng Thắng<\/span>\s*<span class="chsh-num">(\d+)/.exec(elements.get('chsh-game-mount').innerHTML)[1];
const tot = +/Số Vòng Đã Chơi<\/span>\s*<span class="chsh-num">(\d+)/.exec(elements.get('chsh-game-mount').innerHTML)[1];
assert(Math.abs(wins / tot - Math.cos(Math.PI / 8) ** 2) < 0.06, `N6: Tỉ lệ thắng lượng tử ≈ cos²(π/8) ≈ 0.854 (đo ${(wins / tot).toFixed(3)} trên ${tot} vòng)`);
domWindow.setChshStrategy('classical');

// N7: QEC không nói quá
domWindow.injectQecError(1);
domWindow.runQecSyndrome();
domWindow.applyQecCorrection();
const qecHtml = elements.get('qec-lab-mount').innerHTML;
assert(!qecHtml.includes('100%'), "N7: QEC không còn tuyên bố 'phục hồi 100%'");
assert(qecHtml.includes('lỗi lật bit đơn') && qecHtml.includes('lỗi logic'), "N7: QEC nêu rõ chỉ sửa lỗi đơn, hai lần lật gây lỗi logic");
assert(qecHtml.includes('(q0⊕q1, q1⊕q2)'), "N7: Hội chứng ghi rõ thứ tự (q0⊕q1, q1⊕q2)");
domWindow.injectQecError(-1);

// N8: nhãn |−1⟩ theo thứ tự Qiskit
assert(CHALLENGES[5].targetDesc.includes('|−1⟩') && !CHALLENGES[5].targetDesc.includes('|1-⟩'), "N8: Bài 6 ghi nhãn |−1⟩ theo thứ tự Qiskit");

// ── Summary ────────────────────────────────────────────────────────────────
console.log("\n==================================================================");
console.log(`  KẾT QUẢ KIỂM THỬ: ${passedTests} passed, ${failedTests} failed`);
console.log("==================================================================");

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log("🎉 TẤT CẢ TEST CASES ĐÃ CHUYỂN XANH HOÀN HẢO!\n");
  process.exit(0);
}
