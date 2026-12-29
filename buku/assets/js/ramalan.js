/* Ramalan Rani: rantai Markov dua keadaan dan keadaan tunaknya. Buku Ajar Aljabar Linear, Bab 13. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="ramalan"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",", NS = "http://www.w3.org/2000/svg", N = 14;
  // k = peluang kering tetap kering, h = peluang hujan tetap hujan. Yang dilacak adalah peluang hujan.
  const barisan = (k, h, x) => { const o = [x]; for (let i = 0; i < N; i++) o.push((1 - k) * (1 - o[i]) + h * o[i]); return o; }, tunak = (k, h) => (1 - k) / (2 - k - h), lupa = (k, h, x) => { const q = tunak(k, h), l = Math.abs(k + h - 1); let d = Math.abs(x - q), n = 0; while (d >= 0.01 && n < 999) { d *= l; n++; } return n; };
  window.__ramalan = { barisan, tunak, lupa };
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const n in a) e.setAttribute(n, a[n]); if (p) p.appendChild(e); return e; }, tulis = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d + 0).toString().replace(".", DES).replace("-", "−");
  function build(root) {
    let k = .7, h = .5, x = 1, L = 510; const X = (d) => 46 + (d * (L - 62)) / N, Y = (p) => 212 - p * 190;
    root.innerHTML = `<div class="sim-head"><div class="sim-title">${T("Ramalan Rani", "Rani's Forecast")}</div><div class="sim-sub">${T("Garis biru adalah peluang hujan dari hari ke hari. Garis merah putus-putus adalah keadaan tunaknya.", "The blue line is the probability of rain from day to day. The red dashed line is the steady state.")}</div></div>
      <div class="sim-options"><button class="sim-btn" data-x="1">${T("Hari ini hujan", "Rainy today")}</button><button class="sim-btn" data-x="0">${T("Hari ini kering", "Dry today")}</button></div><div class="rm-gambar"></div>
      <div class="pl-atur"><label>${T("kering, besok tetap kering", "dry, and dry again tomorrow")}: <b data-lk></b><input type="range" min="0.05" max="0.95" step="0.05" data-k></label><label>${T("hujan, besok tetap hujan", "rainy, and rainy again tomorrow")}: <b data-lh></b><input type="range" min="0.05" max="0.95" step="0.05" data-h></label></div>
      <div class="sim-stats"></div><div class="sim-readout" aria-live="polite"></div>`;
    const q = (s) => root.querySelector(s);
    function gambar() {
      const B = barisan(k, h, x), s = tunak(k, h), l = k + h - 1, n = lupa(k, h, x), w = q(".rm-gambar"); w.innerHTML = ""; L = w.clientWidth && w.clientWidth < 420 ? 320 : 510; const g = el("svg", { viewBox: `0 0 ${L} 250`, class: "b2d-svg", role: "img", "aria-label": T("Grafik peluang hujan terhadap hari", "Chart of the probability of rain against the day") }, w); el("rect", { x: 0, y: 0, width: L, height: 250, fill: "#FFFDF8", rx: 12 }, g);
      for (const p of [0, .25, .5, .75, 1]) { el("line", { x1: X(0), x2: X(N), y1: Y(p), y2: Y(p), stroke: p ? "#E4E1D8" : "#8A8F9E" }, g); el("text", { x: 38, y: Y(p) + 4.5, "text-anchor": "end", "font-size": 13, fill: "#5B6478" }, g).textContent = tulis(p); }
      for (let d = 0; d <= N; d += 2) el("text", { x: X(d), y: 233, "text-anchor": "middle", "font-size": 13, fill: "#5B6478" }, g).textContent = d;
      el("line", { x1: X(0), x2: X(N), y1: Y(s), y2: Y(s), stroke: "#C2413A", "stroke-width": 2, "stroke-dasharray": "7 5" }, g); el("polyline", { points: B.map((p, d) => `${X(d)},${Y(p)}`).join(" "), fill: "none", stroke: "#21346B", "stroke-width": 2.6, "stroke-linejoin": "round" }, g); B.forEach((p, d) => el("circle", { cx: X(d), cy: Y(p), r: 4.6, fill: "#21346B", stroke: "#fff", "stroke-width": 1.2 }, g));
      q("[data-k]").value = k; q("[data-h]").value = h; q("[data-lk]").textContent = tulis(k); q("[data-lh]").textContent = tulis(h); root.querySelectorAll("[data-x]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.x === x)));
      q(".sim-stats").innerHTML = `<span>P = <table class="mini-mat"><tr><td>${tulis(k)}</td><td>${tulis(1 - h)}</td></tr><tr><td>${tulis(1 - k)}</td><td>${tulis(h)}</td></tr></table></span><span>${T("nilai eigen", "eigenvalues")}: 1 ${T("dan", "and")} <b>${tulis(l)}</b></span><span>${T("hari hujan jangka panjang", "rainy days in the long run")}: <b>${tulis(100 * s, 1)}%</b></span>`;
      q(".sim-readout").innerHTML = (n === 0 ? T("Peluang hari ini sudah sama dengan keadaan tunaknya. ", "Today's probability already equals the steady state. ") : Math.abs(l) < 1e-9 ? T("Nilai eigen keduanya 0, jadi cuaca hari ini <b>langsung terlupakan</b> besok. ", "The second eigenvalue is 0, so today's weather is <b>forgotten at once</b> tomorrow. ") : T(`Setelah <b>${n} hari</b>, pengaruh cuaca hari ini kurang dari 1 persen. `, `After <b>${n} ${n === 1 ? "day" : "days"}</b>, the influence of today's weather is below 1 percent. `)) + (l < -1e-9 ? T("Nilai eigen keduanya negatif, jadi peluangnya <b>naik turun</b> di sekitar garis merah.", "The second eigenvalue is negative, so the probability <b>swings</b> around the red line.") : l > .75 ? T("Cuacanya malas berubah, jadi pengaruhnya lama hilang.", "The weather is slow to change, so the influence fades slowly.") : "");
    }
    root.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => { x = +b.dataset.x; gambar(); })); q("[data-k]").addEventListener("input", (e) => { k = +e.target.value; gambar(); }); q("[data-h]").addEventListener("input", (e) => { h = +e.target.value; gambar(); }); gambar(); window.addEventListener("resize", gambar);
  }
  function init() { document.querySelectorAll('.sim[data-sim="ramalan"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
