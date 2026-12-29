/* Dua Alat Saja: memasang alat hitung pada jaringan jalan (variabel bebas). Buku Ajar Aljabar Linear, Bab 9.
   Tanpa pustaka luar. Pemakaian: <div class="sim" data-sim="jalan"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const NS = "http://www.w3.org/2000/svg", el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  /* arus = tetap + a·s + b·t, dibaca dari RREF pada Contoh 9.4 */
  const D = [40, 20, 50, 0, 0], K = [[-1, 1], [1, -1], [-1, 0], [1, 0], [0, 1]], NAMA = ["x₁", "x₂", "x₃", "x₄", "x₅"], EPS = 1e-9;
  const arus = (s, t) => D.map((d, i) => d + K[i][0] * s + K[i][1] * t);
  const rank2 = (I) => I.some((i) => I.some((j) => Math.abs(K[i][0] * K[j][1] - K[i][1] * K[j][0]) > EPS));
  /* rentang setiap arus kalau sebagian sudah terukur: periksa semua titik sudut daerah yang mungkin */
  function rentang(ukur) {
    const G = D.map((d, i) => [K[i][0], K[i][1], d]), titik = [], sah = ([s, t]) => arus(s, t).every((x, i) => x > -1e-6 && (!(i in ukur) || Math.abs(x - ukur[i]) < 1e-6));
    for (const i in ukur) G.push([K[i][0], K[i][1], D[i] - ukur[i]]);
    for (let i = 0; i < G.length; i++) for (let j = 0; j < i; j++) { const [a, b, c] = G[i], [d, e, f] = G[j], q = a * e - b * d; if (Math.abs(q) < EPS) continue; const p = [(-c * e + b * f) / q, (-a * f + c * d) / q]; if (sah(p)) titik.push(p); }
    return D.map((_, i) => { const v = titik.map((p) => arus(...p)[i]); return [Math.min(...v), Math.max(...v)]; });
  }
  window.__jalan = { arus, rentang, rank2 };
  const P = { A: [110, 62], B: [330, 62], D: [110, 232], C: [330, 232] }, R = [["A", "B", 220, 40], ["A", "D", 70, 152], ["B", "C", 372, 152], ["D", "C", 220, 262], ["B", "D", 196, 128]];
  function build(root) {
    let benar, alat = new Set(); const acak = () => { let s, t; do { s = 5 * Math.floor(Math.random() * 11); t = 5 * Math.floor(Math.random() * 15); } while (arus(s, t).some((x) => x < 5)); return arus(s, t); };
    root.innerHTML = `<div class="sim-head"><div class="sim-title">${T("Dua Alat Saja", "Just Two Counters")}</div>
      <div class="sim-sub">${T("Tekan sebuah ruas untuk memasang atau mencabut alat hitung. Satuannya kendaraan per menit.", "Press a road to install or remove a counter. The unit is vehicles per minute.")}</div></div>
      <div class="jl-gambar"></div><div class="sim-options jl-ruas" role="group" aria-label="${T("ruas jalan", "roads")}"></div><div class="sim-readout" aria-live="polite"></div><div class="sim-options"><button class="sim-btn sim-primary" data-baru>${T("Hari baru", "New day")}</button><button class="sim-btn" data-cabut>${T("Cabut semua", "Remove all")}</button></div>`;
    const q = (s) => root.querySelector(s), W = q(".jl-gambar"), out = q(".sim-readout");
    q(".jl-ruas").innerHTML = NAMA.map((n, i) => `<button class="sim-btn" data-r="${i}">${n}</button>`).join("");
    function gambar() {
      const I = [...alat], ukur = {}; I.forEach((i) => (ukur[i] = benar[i])); const G = rentang(ukur), pasti = G.map(([a, b]) => b - a < 1e-6), tahu = rank2(I);
      W.innerHTML = ""; const s = el("svg", { viewBox: "0 0 440 292", class: "b2d-svg", role: "img", "aria-label": T("Peta empat simpang dan lima ruas jalan", "Map of four intersections and five roads") }, W);
      const df = el("defs", {}, s); [["n", "#21346B"], ["h", "#0E8C6E"], ["k", "#9AA0AE"]].forEach(([id, w]) => { const m = el("marker", { id: `jl-${id}`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" }, df); el("path", { d: "M0,0 L10,5 L0,10 z", fill: w }, m); });
      el("rect", { x: 0, y: 0, width: 440, height: 292, fill: "#FFFDF8", rx: 12 }, s);
      const ruas = (a, b, w, id, tebal) => { const [x, y] = a, [u, v] = b, L = Math.hypot(u - x, v - y), r = 21; return el("line", { x1: x + (u - x) * r / L, y1: y + (v - y) * r / L, x2: u - (u - x) * r / L, y2: v - (v - y) * r / L, stroke: w, "stroke-width": tebal, "marker-end": `url(#jl-${id})` }, s); };
      [[[4, 62], P.A, 40, "60"], [[436, 62], P.B, 402, "10"], [P.C, [436, 232], 402, "50"], [P.D, [4, 232], 40, "20"]].forEach(([a, b, x, t]) => { ruas(a, b, "#0E8C6E", "h", 3); el("text", { x, y: (a === P.C || a === P.D ? 222 : 52), "text-anchor": "middle", fill: "#0E8C6E", "font-size": 15, "font-weight": 700 }, s).textContent = t; });
      R.forEach(([a, b, x, y], i) => {
        const on = alat.has(i), w = on || pasti[i] ? "#21346B" : "#9AA0AE"; ruas(P[a], P[b], w, on || pasti[i] ? "n" : "k", on ? 5 : 3.2);
        const isi = pasti[i] ? `${NAMA[i]} = ${Math.round(G[i][0])}` : `${NAMA[i]} = ?`, g = el("g", { class: "jl-label", "data-r": i, style: "cursor:pointer" }, s);
        el("rect", { x: x - 42, y: y - 15, width: 84, height: 30, rx: 9, fill: on ? "#B7791F" : pasti[i] ? "#D3EDE5" : "#FFFDF8", stroke: on ? "#B7791F" : "#9AA0AE", "stroke-width": 1.4 }, g); el("text", { x, y: y + 5, "text-anchor": "middle", "font-size": 14.5, "font-weight": 700, fill: on ? "#FFFDF8" : "#1D2333" }, g).textContent = isi;
        g.addEventListener("click", () => tekan(i));
      });
      for (const k in P) { el("circle", { cx: P[k][0], cy: P[k][1], r: 19, fill: "#FFFDF8", stroke: "#21346B", "stroke-width": 2.4 }, s); el("text", { x: P[k][0], y: P[k][1] + 5.5, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#21346B" }, s).textContent = k; }
      root.querySelectorAll("button[data-r]").forEach((b) => b.setAttribute("aria-pressed", String(alat.has(+b.dataset.r))));
      const sisa = NAMA.map((n, i) => (pasti[i] ? "" : T(`${n} antara ${Math.round(G[i][0])} dan ${Math.round(G[i][1])}`, `${n} between ${Math.round(G[i][0])} and ${Math.round(G[i][1])}`))).filter(Boolean).join("; ");
      out.innerHTML = tahu ? (I.length === 2 ? T("<b>Semua arus diketahui dengan dua alat.</b> Ruas yang lain dihitung dari RREF.", "<b>All flows are known with two counters.</b> The other roads are computed from the RREF.") : T(`Semua arus diketahui, tetapi kamu memakai ${I.length} alat. Cabut ${I.length - 2}, lalu pastikan semuanya masih diketahui.`, `All flows are known, but you used ${I.length} counters. Remove ${I.length - 2} and make sure that everything is still known.`))
        : I.length === 2 ? T(`Alat kedua tidak memberi keterangan baru, karena ${I.includes(0) ? "x₁ + x₂ selalu 60" : "x₃ + x₄ selalu 50"}. Yang masih mungkin: ${sisa}.`, `The second counter gives no new information, because ${I.includes(0) ? "x₁ + x₂ is always 60" : "x₃ + x₄ is always 50"}. Still possible: ${sisa}.`)
        : I.length ? T(`Satu alat terpasang. Yang masih mungkin: ${sisa}.`, `One counter installed. Still possible: ${sisa}.`) : T(`Belum ada alat. Yang mungkin: ${sisa}.`, `No counters yet. Possible: ${sisa}.`);
    }
    function tekan(i) { alat.has(i) ? alat.delete(i) : alat.add(i); gambar(); }
    root.querySelectorAll("button[data-r]").forEach((b) => b.addEventListener("click", () => tekan(+b.dataset.r)));
    q("[data-baru]").addEventListener("click", () => { benar = acak(); gambar(); }); q("[data-cabut]").addEventListener("click", () => { alat.clear(); gambar(); });
    benar = arus(30, 15); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="jalan"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
