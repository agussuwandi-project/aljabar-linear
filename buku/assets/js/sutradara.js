/* Sutradara Ikan: urutan komposisi tiga transformasi afin beserta animasinya. Buku Ajar Aljabar Linear, Bab 12. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="sutradara"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",", NS = "http://www.w3.org/2000/svg";
  const IKAN = [[0, 0], [.8, .7], [1.8, .2], [3, 1], [2.2, 1.6], [1.7, 2.2], [1.4, 1.6], [.8, 1.3], [0, 2]], X0 = -5, X1 = 8, Y0 = -2, Y1 = 7, S = 36, W = (X1 - X0) * S, H = (Y1 - Y0) * S;
  // setiap langkah: nama dan matriks 3 × 3 untuk t dari 0 sampai 1
  const LANGKAH = {
    kecil: [T("Perkecil ½ kali", "Shrink by ½"), (t) => { const a = 1 - t / 2; return [[a, 0, 0], [0, a, 0], [0, 0, 1]]; }],
    putar: [T("Putar 90°", "Rotate 90°"), (t) => { const c = t === 1 ? 0 : Math.cos(t * Math.PI / 2), s = Math.sin(t * Math.PI / 2); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; }],
    geser: [T("Geser (4, 2)", "Shift (4, 2)"), (t) => [[1, 0, 4 * t], [0, 1, 2 * t], [0, 0, 1]]],
  };
  const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], kali = (A, B) => A.map((r) => [0, 1, 2].map((j) => r.reduce((s, x, k) => s + x * B[k][j], 0) + 0)), pakai = (M, [x, y]) => [M[0][0] * x + M[0][1] * y + M[0][2], M[1][0] * x + M[1][1] * y + M[1][2]];
  const gabung = (urut) => urut.reduce((M, k) => kali(LANGKAH[k][1](1), M), I), det = (M) => M[0][0] * M[1][1] - M[0][1] * M[1][0], sama = (A, B) => A.flat().every((x, i) => Math.abs(x - B.flat()[i]) < 1e-9);
  window.__sutradara = { gabung, det, pakai };
  const ang = (x) => String(Math.round(x * 100) / 100 + 0).replace(".", DES).replace("-", "−"), px = ([x, y]) => [(x - X0) * S, (Y1 - y) * S], el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const SASARAN = [["kecil", "putar", "geser"], ["geser", "putar", "kecil"], ["kecil", "geser", "putar"], ["putar", "geser", "kecil"]];
  function build(root) {
    let urut = [], M = I, no = -1, id = 0;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Sutradara Ikan", "Fish Director")}</div>
      <div class="sim-sub">${T("Tekan ketiga langkah dalam urutan yang kamu mau. Setiap langkah dipakai satu kali.", "Press the three steps in any order you like. Each step is used once.")}</div></div>
      <div class="b2d-wrap"></div>
      <div class="sim-options" data-langkah>${Object.entries(LANGKAH).map(([k, [n]]) => `<button class="sim-btn sim-primary" data-k="${k}">${n}</button>`).join("")}</div>
      <div class="sim-options"><button class="sim-btn" data-ulang>${T("Ulangi", "Start over")}</button><button class="sim-btn" data-tantang>${T("Tantangan", "Challenge")}</button></div>
      <div class="sim-stats sd-info"></div><div class="sim-readout" aria-live="polite"></div>`;
    const $ = (s) => root.querySelector(s), svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "img", "aria-label": T("Ikan di atas bidang koordinat", "A fish on the coordinate plane") }, $(".b2d-wrap")); el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, svg);
    for (let x = X0 + 1; x < X1; x++) el("line", { x1: px([x, 0])[0], x2: px([x, 0])[0], y1: 0, y2: H, stroke: x ? "#E4E1D8" : "#8A8F9E", "stroke-width": x ? 1 : 1.5 }, svg); for (let y = Y0 + 1; y < Y1; y++) el("line", { y1: px([0, y])[1], y2: px([0, y])[1], x1: 0, x2: W, stroke: y ? "#E4E1D8" : "#8A8F9E", "stroke-width": y ? 1 : 1.5 }, svg);
    const titik = (A) => IKAN.map((p) => px(pakai(A, p)).join(",")).join(" "); el("polygon", { points: titik(I), fill: "none", stroke: "#5B6478", "stroke-width": 1.6, "stroke-dasharray": "5 5" }, svg);
    const target = el("polygon", { fill: "#C2413A", "fill-opacity": .14, stroke: "#C2413A", "stroke-width": 1.8, "stroke-dasharray": "3 4" }, svg), badan = el("polygon", { fill: "#0E8C6E", "fill-opacity": .34, stroke: "#0E8C6E", "stroke-width": 2.6, "stroke-linejoin": "round" }, svg), mata = el("circle", { r: 3.6, fill: "#1D2333" }, svg);
    const lukis = (A) => { badan.setAttribute("points", titik(A)); const [x, y] = px(pakai(A, [2.35, 1.1])); mata.setAttribute("cx", x); mata.setAttribute("cy", y); };
    function gambar() {
      const h = pakai(M, [3, 1]), tk = h.some((x) => x % 1) ? T("; ", ", ") : ", ", sas = no >= 0 ? gabung(SASARAN[no]) : null; target.setAttribute("points", sas ? titik(sas) : "");
      root.querySelectorAll("[data-k]").forEach((b) => { b.disabled = urut.includes(b.dataset.k); });
      $(".sd-info").innerHTML = `<span>${T("matriks gabungan", "combined matrix")} <span class="mi-m" style="grid-template-columns:repeat(3,auto)">${M.flat().map((x) => `<span>${ang(x)}</span>`).join("")}</span></span><span>${T("hidung", "nose")}: <b>(${h.map(ang).join(tk)})</b></span><span>${T("determinan", "determinant")}: <b>${ang(det(M))}</b></span>`;
      const jejak = urut.map((k) => LANGKAH[k][0]).join(T(", lalu ", ", then ")); let r = urut.length ? `${jejak}.` : T("Garis putus-putus abu-abu adalah ikan semula.", "The gray dashed line is the original fish.");
      if (sas) r = urut.length < 3 ? T("Bawa ikan hijau ke bayangan merah. ", "Bring the green fish to the red shadow. ") + (jejak ? jejak + "." : "") : sama(M, sas) ? T("<b>Tepat.</b> Tekan Tantangan untuk adegan berikutnya.", "<b>Exactly right.</b> Press Challenge for the next scene.") : T("Belum tepat. Ukuran dan arahnya sudah sama, tetapi letaknya berbeda. Tekan Ulangi, lalu ubah urutannya.", "Not yet. The size and the direction match, but the position is different. Press Start over, then change the order.");
      else if (urut.length === 3) r += T(" Determinannya ¼ untuk urutan apa pun.", " The determinant is ¼ for any order.");
      $(".sim-readout").innerHTML = r;
    }
    function langkah(k) {
      if (urut.includes(k)) return; const awal = M, f = LANGKAH[k][1], ini = ++id; urut.push(k); M = kali(f(1), M); gambar();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { lukis(M); return; }
      let t0 = null; const maju = (t) => { if (ini !== id) return; t0 = t0 ?? t; const u = Math.min(1, (t - t0) / 650), v = u * u * (3 - 2 * u); lukis(u < 1 ? kali(f(v), awal) : M); if (u < 1) requestAnimationFrame(maju); }; requestAnimationFrame(maju);
    }
    const ulang = () => { id++; urut = []; M = I; lukis(I); gambar(); };
    root.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => langkah(b.dataset.k))); $("[data-ulang]").addEventListener("click", ulang); $("[data-tantang]").addEventListener("click", () => { no = (no + 1) % SASARAN.length; ulang(); }); ulang();
  }
  function init() { document.querySelectorAll('.sim[data-sim="sutradara"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
