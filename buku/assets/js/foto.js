/* Editor Foto Mini — Buku Ajar Aljabar Linear, Bab 2. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="foto"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const F = [[30, 50, 70, 200], [40, 190, 195, 205], [50, 60, 200, 210], [60, 195, 205, 215], [70, 200, 210, 220]];
  const angka = (x) => (Math.round(x * 10) / 10).toString().replace(".", DES).replace("-", "−");
  const jepit = (x) => Math.max(0, Math.min(255, Math.round(x)));
  const SUSUN = {
    asli: [T("Asli", "Original"), (A) => A], kolom: [T("Balik urutan kolom", "Reverse the columns"), (A) => A.map((r) => [...r].reverse())],
    baris: [T("Balik urutan baris", "Reverse the rows"), (A) => [...A].reverse()], transpose: ["Transpose", (A) => A[0].map((_, j) => A.map((r) => r[j]))],
  };
  function build(root) {
    let t = 0, k = 1, neg = false, sus = "asli", tampil = true;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Editor Foto Mini", "Mini Photo Editor")}</div>
      <div class="sim-sub">${T("Foto 5 × 4 piksel ini adalah matriks F. Setiap entri baru = k · entri lama + t.", "This 5 × 4 pixel photo is the matrix F. Every new entry = k · old entry + t.")}</div></div>
      <div class="ft-wadah"></div>
      <div class="sim-options">
        <label>${T("kontras", "contrast")} k = <input type="range" min="0" max="2.5" step="0.1" value="1" data-k aria-label="${T("kontras", "contrast")}"> <b data-kv>1</b></label>
        <label>${T("kecerahan", "brightness")} t = <input type="range" min="-150" max="150" step="10" value="0" data-t aria-label="${T("kecerahan", "brightness")}"> <b data-tv>0</b></label>
        <label><input type="checkbox" data-neg>${T("negatif (255 − entri)", "negative (255 − entry)")}</label>
        <label><input type="checkbox" data-angka checked>${T("tampilkan angka", "show the numbers")}</label>
      </div>
      <div class="sim-options" data-susun>${Object.entries(SUSUN).map(([a, [n]]) => `<button class="sim-btn" data-s="${a}">${n}</button>`).join("")}</div>
      <div class="sim-readout" aria-live="polite"></div>`;
    const w = root.querySelector(".ft-wadah"), q = (s) => root.querySelector(s);
    function gambar() {
      let A = SUSUN[sus][1](F).map((r) => r.map((x) => k * x + t)); if (neg) A = A.map((r) => r.map((x) => 255 - x));
      const n = A[0].length; w.style.gridTemplateColumns = `repeat(${n}, 1fr)`; w.style.maxWidth = `${n * 58}px`;
      w.innerHTML = A.flat().map((x) => { const c = jepit(x), l = x > 255 || x < 0; return `<div class="ft-sel${l ? " ft-lewat" : ""}" style="background:rgb(${c},${c},${c});color:${c < 130 ? "#fff" : "#1D2333"}">${tampil ? angka(x) : ""}</div>`; }).join("");
      const lewat = A.flat().filter((x) => x > 255 || x < 0).length;
      q("[data-kv]").textContent = angka(k); q("[data-tv]").textContent = angka(t);
      root.querySelectorAll("[data-s]").forEach((b) => b.classList.toggle("sim-primary", b.dataset.s === sus));
      q(".sim-readout").innerHTML = `${T("Ukuran sekarang", "Current size:")} ${A.length} × ${n}. ` + (lewat ? T(`<b>${lewat} entri</b> berada di luar 0 sampai 255 (bingkai merah). Layar memotongnya menjadi 0 atau 255, sehingga rincian di sana hilang.`, `<b>${lewat} ${lewat === 1 ? "entry is" : "entries are"}</b> outside 0 to 255 (red frame). The screen cuts ${lewat === 1 ? "it" : "them"} off to 0 or 255, so the detail there is lost.`) : T("Semua entri masih di antara 0 dan 255.", "All entries are still between 0 and 255."));
    }
    q("[data-k]").addEventListener("input", (e) => { k = Number(e.target.value); gambar(); });
    q("[data-t]").addEventListener("input", (e) => { t = Number(e.target.value); gambar(); });
    q("[data-neg]").addEventListener("change", (e) => { neg = e.target.checked; gambar(); });
    q("[data-angka]").addEventListener("change", (e) => { tampil = e.target.checked; gambar(); });
    root.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => { sus = b.dataset.s; gambar(); }));
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="foto"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
