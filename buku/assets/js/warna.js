/* Pencampur Warna RGB — Studio Mini, Buku Ajar Aljabar Linear. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="warna" data-u="255,140,0" data-v="40,90,220"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id), DES = EN ? "." : ",";
  const angka = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toString().replace(".", DES);
  const vek = (p) => (p.every((x) => Number.isInteger(Math.round(x * 10) / 10)) ? `(${p.map((x) => angka(x)).join(", ")})` : `(${p.map((x) => angka(x)).join(T("; ", ", "))})`);
  const jepit = (x) => Math.max(0, Math.min(255, Math.round(x)));
  const css = (p) => `rgb(${p.map(jepit).join(",")})`;
  const lewat = (p) => p.some((x) => x > 255 || x < 0);
  const norma = (p) => Math.hypot(...p);

  function build(root) {
    const ambil = (s, d) => (s ? s.split(",").map(Number) : d);
    let u = ambil(root.dataset.u, [255, 140, 0]), v = ambil(root.dataset.v, [40, 90, 220]), k = 1.5;
    const SAL = ["R", "G", "B"], WARNA_SAL = ["#C2413A", "#0E8C6E", "#3F5AA8"];
    const slider = (nama) => SAL.map((s, i) => `<label class="wr-sl"><span style="color:${WARNA_SAL[i]}">${s}</span>
        <input type="range" min="0" max="255" step="1" data-${nama}="${i}" aria-label="${T(`${s} warna ${nama}`, `${s} of color ${nama}`)}"><b data-${nama}-val="${i}"></b></label>`).join("");
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Pencampur Warna RGB", "RGB Color Mixer")}</div>
      <div class="sim-sub">${T("Setiap warna di layar adalah vektor di R³: (merah, hijau, biru), masing-masing 0 sampai 255.", "Every color on the screen is a vector in R³: (red, green, blue), each from 0 to 255.")}</div></div>
      <div class="wr-grid">
        <div class="wr-kol"><div class="wr-kotak" data-sw="u"></div><div class="wr-nama"><b>u</b> <span data-teks="u"></span></div>${slider("u")}</div>
        <div class="wr-kol"><div class="wr-kotak" data-sw="v"></div><div class="wr-nama"><b>v</b> <span data-teks="v"></span></div>${slider("v")}</div>
      </div>
      <div class="sim-options"><label>k = <input type="range" min="0" max="3" step="0.1" value="1.5" data-k> <b data-kval>1${DES}5</b></label></div>
      <div class="wr-hasil" aria-live="polite"></div>`;
    const isi = (nama, p) => p.forEach((x, i) => {
      root.querySelector(`[data-${nama}="${i}"]`).value = x;
      root.querySelector(`[data-${nama}-val="${i}"]`).textContent = x;
    });
    function gambar() {
      isi("u", u); isi("v", v);
      root.querySelector('[data-sw="u"]').style.background = css(u);
      root.querySelector('[data-sw="v"]').style.background = css(v);
      root.querySelector('[data-teks="u"]').textContent = `= ${vek(u)}`;
      root.querySelector('[data-teks="v"]').textContent = `= ${vek(v)}`;
      const jum = u.map((x, i) => x + v[i]), rata = u.map((x, i) => (x + v[i]) / 2), ku = u.map((x) => k * x);
      const baris = (judul, p, cat) => `<div class="wr-baris"><div class="wr-kotak kecil" style="background:${css(p)}"></div>
        <div><b>${judul}</b> = ${vek(p)}${lewat(p) ? ` <span class="wr-awas">${T("ada komponen di luar 0–255", "a component is outside 0–255")}</span>` : ""}<div class="wr-cat">${cat}</div></div></div>`;
      root.querySelector(".wr-hasil").innerHTML =
        baris("u + v", jum, T("Dijumlah komponen demi komponen.", "Added component by component.")) +
        baris("½(u + v)", rata, T("Rata-rata: campuran 50 : 50 kedua warna.", "Average: a 50 : 50 mix of the two colors.")) +
        baris(`${angka(k)}·u`, ku, T("Setiap komponen dikali k.", "Every component is multiplied by k.")) +
        `<div class="sim-stats"><span>‖u‖ = ${angka(norma(u))}</span><span>‖v‖ = ${angka(norma(v))}</span></div>`;
    }
    SAL.forEach((_, i) => {
      root.querySelector(`[data-u="${i}"]`).addEventListener("input", (e) => { u[i] = Number(e.target.value); gambar(); });
      root.querySelector(`[data-v="${i}"]`).addEventListener("input", (e) => { v[i] = Number(e.target.value); gambar(); });
    });
    const kIn = root.querySelector("[data-k]");
    kIn.addEventListener("input", () => { k = Number(kIn.value); root.querySelector("[data-kval]").textContent = angka(k); gambar(); });
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="warna"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
