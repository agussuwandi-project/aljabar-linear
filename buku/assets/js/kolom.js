/* Detektif Kolom: rank dan rumus antarkolom pada lembar kerja tim futsal. Buku Ajar Aljabar Linear, Bab 6.
   Tanpa pustaka luar (memakai pecahan.js). Pemakaian: <div class="sim" data-sim="kolom"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), F = window.Pecahan;
  const NAMA = T(["Gol", "Assist", "Poin", "Latihan", "Skor"], ["Goals", "Assists", "Points", "Training", "Score"]), ORANG = ["Dimas", "Andi", "Fajar", "Bima"];
  const ASLI = [[1, 2, 3, 1, 5], [2, 5, 7, 2, 11], [0, 1, 1, 1, 2], [3, 4, 7, 2, 12]];
  function rref(A) {   // bentuk eselon baris tereduksi dan letak pivotnya
    const M = A.map((r) => r.map((x) => F.buat(x))), P = []; let i = 0;
    for (let j = 0; j < (M[0] || []).length && i < M.length; j++) {
      const p = M.findIndex((r, k) => k >= i && !F.nol(r[j])); if (p < 0) continue;
      [M[i], M[p]] = [M[p], M[i]]; const d = M[i][j]; M[i] = M[i].map((x) => F.bagi(x, d));
      M.forEach((r, k) => { if (k !== i && !F.nol(r[j])) { const m = r[j]; M[k] = r.map((x, q) => F.kurang(x, F.kali(m, M[i][q]))); } }); P.push(j); i++;
    }
    return [M, P];
  }
  function build(root) {
    let nyala = [true, true, true, true, true], salah = false;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Detektif Kolom", "Column Detective")}</div>
      <div class="sim-sub">${T("Ketuk nama kolom untuk mematikan atau menyalakannya. Hijau berarti kolom basis, kuning berarti mubazir.", "Tap a column name to switch it off or on. Green means a basis column, yellow means redundant.")}</div></div>
      <div class="kl-bingkai" style="container-type:inline-size;overflow-x:auto"><table class="kl-tabel" style="display:table;width:100%;border-collapse:separate;border-spacing:clamp(2px,1cqw,4px);text-align:center;font-variant-numeric:tabular-nums"></table></div>
      <div class="sim-stats kl-info"></div><div class="sim-readout" aria-live="polite"></div>
      <div class="sim-options"><button class="sim-btn" data-salah></button><button class="sim-btn" data-ulang>${T("Nyalakan semua", "Switch all on")}</button></div>`;
    const $ = (s) => root.querySelector(s);
    function rumus(r, P, idx) {
      let t = ""; P.forEach((p, i) => { const c = r[i]; if (F.nol(c)) return; const m = F.teks(F.buat(Math.abs(c.a), c.b)); t += (t ? (c.a < 0 ? " − " : " + ") : c.a < 0 ? "−" : "") + (m === "1" ? "" : m + " × ") + NAMA[idx[p]]; }); return t || "0";
    }
    function gambar() {
      const D = ASLI.map((r) => [...r]); if (salah) D[3][2] = 8; const idx = nyala.map((x, j) => (x ? j : -1)).filter((j) => j >= 0), [M, P] = idx.length ? rref(D.map((r) => idx.map((j) => r[j]))) : [[], []];
      const basis = P.map((p) => idx[p]), warna = (j) => (!nyala[j] ? ["#EDEBE4", "#9A9DA8"] : basis.includes(j) ? ["#CFEBE2", "#0B5C49"] : ["#F6E3BD", "#7A4E0E"]);
      $(".kl-tabel").innerHTML = `<thead><tr><th></th>${NAMA.map((n, j) => `<th style="padding:0"><button type="button" data-k="${j}" aria-pressed="${nyala[j]}" style="width:100%;min-height:44px;border:0;border-radius:8px;padding:.35rem .1rem;font:inherit;font-weight:700;font-size:clamp(9.5px,4.5cqw,.86rem);cursor:pointer;background:${warna(j)[0]};color:${warna(j)[1]};${nyala[j] ? "" : "text-decoration:line-through"}">${n}</button></th>`).join("")}</tr></thead>
        <tbody>${D.map((r, i) => `<tr><th style="text-align:right;font-weight:500;font-size:clamp(9.5px,4.5cqw,.86rem);padding:0 .2rem 0 0">${ORANG[i]}</th>${r.map((x, j) => `<td style="border-radius:8px;padding:.4rem .1rem;background:${nyala[j] ? warna(j)[0] : "transparent"};color:${nyala[j] ? "#1D2333" : "#B9BBC4"}${salah && i === 3 && j === 2 ? ";outline:2.5px solid #C2413A;font-weight:700" : ""}">${x}</td>`).join("")}</tr>`).join("")}</tbody>`;
      root.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { const j = +b.dataset.k; nyala[j] = !nyala[j]; gambar(); root.querySelector(`[data-k="${j}"]`).focus(); }));
      $(".kl-info").innerHTML = `<span>${T("kolom menyala", "columns on")}: <b>${idx.length}</b></span><span>rank: <b>${P.length}</b></span><span>${T("nulitas", "nullity")}: <b>${idx.length - P.length}</b></span>`;
      const R = idx.map((j, q) => [j, q]).filter(([j]) => !basis.includes(j)).map(([j, q]) => `<b>${NAMA[j]} = ${rumus(M.map((r) => r[q]), P, idx)}</b>`);
      $(".sim-readout").innerHTML = !idx.length ? T("Semua kolom mati, jadi rank-nya 0.", "All columns are off, so the rank is 0.") : R.length ? `${T("Rumus antarkolom", "Formulas between columns")}: ${R.join("; ")}.` : T("Kolom yang menyala bebas linear. Tidak ada yang mubazir.", "The columns that are on are linearly independent. None is redundant.");
      $("[data-salah]").textContent = salah ? T("Perbaiki salah ketik", "Fix the typo") : T("Buat satu salah ketik", "Make one typo");
    }
    $("[data-salah]").addEventListener("click", () => { salah = !salah; gambar(); }); $("[data-ulang]").addEventListener("click", () => { nyala = nyala.map(() => true); gambar(); });
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="kolom"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
