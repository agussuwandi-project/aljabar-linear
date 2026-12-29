/* Komputer Pelupa: galat pembulatan dengan dan tanpa menukar baris. Buku Ajar Aljabar Linear, Bab 9.
   Tanpa pustaka luar. Pemakaian: <div class="sim" data-sim="pelupa"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const bulat = (x, d) => Number(x.toPrecision(d));
  /* koefisien·x + y = 1 dan x + y = 2; setiap hasil dibulatkan ke d angka penting */
  function hitung(e, d, tukar) {
    const f = (x) => bulat(x, d); let r1 = [e, 1, 1], r2 = [1, 1, 2]; if (tukar) [r1, r2] = [r2, r1];
    const m = f(r2[0] / r1[0]), a = f(r2[1] - f(m * r1[1])), b = f(r2[2] - f(m * r1[2])), y = f(b / a), x = f(f(r1[2] - f(r1[1] * y)) / r1[0]);
    return { m, a, b, y, x };
  }
  window.__pelupa = hitung;
  const tulis = (x) => { let s = Math.abs(x) >= 1e-9 && Math.abs(x) < 1e15 ? x.toFixed(Math.min(12, Math.max(0, 12 - Math.floor(Math.log10(Math.abs(x) || 1))))) : String(x); if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, ""); if (!EN) s = s.replace(".", ","); return s.replace("-", "−"); };
  function build(root) {
    root.innerHTML = `<div class="sim-head"><div class="sim-title">${T("Komputer Pelupa", "The Forgetful Computer")}</div>
      <div class="sim-sub">${T("Komputer ini membulatkan setiap hasil hitungannya. Soalnya: koefisien kecil kali x ditambah y sama dengan 1, dan x ditambah y sama dengan 2.", "This computer rounds every result. The system: a small coefficient times x plus y equals 1, and x plus y equals 2.")}</div></div>
      <div class="pl-atur"><label>${T("Angka penting yang diingat", "Significant digits kept")}: <b data-ld></b><input type="range" min="2" max="9" value="3" data-d></label><label>${T("Koefisien kecil", "Small coefficient")}: <b data-le></b><input type="range" min="1" max="8" value="4" data-e></label></div>
      <div class="pl-tabel"></div><div class="sim-readout" aria-live="polite"></div>`;
    const q = (s) => root.querySelector(s);
    function gambar() {
      const d = +q("[data-d]").value, e = 10 ** -q("[data-e]").value, A = hitung(e, d, false), B = hitung(e, d, true), xs = 1 / (1 - e), ys = (1 - 2 * e) / (1 - e); q("[data-ld]").textContent = d; q("[data-le]").textContent = tulis(e);
      const baik = (r) => Math.abs(r.x - xs) <= 1.01 * 10 ** (1 - d) && Math.abs(r.y - ys) <= 1.01 * 10 ** (1 - d);
      const baris = [[T("pengali", "multiplier"), "m"], [T("entri y baris 2", "y entry, row 2"), "a"], [T("ruas kanan baris 2", "right side, row 2"), "b"], ["y", "y"], ["x", "x"]];
      q(".pl-tabel").innerHTML = `<table class="pl"><thead><tr><th></th><th>${T("tanpa menukar", "no swap")}</th><th>${T("baris ditukar", "rows swapped")}</th></tr></thead><tbody>${baris.map(([n, k]) => `<tr${k === "x" ? ' class="pl-x"' : ""}><th scope="row">${n}</th><td class="${k === "x" ? (baik(A) ? "pl-ok" : "pl-no") : ""}">${tulis(A[k])}</td><td class="${k === "x" ? (baik(B) ? "pl-ok" : "pl-no") : ""}">${tulis(B[k])}</td></tr>`).join("")}</tbody></table>`;
      const sl = Math.abs(A.x - xs), p = Math.round(100 * sl / xs);
      q(".sim-readout").innerHTML = T(`Nilai x yang sebenarnya ${tulis(bulat(xs, 9))}. `, `The true value of x is ${tulis(bulat(xs, 9))}. `) + (baik(A) ? T("Kali ini kedua cara selamat.", "This time both ways survive.") : T(`Tanpa menukar, x meleset ${p < 1 ? "kurang dari 1" : "sekitar " + p}%. `, `Without the swap, x is off by ${p < 1 ? "less than 1" : "about " + p}%. `) + (baik(B) ? T("Setelah barisnya ditukar, hasilnya benar sejauh ketelitian komputer ini.", "After the swap, the result is as good as this computer can give.") : ""));
    }
    root.querySelectorAll("input").forEach((i) => i.addEventListener("input", gambar)); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="pelupa"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
