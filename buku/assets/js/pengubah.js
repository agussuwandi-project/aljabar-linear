/* Matriks Pengubah Bentuk — Buku Ajar Aljabar Linear, Bab 2. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="pengubah"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const P = [[0, 0], [0, 3], [2, 3], [2, 2.4], [.6, 2.4], [.6, 1.8], [1.5, 1.8], [1.5, 1.2], [.6, 1.2], [.6, 0]];
  const SIAP = [[T("Identitas", "Identity"), [1, 0, 0, 1]], [T("Lebar 2 kali", "Twice as wide"), [2, 0, 0, 1]], [T("Cermin", "Mirror"), [-1, 0, 0, 1]], [T("Putar 90°", "Rotate 90°"), [0, -1, 1, 0]], [T("Miring", "Shear"), [1, 1, 0, 1]], [T("Nol", "Zero"), [0, 0, 0, 0]]];
  const NS = "http://www.w3.org/2000/svg", S = 34, W = 13 * S, H = 9 * S, X0 = 6.5 * S, Y0 = 4.5 * S;
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const ang = (x) => (Math.round(x * 10) / 10).toString().replace(".", DES).replace("-", "−");
  function build(root) {
    let m = [1, 0, 0, 1];
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Matriks Pengubah Bentuk", "Shape Transformer")}</div>
      <div class="sim-sub">${T("Setiap titik huruf F dikalikan dengan matriks A. Garis putus-putus adalah bentuk aslinya.", "Every point of the letter F is multiplied by the matrix A. The dashed line is the original shape.")}</div></div>
      <div class="pb-wadah"></div>
      <div class="sim-options pb-geser">${[T("baris 1, kolom 1", "row 1, column 1"), T("baris 1, kolom 2", "row 1, column 2"), T("baris 2, kolom 1", "row 2, column 1"), T("baris 2, kolom 2", "row 2, column 2")].map((n, i) => `<label>${n} <input type="range" min="-3" max="3" step="0.5" value="${m[i]}" data-e="${i}" aria-label="${T("entri", "entry")} ${n}"> <b data-v="${i}"></b></label>`).join("")}</div>
      <div class="sim-options">${SIAP.map(([n], i) => `<button class="sim-btn" data-p="${i}">${n}</button>`).join("")}</div>
      <div class="sim-readout" aria-live="polite"></div>`;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "img", "aria-label": T("Huruf F sebelum dan sesudah dikalikan matriks", "The letter F before and after multiplication by a matrix") }); root.querySelector(".pb-wadah").appendChild(svg);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, svg);
    for (let x = -6; x <= 6; x++) el("line", { x1: X0 + x * S, y1: 0, x2: X0 + x * S, y2: H, stroke: x ? "#E4E1D8" : "#8A8F9E", "stroke-width": x ? 1 : 1.6 }, svg);
    for (let y = -4; y <= 4; y++) el("line", { x1: 0, y1: Y0 - y * S, x2: W, y2: Y0 - y * S, stroke: y ? "#E4E1D8" : "#8A8F9E", "stroke-width": y ? 1 : 1.6 }, svg);
    const tt = (l) => l.map(([x, y]) => `${X0 + x * S},${Y0 - y * S}`).join(" ");
    const baru = el("polygon", { fill: "#0E8C6E", "fill-opacity": .32, stroke: "#0E8C6E", "stroke-width": 2.5 }, svg);
    el("polygon", { points: tt(P), fill: "none", stroke: "#5B6478", "stroke-width": 1.6, "stroke-dasharray": "4 4" }, svg);
    const titik = el("circle", { r: 5.5, fill: "#C2413A" }, svg);
    function gambar() {
      const f = ([x, y]) => [m[0] * x + m[1] * y, m[2] * x + m[3] * y]; baru.setAttribute("points", tt(P.map(f)));
      const u = f([2, 3]); titik.setAttribute("cx", X0 + u[0] * S); titik.setAttribute("cy", Y0 - u[1] * S);
      m.forEach((x, i) => { root.querySelector(`[data-e="${i}"]`).value = x; root.querySelector(`[data-v="${i}"]`).textContent = ang(x); });
      root.querySelector(".sim-readout").innerHTML = `${T("Titik (2, 3), bertanda merah, pindah ke", "The point (2, 3), marked in red, moves to")} (${ang(m[0])} · 2 + ${ang(m[1])} · 3, ${ang(m[2])} · 2 + ${ang(m[3])} · 3) = <b>(${u.map(ang).join(u.some((x) => x % 1) ? T("; ", ", ") : ", ")})</b>.`;
    }
    root.querySelectorAll("[data-e]").forEach((e) => e.addEventListener("input", () => { m[+e.dataset.e] = Number(e.value); gambar(); }));
    root.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { m = [...SIAP[+b.dataset.p][1]]; gambar(); }));
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="pengubah"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
