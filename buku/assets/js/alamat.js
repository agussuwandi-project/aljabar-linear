/* Dua Alamat: koordinat sebuah titik terhadap basis standar dan basis pilihan. Buku Ajar Aljabar Linear, Bab 6. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="alamat"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const NS = "http://www.w3.org/2000/svg", S = 40, XM = 6, YM = 5, W = 2 * XM * S, H = 2 * YM * S, WR = { u: "#21346B", v: "#B7791F", p: "#C2413A" };
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const px = ([x, y]) => [(x + XM) * S, (YM - y) * S], fpb = (a, b) => (b ? fpb(b, a % b) : Math.abs(a));
  const pec = (a, b) => { if (b < 0) { a = -a; b = -b; } const f = fpb(a, b) || 1; return `${a / f}${b / f > 1 ? "/" + b / f : ""}`.replace("-", "−"); }, vek = (p) => `(${p.map((x) => String(x).replace("-", "−")).join(", ")})`;
  const AWAL = { u: [1, 2], v: [2, -1], p: [4, 3] };
  function build(root) {
    let D = { u: [...AWAL.u], v: [...AWAL.v], p: [...AWAL.p] }, seret = null;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Dua Alamat", "Two Addresses")}</div>
      <div class="sim-sub">${T("Seret titik P, atau seret ujung u dan v untuk mengganti basisnya. Petak miring adalah peta menurut basis {u, v}.", "Drag the point P, or drag the tips of u and v to change the basis. The slanted grid is the map of the basis {u, v}.")}</div></div>
      <div class="b2d-wrap"></div>
      <div class="sim-options"><button class="sim-btn" data-a="buku">${T("Basis di buku", "Basis in the book")}</button><button class="sim-btn" data-a="standar">${T("Basis standar", "Standard basis")}</button><button class="sim-btn" data-a="ulang">${T("Ulang dari awal", "Start over")}</button></div>
      <div class="sim-stats al-info"></div><div class="sim-readout" aria-live="polite"></div>`;
    const $ = (s) => root.querySelector(s), svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "group", "aria-label": T("Bidang dengan petak biasa dan petak menurut basis u dan v", "Plane with the ordinary grid and the grid of the basis u and v") }); $(".b2d-wrap").appendChild(svg);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, svg);
    for (let k = -XM + 1; k < XM; k++) el("line", { x1: px([k, 0])[0], x2: px([k, 0])[0], y1: 0, y2: H, stroke: "#ECE9E0", "stroke-width": 1 }, svg);
    for (let k = -YM + 1; k < YM; k++) el("line", { y1: px([0, k])[1], y2: px([0, k])[1], x1: 0, x2: W, stroke: "#ECE9E0", "stroke-width": 1 }, svg);
    const gK = el("g", {}, svg); el("line", { x1: W / 2, x2: W / 2, y1: 0, y2: H, stroke: "#8A8F9E", "stroke-width": 1.8 }, svg); el("line", { x1: 0, x2: W, y1: H / 2, y2: H / 2, stroke: "#8A8F9E", "stroke-width": 1.8 }, svg);
    const gP = el("g", {}, svg), gH = el("g", {}, svg);
    function panah(p, q, w, tebal) {
      const [x1, y1] = px(p), [x2, y2] = px(q), L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.min(15, L * .6);
      el("line", { x1, y1, x2: x2 - ux * k * .8, y2: y2 - uy * k * .8, stroke: w, "stroke-width": tebal }, gP);
      el("polygon", { points: `${x2},${y2} ${x2 - ux * k - uy * k * .45},${y2 - uy * k + ux * k * .45} ${x2 - ux * k + uy * k * .45},${y2 - uy * k - ux * k * .45}`, fill: w }, gP);
    }
    const garis = (p, q, w, l, d) => { const [x1, y1] = px(p), [x2, y2] = px(q); el("line", { x1, y1, x2, y2, stroke: w, "stroke-width": l, "stroke-dasharray": d || "none", "stroke-linecap": "round" }, gP); };
    const tulisan = (t, p, w, dx, dy) => { const [x, y] = px(p); el("text", { x: Math.max(14, Math.min(W - 14, x + dx)), y: Math.max(22, Math.min(H - 8, y + dy)), fill: w, "font-size": 23, "font-weight": 700, "text-anchor": "middle", stroke: "#FFFDF8", "stroke-width": 4, "paint-order": "stroke" }, gP).textContent = t; };
    function gambar() {
      const { u, v, p } = D, d = u[0] * v[1] - u[1] * v[0]; gK.innerHTML = gP.innerHTML = "";
      if (d) for (let k = -30; k <= 30; k++) for (const [arah, asal] of [[u, v], [v, u]]) {
        const [cx, cy] = [k * asal[0], k * asal[1]], n = Math.hypot(...arah), jauh = Math.abs(cx * arah[1] - cy * arah[0]) / n; if (jauh > 9) continue;
        const t = 20 / n, [x1, y1] = px([cx - t * arah[0], cy - t * arah[1]]), [x2, y2] = px([cx + t * arah[0], cy + t * arah[1]]); el("line", { x1, y1, x2, y2, stroke: arah === u ? "#A9B4D3" : "#DFC48F", "stroke-width": k ? 1.1 : 2 }, gK);
      }
      let r, alamat = T("tidak ada", "none");
      if (d) {
        const a = p[0] * v[1] - p[1] * v[0], b = u[0] * p[1] - u[1] * p[0], m = [(a / d) * u[0], (a / d) * u[1]]; alamat = `(${pec(a, d)}, ${pec(b, d)})`;
        garis([0, 0], m, WR.u, 7, "1 11"); garis(m, p, WR.v, 7, "1 11");
        r = `P = ${vek(p)} = ${pec(a, d)} · u ${b * d < 0 ? "−" : "+"} ${pec(Math.abs(b), Math.abs(d))} · v. ` + (alamat === vek(p) ? T("Kedua alamatnya sama.", "The two addresses are the same.") : T("Titiknya satu, alamatnya dua.", "One point, two addresses."));
      } else r = T("<b>u dan v bukan basis untuk R²</b>, karena keduanya bergantung linear. Petanya hilang, dan sebagian besar titik tidak punya alamat.", "<b>u and v are not a basis for R²</b>, because they are linearly dependent. The map disappears, and most points have no address.");
      panah([0, 0], u, WR.u, 4.5); panah([0, 0], v, WR.v, 4.5); const [cx, cy] = px(p); el("circle", { cx, cy, r: 8, fill: WR.p, stroke: "#fff", "stroke-width": 2 }, gP);
      [["u", u], ["v", v], ["P", p]].forEach(([n, q]) => { if (q[0] || q[1]) tulisan(n, q, WR[n.toLowerCase()], q[0] < 0 ? -28 : 28, q[1] < 0 ? 26 : -14); });
      ["u", "v", "p"].forEach((n) => { const h = root.querySelector(`[data-h="${n}"]`), [x, y] = px(D[n]); h.setAttribute("cx", x); h.setAttribute("cy", y); h.setAttribute("aria-label", (n === "p" ? T("Titik P, ", "Point P, ") : T(`Ujung vektor ${n}, `, `Tip of vector ${n}, `)) + vek(D[n])); });
      $(".al-info").innerHTML = `<span>u = ${vek(u)}</span><span>v = ${vek(v)}</span><span>${T("alamat biasa", "ordinary address")}: <b>${vek(p)}</b></span><span>${T("alamat menurut {u, v}", "address in {u, v}")}: <b>${alamat}</b></span>`; $(".sim-readout").innerHTML = r;
    }
    const posisi = (e) => { const b = svg.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * 2 * XM - XM, YM - ((e.clientY - b.top) / b.height) * 2 * YM]; };
    const set = (n, q) => { D[n] = [Math.max(-5, Math.min(5, Math.round(q[0]))) + 0, Math.max(-4, Math.min(4, Math.round(q[1]))) + 0]; gambar(); };
    ["u", "v", "p"].forEach((n) => {
      const h = el("circle", { r: 23, fill: WR[n], "fill-opacity": .13, stroke: WR[n], "stroke-width": 1.5, class: "b2d-pegangan", tabindex: 0, role: "button", "data-h": n }, gH);
      h.addEventListener("pointerdown", (e) => { seret = n; h.setPointerCapture(e.pointerId); e.preventDefault(); });
      h.addEventListener("pointermove", (e) => { if (seret === n) set(n, posisi(e)); }); ["pointerup", "pointercancel"].forEach((x) => h.addEventListener(x, () => { seret = null; }));
      h.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); set(n, [D[n][0] + d[0], D[n][1] + d[1]]); });
    });
    root.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { const a = b.dataset.a; if (a === "standar") { D.u = [1, 0]; D.v = [0, 1]; } else { D.u = [...AWAL.u]; D.v = [...AWAL.v]; if (a === "ulang") D.p = [...AWAL.p]; } gambar(); }));
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="alamat"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
