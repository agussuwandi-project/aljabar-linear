/* Penampil 3D Tiga Bidang. Buku Ajar Aljabar Linear, Bab 3. Tanpa pustaka luar.
   Bidang dipotong dengan kubus [0, L]^3, lalu setiap bidang dibelah oleh bidang lain supaya urutan gambarnya benar.
   Pemakaian: <div class="sim" data-sim="bidang3d"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const NS = "http://www.w3.org/2000/svg", L = 5, W = 440, H = 360, SK = 41, WARNA = ["#21346B", "#0E8C6E", "#B7791F"];
  const P1 = [[1, 1, 1], 6], P2 = [[1, -1, 1], 2];
  const KASUS = [
    { n: T("Satu titik", "One point"), B: [P1, P2, [[1, 0, -1], 2]], pers: ["x + y + z = 6", "x − y + z = 2", "x − z = 2"], sudut: [110, 25], titik: [3, 2, 1], baca: T("Ketiga bidang bertemu di titik (3, 2, 1), jadi SPL ini punya <b>tepat satu solusi</b>.", "The three planes meet at the point (3, 2, 1), so this system has <b>exactly one solution</b>.") },
    { n: T("Satu garis", "One line"), B: [P1, P2, [[1, 0, 1], 4]], pers: ["x + y + z = 6", "x − y + z = 2", "2x + 2z = 8"], sudut: [-20, 25], garis: [[[0, 2, 4], [4, 2, 0]]], baca: T("Ketiga bidang bertemu di satu garis, jadi solusinya <b>tak hingga banyaknya</b>.", "The three planes meet along one line, so there are <b>infinitely many solutions</b>.") },
    { n: T("Tidak bertemu", "No meeting"), B: [P1, P2, [[1, 0, 1], 5]], pers: ["x + y + z = 6", "x − y + z = 2", "2x + 2z = 10"], sudut: [150, 30], garis: [[[0, 2, 4], [4, 2, 0]], [[0, 1, 5], [5, 1, 0]], [[0, 3, 5], [5, 3, 0]]], baca: T("Setiap dua bidang bertemu di sebuah garis, tetapi ketiga garis itu sejajar. Tidak ada titik yang dilalui ketiganya, jadi SPL ini <b>tidak punya solusi</b>.", "Every two planes meet along a line, but the three lines are parallel. No point lies on all three planes, so this system has <b>no solution</b>.") },
  ];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sil = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], kur = (a, b) => a.map((x, i) => x - b[i]);
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  function segi([n, d]) {
    const Q = [];
    for (let a = 0; a < 3; a++) { if (!n[a]) continue; const b = (a + 1) % 3, c = (a + 2) % 3; for (const u of [0, L]) for (const v of [0, L]) { const w = (d - n[b] * u - n[c] * v) / n[a]; if (w < -1e-9 || w > L + 1e-9) continue; const p = []; p[a] = w; p[b] = u; p[c] = v; if (!Q.some((q) => Math.hypot(...kur(p, q)) < 1e-6)) Q.push(p); } }
    const o = [0, 1, 2].map((k) => Q.reduce((s, q) => s + q[k], 0) / Q.length), e1 = kur(Q[0], o), e2 = sil(n, e1), r = Math.hypot(...e1), r2 = Math.hypot(...e2);
    return Q.sort((p, q) => Math.atan2(dot(kur(p, o), e2) / r2, dot(kur(p, o), e1) / r) - Math.atan2(dot(kur(q, o), e2) / r2, dot(kur(q, o), e1) / r));
  }
  function belah(poli, [n, d]) {
    const A = [], B = [];
    poli.forEach((p, i) => { const q = poli[(i + 1) % poli.length], s = dot(n, p) - d, t = dot(n, q) - d; if (s >= -1e-9) A.push(p); if (s <= 1e-9) B.push(p); if ((s > 1e-9 && t < -1e-9) || (s < -1e-9 && t > 1e-9)) { const f = s / (s - t), m = p.map((x, k) => x + f * (q[k] - x)); A.push(m); B.push(m); } });
    return [A, B].filter((x) => x.length > 2);
  }
  function build(root) {
    let no = 0, az = KASUS[0].sudut[0], tg = KASUS[0].sudut[1], seret = null;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Penampil 3D Tiga Bidang", "3D Viewer: Three Planes")}</div>
      <div class="sim-sub">${T("Seret gambar untuk memutarnya, atau pakai tombol panah setelah gambar diklik.", "Drag the picture to rotate it, or click it and use the arrow keys.")}</div></div>
      <div class="sim-options">${KASUS.map((k, i) => `<button class="sim-btn" data-k="${i}">${k.n}</button>`).join("")}</div>
      <div class="b3-wadah"></div><div class="sim-stats b3-pers"></div><div class="sim-readout" aria-live="polite"></div>`;
    const s = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg b3-svg", tabindex: 0, role: "img", "aria-label": T("Tiga bidang di dalam kubus, dapat diputar", "Three planes inside a cube, can be rotated") }); root.querySelector(".b3-wadah").appendChild(s);
    function gambar() {
      const K = KASUS[no], a = (az * Math.PI) / 180, t = (tg * Math.PI) / 180;
      const v = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], kn = [-Math.sin(a), Math.cos(a), 0], at = sil(v, kn), o = [L / 2, L / 2, L / 2];
      const pr = (p) => { const q = kur(p, o); return [W / 2 + SK * dot(q, kn), H / 2 - SK * dot(q, at)]; }, dlm = (p) => dot(kur(p, o), v);
      s.innerHTML = ""; el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, s);
      for (let i = 0; i < 3; i++) for (const u of [0, L]) for (const w of [0, L]) { const p = [], q = []; p[i] = 0; q[i] = L; p[(i + 1) % 3] = q[(i + 1) % 3] = u; p[(i + 2) % 3] = q[(i + 2) % 3] = w; const [x1, y1] = pr(p), [x2, y2] = pr(q), sb = !u && !w; el("line", { x1, y1, x2, y2, stroke: sb ? "#5B6478" : "#D3CEC0", "stroke-width": sb ? 2 : 1 }, s); }
      const pot = []; K.B.forEach((b, i) => { let l = [segi(b)]; K.B.forEach((c, j) => { if (j !== i) l = l.flatMap((x) => belah(x, c)); }); l.forEach((x) => pot.push({ x, i, z: x.reduce((m, p) => m + dlm(p), 0) / x.length })); });
      pot.sort((p, q) => p.z - q.z).forEach(({ x, i }) => el("polygon", { points: x.map((p) => pr(p).join(",")).join(" "), fill: WARNA[i], "fill-opacity": 0.42, stroke: WARNA[i], "stroke-opacity": 0.55, "stroke-width": 1, "stroke-linejoin": "round" }, s));
      (K.garis || []).forEach(([p, q]) => { const [x1, y1] = pr(p), [x2, y2] = pr(q); el("line", { x1, y1, x2, y2, stroke: "#C2413A", "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": K.garis.length > 1 ? "9 7" : "none" }, s); });
      if (K.titik) { const [cx, cy] = pr(K.titik); el("circle", { cx, cy, r: 7, fill: "#C2413A", stroke: "#FFFDF8", "stroke-width": 2 }, s); }
      ["x", "y", "z"].forEach((n, i) => { const p = [0, 0, 0]; p[i] = L + 0.4; const [x, y] = pr(p); el("text", { x, y: y + 5, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#1D2333", stroke: "#FFFDF8", "stroke-width": 4, "paint-order": "stroke" }, s).textContent = n; });
      root.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.k === no)));
      root.querySelector(".b3-pers").innerHTML = K.pers.map((p, i) => `<span style="border-left:5px solid ${WARNA[i]}">${p}</span>`).join(""); root.querySelector(".sim-readout").innerHTML = K.baca;
    }
    const putar = (dx, dy) => { az -= dx; tg = Math.max(-85, Math.min(85, tg + dy)); gambar(); };
    s.addEventListener("pointerdown", (e) => { seret = [e.clientX, e.clientY]; s.setPointerCapture(e.pointerId); });
    s.addEventListener("pointermove", (e) => { if (!seret) return; putar((e.clientX - seret[0]) * 0.5, (e.clientY - seret[1]) * 0.5); seret = [e.clientX, e.clientY]; });
    ["pointerup", "pointercancel"].forEach((n) => s.addEventListener(n, () => { seret = null; }));
    s.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key]; if (d) { e.preventDefault(); putar(...d); } });
    root.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { no = +b.dataset.k; [az, tg] = KASUS[no].sudut; gambar(); }));
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="bidang3d"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
