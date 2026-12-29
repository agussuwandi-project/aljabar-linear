/* Penggaris Luas: determinan sebagai luas jajargenjang bertanda. Buku Ajar Aljabar Linear, Bab 11. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="penggaris"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",", RIB = EN ? "," : ".";
  const NS = "http://www.w3.org/2000/svg", S = 38, XM = 5.5, YM = 4.5, W = 2 * XM * S, H = 2 * YM * S, WR = { a: "#21346B", b: "#B7791F" };
  const IKAN = [[0, 0], [.8, .7], [1.8, .2], [3, 1], [2.2, 1.6], [1.7, 2.2], [1.4, 1.6], [.8, 1.3], [0, 2]], LUAS = 330;
  const SIAP = [[T("Persegi satuan", "Unit square"), [1, 0], [0, 1]], [T("Dilebarkan", "Widened"), [2, 0], [0, 1]], [T("Dimiringkan", "Sheared"), [1, -.5], [0, 1]], [T("Cermin", "Mirror"), [-1, 0], [0, 1]], [T("Jajargenjang", "Parallelogram"), [3, 1], [1, 2]], [T("Dibalik", "Flipped"), [1, 2], [3, 1]]];
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const ang = (x) => { const [u, v] = String(Math.round(Math.abs(x) * 100) / 100).split("."); return (x < 0 && +`${u}.${v || 0}` ? "−" : "") + u.replace(/\B(?=(\d{3})+(?!\d))/g, RIB) + (v ? DES + v : ""); }, kur = (x) => (x < 0 ? `(${ang(x)})` : ang(x));
  const px = ([x, y]) => [(x + XM) * S, (YM - y) * S], det = (a, b) => a[0] * b[1] - b[0] * a[1], kali = (a, b, [x, y]) => [x * a[0] + y * b[0], x * a[1] + y * b[1]];
  const segi = (P) => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y; }, 0) / 2;
  window.__penggaris = { det, luasIkan: (a, b) => segi(IKAN.map((p) => kali(a, b, p))) * 100, luasPetak: (a, b) => segi([[0, 0], a, [a[0] + b[0], a[1] + b[1]], b]) };
  function build(root) {
    let D = { a: [2, 1], b: [0, 2] }, seret = null;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Penggaris Luas", "The Area Ruler")}</div>
      <div class="sim-sub">${T("Seret ujung panah biru, kolom pertama, dan ujung panah kuning, kolom kedua.", "Drag the tip of the blue arrow, the first column, and the tip of the yellow arrow, the second column.")}</div></div>
      <div class="pg-tata"><div class="pg-bidang"></div><div class="pg-ikan"></div></div>
      <div class="sim-options">${SIAP.map(([n], i) => `<button class="sim-btn" data-p="${i}">${n}</button>`).join("")}</div>
      <div class="sim-stats dt-info"></div><div class="sim-readout" aria-live="polite"></div>`;
    const $ = (s) => root.querySelector(s), svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "group", "aria-label": T("Jajargenjang dari kedua kolom matriks di atas kertas berpetak", "The parallelogram made by the two columns of the matrix on squared paper") }, $(".pg-bidang"));
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, svg);
    for (let x = -5; x <= 5; x++) el("line", { x1: px([x, 0])[0], x2: px([x, 0])[0], y1: 0, y2: H, stroke: x ? "#DDD9CD" : "#8A8F9E", "stroke-width": x ? 1 : 1.5 }, svg);
    for (let y = -4; y <= 4; y++) el("line", { y1: px([0, y])[1], y2: px([0, y])[1], x1: 0, x2: W, stroke: y ? "#DDD9CD" : "#8A8F9E", "stroke-width": y ? 1 : 1.5 }, svg);
    const jj = el("polygon", { "fill-opacity": .3, "stroke-width": 2.4, "stroke-linejoin": "round" }, svg), gP = el("g", {}, svg), gH = el("g", {}, svg);
    const kecil = el("svg", { viewBox: "0 0 240 240", class: "b2d-svg", role: "img", "aria-label": T("Ikan sebelum dan sesudah transformasi", "The fish before and after the transformation") }, $(".pg-ikan"));
    el("rect", { x: 0, y: 0, width: 240, height: 240, fill: "#FFFDF8", rx: 12 }, kecil); const asli = el("polygon", { fill: "none", stroke: "#5B6478", "stroke-width": 1.5, "stroke-dasharray": "4 4" }, kecil), baru = el("polygon", { "fill-opacity": .32, "stroke-width": 2.4, "stroke-linejoin": "round" }, kecil), mata = el("circle", { r: 3.6, fill: "#1D2333" }, kecil);
    function panah(q, w) {
      const [x1, y1] = px([0, 0]), [x2, y2] = px(q), L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, z = Math.min(15, L * .6);
      el("line", { x1, y1, x2: x2 - ux * z * .8, y2: y2 - uy * z * .8, stroke: w, "stroke-width": 5 }, gP); el("polygon", { points: `${x2},${y2} ${x2 - ux * z - uy * z * .45},${y2 - uy * z + ux * z * .45} ${x2 - ux * z + uy * z * .45},${y2 - uy * z - ux * z * .45}`, fill: w }, gP);
    }
    function gambar() {
      const { a, b } = D, d = det(a, b), nol = Math.abs(d) < 1e-9, w = nol ? "#5B6478" : d > 0 ? "#0E8C6E" : "#C2413A"; gP.innerHTML = "";
      jj.setAttribute("points", [[0, 0], a, [a[0] + b[0], a[1] + b[1]], b].map((p) => px(p).join(",")).join(" ")); jj.setAttribute("fill", w); jj.setAttribute("stroke", w); panah(a, WR.a); panah(b, WR.b);
      ["a", "b"].forEach((n) => { const q = root.querySelector(`[data-h="${n}"]`), [x, y] = px(D[n]); q.setAttribute("cx", x); q.setAttribute("cy", y); q.setAttribute("aria-label", (n === "a" ? T("Kolom pertama, ", "First column, ") : T("Kolom kedua, ", "Second column, ")) + D[n].map(ang).join(T(" dan ", " and "))); });
      const Q = IKAN.map((p) => kali(a, b, p)), semua = Q.concat(IKAN), x0 = Math.min(...semua.map((p) => p[0])), x1 = Math.max(...semua.map((p) => p[0])), y0 = Math.min(...semua.map((p) => p[1])), y1 = Math.max(...semua.map((p) => p[1])), k = 212 / Math.max(x1 - x0, y1 - y0), f = ([x, y]) => [120 + (x - (x0 + x1) / 2) * k, 120 - (y - (y0 + y1) / 2) * k];
      asli.setAttribute("points", IKAN.map((p) => f(p).join(",")).join(" ")); baru.setAttribute("points", Q.map((p) => f(p).join(",")).join(" ")); baru.setAttribute("fill", w); baru.setAttribute("stroke", w); const m = f(kali(a, b, [2.35, 1.1])); mata.setAttribute("cx", m[0]); mata.setAttribute("cy", m[1]);
      const kol = (p, c) => `<td style="color:${c};font-weight:700">${ang(p)}</td>`;
      $(".dt-info").innerHTML = `<span>A = <table class="mini-mat"><tr>${kol(a[0], WR.a)}${kol(b[0], WR.b)}</tr><tr>${kol(a[1], WR.a)}${kol(b[1], WR.b)}</tr></table></span><span>det A = ${kur(a[0])} · ${kur(b[1])} − ${kur(b[0])} · ${kur(a[1])} = <b>${ang(d)}</b></span>`;
      const L = Math.abs(d);
      $(".sim-readout").innerHTML = nol ? T("<b>Determinannya 0.</b> Jajargenjangnya habis dan ikannya menjadi garis atau titik. Tidak ada cara mengembalikannya.", "<b>The determinant is 0.</b> The parallelogram is gone and the fish has become a line or a point. There is no way to bring it back.")
        : T(`Luas jajargenjang: <b>${ang(L)} petak</b>. Luas ikan: ${ang(L)} · ${LUAS} = <b>${ang(L * LUAS)} cm²</b>. `, `Area of the parallelogram: <b>${ang(L)} ${L === 1 ? "square" : "squares"}</b>. Area of the fish: ${ang(L)} · ${LUAS} = <b>${ang(L * LUAS)} cm²</b>. `) + (d > 0 ? T("Arah hadapnya tetap.", "Its orientation is kept.") : T("<b>Ikannya terbalik.</b>", "<b>The fish is flipped.</b>"));
    }
    const posisi = (e) => { const r = svg.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 * XM - XM, YM - ((e.clientY - r.top) / r.height) * 2 * YM]; }, jepit = (x, m) => Math.max(-m, Math.min(m, Math.round(x * 2) / 2)) + 0;
    const set = (n, q) => { D[n] = [jepit(q[0], 5), jepit(q[1], 4)]; gambar(); };
    ["a", "b"].forEach((n) => {
      const h = el("circle", { r: 22, fill: WR[n], "fill-opacity": .13, stroke: WR[n], "stroke-width": 1.5, class: "b2d-pegangan", tabindex: 0, role: "button", "data-h": n }, gH);
      h.addEventListener("pointerdown", (e) => { seret = n; h.setPointerCapture(e.pointerId); e.preventDefault(); }); h.addEventListener("pointermove", (e) => { if (seret === n) set(n, posisi(e)); }); ["pointerup", "pointercancel"].forEach((x) => h.addEventListener(x, () => { seret = null; }));
      h.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-.5, 0], ArrowRight: [.5, 0], ArrowUp: [0, .5], ArrowDown: [0, -.5] }[e.key]; if (!d) return; e.preventDefault(); set(n, [D[n][0] + d[0], D[n][1] + d[1]]); });
    });
    root.querySelectorAll("[data-p]").forEach((t) => t.addEventListener("click", () => { const [, p, q] = SIAP[+t.dataset.p]; D = { a: [...p], b: [...q] }; gambar(); })); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="penggaris"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
