/* Kalkulator Jodoh Musik — kemiripan kosinus, Buku Ajar Aljabar Linear. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="jodoh"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const GENRE = ["Pop", "Dangdut", "K-pop", "Jazz", "Rock"];
  const KAMU = [5, 1, 4, 2, 5];
  const TEMAN = [
    { nama: "Rani", ket: T("pelit nilai", "stingy rater"), r: [3, 1, 2, 1, 3] },
    { nama: "Sinta", ket: T("suka hampir semua lagu", "likes almost every song"), r: [5, 3, 5, 3, 5] },
    { nama: "Dimas", ket: T("selera lain", "different taste"), r: [1, 5, 2, 4, 1] },
  ];
  const angka = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toString().replace(".", DES);
  const titik = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const norma = (a) => Math.hypot(...a);

  function build(root) {
    let kamu = KAMU.slice();
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Kalkulator Jodoh Musik", "Music Match Calculator")}</div>
      <div class="sim-sub">${T("Rating 1 sampai 5 untuk lima genre. Ubah ratingmu dan lihat siapa yang terpilih menurut <b>kosinus</b> dan menurut <b>jarak</b>.", "Ratings from 1 to 5 for five genres. Change your ratings and see who is chosen by <b>cosine</b> and by <b>distance</b>.")}</div></div>
      <div class="jd-kamu">${GENRE.map((g, i) => `<label class="jd-sl"><span>${g}</span><input type="range" min="1" max="5" step="1" data-r="${i}" aria-label="${T(`rating ${g}`, `${g} rating`)}"><b data-rv="${i}"></b></label>`).join("")}</div>
      <div class="jd-tabel-wrap"><table class="jd-tabel"><thead><tr><th>${T("Teman", "Friend")}</th><th>Rating (${GENRE.join(", ")})</th><th>u·v</th><th>‖v‖</th><th>cos θ</th><th>θ</th><th>${T("jarak", "distance")}</th></tr></thead><tbody></tbody></table></div>
      <div class="jd-putusan" aria-live="polite"></div>`;
    const tb = root.querySelector("tbody"), put = root.querySelector(".jd-putusan");
    function hitung() {
      kamu.forEach((x, i) => { root.querySelector(`[data-r="${i}"]`).value = x; root.querySelector(`[data-rv="${i}"]`).textContent = x; });
      const nk = norma(kamu);
      const hasil = TEMAN.map((t) => {
        const d = titik(kamu, t.r), c = d / (nk * norma(t.r));
        return { ...t, d, n: norma(t.r), c, th: (Math.acos(Math.min(1, c)) * 180) / Math.PI, j: norma(kamu.map((x, i) => x - t.r[i])) };
      });
      const bestC = hasil.reduce((a, b) => (b.c > a.c ? b : a)), bestJ = hasil.reduce((a, b) => (b.j < a.j ? b : a));
      tb.innerHTML = hasil.map((h) => `<tr><td><b>${h.nama}</b><div class="jd-ket">${h.ket}</div></td><td>(${h.r.join(", ")})</td>
        <td>${h.d}</td><td>${angka(h.n)}</td><td class="${h === bestC ? "jd-top" : ""}">${angka(h.c, 3)}</td><td>${angka(h.th, 1)}°</td>
        <td class="${h === bestJ ? "jd-top2" : ""}">${angka(h.j)}</td></tr>`).join("");
      put.innerHTML = `<div class="sim-stats"><span>${T("Rating kamu", "Your ratings")} u = (${kamu.join(", ")}), ‖u‖ = ${angka(nk)}</span></div>
        <p>${T("Menurut <b>kosinus</b> (sudut terkecil), jodoh musikmu:", "By <b>cosine</b> (smallest angle), your music match is")} <b>${bestC.nama}</b>. ${T("Menurut <b>jarak</b> (selisih nilai terkecil):", "By <b>distance</b> (smallest difference in ratings), it is")} <b>${bestJ.nama}</b>.
        ${bestC === bestJ ? T("Kali ini keduanya sepakat.", "This time both agree.") : T("Keduanya berbeda pendapat. Siapa yang lebih tepat? Baca lagi pembahasan teka-teki Jodoh Musik di atas alat ini.", "The two disagree. Which one is more accurate? Read the discussion of the Music Match puzzle above this tool again.")}</p>`;
    }
    GENRE.forEach((_, i) => root.querySelector(`[data-r="${i}"]`).addEventListener("input", (e) => { kamu[i] = Number(e.target.value); hitung(); }));
    hitung();
  }
  function init() { document.querySelectorAll('.sim[data-sim="jodoh"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
