/* Bantuan membaca: bilah progres dan perkiraan waktu baca per subbab. Buku Ajar UVERS. */
(function () {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en"), T = (id, en) => (EN ? en : id);
  function init() {
    const main = document.querySelector("main#quarto-document-content") || document.querySelector("main");
    if (!main) return;
    // bilah progres baca
    const bar = document.createElement("div");
    bar.id = "progres-baca"; bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    const upd = () => {
      const r = main.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      bar.style.width = (p * 100).toFixed(1) + "%";
    };
    window.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
    // perkiraan waktu baca per subbab (sekitar 200 kata per menit; isi simulasi tidak dihitung)
    main.querySelectorAll("section.level2").forEach((sec) => {
      const h = sec.querySelector(":scope > h2"); if (!h) return;
      const clone = sec.cloneNode(true);
      clone.querySelectorAll(".sim, script, style, .samping").forEach((n) => n.remove());
      const words = (clone.textContent.match(/\S+/g) || []).length;
      const kerja = Number(sec.dataset.menit || 0), min = kerja || Math.max(1, Math.round(words / 200)); // data-menit: waktu mengerjakan yang ditulis di naskah
      const b = document.createElement("span");
      b.className = "waktu-baca"; b.textContent = "⏱ " + T("sekitar " + min + " menit", "about " + min + " min");
      b.title = kerja ? T("Perkiraan waktu mengerjakan subbab ini", "Estimated working time for this section") : T("Perkiraan waktu baca subbab ini", "Estimated reading time for this section");
      h.appendChild(b);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
