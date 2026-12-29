/* Papan Kuda: kombinasi linear dengan koefisien bulat. Buku Ajar Aljabar Linear, Bab 5. Tanpa pustaka luar.
   Pemakaian: <div class="sim" data-sim="kuda"></div> */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  const NS = "http://www.w3.org/2000/svg", R = 4, S = 44, W = (2 * R + 1) * S, MAKS = 6;
  const MODE = [[T("Dua lompatan", "Two jumps"), [[1, 2], [2, -1], [-1, -2], [-2, 1]]], [T("Kedelapan lompatan", "All eight jumps"), [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]]];
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  function jarak(L) { const D = new Map([["0,0", 0]]); let kini = [[0, 0]]; for (let n = 1; n <= MAKS; n++) { const nx = []; kini.forEach(([x, y]) => L.forEach(([a, b]) => { const k = `${x + a},${y + b}`; if (!D.has(k)) { D.set(k, n); nx.push([x + a, y + b]); } })); kini = nx; } return D; }
  const DD = MODE.map((m) => jarak(m[1]));
  function build(root) {
    let m = 0, n = 0;
    root.innerHTML = `
      <div class="sim-head"><div class="sim-title">${T("Papan Kuda", "Knight Board")}</div>
      <div class="sim-sub">${T("Kuda mulai dari petak tengah. Petak yang menyala bisa dicapai dengan banyaknya lompatan itu atau kurang.", "The knight starts in the middle. A lit square can be reached with that many jumps or fewer.")}</div></div>
      <div class="sim-options">${MODE.map(([j], i) => `<button class="sim-btn" data-m="${i}">${j}</button>`).join("")}</div>
      <div class="dg-wadah" style="max-width:400px"></div>
      <div class="sim-options"><button class="sim-btn" data-n="-1" aria-label="${T("kurangi lompatan", "fewer jumps")}">−</button><b class="kd-n" style="min-width:7rem;text-align:center"></b><button class="sim-btn sim-primary" data-n="1" aria-label="${T("tambah lompatan", "more jumps")}">+</button></div>
      <div class="sim-readout" aria-live="polite"></div>`;
    const s = el("svg", { viewBox: `0 0 ${W} ${W}`, class: "b2d-svg", role: "img", "aria-label": T("Papan 9 kali 9 dengan petak yang bisa dicapai kuda", "A 9 by 9 board with the squares a knight can reach") }); root.querySelector(".dg-wadah").appendChild(s);
    function gambar() {
      s.innerHTML = ""; let nyala = 0; const D = DD[m];
      for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) {
        const d = D.get(`${x},${y}`), ya = d !== undefined && d <= n, gx = (x + R) * S, gy = (R - y) * S; nyala += ya;
        el("rect", { x: gx, y: gy, width: S, height: S, fill: ya ? (d === n && n ? "#0E8C6E" : "#5FB59E") : (x + y) % 2 ? "#EFE9DA" : "#FFFDF8", stroke: "#C9C3B4", "stroke-width": 1 }, s);
        if (ya) el("text", { x: gx + S / 2, y: gy + S / 2 + 6, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: "#fff" }, s).textContent = d;
      }
      el("circle", { cx: (R + .5) * S, cy: (R + .5) * S, r: 16, fill: "#21346B" }, s); el("text", { x: (R + .5) * S, y: (R + .5) * S + 6, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: "#fff" }, s).textContent = "0";
      root.querySelectorAll("[data-m]").forEach((b, i) => { b.setAttribute("aria-pressed", String(i === m)); b.classList.toggle("sim-primary", i === m); });
      root.querySelector('[data-n="-1"]').disabled = n === 0; root.querySelector('[data-n="1"]').disabled = n === MAKS;
      root.querySelector(".kd-n").textContent = EN ? `${n} jump${n === 1 ? "" : "s"}` : `${n} lompatan`;
      let r = `${T("Petak yang menyala", "Lit squares")}: <b>${nyala}</b> ${T("dari", "of")} 81. `;
      if (nyala === 81) r += T("Seluruh papan bisa dicapai.", "The whole board can be reached.");
      else if (m === 0 && nyala === 17) r += T("Menambah lompatan tidak lagi menambah petak di papan ini. Petak lainnya memerlukan koefisien pecahan.", "More jumps no longer add squares on this board. The other squares need fractional coefficients.");
      root.querySelector(".sim-readout").innerHTML = r;
    }
    root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { m = +b.dataset.m; n = 0; gambar(); }));
    root.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => { n = Math.max(0, Math.min(MAKS, n + +b.dataset.n)); gambar(); }));
    gambar();
  }
  function init() { document.querySelectorAll('.sim[data-sim="kuda"]').forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
