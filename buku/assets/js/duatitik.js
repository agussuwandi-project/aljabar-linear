/* Dua Titik Saja: bayangan e1 dan e2 menentukan seluruh transformasi linear. Buku Ajar Aljabar Linear, Bab 7. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="duatitik"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const NS = "http://www.w3.org/2000/svg", S = 39, XM = 6.5, YM = 4.5, W = 2 * XM * S, H = 2 * YM * S, WR = { a: "#21346B", b: "#B7791F" };
  const IKAN = [[0, 0], [.8, .7], [1.8, .2], [3, 1], [2.2, 1.6], [1.7, 2.2], [1.4, 1.6], [.8, 1.3], [0, 2]], C30 = Math.sqrt(3) / 2;
  const SIAP = [[T("Ikan asli", "Original fish"), [1, 0], [0, 1]], [T("Lebar 2 kali", "Twice as wide"), [2, 0], [0, 1]], [T("Cermin", "Mirror"), [-1, 0], [0, 1]], [T("Putar 30°", "Rotate 30°"), [C30, .5], [-.5, C30]], [T("Geser miring", "Shear"), [1, 0], [1, 1]], [T("Cara Dimas", "Dimas's way"), [1, -.5], [0, 1]]];
  const TANTANG = [[[1, 1], [-1, 1]], [[-1, .5], [0, -1]], [[0, -1], [1, 0]], [[1.5, 0], [-.5, .5]], [[.5, 1], [1, .5]]];
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const px = ([x, y]) => [(x + XM) * S, (YM - y) * S], ang = (x) => String(Math.round(x * 100) / 100 + 0).replace(".", DES).replace("-", "−"), vek = (p) => `(${p.map(ang).join(p.some((x) => Math.round(x * 100) % 100) ? T("; ", ", ") : ", ")})`;
  const kali = (a, b, [x, y]) => [x * a[0] + y * b[0], x * a[1] + y * b[1]], titik = (a, b) => IKAN.map((p) => px(kali(a, b, p)).join(",")).join(" "), sama = (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) < 1e-9;
  function build(root) {
    let D = { a: [1, 0], b: [0, 1] }, seret = null, k = -1;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Dua Titik Saja", "Just Two Points")}</div>
      <div class="sim-sub">${T("Seret ujung panah biru, bayangan e₁, dan ujung panah kuning, bayangan e₂. Titik lain pada badan ikan mengikuti.", "Drag the tip of the blue arrow, the image of e₁, and the tip of the yellow arrow, the image of e₂. Every other point of the fish follows.")}</div></div>
      <div class="b2d-wrap"></div>
      <div class="sim-options">${SIAP.map(([n], i) => `<button class="sim-btn" data-p="${i}">${n}</button>`).join("")}<button class="sim-btn" data-tantang>${T("Tantangan", "Challenge")}</button></div>
      <div class="sim-stats dt-info"></div><div class="sim-readout" aria-live="polite"></div>`;
    const $ = (s) => root.querySelector(s), svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "group", "aria-label": T("Ikan yang bentuknya ditentukan oleh bayangan e satu dan e dua", "A fish whose shape is set by the images of e one and e two") }); $(".b2d-wrap").appendChild(svg);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, svg); const gK = el("g", {}, svg);
    el("line", { x1: W / 2, x2: W / 2, y1: 0, y2: H, stroke: "#8A8F9E", "stroke-width": 1.4 }, svg); el("line", { x1: 0, x2: W, y1: H / 2, y2: H / 2, stroke: "#8A8F9E", "stroke-width": 1.4 }, svg);
    const baru = el("polygon", { fill: "#0E8C6E", "fill-opacity": .3, stroke: "#0E8C6E", "stroke-width": 2.6, "stroke-linejoin": "round" }, svg), garis = el("polygon", { fill: "none", stroke: "#5B6478", "stroke-width": 1.8, "stroke-dasharray": "5 5" }, svg), mata = el("circle", { r: 4, fill: "#1D2333" }, svg), hidung = el("circle", { r: 7, fill: "#C2413A", stroke: "#fff", "stroke-width": 1.5 }, svg), gP = el("g", {}, svg), gH = el("g", {}, svg);
    function panah(q, w) {
      const [x1, y1] = px([0, 0]), [x2, y2] = px(q), L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, z = Math.min(15, L * .6);
      el("line", { x1, y1, x2: x2 - ux * z * .8, y2: y2 - uy * z * .8, stroke: w, "stroke-width": 5 }, gP); el("polygon", { points: `${x2},${y2} ${x2 - ux * z - uy * z * .45},${y2 - uy * z + ux * z * .45} ${x2 - ux * z + uy * z * .45},${y2 - uy * z - ux * z * .45}`, fill: w }, gP);
    }
    function gambar() {
      const { a, b } = D, d = a[0] * b[1] - a[1] * b[0], nol = Math.abs(d) < 1e-9, sasaran = k >= 0 ? TANTANG[k] : null; gK.innerHTML = gP.innerHTML = "";
      if (!nol) for (let j = -40; j <= 40; j++) for (const [arah, asal] of [[a, b], [b, a]]) {
        const [cx, cy] = [j * asal[0], j * asal[1]], n = Math.hypot(...arah); if (Math.abs(cx * arah[1] - cy * arah[0]) / n > 9) continue;
        const t = 24 / n, [x1, y1] = px([cx - t * arah[0], cy - t * arah[1]]), [x2, y2] = px([cx + t * arah[0], cy + t * arah[1]]); el("line", { x1, y1, x2, y2, stroke: "#E2DFD4", "stroke-width": 1 }, gK);
      }
      baru.setAttribute("points", titik(a, b)); garis.setAttribute("points", sasaran ? titik(...sasaran) : titik([1, 0], [0, 1])); garis.setAttribute("stroke", sasaran ? "#C2413A" : "#5B6478");
      const h = kali(a, b, [3, 1]), m = kali(a, b, [2.35, 1.1]); [[hidung, h], [mata, m]].forEach(([e, q]) => { const [x, y] = px(q); e.setAttribute("cx", x); e.setAttribute("cy", y); });
      panah(a, WR.a); panah(b, WR.b);
      ["a", "b"].forEach((n) => { const q = root.querySelector(`[data-h="${n}"]`), [x, y] = px(D[n]); q.setAttribute("cx", x); q.setAttribute("cy", y); q.setAttribute("aria-label", T("Bayangan ", "Image of ") + (n === "a" ? T("e satu, ", "e one, ") : T("e dua, ", "e two, ")) + vek(D[n])); });
      const kol = (p, w) => `<td style="color:${w};font-weight:700">${ang(p)}</td>`;
      $(".dt-info").innerHTML = `<span>${T("matriks standar", "standard matrix")} <table class="mini-mat"><tr>${kol(a[0], WR.a)}${kol(b[0], WR.b)}</tr><tr>${kol(a[1], WR.a)}${kol(b[1], WR.b)}</tr></table></span><span>${T("hidung", "nose")}: 3 · ${vek(a)} + 1 · ${vek(b)} = <b>${vek(h)}</b></span>`;
      let r = nol ? T("<b>Kedua panah searah</b>, jadi ikannya gepeng. Banyak titik ikan yang berbeda sekarang menempati tempat yang sama.", "<b>The two arrows lie along one line</b>, so the fish is flattened. Many different points of the fish now share the same place.") : T("Garis putus-putus adalah ikan asli. Titik merah adalah hidungnya.", "The dashed line is the original fish. The red point is its nose.");
      if (sasaran) r = sama(a, sasaran[0]) && sama(b, sasaran[1]) ? T("<b>Pas!</b> Tekan Tantangan lagi untuk ikan berikutnya.", "<b>A perfect fit!</b> Press Challenge again for the next fish.") : T(`Tantangan ${k + 1} dari ${TANTANG.length}: tutupi ikan putus-putus dengan ikan hijau.`, `Challenge ${k + 1} of ${TANTANG.length}: cover the dashed fish with the green fish.`);
      $(".sim-readout").innerHTML = r;
    }
    const posisi = (e) => { const b = svg.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * 2 * XM - XM, YM - ((e.clientY - b.top) / b.height) * 2 * YM]; }, bulat = (x) => Math.max(-2.5, Math.min(2.5, Math.round(x * 2) / 2)) + 0;
    const set = (n, q) => { D[n] = q.map(bulat); gambar(); };
    ["a", "b"].forEach((n) => {
      const h = el("circle", { r: 23, fill: WR[n], "fill-opacity": .13, stroke: WR[n], "stroke-width": 1.5, class: "b2d-pegangan", tabindex: 0, role: "button", "data-h": n }, gH);
      h.addEventListener("pointerdown", (e) => { seret = n; h.setPointerCapture(e.pointerId); e.preventDefault(); }); h.addEventListener("pointermove", (e) => { if (seret === n) set(n, posisi(e)); }); ["pointerup", "pointercancel"].forEach((x) => h.addEventListener(x, () => { seret = null; }));
      h.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-.5, 0], ArrowRight: [.5, 0], ArrowUp: [0, .5], ArrowDown: [0, -.5] }[e.key]; if (!d) return; e.preventDefault(); set(n, [D[n][0] + d[0], D[n][1] + d[1]]); });
    });
    root.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { const [, p, q] = SIAP[+b.dataset.p]; k = -1; D = { a: [...p], b: [...q] }; gambar(); }));
    $("[data-tantang]").addEventListener("click", () => { k = (k + 1) % TANTANG.length; D = { a: [1, 0], b: [0, 1] }; gambar(); });
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="duatitik"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
