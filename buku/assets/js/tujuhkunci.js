/* Tujuh Kunci: latihan campuran Bab 1 sampai 7 dengan angka yang selalu baru. Buku Ajar Aljabar Linear, Bab 8. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="tujuhkunci"></div>  (data-benih="7" untuk angka yang tetap, dipakai saat menguji) */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const s = (x) => String(x).replace("-", "−"), z = (x) => (x < 0 ? `(${s(x)})` : s(x)), vek = (v) => `(${v.map(s).join(", ")})`, mat = (M, garis) => `<table class="mini-mat">${M.map((r) => `<tr>${r.map((x, j) => `<td${garis === j ? ' style="border-left:1.5px solid currentColor"' : ""}>${s(x)}</td>`).join("")}</tr>`).join("")}</table>`;
  const suku = (k, n, awal) => (k === 0 ? "" : `${k < 0 ? (awal ? "−" : " − ") : awal ? "" : " + "}${Math.abs(k) === 1 ? "" : Math.abs(k)}${n}`), pers = (r, h) => { let t = ""; ["x", "y", "z"].forEach((n, i) => { t += suku(r[i], n, t === ""); }); return `${t} = ${s(h)}`; };
  const kali = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((t, x, i) => t + x * B[i][j], 0)));
  function acakan(benih) { let a = benih >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function buat(r) {   // tujuh soal, jawabannya selalu satu angka 0 sampai 9
    const n = (a, b) => a + Math.floor(r() * (b - a + 1)), pilih = (L) => L[Math.floor(r() * L.length)], tanda = () => (r() < .5 ? -1 : 1), S = [];
    { let a, p, q, c, k; do { k = n(0, 9); a = n(1, 5); p = n(1, 4) * tanda(); q = n(1, 4) * tanda(); c = -(a * p + k * q); } while (c === 0 || Math.abs(c) > 15);
      S.push({ t: T("Dua panah", "Two arrows"), q: T(`Untuk k berapa panah (${s(a)}, k, ${s(c)}) dan ${vek([p, q, 1])} saling tegak lurus?`, `For which k are the arrows (${s(a)}, k, ${s(c)}) and ${vek([p, q, 1])} perpendicular?`), j: k, h: T("Tegak lurus berarti hasil kali titiknya nol (Bab 1).", "Perpendicular means that the dot product is zero (Chapter 1)."), c: T(`${s(a)} · ${z(p)} + k · ${z(q)} + ${z(c)} · 1 = 0 memberi k = ${k}.`, `${s(a)} · ${z(p)} + k · ${z(q)} + ${z(c)} · 1 = 0 gives k = ${k}.`) }); }
    { let A, B, i, l, x; do { A = [[n(0, 3), n(1, 3)], [n(0, 3), n(0, 3)]]; B = [[n(0, 3), n(0, 3)], [n(1, 3), n(0, 3)]]; i = n(0, 1); l = n(0, 1); x = kali(A, B)[i][l]; } while (x > 9 || x === kali(B, A)[i][l] || x === A[i][l] * B[i][l]);
      S.push({ t: T("Dua kartu", "Two cards"), q: `A = ${mat(A)}, B = ${mat(B)}. ` + T(`Berapa entri baris ${i + 1} kolom ${l + 1} dari AB?`, `What is the entry in row ${i + 1}, column ${l + 1} of AB?`), j: x, h: T("Pakai satu baris A dan satu kolom B, dan jangan menukar urutannya (Bab 2).", "Use one row of A and one column of B, and do not swap the order (Chapter 2)."), c: `${z(A[i][0])} · ${z(B[0][l])} + ${z(A[i][1])} · ${z(B[1][l])} = ${x}.` }); }
    { const M = pilih([[[1, 1, 1], [2, 1, -1], [1, 2, 1]], [[1, 1, 1], [1, 2, 3], [2, 1, 1]], [[1, -1, 1], [2, 1, 1], [1, 1, 2]], [[1, 2, 1], [1, 1, -1], [2, 1, 1]]]), X = [n(1, 6), n(1, 6), n(1, 9)], h = M.map((q) => q.reduce((t, x, i) => t + x * X[i], 0));
      S.push({ t: T("Kelereng", "Marbles"), q: `${M.map((q, i) => pers(q, h[i])).join("; &nbsp;")}. ${T("Berapa z?", "What is z?")}`, j: X[2], h: T("Tiga nilai dan tiga syarat, jadi pakai eliminasi Gauss (Bab 3).", "Three values and three conditions, so use Gaussian elimination (Chapter 3)."), c: T(`Solusinya (x, y, z) = ${vek(X)}.`, `The solution is (x, y, z) = ${vek(X)}.`) }); }
    { const A = pilih([[[3, 1], [5, 2]], [[2, 1], [5, 3]], [[1, 2], [2, 5]], [[4, 3], [1, 1]], [[3, 2], [4, 3]]]), m = [n(0, 9), n(0, 9)], c = kali(A, m.map((x) => [x])).map((x) => x[0]), l = n(0, 1);
      S.push({ t: T("Pesan yang diacak", "A scrambled message"), q: T(`Dua angka rahasia dikalikan dengan ${mat(A)} dan hasilnya ${vek(c)}. Berapa angka rahasia yang ${l ? "kedua" : "pertama"}?`, `Two secret numbers were multiplied by ${mat(A)}, giving ${vek(c)}. What is the ${l ? "second" : "first"} secret number?`), j: m[l], h: T("Batalkan dengan invers. Determinannya 1, jadi hitungannya ringan (Bab 4).", "Undo it with the inverse. The determinant is 1, so the arithmetic is light (Chapter 4)."), c: T(`Inversnya ${mat([[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]])}, dan angka rahasianya ${vek(m)}.`, `The inverse is ${mat([[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]])}, and the secret numbers are ${vek(m)}.`) }); }
    { let u, v, a, b, w; do { u = [1, n(0, 2), n(-1, 3)]; v = [n(0, 2), 1, n(-1, 3)]; a = n(1, 3); b = n(1, 3); w = u.map((x, i) => a * x + b * v[i]); } while (u[0] * v[1] === u[1] * v[0] || w[2] < 0 || w[2] > 9);
      S.push({ t: T("Dua tombol", "Two buttons"), q: T(`Untuk k berapa (${s(w[0])}, ${s(w[1])}, k) berada di span{${vek(u)}, ${vek(v)}}?`, `For which k is (${s(w[0])}, ${s(w[1])}, k) in span{${vek(u)}, ${vek(v)}}?`), j: w[2], h: T("Cari dulu kedua koefisien dari dua komponen pertama (Bab 5).", "First find the two coefficients from the first two components (Chapter 5)."), c: T(`Koefisiennya ${a} dan ${b}, jadi komponen ketiganya ${a} · ${z(u[2])} + ${b} · ${z(v[2])} = ${w[2]}.`, `The coefficients are ${a} and ${b}, so the third component is ${a} · ${z(u[2])} + ${b} · ${z(v[2])} = ${w[2]}.`) }); }
    { const rk = n(1, 2), kol = n(4, 6), d1 = Array.from({ length: kol }, (_, i) => (i ? n(-1, 3) : 1)); let d2; do { d2 = Array.from({ length: kol }, (_, i) => (i ? n(-1, 2) : 0)); } while (d2.every((x) => x === 0)); const f = [n(2, 3), n(1, 2)], g = [n(1, 2), n(1, 3)], M = [d1, d1.map((x, i) => f[0] * x + (rk > 1 ? g[0] * d2[i] : 0)), d1.map((x, i) => f[1] * x + (rk > 1 ? g[1] * d2[i] : 0))];
      S.push({ t: T("Tabel yang gemuk", "A bloated table"), q: mat(M) + " " + T("Berapa banyak kolom yang bisa dibuang tanpa kehilangan keterangan?", "How many columns can be thrown away without losing information?"), j: kol - rk, h: T("Hitung pivotnya. Yang ditanyakan adalah nulitas (Bab 6).", "Count the pivots. The question asks for the nullity (Chapter 6)."), c: T(`Rank-nya ${rk}, jadi nulitasnya ${kol} − ${rk} = ${kol - rk}.`, `The rank is ${rk}, so the nullity is ${kol} − ${rk} = ${kol - rk}.`) }); }
    { let A, p, l, x; do { A = [[n(-2, 3), n(-2, 3)], [n(-2, 3), n(-2, 3)]]; p = [n(1, 4), n(1, 4)]; l = n(0, 1); x = A[l][0] * p[0] + A[l][1] * p[1]; } while (x < 0 || x > 9 || A[0][1] === A[1][0] || x === A[0][l] * p[0] + A[1][l] * p[1]);
      S.push({ t: T("Lampu sorot", "The spotlight"), q: T(`Transformasi linear mengirim (1, 0) ke ${vek([A[0][0], A[1][0]])} dan (0, 1) ke ${vek([A[0][1], A[1][1]])}. Berapa komponen ${l ? "kedua" : "pertama"} dari bayangan ${vek(p)}?`, `A linear transformation sends (1, 0) to ${vek([A[0][0], A[1][0]])} and (0, 1) to ${vek([A[0][1], A[1][1]])}. What is the ${l ? "second" : "first"} component of the image of ${vek(p)}?`), j: x, h: T("Bayangan vektor basis menjadi kolom matriks standar (Bab 7).", "The images of the basis vectors become the columns of the standard matrix (Chapter 7)."), c: `${z(A[l][0])} · ${p[0]} + ${z(A[l][1])} · ${p[1]} = ${x}.` }); }
    return S;
  }
  function build(root) {
    let benih = root.dataset.benih ? +root.dataset.benih : Math.floor(Math.random() * 1e9), S, buka;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Tujuh Kunci", "Seven Locks")}</div>
      <div class="sim-sub">${T("Setiap jawaban adalah satu angka dari 0 sampai 9. Isi, lalu tekan Buka.", "Every answer is a single digit from 0 to 9. Fill it in, then press Open.")}</div></div>
      <div class="tk-kode" aria-label="${T("Kode pintu", "Door code")}" style="display:flex;gap:.3rem;justify-content:center;margin:.7rem 0"></div>
      <ol class="tk-soal" style="list-style:none;padding:0;margin:0"></ol>
      <div class="sim-readout" aria-live="polite"></div><div class="sim-options"><button class="sim-btn" data-baru>${T("Ruangan baru", "New room")}</button></div>`;
    const $ = (q) => root.querySelector(q);
    function kode() {
      $(".tk-kode").innerHTML = S.map((x, i) => `<span style="flex:0 1 2.4rem;height:2.6rem;display:grid;place-items:center;border-radius:8px;font-weight:700;font-size:1.15rem;font-variant-numeric:tabular-nums;background:${buka[i] ? "#CFEBE2" : "#21346B"};color:${buka[i] ? "#0B5C49" : "#fff"}">${buka[i] ? x.j : "?"}</span>`).join("");
      const n = buka.filter(Boolean).length; $(".sim-readout").innerHTML = n === 7 ? T("<b>Pintunya terbuka!</b> Tekan Ruangan baru untuk angka yang berbeda.", "<b>The door is open!</b> Press New room for different numbers.") : T(`${n} dari 7 kotak sudah terbuka.`, `${n} of 7 boxes are open.`);
    }
    function mulai() {
      S = buat(acakan(benih)); buka = S.map(() => false); $(".tk-soal").innerHTML = "";
      S.forEach((x, i) => {
        const li = document.createElement("li"); li.style.cssText = "border-top:1px solid rgba(33,52,107,.18);padding:.75rem 0";
        li.innerHTML = `<div style="font-weight:700">${i + 1}. ${x.t}</div><div class="tk-q" style="margin:.25rem 0 .5rem;line-height:1.9;overflow-x:auto">${x.q}</div>
          <div class="sim-options" style="margin-top:.2rem"><input type="text" inputmode="numeric" maxlength="2" data-i="${i}" aria-label="${T("Jawaban kotak", "Answer for box")} ${i + 1}" style="width:3.2rem;height:2.7rem;text-align:center"><button class="sim-btn" data-b="${i}">${T("Buka", "Open")}</button><button class="sim-btn" data-p="${i}">${T("Petunjuk", "Hint")}</button></div><div class="tk-w" aria-live="polite" style="margin-top:.35rem"></div>`;
        const w = li.querySelector(".tk-w"), e = li.querySelector("input"), coba = () => {
          if (buka[i]) return; const v = e.value.trim(); if (!/^\d+$/.test(v)) { w.textContent = T("Isi dengan satu angka dari 0 sampai 9.", "Fill in one digit from 0 to 9."); return; }
          if (+v === x.j) { buka[i] = true; e.disabled = true; w.innerHTML = `<b style="color:#0B5C49">${T("Terbuka.", "Open.")}</b> ${x.c}`; kode(); } else w.innerHTML = `<b style="color:#A3302A">${T("Belum tepat.", "Not yet.")}</b> ${T("Periksa hitunganmu, atau tekan Petunjuk.", "Check your work, or press Hint.")}`;
        };
        li.querySelector("[data-b]").addEventListener("click", coba); e.addEventListener("keydown", (q) => { if (q.key === "Enter") coba(); }); li.querySelector("[data-p]").addEventListener("click", () => { if (!buka[i]) w.textContent = x.h; }); $(".tk-soal").appendChild(li);
      }); kode();
    }
    $("[data-baru]").addEventListener("click", () => { benih = (benih * 48271 + 11) % 2147483647; mulai(); root.scrollIntoView({ block: "start" }); }); mulai();
  }
  if (typeof window !== "undefined") window.__tujuhKunci = { buat, acakan };
  function init() { document.querySelectorAll('.sim[data-sim="tujuhkunci"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
