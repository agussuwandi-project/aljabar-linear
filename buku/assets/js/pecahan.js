/* Bilangan pecahan eksak untuk alat eliminasi. Buku Ajar Aljabar Linear, Bab 3. Tanpa pustaka luar. */
(function () {
  "use strict";
  const fpb = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const P = (a, b = 1) => { if (b < 0) { a = -a; b = -b; } const f = fpb(a, b); return { a: a / f || 0, b: b / f }; };
  window.Pecahan = {
    buat: P,
    dari: (s) => { const m = String(s).trim().replace("−", "-").replace(",", ".").match(/^(-?\d+(?:\.\d+)?)(?:\s*\/\s*(\d+))?$/); if (!m) return null; const d = (m[1].split(".")[1] || "").length; const c = Number(m[2] || 1); return c ? P(Math.round(Number(m[1]) * 10 ** d), 10 ** d * c) : null; },
    tambah: (x, y) => P(x.a * y.b + y.a * x.b, x.b * y.b), kurang: (x, y) => P(x.a * y.b - y.a * x.b, x.b * y.b),
    kali: (x, y) => P(x.a * y.a, x.b * y.b), bagi: (x, y) => P(x.a * y.b, x.b * y.a),
    nol: (x) => x.a === 0, angka: (x) => x.a / x.b, teks: (x) => (x.b === 1 ? `${x.a}` : `${x.a}/${x.b}`).replace("-", "−"),
  };
})();
