/* Mesin Invers: [A | I] menjadi [I | A⁻¹] langkah demi langkah. Buku Ajar Aljabar Linear, Bab 10.
   Tanpa pustaka luar (memakai pecahan.js). Pemakaian: <div class="sim" data-sim="mesininvers"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), F = window.Pecahan;
  const SOAL = [
    [T("Dua kali dua", "Two by two"), [[2, 6], [1, 4]]], [T("Filter senja", "Sunset filter"), [[2, 1, 0], [1, 1, 0], [0, 1, 1]]], [T("Perlu ditukar", "Needs a swap"), [[0, 1, 2], [1, 1, 1], [1, 2, 4]]],
    [T("Tiga belanjaan", "Three purchases"), [[1, 1, 1], [2, 3, 1], [1, 3, 4]]], [T("Tanpa invers", "No inverse"), [[1, 2, 3], [2, 5, 7], [3, 7, 10]]],
  ];
  const satu = (x) => F.angka(x) === 1;
  function saran(M) {
    const n = M.length;
    for (let k = 0; k < n; k++) {
      let p = k; while (p < n && F.nol(M[p][k])) p++;
      if (p === n) return null;
      if (p !== k) return { jenis: "tukar", i: k, j: p };
      if (!satu(M[k][k])) { for (let i = k + 1; i < n; i++) if (satu(M[i][k])) return { jenis: "tukar", i: k, j: i }; return { jenis: "kali", i: k, m: F.bagi(F.buat(1), M[k][k]) }; }
      for (let i = 0; i < n; i++) if (i !== k && !F.nol(M[i][k])) return { jenis: "kurang", i, j: k, m: M[i][k] };
    }
    return null;
  }
  const terapkan = (M, o) => { M = M.map((r) => r.slice()); if (o.jenis === "tukar") [M[o.i], M[o.j]] = [M[o.j], M[o.i]]; else if (o.jenis === "kali") M[o.i] = M[o.i].map((x) => F.kali(x, o.m)); else M[o.i] = M[o.i].map((x, k) => F.kurang(x, F.kali(o.m, M[o.j][k]))); return M; };
  const awal = (A) => A.map((r, i) => [...r.map((x) => F.buat(x)), ...A.map((_, j) => F.buat(i === j ? 1 : 0))]);
  const habis = (M) => M.findIndex((r) => r.slice(0, M.length).every(F.nol));
  window.__mesinInvers = { SOAL, awal, saran, terapkan, habis };
  const mat = (A) => `<span class="mi-m" style="grid-template-columns:repeat(${A[0].length},auto)">${A.flat().map((x) => `<span>${F.teks(x)}</span>`).join("")}</span>`;
  function build(root) {
    let no = 1, M, R, baru;
    root.innerHTML = `<div class="sim-head"><div class="sim-title">${T("Mesin Invers", "Inverse Machine")}</div><div class="sim-sub">${T("Bagian kiri harus menjadi I. Kotak biru adalah pivot yang sudah jadi.", "The left part has to become I. Blue squares are finished pivots.")}</div></div>
      <div class="sim-options" data-soal>${SOAL.map(([n], i) => `<button class="sim-btn" data-n="${i}">${n}</button>`).join("")}</div>
      <div class="ob-tata"><div class="ob-matriks"></div></div>
      <div class="sim-options"><button class="sim-btn sim-primary" data-lanjut>${T("Langkah berikutnya", "Next step")}</button><button class="sim-btn" data-mundur>${T("Batalkan satu langkah", "Undo one step")}</button></div>
      <div class="sim-readout" aria-live="polite"></div><ol class="ob-riwayat"></ol>`;
    const q = (s) => root.querySelector(s);
    const sebut = (o) => { const i = o.i + 1, j = o.j + 1; if (o.jenis === "tukar") return T(`Baris ${i} ditukar dengan baris ${j}`, `Row ${i} is swapped with row ${j}`); if (o.jenis === "kali") return T(`Baris ${i} dikalikan ${F.teks(o.m)}`, `Row ${i} is multiplied by ${F.teks(o.m)}`); const m = F.teks(F.buat(Math.abs(o.m.a), o.m.b)); return o.m.a < 0 ? T(`Baris ${i} ditambah ${m} kali baris ${j}`, `${m} times row ${j} is added to row ${i}`) : T(`Baris ${i} dikurangi ${m} kali baris ${j}`, `${m} times row ${j} is subtracted from row ${i}`); };
    function gambar() {
      const n = M.length, o = saran(M), nol = habis(M), jadi = (k) => satu(M[k][k]) && M.every((r, i) => i === k || F.nol(r[k]));
      q(".ob-matriks").innerHTML = `<table class="ob-tabel mi-tabel${n > 2 ? " mi-tiga" : ""}"><tbody>${M.map((r, i) => `<tr class="${i === baru ? "ob-baru" : ""}">${r.map((x, k) => `<td class="${k === n ? "ob-kanan" : ""}"><span class="${k === i && jadi(k) ? "ob-pivot" : ""}">${F.teks(x)}</span></td>`).join("")}</tr>`).join("")}</tbody></table>`;
      root.querySelectorAll("[data-n]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === no))); q("[data-lanjut]").disabled = !o || nol >= 0; q("[data-mundur]").disabled = !R.length;
      const A = SOAL[no][1].map((r) => r.map((x) => F.buat(x))), kiri = R.length ? R[R.length - 1].teks + ". " : "";
      if (nol >= 0) q(".sim-readout").innerHTML = kiri + T(`Bagian kiri baris ${nol + 1} habis, jadi matriks ini <b>tidak punya invers</b>.`, `The left part of row ${nol + 1} is all zero, so this matrix has <b>no inverse</b>.`);
      else if (!o) { const B = M.map((r) => r.slice(n)); q(".sim-readout").innerHTML = kiri + T("Bagian kiri sudah menjadi I. <b>Bagian kanan adalah inversnya.</b> Cek: ", "The left part is I. <b>The right part is the inverse.</b> Check: ") + `<span class="mi-cek">${mat(A)}${mat(B)}<span>=</span>${mat(A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => F.tambah(s, F.kali(x, B[k][j])), F.buat(0)))))}</span>`; }
      else q(".sim-readout").textContent = kiri + T("Bagian kiri belum I.", "The left part is not I yet.");
      q(".ob-riwayat").innerHTML = R.map((r) => `<li>${r.teks}</li>`).join("");
    }
    const mulai = (i) => { no = i; M = awal(SOAL[i][1]); R = []; baru = -1; gambar(); };
    q("[data-lanjut]").addEventListener("click", () => { const o = saran(M); if (!o) return; R.push({ M, teks: sebut(o) }); M = terapkan(M, o); baru = o.i; gambar(); });
    q("[data-mundur]").addEventListener("click", () => { const r = R.pop(); if (r) { M = r.M; baru = -1; gambar(); } });
    root.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => mulai(+b.dataset.n))); mulai(1);
  }
  function init() { document.querySelectorAll('.sim[data-sim="mesininvers"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
