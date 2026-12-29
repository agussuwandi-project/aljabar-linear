/* Kamera Akuarium: kernel transformasi dari R3 ke R2 sebagai arah pandang kamera. Buku Ajar Aljabar Linear, Bab 7. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="kamera"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const NS = "http://www.w3.org/2000/svg", el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const KAM = [[T("Kamera Dimas", "Dimas's camera"), [[1, 0, .5], [0, 1, .5]], [-.5, -.5, 1], "(−1, −1, 2)"], [T("Dari depan", "From the front"), [[1, 0, 0], [0, 1, 0]], [0, 0, 1], "(0, 0, 1)"], [T("Dari atas", "From above"), [[1, 0, 0], [0, 0, 1]], [0, 1, 0], "(0, 1, 0)"]];
  const ang = (x) => String(Math.round(x * 1000) / 1000 + 0).replace(".", DES).replace("-", "−"), vek = (p) => `(${p.map(ang).join(p.some((x) => x % 1) ? T("; ", ", ") : ", ")})`;
  const IKAN = [[-1.4, -1], [-.6, -.3], [.4, -.8], [1.6, 0], [.8, .6], [.3, 1.2], [0, .6], [-.6, .3], [-1.4, 1]], ikan = (g, [x, y], r, w, isi) => el("polygon", { points: IKAN.map(([p, q]) => `${x + p * r},${y - q * r}`).join(" "), fill: w, "fill-opacity": isi, stroke: w, "stroke-width": 2, "stroke-linejoin": "round" }, g);
  const S = 34, EX = [-.5, -.42], EY = [0, 1], EZ = [1, -.1], OX = 2.7, OY = 5.2, ruang = ([x, y, z]) => [(OX + x * EX[0] + y * EY[0] + z * EZ[0]) * S, (OY - x * EX[1] - y * EY[1] - z * EZ[1]) * S], WA = 8.2 * S, HA = 7.8 * S;
  const L = 34, XL = 2, YL = 2, WL = 8 * L, HL = 8 * L, layar = ([a, b]) => [(a + XL) * L, HL - (b + YL) * L];
  function build(root) {
    let kam = 0, dasar = [2, 2, 0], t = 0;
    const nama = ["x", "y", "z"], ket = [T("kanan", "right"), T("atas", "up"), T("ke belakang", "back")];
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Kamera Akuarium", "Aquarium Camera")}</div>
      <div class="sim-sub">${T("Gambar pertama adalah akuarium dilihat dari samping. Gambar kedua adalah layar gim. Garis merah adalah arah kernel yang melalui ikan.", "The first picture is the aquarium seen from the side. The second is the game screen. The red line is the kernel direction through the fish.")}</div></div>
      <div class="sim-options">${KAM.map(([n], i) => `<button class="sim-btn" data-k="${i}" aria-pressed="false">${n}</button>`).join("")}</div>
      <div class="km-dua" style="display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center"><div class="km-a" style="flex:1 1 240px;max-width:340px"></div><div class="km-l" style="flex:1 1 180px;max-width:clamp(180px,46%,340px)"></div></div>
      <div class="sim-options pb-geser">${nama.map((n, i) => `<label>${n} (${ket[i]}) <input type="range" min="0" max="3" step="0.5" data-s="${i}" aria-label="${n}"> <b data-v="${i}"></b></label>`).join("")}<label>${T("sepanjang kernel", "along the kernel")} <input type="range" min="-1" max="2" step="0.5" value="0" data-t aria-label="${T("sepanjang kernel", "along the kernel")}"> <b data-tv></b></label></div>
      <div class="sim-stats km-info"></div><div class="sim-readout" aria-live="polite"></div>`;
    const $ = (s) => root.querySelector(s), A = el("svg", { viewBox: `0 0 ${WA} ${HA}`, class: "b2d-svg", role: "img", "aria-label": T("Akuarium tiga dimensi", "Three-dimensional aquarium") }), B = el("svg", { viewBox: `0 0 ${WL} ${HL}`, class: "b2d-svg", role: "img", "aria-label": T("Layar gim", "Game screen") }); $(".km-a").appendChild(A); $(".km-l").appendChild(B);
    const ruas = (g, p, q, w, l, d) => el("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: w, "stroke-width": l, "stroke-dasharray": d || "none", "stroke-linecap": "round" }, g), tulis = (g, [x, y], s, w, f) => { el("text", { x, y, fill: w, "font-size": f || 15, "font-weight": 700, "text-anchor": "middle" }, g).textContent = s; };
    el("rect", { x: 0, y: 0, width: WA, height: HA, fill: "#FFFDF8", rx: 12 }, A); for (let k = 0; k <= 4; k++) { ruas(A, ruang([k, 0, 0]), ruang([k, 0, 4]), "#DAD6CA", 1); ruas(A, ruang([0, 0, k]), ruang([4, 0, k]), "#DAD6CA", 1); }
    [[[4.7, 0, 0], "x"], [[0, 4.3, 0], "y"], [[0, 0, 4.7], "z"]].forEach(([p, n]) => { ruas(A, ruang([0, 0, 0]), ruang(p), "#8A8F9E", 1.6); const q = ruang(p.map((x) => x * 1.07)); tulis(A, [q[0], q[1] + 5], n, "#5B6478", 16); }); const gA = el("g", {}, A);
    el("rect", { x: 1.5, y: 1.5, width: WL - 3, height: HL - 3, fill: "#FFFDF8", stroke: "#1D2333", "stroke-width": 3, rx: 8 }, B); for (let k = 1; k < 8; k++) { ruas(B, [k * L, 4], [k * L, HL - 4], k === XL ? "#8A8F9E" : "#ECE9E0", k === XL ? 1.6 : 1); ruas(B, [4, HL - k * L], [WL - 4, HL - k * L], k === YL ? "#8A8F9E" : "#ECE9E0", k === YL ? 1.6 : 1); } const gB = el("g", {}, B);
    function gambar() {
      const [, M, arah, teks] = KAM[kam], P = dasar.map((x, i) => x + t * arah[i]), f = (p) => M.map((r) => r.reduce((s, x, i) => s + x * p[i], 0)), q = f(P); gA.innerHTML = gB.innerHTML = "";
      ruas(gA, ruang(dasar.map((x, i) => x - 1.3 * arah[i])), ruang(dasar.map((x, i) => x + 2.3 * arah[i])), "#C2413A", 3); const X = ruang(P); ruas(gA, X, ruang([P[0], 0, P[2]]), "#5B6478", 1.2, "4 4"); el("circle", { cx: ruang([P[0], 0, P[2]])[0], cy: ruang([P[0], 0, P[2]])[1], r: 3.5, fill: "#5B6478" }, gA);
      if (t) ikan(gA, ruang(dasar), 9, "#5B6478", .12); ikan(gA, X, 11, "#C2413A", .85); ikan(gB, layar(q), 11, "#C2413A", .85); el("circle", { cx: layar(q)[0], cy: layar(q)[1], r: 3, fill: "#fff" }, gB);
      root.querySelectorAll("[data-k]").forEach((b) => { const on = +b.dataset.k === kam; b.setAttribute("aria-pressed", on); b.classList.toggle("aktif", on); b.style.background = on ? "#21346B" : ""; b.style.color = on ? "#fff" : ""; });
      nama.forEach((_, i) => { $(`[data-s="${i}"]`).value = dasar[i]; $(`[data-v="${i}"]`).textContent = ang(dasar[i]); }); $("[data-t]").value = t; $("[data-tv]").textContent = ang(t);
      $(".km-info").innerHTML = `<span>${T("matriks", "matrix")} <table class="mini-mat">${M.map((r) => `<tr>${r.map((x) => `<td>${ang(x)}</td>`).join("")}</tr>`).join("")}</table></span><span>${T("ikan di", "fish at")} <b>${vek(P)}</b></span><span>${T("di layar", "on screen")} <b>${vek(q)}</b></span><span>${T("arah kernel", "kernel direction")} ${teks}</span>`;
      $(".sim-readout").innerHTML = t ? T(`Ikan pindah dari ${vek(dasar)} ke ${vek(P)}, tetapi di layar tetap di ${vek(q)}.`, `The fish moved from ${vek(dasar)} to ${vek(P)}, but on screen it is still at ${vek(q)}.`) : T("Geser ikan sepanjang kernel, lalu bandingkan akuarium dengan layar.", "Move the fish along the kernel, then compare the aquarium with the screen.");
    }
    root.querySelectorAll("[data-s]").forEach((e) => e.addEventListener("input", () => { dasar[+e.dataset.s] = Number(e.value); t = 0; gambar(); })); $("[data-t]").addEventListener("input", (e) => { t = Number(e.target.value); gambar(); });
    root.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { kam = +b.dataset.k; t = 0; gambar(); })); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="kamera"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
