/* Animación del encabezado. En la portada cambia sola con la fecha del equipo de quien la abre (CAL); data-fx en la etiqueta script la deja fija.
   Para verla en otra fecha: https://virtual100.com.mx/?epoca=navidad (los nombres están en CAL). Pruebas: node pruebas/web.js */
fx: {
  // desde qué día (mes y día) empieza cada una; dura hasta que empieza la siguiente. «nada» es la página normal; las estaciones salen solo el día en que empiezan (el invierno cae en Navidad, que ya trae nieve)
  const CAL = [[101, 'anio'], [103, 'reyes'], [107, 'nada'], [208, 'valentin'], [215, 'nada'], [320, 'primavera'], [321, 'nada'], [427, 'nino'], [501, 'nada'], [507, 'madres'], [511, 'nada'], [621, 'verano'], [622, 'nada'], [910, 'patrias'], [917, 'nada'], [922, 'otono'], [923, 'nada'], [1028, 'halloween'], [1101, 'muertos'], [1103, 'nada'], [1201, 'navidad'], [1230, 'anio']];
  const epoca = (f) => { const n = (f.getMonth() + 1) * 100 + f.getDate(); return CAL.filter((a) => a[0] <= n).pop()[1]; };
  const fija = document.currentScript.dataset.fx, pide = new URLSearchParams(location.search).get('epoca'), cual = fija || (CAL.some((a) => a[1] === pide) ? pide : epoca(new Date()));
  window.epocaDe = epoca; document.querySelector('header').dataset.epoca = cual; if (cual === 'nada') break fx;
  const cab = document.querySelector('header'), cv = document.createElement('canvas'), x = cv.getContext('2d'); cab.classList.add('fx'); if (['anio', 'reyes', 'halloween'].includes(cual)) cab.classList.add('noche'); cv.className = 'fon'; cv.id = 'efecto'; cv.setAttribute('aria-hidden', 'true'); cab.querySelector('.fon').after(cv);
  const T2 = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), de = (l) => l[Math.floor(Math.random() * l.length)], COL = ['#ffd700', '#ff4d6d', '#4dd2ff', '#7dff6b', '#ff9f1c', '#d77bff', '#ffffff'], pick = () => de(COL);
  const rgb = (c, t) => [1, 3, 5].map((i) => { const v = parseInt(c.slice(i, i + 2), 16); return Math.round(v + (255 - v) * t); }).join(), LUZ = {}, luz = (c) => { if (!LUZ[c]) { const m = LUZ[c] = document.createElement('canvas'); m.width = m.height = 128; const g = m.getContext('2d'), d = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [o, t, a] of [[0, 1, 1], [0.12, 0.6, 0.95], [0.34, 0, 0.42], [0.65, 0, 0.12], [1, 0, 0]]) d.addColorStop(o, 'rgba(' + rgb(c, t) + ',' + a + ')'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); } return LUZ[c]; };
  let W = 0, H = 0, q = 1, P = [], sal = 0, ult = 0, raf = 0, vis = true, tt = 0, menos = 1, lentos = 0, si = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pon = (c, X, Y, e, r, a, b) => { x.setTransform(q, 0, 0, q, X * q, Y * q); x.rotate(r); x.scale(e * a, e * b); x.drawImage(luz(c), -32, -32, 64, 64); };
  /* figuras de tamaño 1, centradas */
  const ova = (X, Y, a, b, r) => { x.beginPath(); x.ellipse(X, Y, a, b, r || 0, 0, T2); x.fill(); };
  const FIG = {
    nieve(p) { if (p.r < 8) { x.fillStyle = '#fff'; ova(0, 0, 0.42, 0.42); return; } x.strokeStyle = '#fff'; x.lineWidth = 0.11; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < 6; i++) { const c = Math.cos(i * T2 / 6), s = Math.sin(i * T2 / 6), e = (d, l) => { x.moveTo(c * d, s * d); x.lineTo(c * (d + l) - s * l, s * (d + l) + c * l); x.moveTo(c * d, s * d); x.lineTo(c * (d + l) + s * l, s * (d + l) - c * l); }; x.moveTo(0, 0); x.lineTo(c, s); e(0.45, 0.24); e(0.72, 0.16); } x.stroke(); },
    corazon(p) { x.fillStyle = p.c; x.beginPath(); x.moveTo(0, 0.9); x.bezierCurveTo(-1.5, -0.1, -0.85, -1.15, 0, -0.4); x.bezierCurveTo(0.85, -1.15, 1.5, -0.1, 0, 0.9); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; ova(-0.5, -0.38, 0.2, 0.13, -0.6); },
    petalo(p) { x.fillStyle = p.c; x.beginPath(); x.moveTo(0, 1); x.bezierCurveTo(-1, 0.3, -0.75, -0.9, 0, -0.75); x.bezierCurveTo(0.75, -0.9, 1, 0.3, 0, 1); x.fill(); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 0.07; x.beginPath(); x.moveTo(0, 0.8); x.quadraticCurveTo(0.1, 0, 0, -0.5); x.stroke(); },
    flor(p) { x.fillStyle = p.c; for (let i = 0; i < 5; i++) { const a = i * T2 / 5; ova(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.48, 0.34, a); } x.fillStyle = '#ffd31a'; ova(0, 0, 0.26, 0.26); },
    hoja(p) { x.fillStyle = p.c; x.beginPath(); x.moveTo(0, -1); x.bezierCurveTo(0.95, -0.5, 0.75, 0.55, 0, 0.9); x.bezierCurveTo(-0.75, 0.55, -0.95, -0.5, 0, -1); x.fill(); x.strokeStyle = 'rgba(60,20,0,.5)'; x.lineWidth = 0.08; x.beginPath(); x.moveTo(0, -0.75); x.lineTo(0, 1.3); for (const y of [-0.3, 0.05, 0.4]) { x.moveTo(-0.38, y - 0.25); x.lineTo(0, y); x.lineTo(0.38, y - 0.25); } x.stroke(); },
    confeti(p) { x.fillStyle = p.c; x.fillRect(-0.55, -0.9, 1.1, 1.8); },
    burbuja() { x.strokeStyle = 'rgba(255,255,255,.75)'; x.fillStyle = 'rgba(140,235,255,.16)'; x.lineWidth = 0.07; x.beginPath(); x.arc(0, 0, 0.95, 0, T2); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.8)'; ova(-0.4, -0.45, 0.22, 0.12, -0.7); },
    globo(p) { x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 0.05; x.beginPath(); x.moveTo(0, 1.05); x.quadraticCurveTo(0.25, 1.8, 0, 2.6); x.stroke(); x.fillStyle = p.c; ova(0, 0, 0.82, 1); x.beginPath(); x.moveTo(0, 0.92); x.lineTo(-0.16, 1.14); x.lineTo(0.16, 1.14); x.fill(); x.fillStyle = 'rgba(255,255,255,.45)'; ova(-0.32, -0.45, 0.14, 0.28, 0.4); },
    estrella(p) { x.fillStyle = p.c; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * T2 / 8, d = i % 2 ? 0.2 : 1; x.lineTo(Math.sin(a) * d, -Math.cos(a) * d); } x.fill(); },
    murci(p) { const k = Math.sin(tt * 11 + p.f) * 0.5; x.fillStyle = '#8a5bd6'; ova(0, 0.05, 0.17, 0.32); x.beginPath(); x.moveTo(-0.15, -0.2); x.lineTo(-0.12, -0.46); x.lineTo(0, -0.26); x.lineTo(0.12, -0.46); x.lineTo(0.15, -0.2); x.fill(); for (const l of [-1, 1]) { x.beginPath(); x.moveTo(0, -0.12); x.quadraticCurveTo(l * 0.55, -0.62 - k, l * 1.35, -0.2 - k); x.quadraticCurveTo(l * 1.05, -0.12 - k * 0.5, l * 0.95, 0.22 - k * 0.5); x.quadraticCurveTo(l * 0.68, 0.02, l * 0.5, 0.3); x.quadraticCurveTo(l * 0.3, 0.1, 0, 0.25); x.fill(); } },
  };
  /* f: figuras, n: cuántas en una pantalla grande, r: tamaño, v: velocidad (negativa = sube), b: vaivén, g: giro, t: voltereta */
  const ROSA = ['#ff9ecb', '#ffc4de', '#ff7ab5', '#ffffff'], EF = {
    navidad: { f: ['nieve'], n: 70, r: [3, 13], v: [24, 80], b: 24, g: 0.5, focos: 1 },
    valentin: { f: ['corazon'], c: ['#ff3d7f', '#ff8fb8', '#ff5fa2', '#ffc4de'], n: 34, r: [8, 21], v: [-75, -28], b: 20, g: 0 }, primavera: { f: ['petalo', 'petalo', 'flor'], c: ROSA, n: 40, r: [8, 16], v: [26, 66], b: 36, g: 1, t: 1 },
    nino: { f: ['globo'], c: ['#ff3b5c', '#ffc51f', '#2fb4ff', '#3fd668', '#b566ff', '#ff8c1a'], n: 16, r: [17, 30], v: [-70, -34], b: 14, g: 0 }, madres: { f: ['petalo'], c: ['#ff2f5f', '#ff4d79', '#ff9dba', '#e0184f'], n: 42, r: [8, 17], v: [28, 70], b: 36, g: 1, t: 1 },
    verano: { f: ['burbuja'], n: 32, r: [6, 24], v: [-70, -24], b: 18, g: 0, sol: 1 }, patrias: { f: ['confeti'], c: ['#12b455', '#ffffff', '#ff2c43'], n: 80, r: [5, 9], v: [60, 140], b: 24, g: 2, t: 2 },
    otono: { f: ['hoja'], c: ['#ff8c1a', '#e8632a', '#f1b40f', '#d9482b', '#c98a3a'], n: 36, r: [9, 18], v: [30, 76], b: 44, g: 1, t: 1 }, muertos: { f: ['petalo'], c: ['#ff8c1a', '#ffab1f', '#ff6a00'], n: 52, r: [8, 16], v: [28, 72], b: 36, g: 1, t: 1 },
    halloween: { f: ['murci'], n: 13, r: [15, 32], lado: 1, luna: 1 }, reyes: { f: ['estrella'], c: ['#ffffff', '#fff4c2', '#cfe3ff'], n: 75, r: [2, 9], quieta: 1, fugaz: 1 },
  }, E = EF[cual];
  const nueva = (todo) => { const z = Math.random(), r = E.r[0] + (E.r[1] - E.r[0]) * z * z, p = { k: de(E.f), c: E.c && de(E.c), r, f: rnd(0, T2), a: rnd(0, T2), x: rnd(0, W), y: rnd(0, H), w: rnd(0.5, 1.3), g: E.g ? rnd(-1, 1) * E.g : 0, o: 0.55 + 0.4 * z }; if (E.v) { const u = Math.abs(E.v[0]) < Math.abs(E.v[1]) ? E.v : [E.v[1], E.v[0]]; p.v = u[0] + (u[1] - u[0]) * z; if (!todo) p.y = p.v > 0 ? -r * 2 : H + r * 2; } if (E.lado) { p.v = rnd(60, 150) * (Math.random() < 0.5 ? -1 : 1); p.y = rnd(0.08, 0.9) * H; if (!todo) p.x = p.v > 0 ? -r * 2 : W + r * 2; } return p; };
  const cuantas = () => Math.max(6, Math.round(E.n * menos * Math.min(1, Math.max(0.35, W * H / 900000))));
  function escena(dt) {
    x.setTransform(q, 0, 0, q, 0, 0); const n = cuantas(); while (P.length < n) P.push(nueva(!dt || P.length < n - 2)); if (P.length > n) P.length = n;
    if (E.sol) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = 0.5 + 0.06 * Math.sin(tt); pon('#ffb52e', W * 0.97, 10, Math.min(11, H / 62), 0, 1, 1); x.globalCompositeOperation = 'source-over'; }
    if (E.luna) { const R = Math.min(64, W * 0.1); x.setTransform(q, 0, 0, q, 0, 0); x.globalAlpha = 0.5; pon('#ffe9a8', W * 0.52, H * 0.2, R / 11, 0, 1, 1); x.setTransform(q, 0, 0, q, 0, 0); x.globalAlpha = 0.9; x.fillStyle = '#ffeebb'; ova(W * 0.52, H * 0.2, R * 0.62, R * 0.62); x.fillStyle = 'rgba(190,160,90,.35)'; ova(W * 0.52 - R * 0.2, H * 0.2 - R * 0.1, R * 0.13, R * 0.13); ova(W * 0.52 + R * 0.18, H * 0.2 + R * 0.2, R * 0.09, R * 0.09); }
    for (let i = 0; i < P.length; i++) { const p = P[i]; p.f += dt * p.w; let o = p.o, sx = 1;
      if (E.quieta) o *= 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(p.f * 2.2), 2); else if (E.lado) { p.x += p.v * dt; p.y += Math.sin(p.f * 2) * 26 * dt; } else { p.y += p.v * dt; p.x += Math.cos(p.f) * E.b * dt; p.a += p.g * dt; if (E.t) sx = Math.cos(p.f * 1.7 * E.t + p.r) * 0.8 || 0.05; }
      const m = p.r * 3; if (p.y > H + m || p.y < -m || p.x < -m || p.x > W + m) { P[i] = nueva(false); continue; }
      x.setTransform(q, 0, 0, q, p.x * q, p.y * q); if (p.g) x.rotate(p.a); else if (!E.quieta && !E.lado) x.rotate(Math.sin(p.f) * 0.16); x.scale(p.r * sx, p.r); x.globalAlpha = o; FIG[p.k](p); }
    if (E.fugaz && dt) { sal -= dt; if (sal <= 0) { sal = rnd(2.5, 5); E.e = { x: rnd(0.2, 1) * W, y: rnd(0, 0.35) * H, l: 1 }; } const e = E.e; if (e && e.l > 0) { e.l -= dt * 1.1; e.x -= 430 * dt; e.y += 190 * dt; x.setTransform(q, 0, 0, q, 0, 0); const d = x.createLinearGradient(e.x, e.y, e.x + 130, e.y - 57); d.addColorStop(0, '#fff'); d.addColorStop(1, 'rgba(255,255,255,0)'); x.strokeStyle = d; x.lineWidth = 2.5; x.lineCap = 'round'; x.globalAlpha = Math.max(0, Math.min(1, e.l * 2)); x.beginPath(); x.moveTo(e.x, e.y); x.lineTo(e.x + 130, e.y - 57); x.stroke(); } }
    if (E.focos) { const c = ['#ff3b5c', '#ffd21f', '#35c8ff', '#46e06a', '#ff8c1a'], n = Math.ceil(W / 150), w = W / n; x.setTransform(q, 0, 0, q, 0, 0); x.globalAlpha = 0.9; x.strokeStyle = '#0d3b22'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < n; i++) { x.moveTo(i * w, -2); x.quadraticCurveTo((i + 0.5) * w, 18, (i + 1) * w, -2); } x.stroke();
      for (let i = 0; i < n * 5; i++) { const u = (i % 5 + 0.5) / 5, X = (Math.floor(i / 5) + u) * w, Y = -2 + 40 * u * (1 - u), b = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(tt * 1.6 + i * 2.1), 2), k = c[i % 5]; x.globalCompositeOperation = 'lighter'; x.globalAlpha = b * 0.9; pon(k, X, Y + 5, 0.55, 0, 1, 1); x.globalCompositeOperation = 'source-over'; x.setTransform(q, 0, 0, q, 0, 0); x.globalAlpha = 0.55 + b * 0.45; x.fillStyle = k; ova(X, Y + 5, 3.2, 4.6); } }
  }
  function fuegos(dt) { // los mismos del programa: cohete que abre en peonía, anillo o palma
    const g = H * 0.42, tope = W < 700 ? 260 : 420; x.globalCompositeOperation = 'lighter'; sal -= dt; if (sal <= 0 && P.length < tope && P.filter((p) => p.rk).length < 3) { sal = rnd(0.55, 1.5); P.push({ rk: 1, x: rnd(W * 0.06, W * 0.94), y: H + 12, vx: rnd(-22, 22), vy: -Math.sqrt(2 * g * (H + 12 - rnd(H * 0.12, H * 0.6))), c: pick() }); }
    const L = new Map();
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i];
      if (p.rk) { p.vy += g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.vy > -35) { P.splice(i, 1); const c2 = pick(), ti = Math.random(), pw = rnd(150, 265) * Math.max(0.62, Math.min(1, H / 560)), pa = ti > 0.74, n = pa ? 54 : 76; P.push({ fl: 1, x: p.x, y: p.y, l: 0.34, c: p.c, r: pw / 90 });
          for (let j = 0; j < n; j++) { const an = j / n * T2 + rnd(-0.06, 0.06), sp = pw * (ti < 0.3 ? rnd(0.94, 1.04) : pa ? rnd(0.5, 0.95) : Math.sqrt(Math.random()) * 1.1); P.push({ x: p.x, y: p.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, l: pa ? rnd(1.7, 2.5) : rnd(1, 1.8), c: pa ? '#ffcf5a' : j % 2 ? p.c : c2, pa, t: Math.random() * 9 }); } continue; }
        if (Math.random() < dt * 60) P.push({ x: p.x, y: p.y + 6, vx: rnd(-14, 14), vy: rnd(24, 70), l: rnd(0.25, 0.5), c: '#ffb74a', t: 0 }); x.globalAlpha = 0.95; pon(p.c, p.x, p.y, 0.3, Math.atan2(p.vy, p.vx), 2.6, 0.8); continue; }
      p.l -= dt; if (p.l <= 0) { P.splice(i, 1); continue; } if (p.fl) { x.globalAlpha = p.l / 0.34 * 0.75; pon(p.c, p.x, p.y, p.r * (1.6 - p.l), 0, 1, 1); continue; }
      const dr = Math.pow(p.pa ? 0.3 : 0.2, dt); p.vx *= dr; p.vy = p.vy * dr + (p.pa ? 74 : 46) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      let al = Math.min(1, p.l / 0.7); if (p.l < 0.6) al *= 0.45 + 0.55 * Math.abs(Math.sin(p.l * 34 + p.t)); al = Math.round(al * 10) / 10; if (al <= 0) continue; const k = p.c + al; if (!L.has(k)) L.set(k, { c: p.c, a: al, s: [] }); const co = p.pa ? 0.2 : 0.11; L.get(k).s.push(p.x, p.y, p.x - p.vx * co - 0.1, p.y - p.vy * co); }
    x.setTransform(q, 0, 0, q, 0, 0); x.lineCap = 'round';
    for (const [w, a, cl] of [[8, 0.2, 0], [3.4, 0.85, 0], [1.5, 0.9, 0.75]]) for (const o of L.values()) { x.globalAlpha = o.a * a; x.lineWidth = w; x.strokeStyle = 'rgb(' + rgb(o.c, cl) + ')'; x.beginPath(); for (let j = 0; j < o.s.length; j += 4) { x.moveTo(o.s[j], o.s[j + 1]); x.lineTo(o.s[j + 2], o.s[j + 3]); } x.stroke(); }
  }
  function dibuja(dt) { x.setTransform(q, 0, 0, q, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, W, H); if (E) escena(dt); else if (dt) fuegos(dt); }
  function cuadro(t) {
    raf = requestAnimationFrame(cuadro); if (!ult) { ult = t; return; } const h = t - ult; if (h < 12) return; ult = t; tt += h / 1000;
    lentos = h > 30 && h < 250 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 45) { lentos = 0; if (menos > 0.3) menos *= 0.6; if (q > 1) { q = 1; mide(); } } // equipo justo: menos piezas y menos puntos
    dibuja(Math.min(0.1, h / 1000));
  }
  const mide = () => { const w = W; W = cab.clientWidth; H = cab.clientHeight; if (menos === 1) q = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(W * q); cv.height = Math.round(H * q); if (E && w && Math.abs(w - W) > 40) P = []; if (!raf) dibuja(0); };
  const anda = () => { const a = si && vis && !document.hidden; if (a && !raf) { ult = 0; raf = requestAnimationFrame(cuadro); } else if (!a && raf) { cancelAnimationFrame(raf); raf = 0; } };
  mide(); new ResizeObserver(mide).observe(cab); new IntersectionObserver((e) => { vis = e[e.length - 1].isIntersecting; anda(); }).observe(cab); document.addEventListener('visibilitychange', anda);
  // quien tiene apagadas las animaciones en su equipo ve las figuras quietas y un botón para encenderlas; se recuerda lo que eligió
  if (!si) { const lee = () => { try { return localStorage.getItem('animacion') === 'si'; } catch { return false; } }, b = document.createElement('button'); si = lee(); b.type = 'button'; b.id = 'verfue';
    const pinta = () => { b.textContent = si ? 'Detener animación' : fija ? 'Ver fuegos artificiales' : 'Ver animación'; }; pinta(); b.addEventListener('click', () => { si = !si; try { localStorage.setItem('animacion', si ? 'si' : 'no'); } catch { /* sin permiso para guardar */ } pinta(); anda(); }); cab.append(b); }
  anda();
}
