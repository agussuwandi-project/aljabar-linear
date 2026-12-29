/* Bidang 2D — alat vektor interaktif Buku Ajar Aljabar Linear. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="bidang2d" data-mode="jumlah|skalar|titik" data-u="3,1" data-v="1,2"
                    data-tabs="jumlah,skalar,titik"></div>
   Ujung panah u dan v dapat diseret (mouse/sentuh) atau digeser dengan tombol panah setelah diberi fokus. */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const NS = "http://www.w3.org/2000/svg";
  const S = 40, XMIN = -6, XMAX = 6, YMIN = -5, YMAX = 5;
  const W = (XMAX - XMIN) * S, H = (YMAX - YMIN) * S;
  const WARNA = { u: "#21346B", v: "#0E8C6E", hasil: "#B7791F", lancip: "#0E8C6E", siku: "#B7791F", tumpul: "#C2413A", grid: "#E4E1D8", sumbu: "#8A8F9E" };
  const NAMA_TAB = { jumlah: T("Jumlah u + v", "Sum u + v"), skalar: T("Kali skalar k·u", "Scalar times k·u"), titik: T("Hasil kali titik dan sudut", "Dot product and angle") };

  const px = (x) => (x - XMIN) * S, py = (y) => (YMAX - y) * S;
  const bulat = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
  const angka = (x, d = 2) => {
    const r = bulat(x, d);
    return (Object.is(r, -0) ? 0 : r).toString().replace("-", "−").replace(".", DES);
  };
  const vek = (a, b) => (Number.isInteger(bulat(a)) && Number.isInteger(bulat(b)) ? `(${angka(a)}, ${angka(b)})` : `(${angka(a)}${T(";", ",")} ${angka(b)})`);
  const norma = (p) => Math.hypot(p[0], p[1]);
  const titik = (p, q) => p[0] * q[0] + p[1] * q[1];
  const el = (tag, at = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in at) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  function panah(g, p0, p1, warna, tebal, putus) {
    const x0 = px(p0[0]), y0 = py(p0[1]), x1 = px(p1[0]), y1 = py(p1[1]);
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
    if (L < 1) { el("circle", { cx: x0, cy: y0, r: 4, fill: warna }, g); return; }
    const ux = dx / L, uy = dy / L, h = Math.min(14, L * 0.45), w = h * 0.55;
    el("line", { x1: x0, y1: y0, x2: x1 - ux * h * 0.8, y2: y1 - uy * h * 0.8, stroke: warna, "stroke-width": tebal,
      "stroke-linecap": "round", "stroke-dasharray": putus ? "7 6" : "none" }, g);
    el("polygon", { points: `${x1},${y1} ${x1 - ux * h - uy * w},${y1 - uy * h + ux * w} ${x1 - ux * h + uy * w},${y1 - uy * h - ux * w}`,
      fill: warna, opacity: putus ? 0.75 : 1 }, g);
  }

  function label(g, p, teks, warna, dx = 8, dy = -8) {
    const t = el("text", { x: px(p[0]) + dx, y: py(p[1]) + dy, fill: warna, "font-size": 15, "font-weight": 700,
      "font-family": "Space Grotesk, system-ui, sans-serif", "paint-order": "stroke", stroke: "#FFFDF8", "stroke-width": 4 }, g);
    t.textContent = teks;
  }

  function build(root) {
    const tabs = (root.dataset.tabs || "jumlah,skalar,titik").split(",").map((s) => s.trim()).filter((s) => NAMA_TAB[s]);
    let mode = tabs.includes(root.dataset.mode) ? root.dataset.mode : tabs[0];
    const ambil = (s, d) => (s ? s.split(",").map(Number) : d);
    let u = ambil(root.dataset.u, [3, 1]), v = ambil(root.dataset.v, [1, 2]), k = 2;
    let bebas = false, jajar = true, proyeksi = false, seret = null;

    root.classList.add("b2d");
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Bidang 2D", "2D Plane")}</div>
      <div class="sim-sub">${T("Seret ujung panah", "Drag the tips of the arrows")} <b style="color:${WARNA.u}">u</b> ${T("dan", "and")} <b style="color:${WARNA.v}">v</b>${T(", atau klik ujungnya lalu pakai tombol panah di papan ketik.", ", or click a tip and use the arrow keys on your keyboard.")}</div></div>
      ${tabs.length > 1 ? `<div class="sim-tabs" role="tablist">${tabs.map((t) => `<button class="sim-tab" role="tab" data-tab="${t}">${NAMA_TAB[t]}</button>`).join("")}</div>` : ""}
      <div class="b2d-wrap"></div>
      <div class="sim-options">
        <label data-opsi="skalar">k = <input type="range" min="-3" max="3" step="0.5" value="2" data-k> <b data-kval>2</b></label>
        <label data-opsi="jumlah"><input type="checkbox" data-jajar checked>${T("jajargenjang", "parallelogram")}</label>
        <label data-opsi="titik"><input type="checkbox" data-proyeksi>${T("proyeksi u pada v (baca mandiri)", "projection of u onto v (reading on your own)")}</label>
        <label><input type="checkbox" data-bebas>${T("bebas (tidak dikunci ke titik bulat)", "free (not locked to whole numbers)")}</label>
        <button class="sim-btn" data-reset>${T("Atur ulang", "Reset")}</button>
      </div>
      <div class="b2d-baca" aria-live="polite"></div>`;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "group", "aria-label": T("Bidang koordinat dengan vektor u dan v", "Coordinate plane with vectors u and v") });
    root.querySelector(".b2d-wrap").appendChild(svg);
    const latar = el("g", {}, svg), lapis = el("g", {}, svg), pegangan = el("g", {}, svg);
    // grid & sumbu
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, latar);
    for (let x = XMIN; x <= XMAX; x++) el("line", { x1: px(x), y1: 0, x2: px(x), y2: H, stroke: x === 0 ? WARNA.sumbu : WARNA.grid, "stroke-width": x === 0 ? 1.6 : 1 }, latar);
    for (let y = YMIN; y <= YMAX; y++) el("line", { x1: 0, y1: py(y), x2: W, y2: py(y), stroke: y === 0 ? WARNA.sumbu : WARNA.grid, "stroke-width": y === 0 ? 1.6 : 1 }, latar);
    for (let x = XMIN + 1; x < XMAX; x++) if (x && x % 2 === 0) { const t = el("text", { x: px(x), y: py(0) + 16, "text-anchor": "middle", "font-size": 11, fill: WARNA.sumbu }, latar); t.textContent = angka(x); }
    for (let y = YMIN + 1; y < YMAX; y++) if (y && y % 2 === 0) { const t = el("text", { x: px(0) - 7, y: py(y) + 4, "text-anchor": "end", "font-size": 11, fill: WARNA.sumbu }, latar); t.textContent = angka(y); }

    const hU = el("circle", { role: "button", r: 10, fill: WARNA.u, "fill-opacity": 0.18, stroke: WARNA.u, "stroke-width": 2, tabindex: 0, class: "b2d-pegangan", "aria-label": T("ujung vektor u", "tip of vector u") }, pegangan);
    const hV = el("circle", { role: "button", r: 10, fill: WARNA.v, "fill-opacity": 0.18, stroke: WARNA.v, "stroke-width": 2, tabindex: 0, class: "b2d-pegangan", "aria-label": T("ujung vektor v", "tip of vector v") }, pegangan);
    const baca = root.querySelector(".b2d-baca");

    const jepit = (p) => [Math.max(XMIN + 0.5, Math.min(XMAX - 0.5, p[0])), Math.max(YMIN + 0.5, Math.min(YMAX - 0.5, p[1]))];
    const kunci = (p) => (bebas ? [bulat(p[0], 1), bulat(p[1], 1)] : [Math.round(p[0]), Math.round(p[1])]);

    function busur(g, a, b, warna, siku) {
      const r = 30, t1 = Math.atan2(a[1], a[0]), t2 = Math.atan2(b[1], b[0]);
      let d = t2 - t1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      if (siku) {
        const e1 = [Math.cos(t1), Math.sin(t1)], e2 = [Math.cos(t2), Math.sin(t2)], s = 14 / S;
        const q = [e1[0] * s, e1[1] * s], w = [e2[0] * s, e2[1] * s], z = [q[0] + w[0], q[1] + w[1]];
        el("path", { d: `M${px(q[0])},${py(q[1])} L${px(z[0])},${py(z[1])} L${px(w[0])},${py(w[1])}`, fill: "none", stroke: warna, "stroke-width": 2.5 }, g);
        return;
      }
      const x1 = px(0) + r * Math.cos(t1), y1 = py(0) - r * Math.sin(t1), x2 = px(0) + r * Math.cos(t2), y2 = py(0) - r * Math.sin(t2);
      el("path", { d: `M${px(0)},${py(0)} L${x1},${y1} A${r},${r} 0 0 ${d > 0 ? 0 : 1} ${x2},${y2} Z`, fill: warna, "fill-opacity": 0.22, stroke: warna, "stroke-width": 2 }, g);
    }

    function gambar() {
      lapis.innerHTML = "";
      root.querySelectorAll(".sim-tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === mode)));
      root.querySelectorAll("[data-opsi]").forEach((l) => (l.hidden = l.dataset.opsi !== mode));
      hV.style.display = mode === "skalar" ? "none" : "";
      const nu = norma(u), nv = norma(v);
      let teks = "";
      if (mode === "jumlah") {
        const s = [u[0] + v[0], u[1] + v[1]];
        if (jajar) { panah(lapis, v, s, WARNA.u, 2.5, true); }
        panah(lapis, u, s, WARNA.v, 2.5, true);
        panah(lapis, [0, 0], s, WARNA.hasil, 4.5);
        panah(lapis, [0, 0], u, WARNA.u, 4); panah(lapis, [0, 0], v, WARNA.v, 4);
        label(lapis, s, "u + v", WARNA.hasil); label(lapis, u, "u", WARNA.u); label(lapis, v, "v", WARNA.v);
        teks = `<span><b style="color:${WARNA.u}">u</b> = ${vek(...u)}</span><span><b style="color:${WARNA.v}">v</b> = ${vek(...v)}</span>
          <span><b style="color:${WARNA.hasil}">u + v</b> = ${vek(...s)}</span>
          <div class="b2d-cat">${T("Garis putus-putus memperlihatkan aturan segitiga: ujung u disambung pangkal v.", "The dashed line shows the triangle rule: the tail of v is attached to the tip of u.")} ${jajar ? T("Kedua jalur (u lalu v, atau v lalu u) tiba di titik yang sama, membentuk jajargenjang.", "Both routes (u then v, or v then u) arrive at the same point and form a parallelogram.") : ""}</div>`;
      } else if (mode === "skalar") {
        const ku = [k * u[0], k * u[1]];
        panah(lapis, [0, 0], u, WARNA.u, 4);
        panah(lapis, [0, 0], ku, WARNA.hasil, 4.5);
        label(lapis, u, "u", WARNA.u, 8, 18); if (k !== 0) label(lapis, ku, `${angka(k)}·u`, WARNA.hasil);
        let arti = k === 0 ? T("k = 0 menghasilkan vektor nol (0, 0): panjangnya nol dan arahnya tidak ada.", "k = 0 gives the zero vector (0, 0): its length is zero and it has no direction.")
          : k < 0 ? T("k negatif membalik arah panah.", "A negative k reverses the arrow.") : T("k positif mempertahankan arah.", "A positive k keeps the direction.");
        if (k !== 0) arti += Math.abs(k) > 1 ? T(" Karena |k| > 1, panah memanjang.", " Because |k| > 1, the arrow gets longer.") : Math.abs(k) < 1 ? T(" Karena |k| < 1, panah memendek.", " Because |k| < 1, the arrow gets shorter.") : T(" Karena |k| = 1, panjangnya tetap.", " Because |k| = 1, the length stays the same.");
        teks = `<span><b style="color:${WARNA.u}">u</b> = ${vek(...u)}</span><span><b style="color:${WARNA.hasil}">${angka(k)}·u</b> = ${vek(...ku)}</span>
          <span>‖${angka(k)}·u‖ = |${angka(k)}| · ${angka(nu)} = ${angka(Math.abs(k) * nu)}</span><div class="b2d-cat">${arti}</div>`;
      } else {
        const d = titik(u, v);
        let jenis = "", warna = WARNA.siku, sud = null;
        if (nu === 0 || nv === 0) jenis = T("Salah satu vektor adalah vektor nol, jadi sudutnya tidak terdefinisi.", "One of the vectors is the zero vector, so the angle is undefined.");
        else {
          const c = Math.max(-1, Math.min(1, d / (nu * nv)));
          sud = (Math.acos(c) * 180) / Math.PI;
          if (Math.abs(d) < 1e-9) { jenis = T("u·v = 0: kedua vektor <b>tegak lurus</b> (sudut siku).", "u·v = 0: the two vectors are <b>perpendicular</b> (a right angle)."); warna = WARNA.siku; }
          else if (d > 0) { jenis = T("u·v positif: sudutnya <b>lancip</b> (kurang dari 90°).", "u·v is positive: the angle is <b>acute</b> (less than 90°)."); warna = WARNA.lancip; }
          else { jenis = T("u·v negatif: sudutnya <b>tumpul</b> (lebih dari 90°).", "u·v is negative: the angle is <b>obtuse</b> (more than 90°)."); warna = WARNA.tumpul; }
          busur(lapis, u, v, warna, Math.abs(d) < 1e-9);
        }
        if (proyeksi && nv > 0) {
          const f = d / (nv * nv), p = [f * v[0], f * v[1]];
          el("line", { x1: px(u[0]), y1: py(u[1]), x2: px(p[0]), y2: py(p[1]), stroke: "#5B6478", "stroke-width": 1.6, "stroke-dasharray": "4 4" }, lapis);
          panah(lapis, [0, 0], p, "#9B5DE5", 4);
          label(lapis, p, T("proyeksi", "projection"), "#9B5DE5", 6, 18);
        }
        panah(lapis, [0, 0], u, WARNA.u, 4); panah(lapis, [0, 0], v, WARNA.v, 4);
        label(lapis, u, "u", WARNA.u); label(lapis, v, "v", WARNA.v);
        teks = `<span><b style="color:${WARNA.u}">u</b> = ${vek(...u)}</span><span><b style="color:${WARNA.v}">v</b> = ${vek(...v)}</span>
          <span>u·v = ${angka(u[0])} · ${angka(v[0])} + ${angka(u[1])} · ${angka(v[1])} = <b>${angka(d)}</b></span>
          <span>‖u‖ = ${angka(nu)}</span><span>‖v‖ = ${angka(nv)}</span>
          ${sud === null ? "" : `<span>cos θ = ${angka(d / (nu * nv), 3)}</span><span>θ = <b style="color:${warna}">${angka(sud, 1)}°</b></span>`}
          <div class="b2d-cat">${jenis}</div>`;
      }
      baca.innerHTML = `<div class="sim-stats">${teks}</div>`;
      hU.setAttribute("cx", px(u[0])); hU.setAttribute("cy", py(u[1]));
      hV.setAttribute("cx", px(v[0])); hV.setAttribute("cy", py(v[1]));
    }

    function posisi(ev) {
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const q = pt.matrixTransform(svg.getScreenCTM().inverse());
      return [q.x / S + XMIN, YMAX - q.y / S];
    }
    [[hU, "u"], [hV, "v"]].forEach(([h, nama]) => {
      h.addEventListener("pointerdown", (ev) => { seret = nama; h.setPointerCapture(ev.pointerId); ev.preventDefault(); });
      h.addEventListener("keydown", (ev) => {
        const lang = bebas ? 0.1 : 1, arah = { ArrowLeft: [-lang, 0], ArrowRight: [lang, 0], ArrowUp: [0, lang], ArrowDown: [0, -lang] }[ev.key];
        if (!arah) return;
        ev.preventDefault();
        const p = nama === "u" ? u : v, b = kunci(jepit([p[0] + arah[0], p[1] + arah[1]]));
        if (nama === "u") u = b; else v = b;
        gambar();
      });
    });
    svg.addEventListener("pointermove", (ev) => {
      if (!seret) return;
      const b = kunci(jepit(posisi(ev)));
      if (seret === "u") u = b; else v = b;
      gambar();
    });
    const lepas = () => { seret = null; };
    svg.addEventListener("pointerup", lepas); svg.addEventListener("pointercancel", lepas);

    root.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.tab; gambar(); }));
    const kIn = root.querySelector("[data-k]"), kVal = root.querySelector("[data-kval]");
    kIn.addEventListener("input", () => { k = Number(kIn.value); kVal.textContent = angka(k); gambar(); });
    root.querySelector("[data-jajar]").addEventListener("change", (e) => { jajar = e.target.checked; gambar(); });
    root.querySelector("[data-proyeksi]").addEventListener("change", (e) => { proyeksi = e.target.checked; gambar(); });
    root.querySelector("[data-bebas]").addEventListener("change", (e) => { bebas = e.target.checked; if (!bebas) { u = kunci(u); v = kunci(v); } gambar(); });
    const awalU = u.slice(), awalV = v.slice();
    root.querySelector("[data-reset]").addEventListener("click", () => { u = awalU.slice(); v = awalV.slice(); k = 2; kIn.value = 2; kVal.textContent = "2"; gambar(); });
    gambar();
  }

  function init() { document.querySelectorAll('.sim[data-sim="bidang2d"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
