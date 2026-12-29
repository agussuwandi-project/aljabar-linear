/* Kubus Warna: span dua lampu di R³. Buku Ajar Aljabar Linear, Bab 5. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="kubus"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const NS = "http://www.w3.org/2000/svg", L = 5, W = 460, H = 420, SK = 44, SAL = ["#C2413A", "#0E8C6E", "#21346B"], NAMA = T(["merah", "hijau", "biru"], ["red", "green", "blue"]);
  const TARGET = [[T("biru muda", "light blue"), [2, 3, 4]], [T("hijau", "green"), [0, 3, 0]], [T("ungu", "purple"), [4, 0, 4]], [T("putih", "white"), [4, 4, 4]], [T("kuning", "yellow"), [4, 4, 0]]];
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sil = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], kur = (a, b) => a.map((x, i) => x - b[i]), kali = (k, a) => a.map((x) => k * x);
  const css = (p) => `rgb(${p.map((x) => Math.round(Math.max(0, Math.min(255, 51 * x)))).join(",")})`, vek = (p) => `(${p.join(", ")})`;
  const fpb = (a, b) => (b ? fpb(b, a % b) : Math.abs(a));
  const pec = (x) => { for (let q = 1; q <= 60; q++) { const p = Math.round(x * q); if (Math.abs(p / q - x) < 1e-9) { const f = fpb(p, q) || 1; return (p < 0 ? "−" : "") + Math.abs(p / f) + (q / f > 1 ? "/" + q / f : ""); } } return (Math.round(x * 100) / 100).toString().replace(".", DES).replace("-", "−"); };
  function segi(n) {           // irisan bidang n·p = 0 dengan kubus [0, L]³
    const Q = []; for (let a = 0; a < 3; a++) { if (!n[a]) continue; const b = (a + 1) % 3, c = (a + 2) % 3; for (const u of [0, L]) for (const v of [0, L]) { const w = (-n[b] * u - n[c] * v) / n[a]; if (w < -1e-9 || w > L + 1e-9) continue; const p = []; p[a] = w; p[b] = u; p[c] = v; if (!Q.some((q) => Math.hypot(...kur(p, q)) < 1e-6)) Q.push(p); } }
    if (Q.length < 3) return Q; const o = [0, 1, 2].map((k) => Q.reduce((s, q) => s + q[k], 0) / Q.length), e1 = kur(Q[0], o), e2 = sil(n, e1), s = (q) => Math.atan2(dot(kur(q, o), e2) / Math.hypot(...e2), dot(kur(q, o), e1) / Math.hypot(...e1)); return Q.sort((p, q) => s(p) - s(q));
  }
  function build(root) {
    let A = [2, 1, 0], B = [0, 1, 2], no = 0, az = 47, tg = 17, seret = null;
    const lampu = (n, j) => `<div class="wr-kol"><div class="wr-kotak" data-sw="${n}" style="height:36px"></div><div class="wr-nama"><b>${n}</b> <span data-t="${n}"></span></div>${NAMA.map((s, i) => `<label class="wr-sl" style="grid-template-columns:3.2rem 1fr 1rem"><span style="color:${SAL[i]};font-weight:600;font-size:.88rem">${s}</span><input type="range" min="0" max="2" step="1" data-${n}="${i}" aria-label="${j}, ${s}"><b data-${n}v="${i}"></b></label>`).join("")}</div>`;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Kubus Warna", "Color Cube")}</div>
      <div class="sim-sub">${T("Seret gambar untuk memutarnya, atau pakai tombol panah setelah gambar diklik. Titik berwarna adalah campuran kedua lampu dengan setelan yang tidak negatif.", "Drag the picture to rotate it, or click it and use the arrow keys. The colored dots are mixtures of the two lamps with settings that are not negative.")}</div></div>
      <div class="b3-wadah"></div>
      <div class="sim-options">${TARGET.map(([n], i) => `<button class="sim-btn" data-g="${i}">${n}</button>`).join("")}</div>
      <div class="sim-readout" aria-live="polite"></div>
      <div class="wr-grid" style="margin-top:.8rem">${lampu("a", T("lampu pertama", "first lamp"))}${lampu("b", T("lampu kedua", "second lamp"))}</div>
      <div class="sim-options"><button class="sim-btn" data-r>${T("Kembali ke lampu Dimas", "Back to Dimas's lamps")}</button></div>`;
    const s = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg b3-svg", tabindex: 0, role: "img", "aria-label": T("Kubus warna dengan bidang campuran dua lampu, dapat diputar", "Color cube with the plane of mixtures of two lamps, can be rotated") }), $ = (q) => root.querySelector(q); $(".b3-wadah").appendChild(s);
    const jenis = () => { const n = sil(A, B); return dot(n, n) ? 2 : dot(A, A) + dot(B, B) ? 1 : 0; };
    function koef(t) {
      const n = sil(A, B), nn = dot(n, n); if (nn) return dot(n, t) ? null : [dot(sil(t, B), n) / nn, dot(sil(A, t), n) / nn];
      const w = dot(A, A) ? A : B; if (!dot(w, w) || dot(sil(w, t), sil(w, t))) return null; const k = dot(t, w) / dot(w, w); return w === A ? [k, 0] : [0, k];
    }
    function gambar() {
      const a = (az * Math.PI) / 180, t = (tg * Math.PI) / 180, v = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], kn = [-Math.sin(a), Math.cos(a), 0], at = sil(v, kn), o = [L / 2, L / 2, L / 2];
      const pr = (p) => { const q = kur(p, o); return [W / 2 + SK * dot(q, kn), H / 2 - SK * dot(q, at)]; }, garis = (p, q, w, l, d) => { const [x1, y1] = pr(p), [x2, y2] = pr(q); el("line", { x1, y1, x2, y2, stroke: w, "stroke-width": l, "stroke-dasharray": d || "none", "stroke-linecap": "round" }, s); };
      s.innerHTML = ""; el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, s);
      for (let i = 0; i < 3; i++) for (const u of [0, L]) for (const w of [0, L]) { const p = [], q = []; p[i] = 0; q[i] = L; p[(i + 1) % 3] = q[(i + 1) % 3] = u; p[(i + 2) % 3] = q[(i + 2) % 3] = w; garis(p, q, !u && !w ? SAL[i] : "#D3CEC0", !u && !w ? 2.6 : 1); }
      const n = sil(A, B), J = jenis();
      if (J === 2) { const Q = segi(n); if (Q.length > 2) el("polygon", { points: Q.map((p) => pr(p).join(",")).join(" "), fill: "#8A8F9E", "fill-opacity": .16, stroke: "#5B6478", "stroke-width": 1.2 }, s); }
      if (J === 1) { const w = dot(A, A) ? A : B, k = L / Math.max(...w); garis([0, 0, 0], kali(k, w), "#5B6478", 2); }
      const tt = new Map(); for (let c1 = 0; c1 <= 5; c1 += .25) for (let c2 = 0; c2 <= 5; c2 += .25) { const p = A.map((x, i) => c1 * x + c2 * B[i]); if (Math.max(...p) <= L) tt.set(p.join(), p); }
      [...tt.values()].map((p) => [p, dot(kur(p, o), v)]).sort((p, q) => p[1] - q[1]).forEach(([p]) => { const [cx, cy] = pr(p); el("circle", { cx, cy, r: 5.2, fill: css(p), stroke: "#8A8F9E", "stroke-width": .5 }, s); });
      const tj = TARGET[no][1], k = koef(tj); if (J === 2 && !k) garis(tj, kur(tj, kali(dot(n, tj) / dot(n, n), n)), "#1D2333", 1.8, "4 5");
      const [cx, cy] = pr(tj); el("circle", { cx, cy, r: 10, fill: css(tj), stroke: "#1D2333", "stroke-width": 2.4 }, s); el("circle", { cx, cy, r: 12.6, fill: "none", stroke: "#FFFDF8", "stroke-width": 2 }, s);
      NAMA.forEach((m, i) => { const p = [0, 0, 0]; p[i] = L + .55; const [x, y] = pr(p); el("text", { x: Math.max(26, Math.min(W - 26, x)), y: Math.max(16, Math.min(H - 8, y + 5)), "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: SAL[i], stroke: "#FFFDF8", "stroke-width": 4, "paint-order": "stroke" }, s).textContent = m; });
      root.querySelectorAll("[data-g]").forEach((b, i) => { b.setAttribute("aria-pressed", String(i === no)); b.classList.toggle("sim-primary", i === no); });
      [["a", A], ["b", B]].forEach(([m, p]) => { $(`[data-sw="${m}"]`).style.background = css(kali(2.5, p)); $(`[data-t="${m}"]`).textContent = "= " + vek(p); p.forEach((x, i) => { $(`[data-${m}="${i}"]`).value = x; $(`[data-${m}v="${i}"]`).textContent = x; }); });
      const BT = [T("Kedua lampu mati, jadi span-nya hanya titik asal.", "Both lamps are off, so the span is only the origin."), T("Kedua lampu searah, jadi span-nya hanya sebuah garis.", "The two lamps have the same direction, so the span is only a line."), T("Span kedua lampu adalah sebuah bidang.", "The span of the two lamps is a plane.")][J];
      let r = `${BT} ${T("Target", "Target")} ${TARGET[no][0]} ${vek(tj)}: `;
      if (!k) r += `<b>${T("di luar span", "outside the span")}</b>.`;
      else { r += `<b>${T("di dalam span", "in the span")}</b>, ${T("dengan", "with")} c₁ = ${pec(k[0])} ${T("dan", "and")} c₂ = ${pec(k[1])}.`; if (Math.min(...k) < -1e-9) r += " " + T("Apakah setelan ini mungkin pada lampu sungguhan?", "Is this setting possible on a real lamp?"); }
      $(".sim-readout").innerHTML = r;
    }
    const putar = (dx, dy) => { az -= dx; tg = Math.max(-85, Math.min(85, tg + dy)); gambar(); };
    s.addEventListener("pointerdown", (e) => { seret = [e.clientX, e.clientY]; s.setPointerCapture(e.pointerId); });
    s.addEventListener("pointermove", (e) => { if (!seret) return; putar((e.clientX - seret[0]) * .5, (e.clientY - seret[1]) * .5); seret = [e.clientX, e.clientY]; });
    ["pointerup", "pointercancel"].forEach((n) => s.addEventListener(n, () => { seret = null; }));
    s.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key]; if (d) { e.preventDefault(); putar(...d); } });
    root.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => { no = +b.dataset.g; gambar(); }));
    ["a", "b"].forEach((m) => root.querySelectorAll(`input[data-${m}]`).forEach((x) => x.addEventListener("input", () => { (m === "a" ? A : B)[+x.dataset[m]] = +x.value; gambar(); })));
    $("[data-r]").addEventListener("click", () => { A = [2, 1, 0]; B = [0, 1, 2]; az = 47; tg = 17; gambar(); });
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="kubus"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
