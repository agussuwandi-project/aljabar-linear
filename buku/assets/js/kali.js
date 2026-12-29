/* Perkalian Matriks Langkah demi Langkah — Buku Ajar Aljabar Linear, Bab 2. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="kali" data-a="1,2;3,4" data-b="5,6;7,8"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const ang = (x) => (Math.round(x * 100) / 100).toString().replace(".", DES).replace("-", "−");
  const kur = (x) => (x < 0 ? `(${ang(x)})` : ang(x));
  const baca = (s) => s.split(";").map((r) => r.split(",").map(Number));
  function build(root) {
    let A = baca(root.dataset.a || "1,2;3,4"), B = baca(root.dataset.b || "5,6;7,8"), i = 0, j = 0, balik = false;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Perkalian Matriks Langkah demi Langkah", "Matrix Multiplication Step by Step")}</div>
      <div class="sim-sub">${T("Klik satu entri hasil. Baris dan kolom asalnya akan menyala. Angka di kedua matriks boleh diganti.", "Click one entry of the result. The row and column it comes from light up. You may change the numbers in both matrices.")}</div></div>
      <div class="km-wadah"></div>
      <div class="sim-options"><button class="sim-btn" data-tukar>${T("Tukar urutan", "Swap order")}</button><button class="sim-btn" data-lanjut>${T("Entri berikutnya", "Next entry")}</button></div>
      <div class="sim-readout" aria-live="polite"></div>`;
    const w = root.querySelector(".km-wadah"), out = root.querySelector(".sim-readout");
    const tab = (M, nama, kel, sor) => `<div class="km-m"><div class="km-nama">${nama}</div><div class="km-kisi" style="grid-template-columns:repeat(${M[0].length},auto)">${M.map((r, a) => r.map((x, b) => sor(a, b, x)).join("")).join("")}</div></div>`;
    function gambar() {
      const [P, Q, p, q] = balik ? [B, A, "B", "A"] : [A, B, "A", "B"];
      const H = P.map((r) => Q[0].map((_, c) => r.reduce((s, x, k) => s + x * Q[k][c], 0)));
      const masuk = (nama, nyala) => (a, b, x) => `<input type="number" step="1" value="${x}" data-m="${nama}" data-i="${a}" data-j="${b}" class="km-sel${nyala(a, b) ? " km-nyala" : ""}" aria-label="${T(`${nama} baris ${a + 1} kolom ${b + 1}`, `${nama} row ${a + 1} column ${b + 1}`)}">`;
      w.innerHTML = tab(P, p, "p", masuk(p, (a) => a === i)) + '<span class="km-op">·</span>' + tab(Q, q, "q", masuk(q, (a, b) => b === j)) + '<span class="km-op">=</span>' +
        tab(H, p + q, "h", (a, b, x) => `<button class="km-sel km-hasil${a === i && b === j ? " km-pilih" : ""}" data-hi="${a}" data-hj="${b}" aria-label="${T(`entri hasil baris ${a + 1} kolom ${b + 1}`, `result entry row ${a + 1} column ${b + 1}`)}">${ang(x)}</button>`);
      out.innerHTML = `${T(`Entri baris ${i + 1}, kolom ${j + 1} dari ${p}${q}`, `Entry in row ${i + 1}, column ${j + 1} of ${p}${q}`)}: ${P[i].map((x, k) => `${kur(x)} · ${kur(Q[k][j])}`).join(" + ")} = ${P[i].map((x, k) => kur(x * Q[k][j])).join(" + ")} = <b>${ang(H[i][j])}</b>`;
      w.querySelectorAll("[data-hi]").forEach((b) => b.addEventListener("click", () => { i = +b.dataset.hi; j = +b.dataset.hj; gambar(); }));
      w.querySelectorAll("input").forEach((b) => b.addEventListener("change", () => { (b.dataset.m === "A" ? A : B)[+b.dataset.i][+b.dataset.j] = Number(b.value) || 0; gambar(); }));
    }
    root.querySelector("[data-tukar]").addEventListener("click", () => { balik = !balik; gambar(); });
    root.querySelector("[data-lanjut]").addEventListener("click", () => { j += 1; if (j > 1) { j = 0; i = (i + 1) % 2; } gambar(); });
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="kali"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
