/* Pilih Barisnya: ekspansi kofaktor sepanjang baris atau kolom mana pun. Buku Ajar Aljabar Linear, Bab 11. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="kofaktor"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const ang = (x) => String(x + 0).replace("-", "−"), kur = (x) => (x < 0 ? `(${ang(x)})` : ang(x));
  const minor = (A, i, j) => { const [p, q] = [0, 1, 2].filter((r) => r !== i).map((r) => A[r].filter((_, k) => k !== j)); return p[0] * q[1] - p[1] * q[0]; };
  const jalur = (n) => [0, 1, 2].map((k) => (n < 3 ? [n, k] : [k, n - 3])), suku = (A, n) => jalur(n).map(([i, j]) => ({ i, j, a: A[i][j], m: minor(A, i, j), t: (i + j) % 2 ? -1 : 1 }));
  const det = (A, n) => suku(A, n).reduce((s, x) => s + x.t * x.a * x.m, 0), perlu = (A, n) => jalur(n).filter(([i, j]) => A[i][j] !== 0).length;
  const acak = () => { const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), A = [0, 1, 2].map(() => [0, 1, 2].map(() => r(-3, 5))), nol = r(1, 4); for (let k = 0; k < nol; k++) A[r(0, 2)][r(0, 2)] = 0; return A; };
  window.__kofaktor = { minor, det, perlu, acak };
  const nama = (n) => (n < 3 ? T("Baris ", "Row ") + (n + 1) : T("Kolom ", "Column ") + (n - 2));
  function build(root) {
    let A = [[2, 1, 3], [0, 4, 1], [1, 2, 5]], n = 0, coba = new Set([0]);
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Pilih Barisnya", "Pick a Row")}</div>
      <div class="sim-sub">${T("Biru adalah entri yang dikalikan, hijau adalah minornya, dan abu-abu dihapus.", "Blue is the entry being multiplied, green is its minor, and gray is crossed out.")}</div></div>
      <div class="sim-options" data-pilih>${[0, 1, 2, 3, 4, 5].map((k) => `<button class="sim-btn" data-n="${k}">${nama(k)}</button>`).join("")}</div>
      <div class="kf-suku"></div><div class="sim-readout" aria-live="polite"></div>
      <div class="sim-options"><button class="sim-btn sim-primary" data-baru>${T("Matriks baru", "New matrix")}</button></div>`;
    const $ = (s) => root.querySelector(s);
    function gambar() {
      const U = suku(A, n), d = det(A, n), k = perlu(A, n), kecil = Math.min(...[0, 1, 2, 3, 4, 5].map((x) => perlu(A, x)));
      $(".kf-suku").innerHTML = U.map((u) => `<div class="kf-satu${u.a === 0 ? " kf-nol" : ""}"><div class="kf-kisi">${A.map((r, i) => r.map((x, j) => `<span class="${i === u.i && j === u.j ? "kf-pilih" : i === u.i || j === u.j ? "kf-hapus" : "kf-minor"}">${ang(x)}</span>`).join("")).join("")}</div>
        <div class="kf-hit">${u.t > 0 ? "+" : "−"} ${kur(u.a)} · ${u.a === 0 ? "?" : kur(u.m)} = <b>${ang(u.t * u.a * u.m)}</b></div></div>`).join("");
      root.querySelectorAll("[data-n]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === n)));
      const isi = U.map((u) => u.t * u.a * u.m + 0), jml = isi.map((x, i) => (i ? (x < 0 ? " − " : " + ") : x < 0 ? "−" : "") + Math.abs(x)).join("");
      $(".sim-readout").innerHTML = `${nama(n)}: ${jml} = <b>${ang(d)}</b>. ` + (k === 0 ? T("Semua entrinya nol, jadi tidak ada minor yang perlu dihitung.", "Every entry is zero, so no minor has to be computed.") : T(`Minor yang dihitung: ${k}. `, `Minors computed: ${k}. `) + (k === kecil ? T("Tidak ada pilihan yang lebih hemat.", "No choice needs fewer.") : T(`Ada pilihan yang hanya memerlukan ${kecil}.`, `One of the choices needs only ${kecil}.`))) + (coba.size === 6 ? " " + T("<b>Keenam pilihan memberi hasil yang sama.</b>", "<b>All six choices give the same result.</b>") : "");
    }
    root.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => { n = +b.dataset.n; coba.add(n); gambar(); }));
    $("[data-baru]").addEventListener("click", () => { A = acak(); n = 0; coba = new Set([0]); gambar(); }); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="kofaktor"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
