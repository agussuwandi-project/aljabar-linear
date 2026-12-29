/* Meja Foto: rotasi, perbesaran, dan geser miring foto dengan pemetaan maju atau balik. Buku Ajar Aljabar Linear, Bab 12.
   Memakai gambar pantai dari undo.js. Pemakaian: <div class="sim" data-sim="mejafoto"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), W = 200, H = 150, CX = (W - 1) / 2, CY = (H - 1) / 2;
  // urutan: geser miring, perbesar, lalu putar. Sudut positif berarti berlawanan arah jarum jam di layar, jadi tandanya dibalik karena baris bertambah ke bawah.
  const matriks = (sudut, besar, miring) => { const t = (-sudut * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t); return [besar * c, besar * (c * miring - s), besar * s, besar * (s * miring + c)]; }, det = (A) => A[0] * A[3] - A[1] * A[2], bulat = (x) => Math.floor(x + 0.5);
  function petakan(G, A, maju) {
    const O = new Float64Array(G.length).fill(17), isi = new Uint8Array(W * H), d = det(A), B = [A[3] / d, -A[1] / d, -A[2] / d, A[0] / d]; let kosong = 0, dalam = 0;
    if (maju) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = bulat(A[0] * (x - CX) + A[1] * (y - CY) + CX), v = bulat(A[2] * (x - CX) + A[3] * (y - CY) + CY); if (u >= 0 && u < W && v >= 0 && v < H) { const i = (v * W + u) * 3, j = (y * W + x) * 3; O[i] = G[j]; O[i + 1] = G[j + 1]; O[i + 2] = G[j + 2]; isi[v * W + u] = 1; } }
    for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) { const x = bulat(B[0] * (u - CX) + B[1] * (v - CY) + CX), y = bulat(B[2] * (u - CX) + B[3] * (v - CY) + CY); if (x >= 0 && x < W && y >= 0 && y < H) { dalam++; if (!maju) { const i = (v * W + u) * 3, j = (y * W + x) * 3; O[i] = G[j]; O[i + 1] = G[j + 1]; O[i + 2] = G[j + 2]; } else if (!isi[v * W + u]) kosong++; } }
    return { O, kosong, dalam };
  }
  window.__mejafoto = { matriks, det, petakan };
  const tulis = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d + 0).toString().replace(".", EN ? "." : ",").replace("-", "−");
  function build(root) {
    const G = window.__undo.pantai(); let N = { sudut: 10, besar: 1, miring: 0 }, maju = true;
    const geser = (k, n, a, b, s) => `<label>${n} <b data-l="${k}"></b><input type="range" min="${a}" max="${b}" step="${s}" data-g="${k}"></label>`;
    root.innerHTML = `<div class="sim-head"><div class="sim-title">${T("Meja Foto", "The Photo Desk")}</div><div class="sim-sub">${T("Pusat transformasinya titik tengah foto. Tempat yang tidak terisi berwarna hitam.", "The transformation is centered on the middle of the photo. Places that are not filled are black.")}</div></div>
      <div class="sim-options"><button class="sim-btn" data-m="maju">${T("Pemetaan maju", "Forward mapping")}</button><button class="sim-btn" data-m="balik">${T("Pemetaan balik", "Inverse mapping")}</button></div>
      <div class="un-gambar"><figure><canvas width="${W}" height="${H}"></canvas><figcaption>${T("asli", "original")}</figcaption></figure><figure><canvas width="${W}" height="${H}"></canvas><figcaption>${T("hasil", "result")}</figcaption></figure></div>
      <div class="pl-atur">${geser("sudut", T("putar", "rotate"), -90, 90, 5)}${geser("besar", T("perbesar", "enlarge"), 0.5, 2, 0.1)}${geser("miring", T("geser miring", "shear"), -1, 1, 0.1)}</div>
      <div class="sim-options"><button class="sim-btn" data-awal>${T("Kembali ke awal", "Reset")}</button></div><div class="un-m"></div><div class="sim-readout" aria-live="polite"></div>`;
    const q = (s) => root.querySelector(s), C = root.querySelectorAll("canvas"), lukis = (c, A) => { const t = c.getContext("2d"), I = t.createImageData(W, H); for (let i = 0, j = 0; i < A.length; i += 3, j += 4) { I.data[j] = A[i]; I.data[j + 1] = A[i + 1]; I.data[j + 2] = A[i + 2]; I.data[j + 3] = 255; } t.putImageData(I, 0, 0); };
    function gambar() {
      const A = matriks(N.sudut, N.besar, N.miring), { O, kosong, dalam } = petakan(G, A, maju), d = det(A), p = (100 * kosong) / Math.max(1, dalam); lukis(C[1], O);
      for (const k in N) { q(`[data-g="${k}"]`).value = N[k]; q(`[data-l="${k}"]`).textContent = tulis(N[k]) + (k === "sudut" ? "°" : k === "besar" ? T(" kali", "×") : ""); }
      root.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.m === "maju") === maju)));
      q(".un-m").innerHTML = `<span>${T("matriks", "matrix")} <span class="mi-m" style="grid-template-columns:repeat(2,auto)">${A.map((x) => `<span>${tulis(x)}</span>`).join("")}</span></span><span>${T("determinan", "determinant")} <b>${tulis(d)}</b></span>`;
      q(".sim-readout").innerHTML = (maju ? (kosong ? T(`Di dalam gambar ada <b>${tulis(p, 1)}%</b> tempat yang kosong. `, `Inside the picture, <b>${tulis(p, 1)}%</b> of the places are empty. `) : T("Tidak ada tempat yang kosong di dalam gambar. ", "No place inside the picture is empty. ")) : T("<b>Tidak ada lubang.</b> Setiap tempat mengambil warnanya sendiri dari foto asal. ", "<b>No holes.</b> Every place fetches its own color from the original photo. ")) + (Math.abs(d - 1) < 1e-9 ? T("Luas gambarnya tetap.", "The area of the picture stays the same.") : T(`Luas gambarnya ${tulis(d)} kali semula.`, `The area of the picture is ${tulis(d)} times the original.`));
    }
    root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { maju = b.dataset.m === "maju"; gambar(); })); root.querySelectorAll("[data-g]").forEach((e) => e.addEventListener("input", () => { N[e.dataset.g] = +e.value; gambar(); })); q("[data-awal]").addEventListener("click", () => { N = { sudut: 0, besar: 1, miring: 0 }; gambar(); }); lukis(C[0], G); gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="mejafoto"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
