/* Mesin Sandi Hill 2 x 2, langkah demi langkah. Buku Ajar Aljabar Linear, Bab 4. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="sandi"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const SIAP = [[T("Kunci Rani", "Rani's key"), [2, 1, 1, 1]], [T("Kunci lain", "Another key"), [2, 3, 1, 4]], [T("Kunci gagal", "Failing key"), [2, 1, 4, 3]]];
  const mod = (a) => ((a % 26) + 26) % 26, min = (x) => String(x).replace("-", "−"), H = (a) => String.fromCharCode(65 + a), MAKS = 20;
  const balik = (d) => { for (let m = 1; m < 26; m++) if (mod(m * d) === 1) return m; return 0; };
  const tm = (M) => `<table class="mini-mat"><tr><td>${min(M[0])}</td><td>${min(M[1])}</td></tr><tr><td>${min(M[2])}</td><td>${min(M[3])}</td></tr></table>`;
  const bersih = (s) => s.toUpperCase().normalize("NFD").replace(/[^A-Z]/g, "").slice(0, MAKS);
  function build(root) {
    let K = SIAP[0][1].slice(), teks = "KADO", buka = false; const uid = "sd" + Math.random().toString(36).slice(2, 7);
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Mesin Sandi Hill", "Hill Cipher Machine")}</div>
      <div class="sim-sub">${T("Setiap pasang huruf menjadi angka, dikalikan dengan matriks, lalu diambil sisa pembagiannya oleh 26.", "Each pair of letters becomes numbers, is multiplied by the matrix, and is then reduced to its remainder on division by 26.")}</div></div>
      <div class="sim-options">${SIAP.map(([n], i) => `<button class="sim-btn" data-p="${i}">${n}</button>`).join("")}</div>
      <div class="sd-kunci"><b>${T("Kunci", "Key")} K</b><div class="sd-grid">${K.map((_, i) => `<input type="number" step="1" min="0" max="25" data-k="${i}" aria-label="${T("kunci, baris", "key, row")} ${1 + (i >> 1)}, ${T("kolom", "column")} ${1 + (i % 2)}">`).join("")}</div><div class="sd-info" aria-live="polite"></div></div>
      <div class="sim-options sd-teks"><label for="${uid}">${T("Teks", "Text")}</label><input id="${uid}" type="text" maxlength="${MAKS}" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="sim-btn" data-a="mode"></button><button class="sim-btn sim-primary" data-a="balik">${T("Balik", "Reverse")}</button></div>
      <div class="sd-hasil" aria-live="polite"></div>`;
    const $ = (s) => root.querySelector(s), inp = $(`#${uid}`);
    function hitung(gantiTeks) {
      const det = K[0] * K[3] - K[1] * K[2], d = mod(det), m = balik(d), P = m ? [m * K[3], -m * K[1], -m * K[2], m * K[0]].map(mod) : null;
      root.querySelectorAll("[data-k]").forEach((x) => { if (document.activeElement !== x) x.value = K[+x.dataset.k]; });
      if (gantiTeks) inp.value = teks;
      if (!P) buka = false;
      $('[data-a="mode"]').textContent = buka ? T("Mode: membuka", "Mode: decrypting") : T("Mode: menyandikan", "Mode: encrypting"); $('[data-a="mode"]').disabled = !P; $('[data-a="balik"]').disabled = !P || !teks;
      const det26 = det === d ? min(det) : `${min(det)}, ${T("sisa pembagiannya", "remainder")} ${d}`;
      $(".sd-info").innerHTML = `det K = <b>${det26}</b>. ` + (P ? `${T("Ganjil dan bukan kelipatan 13, jadi pesannya bisa dibuka. Kunci pembuka", "Odd and not a multiple of 13, so the message can be opened. Opening key")} P = ${tm(P)}` : `<b class="sim-g">${T("Kunci ini gagal", "This key fails")}</b>, ${T("karena determinannya", "because the determinant is")} ${d === 0 ? T("0 atau kelipatan 26", "0 or a multiple of 26") : d % 2 === 0 ? T("genap", "even") : T("kelipatan 13", "a multiple of 13")}.`);
      const M = buka ? P : K, t = teks.length % 2 ? teks + "X" : teks; let b = "", out = "";
      for (let i = 0; i < t.length; i += 2) {
        const x = [t.charCodeAt(i) - 65, t.charCodeAt(i + 1) - 65], y = [M[0] * x[0] + M[1] * x[1], M[2] * x[0] + M[3] * x[1]], r = y.map(mod); out += H(r[0]) + H(r[1]);
        b += `<tr><td>${t[i]}, ${t[i + 1]}<small class="sd-hp">(${x.join(", ")})</small></td><td class="sd-lebar">(${x.join(", ")})</td><td>(${y.map(min).join(", ")})</td><td>(${r.join(", ")})</td><td><b>${H(r[0])}, ${H(r[1])}</b></td></tr>`;
      }
      root.dataset.hasil = out;
      $(".sd-hasil").innerHTML = t ? `<div class="sd-gulir"><table class="sd-tabel"><thead><tr><th>${T("Pasangan", "Pair")}</th><th class="sd-lebar">${T("Angka", "Numbers")}</th><th>${T("Dikalikan", "Times")} ${buka ? "P" : "K"}</th><th>${T("Sisa oleh 26", "Mod 26")}</th><th>${T("Huruf", "Letters")}</th></tr></thead><tbody>${b}</tbody></table></div>
        <p class="sd-akhir">${buka ? T("Pesan yang terbuka", "Decrypted message") : T("Hasil sandi", "Encrypted message")}: <b>${out}</b>${t !== teks ? T(" (huruf X ditambahkan karena banyaknya huruf ganjil)", " (the letter X was added because the number of letters is odd)") : ""}</p>` : `<p class="sd-akhir">${T("Ketik pesannya, paling banyak 20 huruf. Spasi dan tanda baca diabaikan.", "Type a message of at most 20 letters. Spaces and punctuation are ignored.")}</p>`;
    }
    root.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { K = SIAP[+b.dataset.p][1].slice(); buka = false; hitung(false); }));
    root.querySelectorAll("[data-k]").forEach((x) => { x.addEventListener("input", () => { K[+x.dataset.k] = mod(Math.round(Number(x.value)) || 0); hitung(false); }); x.addEventListener("blur", () => { x.value = K[+x.dataset.k]; }); });
    inp.addEventListener("input", () => { teks = bersih(inp.value); hitung(false); }); inp.addEventListener("blur", () => { inp.value = teks; });
    $('[data-a="mode"]').addEventListener("click", () => { buka = !buka; hitung(false); });
    $('[data-a="balik"]').addEventListener("click", () => { teks = root.dataset.hasil; buka = !buka; hitung(true); });
    hitung(true);
  }
  function init() { document.querySelectorAll('.sim[data-sim="sandi"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
