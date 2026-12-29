/* Garis Terbaik: menebak garis kuadrat terkecil. Buku Ajar Aljabar Linear, Bab 10.
   Tanpa pustaka luar. Pemakaian: <div class="sim" data-sim="garisterbaik"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), NS = "http://www.w3.org/2000/svg";
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const DATA = { ojek: [T("Ongkos ojek", "Ride fares"), [[1, 8], [2, 9], [3, 12], [4, 17]]], nyasar: [T("Satu titik nyasar", "One stray point"), [[1, 7], [2, 10], [3, 13], [4, 16], [5, 4]]], acak: [T("Data baru", "New data"), null] };
  const terbaik = (P) => { const m = P.length, X = P.reduce((s, p) => s + p[0], 0), Y = P.reduce((s, p) => s + p[1], 0), XX = P.reduce((s, p) => s + p[0] ** 2, 0), XY = P.reduce((s, p) => s + p[0] * p[1], 0), D = m * XX - X * X; return [(XX * Y - X * XY) / D, (m * XY - X * Y) / D]; };
  const jumlah = (P, a, b) => P.reduce((s, [x, y]) => s + (y - a - b * x) ** 2, 0);
  window.__garis = { DATA, terbaik, jumlah };
  const tulis = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toString().replace(".", EN ? "." : ",").replace("-", "−");
  const acak = () => { const a = 3 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 5) / 2; return [1, 2, 3, 4, 5].map((x) => [x, Math.max(1, Math.min(19, Math.round(a + b * x + (Math.random() - 0.5) * 6)))]); };
  function build(root) {
    let k = "ojek", P = DATA.ojek[1], a = 9, b = 1, rekor = Infinity;
    root.innerHTML = `<div class="sim-head"><div class="sim-title">${T("Garis Terbaik", "The Best Line")}</div><div class="sim-sub">${T("Geser garisnya. Setiap persegi merah adalah satu selisih yang dikuadratkan.", "Move the line. Every red square is one squared difference.")}</div></div>
      <div class="sim-options" data-d>${Object.entries(DATA).map(([i, [n]]) => `<button class="sim-btn" data-k="${i}">${n}</button>`).join("")}</div><div class="gt-gambar"></div>
      <div class="pl-atur"><label>c₀ = <b data-la></b><input type="range" min="-2" max="16" step="0.1" data-a></label><label>c₁ = <b data-lb></b><input type="range" min="-2" max="5" step="0.1" data-b></label></div>
      <div class="sim-options"><button class="sim-btn sim-primary" data-best>${T("Garis terbaik", "Best line")}</button></div><div class="sim-readout" aria-live="polite"></div>`;
    const q = (s) => root.querySelector(s), S = 15, SX = 62, X0 = 34, Y0 = 20 * S + 8, px = (x) => X0 + x * SX, py = (y) => Y0 - y * S;
    function gambar(cara) {
      const w = q(".gt-gambar"); w.innerHTML = ""; const s = el("svg", { viewBox: `0 0 ${X0 + 5.7 * SX} ${Y0 + 24}`, class: "b2d-svg", role: "img", "aria-label": T("Titik data, garis, dan persegi selisih", "Data points, the line, and the squares of the differences") }, w);
      el("rect", { x: 0, y: 0, width: X0 + 5.7 * SX, height: Y0 + 24, fill: "#FFFDF8", rx: 12 }, s); const cid = "gt" + Math.random().toString(36).slice(2, 8), cp = el("clipPath", { id: cid }, el("defs", {}, s)); el("rect", { x: X0 - 4, y: 2, width: 5.7 * SX, height: Y0 + 4 }, cp);
      for (let x = 0; x <= 5; x++) { el("line", { x1: px(x), y1: py(20), x2: px(x), y2: py(0), stroke: x ? "#E4E1D8" : "#8A8F9E" }, s); el("text", { x: px(x), y: Y0 + 17, "text-anchor": "middle", "font-size": 13, fill: "#5B6478" }, s).textContent = x; }
      for (let y = 0; y <= 20; y += 5) { el("line", { x1: px(0), y1: py(y), x2: px(5.5), y2: py(y), stroke: y ? "#E4E1D8" : "#8A8F9E" }, s); el("text", { x: X0 - 8, y: py(y) + 4.5, "text-anchor": "end", "font-size": 13, fill: "#5B6478" }, s).textContent = y; }
      const g = el("g", { "clip-path": `url(#${cid})` }, s);
      for (const [x, y] of P) { const h = a + b * x, e = Math.abs(y - h) * S; el("rect", { x: px(x), y: py(Math.max(y, h)), width: e, height: e, fill: "#C2413A", "fill-opacity": 0.22, stroke: "#C2413A", "stroke-opacity": 0.5 }, g); el("line", { x1: px(x), y1: py(y), x2: px(x), y2: py(h), stroke: "#C2413A", "stroke-width": 2 }, g); }
      el("line", { x1: px(-0.1), y1: py(a - 0.1 * b), x2: px(5.6), y2: py(a + 5.6 * b), stroke: cara === "best" ? "#0E8C6E" : "#B7791F", "stroke-width": 3 }, g); for (const [x, y] of P) el("circle", { cx: px(x), cy: py(y), r: 6, fill: "#21346B", stroke: "#fff", "stroke-width": 1.5 }, s);
      q("[data-la]").textContent = tulis(a); q("[data-lb]").textContent = tulis(b); q("[data-a]").value = a; q("[data-b]").value = b; root.querySelectorAll("[data-k]").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.k === k)));
      const J = jumlah(P, a, b), [ta, tb] = terbaik(P), Jt = jumlah(P, ta, tb); if (cara === "geser") rekor = Math.min(rekor, J);
      q(".sim-readout").innerHTML = cara === "best" ? T(`Garis kuadrat terkecil: <b>y = ${tulis(ta)} ${tb < 0 ? "−" : "+"} ${tulis(Math.abs(tb))}x</b>, dengan jumlah luas <b>${tulis(Jt)}</b>. `, `Least squares line: <b>y = ${tulis(ta)} ${tb < 0 ? "−" : "+"} ${tulis(Math.abs(tb))}x</b>, with total area <b>${tulis(Jt)}</b>. `) + (rekor < Infinity ? T(`Tebakan terbaikmu ${tulis(rekor)}.`, `Your best guess was ${tulis(rekor)}.`) : "")
        : T(`Jumlah luas persegi: <b>${tulis(J)}</b>. `, `Total area of the squares: <b>${tulis(J)}</b>. `) + (J - Jt < 0.02 * Jt + 0.05 ? T("Hampir tidak bisa lebih kecil lagi.", "It can hardly get any smaller.") : T("Masih bisa lebih kecil.", "It can still get smaller."));
    }
    root.querySelectorAll("[data-k]").forEach((t) => t.addEventListener("click", () => { k = t.dataset.k; P = DATA[k][1] || acak(); a = 9; b = 1; rekor = Infinity; gambar(); }));
    q("[data-a]").addEventListener("input", (e) => { a = +e.target.value; gambar("geser"); }); q("[data-b]").addEventListener("input", (e) => { b = +e.target.value; gambar("geser"); });
    q("[data-best]").addEventListener("click", () => { [a, b] = terbaik(P); gambar("best"); }); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="garisterbaik"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
