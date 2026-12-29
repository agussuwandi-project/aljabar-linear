/* Bidang 2D: Tombol Batal. Menerapkan A lalu inversnya. Buku Ajar Aljabar Linear, Bab 4. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="batal"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const F = [[0, 0], [0, 2], [1.4, 2], [1.4, 1.55], [.45, 1.55], [.45, 1.2], [1.05, 1.2], [1.05, .8], [.45, .8], [.45, 0]];
  const SIAP = [[T("Miring", "Shear"), [1, 1, 0, 1]], [T("Putar 90°", "Rotate 90°"), [0, -1, 1, 0]], [T("Lebar 2 kali", "Twice as wide"), [2, 0, 0, 1]], [T("Campuran", "Mixed"), [2, 1, 1, 1]], [T("Gepeng", "Flat"), [1, 1, 1, 1]]];
  const NS = "http://www.w3.org/2000/svg", S = 38, W = 12 * S, H = 8 * S, X0 = 5 * S, Y0 = 5.5 * S;
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const ang = (x) => (Math.round(x * 100) / 100).toString().replace(".", DES).replace("-", "−");
  const kali = (P, Q) => [P[0] * Q[0] + P[1] * Q[2], P[0] * Q[1] + P[1] * Q[3], P[2] * Q[0] + P[3] * Q[2], P[2] * Q[1] + P[3] * Q[3]];
  const sama = (P, Q) => P.every((x, i) => Math.abs(x - Q[i]) < 1e-9), I = [1, 0, 0, 1];
  const tm = (M) => `<table class="mini-mat"><tr><td>${ang(M[0])}</td><td>${ang(M[1])}</td></tr><tr><td>${ang(M[2])}</td><td>${ang(M[3])}</td></tr></table>`;
  function build(root) {
    let pilih = 0, kini = I.slice(), tampil = I.slice(), jejak = [], raf = 0;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Bidang 2D: Tombol Batal", "2D Plane: The Undo Button")}</div>
      <div class="sim-sub">${T("Terapkan sebuah matriks pada bidang, lalu batalkan dengan inversnya. Garis putus-putus adalah bentuk aslinya.", "Apply a matrix to the plane, then undo it with its inverse. The dashed line is the original shape.")}</div></div>
      <div class="sim-options">${SIAP.map(([n], i) => `<button class="sim-btn" data-p="${i}" aria-pressed="false">${n}</button>`).join("")}</div>
      <div class="tb-mat" aria-live="polite"></div>
      <div class="pb-wadah"></div>
      <div class="sim-options"><button class="sim-btn sim-primary" data-a="a">${T("Terapkan A", "Apply A")}</button><button class="sim-btn sim-primary" data-a="b">${T("Terapkan A⁻¹", "Apply A⁻¹")}</button><button class="sim-btn" data-a="u">${T("Ulang dari awal", "Start over")}</button></div>
      <div class="sim-readout" aria-live="polite"></div>`;
    const id = "tb" + Math.random().toString(36).slice(2, 8), svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "img", "aria-label": T("Bidang dengan kisi dan huruf F", "A plane with a grid and the letter F") }); root.querySelector(".pb-wadah").appendChild(svg);
    const cp = el("clipPath", { id }, el("defs", {}, svg)); el("rect", { x: 0, y: 0, width: W, height: H, rx: 12 }, cp);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 12 }, svg);
    const g = el("g", { "clip-path": `url(#${id})` }, svg), garis = [];
    for (let k = -14; k <= 14; k++) for (const d of [0, 1]) garis.push([el("line", { stroke: k ? "#D9D3C4" : "#6E7487", "stroke-width": k ? 1.1 : 2 }, g), d ? [[-14, k], [14, k]] : [[k, -14], [k, 14]]]);
    const px = ([x, y]) => [X0 + x * S, Y0 - y * S], tt = (l) => l.map((p) => px(p).map((v) => v.toFixed(2)).join(",")).join(" ");
    const isi = el("polygon", { fill: "#0E8C6E", "fill-opacity": .34, stroke: "#0E8C6E", "stroke-width": 2.6, "stroke-linejoin": "round" }, g);
    el("polygon", { points: tt(F), fill: "none", stroke: "#21346B", "stroke-width": 1.6, "stroke-dasharray": "5 4" }, g);
    const $ = (s) => root.querySelector(s), A = () => SIAP[pilih][1], det = () => { const m = A(); return m[0] * m[3] - m[1] * m[2]; };
    const inv = () => { const m = A(), d = det(); return [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d].map((x) => x + 0); };
    function lukis(M) {
      const f = ([x, y]) => [M[0] * x + M[1] * y, M[2] * x + M[3] * y];
      garis.forEach(([e, [p, q]]) => { const a = px(f(p)), b = px(f(q)); e.setAttribute("x1", a[0]); e.setAttribute("y1", a[1]); e.setAttribute("x2", b[0]); e.setAttribute("y2", b[1]); });
      isi.setAttribute("points", tt(F.map(f)));
    }
    function gerak(ke) {
      cancelAnimationFrame(raf); const dari = tampil.slice(), t0 = performance.now(), lama = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650;
      const langkah = (t) => { const u = lama ? Math.min(1, (t - t0) / lama) : 1, e = u * u * (3 - 2 * u); tampil = dari.map((x, i) => x + (ke[i] - x) * e); lukis(tampil); if (u < 1) raf = requestAnimationFrame(langkah); else tampil = ke.slice(); };
      raf = requestAnimationFrame(langkah);
    }
    function tulis() {
      const d = det(), s = Math.abs(d) < 1e-9; root.querySelectorAll("[data-p]").forEach((b, i) => { b.setAttribute("aria-pressed", i === pilih); b.classList.toggle("sim-primary", i === pilih); });
      $(".tb-mat").innerHTML = `<span>A = ${tm(A())}</span><span>det A = <b>${ang(d)}</b></span><span>A⁻¹ ${s ? T("tidak ada", "does not exist") : "= " + tm(inv())}</span>`;
      $('[data-a="b"]').disabled = s; $('[data-a="a"]').disabled = jejak.length >= 3;
      const nama = jejak.length ? jejak.join(T(", lalu ", ", then ")) : "";
      let r;
      if (!jejak.length) r = s ? T("Matriks ini singular, jadi tombol A⁻¹ mati. Terapkan A untuk melihat sebabnya.", "This matrix is singular, so the A⁻¹ button is off. Apply A to see why.") : T("Bidang masih seperti semula.", "The plane is in its original state.");
      else if (sama(kini, I)) r = `${T("Yang sudah diterapkan", "Applied so far")}: ${nama}. <b>${T("Bidang kembali seperti semula.", "The plane is back to its original state.")}</b> ${T("Hasil kali kedua matriks itu adalah matriks identitas.", "The product of the two matrices is the identity matrix.")}`;
      else if (s) r = `${T("Yang sudah diterapkan", "Applied so far")}: ${nama}. <b>${T("Seluruh bidang menjadi satu garis.", "The whole plane has become one line.")}</b> ${T("Banyak titik yang berbeda kini berada di tempat yang sama, jadi tidak ada matriks yang bisa mengembalikannya.", "Many different points are now in the same place, so no matrix can bring them back.")}`;
      else r = `${T("Yang sudah diterapkan", "Applied so far")}: ${nama}. ${T("Matriks mana yang membatalkannya?", "Which matrix undoes it?")}`;
      $(".sim-readout").innerHTML = r;
    }
    function ulang() { jejak = []; kini = I.slice(); gerak(kini); tulis(); }
    root.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { pilih = +b.dataset.p; ulang(); }));
    root.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.a; if (a === "u") return ulang();
      if (sama(kini, I)) jejak = [];
      kini = kali(a === "a" ? A() : inv(), kini).map((x) => Math.round(x * 1e9) / 1e9 + 0); jejak.push(a === "a" ? "A" : "A⁻¹"); gerak(kini); tulis();
    }));
    lukis(I); tulis();
  }
  function init() { document.querySelectorAll('.sim[data-sim="batal"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
