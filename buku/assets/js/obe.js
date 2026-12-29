/* Animator OBE: eliminasi Gauss langkah demi langkah dengan pecahan eksak. Buku Ajar Aljabar Linear, Bab 3 dan Bab 9.
   Tanpa pustaka luar (memakai pecahan.js). Pemakaian: <div class="sim" data-sim="obe"></div>; tambahkan data-tuju="rref" untuk Gauss–Jordan */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const F = window.Pecahan, NS = "http://www.w3.org/2000/svg", WARNA = ["#21346B", "#0E8C6E", "#B7791F"];
  const SOAL = [
    [T("Struk kantin", "Canteen receipts"), [[1, 2, 8], [3, 4, 20]]], [T("Tiga belanjaan", "Three purchases"), [[1, 1, 1, 10], [2, 3, 1, 21], [1, 3, 4, 22]]],
    [T("Perlu ditukar", "Needs a swap"), [[0, 2, 1, 7], [1, 1, 1, 6], [2, -1, 1, 3]]], [T("Bertentangan", "Contradictory"), [[1, 2, 8], [3, 6, 30]]], [T("Berulang", "Repeated"), [[1, 2, 8], [2, 4, 16]]],
  ];
  const SOAL_RREF = [
    SOAL[1], SOAL[2], [T("Satu bebas", "One free"), [[1, 2, -1, 4], [2, 5, 1, 11], [3, 7, 0, 15]]], [T("Dua bebas", "Two free"), [[1, 3, 1, -1, 4], [2, 6, 3, 0, 11], [1, 3, 2, 1, 7]]], [T("Tidak konsisten", "Inconsistent"), [[1, 1, 3, 2], [2, 3, 7, 5], [1, 0, 2, 3]]],
  ];
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const pivot = (r) => r.slice(0, -1).findIndex((x) => !F.nol(x));
  function eselon(M) {
    let akhir = -1, habis = false;
    for (const r of M) { const p = pivot(r); if (p < 0) { habis = true; continue; } if (habis || p <= akhir) return false; akhir = p; }
    const nol = M.filter((r) => pivot(r) < 0); return nol.filter((r) => !F.nol(r[r.length - 1])).length <= 1;
  }
  /* langkah eliminasi Gauss berikutnya: {jenis, i, j, m} atau null kalau sudah eselon baris */
  function saran(M) {
    let b = 0; const n = M[0].length - 1;
    for (let k = 0; k < n && b < M.length; k++) {
      let p = b; while (p < M.length && F.nol(M[p][k])) p++;
      if (p === M.length) continue;
      if (p !== b) return { jenis: "tukar", i: b, j: p };
      for (let i = b + 1; i < M.length; i++) if (!F.nol(M[i][k])) return { jenis: "kurang", i, j: b, m: F.bagi(M[i][k], M[b][k]) };
      b++;
    }
    return null;
  }
  /* langkah Gauss–Jordan berikutnya: pivot menjadi 1, lalu entri lain di kolomnya nol */
  function saranRref(M) {
    let b = 0; const n = M[0].length - 1;
    for (let k = 0; k < n && b < M.length; k++) {
      let p = b; while (p < M.length && F.nol(M[p][k])) p++;
      if (p === M.length) continue;
      if (p !== b) return { jenis: "tukar", i: b, j: p };
      if (F.angka(M[b][k]) !== 1) return { jenis: "kali", i: b, m: F.bagi(F.buat(1), M[b][k]) };
      for (let i = 0; i < M.length; i++) if (i !== b && !F.nol(M[i][k])) return { jenis: "kurang", i, j: b, m: M[i][k] };
      b++;
    }
    return null;
  }
  const NAMA = (n) => (n > 3 ? ["x₁", "x₂", "x₃", "x₄"] : ["x", "y", "z"]).slice(0, n);
  function kesimpulanRref(M) {
    const n = M[0].length - 1, X = NAMA(n), buruk = M.find((r) => pivot(r) < 0 && !F.nol(r[n]));
    if (buruk) return T(`Semua kolom peubah sudah bersih. Ada baris yang berarti 0 = ${F.teks(buruk[n])}, jadi SPL ini <b>tidak punya solusi</b>.`, `All variable columns are clean. One row says 0 = ${F.teks(buruk[n])}, so this system has <b>no solution</b>.`);
    const P = M.map(pivot).filter((p) => p >= 0), bebas = X.map((_, k) => k).filter((k) => !P.includes(k)), par = ["s", "t"].slice(bebas.length > 1 ? 0 : 1), nama = {}; bebas.forEach((k, i) => (nama[k] = par[i]));
    const isi = X.map((x, k) => {
      if (k in nama) return `${x} = ${nama[k]}`;
      const r = M[P.indexOf(k)]; let t = F.nol(r[n]) ? "" : F.teks(r[n]);
      bebas.forEach((b) => { const c = F.buat(-r[b].a, r[b].b); if (F.nol(c)) return; const m = F.teks(F.buat(Math.abs(c.a), c.b)), u = (m === "1" ? "" : m) + nama[b]; t += t ? (c.a < 0 ? " − " : " + ") + u : (c.a < 0 ? "−" : "") + u; });
      return `${x} = ${t || "0"}`; }).join(", ");
    return (bebas.length ? T(`RREF tercapai. Kolom ${bebas.map((k) => X[k]).join(", ")} tidak punya pivot. Solusinya `, `RREF reached. Column ${bebas.map((k) => X[k]).join(", ")} has no pivot. The solutions are `) : T("RREF tercapai. Solusinya ", "RREF reached. The solution is ")) + `<b>${isi}</b>.`;
  }
  function kesimpulan(M) {
    const n = M[0].length - 1, X = ["x", "y", "z"], buruk = M.find((r) => pivot(r) < 0 && !F.nol(r[n]));
    if (buruk) return T(`Bentuk eselon baris tercapai. Ada baris yang berarti 0 = ${F.teks(buruk[n])}, jadi SPL ini <b>tidak punya solusi</b>.`, `Row echelon form reached. One row says 0 = ${F.teks(buruk[n])}, so this system has <b>no solution</b>.`);
    const P = M.map(pivot).filter((p) => p >= 0), bebas = X.slice(0, n).filter((_, k) => !P.includes(k));
    if (bebas.length) return T(`Bentuk eselon baris tercapai. Kolom ${bebas.join(", ")} tidak punya pivot, jadi solusinya <b>tak hingga banyaknya</b>.`, `Row echelon form reached. Column ${bebas.join(", ")} has no pivot, so there are <b>infinitely many solutions</b>.`);
    const s = []; for (let k = n - 1; k >= 0; k--) { let r = M[k][n]; for (let q = k + 1; q < n; q++) r = F.kurang(r, F.kali(M[k][q], s[q])); s[k] = F.bagi(r, M[k][k]); }
    return T("Bentuk eselon baris tercapai. Substitusi balik memberi ", "Row echelon form reached. Back substitution gives ") + "<b>" + s.map((v, k) => `${X[k]} = ${F.teks(v)}`).reverse().join(", ") + "</b>.";
  }
  function build(root) {
    const rref = root.dataset.tuju === "rref", DAFTAR = rref ? SOAL_RREF : SOAL, langkah = rref ? saranRref : saran; let no = 0, M, riwayat, baru = -1;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${rref ? T("Animator OBE sampai RREF", "Row Operation Animator to RREF") : T("Animator OBE", "Row Operation Animator")}</div>
      <div class="sim-sub">${T("Pilih soal, lalu tekan Langkah berikutnya atau susun operasimu sendiri. Kotak biru adalah pivot.", "Choose a problem, then press Next step or build your own operation. Blue squares are pivots.")}</div></div>
      <div class="sim-options" data-soal>${DAFTAR.map(([n], i) => `<button class="sim-btn" data-n="${i}">${n}</button>`).join("")}</div>
      <div class="ob-tata"><div class="ob-matriks"></div><div class="ob-gambar"></div></div>
      <div class="sim-options"><button class="sim-btn sim-primary" data-lanjut>${T("Langkah berikutnya", "Next step")}</button><button class="sim-btn" data-batal>${T("Batalkan satu langkah", "Undo one step")}</button></div>
      <div class="sim-options ob-susun">
        <label>${T("baris", "row")} <select data-i aria-label="${T("baris yang diubah", "row to change")}"></select></label>
        <select data-op aria-label="${T("operasi", "operation")}"><option value="kurang">${T("dikurangi", "minus")}</option><option value="tambah">${T("ditambah", "plus")}</option><option value="tukar">${T("ditukar dengan", "swapped with")}</option><option value="kali">${T("dikalikan", "multiplied by")}</option></select>
        <input data-m type="text" inputmode="text" value="1" size="4" aria-label="${T("pengali", "multiplier")}"><span data-kali>${T("kali", "times")}</span>
        <label data-lj>${T("baris", "row")} <select data-j aria-label="${T("baris yang dipakai", "row to use")}"></select></label>
        <button class="sim-btn" data-terap>${T("Terapkan", "Apply")}</button>
      </div>
      <div class="sim-readout" aria-live="polite"></div><ol class="ob-riwayat"></ol>`;
    const q = (s) => root.querySelector(s), out = q(".sim-readout");
    function sebut(o) {
      const i = o.i + 1, j = o.j + 1;
      if (o.jenis === "tukar") return T(`Baris ${i} ditukar dengan baris ${j}`, `Row ${i} is swapped with row ${j}`);
      if (o.jenis === "kali") return T(`Baris ${i} dikalikan ${F.teks(o.m)}`, `Row ${i} is multiplied by ${F.teks(o.m)}`);
      const neg = o.m.a < 0, m = F.teks(F.buat(Math.abs(o.m.a), o.m.b));
      return neg ? T(`Baris ${i} ditambah ${m} kali baris ${j}`, `${m} times row ${j} is added to row ${i}`) : T(`Baris ${i} dikurangi ${m} kali baris ${j}`, `${m} times row ${j} is subtracted from row ${i}`);
    }
    function terap(o) {
      riwayat.push({ M, teks: sebut(o) }); M = M.map((r) => r.slice());
      if (o.jenis === "tukar") [M[o.i], M[o.j]] = [M[o.j], M[o.i]];
      else if (o.jenis === "kali") M[o.i] = M[o.i].map((x) => F.kali(x, o.m));
      else M[o.i] = M[o.i].map((x, k) => F.kurang(x, F.kali(o.m, M[o.j][k])));
      baru = o.i; gambar();
    }
    function garis() {
      const w = q(".ob-gambar"); w.innerHTML = ""; if (M[0].length !== 3) { w.hidden = true; return; } w.hidden = false;
      const S = 26, X0 = 26, Y0 = 6 * S, W = 10 * S, H = 7 * S, px = (x) => X0 + x * S, py = (y) => Y0 - y * S;
      const s = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "b2d-svg", role: "img", "aria-label": T("Garis dari setiap baris matriks", "The line of each matrix row") }, w);
      el("rect", { x: 0, y: 0, width: W, height: H, fill: "#FFFDF8", rx: 10 }, s);
      for (let x = -1; x <= 9; x++) el("line", { x1: px(x), y1: 0, x2: px(x), y2: H, stroke: x ? "#E4E1D8" : "#8A8F9E" }, s);
      for (let y = -1; y <= 6; y++) el("line", { x1: 0, y1: py(y), x2: W, y2: py(y), stroke: y ? "#E4E1D8" : "#8A8F9E" }, s);
      M.forEach((r, i) => { const [a, b, c] = r.map(F.angka); if (!a && !b) return;
        const p = b ? [[-2, (c + 2 * a) / b], [11, (c - 11 * a) / b]] : [[c / a, -3], [c / a, 9]];
        el("line", { x1: px(p[0][0]), y1: py(p[0][1]), x2: px(p[1][0]), y2: py(p[1][1]), stroke: WARNA[i], "stroke-width": i ? 2.6 : 4, "stroke-dasharray": i ? "8 5" : "none" }, s); });
      const [a, b, c] = M[0].map(F.angka), [d, e, f] = M[1].map(F.angka), D = a * e - b * d;
      if (D) el("circle", { cx: px((c * e - b * f) / D), cy: py((a * f - c * d) / D), r: 5.5, fill: "#C2413A" }, s);
    }
    function gambar() {
      const n = M[0].length - 1, P = M.map(pivot), selesai = rref ? !langkah(M) : eselon(M), belum = rref ? T("Belum RREF.", "Not in RREF yet.") : T("Belum bentuk eselon baris.", "Not in row echelon form yet.");
      q(".ob-matriks").innerHTML = `<table class="ob-tabel"><tbody>${M.map((r, i) => `<tr class="${i === baru ? "ob-baru" : ""}"><th scope="row">${T("baris", "row")} ${i + 1}</th>${r.map((x, k) => `<td class="${k === n ? "ob-kanan" : ""}"><span class="${k === P[i] ? "ob-pivot" : ""}">${F.teks(x)}</span></td>`).join("")}</tr>`).join("")}</tbody></table>`;
      root.querySelectorAll("[data-n]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === no)));
      const o = langkah(M); q("[data-lanjut]").disabled = !o; q("[data-batal]").disabled = !riwayat.length;
      out.innerHTML = selesai && !o ? (rref ? kesimpulanRref(M) : kesimpulan(M)) : riwayat.length ? `${riwayat[riwayat.length - 1].teks}. ${belum}` : `${belum} ${T("Operasi apa yang akan kamu pakai?", "Which operation will you use?")}`;
      q(".ob-riwayat").innerHTML = riwayat.map((r) => `<li>${r.teks}</li>`).join(""); garis();
    }
    function mulai(i) { no = i; M = DAFTAR[i][1].map((r) => r.map((x) => F.buat(x))); riwayat = []; baru = -1; const o = M.map((_, k) => `<option value="${k}">${k + 1}</option>`).join(""); q("[data-i]").innerHTML = o; q("[data-j]").innerHTML = o; q("[data-i]").value = 1; q("[data-j]").value = 0; gambar(); }
    q("[data-op]").addEventListener("change", (e) => { const v = e.target.value; q("[data-m]").hidden = v === "tukar"; q("[data-kali]").hidden = v === "tukar" || v === "kali"; q("[data-lj]").hidden = v === "kali"; });
    q("[data-lanjut]").addEventListener("click", () => { const o = langkah(M); if (o) terap(o); });
    q("[data-batal]").addEventListener("click", () => { const r = riwayat.pop(); if (r) { M = r.M; baru = -1; gambar(); } });
    q("[data-terap]").addEventListener("click", () => {
      const op = q("[data-op]").value, i = +q("[data-i]").value, j = +q("[data-j]").value, m = F.dari(q("[data-m]").value);
      if (op !== "kali" && i === j) { out.textContent = T("Pilih dua baris yang berbeda.", "Choose two different rows."); return; }
      if (op !== "tukar" && !m) { out.textContent = T("Isi pengalinya dengan bilangan, misalnya 2, −3, atau 1/2.", "Enter a number as the multiplier, for example 2, −3, or 1/2."); return; }
      if (op !== "tukar" && F.nol(m)) { out.textContent = T("Pengali nol tidak dipakai. Mengalikan baris dengan nol bukan OBE, dan mengurangi nol kali baris lain tidak mengubah apa pun.", "Zero is not used here. Multiplying a row by zero is not a row operation, and subtracting zero times another row changes nothing."); return; }
      terap(op === "tambah" ? { jenis: "kurang", i, j, m: F.buat(-m.a, m.b) } : { jenis: op, i, j, m });
    });
    root.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => mulai(+b.dataset.n)));
    mulai(0);
  }
  function init() { document.querySelectorAll('.sim[data-sim="obe"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
