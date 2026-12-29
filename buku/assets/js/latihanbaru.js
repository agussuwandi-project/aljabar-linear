/* Latihan dengan angka baru: delapan hitungan inti, lengkap dengan langkahnya. Buku Ajar Aljabar Linear, Lampiran D. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="latihanbaru"></div>  (data-benih="7" untuk angka yang tetap, dipakai saat menguji) */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const s = (x) => String(x).replace("-", "−"), z = (x) => (x < 0 ? `(${s(x)})` : s(x)), vek = (v) => `(${v.map(s).join(", ")})`;
  const mat = (M, garis) => `<table class="mini-mat">${M.map((r) => `<tr>${r.map((x, j) => `<td${garis === j ? ' style="border-left:1.5px solid currentColor"' : ""}>${typeof x === "number" ? s(x) : x}</td>`).join("")}</tr>`).join("")}</table>`;
  const kali = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((t, x, i) => t + x * B[i][j], 0))), titik = (u, v) => u.reduce((t, x, i) => t + x * v[i], 0);
  const fpb = (a, b) => (b ? fpb(b, a % b) : Math.abs(a)), pec = (p, q) => { const g = fpb(p, q) || 1, k = q < 0 ? -1 : 1; p = (k * p) / g; q = (k * q) / g; return q === 1 ? s(p) : `${s(p)}/${q}`; };
  const suku = (k, n, awal) => (k === 0 ? "" : `${k < 0 ? (awal ? "−" : " − ") : awal ? "" : " + "}${Math.abs(k) === 1 && n ? "" : Math.abs(k)}${n}`), pers = (r, h, N = ["x", "y", "z"]) => { let t = ""; r.forEach((k, i) => { t += suku(k, N[i], t === ""); }); return `${t || 0} = ${s(h)}`; };
  const jumlahkan = (P) => P.map(([a, b]) => `${z(a)} · ${z(b)}`).join(" + "), obe = (i, j, m) => `R<sub>${i}</sub> ← R<sub>${i}</sub> ${m < 0 ? "+" : "−"} ${Math.abs(m) === 1 ? "" : Math.abs(m)}R<sub>${j}</sub>`;
  function acakan(benih) { let a = benih >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const alat = (r) => { const n = (a, b) => a + Math.floor(r() * (b - a + 1)); return { n, pilih: (L) => L[Math.floor(r() * L.length)], tanda: () => (r() < .5 ? -1 : 1), nz: (a, b) => { let x; do x = n(a, b); while (x === 0); return x; } }; };
  const kurang = (M, i, j, m) => M.map((b, k) => (k === i ? b.map((x, q) => x - m * M[j][q]) : b.slice()));
  /* setiap jenis mengembalikan {q: soal, f: [[label, nilai]], l: [langkah]} */
  const JENIS = [
    { id: "kosinus", t: T("Kemiripan kosinus", "Cosine similarity"), b: 1, buat(r) {
      const { pilih, tanda } = alat(r), D = [[5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]]; let u, v, a, b; do { a = pilih(D); b = pilih(D); u = [a[0] * tanda(), a[1]]; v = [b[0] * tanda(), b[1] * tanda()]; } while (u[0] * v[1] === u[1] * v[0]);
      const h = titik(u, v), N = a[2] * b[2];
      return { q: `u = ${vek(u)}, v = ${vek(v)}. ${T("Hitung hasil kali titik dan kemiripan kosinusnya.", "Find the dot product and the cosine similarity.")}`, f: [["u · v", h], [T("kosinus", "cosine"), h / N]], l: [
        `u · v = ${jumlahkan([[u[0], v[0]], [u[1], v[1]]])} = ${s(h)}.`, `${T("Norma u adalah", "The norm of u is")} √(${u[0] ** 2} + ${u[1] ** 2}) = ${a[2]}. ${T("Norma v adalah", "The norm of v is")} √(${v[0] ** 2} + ${v[1] ** 2}) = ${b[2]}.`,
        `${T("Kosinusnya", "The cosine is")} ${s(h)} / (${a[2]} · ${b[2]}) = ${pec(h, N)}. ${h > 0 ? T("Tandanya positif, jadi sudutnya lancip.", "It is positive, so the angle is acute.") : h < 0 ? T("Tandanya negatif, jadi sudutnya tumpul.", "It is negative, so the angle is obtuse.") : T("Nilainya nol, jadi kedua vektor tegak lurus.", "It is zero, so the vectors are perpendicular.")}`] }; } },
    { id: "kali", t: T("Perkalian matriks", "Matrix multiplication"), b: 2, buat(r) {
      const { n } = alat(r), A = [[n(-3, 5), n(-3, 5)], [n(-3, 5), n(-3, 5)]], B = [[n(-3, 5), n(-3, 5)], [n(-3, 5), n(-3, 5)]], C = kali(A, B), nama = (i, j) => T(`baris ${i + 1}, kolom ${j + 1}`, `row ${i + 1}, column ${j + 1}`), I = [[0, 0], [0, 1], [1, 0], [1, 1]];
      return { q: `A = ${mat(A)}, B = ${mat(B)}. ${T("Hitung AB.", "Find AB.")}`, f: I.map(([i, j]) => [nama(i, j), C[i][j]]), l: [...I.map(([i, j]) => `${nama(i, j)[0].toUpperCase() + nama(i, j).slice(1)}: ${jumlahkan([[A[i][0], B[0][j]], [A[i][1], B[1][j]]])} = ${s(C[i][j])}.`), `${T("Jadi", "So")} AB = ${mat(C)}.`] }; } },
    { id: "spl", t: T("Eliminasi Gauss", "Gaussian elimination"), b: 3, buat(r) {
      const { n, nz, pilih } = alat(r); let U, L, A; do { U = [[1, n(-2, 3), n(-2, 3)], [0, pilih([1, -1, 1, 2]), n(-3, 3)], [0, 0, pilih([1, -1, 2, 3])]]; L = [nz(-2, 3), nz(-2, 3), nz(-2, 2)]; A = kali([[1, 0, 0], [L[0], 1, 0], [L[1], L[2], 1]], U); } while (A.flat().some((x) => Math.abs(x) > 12) || A.flat().filter((x) => x === 0).length > 2);
      const X = [n(-3, 5), n(-3, 5), n(-3, 5)], h = A.map((b) => titik(b, X)), M = A.map((b, i) => [...b, h[i]]), M1 = kurang(M, 1, 0, L[0]), M2 = kurang(M1, 2, 0, L[1]), M3 = kurang(M2, 2, 1, L[2]), [, , c] = M3, sisa = (b, k) => { let t = ""; for (let j = 2; j > k; j--) t += ` − ${z(b[j])} · ${z(X[j])}`; return `${s(b[3])}${t}`; };
      return { q: `${A.map((b, i) => pers(b, h[i])).join("; &nbsp;")}. ${T("Tentukan x, y, dan z.", "Find x, y, and z.")}`, f: [["x", X[0]], ["y", X[1]], ["z", X[2]]], l: [
        `${T("Matriks diperbesarnya", "The augmented matrix is")} ${mat(M, 3)}`, `${obe(2, 1, L[0])} ${T("dan", "and")} ${obe(3, 1, L[1])} ${T("memberi", "give")} ${mat(M2, 3)}`, `${obe(3, 2, L[2])} ${T("memberi bentuk eselon baris", "gives the row echelon form")} ${mat(M3, 3)}`,
        `${T("Substitusi balik:", "Back substitution:")} z = ${pec(c[3], c[2])}.`, `${M3[1][1] === 1 ? "" : s(M3[1][1])}y = ${sisa(M3[1], 1)} = ${s(M3[1][1] * X[1])}, ${T("jadi", "so")} y = ${s(X[1])}.`.replace("−1y", "−y"), `x = ${sisa(M3[0], 0)} = ${s(X[0])}.`, `${T("Cek pada persamaan pertama:", "Check in the first equation:")} ${jumlahkan(A[0].map((k, i) => [k, X[i]]))} = ${s(h[0])}.`] }; } },
    { id: "invers", t: T("Invers 2 × 2", "2 × 2 inverse"), b: 4, buat(r) {
      const { n } = alat(r); let a, b, c, d, D; do { a = n(-4, 6); b = n(-4, 6); c = n(-4, 6); d = n(-4, 6); D = a * d - b * c; } while (![1, -1, 2, -2, 3, 5].includes(D) || [a, b, c, d].filter((x) => x === 0).length > 1);
      const nama = (i, j) => T(`baris ${i}, kolom ${j}`, `row ${i}, column ${j}`);
      return { q: `A = ${mat([[a, b], [c, d]])}. ${T("Hitung determinan dan inversnya.", "Find the determinant and the inverse.")}`, f: [[T("determinan", "determinant"), D], [nama(1, 1), d / D], [nama(1, 2), -b / D], [nama(2, 1), -c / D], [nama(2, 2), a / D]], l: [
        `${T("Determinannya", "The determinant is")} ad − bc = ${z(a)} · ${z(d)} − ${z(b)} · ${z(c)} = ${s(D)}. ${T("Nilainya tidak nol, jadi inversnya ada.", "It is not zero, so the inverse exists.")}`, `${T("Tukar diagonal utamanya dan ganti tanda dua entri lainnya:", "Swap the main diagonal and change the sign of the other two entries:")} ${mat([[d, -b], [-c, a]])}`,
        `${T("Bagi setiap entri dengan", "Divide every entry by")} ${s(D)}: ${mat([[pec(d, D), pec(-b, D)], [pec(-c, D), pec(a, D)]])}`, `${T("Cek baris 1 kolom 1 dari A kali inversnya:", "Check row 1, column 1 of A times its inverse:")} (${jumlahkan([[a, d], [b, -c]])}) / ${z(D)} = 1.`] }; } },
    { id: "rank", t: T("Rank dan nulitas", "Rank and nullity"), b: 6, buat(r) {
      const { n, nz } = alat(r), k = n(2, 3) === 2 ? 2 : r() < .5 ? 2 : 3, p = k === 3 ? [0, 1, n(2, 3)] : [0, n(1, 2)]; let E, L, M; do { E = [0, 1, 2].map((i) => [0, 1, 2, 3].map((j) => (i >= k || j < p[i] ? 0 : j === p[i] ? 1 : n(-2, 3)))); L = [nz(-2, 3), nz(-2, 3), nz(-2, 2)]; M = kali([[1, 0, 0], [L[0], 1, 0], [L[1], L[2], 1]], E); } while (M.flat().some((x) => Math.abs(x) > 12) || E[0].slice(1).every((x) => x === 0) || E[1].slice(p[1] + 1).every((x) => x === 0 && p[1] < 3));
      const M2 = kurang(kurang(M, 1, 0, L[0]), 2, 0, L[1]);
      return { q: `${mat(M)} ${T("Tentukan rank dan nulitasnya.", "Find the rank and the nullity.")}`, f: [["rank", k], [T("nulitas", "nullity"), 4 - k]], l: [
        `${obe(2, 1, L[0])} ${T("dan", "and")} ${obe(3, 1, L[1])} ${T("memberi", "give")} ${mat(M2)}`, `${obe(3, 2, L[2])} ${T("memberi", "gives")} ${mat(E)}`, T(`Pivotnya ${k}, yaitu di kolom ${p.map((x) => x + 1).join(k === 2 ? " dan " : ", ")}. Jadi rank-nya ${k}.`, `There are ${k} pivots, in columns ${p.map((x) => x + 1).join(k === 2 ? " and " : ", ")}. So the rank is ${k}.`), T(`Nulitasnya adalah banyaknya kolom dikurangi rank, yaitu 4 − ${k} = ${4 - k}.`, `The nullity is the number of columns minus the rank, 4 − ${k} = ${4 - k}.`)] }; } },
    { id: "garis", t: T("Garis regresi", "Regression line"), b: 10, buat(r) {
      const { n, nz } = alat(r), a = n(1, 4), x = [a, a + 1, a + 2], c1 = nz(-3, 4), c0 = n(-3, 8), k = nz(-2, 2), y = x.map((t, i) => c0 + c1 * t + k * [1, -2, 1][i]), Sx = x.reduce((p, q) => p + q), Sxx = titik(x, x), Sy = y.reduce((p, q) => p + q), Sxy = titik(x, y), D = 3 * Sxx - Sx * Sx, sl = (3 * Sxy - Sx * Sy);
      return { q: `${T("Tiga titik data:", "Three data points:")} ${x.map((t, i) => vek([t, y[i]])).join(", ")}. ${T("Tentukan garis kuadrat terkecil y = c₀ + c₁x.", "Find the least-squares line y = c₀ + c₁x.")}`, f: [["c₀", c0], ["c₁", c1]], l: [
        `A = ${mat(x.map((t) => [1, t]))}, b = ${mat(y.map((t) => [t]))}`, `AᵀA = ${mat([[3, Sx], [Sx, Sxx]])}, Aᵀb = ${mat([[Sy], [Sxy]])}`, `${T("Persamaan normalnya", "The normal equations are")} ${pers([3, Sx], Sy, ["c₀", "c₁"])} ${T("dan", "and")} ${pers([Sx, Sxx], Sxy, ["c₀", "c₁"])}.`,
        `c₁ = (3 · ${z(Sxy)} − ${Sx} · ${z(Sy)}) / (3 · ${Sxx} − ${Sx} · ${Sx}) = ${s(sl)} / ${D} = ${s(c1)}.`, `c₀ = (${s(Sy)} − ${z(c1)} · ${Sx}) / 3 = ${s(c0)}.`, `${T("Cek: jumlah selisihnya", "Check: the residuals add up to")} ${[k, -2 * k, k].map(z).join(" + ")} = 0.`] }; } },
    { id: "det", t: T("Determinan 3 × 3", "3 × 3 determinant"), b: 11, buat(r) {
      const { n } = alat(r); let M, d; do { M = [0, 1, 2].map(() => [n(-3, 4), n(-3, 4), n(-3, 4)]); d = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]); } while (M[0].some((x) => x === 0) || Math.abs(d) > 60 || M.flat().filter((x) => x === 0).length > 2);
      const m = [0, 1, 2].map((j) => { const [p, q] = [0, 1, 2].filter((k) => k !== j); return [M[1][p], M[2][q], M[1][q], M[2][p], M[1][p] * M[2][q] - M[1][q] * M[2][p]]; });
      return { q: `${mat(M)} ${T("Hitung determinannya.", "Find the determinant.")}`, f: [[T("determinan", "determinant"), d]], l: [T("Ekspansi sepanjang baris 1, dengan tanda plus, minus, plus.", "Expand along row 1, with signs plus, minus, plus."), ...m.map((q, j) => `${T(`Minor kolom ${j + 1}:`, `Minor for column ${j + 1}:`)} ${z(q[0])} · ${z(q[1])} − ${z(q[2])} · ${z(q[3])} = ${s(q[4])}.`), `${T("Determinannya", "The determinant is")} ${z(M[0][0])} · ${z(m[0][4])} − ${z(M[0][1])} · ${z(m[1][4])} + ${z(M[0][2])} · ${z(m[2][4])} = ${s(d)}.`, d === 0 ? T("Nilainya nol, jadi matriks ini tidak punya invers.", "It is zero, so this matrix has no inverse.") : T("Nilainya tidak nol, jadi matriks ini punya invers.", "It is not zero, so this matrix has an inverse.")] }; } },
    { id: "eigen", t: T("Nilai eigen", "Eigenvalues"), b: 13, buat(r) {
      const { n, pilih } = alat(r); let P, w, A; do { P = pilih([[[1, 1], [0, 1]], [[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, -1], [0, 1]], [[1, -1], [1, 0]], [[1, 2], [1, 1]], [[1, 0], [2, 1]], [[1, 0], [-1, 1]]]); w = [n(-3, 6), n(-3, 6)]; const D = P[0][0] * P[1][1] - P[0][1] * P[1][0], Q = [[P[1][1] / D, -P[0][1] / D], [-P[1][0] / D, P[0][0] / D]]; A = kali(kali(P, [[w[0], 0], [0, w[1]]]), Q).map((b) => b.map((x) => x + 0)); } while (w[0] === w[1] || w.includes(0));
      const u = w[0] < w[1] ? [0, 1] : [1, 0], L = u.map((i) => w[i]), V = u.map((i) => [P[0][i], P[1][i]]), t = A[0][0] + A[1][1], d = A[0][0] * A[1][1] - A[0][1] * A[1][0];
      return { q: `A = ${mat(A)}. ${T("Tentukan kedua nilai eigennya.", "Find both eigenvalues.")}`, f: [[T("λ yang kecil", "smaller λ"), L[0]], [T("λ yang besar", "larger λ"), L[1]]], l: [
        `${T("Trace-nya", "The trace is")} ${z(A[0][0])} + ${z(A[1][1])} = ${s(t)}, ${T("dan determinannya", "and the determinant is")} ${z(A[0][0])} · ${z(A[1][1])} − ${z(A[0][1])} · ${z(A[1][0])} = ${s(d)}.`, `${T("Persamaan karakteristiknya", "The characteristic equation is")} λ²${suku(-t, "λ", false)}${suku(d, "", false)} = 0, ${T("yaitu", "that is")} (λ ${L[0] < 0 ? "+" : "−"} ${Math.abs(L[0])})(λ ${L[1] < 0 ? "+" : "−"} ${Math.abs(L[1])}) = 0.`,
        ...L.map((l, i) => `${T(`Untuk λ = ${s(l)}, vektor eigennya kelipatan ${vek(V[i])}.`, `For λ = ${s(l)}, the eigenvectors are the multiples of ${vek(V[i])}.`)} ${T("Cek:", "Check:")} A${vek(V[i])} = ${vek(kali(A, V[i].map((x) => [x])).map((x) => x[0]))} = ${s(l)}${vek(V[i])}.`)] }; } }
  ];
  const baca = (t) => { t = t.trim().replace(/−/g, "-").replace(/\s/g, "").replace(",", "."); const m = t.match(/^(-?\d+(?:\.\d+)?)(?:\/(-?\d+(?:\.\d+)?))?$/); return m && !(m[2] && +m[2] === 0) ? +m[1] / (m[2] ? +m[2] : 1) : NaN; };
  function build(root) {
    let benih = root.dataset.benih ? +root.dataset.benih : Math.floor(Math.random() * 1e9), j = 0, S, runtun = 0, dinilai = false;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Soal baru, langkah lengkap", "New problem, full steps")}</div>
      <div class="sim-sub">${T("Pilih hitungannya, kerjakan di kertas, lalu isi jawabanmu. Pecahan ditulis 2/3.", "Choose a calculation, work on paper, then enter your answer. Write fractions as 2/3.")}</div></div>
      <div class="sim-options"><label>${T("Hitungan", "Calculation")} <select id="lb-jenis" style="min-height:2.75rem;font:inherit;padding:.3rem .6rem;border-radius:8px;max-width:100%">${JENIS.map((k, i) => `<option value="${i}">${T("Bab", "Chapter")} ${k.b}: ${k.t}</option>`).join("")}</select></label></div>
      <div class="lb-q" style="margin:.8rem 0;line-height:2;overflow-x:auto"></div><div class="lb-f" style="display:flex;flex-wrap:wrap;gap:.7rem 1rem;margin-bottom:.7rem"></div>
      <div class="sim-options"><button class="sim-btn" data-cek>${T("Periksa", "Check")}</button><button class="sim-btn" data-langkah>${T("Lihat langkah", "Show the steps")}</button><button class="sim-btn" data-baru>${T("Soal baru", "New problem")}</button></div>
      <div class="sim-readout" aria-live="polite"></div><ol class="lb-l" hidden style="line-height:2;overflow-x:auto;padding-left:1.4rem"></ol>`;
    const $ = (q) => root.querySelector(q), hasil = $(".sim-readout"), L = $(".lb-l");
    function mulai() {
      S = JENIS[j].buat(acakan(benih)); dinilai = false; L.hidden = true; L.innerHTML = S.l.map((x) => `<li style="margin:.35rem 0">${x}</li>`).join(""); $(".lb-q").innerHTML = S.q;
      $(".lb-f").innerHTML = S.f.map(([n], i) => `<label style="display:grid;gap:.2rem;font-weight:600">${n}<input type="text" id="lb-${i}" autocomplete="off" style="width:6.2rem;height:2.75rem;text-align:center;font-size:1rem"></label>`).join("");
      hasil.textContent = runtun ? T(`Benar berturut-turut: ${runtun}.`, `Correct in a row: ${runtun}.`) : T("Kerjakan di kertas dahulu.", "Work on paper first."); root.querySelectorAll(".lb-f input").forEach((e) => e.addEventListener("keydown", (q) => { if (q.key === "Enter") cek(); }));
    }
    function cek() {
      const V = S.f.map((_, i) => baca($(`#lb-${i}`).value)); if (V.some(Number.isNaN)) { hasil.textContent = T("Isi semua kotak dengan angka, misalnya −3, 0,5, atau 2/3.", "Fill in every box with a number, such as −3, 0.5, or 2/3."); return; }
      const salah = S.f.filter(([, x], i) => Math.abs(V[i] - x) > 5e-3).map(([n]) => n);
      if (!salah.length) { if (!dinilai) runtun++; dinilai = true; hasil.innerHTML = `<b style="color:#0B5C49">${T("Benar semua.", "All correct.")}</b> ${T(`Benar berturut-turut: ${runtun}. Bandingkan langkahmu, lalu tekan Soal baru.`, `Correct in a row: ${runtun}. Compare your steps, then press New problem.`)}`; }
      else { runtun = 0; hasil.innerHTML = `<b style="color:#A3302A">${T("Belum tepat:", "Not yet:")}</b> ${salah.join("; ")}. ${T("Periksa lagi, atau buka langkahnya.", "Check again, or open the steps.")}`; }
    }
    $("[data-cek]").addEventListener("click", cek); $("[data-langkah]").addEventListener("click", () => { L.hidden = false; if (!dinilai) { dinilai = true; runtun = 0; } });
    $("[data-baru]").addEventListener("click", () => { benih = (benih * 48271 + 11) % 2147483647; mulai(); }); $("#lb-jenis").addEventListener("change", (e) => { j = +e.target.value; runtun = 0; mulai(); }); mulai();
  }
  if (typeof window !== "undefined") window.__latihanBaru = { JENIS, acakan, baca };
  function init() { document.querySelectorAll('.sim[data-sim="latihanbaru"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
