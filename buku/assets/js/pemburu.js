/* Pemburu Arah: mencari vektor x yang segaris dengan A x. Buku Ajar Aljabar Linear, Bab 13. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="pemburu"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",", NS = "http://www.w3.org/2000/svg", S = 74, M = 2.6, W = 2 * M * S;
  const SOAL = [[T("Kaus Sinta", "Sinta's shirt"), [1.5, .5, .5, 1.5]], [T("Tarikan serong", "Slanted pull"), [1, 1, .25, 1]], [T("Cermin y = x", "Mirror y = x"), [0, 1, 1, 0]], [T("Geser miring", "Shear"), [1, 1, 0, 1]], [T("Proyeksi", "Projection"), [1, 0, 0, 0]], [T("Putaran 90°", "Rotation 90°"), [0, -1, 1, 0]]];
  // nilai dan arah eigen matriks 2 × 2 [a, b, c, d]; daftar [lambda, sudut dalam derajat 0 sampai 180]
  function eigen([a, b, c, d]) {
    const t = a + d, D = t * t / 4 - (a * d - b * c); if (D < -1e-12) return []; const r = Math.sqrt(Math.max(0, D)), L = r < 1e-9 ? [t / 2] : [t / 2 + r, t / 2 - r];
    return L.map((l) => { const [x, y] = Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(c) > 1e-9 ? [l - d, c] : Math.abs(l - a) < 1e-9 ? [1, 0] : [0, 1]; return [l, ((Math.atan2(y, x) * 180) / Math.PI + 360) % 180]; });
  }
  window.__pemburu = { eigen, SOAL };
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }, px = ([x, y]) => [(x + M) * S, (M - y) * S], ang = (x) => String(Math.round(x * 100) / 100 + 0).replace(".", DES).replace("-", "−"), vek = (v) => `(${v.map(ang).join(EN ? ", " : "; ")})`;
  function build(root) {
    let no = 0, th = 0, temu = SOAL.map(() => new Set()), seret = false;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Pemburu Arah", "Direction Hunter")}</div>
      <div class="sim-sub">${T("Seret ujung panah biru, x. Panah kuning adalah A x. Cari arah yang membuat keduanya segaris.", "Drag the tip of the blue arrow, x. The yellow arrow is A x. Find the directions where the two lie on one line.")}</div></div>
      <div class="sim-options" data-soal>${SOAL.map(([n], i) => `<button class="sim-btn" data-n="${i}">${n}</button>`).join("")}</div>
      <div class="pm-wadah"></div><div class="pl-atur"><label>${T("arah x", "direction of x")} = <b data-l></b><input type="range" min="0" max="359" step="1" data-t></label></div>
      <div class="sim-stats pm-info"></div><div class="sim-readout" aria-live="polite"></div>`;
    const q = (s) => root.querySelector(s), svg = el("svg", { viewBox: `0 0 ${W} ${W}`, class: "b2d-svg", role: "group", "aria-label": T("Vektor x dan hasil kalinya A x", "The vector x and its image A x") }, q(".pm-wadah")); el("rect", { x: 0, y: 0, width: W, height: W, fill: "#FFFDF8", rx: 12 }, svg);
    for (let k = -2; k <= 2; k++) { el("line", { x1: px([k, 0])[0], x2: px([k, 0])[0], y1: 0, y2: W, stroke: k ? "#E4E1D8" : "#8A8F9E", "stroke-width": k ? 1 : 1.4 }, svg); el("line", { y1: px([0, k])[1], y2: px([0, k])[1], x1: 0, x2: W, stroke: k ? "#E4E1D8" : "#8A8F9E", "stroke-width": k ? 1 : 1.4 }, svg); }
    const elips = el("polygon", { fill: "#B7791F", "fill-opacity": .07, stroke: "#B7791F", "stroke-width": 1.4, "stroke-dasharray": "4 4" }, svg); el("circle", { cx: W / 2, cy: W / 2, r: S, fill: "none", stroke: "#21346B", "stroke-width": 1.2, "stroke-dasharray": "4 4" }, svg); const gG = el("g", {}, svg), gP = el("g", {}, svg);
    const h = el("circle", { r: 21, fill: "#21346B", "fill-opacity": .12, stroke: "#21346B", "stroke-width": 1.4, class: "b2d-pegangan", tabindex: 0, role: "slider", "aria-label": T("Arah x", "Direction of x"), "aria-valuemin": 0, "aria-valuemax": 359 }, svg);
    function panah(v, w, tebal) { const [x1, y1] = px([0, 0]), [x2, y2] = px(v), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) { el("circle", { cx: x1, cy: y1, r: 5, fill: w }, gP); return; } const ux = (x2 - x1) / L, uy = (y2 - y1) / L, z = Math.min(15, L * .6); el("line", { x1, y1, x2: x2 - ux * z * .8, y2: y2 - uy * z * .8, stroke: w, "stroke-width": tebal }, gP); el("polygon", { points: `${x2},${y2} ${x2 - ux * z - uy * z * .45},${y2 - uy * z + ux * z * .45} ${x2 - ux * z + uy * z * .45},${y2 - uy * z - ux * z * .45}`, fill: w }, gP); }
    function gambar() {
      const A = SOAL[no][1], E = eigen(A), r = (th * Math.PI) / 180; let kena = null, sudut = r;
      E.forEach(([l, s], i) => { const d = Math.abs(((th - s + 90 + 720) % 180) - 90); if (d <= 1.01) { kena = [l, i]; const arah = Math.abs(((th - s + 180 + 720) % 360) - 180) < 90 ? s : s + 180; sudut = (arah * Math.PI) / 180; } });
      const x = [Math.cos(sudut), Math.sin(sudut)], y = [A[0] * x[0] + A[1] * x[1], A[2] * x[0] + A[3] * x[1]]; if (kena) temu[no].add(kena[1]); gP.innerHTML = gG.innerHTML = "";
      [...temu[no]].forEach((i) => { const s = (E[i][1] * Math.PI) / 180, a = px([4 * Math.cos(s), 4 * Math.sin(s)]), b = px([-4 * Math.cos(s), -4 * Math.sin(s)]); el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#C2413A", "stroke-width": 1.8, "stroke-dasharray": "7 5" }, gG); });
      elips.setAttribute("points", Array.from({ length: 90 }, (_, k) => { const t = (k * Math.PI) / 45, u = Math.cos(t), v = Math.sin(t); return px([A[0] * u + A[1] * v, A[2] * u + A[3] * v]).join(","); }).join(" "));
      if (Math.hypot(...y) >= 1) { panah(y, "#B7791F", 6); panah(x, "#21346B", 4); } else { panah(x, "#21346B", 6); panah(y, "#B7791F", 4); }
      const [cx, cy] = px(x); h.setAttribute("cx", cx); h.setAttribute("cy", cy); h.setAttribute("aria-valuenow", th); q("[data-t]").value = th; q("[data-l]").textContent = th + "°"; root.querySelectorAll("[data-n]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === no)));
      q(".pm-info").innerHTML = `<span>A = <table class="mini-mat"><tr><td>${ang(A[0])}</td><td>${ang(A[1])}</td></tr><tr><td>${ang(A[2])}</td><td>${ang(A[3])}</td></tr></table></span><span>x = ${vek(x)}</span><span>A x = ${vek(y)}</span>`;
      const n = temu[no].size, sisa = E.length - n, jum = sisa === 0 && E.length ? T(` Semua arah eigennya sudah ditemukan: ${E.length === 1 ? "hanya satu." : "ada dua."}`, ` You have found every eigen direction: ${E.length === 1 ? "there is only one." : "there are two."}`) : "";
      q(".sim-readout").innerHTML = kena ? T(`<b>Segaris.</b> A x adalah ${ang(kena[0])} kali x, jadi nilai eigennya <b>${ang(kena[0])}</b>.`, `<b>On one line.</b> A x is ${ang(kena[0])} times x, so the eigenvalue is <b>${ang(kena[0])}</b>.`) + jum : (E.length ? T("Kedua panah belum segaris.", "The two arrows are not on one line yet.") + jum : T("Kedua panah tidak segaris. Coba putar satu lingkaran penuh. Adakah arah yang berhasil?", "The two arrows are not on one line. Try a full circle. Does any direction work?"));
    }
    const set = (d) => { th = ((Math.round(d) % 360) + 360) % 360; gambar(); }, posisi = (e) => { const b = svg.getBoundingClientRect(); return (Math.atan2(b.top + b.height / 2 - e.clientY, e.clientX - b.left - b.width / 2) * 180) / Math.PI; };
    h.addEventListener("pointerdown", (e) => { seret = true; h.setPointerCapture(e.pointerId); e.preventDefault(); }); h.addEventListener("pointermove", (e) => { if (seret) set(posisi(e)); }); ["pointerup", "pointercancel"].forEach((n) => h.addEventListener(n, () => { seret = false; }));
    h.addEventListener("keydown", (e) => { const d = { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); set(th + d); } }); q("[data-t]").addEventListener("input", (e) => set(+e.target.value)); root.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => { no = +b.dataset.n; th = 10; gambar(); })); th = 10; gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="pemburu"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
