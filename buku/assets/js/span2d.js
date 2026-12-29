/* Penjelajah Span: kombinasi linear dua vektor di R². Buku Ajar Aljabar Linear, Bab 5. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="span2d"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const NS = "http://www.w3.org/2000/svg", S = 40, XM = 6, YM = 5, W = 2 * XM * S, H = 2 * YM * S;
  const TARGET = [[4, 3], [-1, 3], [5, 0], [-3, -1], [3, 1]];
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const ang = (x) => (Math.round(x * 100) / 100 + 0).toString().replace(".", DES).replace("-", "−");
  const vek = (p) => `(${p.map(ang).join(p.some((x) => Math.abs(x - Math.round(x)) > 1e-9) ? T("; ", ", ") : ", ")})`;
  const px = ([x, y]) => [(x + XM) * S, (YM - y) * S], WR = { u: "#21346B", v: "#B7791F", w: "#0E8C6E" };
  function build(root) {
    let u = [1, 2], v = [2, -1], c = [1, 0], no = 0, sebar = [], seret = null;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Penjelajah Span", "Span Explorer")}</div>
      <div class="sim-sub">${T("Seret ujung u dan v, lalu atur koefisiennya. Panah hijau adalah kombinasi linearnya.", "Drag the tips of u and v, then set the coefficients. The green arrow is the linear combination.")}</div></div>
      <div class="b2d-wrap"></div>
      ${[0, 1].map((i) => `<div class="sim-options"><label style="flex:1 1 100%;display:flex;align-items:center;gap:.5rem"><b style="color:${i ? WR.v : WR.u}">c${i ? "₂" : "₁"}</b><input type="range" min="-3" max="3" step="0.5" data-c="${i}" style="flex:1" aria-label="${T("koefisien", "coefficient")} c${i + 1}"><b data-cv="${i}" style="min-width:2.6rem;text-align:right"></b></label></div>`).join("")}
      <div class="sim-options"><button class="sim-btn sim-primary" data-a="sebar">${T("Sebar 400 campuran", "Scatter 400 mixtures")}</button><button class="sim-btn" data-a="hapus">${T("Hapus titik", "Clear points")}</button><button class="sim-btn" data-a="target">${T("Target berikutnya", "Next target")}</button><button class="sim-btn" data-a="ulang">${T("Ulang dari awal", "Start over")}</button></div>
      <div class="sim-stats sp-info"></div><div class="sim-readout" aria-live="polite"></div>`;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "group", "aria-label": T("Bidang koordinat dengan vektor u, v, dan kombinasi linearnya", "Coordinate plane with vectors u, v and their linear combination") }); root.querySelector(".b2d-wrap").appendChild(svg);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, svg);
    for (let k = -XM + 1; k < XM; k++) el("line", { x1: px([k, 0])[0], x2: px([k, 0])[0], y1: 0, y2: H, stroke: k ? "#E4E1D8" : "#8A8F9E", "stroke-width": k ? 1 : 1.8 }, svg);
    for (let k = -YM + 1; k < YM; k++) el("line", { y1: px([0, k])[1], y2: px([0, k])[1], x1: 0, x2: W, stroke: k ? "#E4E1D8" : "#8A8F9E", "stroke-width": k ? 1 : 1.8 }, svg);
    const gT = el("g", {}, svg), gP = el("g", {}, svg), gH = el("g", {}, svg), $ = (s) => root.querySelector(s);
    function panah(p, q, w, tebal, putus) {
      const [x1, y1] = px(p), [x2, y2] = px(q), L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.min(15, L * .6);
      el("line", { x1, y1, x2: x2 - ux * k * .8, y2: y2 - uy * k * .8, stroke: w, "stroke-width": tebal, "stroke-dasharray": putus ? "6 5" : "none" }, gP);
      if (!putus) el("polygon", { points: `${x2},${y2} ${x2 - ux * k - uy * k * .45},${y2 - uy * k + ux * k * .45} ${x2 - ux * k + uy * k * .45},${y2 - uy * k - ux * k * .45}`, fill: w }, gP);
    }
    const tulisan = (t, p, w, dx, dy) => { const [x, y] = px(p); el("text", { x: Math.max(14, Math.min(W - 14, x + dx)), y: Math.max(18, Math.min(H - 8, y + dy)), fill: w, "font-size": 23, "font-weight": 700, "text-anchor": "middle", stroke: "#FFFDF8", "stroke-width": 4, "paint-order": "stroke" }, gP).textContent = t; };
    const det = () => u[0] * v[1] - u[1] * v[0], nol = (p) => !p[0] && !p[1];
    const bentuk = () => (nol(u) && nol(v) ? 0 : det() ? 2 : 1);
    function keTarget(t) {   // koefisien menuju target, atau null
      if (det()) { const d = det(); return [(t[0] * v[1] - t[1] * v[0]) / d, (u[0] * t[1] - u[1] * t[0]) / d]; }
      const w = nol(u) ? v : u; if (nol(w) || Math.abs(w[0] * t[1] - w[1] * t[0]) > 1e-9) return null; const k = (t[0] * w[0] + t[1] * w[1]) / (w[0] ** 2 + w[1] ** 2); return nol(u) ? [0, k] : [k, 0];
    }
    function gambar() {
      gT.innerHTML = gP.innerHTML = "";
      sebar.forEach(([a, b]) => { const p = [a * u[0] + b * v[0], a * u[1] + b * v[1]]; if (Math.abs(p[0]) > XM || Math.abs(p[1]) > YM) return; const [cx, cy] = px(p); el("circle", { cx, cy, r: 3, fill: WR.w, "fill-opacity": .5 }, gT); });
      const t = TARGET[no], [tx, ty] = px(t), a = [c[0] * u[0], c[0] * u[1]], w = [a[0] + c[1] * v[0], a[1] + c[1] * v[1]], kena = Math.hypot(w[0] - t[0], w[1] - t[1]) < 1e-9;
      el("circle", { cx: tx, cy: ty, r: 13, fill: "none", stroke: "#C2413A", "stroke-width": 3.5 }, gP); el("circle", { cx: tx, cy: ty, r: 4, fill: "#C2413A" }, gP);
      panah([0, 0], a, WR.u, 3, true); panah(a, w, WR.v, 3, true); panah([0, 0], u, WR.u, 4.5); panah([0, 0], v, WR.v, 4.5); panah([0, 0], w, WR.w, 5);
      if (!nol(u)) tulisan("u", u, WR.u, u[0] < 0 ? -28 : 28, u[1] < 0 ? 26 : -14); if (!nol(v)) tulisan("v", v, WR.v, v[0] < 0 ? -28 : 28, v[1] < 0 ? 26 : -14);
      [["u", u], ["v", v]].forEach(([n, p]) => { const h = root.querySelector(`[data-h="${n}"]`), [x, y] = px(p); h.setAttribute("cx", x); h.setAttribute("cy", y); h.setAttribute("aria-label", T(`Ujung vektor ${n}, `, `Tip of vector ${n}, `) + vek(p)); });
      [0, 1].forEach((i) => { root.querySelector(`[data-c="${i}"]`).value = c[i]; root.querySelector(`[data-cv="${i}"]`).textContent = ang(c[i]); });
      const B = [T("hanya titik asal", "only the origin"), T("garis melalui titik asal", "a line through the origin"), T("seluruh R²", "all of R²")][bentuk()];
      $(".sp-info").innerHTML = `<span>u = ${vek(u)}</span><span>v = ${vek(v)}</span><span>c₁u + c₂v = <b>${vek(w)}</b></span><span>${T("bentuk span", "shape of the span")}: <b>${sebar.length ? B : T("sebar dulu", "scatter first")}</b></span>`;
      const k = keTarget(t); let r = `${T("Target", "Target")} ${vek(t)}: `;
      if (kena) r += `<b>${T("tercapai!", "reached!")}</b> ${ang(c[0])}u ${c[1] < 0 ? "−" : "+"} ${ang(Math.abs(c[1]))}v = ${vek(t)}.`;
      else if (!k) r += `<b>${T("tidak mungkin dicapai", "impossible to reach")}</b>. ${T("Target ini berada di luar span u dan v.", "This target is outside the span of u and v.")}`;
      else if (k.some((x) => Math.abs(x) > 3 || Math.abs(x * 2 - Math.round(x * 2)) > 1e-9)) r += T("ada di dalam span, tetapi koefisiennya tidak ada di penggeser. Hitung sendiri dengan SPL.", "it is in the span, but its coefficients are not on the sliders. Compute them with a system of equations.");
      else r += T("belum tercapai. Geser c₁ dan c₂.", "not reached yet. Move c₁ and c₂.");
      $(".sim-readout").innerHTML = r;
    }
    const posisi = (e) => { const b = svg.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * 2 * XM - XM, YM - ((e.clientY - b.top) / b.height) * 2 * YM]; };
    const set = (n, p) => { const q = [Math.max(-5, Math.min(5, Math.round(p[0]))), Math.max(-4, Math.min(4, Math.round(p[1])))]; if (n === "u") u = q; else v = q; gambar(); };
    ["u", "v"].forEach((n) => {
      const h = el("circle", { r: 23, fill: WR[n], "fill-opacity": .14, stroke: WR[n], "stroke-width": 1.5, class: "b2d-pegangan", tabindex: 0, role: "button", "data-h": n }, gH);
      h.addEventListener("pointerdown", (e) => { seret = n; h.setPointerCapture(e.pointerId); e.preventDefault(); });
      h.addEventListener("pointermove", (e) => { if (seret === n) set(n, posisi(e)); }); ["pointerup", "pointercancel"].forEach((x) => h.addEventListener(x, () => { seret = null; }));
      h.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); const p = n === "u" ? u : v; set(n, [p[0] + d[0], p[1] + d[1]]); });
    });
    root.querySelectorAll("[data-c]").forEach((s) => s.addEventListener("input", () => { c[+s.dataset.c] = +s.value; gambar(); }));
    root.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.a;
      if (a === "sebar") sebar = Array.from({ length: 400 }, () => [Math.random() * 8 - 4, Math.random() * 8 - 4]); else if (a === "hapus") sebar = []; else if (a === "target") no = (no + 1) % TARGET.length; else { u = [1, 2]; v = [2, -1]; c = [1, 0]; no = 0; sebar = []; }
      gambar();
    }));
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="span2d"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
