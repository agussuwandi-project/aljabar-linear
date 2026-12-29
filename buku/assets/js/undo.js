/* Tombol Undo: filter warna 3 × 3 pada gambar dan pembatalnya. Buku Ajar Aljabar Linear, Bab 10.
   Tanpa pustaka luar. Pemakaian: <div class="sim" data-sim="undo"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), W = 200, H = 150;
  const FILTER = { senja: [T("Senja", "Sunset"), [[1, 0.35, 0.1], [0.1, 0.75, 0.05], [0, 0.1, 0.5]]], dingin: [T("Dingin", "Cold"), [[0.6, 0.1, 0.1], [0.05, 0.9, 0.15], [0.1, 0.2, 1]]], tukar: [T("Tukar merah dan biru", "Swap red and blue"), [[0, 0, 1], [0, 1, 0], [1, 0, 0]]], kelabu: [T("Hitam-putih", "Black and white"), [[0.3, 0.6, 0.1], [0.3, 0.6, 0.1], [0.3, 0.6, 0.1]]] };
  function invers(A) { // Gauss–Jordan dengan pivot parsial; null kalau singular
    const n = 3, M = A.map((r, i) => [...r, ...[0, 1, 2].map((j) => (i === j ? 1 : 0))]);
    for (let k = 0; k < n; k++) { let p = k; for (let i = k; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i; if (Math.abs(M[p][k]) < 1e-12) return null; [M[k], M[p]] = [M[p], M[k]]; const d = M[k][k]; M[k] = M[k].map((x) => x / d); for (let i = 0; i < n; i++) if (i !== k) { const m = M[i][k]; M[i] = M[i].map((x, j) => x - m * M[k][j]); } }
    return M.map((r) => r.slice(n));
  }
  function pantai() { // warna 0 sampai 255
    const G = new Float64Array(W * H * 3), isi = (i, c) => { for (let k = 0; k < 3; k++) G[i + k] = Math.round(255 * c[k]); };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const u = y / H, a = Math.min(1, u / 0.55), b = Math.min(1, Math.max(0, (u - 0.52) / 0.2)); let c = [0.36 + 0.28 * a, 0.62 + 0.2 * a, 0.92 + 0.03 * a];
      if (u >= 0.52) c = Math.sin(x / 5 + y * 1.7) > 0.93 ? [0.8, 0.9, 0.95] : [0.1 + 0.1 * b, 0.42 + 0.22 * b, 0.66 + 0.12 * b];
      if (u >= 0.72 + 0.02 * Math.sin(x / 17)) c = [0.93, 0.84, 0.62];
      if ((x - 158) ** 2 + (y - 30) ** 2 < 225) c = [0.99, 0.93, 0.52];
      for (const [p, q, r] of [[40, 30, 11], [54, 26, 13], [68, 31, 10]]) if (((x - p) / 1.5) ** 2 + (y - q) ** 2 < r * r * 0.55) c = [0.97, 0.98, 0.99];
      if ((x - 52) ** 2 + (y - 104) ** 2 < 900 && y < 100) c = Math.floor(x / 10) % 2 ? [0.86, 0.2, 0.24] : [0.98, 0.96, 0.92];
      if (Math.abs(x - 52) < 1.6 && y >= 100 && y < 134) c = [0.45, 0.32, 0.22];
      if (Math.abs(x - 118) < 9 && y >= 92 && y < 116) c = [0.12, 0.62, 0.42]; if (Math.abs(x - 118) < 8 && y >= 116 && y < 126) c = [0.16, 0.22, 0.48];
      if ((Math.abs(x - 113) < 2.6 || Math.abs(x - 123) < 2.6) && y >= 126 && y < 139) c = [0.72, 0.5, 0.36];
      if ((x - 118) ** 2 + (y - 84) ** 2 < 56) c = [0.78, 0.56, 0.42]; if ((x - 118) ** 2 + (y - 81) ** 2 < 67 && y < 81) c = [0.16, 0.12, 0.1];
      isi((y * W + x) * 3, c);
    }
    return G;
  }
  const kali = (A, G) => { const O = new Float64Array(G.length); for (let i = 0; i < G.length; i += 3) for (let r = 0; r < 3; r++) O[i + r] = A[r][0] * G[i] + A[r][1] * G[i + 1] + A[r][2] * G[i + 2]; return O; };
  const bulatkan = (G) => G.map((x) => Math.max(0, Math.min(255, Math.round(x)))), selisih = (A, B) => { let m = 0, n = 0; for (let i = 0; i < A.length; i++) { const d = Math.abs(A[i] - B[i]); if (d > m) m = d; } for (let i = 0; i < A.length; i += 3) if (Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])) > 5) n++; return [m, n / (A.length / 3)]; };
  window.__undo = { FILTER, invers, pantai, kali, bulatkan, selisih };
  const tulis = (x) => (Math.round(x * 100) / 100).toString().replace(".", EN ? "." : ",").replace("-", "−");
  function build(root) {
    let f = "senja", simpan = "penuh", G = pantai(), kembali = false;
    root.innerHTML = `<div class="sim-head"><div class="sim-title">${T("Tombol Undo", "The Undo Button")}</div><div class="sim-sub">${T("Pilih filter dan cara menyimpan hasilnya, lalu tekan Undo.", "Choose a filter and how its result is stored, then press Undo.")}</div></div>
      <div class="sim-options" data-f>${Object.entries(FILTER).map(([k, [n]]) => `<button class="sim-btn" data-k="${k}">${n}</button>`).join("")}</div>
      <div class="sim-options"><label>${T("Disimpan sebagai", "Stored as")} <select data-s><option value="penuh">${T("angka lengkap (float)", "full numbers (float)")}</option><option value="bulat">${T("bulat 0 sampai 255", "whole numbers 0 to 255")}</option></select></label><button class="sim-btn sim-primary" data-undo>Undo</button></div>
      <div class="un-gambar"><figure><canvas width="${W}" height="${H}"></canvas><figcaption>${T("asli", "original")}</figcaption></figure><figure><canvas width="${W}" height="${H}"></canvas><figcaption></figcaption></figure></div>
      <div class="un-m"></div><div class="sim-readout" aria-live="polite"></div>`;
    const q = (s) => root.querySelector(s), C = root.querySelectorAll("canvas"), cap = root.querySelectorAll("figcaption")[1];
    const lukis = (c, A) => { const t = c.getContext("2d"), I = t.createImageData(W, H); for (let i = 0, j = 0; i < A.length; i += 3, j += 4) { I.data[j] = A[i]; I.data[j + 1] = A[i + 1]; I.data[j + 2] = A[i + 2]; I.data[j + 3] = 255; } t.putImageData(I, 0, 0); };
    const mat = (A) => `<span class="mi-m" style="grid-template-columns:repeat(3,auto)">${A.flat().map((x) => `<span>${tulis(x)}</span>`).join("")}</span>`;
    function gambar() {
      const [nama, A] = FILTER[f], B = invers(A); let S = kali(A, G), potong = S.reduce((n, x) => n + (x > 255.5 || x < -0.5 ? 1 : 0), 0); if (simpan === "bulat") S = bulatkan(S);
      const K = B && kembali ? kali(B, S) : S; lukis(C[0], G); lukis(C[1], K); cap.textContent = B && kembali ? T("setelah Undo", "after Undo") : `${T("filter", "filter")}: ${nama}`;
      root.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === f))); q("[data-undo]").disabled = !B || kembali;
      q(".un-m").innerHTML = `<span>${T("matriks filter", "filter matrix")} ${mat(A)}</span>` + (B ? `<span>${T("pembatalnya", "its inverse")} ${mat(B)}</span>` : "");
      const [m, n] = selisih(G, K);
      q(".sim-readout").innerHTML = !B ? T("Matriks ini hanya punya satu pivot, jadi <b>tidak punya invers</b>. Tombol Undo mati, karena warna-warna yang kecerahannya sama sudah menjadi satu angka.", "This matrix has only one pivot, so it has <b>no inverse</b>. The Undo button is off, because colors of equal brightness have become one number.")
        : !kembali ? T("Filter sudah dipakai. Bisakah gambar aslinya dikembalikan?", "The filter has been applied. Can you get the original back?")
        : m < 1e-6 ? T("<b>Kembali persis.</b> Selisih terbesarnya lebih kecil dari sepersejuta, dan itu hanya galat pembulatan.", "<b>Exactly restored.</b> The largest difference is less than one millionth, and that is only roundoff error.")
        : T(`Selisih terbesarnya <b>${tulis(m)}</b> dari 255, dan ${tulis(100 * n)}% piksel meleset lebih dari 5. ${potong ? "Sebagian angka hasil filter melewati 255 dan terpotong, jadi keterangannya hilang sebelum Undo ditekan." : "Penyebabnya hanya pembulatan."}`, `The largest difference is <b>${tulis(m)}</b> out of 255, and ${tulis(100 * n)}% of the pixels are off by more than 5. ${potong ? "Some filtered numbers went above 255 and were cut off, so their information was lost before you pressed Undo." : "The only cause is rounding."}`);
    }
    root.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { f = b.dataset.k; kembali = false; gambar(); })); q("[data-s]").addEventListener("change", (e) => { simpan = e.target.value; kembali = false; gambar(); }); q("[data-undo]").addEventListener("click", () => { kembali = true; gambar(); }); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="undo"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
