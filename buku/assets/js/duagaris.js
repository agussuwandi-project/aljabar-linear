/* Detektif Dua Garis: jenis solusi SPL 2 x 2. Buku Ajar Aljabar Linear, Bab 3. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="duagaris"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const NS = "http://www.w3.org/2000/svg", S = 36, XM = -3, YM = -3, W = 13 * S, H = 10 * S, px = (x) => (x - XM) * S, py = (y) => H - (y - YM) * S;
  const ang = (x) => (Math.round(x * 100) / 100).toString().replace(".", DES).replace("-", "−");
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const AWAL = [[1, 2, 8], [3, 4, 20]], SIAP = [[T("Berpotongan", "Crossing"), [[1, 2, 8], [3, 4, 20]]], [T("Sejajar", "Parallel"), [[1, 2, 8], [3, 6, 30]]], [T("Berimpit", "Coinciding"), [[1, 2, 8], [2, 4, 16]]]];
  const suku = (a, b, c) => { const s = []; if (a) s.push(`${a === 1 ? "" : a === -1 ? "−" : ang(a)}x`); if (b) s.push(`${s.length ? (b < 0 ? " − " : " + ") : b < 0 ? "−" : ""}${Math.abs(b) === 1 ? "" : ang(Math.abs(b))}y`); return `${s.join("") || "0"} = ${ang(c)}`; };
  function build(root) {
    let B = AWAL.map((r) => r.slice()); const W2 = ["#21346B", "#0E8C6E"], N = [T("koefisien x", "coefficient of x"), T("koefisien y", "coefficient of y"), T("ruas kanan", "right side")];
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Detektif Dua Garis", "Two-Line Detective")}</div>
      <div class="sim-sub">${T("Ubah angka pada kedua persamaan, lalu lihat garis, hasil eliminasi, dan jenis solusinya.", "Change the numbers in the two equations and watch the lines, the elimination result, and the type of solution.")}</div></div>
      <div class="dg-wadah"></div>
      ${B.map((_, i) => `<div class="sim-options dg-baris"><b style="color:${W2[i]}">${T("Garis", "Line")} ${i + 1}</b>${N.map((n, k) => `<label>${n} <input type="number" step="1" min="-30" max="60" data-g="${i}" data-k="${k}" aria-label="${T("garis", "line")} ${i + 1}, ${n}"></label>`).join("")}</div>`).join("")}
      <div class="sim-options">${SIAP.map(([n], i) => `<button class="sim-btn" data-p="${i}">${n}</button>`).join("")}</div>
      <div class="sim-readout" aria-live="polite"></div>`;
    const s = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "img", "aria-label": T("Dua garis pada bidang koordinat", "Two lines on a coordinate plane") }); root.querySelector(".dg-wadah").appendChild(s);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, s);
    for (let x = XM; x <= 10; x++) el("line", { x1: px(x), y1: 0, x2: px(x), y2: H, stroke: x ? "#E4E1D8" : "#8A8F9E", "stroke-width": x ? 1 : 1.6 }, s);
    for (let y = YM; y <= 7; y++) el("line", { x1: 0, y1: py(y), x2: W, y2: py(y), stroke: y ? "#E4E1D8" : "#8A8F9E", "stroke-width": y ? 1 : 1.6 }, s);
    for (const v of [2, 4, 6, 8]) { el("text", { x: px(v), y: py(0) + 15, "text-anchor": "middle", "font-size": 11, fill: "#5B6478" }, s).textContent = v; if (v < 7) el("text", { x: px(0) - 7, y: py(v) + 4, "text-anchor": "end", "font-size": 11, fill: "#5B6478" }, s).textContent = v; }
    const g = el("g", {}, s);
    function gambar() {
      g.innerHTML = ""; const [[a, b, c], [d, e, f]] = B, D = a * e - b * d, kosong = B.findIndex((r) => !r[0] && !r[1]);
      root.querySelectorAll("[data-g]").forEach((x) => { if (document.activeElement !== x) x.value = B[+x.dataset.g][+x.dataset.k]; });
      B.forEach(([p, q, r], i) => { if (!p && !q) return; const t = q ? [[-20, (r + 20 * p) / q], [30, (r - 30 * p) / q]] : [[r / p, -20], [r / p, 30]]; el("line", { x1: px(t[0][0]), y1: py(t[0][1]), x2: px(t[1][0]), y2: py(t[1][1]), stroke: W2[i], "stroke-width": i ? 3 : 5.5, "stroke-dasharray": i ? "10 6" : "none" }, g); });
      const out = root.querySelector(".sim-readout"), pers = `<span style="color:${W2[0]}">${suku(a, b, c)}</span> ${T("dan", "and")} <span style="color:${W2[1]}">${suku(d, e, f)}</span>. `;
      if (kosong >= 0) { out.innerHTML = pers + T("Koefisien x dan y tidak boleh keduanya nol, karena persamaannya tidak lagi menjadi garis.", "The coefficients of x and y must not both be zero, because the equation is then no longer a line."); return; }
      let el2 = ""; if (a) { const m = d / a; el2 = T("Setelah eliminasi, baris 2 menjadi ", "After elimination, row 2 becomes ") + `(0, ${ang(e - m * b)} | ${ang(f - m * c)}). `; }
      if (Math.abs(D) > 1e-9) { const x = (c * e - b * f) / D, y = (a * f - c * d) / D; el("circle", { cx: px(x), cy: py(y), r: 6, fill: "#C2413A" }, g); const di = x > XM && x < 10 && y > YM && y < 7; out.innerHTML = pers + el2 + T("Kedua garis berpotongan, jadi SPL ini punya <b>tepat satu solusi</b>: ", "The lines cross, so this system has <b>exactly one solution</b>: ") + `(${ang(x)}${EN ? "," : Number.isInteger(x) && Number.isInteger(y) ? "," : ";"} ${ang(y)}).` + (di ? "" : T(" Titik potongnya berada di luar gambar.", " The crossing point is outside the picture.")); }
      else if (Math.abs(a * f - c * d) < 1e-9 && Math.abs(b * f - c * e) < 1e-9) out.innerHTML = pers + el2 + T("Kedua garis berimpit, jadi solusinya <b>tak hingga banyaknya</b>.", "The lines coincide, so there are <b>infinitely many solutions</b>.");
      else out.innerHTML = pers + el2 + T("Kedua garis sejajar, jadi SPL ini <b>tidak punya solusi</b>.", "The lines are parallel, so this system has <b>no solution</b>.");
    }
    root.querySelectorAll("[data-g]").forEach((x) => x.addEventListener("input", () => { B[+x.dataset.g][+x.dataset.k] = Number(x.value) || 0; gambar(); }));
    root.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { B = SIAP[+b.dataset.p][1].map((r) => r.slice()); gambar(); }));
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="duagaris"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
